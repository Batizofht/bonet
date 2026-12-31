/**
 * WhatsApp links. Every link on the site goes to wa.me/250726300260:
 * on a phone it opens the WhatsApp app, on a computer it offers WhatsApp
 * Web or the desktop app.
 */

export const BONET_WHATSAPP = "250726300260";

type WhatsAppTarget = {
  /** International format, digits only. Defaults to the Bonet number. */
  phone?: string;
  /** Pre-filled message body. */
  text?: string;
};

/** https://wa.me/<number>, with an optional pre-filled message */
export const whatsappUrl = ({ phone, text }: WhatsAppTarget = {}): string => {
  const digits = (phone ?? BONET_WHATSAPP).replace(/\D/g, "") || BONET_WHATSAPP;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};

/** Share a text with a contact the visitor picks (no fixed number) */
export const whatsappShareUrl = (text: string): string => `https://wa.me/?text=${encodeURIComponent(text)}`;

/** Kept under its old name so existing imports keep working */
export const whatsappWebUrl = whatsappUrl;

/** Open the chat in a new tab */
export function openWhatsApp(target: WhatsAppTarget = {}): void {
  if (typeof window === "undefined") return;
  window.open(whatsappUrl(target), "_blank", "noopener,noreferrer");
}
