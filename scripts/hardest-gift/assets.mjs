// Step 3: what the visitor downloads. Every picture becomes KTX2 (it stays compressed
// on the graphics chip: about a quarter of the memory or less), every mesh is
// quantised and packed, and there are two sizes: models/ (laptops) and models_l/ (phones).
//   KTX=<path of the ktx tool> node assets.mjs <stage dir> <original models dir> <original tex dir> <static/rooms/hardest-gift>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRTextureBasisu, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { quantize, reorder, weld, simplifyPrimitive, prune, dedup, resample } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process';
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const [, , STAGE, MODELS, TEX, OUT, ONLY] = process.argv, KTX = process.env.KTX || 'ktx';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ktx-')); let nTmp = 0; const cache = new Map();
/** kind: 'color' (small, for stone, wood, cloth), 'fine' (skin, feathers, letters), 'data' (normals, roughness), 'light' */
async function ktx2(bytes, size, kind) {
	const key = kind + size + ':' + bytes.length + ':' + Buffer.from(bytes.slice(200, 1200)).toString('base64'); if (cache.has(key)) return cache.get(key);
	const a = path.join(tmp, nTmp++ + '.png'), b = a.replace('.png', '.ktx2'); let im = sharp(bytes); const md = await im.metadata(), s = Math.min(1, size / Math.max(md.width, md.height)), w = Math.max(4, Math.round(md.width * s / 4) * 4), h = Math.max(4, Math.round(md.height * s / 4) * 4);
	const alpha = kind !== 'light' && md.hasAlpha && (await sharp(bytes).stats()).isOpaque === false; im = im.resize(w, h, { fit: 'fill', kernel: 'lanczos3' }); im = alpha ? im.ensureAlpha() : im.removeAlpha();
	await im.toColourspace('srgb').png({ compressionLevel: 1, palette: false }).toFile(a);
	const lin = kind === 'data' || kind === 'light', fmt = (alpha ? 'R8G8B8A8_' : 'R8G8B8_') + (lin ? 'UNORM' : 'SRGB');
	const enc = kind === 'color' ? ['--encode', 'basis-lz', '--clevel', '3', '--qlevel', '215'] : ['--encode', 'uastc', '--uastc-quality', '2', '--uastc-rdo', '--uastc-rdo-l', kind === 'light' ? '0.6' : '1.2', '--zstd', '18'];
	execFileSync(KTX, ['create', '--format', fmt, '--assign-tf', lin ? 'linear' : 'srgb', '--generate-mipmap', ...enc, a, b], { stdio: ['ignore', 'ignore', 'inherit'] });
	const r = new Uint8Array(fs.readFileSync(b)); cache.set(key, r); return r;
}
async function pictures(doc, size, kindOf) {
	doc.createExtension(KHRTextureBasisu).setRequired(true);
	for (const t of doc.getRoot().listTextures()) { const slot = doc.getGraph().listParentEdges(t).map((e) => e.getName()).join(); const [k, s] = kindOf(slot, t); t.setImage(await ktx2(t.getImage(), s || size, k)).setMimeType('image/ktx2').setURI(''); }
}
async function pack(doc, out, q = {}) {
	for (const e of doc.getRoot().listExtensionsUsed()) if (/EXT_texture_webp|KHR_materials_(specular|ior|transmission)/.test(e.extensionName)) e.dispose();
	await doc.transform(prune({ keepAttributes: true, keepLeaves: true }), quantize({ quantizePosition: 14, quantizeTexcoord: 12, quantizeNormal: 8, quantizeWeight: 8, ...q }), reorder({ encoder: MeshoptEncoder }));
	doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
	fs.mkdirSync(path.dirname(out), { recursive: true }); await io.write(out, doc);
	let t = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += (p.getIndices() || p.getAttribute('POSITION')).getCount() / 3;
	console.log(path.relative(OUT, out), (fs.statSync(out).size / 1e6).toFixed(2) + ' MB', t, 'triangles');
}
const cut = (doc, test, target, err = .01) => { for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const n = p.getIndices().getCount() / 3; if (test(m, p) && n > target) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: target / n, error: err }); } };
const TIERS = [['models', 1], ['models_l', 0]], want = (n) => !ONLY || ONLY.split(',').includes(n);

