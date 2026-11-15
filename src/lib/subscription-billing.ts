import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { and, asc, eq, inArray, lte } from "drizzle-orm";

import { db } from "@/db/client";
import {
  campaigns,
  donationSubscriptions,
  donations,
  paymentTransactions,
  userPaymentMethods
} from "@/db/schema";
import {
  activeSubscriptionStatuses,
  isSubscriptionDue,
  monthlySubscriptionCycleKey,
  nextFailedSubscriptionRetryDate
} from "@/lib/billing-lifecycle";
import { sendTransactionalEmail } from "@/lib/email";
import { demoGatewayChargeSubscription } from "@/lib/payment-provider";
import { transitionDonationPayment } from "@/lib/payment-workflows";

type DatabaseLike = typeof db;

export type MonthlyBillingRunSummary = {
  scanned: number;
  charged: number;
  failed: number;
  skipped: number;
  receiptsQueued: number;
  failureEmailsQueued: number;
};

export function emptyMonthlyBillingRunSummary(): MonthlyBillingRunSummary {
  return {
    scanned: 0,
    charged: 0,
    failed: 0,
    skipped: 0,
    receiptsQueued: 0,
    failureEmailsQueued: 0
  };
}

export async function processDueDonationSubscriptions(input: {
  database?: DatabaseLike;
  now?: Date;
  limit?: number;
  processedByUserId?: string | null;
} = {}) {
  const database = input.database ?? db;
  const now = input.now ?? new Date();
  const limit = Math.max(1, Math.min(100, input.limit ?? 25));
  const summary = emptyMonthlyBillingRunSummary();
  if (usesWhatsAppOperations()) return summary;

  const subscriptionRows = await database
    .select({
      id: donationSubscriptions.id,
      campaignId: donationSubscriptions.campaignId,
      userId: donationSubscriptions.userId,
      paymentMethodId: donationSubscriptions.paymentMethodId,
      donorName: donationSubscriptions.donorName,
      donorEmail: donationSubscriptions.donorEmail,
      amount: donationSubscriptions.amount,
      currency: donationSubscriptions.currency,
      status: donationSubscriptions.status,
      providerSubscriptionReference: donationSubscriptions.providerSubscriptionReference,
      nextBillingAt: donationSubscriptions.nextBillingAt,
      campaignTitle: campaigns.title,
      paymentMethodStatus: userPaymentMethods.status,
      paymentMethodLast4: userPaymentMethods.last4
    })
    .from(donationSubscriptions)
    .innerJoin(campaigns, eq(donationSubscriptions.campaignId, campaigns.id))
    .leftJoin(userPaymentMethods, eq(donationSubscriptions.paymentMethodId, userPaymentMethods.id))
    .where(and(inArray(donationSubscriptions.status, [...activeSubscriptionStatuses]), lte(donationSubscriptions.nextBillingAt, now)))
    .orderBy(asc(donationSubscriptions.nextBillingAt))
    .limit(limit);

  summary.scanned = subscriptionRows.length;

  for (const subscription of subscriptionRows) {
    if (!isSubscriptionDue(subscription, now) || !subscription.nextBillingAt) {
      summary.skipped += 1;
      continue;
    }

    const cycleBillingAt = subscription.nextBillingAt;
    const idempotencyKey = monthlySubscriptionCycleKey(subscription.id, cycleBillingAt);
    let [claimedDonation] = await database
      .insert(donations)
      .values({
        campaignId: subscription.campaignId,
        userId: subscription.userId,
        subscriptionId: subscription.id,
        idempotencyKey,
        donorName: subscription.donorName,
        donorEmail: subscription.donorEmail,
        amount: subscription.amount,
        currency: subscription.currency,
        status: "created",
        message: `Monthly contribution for ${subscription.campaignTitle}`,
        createdAt: now
      })
      .onConflictDoNothing({
        target: donations.idempotencyKey
      })
      .returning({ id: donations.id });

    if (!claimedDonation) {
      const [existingCycle] = await database
        .select({
          id: donations.id,
          status: donations.status,
          createdAt: donations.createdAt,
          paymentTransactionId: paymentTransactions.id
        })
        .from(donations)
        .leftJoin(paymentTransactions, eq(paymentTransactions.donationId, donations.id))
        .where(eq(donations.idempotencyKey, idempotencyKey))
        .limit(1);

      const staleBefore = new Date(now.getTime() - 15 * 60 * 1000);
      const recoverableStaleClaim =
        existingCycle?.status === "created" &&
        !existingCycle.paymentTransactionId &&
        existingCycle.createdAt <= staleBefore;

      if (!recoverableStaleClaim) {
        summary.skipped += 1;
        continue;
      }

      const [reclaimed] = await database
        .update(donations)
        .set({ createdAt: now })
        .where(
          and(
            eq(donations.id, existingCycle.id),
            eq(donations.status, "created"),
            lte(donations.createdAt, staleBefore)
          )
        )
        .returning({ id: donations.id });

      if (!reclaimed) {
        summary.skipped += 1;
        continue;
      }

      // Touching createdAt acts as a short lease: another worker can no longer
      // consider this claim stale while this worker reconciles it.
      claimedDonation = reclaimed;
    }

    const donationId = claimedDonation.id;

    const amount = Number(subscription.amount);
    const providerResult = demoGatewayChargeSubscription({
      idempotencyKey,
      amount,
      currency: subscription.currency,
      paymentMethod: {
        status: subscription.paymentMethodStatus,
        last4: subscription.paymentMethodLast4
      },
      now
    });

    const result = await database.transaction(async (tx) => {
      await tx.insert(paymentTransactions).values({
        donationId: donationId,
        paymentMethodId: subscription.paymentMethodId,
        provider: providerResult.provider,
        providerReference: providerResult.providerReference,
        status: "created",
        payload: {
          method: "recurring_subscription",
          contributionIntent: "monthly",
          interval: "month",
          subscriptionId: subscription.id,
          providerSubscriptionReference: subscription.providerSubscriptionReference,
          subscriptionCycleAt: cycleBillingAt.toISOString(),
          providerStatus: providerResult.rawStatus,
          idempotencyKey,
          ...providerResult.metadata
        },
        updatedAt: now
      });

      const transition = await transitionDonationPayment(tx as unknown as typeof db, {
        donationId: donationId,
        nextStatus: providerResult.status,
        providerReference: providerResult.providerReference,
        paymentMethodId: subscription.paymentMethodId,
        providerPayload: {
          method: "recurring_subscription",
          contributionIntent: "monthly",
          interval: "month",
          subscriptionId: subscription.id,
          providerSubscriptionReference: subscription.providerSubscriptionReference,
          subscriptionCycleAt: cycleBillingAt.toISOString(),
          providerStatus: providerResult.rawStatus,
          providerProcessedAt: providerResult.processedAt.toISOString(),
          idempotencyKey,
          ...providerResult.metadata
        },
        processedByUserId: input.processedByUserId ?? null,
        operationType: "subscription_charge",
        now
      });

      if (providerResult.status !== "paid") {
        await tx
          .update(donationSubscriptions)
          .set({
            status: "past_due",
            nextBillingAt: nextFailedSubscriptionRetryDate(now),
            updatedAt: now
          })
          .where(eq(donationSubscriptions.id, subscription.id));
      }

      return transition;
    });

    if (providerResult.status === "paid") {
      summary.charged += 1;

      if (result?.receiptCreated && result.receiptNumber) {
        await sendTransactionalEmail({
          userId: subscription.userId,
          recipientEmail: subscription.donorEmail,
          subject: "Your monthly Terumbu donation receipt",
          template: "monthly_donation_receipt",
          payload: {
            receiptNumber: result.receiptNumber,
            donationId: donationId,
            campaign: subscription.campaignTitle,
            amount,
            currency: subscription.currency
          }
        });
        summary.receiptsQueued += 1;
      }
    } else {
      summary.failed += 1;

      await sendTransactionalEmail({
        userId: subscription.userId,
        recipientEmail: subscription.donorEmail,
        subject: "Monthly Terumbu donation payment failed",
        template: "monthly_donation_failed",
        payload: {
          subscriptionId: subscription.id,
          donationId: donationId,
          campaign: subscription.campaignTitle,
          amount,
          currency: subscription.currency,
          retryAt: nextFailedSubscriptionRetryDate(now).toISOString()
        }
      });
      summary.failureEmailsQueued += 1;
    }
  }

  return summary;
}
