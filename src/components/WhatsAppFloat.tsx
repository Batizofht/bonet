"use client";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/kit";
import { useLang } from "@/components/T";

const LABEL = {
  en: "Chat with Bonet Elite Services on WhatsApp",
  fr: "Écrire à Bonet Elite Services sur WhatsApp",
  ch: "通过WhatsApp联系Bonet Elite Services",
};

/**
 * Floating WhatsApp button, phones and tablets only. Sits bottom-left so it
 * never covers the chat launcher on the right.
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={LABEL[useLang()]}
      data-no-reveal
      className="fixed bottom-5 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_rgba(7,16,29,0.3)] lg:hidden"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
