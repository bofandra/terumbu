import { createHash } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";

import { db } from "@/db/client";
import {
  adminAuditLogs, campaigns, corporateContributions, corporatePrograms, corporateProjectPortfolio,
  courseCertificates, donations, expeditionBookingPayments, expeditionBookings, expeditionDepartures, expeditionInterestRequests,
  expeditionParticipants, expeditions, paymentOperations, paymentTransactions, users
} from "@/db/schema";
import { campaignRaisedDelta } from "@/lib/corporate-contributions";
import { transitionDonationPayment, transitionExpeditionBookingPayment } from "@/lib/payment-workflows";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
export type ExternalPaymentInput = {
  kind: "donation" | "adoption" | "expedition" | "corporate";
  targetId: string;
  amount: string;
  currency: string;
  reference: string;
  receivedAt: Date;
  contactName: string;
  contactEmail: string;
  participants: string[];
  requestId?: string | null;
  corporateCampaignId?: string | null;
  countsTowardGoal: boolean;
  refundReference?: string;
};

export function paymentReferenceCode(prefix: string, reference: string) {
  return `${prefix}-${createHash("sha256").update(reference.trim().toUpperCase()).digest("hex")}`;
}

export class ExternalPaymentError extends Error {}

function requireRecord<T>(record: T | undefined | null, code: string): T {
  if (!record) throw new ExternalPaymentError(code);
  return record;
}

