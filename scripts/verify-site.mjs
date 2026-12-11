import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const base = process.env.TEST_SITE_URL ?? "http://localhost:3100";
const routes = ["/", "/decapage-laser", "/aerogommage", "/professionnels", "/realisations", "/zone-intervention", "/contact", "/mentions-legales", "/politique-confidentialite"];
const companySource = await readFile(new URL("../lib/company.ts", import.meta.url), "utf8");
const privateAddress = companySource.match(/address: "([^"]+)"/)[1].split(",")[0];
const pages = new Map();
const resources = new Set();
for (const route of routes) {
  const response = await fetch(base + route);
  assert.equal(response.status, 200, route);
  assert.equal(response.headers.get("set-cookie"), null, route + " cookies");
  const html = await response.text();
  pages.set(route, html);
  assert.ok(html.includes(`rel="canonical" href="https://www.azurlaser.fr${route === "/" ? "" : route}`), route + " canonical");
  assert.ok(html.includes('href="tel:+33683639845"') && html.includes('href="mailto:contact@azurlaser.fr"'), route + " contact");
  assert.equal(html.includes(privateAddress), route === "/mentions-legales", route + " private address");
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  assert.equal(schemas.length, 1);
  assert.equal(schemas[0].telephone, "+33683639845");
  assert.equal(schemas[0].url, "https://www.azurlaser.fr");
  assert.equal(schemas[0]["@id"], "https://www.azurlaser.fr/#organization");
  assert.ok(html.includes('property="og:url" content="https://www.azurlaser.fr'));
  assert.ok(html.includes('property="og:image" content="https://www.azurlaser.fr/'));
  assert.ok(!html.includes("https://azurlaser.fr"), route + " non-canonical URL");
  assert.ok(!JSON.stringify(schemas).includes(privateAddress));
  const metadata = html.match(/<meta[^>]+>/g) ?? [];
  assert.ok(metadata.every(tag => !tag.includes(privateAddress)));
  assert.ok(!/RENSEIGNER|placeholders/.test(html));
  if (route === "/mentions-legales") assert.ok(html.includes('name="robots" content="noindex, follow"'));
  for (const match of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)(?:[?#][^"]*)?"/g)) resources.add(match[1]);
  console.log("PASS page", route);
}
for (const resource of resources) {
  if (!resource || resource.startsWith("/_next/image")) continue;
  assert.ok((await fetch(base + resource)).ok, resource);
}
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
assert.ok(!sitemap.includes("mentions-legales") && !sitemap.includes("localhost"));
for (const route of routes.filter(route => route !== "/mentions-legales")) assert.ok(sitemap.includes(`https://www.azurlaser.fr${route === "/" ? "" : route}`));
const robots = await (await fetch(base + "/robots.txt")).text();
assert.ok(robots.includes("Allow: /") && !robots.includes("Disallow:") && robots.includes("https://www.azurlaser.fr/sitemap.xml"));
async function scanClient(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await scanClient(file);
    else if (/\.(js|map)$/.test(file)) assert.ok(!(await readFile(file, "utf8")).includes(privateAddress), "private address in " + file);
  }
}
await scanClient(new URL("../.next/static", import.meta.url).pathname.replace(/^\/([A-Z]:)/i, "$1"));
console.log("PASS internal links/resources:", resources.size, "; sitemap, robots, metadata, schemas and client bundles");

// Tests HTTP sans envoi externe : la messagerie DOIT rester non configuree.
assert.ok(pages.get("/contact").includes("Envoi momentan"), "Run only with the email integration disabled");
const contactHtml = pages.get("/contact");
const options = name => [...contactHtml.match(new RegExp(`<select name="${name}"[^>]*>(.*?)</select>`, "s"))[1].matchAll(/<option[^>]*>(.*?)<\/option>/g)].map(match => match[1]).slice(1);
function form() {
  const data = new FormData();
  for (const [key, value] of Object.entries({ lastName: "Test", firstName: "Local", email: "test@example.invalid", phone: "0683639845", postalCode: "83520", city: "Test", requestType: options("requestType")[0], service: options("service")[0], support: options("support")[0], description: "Demande de test locale sans envoi externe.", startedAt: String(Date.now() - 5000) })) data.set(key, value);
  return data;
}
async function post(label, data, expected, headers = {}) {
  const response = await fetch(base + "/api/contact", { method: "POST", headers: { Origin: "https://www.azurlaser.fr", ...headers }, body: data });
  assert.equal(response.status, expected, label + ": " + await response.text());
  console.log("PASS form", label, expected);
}
await post("valid but unconfigured", form(), 503);
await post("foreign origin", form(), 403, { Origin: "https://example.invalid" });
await post("wrong content type", "{}", 415, { "Content-Type": "application/json" });
for (const [label, key, value] of [["missing name", "lastName", ""], ["bad email", "email", "bad"], ["bad postcode", "postalCode", "83"], ["bad service", "service", "arbitrary"], ["spam trap", "website", "spam"], ["too fast", "startedAt", String(Date.now() + 60000)], ["description limit", "description", "a".repeat(5001)]]) {
  const data = form(); data.set(key, value); await post(label, data, 400);
}
let data = form(); data.append("email", "second@example.invalid"); await post("duplicate field", data, 400);
data = form(); data.append("photos", new Blob(["not a PNG"], { type: "image/png" }), "photo.png"); await post("forged image", data, 400);
data = form(); data.append("photos", new Blob([new Uint8Array(750001)], { type: "image/png" }), "photo.png"); await post("large photo", data, 413);
data = form(); for (let i = 0; i < 4; i++) data.append("photos", new Blob(["x"], { type: "image/png" }), "photo.png"); await post("too many photos", data, 400);
data = form(); data.set("description", "a".repeat(2500001)); await post("request size cap", data, 413);
data = form(); data.append("photos", new Blob([Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9ZlWQAAAAASUVORK5CYII=", "base64")], { type: "image/png" }), "photo.png"); await post("valid PNG, unconfigured", data, 503);
data = form(); data.append("photos", new Blob(["<svg></svg>"], { type: "image/svg+xml" }), "photo.svg"); await post("SVG forbidden", data, 400);
let rateStatus;
for (let i = 0; i < 31; i++) {
  const response = await fetch(base + "/api/contact", { method: "POST", headers: { Origin: "https://www.azurlaser.fr" }, body: form() });
  rateStatus = response.status;
  assert.ok([503, 429].includes(rateStatus));
  if (rateStatus === 429) break;
}
assert.equal(rateStatus, 429);
console.log("PASS 18 form scenarios, including rate limiting; no request was sent to an email provider.");
