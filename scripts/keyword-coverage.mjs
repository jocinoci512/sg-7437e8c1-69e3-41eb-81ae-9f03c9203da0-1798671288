import { readFileSync } from "node:fs";

const base = "http://localhost:3000";

const norm = (s) =>
  " " +
  s
    .toLowerCase()
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|’/g, "'")
    .replace(/[^a-z0-9]+/g, " ")
    .trim() +
  " ";

const keywords = Array.from(
  new Set(
    readFileSync("public/Scam_chips.txt", "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
  )
);

const xml = await (await fetch(base + "/sitemap.xml")).text();
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);

let corpus = "";
for (const url of urls) {
  const path = new URL(url).pathname;
  try {
    const res = await fetch(base + path);
    const html = await res.text();
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    corpus += norm(text);
  } catch (e) {
    console.log("FETCH_ERROR " + path);
  }
}

const covered = [];
const missing = [];
for (const kw of keywords) {
  if (corpus.includes(norm(kw))) covered.push(kw);
  else missing.push(kw);
}

console.log("URLS " + urls.length);
console.log(urls.join("\n"));
console.log("KEYWORDS " + keywords.length + " COVERED " + covered.length + " MISSING " + missing.length);
console.log("MISSING: " + missing.join(" | "));