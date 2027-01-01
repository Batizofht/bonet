"use client";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import BookingCards from "./CardHome";
import { COMPANY } from "@/lib/company";

export default function FirstHome() {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  // Facts only: each one can be checked on this site or at the agency named
  const facts = [
    { value: String(COMPANY.foundedYear), label: L("Founded in Kigali", "Fondé à Kigali", "成立于基加利") },
    { value: L("48 hours", "48 heures", "48小时"), label: L("Written proposal after your call", "Proposition écrite après votre appel", "通话后提供书面方案") },
    { value: "0 RWF", label: L("RDB registration fee", "Frais d'immatriculation RDB", "RDB注册费") },
    { value: L("EN · FR · 中文", "FR · EN · 中文", "中文 · EN · FR"), label: L("Languages we work in", "Langues de travail", "工作语言") },
  ];

  return (
    <>
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-ink-950 text-white md:min-h-[620px]">
        <Image
          src="/assets/photos/kcc-aerial.jpg"
          alt={L("Kigali Convention Centre and the Kigali skyline, Rwanda", "Le Kigali Convention Centre et la ville de Kigali, Rwanda", "卢旺达基加利会议中心与城市天际线")}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={72}
          className="-z-20 object-cover object-[65%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,16,29,0.96)_0%,rgba(7,16,29,0.86)_40%,rgba(7,16,29,0.4)_75%,rgba(7,16,29,0.25)_100%)]" />

        <div className="container-x py-20">
          <div className="max-w-[700px]">
            <h1 className="h-display !text-white text-[2.2rem] sm:text-[2.8rem] lg:text-[3.25rem]">
              {L("Start and run your company in Rwanda", "Créez et gérez votre société au Rwanda", "在卢旺达设立并运营您的公司")}
            </h1>
            <p className="mt-6 text-[1.08rem] leading-relaxed text-white/80 md:text-[1.15rem]">
              {L(
                "Bonet Elite Services is a Kigali firm for foreign investors. We register your company with RDB, obtain investment certificates and work permits, run payroll, recruit staff and settle your team in Kigali.",
                "Bonet Elite Services est un cabinet de Kigali au service des investisseurs étrangers. Nous immatriculons votre société auprès du RDB, obtenons certificats d'investissement et permis de travail, gérons la paie, recrutons et installons votre équipe à Kigali.",
                "Bonet Elite Services 是一家位于基加利、服务外国投资者的公司。我们为您在RDB注册公司，办理投资证书和工作许可，代发薪资、招聘员工，并协助您的团队在基加利安顿。"
              )}
            </p>
            <p className="mt-3 text-[15px] text-white/60">
              {L(
                "No minimum capital and a 15% preferential corporate tax rate, for qualifying investments.",
                "Pas de capital minimum et un taux d'impôt préférentiel de 15 %, pour les investissements éligibles.",
                "合格投资可享受无最低资本要求及15%的优惠企业所得税税率。"
              )}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-gold btn-lg">
                {L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn btn-ghost-light btn-lg">{L("See our services", "Voir nos services", "查看服务")}</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-white/[0.06] bg-ink-900">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          {facts.map((s, i) => (
            <div key={i} className={`flex flex-col py-6 md:py-7 ${i > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-white/10 pl-6" : ""} ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""}`}>
              <dt className="order-2 mt-2 text-[13px] leading-snug text-white/55">{s.label}</dt>
              <dd className="order-1 font-display text-[1.35rem] font-semibold leading-none text-white md:text-[1.5rem]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <BookingCards />
    </>
  );
}
