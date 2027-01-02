import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PUBLIC_FILES } from '../scripts/build-pages.mjs';

for (const [route, mode] of [['galactica', 'experience'], ['estudio-alien', 'studio']]) {
  test(route + ' loads its canonical runtime from the artist Pages project', async () => {
    const file = route + '/index.html';
    assert.ok(PUBLIC_FILES.includes(file));
    const html = await readFile(new URL('../' + file, import.meta.url), 'utf8');
    assert.ok(html.includes('data-mode="' + mode + '"'));
    assert.ok(html.includes('id="galactica-root"'));
    assert.ok(html.includes('src="/belentani.es/public/galactica/js/main.js"'));
    assert.ok(html.includes('href="/belentani.es/public/galactica/styles.css"'));
  });
}
