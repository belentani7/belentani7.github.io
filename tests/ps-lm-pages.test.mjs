import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';
import { PUBLIC_FILES } from '../scripts/build-pages.mjs';

test('PS-LM is published as the self-contained PowerShell lesson, not an external app', async () => {
  assert.ok(PUBLIC_FILES.includes('ps-lm/index.html'));
  const html = await readFile(new URL('../ps-lm/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>PS-LM · modelo de lenguaje local para PowerShell/);
  assert.match(html, /rel="canonical" href="https:\/\/www\.belentani\.es\/ps-lm\/"/);
  assert.doesNotMatch(html.replace(/<link rel="canonical"[^>]+>/, ''), /<(?:script|img|link)\b[^>]+(?:src|href)=["']https?:/i);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  assert.equal(scripts.length, 1);
  assert.doesNotThrow(() => new Script(scripts[0][1]));
});