// the room and the new furniture
function light(doc, big) {
	const buf = doc.getRoot().listBuffers()[0], u8 = (a, f) => { const n = a.getCount(), o = new Uint8Array(n * 4), e = []; for (let i = 0; i < n; i++) { a.getElement(i, e); const v = f(e, i); for (let k = 0; k < 3; k++) o[i * 4 + k] = Math.round(255 * Math.min(1, Math.max(0, v[k]))); o[i * 4 + 3] = 255; } return doc.createAccessor().setBuffer(buf).setType('VEC4').setNormalized(true).setArray(o); };
	for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
		const tint = p.getAttribute('_TINT'), day = p.getAttribute('_DAY'), night = p.getAttribute('_NIGHT'), te = [];
		if (day) { const f = (e, i) => { tint.getElement(i, te); return e.map((v, k) => v * Math.sqrt(te[k])); }; p.setAttribute('_DAY', u8(day, f)).setAttribute('_NIGHT', u8(night, f)).setAttribute('_TINT', null); }
		else if (tint) p.setAttribute('_TINT', u8(tint, (e) => e.map(Math.sqrt)));
		if (!p.getMaterial()?.getBaseColorTexture()) p.setAttribute('TEXCOORD_0', null);
	}
}
for (const [dir, big] of TIERS) {
	if (want('room')) {
		const d = await io.read(STAGE + '/room_struct.glb'); light(d, big);
		if (!big) for (const m of d.getRoot().listMeshes()) { const n = m.getName(), lim = /^plain_V\d+_0$/.test(n) ? 26000 : /stone_medieval.*_11$/.test(n) ? 7000 : /grey_plaster/.test(n) ? 14000 : /Object_28/.test(n) ? 9000 : /Sofa_0/.test(n) ? 7000 : /dry_branches/.test(n) ? 6000 : /Object_6__300|Object_4__299|Base_low/.test(n) ? 5000 : 0; if (lim) cut(d, (q) => q === m, lim, .004); }
		await pictures(d, big ? 1024 : 512, () => ['color']); await pack(d, `${OUT}/${dir}/room.glb`, { quantizeTexcoord: 14 });
	}
	if (want('extras')) { const d = await io.read(STAGE + '/out/extras_raw.glb'); await pictures(d, big ? 1024 : 512, (s) => [/normal/i.test(s) ? 'data' : /metallic|occlusion/i.test(s) ? 'data' : 'color']); await pack(d, `${OUT}/${dir}/extras.glb`, { quantizeTexcoord: 14 }); }
	if (want('robin')) { const d = await io.read(MODELS + '/robin.glb'); await d.transform(weld(), resample()); cut(d, () => true, 10000, .02); await pictures(d, big ? 1024 : 512, (s) => [/normal/i.test(s) ? 'data' : 'fine']); await pack(d, `${OUT}/${dir}/robin.glb`); }
	if (want('her')) { const d = await io.read(MODELS + '/her_gown.glb'); await d.transform(weld()); cut(d, (m, p) => p.getMaterial()?.getName() === 'Material', big ? 16000 : 8000, .01); cut(d, (m, p) => p.getMaterial()?.getName() !== 'Material', big ? 45000 : 26000, .003); await pictures(d, big ? 2048 : 1024, (s) => [/normal|metallic/i.test(s) ? 'data' : 'fine']); await pack(d, `${OUT}/${dir}/her.glb`); }
	if (want('hands')) { const d = await io.read(MODELS + '/hands.glb'); await pictures(d, big ? 1024 : 1024, (s) => [/normal|metallic/i.test(s) ? 'data' : 'fine', /base/i.test(s) ? 1024 : big ? 1024 : 512]); await pack(d, `${OUT}/${dir}/hands.glb`); }
	if (want('feathers')) { const d = await io.read(MODELS + '/feathers.glb'); await pictures(d, big ? 512 : 256, () => ['fine']); await pack(d, `${OUT}/${dir}/feathers.glb`); }
	// the stone and plank pictures laid on the walls and floor
	if (want('tex')) for (const f of ['medieval_blocks_03', 'large_sandstone_blocks_01', 'grey_plaster_02', 'brown_planks_09']) for (const k of ['diff', 'arm', ...(/sandstone/.test(f) ? ['nor_gl'] : [])]) {
		const o = `${OUT}/${big ? 'tex' : 'tex_l'}/${f}_${k}.ktx2`; fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, await ktx2(fs.readFileSync(`${TEX}/${f}_${k}.jpg`), k === 'diff' ? (big ? 2048 : 1024) : big ? 1024 : 512, k === 'nor_gl' ? 'data' : 'color')); console.log(path.relative(OUT, o), (fs.statSync(o).size / 1e6).toFixed(2) + ' MB');
	}
	if (want('light')) for (const f of process.env.LIGHTS ? process.env.LIGHTS.split(',') : ['A_day', 'A_night', 'B_day', 'B_night', 'C_day', 'C_night']) { const o = `${OUT}/${big ? 'lm' : 'lm_l'}/${f}.ktx2`; fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, await ktx2(fs.readFileSync(`${STAGE}/out/${f}.png`), f[0] === 'C' ? (big ? 1024 : 512) : big ? 2048 : 1024, 'light')); console.log(path.relative(OUT, o), (fs.statSync(o).size / 1e6).toFixed(2) + ' MB'); }
}
