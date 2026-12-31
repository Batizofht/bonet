import ContainerWithButtons from "../../book/container";
import { pageMeta } from "@/lib/seo";

/** Old address of the reservations page. Kept for old links; search engines are pointed to /Reservations. */
export const metadata = {
  ...pageMeta({
    title: "Reservations in Rwanda: Hotels, Apartments, Cars, Tours | Bonet Elite",
    description:
      "Request a hotel, an apartment, a car with driver or a guided tour in Rwanda. Bonet Elite Services in Kigali confirms each request by email or WhatsApp.",
    path: "/Reservations",
  }),
  robots: { index: false, follow: true },
};

export default function BookPage() {
  return (
    <div className="min-h-screen">
      <ContainerWithButtons />
    </div>
  );
}
