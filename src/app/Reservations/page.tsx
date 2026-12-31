import ContainerWithButtons from "../../book/container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Reservations in Rwanda: Hotels, Apartments, Cars, Tours | Bonet Elite",
  description:
    "Request a hotel, an apartment, a car with driver or a guided tour in Rwanda. Bonet Elite Services in Kigali confirms each request by email or WhatsApp.",
  path: "/Reservations",
});

export default function BookPage() {
  return (
    <div className="min-h-screen">
      <ContainerWithButtons />
    </div>
  );
}
