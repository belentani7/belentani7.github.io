import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const destinations = new Map([
  ["JUDAS", "./judas.html#story"],
  ["MUSIC", "./judas.html#music"],
  ["ARTISTA", "./judas.html#bio"],
  ["GALERIA", "/galeria"],
  ["GALAXIA INFINITA", "/starfield"],
  ["ERAS", "./eras/index.html"],
]);
const allowedHosts = new Set([
  "www.belentani.es",
  "belentani.es",
  "belentanies.vercel.app",
]);

export function verifyPlatformLinks(html) {
  assert.doesNotMatch(
    html,
    /belentanies-belentani7pedro-6758s-projects\.vercel\.app/i,
    "must never link to Vercel team-authentication-gated preview domain"
  );

  const sectionStart = html.indexOf('id="modulos"');
  assert.ok(sectionStart >= 0, "the platform door section must exist");
  const sectionEnd = html.indexOf("</section>", sectionStart);
  assert.ok(sectionEnd > sectionStart, "the platform door section must close");
  const section = html.slice(sectionStart, sectionEnd);
  const cards = [...section.matchAll(/<a\b[^>]*class=["']module["'][^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<span\b[^>]*class=["']module-id["'][^>]*>([^<]+)<\/span>/gi)]
    .map((match) => ({ href: match[1], label: match[2].trim() }));

  assert.equal(cards.length, destinations.size, "the six authored modules must be present");
  for (const [label, expectedRoute] of destinations) {
    const card = cards.find((candidate) => candidate.label === label);
    assert.ok(card, label + " must be present and labelled");

    if (expectedRoute.startsWith("./")) {
      assert.equal(card.href, expectedRoute, label + " must link to the published local page");
    } else {
      let target;
      try {
        target = new URL(card.href);
      } catch {
        assert.fail(label + " must have an absolute valid HTTPS URL");
      }
      assert.equal(target.protocol, "https:", label + " must use HTTPS");
      assert.ok(allowedHosts.has(target.hostname), label + " must use a known public artist-owned host");
      assert.equal(target.pathname.replace(/\/+$/, ""), expectedRoute, label + " must open the expected route");
    }
  }
  return destinations.size;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const html = readFileSync(new URL("../portal.html", import.meta.url), "utf8");
  console.log("Platform portal links OK:", verifyPlatformLinks(html));
}
