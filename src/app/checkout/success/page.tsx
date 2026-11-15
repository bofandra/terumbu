import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { getPreferredLocale } from "@/lib/user-preferences";
import { terumbuWhatsApp } from "@/lib/whatsapp";
import Link from "next/link";

import { ExpeditionShareButtons } from "@/components/expedition-share-buttons";
import { MidtransPaymentStatus } from "@/components/midtrans-payment-status";
import { ButtonLink } from "@/components/ui/button";
import { getSessionUser } from "@/lib/auth";
import { referralCodeForUser } from "@/lib/referrals";

export const metadata = {
  title: "Checkout Success"
};

type CheckoutSuccessPageProps = {
  searchParams?: Promise<{
    status?: string;
    type?: string;
    id?: string;
    expedition?: string;
    ref?: string;
    method?: string;
  }>;
};

export default async function CheckoutSuccessPage({ searchParams }: CheckoutSuccessPageProps) {
  const [params, sessionUser, locale] = await Promise.all([searchParams, getSessionUser(), getPreferredLocale()]);
  const shareReferralCode = sessionUser ? referralCodeForUser(sessionUser.id) : null;
  const midtransFlow = params?.method === "midtrans" && (params?.type === "donation" || params?.type === "expedition");
  const failed = !midtransFlow && params?.status === "failed";
  const pending = !midtransFlow && params?.status === "pending";
  const midtransPending = midtransFlow;
  const typeLabel = params?.type === "expedition" ? "booking" : "donation";
  const isExpedition = params?.type === "expedition";
  const title = failed
    ? "Payment was not completed"
    : midtransPending
      ? "Payment is awaiting verification"
    : pending
      ? isExpedition
        ? "Your expedition request is recorded"
        : "Payment proof submitted"
      : "Your impact is recorded";
  const body = failed
    ? `This ${typeLabel} was not paid, so it remains available for support review.`
    : midtransPending
      ? isExpedition
        ? "Your Midtrans checkout has returned to Terumbu. The expedition is confirmed only after the provider verifies payment and seats are still available. Do not pay again while verification is pending."
        : "Your Midtrans checkout has returned to Terumbu. Payment will be confirmed only after an authenticated provider notification. Do not pay twice while verification is pending."
    : pending
      ? isExpedition
        ? "Your booking request and payment proof are recorded. Seats are only reserved after payment verification confirms availability."
        : `Your ${typeLabel} proof has been received and is waiting for manual admin verification.`
      : `This ${typeLabel} has been recorded, and the related dashboard and receipt details are being updated.`;

  return (
    <main className="flex min-h-screen items-center bg-sand-50 px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-soft">
        <Link href="/" className="text-xl font-bold text-ocean-900">
          Terumbu.eco
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-normal text-ocean-900">{title}</h1>
        <p className="mt-3 text-ocean-900/68">{body}</p>
        {usesWhatsAppOperations() && (failed || pending || midtransPending) ? (
          <div className="mt-4 rounded-xl bg-ocean-50 p-4">
            <p>{locale === "id" ? "Admin Terumbu akan mencocokkan pembayaran lama. Jika sudah membayar, hubungi kami sebelum melakukan transfer lain." : "Terumbu will reconcile your original payment. If you already paid, contact us before sending another transfer."}</p>
            <a className="mt-3 inline-flex font-bold text-ocean-700 underline" href={terumbuWhatsApp(isExpedition ? "expedition" : "donation", locale)}>
              {locale === "id" ? "Hubungi Terumbu via WhatsApp" : "Contact Terumbu on WhatsApp"}
            </a>
          </div>
        ) : null}
        {midtransFlow && params?.id ? (
          <MidtransPaymentStatus type={params.type as "donation" | "expedition"} checkoutId={params.id} />
        ) : null}
        {!sessionUser && !failed ? (
          <p className="mt-4 rounded-xl bg-ocean-50 px-4 py-3 text-sm font-semibold leading-6 text-ocean-900/64">
            You checked out as a guest. Status updates will use the email you entered at checkout; this guest record is not shown in a personal dashboard.
          </p>
        ) : null}
        <ButtonLink
          href={
            failed
              ? params?.type === "expedition"
                ? params?.expedition
                  ? `/expeditions/${params.expedition}`
                  : "/expeditions"
                : "/campaigns"
              : sessionUser
                ? "/dashboard"
                : params?.type === "expedition"
                  ? "/expeditions"
                  : "/campaigns"
          }
          className="mt-7"
        >
          {failed ? (params?.type === "expedition" ? "Return to Expedition" : "Return to Campaigns") : sessionUser ? "View Dashboard" : params?.type === "expedition" ? "Explore Expeditions" : "Explore Projects"}
        </ButtonLink>
        {isExpedition && params?.expedition ? (
          <div className="mt-7 border-t border-ocean-900/10 pt-6 text-left">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-coral-700">Travel together</p>
            <h2 className="mt-2 text-xl font-bold text-ocean-900">Invite friends to join this expedition</h2>
            <p className="mt-2 text-sm leading-6 text-ocean-900/62">
              Share the expedition while your booking is being confirmed. Signed-in travelers receive personal referral attribution; guest shares remain untracked.
            </p>
            <div className="mt-4">
              <ExpeditionShareButtons
                slug={params.expedition}
                title="Terumbu.eco conservation expedition"
                referralCode={shareReferralCode}
              />
            </div>
          </div>
        ) : null}
      </section>
    </main>
  );
}
