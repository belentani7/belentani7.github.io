import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { verifyPlatformLinks } from "../scripts/verify-public-links.mjs";

const html = readFileSync(new URL("../portal.html", import.meta.url), "utf8");
assert.equal(verifyPlatformLinks(html), 6);

assert.equal((html.match(/<!doctype html>/gi) || []).length, 1);
assert.equal((html.match(/<main\b/gi) || []).length, 1);
assert.equal((html.match(/<footer\b/gi) || []).length, 1);
assert.doesNotMatch(html, /<a\s*>/i);
assert.doesNotMatch(html, /Producto completo con hero shader|repo-superpowers-audit|repo-cursor-superpowers/i);
assert.ok(html.includes('<link rel="canonical" href="https://www.belentani.es/portal.html">'));
