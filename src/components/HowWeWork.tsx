"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

/**
 * The same three steps on every service page: a 30-minute call, a written
 * proposal within 48 hours, then the work itself.
 */
export default function HowWeWork({ dark = false }: { dark?: boolean }) {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  const steps = [
    {
      title: L("A 30-minute call", "Un appel de 30 minutes", "30分钟通话"),
      text: L(
        "Free, by video or WhatsApp. You tell us what you want to do in Rwanda and we tell you which registrations, permits and taxes apply.",
        "Gratuit, en visio ou sur WhatsApp. Vous nous expliquez votre projet au Rwanda et nous vous indiquons les immatriculations, permis et impôts concernés.",
        "免费，可通过视频或WhatsApp进行。您说明在卢旺达的计划，我们告知需要办理的注册、许可和适用税项。"
      ),
    },
    {
      title: L("A written proposal within 48 hours", "Une proposition écrite sous 48 heures", "48小时内提供书面方案"),
      text: L(
        "The steps, the timeline, the government fees and our fee, in one document. Nothing starts until you agree to it.",
        "Les étapes, le calendrier, les frais administratifs et nos honoraires, dans un seul document. Rien ne démarre sans votre accord.",
        "一份文件列明步骤、时间表、政府费用和我们的服务费。未经您同意，不会开始任何工作。"
      ),
    },
    {
      title: L("We file and keep you informed", "Nous déposons et vous tenons informé", "我们负责申报并随时通报"),
      text: L(
        "One person at Bonet handles your file with the agencies and sends you each certificate as it is issued.",
        "Une seule personne chez Bonet suit votre dossier auprès des administrations et vous envoie chaque certificat dès sa délivrance.",
        "Bonet指定专人与各机构对接您的申请，每份证书签发后即发送给您。"
      ),
    },
  ];

  return (
    <section id="how-we-work" className={dark ? "bg-ink-900 py-16 text-white md:py-24" : "border-t border-line bg-white py-16 md:py-24"}>
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className={`h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem] ${dark ? "!text-white" : ""}`}>
              {L("How we work", "Notre façon de travailler", "我们的工作方式")}
            </h2>
            <p className={`mt-4 text-[1.05rem] leading-relaxed ${dark ? "text-white/70" : "text-ink-500"}`}>
              {L(
                "Our promise: you receive a written proposal within 48 hours of your first call.",
                "Notre engagement : vous recevez une proposition écrite dans les 48 heures suivant votre premier appel.",
                "我们的承诺：首次通话后48小时内，您将收到书面方案。"
              )}
            </p>
          </div>
          <Link href="/contact?service=consultation" className="btn btn-gold btn-lg shrink-0 self-start md:self-auto">
            {L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ol className={`mt-10 grid border-t md:grid-cols-3 ${dark ? "border-white/15" : "border-line"}`}>
          {steps.map((s, i) => (
            <li
              key={i}
              className={`border-b py-7 md:border-b-0 md:py-8 ${dark ? "border-white/15" : "border-line"} ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
            >
              <p className={`font-display text-[13px] font-semibold ${dark ? "text-gold-400" : "text-gold-700"}`}>
                {L(`Step ${i + 1}`, `Étape ${i + 1}`, `第${i + 1}步`)}
              </p>
              <h3 className={`mt-2 text-[1.1rem] font-semibold leading-snug ${dark ? "text-white" : "text-ink-900"}`}>{s.title}</h3>
              <p className={`mt-2.5 text-[15px] leading-relaxed ${dark ? "text-white/65" : "text-ink-500"}`}>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
