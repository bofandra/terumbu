export const TERUMBU_WHATSAPP_NUMBER = "6281284505927";

export type WhatsAppTopic = "contact" | "expedition" | "donation" | "adoption" | "corporate" | "booking-change";

const topics = {
  id: {
    contact: "Saya ingin membahas program konservasi Terumbu.",
    expedition: "Saya ingin merencanakan ekspedisi.",
    donation: "Saya ingin berdonasi.",
    adoption: "Saya ingin mendukung program adopsi.",
    corporate: "Saya ingin membahas pendanaan konservasi untuk perusahaan.",
    "booking-change": "Saya ingin membahas pembayaran perubahan booking."
  },
  en: {
    contact: "I would like to discuss Terumbu's conservation programmes.",
    expedition: "I would like to plan an expedition.",
    donation: "I would like to make a donation.",
    adoption: "I would like to support the adoption programme.",
    corporate: "I would like to discuss corporate conservation funding.",
    "booking-change": "I would like to discuss payment for a booking change."
  }
} as const;

export function terumbuWhatsApp(topic: WhatsAppTopic, locale: "en" | "id", context: readonly (string | null | undefined)[] = []) {
  const text = [locale === "id" ? "Halo Terumbu!" : "Hello Terumbu!", topics[locale][topic], ...context.filter(Boolean)].join("\n");
  return `https://wa.me/${TERUMBU_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
