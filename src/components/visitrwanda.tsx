"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const images = [
  { src: "/assets/photos/kcc-aerial.jpg", en: "Kigali Convention Centre", fr: "Kigali Convention Centre", ch: "基加利会议中心" },
  { src: "/assets/images/k2.webp", en: "King's Palace Museum, Nyanza", fr: "Musée du Palais royal, Nyanza", ch: "尼安扎王宫博物馆" },
  { src: "/assets/images/memo.jpg", en: "Kigali Genocide Memorial", fr: "Mémorial du génocide de Kigali", ch: "基加利种族灭绝纪念馆" },
  { src: "/assets/photos/akagera.jpg", en: "Akagera National Park", fr: "Parc national de l'Akagera", ch: "阿卡盖拉国家公园" },
  { src: "/assets/photos/kivu-hill.jpg", en: "Lake Kivu", fr: "Lac Kivu", ch: "基伍湖" },
  { src: "/assets/photos/gorilla.jpg", en: "Volcanoes National Park", fr: "Parc national des Volcans", ch: "火山国家公园" },
  { src: "/assets/photos/tea-sorwathe.jpg", en: "Tea plantation", fr: "Plantation de thé", ch: "茶园" },
  { src: "/assets/photos/nyungwe.jpg", en: "Nyungwe National Park", fr: "Parc national de Nyungwe", ch: "纽恩威国家公园" },
  { src: "/assets/images/gis3.jpg", en: "Rubavu, on Lake Kivu", fr: "Rubavu, au bord du lac Kivu", ch: "基伍湖畔的鲁巴武" },
  { src: "/assets/images/huye.JPG", en: "Ethnographic Museum, Huye", fr: "Musée ethnographique, Huye", ch: "胡耶民族博物馆" },
  { src: "/assets/images/muhazi.jpg", en: "Lake Muhazi", fr: "Lac Muhazi", ch: "穆哈齐湖" },
  { src: "/assets/photos/coffee.jpg", en: "Rwandan coffee", fr: "Café du Rwanda", ch: "卢旺达咖啡" },
];

/** Destination photographs (used on /gallery) */
const Gallery = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "fr" ? "fr" : i18n.language === "ch" ? "ch" : "en";

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
          {images.map((img) => (
            <li key={img.src}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-sand">
                  <Image src={img.src} alt={img[lang]} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-[14px] text-ink-600">{img[lang]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Gallery;
