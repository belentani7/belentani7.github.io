import { copyFile, lstat, mkdir, realpath, rm } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Deliberately publish only the pages that form this static site.
 * Never deploy the repository root: it includes tests, workflows and policies.
 */
export const PUBLIC_FILES = Object.freeze([
  'index.html',
  'portal.html',
  'ecosistema.html',
  'noiacore/index.html',
  'artista/index.html',
  'prensa/index.html',
  'editorial.css',
  'psychodecode/app.js',
  'psychodecode/favicon.svg',
  'psychodecode/hero.css',
  'psychodecode/hero.js',
  'psychodecode/index.html',
  'psychodecode/lib/analyze.js',
  'ps-lm/index.html',
  'professional/index.html',
  'sitemap.xml',
  'robots.txt',
  'ux-academy/LICENSE',
  'ux-academy/assets/AcademyUI-DXb4USVW.js',
  'ux-academy/assets/CapstoneReview-D3Pm_X8r.js',
  'ux-academy/assets/Catalog-CpkytkKr.js',
  'ux-academy/assets/Certificate-DEIkQXot.js',
  'ux-academy/assets/Dashboard-B928NolT.js',
  'ux-academy/assets/GoogleEcosystem-CtA1uC_R.js',
  'ux-academy/assets/GrowthHub-jgBeIm1E.js',
  'ux-academy/assets/Lesson-CnQKMUTT.js',
  'ux-academy/assets/Module-Bl2YiQVB.js',
  'ux-academy/assets/Notes-DXkBqAjk.js',
  'ux-academy/assets/Portfolio-yUsk2vy4.js',
  'ux-academy/assets/PracticeLab-DjuBIJ8t.js',
  'ux-academy/assets/Profile-Bk7pSviy.js',
  'ux-academy/assets/Projects-D9OviIvH.js',
  'ux-academy/assets/Resources-Hp_4px5Z.js',
  'ux-academy/assets/YouTubeCourses-wcWvTNGU.js',
  'ux-academy/assets/assessmentContent-BTPRV4-g.js',
  'ux-academy/assets/award-DfYvc_QE.js',
  'ux-academy/assets/circle-play-DknFuCch.js',
  'ux-academy/assets/clock-3-EYsI9wA2.js',
  'ux-academy/assets/courseContent-BYYe1lRJ.js',
  'ux-academy/assets/external-link-LEtQk_bW.js',
  'ux-academy/assets/file-text-CfBjS_Cy.js',
  'ux-academy/assets/googleEcosystemContent-Cal9nHHi.js',
  'ux-academy/assets/index-Cqqg56nQ.js',
  'ux-academy/assets/index-oHYFlmbY.css',
  'ux-academy/assets/lightbulb-DqKHaDCn.js',
  'ux-academy/assets/lock-keyhole-pV1FNDhj.js',
  'ux-academy/assets/staticData-BYrjbggM.js',
  'ux-academy/assets/target-B1nHFNCR.js',
  'ux-academy/assets/youtubeCourses-BvpgTfLU.js',
  'ux-academy/codigo-fuente-ux-academy.zip',
  'ux-academy/conceptos/conceptos.json',
  'ux-academy/conceptos/index.html',
  'ux-academy/index.html',
  'ux-academy/open-data/data/arte-y-museos.json',
  'ux-academy/open-data/data/color-y-accesibilidad.json',
  'ux-academy/open-data/data/iconografia.json',
  'ux-academy/open-data/data/referencias-visuales.json',
  'ux-academy/open-data/data/tipografia.json',
  'ux-academy/open-data/data/tokens-de-diseno.json',
  'ux-academy/open-data/index.html',
  'ux-academy/open-data/topics.json',
  'ux-academy/site.webmanifest',
  'omega-cosmos/core/audio-bus.js',
  'omega-cosmos/core/i18n.js',
  'omega-cosmos/core/media-importer.js',
  'omega-cosmos/data/media_manifest.json',
  'omega-cosmos/data/sector_registry.js',
  'omega-cosmos/data/sectors/sector_001.js',
  'omega-cosmos/data/sectors/sector_002.js',
  'omega-cosmos/data/sectors/sector_003.js',
  'omega-cosmos/data/sectors/sector_004.js',
  'omega-cosmos/data/sectors/sector_005.js',
  'omega-cosmos/data/sectors/sector_006.js',
  'omega-cosmos/data/sectors/sector_007.js',
  'omega-cosmos/data/sectors/sector_008.js',
  'omega-cosmos/data/sectors/sector_009.js',
  'omega-cosmos/data/sectors/sector_010.js',
  'omega-cosmos/data/sectors/sector_011.js',
  'omega-cosmos/data/sectors/sector_012.js',
  'omega-cosmos/data/sectors/sector_013.js',
  'omega-cosmos/data/sectors/sector_014.js',
  'omega-cosmos/data/sectors/sector_015.js',
  'omega-cosmos/data/sectors/sector_016.js',
  'omega-cosmos/data/sectors/sector_017.js',
  'omega-cosmos/data/sectors/sector_018.js',
  'omega-cosmos/data/sectors/sector_019.js',
  'omega-cosmos/data/sectors/sector_020.js',
  'omega-cosmos/data/sectors/sector_021.js',
  'omega-cosmos/data/sectors/sector_022.js',
  'omega-cosmos/data/sectors/sector_023.js',
  'omega-cosmos/data/sectors/sector_024.js',
  'omega-cosmos/data/sectors/sector_025.js',
  'omega-cosmos/data/sectors/sector_026.js',
  'omega-cosmos/data/sectors/sector_027.js',
  'omega-cosmos/data/sectors/sector_028.js',
  'omega-cosmos/data/sectors/sector_029.js',
  'omega-cosmos/data/sectors/sector_030.js',
  'omega-cosmos/data/sectors/sector_031.js',
  'omega-cosmos/data/sectors/sector_032.js',
  'omega-cosmos/data/sectors/sector_033.js',
  'omega-cosmos/data/sectors/sector_034.js',
  'omega-cosmos/data/sectors/sector_035.js',
  'omega-cosmos/data/sectors/sector_036.js',
  'omega-cosmos/data/sectors/sector_037.js',
  'omega-cosmos/data/sectors/sector_038.js',
  'omega-cosmos/data/sectors/sector_039.js',
  'omega-cosmos/data/sectors/sector_040.js',
  'omega-cosmos/data/sectors/sector_041.js',
  'omega-cosmos/data/sectors/sector_042.js',
  'omega-cosmos/data/sectors/sector_043.js',
  'omega-cosmos/data/sectors/sector_044.js',
  'omega-cosmos/data/sectors/sector_045.js',
  'omega-cosmos/data/sectors/sector_046.js',
  'omega-cosmos/data/sectors/sector_047.js',
  'omega-cosmos/data/sectors/sector_048.js',
  'omega-cosmos/data/sectors/sector_049.js',
  'omega-cosmos/data/sectors/sector_050.js',
  'omega-cosmos/data/sectors/sector_051.js',
  'omega-cosmos/data/sectors/sector_052.js',
  'omega-cosmos/data/sectors/sector_053.js',
  'omega-cosmos/data/sectors/sector_054.js',
  'omega-cosmos/data/sectors/sector_055.js',
  'omega-cosmos/data/sectors/sector_056.js',
  'omega-cosmos/data/sectors/sector_057.js',
  'omega-cosmos/data/sectors/sector_058.js',
  'omega-cosmos/data/sectors/sector_059.js',
  'omega-cosmos/data/sectors/sector_060.js',
  'omega-cosmos/data/sectors/sector_061.js',
  'omega-cosmos/data/sectors/sector_062.js',
  'omega-cosmos/data/sectors/sector_063.js',
  'omega-cosmos/data/sectors/sector_064.js',
  'omega-cosmos/index.html',
  'omega-cosmos/shaders/simplex4d_kintsugi.glsl',
  'omega-cosmos/styles/judas-milky-glass.css',
  'CNAME',
]);

