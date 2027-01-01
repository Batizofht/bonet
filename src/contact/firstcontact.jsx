"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Breadcrumbs } from "@/components/ui/kit";

const FirstContact = () => {
  const { i18n } = useTranslation();
  const L = (en, fr, ch) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <Image src="/assets/images/kiga1.jpeg" alt={L("Kigali skyline at dusk", "Kigali au crépuscule", "黄昏时分的基加利天际线")} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/95 via-ink-950/80 to-ink-950/40" />
      <div className="container-x pb-36 pt-16 md:pb-44 md:pt-24">
        <Breadcrumbs light items={[{ name: L("Home", "Accueil", "首页"), href: "/" }, { name: L("Contact", "Contact", "联系我们") }]} />
        <h1 className="h-display mt-7 max-w-3xl !text-white text-[2.1rem] sm:text-[2.6rem] md:text-[3.1rem]">
          {L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/70">
          {L(
            "Free, in English, French or Chinese. You receive a written proposal within 48 hours of the call.",
            "Gratuit, en anglais, en français ou en chinois. Vous recevez une proposition écrite dans les 48 heures suivant l'appel.",
            "免费，可用英语、法语或中文。通话后48小时内，您将收到书面方案。"
          )}
        </p>
      </div>
    </section>
  );
};

export default FirstContact;
