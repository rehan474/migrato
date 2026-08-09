const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "966553961233";

export function buildWhatsAppLink(message?: string) {
  const defaultMessage =
    "Hello Migrato Dream Jobs, I would like to check my eligibility for a European visa.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