export async function buildPublicSite(root = process.cwd(), destination = join(root, '_site')) {
  const sourceRoot = await realpath(root);
  const output = resolve(destination);
  if (output === sourceRoot || sourceRoot.startsWith(output + sep)) {
    throw new Error('Output must not overwrite a source directory');
  }

  const checked = [];
  for (const name of PUBLIC_FILES) {
    const path = join(sourceRoot, name);
    for (let relativeDir = dirname(name); relativeDir !== '.'; relativeDir = dirname(relativeDir)) {
      const parent = await lstat(join(sourceRoot, relativeDir));
      if (parent.isSymbolicLink() || !parent.isDirectory()) {
        throw new Error(`Unsafe public directory: ${relativeDir}`);
      }
    }
    const info = await lstat(path);
    if (!info.isFile() || info.isSymbolicLink()) {
      throw new Error(`Unsafe or missing public file: ${name}`);
    }
    checked.push({ name, path });
  }

  // A fresh output directory eliminates stale files from earlier builds.
  // Rebuild deterministically: stale files must never leak into the published artifact.
  // Never remove the repository root or an ancestor of it (checked above).
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  for (const { name, path } of checked) {
    const outputFile = join(output, name);
    await mkdir(dirname(outputFile), { recursive: true });
    await copyFile(path, outputFile);
  }

  // Final safety: never publish symlinks, even if a source file was replaced
  // by a symlink after the pre-check. GitHub Pages rejects symlinked artifacts.
  for (const { name } of checked) {
    const outputFile = join(output, name);
    const info = await lstat(outputFile);
    if (info.isSymbolicLink()) {
      throw new Error(`Refusing to publish symlink: ${name}`);
    }
  }

  return checked.map(({ name }) => name);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  buildPublicSite().then((files) => {
    process.stdout.write(`Public static site: ${files.join(', ')}\n`);
  }).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
