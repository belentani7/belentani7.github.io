import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PUBLIC_FILES } from '../scripts/build-pages.mjs';

const root = new URL('../', import.meta.url);
const pages = ['docs.html', 'accesibilidad.html', 'privacidad.html', '404.html'];

for (const path of pages) {
  test(`BELENTANI public page ${path} has one semantic shell and no bbios generator`, async () => {
    const html = await readFile(new URL(path, root), 'utf8');
    assert.ok(PUBLIC_FILES.includes(path), `${path} must be in the actual deployment artifact`);
    for (const [label, pattern] of [
      ['main landmark', /<main\\b/gi],
      ['page title', /<h1\\b/gi],
      ['site header', /<header\\b/gi],
      ['site footer', /<footer\\b/gi],
      ['skip link', /class="skip"/g],
      ['content target', /id="contenido"/g],
    ]) {
      assert.equal((html.match(pattern) ?? []).length, 1, `${path}: ${label}`);
    }
    assert.doesNotMatch(html, /bbios|repo-cursor-superpowers|WebGL listo para servir/i);
    assert.match(html, /aria-label="Navegación principal"/);
    assert.ok(html.includes('href="/privacidad.html"'));
    assert.ok(html.includes('href="/accesibilidad.html"'));
  });
}

test('the public documentation is an artist universe, not a markdown file dump', async () => {
  const html = await readFile(new URL('docs.html', root), 'utf8');
  for (const destination of ['/judas.html', '/eras/index.html', '/atlas/', '/portal.html']) {
    assert.ok(html.includes(`href="${destination}"`), `missing destination ${destination}`);
  }
  assert.doesNotMatch(html, /Archivos Markdown|Índice de los documentos que ya existen/i);
});

test('privacy and accessibility distinguish goals from unverified certifications', async () => {
  const privacy = await readFile(new URL('privacidad.html', root), 'utf8');
  const access = await readFile(new URL('accesibilidad.html', root), 'utf8');
  assert.match(privacy, /Google Fonts/);
  assert.match(privacy, /GitHub Pages/);
  assert.match(access, /WCAG 2\\.2 AA/);
  assert.match(access, /no se afirma una certificación/);
});
