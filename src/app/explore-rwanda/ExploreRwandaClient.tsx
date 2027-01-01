"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PageHero, CtaBand, ButtonLink, WhatsAppButton } from "@/components/ui/kit";
import HowWeWork from "@/components/HowWeWork";

const SRC = {
  nisr: { name: "NISR", url: "https://www.statistics.gov.rw" },
  rdb: { name: "RDB", url: "https://rdb.rw/one-stop-centre/" },
  rra: { name: "RRA", url: "https://www.rra.gov.rw" },
  dgie: { name: "DGIE", url: "https://www.migration.gov.rw/visa/visitors-visa" },
};

const photos = [
  { src: "/assets/photos/kcc-aerial.jpg", en: "Kigali Convention Centre", fr: "Kigali Convention Centre", ch: "基加利会议中心" },
  { src: "/assets/photos/kigali-cbd-3.jpg", en: "Central Kigali", fr: "Centre de Kigali", ch: "基加利市中心" },
  { src: "/assets/photos/kivu-hill.jpg", en: "Lake Kivu", fr: "Lac Kivu", ch: "基伍湖" },
  { src: "/assets/photos/gorilla.jpg", en: "Volcanoes National Park", fr: "Parc national des Volcans", ch: "火山国家公园" },
  { src: "/assets/photos/tea-harvest.jpg", en: "Tea harvest", fr: "Récolte du thé", ch: "采茶" },
  { src: "/assets/photos/nyungwe.jpg", en: "Nyungwe National Park", fr: "Parc national de Nyungwe", ch: "纽恩威国家公园" },
  { src: "/assets/photos/akagera.jpg", en: "Akagera National Park", fr: "Parc national de l'Akagera", ch: "阿卡盖拉国家公园" },
  { src: "/assets/photos/coffee.jpg", en: "Rwandan coffee", fr: "Café du Rwanda", ch: "卢旺达咖啡" },
];

