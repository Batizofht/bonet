import type { Txt } from "@/lib/txt";

/**
 * Third-party photos from Wikimedia Commons, with the attribution their
 * licences require. Shown on /photo-credits and under article photos.
 * Images were resized for the web; no other changes were made.
 */
export type PhotoCredit = {
  src: string;
  subject: Txt;
  author: string;
  license: "CC0" | "CC BY 2.0" | "CC BY 4.0" | "CC BY-SA 2.0" | "CC BY-SA 4.0";
  source: string;
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export const LICENSE_URL: Record<PhotoCredit["license"], string> = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const PHOTO_CREDITS: PhotoCredit[] = [
  { src: "/assets/photos/kcc-aerial.jpg", subject: { en: "Aerial view of the Kigali Convention Centre", fr: "Vue aérienne du Kigali Convention Centre", ch: "基加利会议中心鸟瞰" }, author: "Emmanuel Kwizera", license: "CC BY-SA 4.0", source: commons("An aerial of Kigali Convention Center on June 19, 2019. Photo by Emmanuel Kwizera.jpg") },
  { src: "/assets/photos/kigali-skyline.jpg", subject: { en: "Kigali at dusk", fr: "Kigali au crépuscule", ch: "暮色中的基加利" }, author: "Adrien K", license: "CC BY 2.0", source: commons("Kigali2018.jpg") },
  { src: "/assets/photos/kigali-cbd.jpg", subject: { en: "Buildings in Kigali's central business district", fr: "Immeubles du quartier des affaires de Kigali", ch: "基加利中央商务区的建筑" }, author: "Schlawgclart", license: "CC0", source: commons("Buildings in Kigali CBD, Rwanda.jpg") },
  { src: "/assets/photos/kigali-cbd-2.jpg", subject: { en: "Office towers in central Kigali", fr: "Tours de bureaux dans le centre de Kigali", ch: "基加利市中心的办公楼" }, author: "Schlawgclart", license: "CC0", source: commons("Buildings in Kigali CBD, Rwanda 2.jpg") },
  { src: "/assets/photos/kigali-cbd-3.jpg", subject: { en: "Kigali central business district", fr: "Le quartier des affaires de Kigali", ch: "基加利中央商务区" }, author: "Schlawgclart", license: "CC0", source: commons("Buildings in Kigali CBD, Rwanda 1.jpg") },
  { src: "/assets/photos/kigali-tower.jpg", subject: { en: "Office building in Kigali", fr: "Immeuble de bureaux à Kigali", ch: "基加利的办公楼" }, author: "Schlawgclart", license: "CC0", source: commons("Building in Kigali, Rwanda.jpg") },
  { src: "/assets/photos/kacyiru.jpg", subject: { en: "Kacyiru, Kigali", fr: "Kacyiru, Kigali", ch: "基加利卡奇鲁区" }, author: "IGANZE", license: "CC0", source: commons("Kacyiru in Kigali.jpg") },
  { src: "/assets/photos/kigali-golf.jpg", subject: { en: "Kigali Golf Club, Nyarutarama", fr: "Kigali Golf Club, Nyarutarama", ch: "尼亚鲁塔拉马的基加利高尔夫俱乐部" }, author: "Gilbert Sibomana", license: "CC BY-SA 4.0", source: commons("Kigali Golf Club.jpg") },
  { src: "/assets/photos/kigali-street.jpg", subject: { en: "Kigali city street from above", fr: "Une rue de Kigali vue d'en haut", ch: "俯瞰基加利街道" }, author: "Emmanuel Kwizera", license: "CC BY-SA 4.0", source: commons("High Angle View Of Kigali City Street on November 29, 2018. Emmanuel Kwizera.jpg") },
  { src: "/assets/photos/car-free-zone.jpg", subject: { en: "Kigali car-free zone", fr: "Zone piétonne de Kigali", ch: "基加利步行区" }, author: "ROSEMURA250", license: "CC BY-SA 4.0", source: commons("Kigali City Car free Zone Monument.jpg") },
  { src: "/assets/photos/conference-2.jpg", subject: { en: "Conference hall at the Kigali Convention Centre", fr: "Salle de conférence du Kigali Convention Centre", ch: "基加利会议中心会议厅" }, author: "World Travel & Tourism Council", license: "CC BY 2.0", source: commons("Day 2 - November 02 2023 GS Rwanda (53306826524).jpg") },
  { src: "/assets/photos/tea-harvest.jpg", subject: { en: "Tea harvest in Rwanda", fr: "Récolte du thé au Rwanda", ch: "卢旺达采茶" }, author: "Rogerirakoze", license: "CC BY-SA 4.0", source: commons("Tea harvesting 261224.jpg") },
  { src: "/assets/photos/tea-sorwathe.jpg", subject: { en: "Sorwathe tea plantation", fr: "Plantation de thé Sorwathe", ch: "Sorwathe茶园" }, author: "Jeremy Weate", license: "CC BY 2.0", source: commons("Sorwathe Tea Plantation, Rwanda.jpg") },
  { src: "/assets/photos/coffee.jpg", subject: { en: "Coffee cherry in Rwanda", fr: "Cerises de café au Rwanda", ch: "卢旺达的咖啡鲜果" }, author: "François Terrier", license: "CC BY 2.0", source: commons("Coffee bean in Rwanda.jpg") },
  { src: "/assets/photos/kivu.jpg", subject: { en: "Boating on Lake Kivu", fr: "Promenade en bateau sur le lac Kivu", ch: "基伍湖上泛舟" }, author: "Ludovic Hirlimann", license: "CC BY-SA 4.0", source: commons("Boating on lake Kivu.jpg") },
  { src: "/assets/photos/kivu-hill.jpg", subject: { en: "Lake Kivu from the hills", fr: "Le lac Kivu vu des collines", ch: "从山丘眺望基伍湖" }, author: "Ericnkurunziza", license: "CC BY-SA 4.0", source: commons("Lake Kivu on top of Hill.jpg") },
  { src: "/assets/photos/gorilla.jpg", subject: { en: "Mountain gorilla, Volcanoes National Park", fr: "Gorille de montagne, parc national des Volcans", ch: "火山国家公园的山地大猩猩" }, author: "Charles J. Sharp", license: "CC BY-SA 4.0", source: commons("Mountain gorilla (Gorilla beringei beringei) female 3.jpg") },
  { src: "/assets/photos/nyungwe.jpg", subject: { en: "Nyungwe Forest panorama", fr: "Panorama de la forêt de Nyungwe", ch: "纽恩威森林全景" }, author: "Dpiskho", license: "CC BY-SA 4.0", source: commons("Nyungwe Panorama.jpg") },
  { src: "/assets/photos/akagera.jpg", subject: { en: "Lake in Akagera National Park", fr: "Lac du parc national de l'Akagera", ch: "阿卡盖拉国家公园的湖泊" }, author: "John Cooke", license: "CC BY 2.0", source: commons("Lake in Akagera National Park.jpg") },
];

export const creditFor = (src: string) => PHOTO_CREDITS.find((c) => c.src === src);
