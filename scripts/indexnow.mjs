const host = "cipherstracers.com";
const key = "c7f3a9e14b2d4f8e9a6c1d0b5e7f2a38";

const xml = await (await fetch("https://" + host + "/sitemap.xml")).text();
const urlList = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());

if (urlList.length === 0) {
  console.log("No URLs found in the live sitemap.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: "https://" + host + "/" + key + ".txt",
    urlList,
  }),
});

console.log("Submitted " + urlList.length + " URLs. IndexNow status: " + res.status);