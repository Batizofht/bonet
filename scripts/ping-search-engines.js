/**
 * Tells search engines the site changed, at the end of every deploy.
 *
 * A sitemap is only read again when a crawler decides to come back. IndexNow
 * turns that round: it sends the list of pages, and Bing, Yandex, Seznam and
 * Naver fetch them within minutes. ChatGPT search and Copilot answer from
 * Bing's index, so this is also the quickest way into those.
 *
 * Google does not take part in IndexNow. For Google the route is still the
 * sitemap in Search Console and "Request indexing" on the pages that matter.
 *
 * The key in public/<key>.txt proves the request comes from the site owner.
 * It is not a secret: it has to be readable on the site for this to work.
 *
 * Never fails a deploy: a search engine being down is not a reason to.
 */
const SITE_URL = "https://bonet.rw";
const INDEXNOW_KEY = "c9239259b60a4f85380580d3c642813e";
const HOST = new URL(SITE_URL).host;

// An accepted submission is passed on to the other engines, a refused one is
// not, so each engine is told directly.
const ENDPOINTS = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
  "https://yandex.com/indexnow",
  "https://search.seznam.cz/indexnow",
  "https://searchadvisor.naver.com/indexnow",
];

async function sitemapUrls() {
  // Read from the live site, not the build folder: the sitemap is a route
  // that also lists the blog posts from the API, and it is the live one that
  // the engines will fetch.
  const res = await fetch(`${SITE_URL}/sitemap.xml`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`sitemap answered ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);
}

async function keyFileIsLive() {
  const keyUrl = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
  try {
    const res = await fetch(keyUrl, { signal: AbortSignal.timeout(20000) });
    if (res.ok && (await res.text()).trim() === INDEXNOW_KEY) return true;
    console.warn(`  ! key file not right yet (${res.status}): ${keyUrl}`);
  } catch (error) {
    console.warn(`  ! could not read the key file: ${error.message}`);
  }
  return false;
}

async function main() {
  console.log("Notifying search engines...");
  const urls = await sitemapUrls();
  if (urls.length === 0) {
    console.warn("  ! the sitemap has no pages, nothing to send");
    return;
  }
  console.log(`  ${urls.length} pages from ${SITE_URL}/sitemap.xml`);

  if (!(await keyFileIsLive())) {
    console.warn("    The engines will refuse until the key file is live. Skipping.");
    return;
  }

  const body = JSON.stringify({
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: urls.slice(0, 10000),
  });

  for (const endpoint of ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body,
        signal: AbortSignal.timeout(20000),
      });
      // 200 accepted, 202 accepted while the key is still being checked.
      // Anything else is a refusal, and the reason is in the answer.
      if (res.ok) {
        console.log(`  ${endpoint} -> ${res.status} accepted`);
      } else {
        const reason = (await res.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 300);
        console.warn(`  ! ${endpoint} -> ${res.status} refused ${reason}`);
      }
    } catch (error) {
      console.warn(`  ${endpoint} -> failed: ${error.message}`);
    }
  }
  console.log("Done.");
}

main().catch((error) => {
  console.warn("Search engine ping failed (ignored):", error.message);
});
