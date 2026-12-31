import ExploreRwandaClient from "./ExploreRwandaClient";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Why Invest in Rwanda: Facts, Markets and Sectors | Bonet Elite",
  description:
    "Rwanda for investors: 13.2 million people, online company registration with no government fee, 100% foreign ownership, and access to EAC, COMESA and EU markets.",
  path: "/explore-rwanda",
});

export default function ExploreRwandaPage() {
  return <ExploreRwandaClient />;
}
