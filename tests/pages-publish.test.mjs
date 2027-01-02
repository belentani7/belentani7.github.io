import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, symlink, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { buildPublicSite, PUBLIC_FILES } from '../scripts/build-pages.mjs';

async function fixture(run) {
  const dir = await mkdtemp(join(tmpdir(), 'belentani-pages-'));
  try {
    await mkdir(join(dir, 'noiacore'));
    for (const file of PUBLIC_FILES) {
      await mkdir(dirname(join(dir, file)), { recursive: true });
      await writeFile(join(dir, file), file === 'CNAME' ? 'www.belentani.es' : '<!doctype html><title>Public</title>');
    }
    await writeFile(join(dir, '.env'), 'PRIVATE_TEST_FIXTURE');
    await mkdir(join(dir, '.github'));
    await writeFile(join(dir, '.github', 'private-config.yml'), 'not for publication');
    await mkdir(join(dir, 'tests'));
    await writeFile(join(dir, 'tests', 'test.mjs'), 'not for publication');
    await run(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

test('public bundle includes exactly the whitelisted static pages and CNAME', async () => {
  await fixture(async (dir) => {
    const published = await buildPublicSite(dir);
    assert.deepEqual(published, PUBLIC_FILES);
    const top = (await readdir(join(dir, '_site'))).sort();
    assert.deepEqual(top, ['404.html', 'CNAME', 'accesibilidad.html', 'artista', 'atlas', 'aula', 'docs.html', 'ecosistema.html', 'editorial.css', 'eras', 'estudio-alien', 'galactica', 'index.html', 'judas.html', 'lingua-aberta', 'noiacore', 'omega-cosmos', 'portal.html', 'prensa', 'privacidad.html', 'professional', 'ps-lm', 'psychodecode', 'robots.txt', 'sitemap.xml', 'ux-academy']);
    assert.deepEqual(await readdir(join(dir, '_site', 'artista')), ['index.html']);
    assert.deepEqual(await readdir(join(dir, '_site', 'prensa')), ['index.html']);
    assert.deepEqual(await readdir(join(dir, '_site', 'noiacore')), ['index.html']);
    assert.equal(await readFile(join(dir, '_site', 'CNAME'), 'utf8'), 'www.belentani.es');
  });
});

test('missing required public files fail closed rather than silently publishing an incomplete site', async () => {
  await fixture(async (dir) => {
    await rm(join(dir, 'ecosistema.html'));
    await assert.rejects(buildPublicSite(dir), /ENOENT/);
    await assert.rejects(readdir(join(dir, '_site')), /ENOENT/);
  });
});

test('symlinked site content is rejected', async (t) => {
  await fixture(async (dir) => {
    await rm(join(dir, 'index.html'));
    try {
      await symlink(join(dir, '.env'), join(dir, 'index.html'));
    } catch {
      // Windows sin SeCreateSymbolicLinkPrivilege ni Developer Mode no puede
      // crear el enlace; el caso no es aplicable en esta máquina. En CI Linux
      // la aserción sí se ejecuta.
      t.skip('no se puede crear symlink en este sistema (EPERM)');
      return;
    }
    await assert.rejects(buildPublicSite(dir), /Unsafe or missing public file/);
    await assert.rejects(readdir(join(dir, '_site')), /ENOENT/);
  });
});

test('UX Academy publishes its own HTML and excludes non-allowlisted content', async () => {
  await fixture(async (dir) => {
    const file = 'ux-academy/index.html';
    const html = '<!doctype html><title>UX Academy</title>';
    await writeFile(join(dir, file), html);
    await writeFile(join(dir, 'ux-academy', 'private-draft.txt'), 'not for publication');
    await buildPublicSite(dir);
    assert.equal(await readFile(join(dir, '_site', file), 'utf8'), html);
    await assert.rejects(readFile(join(dir, '_site', 'ux-academy', 'private-draft.txt')), /ENOENT/);
  });
});

test('Omega Cosmos keeps its own HTML and publishes only the requested assets', async () => {
  await fixture(async (dir) => {
    const name = 'omega-cosmos/index.html';
    const html = '<!doctype html><title>Omega Cosmos</title>';
    await writeFile(join(dir, name), html);
    await writeFile(join(dir, 'omega-cosmos', 'private-backup.zip'), 'not for publication');
    await buildPublicSite(dir);
    assert.equal(await readFile(join(dir, '_site', name), 'utf8'), html);
    assert.notEqual(await readFile(join(dir, '_site', 'index.html'), 'utf8'), html);
    await assert.rejects(readFile(join(dir, '_site', 'omega-cosmos', 'private-backup.zip')), /ENOENT/);
  });
});


test('artistic eras are published individually and unapproved drafts remain private', async () => {
  await fixture(async (dir) => {
    const eras = PUBLIC_FILES.filter(name => name.startsWith('eras/')).sort();
    assert.ok(eras.length >= 13);
    await writeFile(join(dir, 'eras', 'private-draft.txt'), 'not for publication');
    await buildPublicSite(dir);
    assert.deepEqual((await readdir(join(dir, '_site', 'eras'))).sort(), eras.map(name => name.slice(5)).sort());
    await assert.rejects(readFile(join(dir, '_site', 'eras', 'private-draft.txt')), /ENOENT/);
  });
});


test('recovered worlds load local renderer and expose public controls', async () => {
  const root = new URL('../', import.meta.url);
  for (const name of ["zion-hypergl-v5","zion-canonical-v4","zion-outta-v2","zion-outta-v3","music-living-planet","omega-living","galaxia-3d"]) {
    const path = 'eras/' + name + '.html';
    const html = await readFile(new URL(path, root), 'utf8');
    assert.ok(PUBLIC_FILES.includes(path));
    assert.ok(html.includes('from "/atlas/three-185.js"'));
    assert.ok(!html.includes('cdn.jsdelivr.net/npm/three'));
    assert.ok(!html.includes('cdnjs.cloudflare.com/ajax/libs/three'));
    assert.ok(html.includes('id="belentani-return"'));
    if (name === 'galaxia-3d') { assert.ok(html.includes('id="core-enter"')); assert.ok(!html.includes('const EASTER=')); }
    if (name === 'zion-hypergl-v5' || name === 'zion-canonical-v4') { assert.ok(html.includes('aria-controls="v4Config"')); assert.ok(html.includes("hidden=!$('v4Config').hidden")); }
  }
  const renderer = await readFile(new URL('atlas/three-185.js', root), 'utf8');
  assert.ok(renderer.includes('as THREE')); assert.ok(renderer.includes('as EffectComposer'));
});


test('atlas routes current products to their canonical Pages deployments and preserves offline archives', async () => {
  const html = await readFile(new URL('../atlas/index.html', import.meta.url), 'utf8');
  assert.match(html, /id="archive-launch" hidden/);
  const registry = html.match(/const \$=q=>document\.querySelector\(q\), worlds=\[[\s\S]*?\]\s*\nconst canvas/);
  const selection = html.match(/function select\(i\)\{[\s\S]*?\n\}\s*\nfunction paint/);
  assert.ok(registry && selection, 'atlas registry and selection function are present');
  const nodes = new Map();
  for (const id of ['h1','p','#launch','#archive-launch','#code','#dimension','nav']) {
    nodes.set(id, { children: [], removeAttribute(name) { delete this[name]; } });
  }
  const context = {
    document: {
      querySelector: key => nodes.get(key),
      documentElement: { style: { setProperty() {} } },
    },
    history: { replaceState() {} },
    index: 0,
    dim: 42,
    planet() {},
    paint() {},
  };
  const { runInNewContext } = await import('node:vm');
  const source = registry[0].replace(/\nconst canvas$/, '') + '\n' +
    selection[0].replace(/\s*\nfunction paint$/, '');
  runInNewContext(source + '\nselect(1);', context);
  assert.equal(nodes.get('#launch').href, '/zion/');
  assert.equal(nodes.get('#archive-launch').href, 'zion/?dimension=42');
  assert.equal(nodes.get('#archive-launch').hidden, false);
  runInNewContext('select(5);', context);
  assert.equal(nodes.get('#launch').href, '/open-school/');
  assert.equal(nodes.get('#archive-launch').href, 'escuela/cursos.html?dimension=42');
  runInNewContext('select(2);', context);
  assert.equal(nodes.get('#launch').href, 'estudio/?dimension=42');
  assert.equal(nodes.get('#archive-launch').hidden, true);
  assert.equal(nodes.get('#archive-launch').href, undefined);
});

test('weekly reading pages expose working native chapter links', async () => {
  const weeks = PUBLIC_FILES.filter(name => /^lingua-aberta\/lectura\/[^/]+\/semana-\d+\.html$/.test(name));
  assert.equal(weeks.length, 11);
  for (const file of weeks) {
    const html = await readFile(new URL('../' + file, import.meta.url), 'utf8');
    const links = [...html.matchAll(/href="#(apartado-\d+)"/g)];
    assert.ok(links.length, file);
    for (const [, id] of links) assert.ok(html.includes('id="' + id + '"'), file + '#' + id);
  }
});
