import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const DISALLOW = ["/api/", "/admin/", "/welcome", "/bookNow"];

/**
 * Crawlers of the AI answer engines, named one by one. The wildcard rule
 * already lets them in; naming them keeps that true if the wildcard is ever
 * tightened. A site these cannot read is never quoted by ChatGPT, Perplexity,
 * Claude or Gemini.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // /_next/ stays open: Google needs the CSS, JS and image files to render pages
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOW })),
    ],
    sitemap: "https://bonet.rw/sitemap.xml",
    host: "https://bonet.rw",
  };
}