export default function ExploreRwandaClient() {
  const { i18n } = useTranslation();
  const lang = i18n.language === "fr" ? "fr" : i18n.language === "ch" ? "ch" : "en";
  const L = (en: string, fr: string, ch: string) => (lang === "fr" ? fr : lang === "ch" ? ch : en);

  const facts = [
    { label: L("Population", "Population", "人口"), value: L("13.2 million at the 2022 census", "13,2 millions au recensement de 2022", "1320万（2022年人口普查）"), source: SRC.nisr },
    { label: L("Capital", "Capitale", "首都"), value: "Kigali" },
    { label: L("Official languages", "Langues officielles", "官方语言"), value: L("Kinyarwanda, English, French, Swahili", "Kinyarwanda, anglais, français, swahili", "卢旺达语、英语、法语、斯瓦希里语") },
    { label: L("Currency", "Monnaie", "货币"), value: L("Rwandan franc (RWF)", "Franc rwandais (RWF)", "卢旺达法郎（RWF）") },
    { label: L("Time zone", "Fuseau horaire", "时区"), value: L("UTC+2 all year", "UTC+2 toute l'année", "全年UTC+2") },
    { label: L("Company registration", "Immatriculation de société", "公司注册"), value: L("Online at RDB, no government fee", "En ligne auprès du RDB, sans frais administratifs", "在RDB在线办理，无政府收费"), source: SRC.rdb },
    { label: L("Foreign ownership", "Propriété étrangère", "外资持股"), value: L("Up to 100%", "Jusqu'à 100 %", "最高100%"), source: SRC.rdb },
    { label: L("Corporate income tax", "Impôt sur les sociétés", "企业所得税"), value: L("28%. Lower rates for qualifying investments", "28 %. Taux réduits pour les investissements éligibles", "28%；合格投资适用较低税率"), source: SRC.rra },
    { label: L("Visa on arrival", "Visa à l'arrivée", "落地签证"), value: L("30 days, for citizens of every country", "30 jours, pour les ressortissants de tous les pays", "30天，适用于所有国家公民"), source: SRC.dgie },
  ];

  const markets = [
    {
      title: L("East African Community", "Communauté d'Afrique de l'Est", "东非共同体"),
      text: L("A customs union and common market with Kenya, Uganda, Tanzania, Burundi, South Sudan, the DRC and Somalia.", "Union douanière et marché commun avec le Kenya, l'Ouganda, la Tanzanie, le Burundi, le Soudan du Sud, la RDC et la Somalie.", "与肯尼亚、乌干达、坦桑尼亚、布隆迪、南苏丹、刚果（金）和索马里组成的关税同盟和共同市场。"),
    },
    {
      title: "COMESA",
      text: L("Free trade area of the Common Market for Eastern and Southern Africa, with 21 member states.", "Zone de libre-échange du Marché commun de l'Afrique orientale et australe, qui compte 21 États membres.", "东部和南部非洲共同市场自由贸易区，共21个成员国。"),
    },
    {
      title: L("African Continental Free Trade Area", "Zone de libre-échange continentale africaine", "非洲大陆自由贸易区"),
      text: L("Rwanda has ratified the agreement and trades under it.", "Le Rwanda a ratifié l'accord et commerce dans ce cadre.", "卢旺达已批准该协定并据此开展贸易。"),
    },
    {
      title: L("European Union", "Union européenne", "欧盟"),
      text: L("Duty-free and quota-free access for goods made in Rwanda under Everything But Arms.", "Accès en franchise de droits et sans contingent pour les produits fabriqués au Rwanda, au titre du régime Tout sauf les armes.", "依“除武器外全部免税”安排，卢旺达制造的商品享受免关税、免配额准入。"),
    },
  ];

  const sectors = [
    { name: L("ICT", "TIC", "信息通信技术"), text: L("Software, business process outsourcing and digital services. A registered ICT investor can qualify for the 15% corporate tax rate.", "Logiciels, externalisation et services numériques. Un investisseur TIC enregistré peut bénéficier du taux de 15 %.", "软件、业务流程外包和数字服务。已登记的ICT投资者可适用15%的企业所得税率。") },
    { name: L("Manufacturing", "Industrie", "制造业"), text: L("Serviced industrial plots in the Kigali Special Economic Zone, for production aimed at Rwanda and the region.", "Parcelles industrielles viabilisées dans la Zone économique spéciale de Kigali, pour une production destinée au Rwanda et à la région.", "基加利经济特区提供配套完善的工业用地，面向卢旺达及区域市场生产。") },
    { name: L("Agriculture and agro-processing", "Agriculture et agro-industrie", "农业与农产品加工"), text: L("Coffee, tea and horticulture for export, and processing for the regional market.", "Café, thé et horticulture pour l'exportation, et transformation pour le marché régional.", "咖啡、茶叶和园艺产品出口，以及面向区域市场的加工。") },
    { name: L("Tourism and hospitality", "Tourisme et hôtellerie", "旅游与酒店业"), text: L("Hotels, lodges and conference services around Kigali and the four national parks.", "Hôtels, lodges et services de conférence autour de Kigali et des quatre parcs nationaux.", "基加利及四个国家公园周边的酒店、度假屋和会议服务。") },
    { name: L("Energy", "Énergie", "能源"), text: L("Solar, hydro and methane gas projects. Energy is one of the priority sectors in the investment law.", "Projets solaires, hydroélectriques et de gaz méthane. L'énergie figure parmi les secteurs prioritaires de la loi sur l'investissement.", "太阳能、水电和甲烷气项目。能源是投资法规定的优先行业之一。") },
    { name: L("Financial services", "Services financiers", "金融服务"), text: L("Holding companies, funds and fintech set up through the Kigali International Financial Centre.", "Holdings, fonds et fintech créés par l'intermédiaire du Kigali International Financial Centre.", "通过基加利国际金融中心设立的控股公司、基金和金融科技企业。") },
  ];

  const pages = [
    { href: "/business-registration", label: L("How to register a company", "Comment immatriculer une société", "如何注册公司") },
    { href: "/investment", label: L("Investment certificate and tax incentives", "Certificat d'investissement et incitations fiscales", "投资证书与税收优惠") },
    { href: "/relocation-services", label: L("Moving to Kigali", "S'installer à Kigali", "迁居基加利") },
    { href: "/guides", label: L("Rwanda business guides", "Guides pratiques sur le Rwanda", "卢旺达商业指南") },
  ];

  return (
    <>
      <PageHero
        image="/assets/images/kiga1.jpeg"
        imageAlt={L("Kigali skyline with the Kigali Convention Centre at dusk", "Kigali et le Kigali Convention Centre au crépuscule", "黄昏时分的基加利天际线与会议中心")}
        title={L("Rwanda for investors: the facts", "Le Rwanda pour les investisseurs : les faits", "投资卢旺达：基本事实")}
        lead={L(
          "The country, its markets and the rules that apply to a foreign company, with the official source for each figure.",
          "Le pays, ses marchés et les règles applicables à une société étrangère, avec la source officielle de chaque chiffre.",
          "国家概况、市场准入及外国公司适用的规定，每项数据均附官方来源。"
        )}
        crumbs={[{ name: L("Home", "Accueil", "首页"), href: "/" }, { name: L("Why Rwanda", "Pourquoi le Rwanda", "为什么选择卢旺达") }]}
        actions={
          <>
            <ButtonLink href="/contact?service=consultation" size="lg">{L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}</ButtonLink>
            <WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>
          </>
        }
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h-display text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{L("Rwanda at a glance", "Le Rwanda en bref", "卢旺达概览")}</h2>
            <dl className="mt-6 border-t border-line">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4 border-b border-line py-3.5 text-[15px]">
                  <dt className="text-ink-500">{f.label}</dt>
                  <dd className="font-medium text-ink-900">
                    {f.value}
                    {f.source && (
                      <a href={f.source.url} target="_blank" rel="noopener noreferrer" className="ml-2 whitespace-nowrap text-[13px] font-normal text-ink-500 underline decoration-gold-500 underline-offset-4 hover:text-ink-900">
                        {f.source.name}
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[13px] text-ink-400">{L("Checked in December 2026.", "Vérifié en décembre 2026.", "信息核实于2026年12月。")}</p>
          </div>
          <div>
            <h2 className="h-display text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{L("Markets a Rwandan company can sell to", "Marchés ouverts à une société rwandaise", "卢旺达公司可进入的市场")}</h2>
            <ul className="mt-6 border-t border-line">
              {markets.map((m) => (
                <li key={m.title} className="border-b border-line py-4">
                  <h3 className="text-[1rem] font-semibold text-ink-900">{m.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-500">{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 md:py-20">
        <div className="container-x">
          <h2 className="h-display max-w-3xl text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{L("Main sectors open to foreign investment", "Principaux secteurs ouverts à l'investissement étranger", "向外资开放的主要行业")}</h2>
          <ul className="mt-10 grid gap-x-12 border-t border-line md:grid-cols-2">
            {sectors.map((s) => (
              <li key={s.name} className="border-b border-line py-6">
                <h3 className="text-[1.05rem] font-semibold text-ink-900">{s.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="h-display text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{L("Rwanda in photographs", "Le Rwanda en images", "图说卢旺达")}</h2>
            <Link href="/gallery" className="link-arrow shrink-0">
              {L("Tourism gallery", "Galerie tourisme", "旅游图库")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
            {photos.map((p) => (
              <li key={p.src}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-sand">
                    <Image src={p.src} alt={p[lang]} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-[14px] text-ink-600">{p[lang]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 md:py-20">
        <div className="container-x">
          <h2 className="h-display text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{L("Next steps", "Pour aller plus loin", "下一步")}</h2>
          <ul className="mt-6 grid border-t border-line md:grid-cols-2 md:gap-x-12">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="group flex items-center justify-between gap-4 border-b border-line py-4 text-[15.5px] font-medium text-ink-900 hover:text-gold-700">
                  {p.label}
                  <ArrowRight className="h-4 w-4 shrink-0 text-gold-600" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowWeWork />

      <CtaBand
        title={L("Tell us what you plan to do in Rwanda", "Parlez-nous de votre projet au Rwanda", "告诉我们您在卢旺达的计划")}
        lead={L(
          "We reply with the registrations, permits and taxes that apply to your project.",
          "Nous vous indiquons les immatriculations, permis et impôts applicables à votre projet.",
          "我们将说明您的项目需要办理的注册、许可及适用税项。"
        )}
        actions={<WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>}
      />
    </>
  );
}
