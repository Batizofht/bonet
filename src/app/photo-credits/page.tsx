import type { Metadata } from "next";
import { PHOTO_CREDITS, LICENSE_URL } from "@/content/photo-credits";
import { Breadcrumbs } from "@/components/ui/kit";
import T, { Tx, ImageTx } from "@/components/T";

const TITLE = { en: "Photo credits", fr: "Crédits photo", ch: "图片来源" };

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Credits and licences for the third-party photographs of Rwanda used on the Bonet Elite Services website.",
  alternates: { canonical: "https://bonet.rw/photo-credits" },
  robots: { index: true, follow: true },
};

export default function PhotoCreditsPage() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-x">
        <Breadcrumbs items={[{ name: { en: "Home", fr: "Accueil", ch: "首页" }, href: "/" }, { name: TITLE }]} />
        <h1 className="h-display mt-6 text-[1.9rem] md:text-[2.4rem]"><Tx t={TITLE} /></h1>
        <p className="lead mt-3 max-w-2xl">
          <T
            en="Some photographs on this site come from Wikimedia Commons and are used under the licences below. Images were resized for the web; no other changes were made."
            fr="Certaines photographies de ce site proviennent de Wikimedia Commons et sont utilisées sous les licences ci-dessous. Les images ont été redimensionnées pour le web ; aucune autre modification n'a été apportée."
            ch="本站部分照片来自维基共享资源，按下列许可协议使用。图片仅为网页显示调整了尺寸，未作其他修改。"
          />
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.src} className="card overflow-hidden">
              <div className="relative aspect-[16/10] bg-sand">
                <ImageTx src={c.src} alt={c.subject} fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover" />
              </div>
              <div className="p-5 text-[14px] leading-relaxed text-ink-500">
                <p className="font-semibold text-ink-900"><Tx t={c.subject} /></p>
                <p className="mt-1">
                  <T en="Photo:" fr="Photo :" ch="摄影：" /> {c.author} ·{" "}
                  <a href={LICENSE_URL[c.license]} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2 hover:text-ink-900">{c.license}</a> ·{" "}
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-900"><T en="Source" fr="Source" ch="来源" /></a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
