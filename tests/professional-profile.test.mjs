import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8');
test('professional profile separates employment and independent work',()=>{
 const html=read('professional/index.html');
 assert.match(html,/TELUS Digital/);
 assert.match(html,/2018–2025/);
 assert.match(html,/Independent practice/);
 assert.doesNotMatch(html,/95%|Senior Trust|Inditex/);
 assert.match(html,/https:\/\/belentani-portfolio.vercel.app\/evaluation/);
 assert.match(html,/id="print"/);
});
test('the artist entrance stays separate while the professional profile remains indexed',()=>{
 for (const file of ['index.html','portal.html']) {
   assert.doesNotMatch(read(file), /href=["'][^"']*\/(?:professional|aula|secure-t|ManosAbiertas|school)\//i);
 }
 for (const id of ['music','bio','story']) {
   assert.ok(read('portal.html').includes('./judas.html#' + id));
   assert.ok(read('judas.html').includes('id="' + id + '"'));
 }
 assert.match(read('sitemap.xml'),/https:\/\/www.belentani.es\/professional\//);
 assert.match(read('robots.txt'),/https:\/\/www.belentani.es\/sitemap.xml/);
});
