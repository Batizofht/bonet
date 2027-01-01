import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ViewTracker from "./ViewTracker";
import Markdown from "@/components/insights/Markdown";
import T, { Tx, ImageTx } from "@/components/T";
import { Breadcrumbs, ButtonLink, WhatsAppButton, JsonLd } from "@/components/ui/kit";
import { getBlogs, blogSlug, blogUrl, blogImage, blogIso, blogDateTxt, blogBody, blogText, blogDescription, blogService, blogTr, blogTxt } from "@/lib/blog";
import { COMPANY, SITE_URL } from "@/lib/company";
import { whatsappShareUrl } from "@/lib/whatsapp";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

const clean = (slug: string) => {
  try {
    return decodeURIComponent(slug).replace(/^-+|-+$/g, "").trim();
  } catch {
    return slug.replace(/^-+|-+$/g, "").trim();
  }
};

async function findPost(slug: string) {
  const posts = await getBlogs();
  const target = clean(slug);
  return { posts, post: posts.find((b) => blogSlug(b) === target) || null };
}

export async function generateStaticParams() {
  return (await getBlogs()).map((b) => ({ slug: blogSlug(b) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await findPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: true } };

  const url = `${SITE_URL}${blogUrl(post)}`;
  const description = blogDescription(post);
  const image = blogImage(post) || `${SITE_URL}/assets/images/bonet-og.png`;
  // The brand goes on the end only where it fits. Google cuts a title at about
  // 60 characters, and the post titles from the admin panel are often longer
  // than that on their own, so the suffix only pushed their last words out.
  const branded = `${post.title} | Bonet Elite`;
  return {
    title: { absolute: branded.length <= 60 ? branded : post.title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      siteName: COMPANY.name,
      publishedTime: blogIso(post.created_at),
      modifiedTime: blogIso(post.updated_at || post.created_at),
      images: [{ url: image, alt: post.title }],
    },
    twitter: { card: "summary_large_image", site: "@BonetPJ", title: post.title, description, images: [image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const { posts, post } = await findPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}${blogUrl(post)}`;
  const image = blogImage(post);
  const description = blogDescription(post);
  const service = blogService(post);
  const tr = blogTr(post);
  const title = blogTxt(post, "title");
  const minutes = Math.max(2, Math.round(blogText(post).split(" ").length / 220));
  const others = posts.filter((b) => b.id !== post.id).slice(0, 3);
  const share = [
    { label: "WhatsApp", href: whatsappShareUrl(`${post.title} ${url}`) },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}` },
  ];

  const body = (
    <div className="prose-bonet break-words [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[10px]" dangerouslySetInnerHTML={{ __html: blogBody(post) }} />
  );

  return (
    <article className="bg-white">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description,
            image: image ? [image] : undefined,
            url,
            datePublished: blogIso(post.created_at),
            dateModified: blogIso(post.updated_at || post.created_at),
            inLanguage: "en",
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: { "@type": "Organization", name: COMPANY.name, url: `${SITE_URL}/about` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blogs` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ]}
      />
      <ViewTracker blogId={post.id} />

      <header className="container-x pb-10 pt-10 md:pt-14">
        <Breadcrumbs items={[
            { name: { en: "Home", fr: "Accueil", ch: "首页" }, href: "/" },
            { name: { en: "Blog", fr: "Blog", ch: "博客" }, href: "/blogs" },
            { name: { en: "Article", fr: "Article", ch: "文章" } },
          ]} />
        <div className="mt-8 max-w-[860px]">
          <h1 className="h-display text-[1.9rem] sm:text-[2.3rem] md:text-[2.75rem]"><Tx t={title} /></h1>
          <p className="mt-5 max-w-3xl text-[1.08rem] leading-relaxed text-ink-500"><Tx t={blogTxt(post, "description")} /></p>
          <p className="mt-6 text-[13.5px] text-ink-500">
            <span className="font-medium text-ink-700">{COMPANY.name}</span>
            {post.created_at && (
              <>
                {" · "}
                <time dateTime={blogIso(post.created_at)}><Tx t={blogDateTxt(post.created_at)} /></time>
              </>
            )}
            {" · "}
            {minutes} <T en="min read" fr="min de lecture" ch="分钟阅读" />
          </p>
        </div>
      </header>

      {image && (
        <div className="container-x">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[10px] bg-sand md:aspect-[16/7]">
            <ImageTx src={image} alt={title} fill priority sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover" />
          </div>
        </div>
      )}

      <div className="container-x pb-16 pt-10 md:pb-20 md:pt-14">
        <div className="mx-auto w-full max-w-[720px]">
          {tr ? <T en={body} fr={<Markdown source={tr.fr.body} />} ch={<Markdown source={tr.ch.body} />} /> : body}

          <p className="mt-10 border-y border-line py-5 text-[15.5px] text-ink-600">
            <T en="Related service:" fr="Service associé :" ch="相关服务：" />{" "}
            <Link href={service.href} className="font-semibold text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
              <Tx t={service.label} />
            </Link>
          </p>

          <p className="mt-6 text-[14px] text-ink-500">
            <T en="Share this article:" fr="Partager cet article :" ch="分享本文：" />{" "}
            {share.map((s, i) => (
              <span key={s.label}>
                {i > 0 && ", "}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium text-ink-800 underline decoration-line underline-offset-4 hover:text-gold-700">
                  {s.label}
                </a>
              </span>
            ))}
          </p>

          <div className="mt-12 rounded-[10px] bg-ink-900 p-8 text-white md:p-10">
            <p className="font-display text-[1.4rem] font-semibold leading-snug">
              <T en="Talk to our Kigali office about your project" fr="Parlez de votre projet à notre bureau de Kigali" ch="与基加利办公室洽谈您的项目" />
            </p>
            <p className="mt-3 text-white/70">
              <T en="A free 30-minute call, then a written proposal within 48 hours." fr="Un appel gratuit de 30 minutes, puis une proposition écrite sous 48 heures." ch="30分钟免费通话，48小时内提供书面方案。" />
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact?service=consultation"><T en="Book a 30-minute call" fr="Réserver un appel de 30 minutes" ch="预约30分钟通话" /></ButtonLink>
              <WhatsAppButton variant="ghost-light">WhatsApp</WhatsAppButton>
            </div>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x">
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 className="h-display text-[1.6rem] md:text-[2rem]"><T en="More from our blog" fr="À lire aussi sur notre blog" ch="更多博客文章" /></h2>
              <Link href="/blogs" className="link-arrow hidden shrink-0 sm:inline-flex">
                <T en="All articles" fr="Tous les articles" ch="全部文章" />
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="border-t border-line">
              {others.map((b) => (
                <li key={b.id} className="border-b border-line">
                  <Link href={blogUrl(b)} className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8">
                    <span className="font-display text-[1.05rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700"><Tx t={blogTxt(b, "title")} /></span>
                    <span className="shrink-0 text-[13.5px] text-ink-500"><Tx t={blogDateTxt(b.created_at)} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
