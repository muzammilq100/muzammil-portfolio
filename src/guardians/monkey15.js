/*
 * THE MONKEY WHEN SHE IS FIFTEEN
 * ------------------------------
 * the same toy, darker and with a mouth. He sits on the edge of the bed behind her with his
 * legs over her shoulders and his hands over her eyes, turns to the door and counts.
 * His own shapes: Grin (one corner higher than the other) and Long (arms and legs drawn out).
 */
import { Vector3, Quaternion, Matrix4, Group } from 'three';
const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), R = (a, t) => new Quaternion().setFromAxisAngle(a, t), deg = Math.PI / 180, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const E = { Forearm: .070, Hand: .085, Shin: .1825, Foot: .0625 };   // how much longer each part gets; the shape Long in monkey15/grin.py must agree
const frame = (u, v) => { const x = u.clone().normalize(), z = v.clone().addScaledVector(x, -v.dot(x)).normalize(), y = z.clone().cross(x); return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z)); }, two = (a, b, u, v) => frame(u, v).multiply(frame(a, b).invert());

export function makeMonkey(scene, Pl) {
	const g = new Group(); g.add(scene); const pu = Pl.puppet(scene), by = pu.by, skins = []; scene.traverse((o) => { if (o.isSkinnedMesh) skins.push(o); });
	const at = (n) => by[n].at, home = {}; for (const n in E) for (const s of ['_L', '_R']) home[n + s] = by[n + s].o.position.clone();
	const seg = (a, b, s) => at(b + s).clone().sub(at(a + s));
	const m = { yaw: 0, pitch: 0, roll: 0, jaw: -10, lid: 0, grin: 0, long: 0, curl: 0, hunch: 0, hands: null, legs: null };
	/** where a shoulder has come to, with his back bent */ const shoulder = (n) => { const q1 = R(X, m.hunch * .45), q2 = R(X, m.hunch), c = at('Chest').clone().sub(at('Spine')).applyQuaternion(q1).add(at('Spine')); return at(n).clone().sub(at('Chest')).applyQuaternion(q2).add(c); };
	/** a, b, c: the three joints; T: where the last one goes; pole: the way the bend points */
	function limb(w, a, b, c, s, T, pole) {
		const S = a === 'UpperArm' ? shoulder(a + s) : at(a + s), l1 = seg(a, b, s).length() + E[b] * m.long, l2 = seg(b, c, s).length() + E[c] * m.long, d = T.clone().sub(S), L = clamp(d.length(), .001, (l1 + l2) * .999); d.normalize(); const k = clamp((l1 * l1 - l2 * l2 + L * L) / (2 * L), -l1, l1), r = Math.sqrt(Math.max(0, l1 * l1 - k * k)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), el = S.clone().addScaledVector(d, k).addScaledVector(p, r), end = S.clone().addScaledVector(d, L);
		return [el, end, S];
	}
	const fix = (q) => { q.fixed = true; return q; };
	function pose() {
		const w = {}, face = R(Y, m.yaw).multiply(R(X, m.pitch)).multiply(R(Z, m.roll)); w.Spine = fix(R(X, m.hunch * .45)); w.Chest = fix(R(X, m.hunch)); w.Neck = fix(R(X, m.hunch).slerp(face, .45)); w.Head = fix(face.clone()); w.Jaw = R(X, m.jaw * deg); for (const s of ['_L', '_R']) { w['EyelidUpper' + s] = R(X, m.lid * deg); w['EyelidLower' + s] = R(X, -m.lid * .7 * deg); }
		for (const [n, x] of [['L', 1], ['R', -1]]) {
			const s = '_' + n; for (const b in E) { const up = { Forearm: 'UpperArm', Hand: 'Forearm', Shin: 'Thigh', Foot: 'Shin' }[b]; by[b + s].o.position.copy(home[b + s]).addScaledVector(seg(up, b, s).normalize(), E[b] * m.long); }
			if (m.hands) { const h = m.hands[n], [el, end, S] = limb(w, 'UpperArm', 'Forearm', 'Hand', s, h.at, h.pole), u = seg('UpperArm', 'Forearm', s), f = seg('Forearm', 'Hand', s), out = new Vector3(x, 0, 0); w['UpperArm' + s] = fix(new Quaternion().setFromUnitVectors(u.normalize(), el.clone().sub(S).normalize())); w['Forearm' + s] = fix(new Quaternion().setFromUnitVectors(f.normalize(), end.clone().sub(el).normalize())); w['Hand' + s] = fix(two(new Vector3(.031 * x, -.0096, .0393), new Vector3(0, -1, 0), h.dir, h.palm)); const side = new Vector3(.0393, 0, -.031 * x).normalize(); for (const f_ of ['Fingers1', 'Fingers2']) w[f_ + s] = (() => { const q = w['Hand' + s], ax = side.clone().applyQuaternion(q); const c = R(ax, m.curl * (f_ === 'Fingers1' ? .5 : 1)); return fix(c.multiply(q)); })(); }
			if (m.legs) { const h = m.legs[n], [el, end, S] = limb(w, 'Thigh', 'Shin', 'Foot', s, h.at, h.pole), up = (r, d) => two(r, Y, d, h.up); w['Thigh' + s] = fix(up(seg('Thigh', 'Shin', s), el.clone().sub(S))); w['Shin' + s] = fix(up(seg('Shin', 'Foot', s), end.clone().sub(el))); w['Foot' + s] = fix(two(Z, Y, h.foot, h.toes)); }
		}
		pu.set(w); for (const o of skins) { o.morphTargetInfluences[o.morphTargetDictionary.Grin] = m.grin; o.morphTargetInfluences[o.morphTargetDictionary.Long] = m.long; } g.updateMatrixWorld(true);
	}
	return { g, m, pose, by, face: () => { g.updateMatrixWorld(true); return by.Head.o.localToWorld(new Vector3(0, .028, .03)); } };
}
