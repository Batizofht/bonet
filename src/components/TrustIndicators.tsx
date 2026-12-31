"use client";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { AGENCIES } from "@/lib/company";

/** The government bodies Bonet files with on clients' behalf */
const TrustIndicators = () => {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  const roles: Record<string, string> = {
    RDB: L("Company registration and investment certificates", "Immatriculation des sociétés et certificats d'investissement", "公司注册与投资证书"),
    RRA: L("TIN, VAT registration and tax declarations", "NIF, enregistrement à la TVA et déclarations fiscales", "税号、增值税登记与纳税申报"),
    RSSB: L("Employer registration and monthly contributions", "Immatriculation de l'employeur et cotisations mensuelles", "雇主登记与每月缴费"),
    DGIE: L("Work and residence permits", "Permis de travail et de séjour", "工作与居留许可"),
  };

  return (
    <section className="border-t border-line bg-white py-14 md:py-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="h-display text-[1.6rem] md:text-[1.9rem]">
              {L("Agencies we file with on your behalf", "Les administrations auprès desquelles nous agissons pour vous", "我们代您办理申报的机构")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
              {L(
                "We prepare each application, submit it and follow it until the certificate or permit is issued in your name.",
                "Nous préparons chaque dossier, le déposons et le suivons jusqu'à la délivrance du certificat ou du permis à votre nom.",
                "我们准备每份申请、递交并跟进，直至以您的名义签发证书或许可。"
              )}
            </p>
          </div>
          <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
            {AGENCIES.map((a, i) => (
              <li key={a.short} className={`border-b border-line ${i % 2 === 1 ? "sm:border-l" : ""}`}>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className={`group block py-5 ${i % 2 === 1 ? "sm:pl-8" : "sm:pr-8"}`}>
                  <span className="flex items-center justify-between gap-4">
                    <span className="font-display text-[1.15rem] font-semibold text-ink-900">{a.short}</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-gold-600" />
                  </span>
                  <span className="mt-0.5 block text-[14.5px] text-ink-700">{a.name}</span>
                  <span className="mt-1 block text-[13.5px] text-ink-500">{roles[a.short]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
