import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';
import { PUBLIC_FILES } from '../scripts/build-pages.mjs';
const read = p => readFile(new URL('../'+p, import.meta.url), 'utf8');
test('O OCEANO has a unique public route, canonical URL and archive entry', async () => {
  const name = 'eras/o-oceano.html';
  assert.equal(PUBLIC_FILES.filter(x=>x===name).length,1);
  const html = await read(name);
  assert.match(html, /rel="canonical" href="https:\/\/www\.belentani\.es\/eras\/o-oceano\.html"/);
  assert.ok((await read('eras/index.html')).includes('href="/'+name+'"'));
  assert.ok((await read('sitemap.xml')).includes('<loc>https://www.belentani.es/'+name+'</loc>'));
  assert.ok(PUBLIC_FILES.includes('eras/omega-cosmos.html'));
});
test('Ocean is self-contained with an executable script and fallback', async () => {
  const html = await read('eras/o-oceano.html');
  assert.doesNotMatch(html, /<(?:script|img|audio|video)[^>]+src\s*=/i);
  const script=html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(script);
  assert.doesNotThrow(()=>new Script(script[1]));
  for(const name of ['hitSea','drawFallback','setCinema','webglcontextrestored','prefers-reduced-motion','visibilitychange']) assert.ok(html.includes(name),name);
});
