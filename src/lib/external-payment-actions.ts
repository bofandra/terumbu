"use server";

import { and, eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/db/client";
import { donations, expeditionBookings, paymentOperations } from "@/db/schema";
import { requireRole } from "@/lib/auth";
import { ExternalPaymentError, recordExternalPayment, type ExternalPaymentInput } from "@/lib/external-payment-records";
import { isTravelId } from "@/lib/expedition-travel";
import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { transitionDonationPayment, transitionExpeditionBookingPayment } from "@/lib/payment-workflows";

const path = "/admin/payments/external";

export async function saveExternalPaymentAction(form: FormData) {
  const admin = await requireRole(["admin"], path);
  if (!usesWhatsAppOperations()) redirect(path);
  const value = (name: string) => String(form.get(name) ?? "").trim();
  const kind = value("kind") as ExternalPaymentInput["kind"];
  const targetId = value(kind === "expedition" ? "departureId" : kind === "corporate" ? "programId" : "campaignId");
  const corporateCampaignId = value("campaignId");
  const requestId = value("requestId");
  const amount = value("amount");
  const receivedAt = new Date(`${value("date")}T00:00:00+07:00`);
  const currency = value("currency");
  const contactName = value("contactName");
  const contactEmail = value("contactEmail").toLowerCase();
  const participants = value("participants").split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
  const reference = value("reference");
  const refundReference = value("refundReference");
  if (!["donation", "adoption", "expedition", "corporate"].includes(kind) ||
      !isTravelId(targetId) || (kind === "corporate" && !isTravelId(corporateCampaignId)) ||
      (requestId && (kind !== "expedition" || !isTravelId(requestId))) ||
      !/^\d{1,12}(\.\d{1,2})?$/.test(amount) || Number(amount) <= 0 ||
      !["IDR", "USD", "EUR", "JPY"].includes(currency) || Number.isNaN(receivedAt.getTime()) || receivedAt > new Date() ||
      !/^[\w./ -]{3,120}$/.test(reference) ||
      (refundReference && (kind !== "expedition" || !/^[\w./ -]{3,120}$/.test(refundReference))) ||
      (kind !== "corporate" && (!contactName || contactName.length > 160)) ||
      (contactEmail && (contactEmail.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail))) ||
      (kind === "expedition" && !refundReference && (!contactEmail || participants.length < 1 || participants.length > 12 ||
        participants.some((name) => name.length > 160)))) redirect(`${path}?error=invalid&kind=${encodeURIComponent(kind)}`);

  try {
    await recordExternalPayment({
      kind, targetId, amount, currency, receivedAt, reference, contactName, contactEmail, participants,
      corporateCampaignId, requestId, refundReference, countsTowardGoal: form.get("countsTowardGoal") === "on"
    }, admin.id);
  } catch (error) {
    if (error instanceof ExternalPaymentError) redirect(`${path}?error=${error.message}&kind=${kind}`);
    if (error instanceof Error && error.message === "EXPEDITION_CAPACITY_UNAVAILABLE") redirect(`${path}?error=capacity&kind=${kind}`);
    throw error;
  }
  revalidatePath(path);
  redirect(`${path}?saved=1&kind=${kind}`);
}

export async function resolveLegacyPaymentAction(form: FormData) {
  const admin = await requireRole(["admin"], path);
  if (!usesWhatsAppOperations()) redirect(path);
  const id = String(form.get("entityId") ?? "");
  const kind = form.get("kind");
  const nextStatus = form.get("status");
  const note = String(form.get("note") ?? "").trim();
  if (!isTravelId(id) || (kind !== "donation" && kind !== "expedition") ||
      (nextStatus !== "paid" && nextStatus !== "expired" && nextStatus !== "refunded") ||
      note.length < 5 || note.length > 500) redirect(`${path}?error=invalid`);

  try {
    const applied = await db.transaction(async (tx) => {
      const [entry] = kind === "donation"
        ? await tx.select({ status: donations.status }).from(donations).where(eq(donations.id, id)).for("update")
        : await tx.select({ status: expeditionBookings.paymentStatus }).from(expeditionBookings)
          .where(eq(expeditionBookings.id, id)).for("update");
      if (!entry) return false;
      if (entry.status !== nextStatus && (nextStatus === "refunded" ? entry.status !== "paid" : !["created", "pending", "failed", "expired"].includes(entry.status))) return false;
      const details = { nextStatus: nextStatus as "paid" | "expired" | "refunded", processedByUserId: admin.id, operationType: "legacy_payment_reconciled",
        providerPayload: { adminVerificationReference: note } };
      if (entry.status !== nextStatus) {
        const updated = kind === "donation"
          ? await transitionDonationPayment(tx as unknown as typeof db, { donationId: id, ...details })
          : await transitionExpeditionBookingPayment(tx as unknown as typeof db, { bookingId: id, ...details });
        if (!updated) return false;
      }
      if (kind === "expedition" && nextStatus === "expired") {
        await tx.update(expeditionBookings).set({ status: "cancelled", holdExpiresAt: null }).where(eq(expeditionBookings.id, id));
      }
      const link = kind === "donation" ? paymentOperations.donationId : paymentOperations.bookingId;
      await tx.update(paymentOperations).set({
        status: "completed", processedByUserId: admin.id, processedAt: new Date(), updatedAt: new Date()
      }).where(and(eq(link, id), eq(paymentOperations.status, "pending"),
        inArray(paymentOperations.operationType, ["legacy_provider_notice", "payment_proof_submitted", "midtrans_donation_initiated", "midtrans_expedition_initiated"])));
      return true;
    });
    if (!applied) redirect(`${path}?error=legacy`);
  } catch (error) {
    if (error instanceof Error && error.message === "EXPEDITION_CAPACITY_UNAVAILABLE") redirect(`${path}?error=capacity`);
    throw error;
  }

  revalidatePath(path);
  redirect(`${path}?saved=1`);
}
