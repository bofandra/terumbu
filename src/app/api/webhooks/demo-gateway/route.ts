import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { queueLegacyProviderNotice } from "@/lib/external-payment-records";
import { and, eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import { db } from "@/db/client";
import {
  expeditionBookingPayments,
  paymentTransactions
} from "@/db/schema";
import { demoGatewayWebhookSecret, isValidDemoGatewayWebhookSignature } from "@/lib/demo-gateway-webhook";
import { transitionDonationPayment, transitionExpeditionBookingPayment } from "@/lib/payment-workflows";

type WebhookPayload = {
  providerReference?: string;
  status?: "paid" | "failed" | "expired" | "refunded";
};

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("x-terumbu-signature");
  const webhookSecret = demoGatewayWebhookSecret();

  if (!webhookSecret) {
    return NextResponse.json({ error: "Demo gateway webhook is not configured." }, { status: 503 });
  }

  if (!isValidDemoGatewayWebhookSignature(body, signature, webhookSecret)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let payload: WebhookPayload | null = null;

  try {
    payload = JSON.parse(body || "null") as WebhookPayload | null;
  } catch {
    return NextResponse.json({ error: "Invalid demo webhook payload." }, { status: 400 });
  }

  if (!payload?.providerReference || !payload.status || !["paid", "failed", "expired", "refunded"].includes(payload.status)) {
    return NextResponse.json({ error: "Invalid demo webhook payload." }, { status: 400 });
  }

  const providerReference = payload.providerReference;
  const status = payload.status;
  const now = new Date();

  const [donationTransaction] = await db
    .select({
      donationId: paymentTransactions.donationId,
      status: paymentTransactions.status
    })
    .from(paymentTransactions)
    .where(and(eq(paymentTransactions.provider, "demo_gateway"), eq(paymentTransactions.providerReference, providerReference)))
    .limit(1);

  if (donationTransaction?.donationId) {
    const donationId = donationTransaction.donationId;

    if (usesWhatsAppOperations()) {
      await queueLegacyProviderNotice({ provider: "demo_gateway", reference: providerReference,
        observedStatus: status, currentStatus: donationTransaction.status, donationId: donationTransaction.donationId });
      return NextResponse.json({ ok: true, manualReview: true });
    }

    await db.transaction(async (tx) => {
      await transitionDonationPayment(tx as unknown as typeof db, {
        donationId,
        nextStatus: status,
        providerReference,
        providerPayload: payload,
        operationType: "webhook",
        now
      });
    });

    return NextResponse.json({ ok: true, type: "donation" });
  }

  const [bookingTransaction] = await db
    .select({
      bookingId: expeditionBookingPayments.bookingId,
      status: expeditionBookingPayments.status
    })
    .from(expeditionBookingPayments)
    .where(and(eq(expeditionBookingPayments.provider, "demo_gateway"), eq(expeditionBookingPayments.providerReference, providerReference)))
    .limit(1);

  if (bookingTransaction) {
    if (usesWhatsAppOperations()) {
      await queueLegacyProviderNotice({ provider: "demo_gateway", reference: providerReference,
        observedStatus: status, currentStatus: bookingTransaction.status, bookingId: bookingTransaction.bookingId });
      return NextResponse.json({ ok: true, manualReview: true });
    }

    await db.transaction(async (tx) => {
      await transitionExpeditionBookingPayment(tx as unknown as typeof db, {
        bookingId: bookingTransaction.bookingId,
        nextStatus: status,
        providerReference,
        providerPayload: payload,
        operationType: "webhook",
        now
      });
    });

    return NextResponse.json({ ok: true, type: "expedition" });
  }

  return NextResponse.json({ error: "Reference not found." }, { status: 404 });
}
