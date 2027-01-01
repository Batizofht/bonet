"use client";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TEAM } from "@/content/team";
import { Tx } from "@/components/T";

export default function Team() {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  return (
    <section className="border-t border-line bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="mb-10 max-w-3xl md:mb-12">
          <h2 className="h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]">{L("The people who handle your file", "Les personnes qui suivent votre dossier", "为您办理事务的团队")}</h2>
          <p className="lead mt-4">
            {L(
              "Law, finance and human resources, in one office in Kigali.",
              "Droit, finance et ressources humaines, dans un même bureau à Kigali.",
              "法律、财务和人力资源，同在基加利一间办公室。"
            )}
          </p>
        </div>
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <li key={m.name} className="flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-sand">
                <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="object-cover object-[50%_25%]" />
              </div>
              <h3 className="mt-5 text-[1.05rem] font-semibold leading-snug text-ink-900">
                {m.name}
                {m.credentials && <span className="font-normal text-ink-500">, {m.credentials}</span>}
              </h3>
              <p className="mt-1 text-[14px] font-medium text-gold-700"><Tx t={m.role} /></p>
              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-600"><Tx t={m.bio} /></p>
              <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-500 transition-colors hover:text-gold-700">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
