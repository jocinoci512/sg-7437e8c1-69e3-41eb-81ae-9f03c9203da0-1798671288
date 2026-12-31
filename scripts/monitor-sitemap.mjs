import { pathToFileURL } from "node:url";

const DEFAULT_BASE = "https://cipherstracers.com";
const MAX_PAGES = 250;
const MAX_LINKS = 2000;
const CONCURRENCY = 6;
const TIMEOUT_MS = 12000;

function decodeEntities(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|#(\d+)|#x([0-9a-f]+));/gi, (match, decimal, hex) => {
    if (decimal || hex) {
      try {
        return String.fromCodePoint(parseInt(decimal || hex, hex ? 16 : 10));
      } catch {
        return match;
      }
    }
    return { "&amp;": "&", "&quot;": "\"", "&apos;": "'", "&lt;": "<", "&gt;": ">" }[match.toLowerCase()] || match;
  });
}

function localUrl(value, base) {
  try {
    const url = new URL(decodeEntities(value), base);
    if (url.origin !== base.origin || !["http:", "https:"].includes(url.protocol)) return null;
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

async function request(url, fetcher) {
  try {
    const response = await fetcher(url, {
      headers: { "user-agent": "CipherTrace-SiteHealth/1.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return { response };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

async function eachBounded(items, worker) {
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (cursor < items.length) {
      const item = items[cursor++];
      await worker(item);
    }
  }));
}

export async function monitorSitemap(baseInput = DEFAULT_BASE, fetcher = fetch) {
  const base = new URL(baseInput);
  if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.pathname !== "/" || base.search) {
    throw new Error("Base must be an HTTP(S) site origin ending in /");
  }
  const failures = [];
  const warnings = [];
  const sitemapUrl = new URL("/sitemap.xml", base).href;
  const sitemapResult = await request(sitemapUrl, fetcher);
  if (sitemapResult.error) {
    return { pages: 0, links: 0, failures: [`${sitemapUrl}: ${sitemapResult.error}`], warnings };
  }
  const sitemapResponse = sitemapResult.response;
  if (!sitemapResponse.ok) {
    return { pages: 0, links: 0, failures: [`${sitemapUrl}: HTTP ${sitemapResponse.status}`], warnings };
  }
  const xml = await sitemapResponse.text();
  const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) => match[1].trim());
  const openLocs = (xml.match(/<loc>/gi) || []).length;
  if (!/<urlset\b[^>]*>/i.test(xml) || !/<\/urlset\s*>/i.test(xml) || locs.length === 0 || locs.length !== openLocs) {
    return { pages: 0, links: 0, failures: [`${sitemapUrl}: invalid or empty URL sitemap`], warnings };
  }
  if (locs.length > MAX_PAGES) {
    return { pages: 0, links: 0, failures: [`${sitemapUrl}: ${locs.length} URLs exceed safety limit ${MAX_PAGES}`], warnings };
  }

  const pages = new Set();
  for (const loc of locs) {
    const url = localUrl(loc, base);
    if (!url || !/^https?:\/\//i.test(decodeEntities(loc))) {
      failures.push(`${sitemapUrl}: invalid or off-site loc ${loc}`);
      continue;
    }
    const path = new URL(url).pathname;
    if (/^\/(?:admin|api|track-case)(?:\/|$)/.test(path)) {
      failures.push(`${sitemapUrl}: private route listed ${url}`);
      continue;
    }
    if (pages.has(url)) warnings.push(`${sitemapUrl}: duplicate loc ${url}`);
    pages.add(url);
  }

  const linkSources = new Map();
  await eachBounded([...pages], async (page) => {
    const result = await request(page, fetcher);
    if (result.error) {
      failures.push(`${page}: ${result.error}`);
      return;
    }
    const response = result.response;
    if (!response.ok) {
      failures.push(`${page}: HTTP ${response.status}`);
      return;
    }
    if (response.url && new URL(response.url).origin !== base.origin) {
      failures.push(`${page}: redirected off-site to ${response.url}`);
      return;
    }
    if (response.url && response.url !== page) warnings.push(`${page}: redirected to ${response.url}`);
    if (!(response.headers.get("content-type") || "").includes("text/html")) {
      failures.push(`${page}: expected HTML, got ${response.headers.get("content-type") || "unknown content type"}`);
      return;
    }
    const html = await response.text();
    for (const match of html.matchAll(/<(?:a|area)\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      const href = match[1] ?? match[2];
      if (!href || href.startsWith("#")) continue;
      const target = localUrl(href, new URL(page));
      if (!target) continue;
      const path = new URL(target).pathname;
      if (/^\/(?:_next|api|admin)(?:\/|$)/.test(path)) continue;
      if (!linkSources.has(target)) linkSources.set(target, page);
    }
  });

  if (linkSources.size > MAX_LINKS) {
    failures.push(`${linkSources.size} internal links exceed safety limit ${MAX_LINKS}`);
  } else {
    await eachBounded([...linkSources], async ([url, source]) => {
      if (pages.has(url)) return;
      const result = await request(url, fetcher);
      if (result.error) {
        failures.push(`${source} -> ${url}: ${result.error}`);
      } else if (!result.response.ok) {
        failures.push(`${source} -> ${url}: HTTP ${result.response.status}`);
      } else if (result.response.url && new URL(result.response.url).origin !== base.origin) {
        failures.push(`${source} -> ${url}: redirected off-site to ${result.response.url}`);
      } else if (result.response.url && result.response.url !== url) {
        warnings.push(`${source} -> ${url}: redirected to ${result.response.url}`);
      }
    });
  }

  return { pages: pages.size, links: linkSources.size, failures: failures.sort(), warnings: warnings.sort() };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.argv[2] || DEFAULT_BASE;
  monitorSitemap(base).then((result) => {
    console.log(`Sitemap monitor: ${result.pages} pages, ${result.links} distinct internal links`);
    for (const warning of result.warnings) console.log(`WARN ${warning}`);
    for (const failure of result.failures) console.error(`FAIL ${failure}`);
    if (result.failures.length) process.exitCode = 1;
    else console.log("PASS: sitemap pages and internal links are reachable");
  }).catch((error) => {
    console.error(`FAIL: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}