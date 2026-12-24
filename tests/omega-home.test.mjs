import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('approved OMEGA home preserves WebGL and artist navigation',()=>{
assert.match(html,/id="webgl"/);assert.match(html,/new THREE.WebGLRenderer/);assert.match(html,/id="zion-navigation"/);assert.match(html,/id="zion-ticket"/);assert.match(html,/https:\/\/www.belentani.es\/portal.html/);assert.match(html,/<link rel="canonical" href="https:\/\/www.belentani.es\/">/);assert.equal((html.match(/(?:vertexShader|fragmentShader)\s*:\s*`/g)||[]).length,12);
});

test('canonical entrance is black, waits for renderer and keeps GPU menus',()=>{
assert.match(html,/id="canonical-red-threshold"/);assert.match(html,/bootReadyObserver/);assert.match(html,/classList\.contains\("zion-rendered"\)/);assert.match(html,/function paintOrbs\(/);assert.match(html,/gl\.drawArrays\(gl\.POINTS/);assert.match(html,/const next=!panel\.hidden\?panel:null/);assert.doesNotMatch(html,/zionAuto=setTimeout\(\(\)=>requestZion\(false\),3200\)/);
});
