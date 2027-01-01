"use client";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

/** Homepage service overview: four full-photo cards with rounded corners */
export default function BookingCards() {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  const services = [
    {
      title: L("Company registration and investment", "Immatriculation et investissement", "公司注册与投资"),
      description: L(
        "RDB company registration, TIN, RSSB employer number, licences and the investment certificate.",
        "Immatriculation RDB, NIF, numéro employeur RSSB, licences et certificat d'investissement.",
        "RDB公司注册、税号、RSSB雇主编号、许可证及投资证书。"
      ),
      image: "/assets/images/rdb2.jpg",
      alt: L("Rwanda Development Board building in Kigali", "Siège du Rwanda Development Board à Kigali", "基加利的卢旺达发展局大楼"),
      route: "/business-registration",
    },
    {
      title: L("Business consulting", "Conseil aux entreprises", "商业咨询"),
      description: L(
        "Business plans, feasibility studies, tax compliance and project audits.",
        "Plans d'affaires, études de faisabilité, conformité fiscale et audits de projet.",
        "商业计划、可行性研究、税务合规与项目审计。"
      ),
      image: "/assets/images/s1.jpeg",
      alt: L("Consulting meeting with a client team", "Réunion de conseil avec l'équipe d'un client", "与客户团队的咨询会议"),
      route: "/consulting",
    },
    {
      title: L("HR, payroll and work permits", "RH, paie et permis de travail", "人力资源、薪资与工作许可"),
      description: L(
        "Recruitment, employment contracts, monthly payroll and DGIE work permits.",
        "Recrutement, contrats de travail, paie mensuelle et permis de travail DGIE.",
        "招聘、劳动合同、月度薪资及DGIE工作许可。"
      ),
      image: "/assets/images/s3.jpeg",
      alt: L("Team training session", "Séance de formation d'une équipe", "团队培训"),
      route: "/hr-recruitment",
    },
    {
      title: L("Relocation and executive travel", "Relocalisation et voyages d'affaires", "搬迁安置与高管出行"),
      description: L(
        "Housing, schools and banking for your family, and hotels and drivers for visits.",
        "Logement, écoles et banque pour votre famille, hôtels et chauffeurs pour vos visites.",
        "为家人安排住房、学校和银行，为来访安排酒店和司机。"
      ),
      image: "/assets/images/hot.jpg",
      alt: L("Hotel in Kigali at dusk", "Hôtel à Kigali au crépuscule", "黄昏时分的基加利酒店"),
      route: "/relocation-services",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 className="h-display max-w-2xl text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]">
            {L("What we do for investors in Rwanda", "Ce que nous faisons pour les investisseurs au Rwanda", "我们为在卢旺达的投资者提供的服务")}
          </h2>
          <Link href="/services" className="link-arrow shrink-0">
            {L("All services", "Tous les services", "全部服务")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.route}
              href={s.route}
              className="group relative isolate flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[14px] p-7 text-white"
            >
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/5" />
              <h3 className="text-[1.25rem] font-semibold leading-snug text-white">{s.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">{s.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-display text-[13.5px] font-semibold text-gold-400">
                {L("Read more", "En savoir plus", "了解更多")}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
