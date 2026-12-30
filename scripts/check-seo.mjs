import assert from "node:assert/strict";

const host = "https://www.reyaloestate.in";
const local = "http://127.0.0.1:3217";
async function get(path, status = 200) {
  const response = await fetch(local + path, {redirect:"manual"});
  assert.equal(response.status, status, path + ": " + response.status);
  return response.text();
}

assert.ok((await get("/robots.txt")).includes(host + "/sitemap.xml"));
const xml = await get("/sitemap.xml");
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
assert.ok(urls.length >= 9);
assert.equal(new Set(urls).size, urls.length);
const titles = new Set();
for (const url of urls) {
  assert.equal(new URL(url).origin,host);
  const path = new URL(url).pathname;
  assert.doesNotMatch(path,/admin|employee|demo-|api\//);
  const html = await get(path);
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href,url,path);
  assert.ok(html.includes('property="og:image"') && html.includes('name="twitter:card"'),path);
  assert.ok(!html.includes("noindex"),path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title,path);
  assert.ok(!titles.has(title),"Duplicate title " + path);
  titles.add(title);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g), m => JSON.parse(m[1]));
  assert.ok(graphs.length >= 2, "schema " + path);
  if (path.startsWith("/property/")) {
    assert.ok(html.includes("<h1") && graphs.some(g => g["@type"] === "RealEstateListing"),path);
    assert.doesNotMatch(html,/ownerEmail|ownerName|ownerPhone/);
  } else console.log(path, new Set(html.match(/href="\/property\/[a-f0-9]{24}/g)).size, "linked listings");
}
for (const path of ["/admin","/employee","/property/demo-buy-house"]) assert.ok((await get(path)).includes("noindex"),path);
for (const path of ["/property/invalid","/property/000000000000000000000000","/buy/unknown"]) await get(path,404);
console.log("SEO checks passed",urls.length, "URLs,",titles.size,"distinct titles");