export async function recordExternalPayment(input: ExternalPaymentInput, adminId: string) {
  const now = new Date();
  const operationCode = paymentReferenceCode("WA", input.reference);
  return db.transaction(async (tx) => {
    const duplicateReference = await tx.execute(sql`
      SELECT 1 FROM (
        SELECT provider_reference, payload FROM payment_transactions WHERE provider = 'manual_external'
        UNION ALL
        SELECT provider_reference, payload FROM expedition_booking_payments WHERE provider = 'manual_external'
      ) existing
      WHERE upper(trim(existing.provider_reference)) = ${input.reference.toUpperCase()}
        OR upper(trim(existing.payload->>'paymentReference')) = ${input.reference.toUpperCase()}
      LIMIT 1
    `);
    if (duplicateReference.length > 0) throw new ExternalPaymentError("legacy-reference");
    const [operation] = await tx.insert(paymentOperations).values({
      operationCode, operationType: "whatsapp_payment_recorded",
      entityType: input.kind === "expedition" ? "expedition_booking" : input.kind === "corporate" ? "corporate_contribution" : "donation",
      status: "completed", provider: "manual_external", providerReference: input.reference,
      amount: input.amount, currency: input.currency, processedAt: now, processedByUserId: adminId
    }).onConflictDoNothing({ target: paymentOperations.operationCode }).returning({ id: paymentOperations.id });
    if (!operation) throw new ExternalPaymentError("duplicate");

    let entityId: string;
    let bookingId: string | undefined;
    let donationId: string | undefined;
    if (input.kind === "corporate") {
      entityId = await recordCorporateContribution(tx, input, adminId, now);
    } else {
      const [user] = input.contactEmail ? await tx.select({ id: users.id }).from(users)
        .where(and(eq(users.email, input.contactEmail), sql`${users.emailVerifiedAt} IS NOT NULL`)).limit(1) : [];
      const payload = { method: "manual_external", channel: "whatsapp", verificationStatus: "verified",
        paymentReference: input.reference, receivedAt: input.receivedAt.toISOString() };

      if (input.kind === "expedition") {
        const [departure] = await tx.select({
          id: expeditionDepartures.id, expeditionId: expeditions.id, currency: expeditions.currency,
          startsAt: expeditionDepartures.startsAt, status: expeditions.status,
          requiredAcademyCourseId: expeditions.requiredAcademyCourseId
        }).from(expeditionDepartures).innerJoin(expeditions, eq(expeditions.id, expeditionDepartures.expeditionId))
          .where(eq(expeditionDepartures.id, input.targetId)).limit(1).for("update", { of: expeditionDepartures });
        if (!departure || departure.currency !== input.currency) throw new ExternalPaymentError("departure");
        if (input.refundReference) {
          await tx.update(paymentOperations).set({
            operationType: "whatsapp_unbooked_refund",
            metadata: { entityId: departure.id, receivedAt: input.receivedAt.toISOString(), refundReference: input.refundReference }
          }).where(eq(paymentOperations.id, operation.id));
          await tx.insert(adminAuditLogs).values({
            actorUserId: adminId, action: "payment.whatsapp.refund_recorded", entityType: "expedition_departure", entityId: departure.id,
            metadata: { paymentOperationId: operation.id }
          });
          return { entityId: departure.id };
        }
        if (departure.status !== "published" || departure.startsAt <= now) throw new ExternalPaymentError("departure");
        if (departure.requiredAcademyCourseId) {
          const [certificate] = user ? await tx.select({ id: courseCertificates.id }).from(courseCertificates)
            .where(and(eq(courseCertificates.userId, user.id), eq(courseCertificates.courseId, departure.requiredAcademyCourseId))).limit(1) : [];
          if (!certificate) throw new ExternalPaymentError("academy");
        }
        const [request] = input.requestId ? await tx.select().from(expeditionInterestRequests)
          .where(eq(expeditionInterestRequests.id, input.requestId)).for("update") : [];
        if (input.requestId && (!request || request.bookingId || !user || request.userId !== user.id ||
            request.expeditionId !== departure.expeditionId || ["declined", "cancelled"].includes(request.status))) {
          throw new ExternalPaymentError("request");
        }
        const [booking] = await tx.insert(expeditionBookings).values({
          expeditionId: departure.expeditionId, departureId: departure.id, userId: user?.id,
          bookingCode: `TRB-EXP-${now.getUTCFullYear()}-${operationCode.slice(3, 23).toUpperCase()}`,
          contactName: input.contactName, contactEmail: input.contactEmail, participantsCount: input.participants.length,
          totalAmount: input.amount, currency: input.currency, bookedAt: now
        }).returning({ id: expeditionBookings.id });
        entityId = bookingId = booking.id;
        await tx.insert(expeditionBookingPayments).values({
          bookingId, provider: "manual_external", providerReference: operationCode, status: "created", payload
        });
        await tx.insert(expeditionParticipants).values(input.participants.map((fullName, index) => ({
          bookingId: booking.id, fullName, email: index === 0 ? input.contactEmail : null
        })));
        await transitionExpeditionBookingPayment(tx as unknown as typeof db, { bookingId, nextStatus: "paid", providerReference: operationCode, processedByUserId: adminId, now });
        if (request) await tx.update(expeditionInterestRequests).set({ bookingId, status: "converted", updatedAt: now })
          .where(eq(expeditionInterestRequests.id, request.id));
      } else {
        const [campaign] = await tx.select({ id: campaigns.id, currency: campaigns.currency }).from(campaigns)
          .where(eq(campaigns.id, input.targetId)).limit(1);
        if (!campaign || campaign.currency !== input.currency) throw new ExternalPaymentError("campaign");
        const [donation] = await tx.insert(donations).values({
          campaignId: campaign.id, userId: user?.id, donorName: input.contactName,
          donorEmail: input.contactEmail || null, amount: input.amount, currency: input.currency, createdAt: input.receivedAt
        }).returning({ id: donations.id });
        entityId = donationId = donation.id;
        await tx.insert(paymentTransactions).values({
          donationId, provider: "manual_external", providerReference: operationCode, status: "created",
          payload: { ...payload, contributionIntent: input.kind === "adoption" ? "coral" : "one-time" }
        });
        await transitionDonationPayment(tx as unknown as typeof db, { donationId, nextStatus: "paid", providerReference: operationCode, processedByUserId: adminId, now });
      }
    }

    await tx.update(paymentOperations).set({ donationId, bookingId, metadata: { entityId, receivedAt: input.receivedAt.toISOString() } })
      .where(eq(paymentOperations.id, operation.id));
    await tx.insert(adminAuditLogs).values({
      actorUserId: adminId, action: "payment.whatsapp.recorded", entityType: input.kind, entityId,
      metadata: { paymentOperationId: operation.id }
    });
    return { entityId, bookingId, donationId };
  });
}

