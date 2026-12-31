import WelcomeUs from "../../welcome/welcome";

/** Landing page for people who arrive from a printed card or a direct link. Not for search engines. */
export const metadata = {
  title: "Welcome",
  description: "Get in touch with Bonet Elite Services in Kigali for company registration, permits and business support in Rwanda.",
  alternates: { canonical: "https://bonet.rw/contact" },
  robots: { index: false, follow: true },
};

export default function WelcomePage() {
  return (
    <div className="min-h-screen">
      <WelcomeUs />
    </div>
  );
}
