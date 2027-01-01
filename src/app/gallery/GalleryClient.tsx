"use client";
import { useTranslation } from "react-i18next";
import Gallery from "../../components/visitrwanda";
import { PageHero, CtaBand, ButtonLink, WhatsAppButton } from "@/components/ui/kit";

export default function GalleryClient() {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  return (
    <>
      <PageHero
        image="/assets/photos/nyungwe.jpg"
        imageAlt={L("Canopy walkway in Nyungwe National Park, Rwanda", "Passerelle dans la canopée du parc national de Nyungwe, Rwanda", "卢旺达纽恩威国家公园的树冠步道")}
        title={L("Rwanda in photographs", "Le Rwanda en images", "图说卢旺达")}
        lead={L(
          "Kigali, the national parks and Lake Kivu: places our clients visit on a business trip.",
          "Kigali, les parcs nationaux et le lac Kivu : des lieux que nos clients visitent lors d'un voyage d'affaires.",
          "基加利、国家公园和基伍湖——客户商务出行期间常去的地方。"
        )}
        crumbs={[{ name: L("Home", "Accueil", "首页"), href: "/" }, { name: L("Tourism gallery", "Galerie tourisme", "旅游图库") }]}
      />
      <Gallery />
      <CtaBand
        title={L("Add a park visit to your business trip", "Ajoutez une visite de parc à votre voyage d'affaires", "在商务行程中加入国家公园之旅")}
        lead={L(
          "We book the permits, the lodge and the driver, and fit them around your meetings.",
          "Nous réservons les permis, le lodge et le chauffeur, en fonction de vos rendez-vous.",
          "我们预订许可、住宿和司机，并根据您的会谈日程安排。"
        )}
        actions={
          <>
            <ButtonLink href="/executive-travel" size="lg">{L("Business travel in Rwanda", "Voyages d'affaires au Rwanda", "卢旺达商务出行")}</ButtonLink>
            <WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>
          </>
        }
      />
    </>
  );
}
