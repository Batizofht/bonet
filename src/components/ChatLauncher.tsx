"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { ChatButton } from "./ChatButton";

const load = () => import("@/components/bot");
const ChatBot = dynamic(load, { ssr: false, loading: () => <ChatButton aria-busy /> });

/** Shows the chat button; the chat itself is downloaded only when someone reaches for it */
export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  if (open) return <ChatBot />;
  return <ChatButton onPointerEnter={load} onFocus={load} onClick={() => setOpen(true)} />;
}
