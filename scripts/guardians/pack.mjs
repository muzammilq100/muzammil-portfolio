// Step 4: what the visitor downloads: KTX2 pictures and packed meshes, two sizes (…/ laptops, …_l/ phones)
//   node pack.mjs <out dir> [only,these]
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, KHRTextureBasisu, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { quantize, reorder, weld, simplifyPrimitive, prune, resample, dedup } from '@gltf-transform/functions'; import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process';
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const OUT = process.argv[2], ONLY = process.argv[3]?.split(','), want = (n) => !ONLY || ONLY.includes(n), W = import.meta.dirname, RAW = W + '/raw', TEX = '/home/claude/w/room/tex', TOYS = '/home/claude/w/toys/web', KTX = W + '/ktx/usr/bin/ktx';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder }), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'k-')); let nt = 0;
async function ktx2(im, size, kind, fine) {
	im = Buffer.isBuffer(im) || typeof im === 'string' || im instanceof Uint8Array ? sharp(im) : im; const md = await im.metadata(), s = Math.min(1, size / Math.max(md.width, md.height)), w = Math.max(4, Math.round(md.width * s / 4) * 4), h = Math.max(4, Math.round(md.height * s / 4) * 4), a = path.join(tmp, nt++ + '.png'), b = a.replace('.png', '.ktx2');
	const alpha = md.hasAlpha && kind === 'alpha'; im = im.resize(w, h, { fit: 'fill', kernel: 'lanczos3' }); im = alpha ? im : im.removeAlpha(); await im.toColourspace('srgb').png({ compressionLevel: 1, palette: false }).toFile(a);
	const lin = kind === 'data' || kind === 'light', enc = kind === 'color' && !fine ? ['--encode', 'basis-lz', '--clevel', '3', '--qlevel', '225'] : ['--encode', 'uastc', '--uastc-quality', '2', '--uastc-rdo', '--uastc-rdo-l', kind === 'light' ? '0.5' : kind === 'data' ? '1.6' : '1.0', '--zstd', '18'];
	execFileSync(KTX, ['create', '--format', (alpha ? 'R8G8B8A8_' : 'R8G8B8_') + (lin ? 'UNORM' : 'SRGB'), '--assign-oetf', lin ? 'linear' : 'srgb', ...(kind === 'light' ? ['--levels', '1'] : ['--generate-mipmap']), ...enc, a, b], { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, LD_LIBRARY_PATH: W + '/ktx/usr/lib' } }); return new Uint8Array(fs.readFileSync(b));
}
const put = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, d); console.log(path.relative(OUT, f), (d.length / 1e6).toFixed(2)); };
async function pack(doc, out, q = {}) {
	for (const e of doc.getRoot().listExtensionsUsed()) if (/EXT_texture_webp|KHR_materials_(specular|ior|transmission|emissive)/.test(e.extensionName)) e.dispose();
	await doc.transform(prune({ keepAttributes: true, keepLeaves: true }), quantize({ quantizePosition: 14, quantizeTexcoord: 12, quantizeNormal: 8, quantizeWeight: 8, ...q }), reorder({ encoder: MeshoptEncoder })); doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
	const b = await io.writeBinary(doc); let t = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += (p.getIndices() || p.getAttribute('POSITION')).getCount() / 3; put(out, b); console.log('   ', Math.round(t), 'triangles');
}
const cut = (doc, k, err, min = 300, test = () => true) => { for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) if (test(m) && p.getIndices().getCount() / 3 > min) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: k, error: err }); };
async function pics(doc, f) { doc.createExtension(KHRTextureBasisu).setRequired(true); for (const t of doc.getRoot().listTextures()) { const slot = doc.getGraph().listParentEdges(t).map((e) => e.getName()).join(), data = /normal|metallic|occlusion/i.test(slot), [size, kind, fine] = f(data, slot); t.setImage(await ktx2(t.getImage(), size, kind, fine)).setMimeType('image/ktx2').setURI(''); } }
for (const big of [1, 0]) {
	const L = big ? '' : '_l';
	if (want('light')) { for (const [n, s] of [['A_day', 2048], ['B_day', 2048], ['C_day', 2048], ['A_warm', 1024], ['B_warm', 1024]]) put(`${OUT}/lm${L}/${n}.ktx2`, await ktx2(`${RAW}/${n}.png`, big ? s : s / 2, 'light')); }
	if (want('probes') && big) { put(OUT + '/lm/probes.bin', fs.readFileSync(RAW + '/probes.bin')); if (fs.existsSync(RAW + '/env.png')) put(OUT + '/lm/env.png', await sharp(RAW + '/env.png').png({ compressionLevel: 9 }).toBuffer()); }
	if (want('room')) { const d = await io.read(RAW + '/room.glb'); if (!big) { cut(d, .45, .004, 400, (m) => !/clock|metal/.test(m.getName())); } await pack(d, `${OUT}/models${L}/room.glb`, { quantizeTexcoord: 14, quantizePosition: 16 }); }
	if (want('noor')) { const d = await io.read(`${RAW}/${big ? 'noor' : 'noor_l'}.glb`); await pics(d, (data) => data ? [big ? 2048 : 1024, 'data'] : [big ? 4096 : 2048, 'color', big ? 0 : 1]); await pack(d, `${OUT}/models${L}/noor.glb`, { quantizePosition: 16, quantizeTexcoord: 14 }); }
	if (want('props')) { const d = await io.read(RAW + '/props.glb'); if (!big) { await d.transform(weld()); cut(d, .55, .004, 1200); } await pack(d, `${OUT}/models${L}/props.glb`, { pattern: /^NORMAL$/ }); }
	for (const n of ['clown', 'monkey', 'train', 'book', 'elephant']) if (want(n)) { const d = await io.read(`${TOYS}/${n}.glb`); await d.transform(dedup(), resample()); if (!big && n !== 'book') { await d.transform(weld()); cut(d, .4, .01, 300); } await pics(d, (data, slot) => [n === 'book' ? (big ? 2048 : 1024) : big ? 1024 : 512, data ? 'data' : n === 'book' ? 'alpha' : 'color', 1]); await pack(d, `${OUT}/models${L}/${n}.glb`, n === 'book' ? { pattern: /^NORMAL$/ } : {}); }
	if (want('tex')) {
		const S = { mahogany: 1024, floor: 2048, oak: 1024, walnut: 1024, creampaint: 1024, redpaint: 1024, shingle: 1024, rug: 2048, quilt: 1024, cream: 512, ochre: 512, red: 512, wallpaper: 1024, lace: 1024, flame: 512, backdrop: 1024, draw1: 512, draw2: 512, draw3: 512, draw4: 512, colouring: 1024, pic1: 512, pic2: 512, pic3: 512, clock: 1024, matchbox: 1024, pineapple: 256, globe: 512 };
		for (const [n, s] of Object.entries(S)) { if (process.env.TEXONLY && !process.env.TEXONLY.split(',').includes(n)) continue; const a = /lace|flame/.test(n), f = `${TEX}/${n}.${a ? 'png' : 'jpg'}`; put(`${OUT}/tex${L}/${n}.ktx2`, await ktx2(f, big ? s : Math.max(256, s / 2), a ? 'alpha' : 'color', /rug|colouring|backdrop/.test(n))); }
		// slope of the surface in red and green, roughness in blue
		for (const [n, nn, r, s] of [['mahogany', 'mahogany_n', 'mahogany_r', 1024], ['floor', 'floor_n', 'floor_r', 2048], ['oak', 'oak_n', 'oak_r', 512], ['walnut', 'walnut_n', 'walnut_r', 1024], ['painted', 'painted_n', 'painted_r', 1024], ['shingle', 'shingle_n', 'shingle_r', 1024], ['wallpaper', 'wallpaper_n', 0, 1024], ['rug', 'rug_n', 0, 2048], ['quilt', 'quilt_n', 0, 1024], ['cloth', 'red_n', 0, 512]]) { if (process.env.TEXONLY) break;
			const N = await sharp(`${TEX}/${nn}.png`).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true }), w = N.info.width, h = N.info.height; const R = r ? await sharp(`${TEX}/${r}.png`).resize(w, h, { fit: 'fill' }).greyscale().raw().toBuffer({ resolveWithObject: true }) : null; const o = Buffer.alloc(w * h * 3), rc = R?.info.channels; for (let i = 0; i < w * h; i++) { o[i * 3] = N.data[i * N.info.channels]; o[i * 3 + 1] = N.data[i * N.info.channels + 1]; o[i * 3 + 2] = R ? R.data[i * rc] : 255; }
			put(`${OUT}/tex${L}/${n}_nr.ktx2`, await ktx2(await sharp(o, { raw: { width: w, height: h, channels: 3 } }).png({ compressionLevel: 1 }).toBuffer(), big ? s : Math.max(256, s / 2), 'data'));
		}
	}
}
