"use client";
import FirstHome from "../components/firsthome";
import WhyChooseBonet from "../services/whychoose";
import TrustIndicators from "../components/TrustIndicators";
import FeaturedResources from "../components/resources";
import FAQ from "../components/footer";
import type { Txt } from "@/lib/txt";

export type HomeBlog = {
  image: string;
  slug: string;
  title: Txt;
  created_at?: string;
  date: Txt;
  summary?: Txt;
};

export default function HomePageClient({ blogs }: { blogs: HomeBlog[] }) {
  return (
    <div className="defer-sections">
      <FirstHome />
      <WhyChooseBonet />
      <TrustIndicators />
      <FeaturedResources blogs={blogs} />
      <FAQ />
    </div>
  );
}
