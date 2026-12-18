import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../portal.html", import.meta.url), "utf8");

test("the public portal runs only its self-contained galaxy canvas animation", () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter((match) => !/type=["']application\/ld\+json["']/i.test(match[1]));
  assert.equal(scripts.length, 1, "exactly one first-party animation script");
  assert.doesNotMatch(scripts[0][1], /\bsrc\s*=/i, "no external runtime scripts");
  assert.match(scripts[0][2], /getContext\(['"]2d['"]\)/i, "canvas rendering");
  assert.match(scripts[0][2], /prefers-reduced-motion/i, "reduced-motion support");
  assert.doesNotMatch(scripts[0][2], /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|eval)\s*\(/i, "no runtime network or eval");
  assert.match(html, /<canvas[^>]*id=["']galaxy-infinite["']/i);
  assert.match(html, /id=["']galaxy-toggle["']/i);
});

test("page loads no third-party resources", () => {
  assert.doesNotMatch(html, /<script[^>]*src=["']https?:\/\//i);
  assert.doesNotMatch(html, /<link[^>]*rel=["']stylesheet["'][^>]*href=["']https?:\/\//i);
  assert.doesNotMatch(html, /<img[^>]*src=["']https?:\/\//i);
  assert.doesNotMatch(html, /@import|url\(\s*["']?https?:\/\//i);
});

test("page is indexable (no noindex)", () => {
  assert.doesNotMatch(html, /<meta\s+name=["']robots["'][^>]*content=["'][^"']*\bnoindex\b/i);
});

test("canonical is an https URL, not a repository page", () => {
  const m = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  assert.ok(m, "canonical link present");
  assert.match(m[1], /^https:\/\//i);
  assert.doesNotMatch(m[1], /github\.com\/belentani7/i);
});

test("no inline event handlers (reduced XSS surface)", () => {
  assert.doesNotMatch(html, /\son(?:error|click|load|mouseover|mouseout|submit)\s*=/i);
});

test("structured data block is valid JSON", () => {
  const m = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  if (m) assert.doesNotThrow(() => JSON.parse(m[1]));
});
