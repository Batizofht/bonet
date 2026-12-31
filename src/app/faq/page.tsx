import FAQClient from "./FAQClient";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rwanda FAQ: Visas, Company Registration, Tax, Living | Bonet Elite",
  description:
    "Answers to the questions foreign investors and families ask about Rwanda: visas and permits, company registration, banking, tax, employment, housing and schools.",
  path: "/faq",
});

export default function FAQPage() {
  return <FAQClient />;
}
