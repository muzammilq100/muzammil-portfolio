// Blender does not read text-form FBX files: this turns one into a .glb (shapes and picture coordinates only)
//   node ascii-fbx.mjs <in.fbx> <out.glb>
import fs from 'fs'; import { Document, NodeIO } from '@gltf-transform/core';
globalThis.window = globalThis; globalThis.self = globalThis; globalThis.document = { createElementNS: () => ({ addEventListener() {}, removeEventListener() {}, style: {} }) };
const { FBXLoader } = await import('three/addons/loaders/FBXLoader.js');
const b = fs.readFileSync(process.argv[2]), root = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '');
root.updateMatrixWorld(true); const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), mats = {};
root.traverse((o) => {
	if (!o.isMesh) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld), ms = [].concat(o.material), gr = g.groups.length ? g.groups : [{ start: 0, count: g.attributes.position.count, materialIndex: 0 }], mesh = doc.createMesh(o.name);
	for (const [i, m] of ms.entries()) {
		const rs = gr.filter((x) => (x.materialIndex || 0) === i); if (!rs.length) continue; const pick = (a, k) => { const out = new Float32Array(rs.reduce((s, r) => s + r.count, 0) * k); let n = 0; for (const r of rs) { out.set(a.array.subarray(r.start * k, (r.start + r.count) * k), n); n += r.count * k; } return doc.createAccessor().setBuffer(buf).setType('VEC' + k).setArray(out); };
		const p = doc.createPrimitive().setAttribute('POSITION', pick(g.attributes.position, 3)); if (g.attributes.normal) p.setAttribute('NORMAL', pick(g.attributes.normal, 3));
		if (g.attributes.uv) { const u = pick(g.attributes.uv, 2), a = u.getArray(); for (let j = 1; j < a.length; j += 2) a[j] = 1 - a[j]; p.setAttribute('TEXCOORD_0', u); }
		p.setMaterial(mats[m.name] || (mats[m.name] = doc.createMaterial(m.name))); mesh.addPrimitive(p); console.log(o.name, m.name, p.getAttribute('POSITION').getCount() / 3, 'triangles', m.map?.name || '');
	}
	scene.addChild(doc.createNode(o.name).setMesh(mesh));
});
await new NodeIO().write(process.argv[3], doc);
