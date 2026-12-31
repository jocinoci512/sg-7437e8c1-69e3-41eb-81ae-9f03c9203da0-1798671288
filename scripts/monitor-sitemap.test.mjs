import test from "node:test";
import assert from "node:assert/strict";
import { monitorSitemap } from "./monitor-sitemap.mjs";

const base = "https://cipherstracers.com/";
const xml = (paths) => `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${new URL(path, base).href}</loc></url>`).join("")}</urlset>`;
const reply = (body, status = 200, type = "text/html") => new Response(body, { status, headers: { "content-type": type } });
const fixture = (routes) => async (url) => routes[new URL(url).pathname] || reply("missing", 404);

test("valid sitemap and internal links pass", async () => {
  const result = await monitorSitemap(base, fixture({
    "/sitemap.xml": reply(xml(["/", "/blog"]), 200, "application/xml"),
    "/": reply('<a href="/blog">Blog</a><a href="/contact?ref=home&amp;source=nav">Contact</a><a href="https://example.org">External</a>'),
    "/blog": reply('<a href="/">Home</a>'),
    "/contact": reply("Contact"),
  }));
  assert.equal(result.pages, 2);
  assert.equal(result.links, 3);
  assert.deepEqual(result.failures, []);
});

test("broken sitemap, listed pages and internal links are reported", async () => {
  const brokenSitemap = await monitorSitemap(base, fixture({ "/sitemap.xml": reply("error", 500) }));
  assert.match(brokenSitemap.failures[0], /HTTP 500/);
  const brokenPages = await monitorSitemap(base, fixture({
    "/sitemap.xml": reply(xml(["/", "/missing"]), 200, "application/xml"),
    "/": reply('<a href="/broken">Broken</a>'),
  }));
  assert.equal(brokenPages.failures.length, 2);
  assert.ok(brokenPages.failures.some((failure) => failure.includes("/missing: HTTP 404")));
  assert.ok(brokenPages.failures.some((failure) => failure.includes("/broken: HTTP 404")));
});

test("empty sitemap and private routes fail rather than passing silently", async () => {
  const empty = await monitorSitemap(base, fixture({ "/sitemap.xml": reply("<urlset></urlset>", 200, "application/xml") }));
  assert.match(empty.failures[0], /invalid or empty/);
  const privatePage = await monitorSitemap(base, fixture({
    "/sitemap.xml": reply(xml(["/admin"]), 200, "application/xml"),
  }));
  assert.match(privatePage.failures[0], /private route/);
});