async function recordCorporateContribution(tx: Transaction, input: ExternalPaymentInput, adminId: string, now: Date) {
  const [candidate] = await tx.select().from(corporatePrograms).where(eq(corporatePrograms.id, input.targetId)).for("update");
  const program = requireRecord(candidate, "program");
  const [project] = input.corporateCampaignId ? await tx.select().from(campaigns)
    .where(eq(campaigns.id, input.corporateCampaignId)).limit(1) : [];
  const campaign = requireRecord(project, "campaign");
  if (program.currency !== input.currency || (input.countsTowardGoal && campaign.currency !== input.currency)) {
    throw new ExternalPaymentError("currency");
  }
  const [previous] = await tx.select().from(corporateContributions).where(and(
    eq(corporateContributions.programId, program.id), eq(corporateContributions.campaignId, campaign.id),
    eq(corporateContributions.contributionType, "csr")
  )).limit(1);
  if (previous && previous.currency !== input.currency) throw new ExternalPaymentError("currency");

  const receivedBefore = previous && ["verified", "disbursed"].includes(previous.status) ? Number(previous.amount) : 0;
  if (receivedBefore > 0 && previous?.countsTowardCampaignGoal !== input.countsTowardGoal) {
    throw new ExternalPaymentError("goal-policy");
  }
  const amount = (receivedBefore + Number(input.amount)).toFixed(2);
  const referenceCode = previous?.referenceCode ?? paymentReferenceCode("WA-CORP", input.reference);
  const contribution = {
    amount, currency: input.currency, status: "verified", countsTowardCampaignGoal: input.countsTowardGoal,
    contributionDate: input.receivedAt, updatedAt: now
  };
  const [row] = await tx.insert(corporateContributions).values({
    ...contribution, referenceCode, contributionType: "csr", corporateAccountId: program.corporateAccountId,
    programId: program.id, campaignId: campaign.id, createdByUserId: adminId
  }).onConflictDoUpdate({
    target: [corporateContributions.programId, corporateContributions.campaignId, corporateContributions.contributionType],
    set: contribution
  }).returning({ id: corporateContributions.id });

  await tx.insert(corporateProjectPortfolio).values({
    programId: program.id, campaignId: campaign.id, allocationAmount: amount, status: "funded"
  }).onConflictDoUpdate({
    target: [corporateProjectPortfolio.programId, corporateProjectPortfolio.campaignId],
    set: { allocationAmount: amount }
  });
  const delta = campaignRaisedDelta(previous ? { ...previous, amount: Number(previous.amount) } : null, { ...contribution, amount: Number(amount) });
  if (delta) await tx.update(campaigns).set({ raisedAmount: sql`greatest(0, ${campaigns.raisedAmount} + ${delta.toFixed(2)}::numeric)` })
    .where(eq(campaigns.id, campaign.id));
  return row.id;
}

export async function queueLegacyProviderNotice(input: {
  provider: string;
  reference: string;
  observedStatus: string;
  currentStatus: string;
  donationId?: string | null;
  bookingId?: string | null;
  amount?: number;
  currency?: string;
}) {
  if (input.observedStatus === input.currentStatus || input.observedStatus === "pending") return;
  await db.insert(paymentOperations).values({
    operationCode: paymentReferenceCode("WA-LEGACY", `${input.provider}|${input.reference}|${input.observedStatus}`),
    operationType: "legacy_provider_notice",
    entityType: input.bookingId ? "expedition_booking" : "donation",
    status: "pending", provider: input.provider, providerReference: input.reference,
    donationId: input.donationId, bookingId: input.bookingId, amount: input.amount?.toFixed(2), currency: input.currency,
    reason: "Provider update received after checkout cutover.",
    metadata: { observedStatus: input.observedStatus }
  }).onConflictDoNothing({ target: paymentOperations.operationCode });
}
