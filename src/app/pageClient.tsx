"use client";
import FirstHome from "../components/firsthome";
import WhyChooseBonet from "../services/whychoose";
import TrustIndicators from "../components/TrustIndicators";
import FeaturedResources from "../components/resources";
import FAQ from "../components/footer";

export type HomeBlog = {
  image: string;
  title: string;
  created_at?: string;
  summary?: string;
};

export default function HomePageClient({ blogs }: { blogs: HomeBlog[] }) {
  return (
    <>
      <FirstHome />
      <WhyChooseBonet />
      <TrustIndicators />
      <FeaturedResources blogs={blogs} />
      <FAQ />
    </>
  );
}
