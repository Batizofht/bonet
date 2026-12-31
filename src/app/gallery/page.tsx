import GalleryClient from "./GalleryClient";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rwanda in Photographs: Kigali, National Parks, Lake Kivu | Bonet Elite",
  description:
    "Photographs of Kigali, Volcanoes, Akagera and Nyungwe national parks and Lake Kivu: places to add to a business trip to Rwanda.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GalleryClient />;
}
