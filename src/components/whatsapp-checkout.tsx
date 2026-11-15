import { MessageCircle } from "lucide-react";

import { terumbuWhatsApp, type WhatsAppTopic } from "@/lib/whatsapp";

export function WhatsAppCheckout({ topic, locale, context }: {
  topic: WhatsAppTopic;
  locale: "id" | "en";
  context?: readonly (string | null | undefined)[];
}) {
  const id = locale === "id";
  return (
    <main className="terumbu-editorial mx-auto my-16 max-w-2xl rounded-3xl border border-ocean-900/10 bg-white p-8 shadow-soft sm:p-12">
      <h1 className="text-4xl font-bold text-ocean-900">{id ? "Lanjutkan melalui WhatsApp" : "Continue on WhatsApp"}</h1>
      <p className="mt-4 text-ocean-900/75">
        {id
          ? "Tim Terumbu akan membantu mengonfirmasi detail dan memberikan instruksi pembayaran melalui WhatsApp. Jika sudah membayar, hubungi kami untuk mencocokkan catatan sebelum membayar lagi."
          : "The Terumbu team will confirm the details and share payment instructions on WhatsApp. If you already paid, contact us to check your record before paying again."}
      </p>
      <a href={terumbuWhatsApp(topic, locale, context)} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0057e5] px-6 font-bold text-white hover:bg-[#0a2776]">
        <MessageCircle size={18} aria-hidden="true" /> {id ? "Hubungi Terumbu" : "Contact Terumbu"}
      </a>
    </main>
  );
}
