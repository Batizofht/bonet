"use client";
import { pick } from "@/lib/txt";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, ButtonLink, WhatsAppButton, CtaBand } from "@/components/ui/kit";
import HowWeWork from "@/components/HowWeWork";
import { useLang } from "@/components/T";
import type { ServiceContent, Txt } from "@/content/services/types";

export type ServiceSummary = Pick<ServiceContent, "path" | "image" | "title" | "lead">;

export default function ServicesClient({ services }: { services: ServiceSummary[] }) {
  const lang = useLang();
  const tr = (t: Txt) => pick(t, lang);
  const L = (e: string, f: string, z: string) => (lang === "fr" ? f : lang === "ch" ? z : e);

  return (
    <>
      <PageHero
        image="/assets/photos/kigali-skyline.jpg"
        imageAlt={L("Kigali at dusk", "Kigali au crépuscule", "黄昏时分的基加利")}
        title={L("Services for foreign investors in Rwanda", "Services pour les investisseurs étrangers au Rwanda", "面向外国投资者的卢旺达服务")}
        lead={L(
          "Company registration, investment certificates, staff, payroll, relocation and business travel, handled by one team in Kigali.",
          "Immatriculation, certificats d'investissement, personnel, paie, relocalisation et voyages d'affaires, par une seule équipe à Kigali.",
          "公司注册、投资证书、人员招聘、薪资、搬迁安置和商务出行，由基加利同一团队办理。"
        )}
        crumbs={[{ name: L("Home", "Accueil", "首页"), href: "/" }, { name: L("Services", "Services", "服务") }]}
        actions={
          <>
            <ButtonLink href="/contact?service=consultation" size="lg">{L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}</ButtonLink>
            <WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>
          </>
        }
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <ul className="border-t border-line">
            {services.map((s) => (
              <li key={s.path} className="border-b border-line">
                <Link href={s.path} className="group grid items-center gap-5 py-6 sm:grid-cols-[180px_1fr_auto] sm:gap-8 md:py-7">
                  <div className="relative hidden aspect-[3/2] overflow-hidden rounded-[8px] bg-sand sm:block">
                    <Image src={s.image} alt="" fill sizes="180px" className="object-cover" />
                  </div>
                  <div>
                    <h2 className="font-display text-[1.2rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700 md:text-[1.35rem]">{tr(s.title)}</h2>
                    <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-ink-500">{tr(s.lead)}</p>
                  </div>
                  <ArrowRight className="hidden h-5 w-5 text-gold-600 sm:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowWeWork />

      <CtaBand
        title={L("Not sure which service you need?", "Vous ne savez pas quel service choisir ?", "不确定需要哪项服务？")}
        lead={L(
          "Tell us what you plan to do in Rwanda. We reply with the registrations, permits and taxes that apply to you.",
          "Dites-nous ce que vous comptez faire au Rwanda. Nous vous indiquons les immatriculations, permis et impôts qui vous concernent.",
          "请告诉我们您在卢旺达的计划，我们将说明您需要办理的注册、许可及适用税项。"
        )}
        actions={<WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>}
      />
    </>
  );
}
