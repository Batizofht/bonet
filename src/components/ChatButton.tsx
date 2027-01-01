"use client";
import type { ComponentProps } from "react";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/components/T";

/** The floating "Chat with us" button */
export function ChatButton(props: ComponentProps<"button">) {
  const lang = useLang();
  const L = (en: string, fr: string, ch: string) => (lang === "fr" ? fr : lang === "ch" ? ch : en);
  return (
    <button
      type="button"
      data-no-reveal
      className="fixed bottom-5 right-5 z-40 flex h-12 items-center gap-2.5 rounded-full bg-ink-900 pl-4 pr-5 font-display text-[13.5px] font-semibold text-white shadow-[0_10px_30px_rgba(7,16,29,0.35)] ring-1 ring-white/10 transition-colors hover:bg-ink-700"
      aria-label={L("Open chat", "Ouvrir la discussion", "打开聊天")}
      {...props}
    >
      <MessageCircle className="h-5 w-5 text-gold-500" />
      {L("Chat with us", "Discuter", "在线咨询")}
    </button>
  );
}
