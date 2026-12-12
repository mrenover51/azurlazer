import assert from "node:assert/strict";

const agents = {
  desktop: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  ios: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  android: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
};
const bases = process.env.TEST_SITE_URL ? [process.env.TEST_SITE_URL] : ["https://www.azurlaser.fr", "https://azurlaser.fr"];
const routes = ["/", "/aerogommage", "/decapage-laser", "/prestations", "/prestations/decapage-volets-bois", "/zone-intervention/var"];
for (const base of bases) for (const [agent, userAgent] of Object.entries(agents)) for (const route of routes) {
  let url = new URL(route, base).href;
  const chain = [];
  let html;
  for (let hop = 0; hop < 6; hop++) {
    const response = await fetch(url, { redirect: "manual", headers: { "User-Agent": userAgent }, signal: AbortSignal.timeout(20000) });
    chain.push({ url, status: response.status, location: response.headers.get("location"), matchedPath: response.headers.get("x-matched-path") });
    if (response.status >= 300 && response.status < 400) { url = new URL(response.headers.get("location"), url).href; continue; }
    assert.equal(response.status, 200, url);
    html = await response.text();
    break;
  }
  assert.ok(html, "redirect loop");
  assert.equal(new URL(url).pathname, route, "unexpected route change");
  const heading = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1].replace(/<[^>]*>/g, "");
  assert.ok(heading, "missing H1");
  if (route === "/") assert.match(heading, /AZUR.*LASER/);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).pathname, route);
  console.log(JSON.stringify({ agent, route, chain, heading, canonical }));
}
console.log("PASS HTTP navigation; user-agent simulation only, not a browser/device test.");
