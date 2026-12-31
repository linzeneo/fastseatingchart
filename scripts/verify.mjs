import fs from "node:fs";
import assert from "node:assert/strict";
const read = (p) => fs.readFileSync("out/" + p, "utf8");
for (let p of ["robots.txt", "ads.txt", "_headers", "404.html"])
  assert(read(p));
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => m[1],
  ),
  titles = new Set();
assert.equal(new Set(urls).size, 18);
for (let url of urls) {
  let path = new URL(url).pathname;
  assert.equal(new URL(url).origin, "https://fastseatingchart.com");
  let html = read((path === "/" ? "index" : path.slice(1)) + ".html"),
    title = html.match(/<title>(.*?)<\/title>/)[1],
    desc = html.match(/name="description" content="([^"]+)"/)[1];
  assert(title.length >= 48 && title.length <= 62, title);
  assert(desc.length >= 120 && desc.length <= 160, desc);
  titles.add(title);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert(html.includes('rel="canonical" href="' + url + '"'));
  JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/s)[1]);
}
assert.equal(titles.size, 18);
console.log("18 pages verified");
let count = 0;
for (const url of urls) {
  const path = new URL(url).pathname;
  if (["/about", "/contact", "/privacy-policy", "/terms"].includes(path))
    continue;
  const html = read((path === "/" ? "index" : path.slice(1)) + ".html");
  const guide = html.match(/<section class="guide">([\s\S]*?)<\/section>/)?.[1];
  assert(guide, path);
  assert(!/<details(?! open)| hidden[ =>]|<script|<style/.test(guide), path);
  const words = guide
    .replace(/<[^>]+>/g, " ")
    .replace(/&[^;\s]+;/g, "")
    .match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu).length;
  console.log(path, words);
  assert(words >= 350, path);
  const schema = JSON.parse(
    html.match(/type="application\/ld\+json">(.*?)<\/script>/s)[1],
  );
  assert.equal(schema["@type"], "FAQPage");
  assert(schema.mainEntity.length >= 4);
  assert.deepEqual(
    [...guide.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/gs)].map((m) =>
      m
        .slice(1)
        .map((t) =>
          t
            .replaceAll("&#x27;", "'")
            .replaceAll("&amp;", "&")
            .replaceAll("&quot;", '"'),
        ),
    ),
    schema.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
  );
  count++;
}
assert.equal(count, 14);
