const base = "http://localhost:3000";
const seen = new Set();
const queue = ["/"];
const problems = [];

const sm = await fetch(base + "/sitemap.xml");
const xml = await sm.text();
for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  queue.push(new URL(m[1]).pathname);
}

const skip = /\.(png|jpe?g|svg|ico|webp|css|js|xml|txt|pdf|html)$/;

while (queue.length > 0 && seen.size < 150) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  let res;
  try {
    res = await fetch(base + path, { redirect: "manual" });
  } catch (err) {
    problems.push(path + " FETCH_ERROR");
    continue;
  }
  if (res.status !== 200) {
    const loc = res.headers.get("location") || "";
    problems.push(path + " " + res.status + " " + loc);
  }
  const type = res.headers.get("content-type") || "";
  if (!type.includes("text/html")) continue;
  const html = await res.text();
  for (const m of html.matchAll(/href="([^"#?]+)/g)) {
    const href = m[1];
    if (!href.startsWith("/")) continue;
    if (href.startsWith("//") || href.startsWith("/_next")) continue;
    if (skip.test(href)) continue;
    if (!seen.has(href)) queue.push(href);
  }
}

console.log("Pages checked: " + seen.size);
if (problems.length === 0) {
  console.log("All crawled pages returned 200");
} else {
  console.log(problems.join("\n"));
}