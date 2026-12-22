// Step 1 of the room file: takes the first baked room, removes the furniture that
// is no longer there, simplifies the pieces that were far too dense for their size
// and joins everything that shares a picture into one mesh.
//   node room.mjs <room_in.glb> <tri.json> <room_struct.glb>
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import fs from 'fs';
await MeshoptDecoder.ready; await MeshoptSimplifier.ready; MeshoptSimplifier.useExperimentalFeatures = true;
const [, , IN, TRI, OUT] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const src = await io.read(IN), tri = JSON.parse(fs.readFileSync(TRI));
const GONE = /^(defaultMaterial(_\d)?__(289|290|291|292)|WoodenChair_01__28[56])$/;      // the sewing machine, its chair, the window chair
const SEPARATE = /^MOVE_|tea_set_01/;
const LIMIT = [[/^Object_10__301/, 6000], [/^m__1$/, 14000], [/bark_debris/, 1800], [/wooden_candlestick/, 5000], [/^Object_28__302/, 16000], [/Sofa_0/, 14000], [/Base_low/, 9000], [/^Object_6__300/, 9000], [/^Object_4__299/, 7000]];
const mul = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
const items = [];
const walk = (n) => {
	const mesh = n.getMesh();
	if (mesh && !GONE.test(n.getName())) mesh.listPrimitives().forEach((p, pi) => {
		const mat = p.getMaterial(), wm = n.getWorldMatrix(), P = p.getAttribute('POSITION'), N = P.getCount();
		const read = (sem, k) => { const a = p.getAttribute(sem); if (!a) return null; const o = new Float32Array(N * k), e = []; for (let i = 0; i < N; i++) { a.getElement(i, e); for (let j = 0; j < k; j++) o[i * k + j] = e[j]; } return o; };
		const pos = read('POSITION', 3); for (let i = 0; i < N; i++) { const v = mul(wm, pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); pos.set(v, i * 3); }
		let idx = p.getIndices() ? Uint32Array.from(p.getIndices().getArray()) : Uint32Array.from({ length: N }, (_, i) => i);
		let uv0 = read('TEXCOORD_0', 2); const uv1 = read('TEXCOORD_1', 2);
		const tt = mat.getBaseColorTextureInfo()?.getExtension?.('KHR_texture_transform');
		if (uv0 && tt) { const o = tt.getOffset(), s = tt.getScale(), r = tt.getRotation(), c = Math.cos(r), d = Math.sin(r); for (let i = 0; i < N; i++) { const u = uv0[i * 2] * s[0], v = uv0[i * 2 + 1] * s[1]; uv0[i * 2] = c * u + d * v + o[0]; uv0[i * 2 + 1] = -d * u + c * v + o[1]; } }
		const c0 = read('COLOR_0', 3), c1 = read('COLOR_1', 3) || (c0 && Float32Array.from(c0));
		const bake = (n.getExtras().bake) || (uv1 ? (/^m__/.test(n.getName()) ? 'A' : 'B') : 'V');
		// which laid-on stone picture this piece has (walls, floor, vault)
		let t = null; for (let q = n; q && q.getName && !t; q = q.getParentNode()) { const m = (q.getName() || '').match(/^(.*__\d+)/); if (m && tri[m[1]]) t = tri[m[1]]; }
		const T = t ? (t.length === 1 ? t[0] : t[pi] || null) : null;
		items.push({ name: n.getName(), pi, bake: bake === 'B' && !uv1 ? 'V' : bake, noLight: bake === 'B' && !uv1, pos, idx, uv0, uv1, c0, c1, mat, tex: mat.getBaseColorTexture(), tri: T && !mat.getBaseColorTexture() ? T : null, col: mat.getBaseColorFactor(), alpha: mat.getAlphaMode(), cut: mat.getAlphaCutoff(), two: mat.getDoubleSided() });
	});
	n.listChildren().forEach(walk);
};
src.getRoot().listScenes()[0].listChildren().forEach(walk);

