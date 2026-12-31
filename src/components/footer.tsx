"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CtaBand, FaqList, WhatsAppButton } from "./ui/kit";
import { HOME_FAQS } from "@/content/home-faq";

/**
 * Homepage FAQ and closing call to action. The questions are part of the
 * page itself (not loaded afterwards), so they are in the page source and
 * match the FAQ structured data written in app/page.tsx.
 */
export default function FAQ() {
  const { i18n } = useTranslation();
  const lang = i18n.language === "fr" ? "fr" : i18n.language === "ch" ? "ch" : "en";
  const L = (en: string, fr: string, ch: string) => (lang === "fr" ? fr : lang === "ch" ? ch : en);

  return (
    <>
      <section className="border-t border-line bg-white py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]">
              {L("Questions investors ask us", "Les questions que posent les investisseurs", "投资者常问的问题")}
            </h2>
            <p className="lead mt-5">
              {L(
                "Short answers on registration, ownership, capital, tax and permits.",
                "Des réponses courtes sur l'immatriculation, la détention, le capital, la fiscalité et les permis.",
                "关于注册、持股、资本、税务和许可的简要解答。"
              )}
            </p>
            <Link href="/faq" className="link-arrow mt-8">
              {L("All questions", "Toutes les questions", "全部问题")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <FaqList items={HOME_FAQS.map((f) => ({ q: f.q[lang], a: f.a[lang] }))} />
        </div>
      </section>

      <CtaBand
        title={L("Tell us what you plan to do in Rwanda", "Parlez-nous de votre projet au Rwanda", "告诉我们您在卢旺达的计划")}
        lead={L(
          "After a 30-minute call you receive a written proposal within 48 hours, with the steps, the timeline and the costs.",
          "Après un appel de 30 minutes, vous recevez sous 48 heures une proposition écrite avec les étapes, le calendrier et les coûts.",
          "30分钟通话后，您将在48小时内收到书面方案，列明步骤、时间表和费用。"
        )}
        actions={
          <>
            <Link href="/contact" className="btn btn-gold btn-lg">
              {L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>
          </>
        }
      />
    </>
  );
}
