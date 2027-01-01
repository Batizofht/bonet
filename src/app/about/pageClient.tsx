"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import Team from "../../aboutUs/Team";
import HowWeWork from "@/components/HowWeWork";
import { PageHero, CtaBand, ButtonLink, WhatsAppButton } from "@/components/ui/kit";
import { COMPANY, AGENCIES } from "@/lib/company";
import { Tx } from "@/components/T";

export default function AboutPageClient() {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);
  const h = COMPANY.hours;

  const facts = [
    { label: L("Founded", "Fondée en", "成立时间"), value: String(COMPANY.foundedYear) },
    { label: L("Legal name", "Raison sociale", "公司名称"), value: COMPANY.legalName },
    { label: L("Company code and TIN", "Code société et NIF", "公司代码及税号"), value: COMPANY.registrationNumber },
    { label: L("Office", "Bureau", "办公地址"), value: `${COMPANY.address.street}, ${COMPANY.address.city}` },
    { label: L("Languages", "Langues", "工作语言"), value: L("English, French, Chinese", "Anglais, français, chinois", "英语、法语、中文") },
    {
      label: L("Opening hours", "Horaires", "营业时间"),
      value: L(
        `Monday to Friday ${h.weekdays.opens} to ${h.weekdays.closes}, Saturday ${h.saturday.opens} to ${h.saturday.closes}`,
        `Du lundi au vendredi de ${h.weekdays.opens} à ${h.weekdays.closes}, le samedi de ${h.saturday.opens} à ${h.saturday.closes}`,
        `周一至周五 ${h.weekdays.opens}–${h.weekdays.closes}，周六 ${h.saturday.opens}–${h.saturday.closes}`
      ),
    },
  ];

  return (
    <>
      <PageHero
        image="/assets/photos/kigali-skyline.jpg"
        imageAlt={L("Kigali at dusk", "Kigali au crépuscule", "黄昏时分的基加利")}
        title={L("About Bonet Elite Services", "À propos de Bonet Elite Services", "关于Bonet Elite Services")}
        lead={L(
          "A firm in Kigali, founded in 2022, that sets up and runs the Rwandan side of foreign companies.",
          "Un cabinet de Kigali, fondé en 2022, qui crée et gère l'activité rwandaise de sociétés étrangères.",
          "一家2022年成立于基加利的公司，为外国企业设立并运营其在卢旺达的业务。"
        )}
        crumbs={[{ name: L("Home", "Accueil", "首页"), href: "/" }, { name: L("About", "À propos", "关于我们") }]}
        actions={
          <>
            <ButtonLink href="/contact?service=consultation" size="lg">{L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}</ButtonLink>
            <WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>
          </>
        }
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <h2 className="h-display text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{L("What we do", "Ce que nous faisons", "我们的业务")}</h2>
            <div className="mt-6 max-w-[680px] space-y-5 text-[1.0625rem] leading-[1.8] text-ink-600">
              <p>
                {L(
                  "Bonet Elite Services Ltd works for foreign investors and companies in Rwanda. We register the company with the Rwanda Development Board, obtain the investment certificate and the work permits, recruit staff, run payroll and help executives and their families settle in Kigali.",
                  "Bonet Elite Services Ltd travaille pour les investisseurs et sociétés étrangers au Rwanda. Nous immatriculons la société auprès du Rwanda Development Board, obtenons le certificat d'investissement et les permis de travail, recrutons le personnel, gérons la paie et aidons les cadres et leur famille à s'installer à Kigali.",
                  "Bonet Elite Services Ltd为在卢旺达的外国投资者和企业服务。我们向卢旺达发展局办理公司注册，取得投资证书和工作许可，招聘员工、管理薪资，并协助高管及其家属在基加利安顿。"
                )}
              </p>
              <p>
                {L(
                  "The work is done by our own lawyer, finance staff and HR director. Each client has one contact at Bonet, and receives a written proposal with the steps, the timeline and the fees before any work starts.",
                  "Le travail est réalisé par notre avocat, notre équipe finance et notre directeur des ressources humaines. Chaque client a un interlocuteur unique chez Bonet et reçoit, avant tout début de travail, une proposition écrite précisant les étapes, le calendrier et les honoraires.",
                  "各项工作由我们自己的律师、财务人员和人力资源总监完成。每位客户在Bonet均有一位专属联系人，并在工作开始前收到列明步骤、时间表和费用的书面方案。"
                )}
              </p>
            </div>
            <dl className="mt-10 max-w-[680px] border-t border-line">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] gap-4 border-b border-line py-3.5 text-[15px]">
                  <dt className="text-ink-500">{f.label}</dt>
                  <dd className="font-medium text-ink-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-sand">
              <Image src="/assets/images/cert.jpg" alt={L("Kigali Convention Centre seen from above", "Le Kigali Convention Centre vu du ciel", "俯瞰基加利会议中心")} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <h2 className="mt-10 font-display text-[1.05rem] font-semibold text-ink-900">{L("Agencies we file with on your behalf", "Administrations auprès desquelles nous déposons pour vous", "我们代您办理手续的机构")}</h2>
            <ul className="mt-4 border-t border-line">
              {AGENCIES.map((a) => (
                <li key={a.short} className="border-b border-line py-3.5 text-[15px]">
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="font-medium text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
                    {a.name} ({a.short})
                  </a>
                  <span className="mt-0.5 block text-ink-500"><Tx t={a.role} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Team />
      <HowWeWork />

      <CtaBand
        title={L("Tell us what you plan to do in Rwanda", "Parlez-nous de votre projet au Rwanda", "告诉我们您在卢旺达的计划")}
        lead={L(
          "We reply with a written proposal within 48 hours of the first call.",
          "Nous répondons par une proposition écrite dans les 48 heures suivant le premier appel.",
          "首次通话后48小时内，我们将以书面方案回复。"
        )}
        actions={<WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>}
      />
    </>
  );
}
