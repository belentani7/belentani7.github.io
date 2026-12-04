import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

for (const relPath of ["../ecosistema.html", "../noiacore/index.html"]) {
  test(`${relPath} has clean structure and zero broken/orphan links`, () => {
    const html = readFileSync(new URL(relPath, import.meta.url), "utf8");

    assert.equal((html.match(/<!doctype html>/gi) || []).length, 1, "single doctype");
    assert.equal((html.match(/<header\b/gi) || []).length, 1, "single header");
    assert.equal((html.match(/<main\b/gi) || []).length, 1, "single main");
    assert.equal((html.match(/<footer\b/gi) || []).length, 1, "single footer");

    assert.doesNotMatch(
      html,
      /repo-superpowers-audit|repo-cursor-superpowers|Producto completo con hero shader/i,
      "no legacy generator boilerplate"
    );
    assert.doesNotMatch(
      html,
      /belentanies-belentani7pedro-6758s-projects\.vercel\.app/i,
      "no Vercel team-login-gated links"
    );
    assert.doesNotMatch(
      html,
      /\b(?:docs|accesibilidad|privacidad|404)\.html\b/i,
      "no links to unpublished root HTML files"
    );

    const anchors = [...html.matchAll(/<a\b([^>]*)>/gi)];
    assert.ok(anchors.length >= 5, "has meaningful navigation/cards");
    for (const [fullTag, attrs] of anchors) {
      const hrefMatch = attrs.match(/\bhref=["']([^"']+)["']/i);
      assert.ok(hrefMatch, `anchor must declare non-empty href: ${fullTag}`);
      const href = hrefMatch[1].trim();
      assert.notEqual(href, "#", `anchor must not be a dead '#' placeholder: ${fullTag}`);
    }
  });
}