function simplify(it) {
	const lim = LIMIT.find(([r]) => r.test(it.name)); if (!lim || it.idx.length / 3 <= lim[1]) return;
	const N = it.pos.length / 3, before = it.idx.length / 3, parts = [];
	if (it.uv0) parts.push([it.uv0, 2, .5]); if (it.uv1) parts.push([it.uv1, 2, 1]); if (it.c0) parts.push([it.c0, 3, .3]);
	const stride = parts.reduce((a, p) => a + p[1], 0), at = new Float32Array(N * Math.max(1, stride)), w = parts.flatMap((p) => Array(p[1]).fill(p[2])); let o = 0;
	for (const [a, k] of parts) { for (let i = 0; i < N; i++) for (let j = 0; j < k; j++) at[i * stride + o + j] = a[i * k + j]; o += k; }
	const opt = /Object_10|bark/.test(it.name) ? ['Permissive'] : [];
	let [r, err] = stride ? MeshoptSimplifier.simplifyWithAttributes(it.idx, it.pos, 3, at, stride, w, null, lim[1] * 3, .02, opt) : MeshoptSimplifier.simplify(it.idx, it.pos, 3, lim[1] * 3, .02, opt);
	if (r.length > lim[1] * 3 * 1.5 && /Object_10|bark/.test(it.name)) { r = MeshoptSimplifier.simplifySloppy(it.idx, it.pos, 3, null, lim[1] * 3, .05)[0]; }
	it.idx = r; console.log('simplified', it.name, before, '->', r.length / 3, 'err', err.toFixed(4));
}
items.forEach(simplify);

const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene('room'), texMap = new Map();
const tex = (t) => { if (!t) return null; const h = t.getImage().length + ':' + Buffer.from(t.getImage().slice(0, 4000)).toString('base64').slice(0, 2000); if (!texMap.has(h)) texMap.set(h, doc.createTexture('map' + texMap.size).setImage(t.getImage()).setMimeType(t.getMimeType())); return texMap.get(h); };
const groups = new Map();
for (const it of items) {
	it.T = tex(it.tex);
	const own = SEPARATE.test(it.name) ? it.name + it.pi : '';
	const key = [own, it.bake, it.T?.getName() || '', it.tri ? it.tri.set + it.tri.scale + it.tri.uvRot : '', it.alpha, it.two, it.noLight].join('|');
	(groups.get(key) || groups.set(key, []).get(key)).push(it);
}
let total = 0;
for (const [key, list] of groups) {
	const a = list[0], pos = [], u0 = [], u1 = [], c0 = [], c1 = [], cc = [], idx = []; let base = 0;
	for (const it of list) {
		const map = new Map();
		for (const v of it.idx) { let k = map.get(v); if (k === undefined) { k = base++; map.set(v, k); pos.push(it.pos[v * 3], it.pos[v * 3 + 1], it.pos[v * 3 + 2]); if (a.T) u0.push(it.uv0[v * 2], it.uv0[v * 2 + 1]); if (a.bake !== 'V') { u1.push(it.uv1[v * 2], it.uv1[v * 2 + 1]); } else { c0.push(...(it.c0 ? it.c0.slice(v * 3, v * 3 + 3) : [.3, .3, .3])); c1.push(...(it.c1 ? it.c1.slice(v * 3, v * 3 + 3) : [.3, .3, .3])); } cc.push(it.col[0], it.col[1], it.col[2]); } idx.push(k); }
	}
	total += idx.length / 3;
	const acc = (arr, type) => doc.createAccessor().setBuffer(buf).setType(type).setArray(arr);
	const p = doc.createPrimitive().setIndices(acc(base > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 'SCALAR')).setAttribute('POSITION', acc(new Float32Array(pos), 'VEC3'));
	if (a.T) p.setAttribute('TEXCOORD_0', acc(new Float32Array(u0), 'VEC2'));
	else if (a.bake !== 'V') p.setAttribute('TEXCOORD_0', acc(new Float32Array(u1), 'VEC2'));      // (Blender only reads a second set when there is a first; dropped again in assets.mjs)
	if (a.bake !== 'V') p.setAttribute('TEXCOORD_1', acc(new Float32Array(u1), 'VEC2')); else p.setAttribute('_DAY', acc(new Float32Array(c0), 'VEC3')).setAttribute('_NIGHT', acc(new Float32Array(c1), 'VEC3'));
	p.setAttribute('_TINT', acc(new Float32Array(cc), 'VEC3'));
	const name = SEPARATE.test(a.name) ? a.name.replace(/__\d+$/, '') : (a.tri ? 'stone_' + a.tri.set : a.T ? list.map((l) => l.name).slice(0, 1) + '' : 'plain') + '_' + a.bake + groups.size + '_' + scene.listChildren().length;
	const m = doc.createMaterial(name).setDoubleSided(a.two).setAlphaMode(a.alpha).setAlphaCutoff(a.cut).setBaseColorTexture(a.T).setMetallicFactor(0).setRoughnessFactor(1);
	if (a.T) m.getBaseColorTextureInfo().setWrapS(10497).setWrapT(10497);
	p.setMaterial(m);
	scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(p)).setExtras({ bake: a.bake, tri: a.tri || undefined, dark: a.noLight || undefined, from: list.length > 3 ? undefined : list.map((l) => l.name) }));
}
await io.write(OUT, doc);
console.log('pieces', items.length, '-> meshes', groups.size, 'triangles', total, 'textures', texMap.size);
