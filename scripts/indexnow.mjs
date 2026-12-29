// Tells Bing and the other IndexNow search engines which pages are new or changed.
// Copilot and DuckDuckGo answer from Bing's index. Google doesn't take part: it reads the sitemap.
//
//   npm run indexnow                    every page in the live sitemap
//   npm run indexnow -- 2026-12-29      only pages changed on or after that date
//
// Run it after a deploy has gone live. The key is public by design: the file in public/ proves
// that whoever sends the list also controls the site. https://www.indexnow.org/documentation
const site = "https://wapnex.com";
const key = "4bb0e1f2c53309c9e5e0a2ad83d8bb28";
const since = process.argv[2];

const proof = await fetch(`${site}/${key}.txt`);
if (!proof.ok || (await proof.text()).trim() !== key) {
  console.error(`${site}/${key}.txt is not live yet. Deploy first, then run this again.`);
  process.exit(1);
}

const sitemap = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, entry]) => ({ url: entry.match(/<loc>([^<]*)/)[1], changed: entry.match(/<lastmod>([^<]*)/)?.[1] ?? "" }))
  .filter(({ changed }) => !since || changed >= since)
  .map(({ url }) => url);
if (!urlList.length) {
  console.log("No pages changed since then.");
  process.exit(0);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, urlList }),
});
// 200: received. 202: received, and the key is still being checked.
console.log(`${response.status} ${response.statusText}: sent ${urlList.length} pages`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
