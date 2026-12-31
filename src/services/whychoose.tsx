"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import HowWeWork from "@/components/HowWeWork";

const SOURCES = {
  RDB: "https://rdb.rw/one-stop-centre/",
  RRA: "https://www.rra.gov.rw",
  DGIE: "https://migration.gov.rw/our-services/permit/employment",
} as const;

/** Homepage: the rules investors ask about, with the agency that sets each one */
const WhyRwandaSection = () => {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) =>
    i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en;

  const rows: { topic: string; rule: string; source: keyof typeof SOURCES }[] = [
    {
      topic: L("Company registration", "Immatriculation de société", "公司注册"),
      rule: L("Online at RDB with no government fee. The certificate includes the tax number (TIN).", "En ligne auprès du RDB, sans frais administratifs. Le certificat comprend le numéro fiscal (NIF).", "在RDB在线办理，无政府费用。证书包含税号（TIN）。"),
      source: "RDB",
    },
    {
      topic: L("Foreign ownership", "Détention étrangère", "外资持股"),
      rule: L("100% foreign ownership is allowed. No local shareholder is required.", "La détention à 100 % par des étrangers est autorisée. Aucun associé local n'est exigé.", "允许外资100%持股，无需本地股东。"),
      source: "RDB",
    },
    {
      topic: L("Investment registration", "Enregistrement de l'investissement", "投资登记"),
      rule: L("No minimum amount to register a project. RDB's registration fee is USD 500.", "Aucun montant minimum pour enregistrer un projet. Les frais d'enregistrement du RDB sont de 500 USD.", "登记项目无最低金额要求。RDB登记费为500美元。"),
      source: "RDB",
    },
    {
      topic: L("Corporate income tax", "Impôt sur les sociétés", "企业所得税"),
      rule: L("28% standard rate. 15% for qualifying investments in priority sectors such as exports, energy, transport and ICT.", "Taux normal de 28 %. 15 % pour les investissements éligibles dans les secteurs prioritaires (exportation, énergie, transport, TIC).", "标准税率28%。出口、能源、交通、信息通信等优先行业的合格投资适用15%。"),
      source: "RRA",
    },
    {
      topic: L("International headquarters", "Siège international", "国际总部"),
      rule: L("0% corporate income tax for qualifying investments of USD 10 million or more.", "Impôt sur les sociétés à 0 % pour les investissements éligibles de 10 millions USD ou plus.", "合格投资达1000万美元及以上，企业所得税为0%。"),
      source: "RDB",
    },
    {
      topic: L("VAT", "TVA", "增值税"),
      rule: L("18% standard rate.", "Taux normal de 18 %.", "标准税率18%。"),
      source: "RRA",
    },
    {
      topic: L("Skilled worker permit", "Permis de travailleur qualifié", "技术工人许可"),
      rule: L("Class H1 or H2: RWF 150,000, valid for up to three years (H1) or two years (H2).", "Classe H1 ou H2 : 150 000 RWF, valable jusqu'à trois ans (H1) ou deux ans (H2).", "H1或H2类：150,000卢旺达法郎，有效期最长三年（H1）或两年（H2）。"),
      source: "DGIE",
    },
  ];

  return (
    <>
      <section className="border-t border-line bg-white py-16 md:py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <h2 className="h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]">
              {L("The rules for investors in Rwanda, in brief", "Les règles pour les investisseurs au Rwanda, en bref", "卢旺达投资规定一览")}
            </h2>
            <p className="lead mt-4">
              {L(
                "These are the questions we are asked first. Each answer names the government agency that sets the rule, so you can check it.",
                "Voici les questions que l'on nous pose en premier. Chaque réponse cite l'administration qui fixe la règle, afin que vous puissiez la vérifier.",
                "这些是客户最先问到的问题。每条答案都注明了制定规则的政府机构，便于您核实。"
              )}
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[10px] border border-line">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="bg-sand text-[13px] text-ink-600">
                  <th scope="col" className="px-5 py-3.5 font-display font-semibold">{L("Topic", "Sujet", "事项")}</th>
                  <th scope="col" className="px-5 py-3.5 font-display font-semibold">{L("What applies", "Règle applicable", "适用规定")}</th>
                  <th scope="col" className="px-5 py-3.5 font-display font-semibold">{L("Set by", "Fixé par", "制定机构")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.topic} className="border-t border-line align-top">
                    <th scope="row" className="w-[26%] px-5 py-4 font-display text-[14.5px] font-semibold text-ink-900">{r.topic}</th>
                    <td className="px-5 py-4 leading-relaxed text-ink-600">{r.rule}</td>
                    <td className="w-[90px] px-5 py-4">
                      <a href={SOURCES[r.source]} target="_blank" rel="noopener noreferrer" className="font-medium text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
                        {r.source}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13.5px] text-ink-400">
              {L(
                "Checked in December 2026. Incentives apply to qualifying investments and are confirmed by RDB case by case.",
                "Vérifié en décembre 2026. Les incitations s'appliquent aux investissements éligibles et sont confirmées au cas par cas par le RDB.",
                "信息核实于2026年12月。优惠政策适用于合格投资，由RDB逐案确认。"
              )}
            </p>
            <Link href="/investment" className="link-arrow shrink-0">
              {L("Investment certificate and incentives", "Certificat d'investissement et incitations", "投资证书与优惠政策")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <HowWeWork dark />
    </>
  );
};

export default WhyRwandaSection;
