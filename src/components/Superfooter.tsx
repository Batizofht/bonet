"use client";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin, Clock } from "lucide-react";
import { MARKETS } from "@/content/insights/markets";
import { COMPANY } from "@/lib/company";
import { isPendingReview } from "@/lib/review";
import { whatsappUrl } from "@/lib/whatsapp";
import { Tx, useLang } from "@/components/T";

const socials = [
  { Icon: Facebook, label: "Facebook", url: "https://www.facebook.com/profile.php?id=61579396603309&mibextid=ZbWKwL" },
  { Icon: Instagram, label: "Instagram", url: "https://www.instagram.com/bonet_elite_services_ltd/" },
  { Icon: Twitter, label: "X (Twitter)", url: "https://x.com/BonetPJ?t=O_74Kuk2Z0Aja2Dqbj7lEA&s=09" },
  { Icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/company/108662677/" },
];

function ColTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 font-display text-[13px] font-semibold text-white">{children}</p>;
}

export default function SuperFooter() {
  const lang = useLang();
  const L = (en: string, fr: string, ch: string) => (lang === "fr" ? fr : lang === "ch" ? ch : en);

  const services = [
    { href: "/business-registration", label: L("Company registration", "Immatriculation de société", "公司注册") },
    { href: "/investment", label: L("Investment certificate", "Certificat d'investissement", "投资证书") },
    { href: "/consulting", label: L("Business consulting", "Conseil aux entreprises", "商业咨询") },
    { href: "/hr-recruitment", label: L("HR and recruitment", "RH et recrutement", "人力资源与招聘") },
    { href: "/employer-of-record-rwanda", label: L("Employer of record and payroll", "Portage salarial et paie", "名义雇主与薪资") },
    { href: "/work-permits-rwanda", label: L("Work permits", "Permis de travail", "工作许可") },
    { href: "/relocation-services", label: L("Relocation", "Relocalisation", "搬迁安置") },
    { href: "/executive-travel", label: L("Executive travel", "Voyages d'affaires", "高管出行") },
  ].filter((s) => !isPendingReview(s.href));

  const company = [
    { href: "/about", label: L("About us", "À propos", "关于我们") },
    { href: "/explore-rwanda", label: L("Why Rwanda", "Pourquoi le Rwanda", "为什么选择卢旺达") },
    { href: "/blogs", label: L("Blog", "Blog", "博客") },
    { href: "/faq", label: L("FAQ", "FAQ", "常见问题") },
    { href: "/Reservations", label: L("Reservations", "Réservations", "预订") },
    { href: "/gallery", label: L("Tourism gallery", "Galerie tourisme", "旅游图库") },
    { href: "/contact", label: L("Contact", "Contact", "联系我们") },
  ];

  return (
    <footer className="defer-footer bg-ink-950 text-[14.5px] text-white/65" role="contentinfo">
      <div className="container-x grid gap-12 pb-12 pt-16 md:grid-cols-2 md:pt-20 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1.25fr] lg:gap-10">
        <div>
          <img src="/assets/brand/bonet-logo.png" alt="Bonet Elite Services" width={327} height={128} loading="lazy" className="h-14 w-auto" />
          <p className="mt-6 max-w-xs leading-relaxed">
            {L(
              "A Kigali firm that registers companies, files with RDB, RRA, RSSB and immigration, hires staff and settles foreign investors in Rwanda.",
              "Un cabinet de Kigali qui immatricule des sociétés, effectue les démarches auprès du RDB, de la RRA, du RSSB et de l'immigration, recrute et installe les investisseurs étrangers au Rwanda.",
              "一家位于基加利的公司，为外国投资者办理公司注册，向RDB、RRA、RSSB和移民局申报，并协助招聘与落地安置。"
            )}
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ Icon, label, url }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-gold-500 hover:text-gold-400">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <ColTitle>{L("Services", "Services", "服务")}</ColTitle>
          <ul className="space-y-2.5">
            {services.map((s) => (
              <li key={s.href}><Link href={s.href} className="transition-colors hover:text-white">{s.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <ColTitle>{L("Company", "Société", "公司")}</ColTitle>
          <ul className="space-y-2.5">
            {company.map((s) => (
              <li key={s.href}><Link href={s.href} className="transition-colors hover:text-white">{s.label}</Link></li>
            ))}
            <li>
              <a href="https://inzira.co" target="_blank" rel="noopener" className="transition-colors hover:text-white">
                {L("Inzira: cars for sale in Rwanda", "Inzira : voitures à vendre au Rwanda", "Inzira：卢旺达汽车买卖平台")}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <ColTitle>{L("Guides", "Guides", "指南")}</ColTitle>
          <ul className="space-y-2.5">
            {MARKETS.map((m) => (
              <li key={m.slug}><Link href={`/${m.slug}`} className="transition-colors hover:text-white"><Tx t={m.label} /></Link></li>
            ))}
          </ul>
        </div>

        <div>
          <ColTitle>{L("Contact", "Contact", "联系方式")}</ColTitle>
          <ul className="space-y-3.5">
            <li className="grid grid-cols-[20px_1fr] gap-2.5">
              <Phone className="mt-1 h-4 w-4 text-gold-500" />
              <span>
                <a href={`tel:${COMPANY.phoneE164}`} className="hover:text-white">{COMPANY.phoneDisplay}</a>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="block text-[12.5px] text-white/45 hover:text-white">
                  {L("Call or WhatsApp", "Appel ou WhatsApp", "电话或WhatsApp")}
                </a>
              </span>
            </li>
            <li className="grid grid-cols-[20px_1fr] gap-2.5">
              <Mail className="mt-1 h-4 w-4 text-gold-500" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a>
            </li>
            <li className="grid grid-cols-[20px_1fr] gap-2.5">
              <MapPin className="mt-1 h-4 w-4 text-gold-500" />
              <span>{COMPANY.address.street}<br />{L(`${COMPANY.address.city}, ${COMPANY.address.country}`, "Kigali, Rwanda", "卢旺达基加利")}</span>
            </li>
            <li className="grid grid-cols-[20px_1fr] gap-2.5">
              <Clock className="mt-1 h-4 w-4 text-gold-500" />
              <span>
                {L("Monday to Friday 09:00 to 17:00", "Du lundi au vendredi, 09:00 à 17:00", "周一至周五 09:00–17:00")}
                <span className="block">{L("Saturday 10:00 to 15:00", "Samedi, 10:00 à 15:00", "周六 10:00–15:00")}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}
            <span className="mt-1 block">
              {L("Company code and TIN", "Code société et NIF", "公司代码及税号")} {COMPANY.registrationNumber}
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/photo-credits" className="hover:text-white">{L("Photo credits", "Crédits photo", "图片来源")}</Link></li>
            <li>
              <button
                type="button"
                className="hover:text-white"
                onClick={() => {
                  try { localStorage.removeItem("bonet_cookie_consent"); } catch {}
                  window.location.reload();
                }}
              >
                {L("Cookie settings", "Paramètres des cookies", "Cookie 设置")}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
