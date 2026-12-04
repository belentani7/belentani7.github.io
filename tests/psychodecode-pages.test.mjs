import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PUBLIC_FILES } from '../scripts/build-pages.mjs';
test('the public PsychoDecode HTML and its six assets are allowlisted without repository data', async () => {
  const exposed = PUBLIC_FILES.filter((file) => file.startsWith('psychodecode/'));
  assert.deepEqual(exposed.sort(), ['app.js', 'favicon.svg', 'hero.css', 'hero.js', 'index.html', 'lib/analyze.js'].map((file) => 'psychodecode/' + file));
  const html = await readFile(new URL('../psychodecode/index.html', import.meta.url), 'utf8');
  assert.match(html, /PsychoDecode AI/);
  assert.match(html, /id="demo"/);
  assert.doesNotMatch(html, /github\.com\/belentani7\/PsychoDecode-AI|<script[^>]+src="https?:/i);
});
test('the shipped analyzer parses a sample locally', async () => {
  const binary = await readFile(new URL('../psychodecode/lib/analyze.js', import.meta.url));
  const m = await import('data:text/javascript;base64,' + binary.toString('base64'));
  const dialogue = 'Ana: Gracias por escucharme.\nBeto: Te entiendo.\nAna: ¿Podemos hablar?';
  const parsed = m.parseConversation(dialogue);
  assert.equal((parsed.messages ?? parsed).length, 3);
  assert.equal(m.analyzeConversation(dialogue).schema_version, m.SCHEMA_VERSION);
});
