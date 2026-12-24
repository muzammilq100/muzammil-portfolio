/*
 * THE VISITOR'S HAND
 * ------------------
 * A real hand beside a doll's house: about fourteen centimetres of ours are one unit of
 * the house. grips.json holds the finger angles, solved beforehand, in which the pads of
 * the thumb and one or two fingers meet the two sides of a thing of a given width.
 * Here the hand is put where those pads touch the thing: first the grip, then the
 * place of the hand, then the wrist, then the arm. The fingers never have to guess.
 */
import { Vector3, Quaternion, Matrix4, Group, Euler, MathUtils } from 'three';
import { lit } from './light.js';
import G from './grips.json';
const { lerp, clamp } = MathUtils, D = Math.PI / 180, S = .070, clean = (n) => n.replace(/[.\s]/g, '');
const TUCK = { 'f_ring.01': [52, 0, 2], 'f_ring.02': [62, 0, 0], 'f_ring.03': [30, 0, 0], 'f_pinky.01': [56, 0, 2], 'f_pinky.02': [64, 0, 0], 'f_pinky.03': [30, 0, 0], 'f_middle.01': [38, 0, 0], 'f_middle.02': [52, 0, 0], 'f_middle.03': [26, 0, 0] };
const FAN = { 'f_ring.01': [26, 0, 0], 'f_ring.02': [34, 0, 0], 'f_ring.03': [16, 0, 0], 'f_pinky.01': [22, 0, 0], 'f_pinky.02': [28, 0, 0], 'f_pinky.03': [14, 0, 0], 'f_middle.01': [20, 0, 0], 'f_middle.02': [34, 0, 0], 'f_middle.03': [16, 0, 0] };
const OPEN = { 'f_ring.01': [-6, 0, 0], 'f_ring.02': [15, 0, 0], 'f_ring.03': [8, 0, 0], 'f_pinky.01': [-10, 0, 0], 'f_pinky.02': [16, 0, 0], 'f_pinky.03': [8, 0, 0], 'f_middle.01': [-2, 0, 0], 'f_middle.02': [16, 0, 0], 'f_middle.03': [8, 0, 0] };   // fan 2: held well out of the way
const POKE = { 'f_index.01': [16, 0, 0], 'f_index.02': [20, 0, 0], 'f_index.03': [10, 0, 0], 'thumb.01': [16, 26, 10], 'thumb.02': [12, 0, 0], 'thumb.03': [18, 0, 0] };
const JOINTS = ['f_index.01', 'f_index.02', 'f_index.03', 'f_middle.01', 'f_middle.02', 'f_middle.03', 'f_ring.01', 'f_ring.02', 'f_ring.03', 'f_pinky.01', 'f_pinky.02', 'f_pinky.03', 'thumb.01', 'thumb.02', 'thumb.03'], O = [0, 0, 0];

export function makeHand(gltf, TAPS) {
	const bones = {}, group = new Group(), meshes = []; gltf.scene.traverse((o) => { if (o.isBone) bones[o.name] = o; if (o.isSkinnedMesh) meshes.push(o); }); const B = (n) => bones[clean(n)];
	const fore = B('forearm'), wrist = B('hand'), rest = {}, wristAt = wrist.position.clone(); for (const n of JOINTS) rest[n] = B(n).quaternion.clone();
	gltf.scene.updateMatrixWorld(true); const wq = wrist.getWorldQuaternion(new Quaternion()), wi = wq.clone().invert(), eq0 = wrist.quaternion.clone(); fore.position.set(0, 0, 0); fore.quaternion.identity(); fore.updateMatrix();
	group.add(gltf.scene); group.visible = false; for (const m of meshes) { m.layers.enable(1); m.frustumCulled = false; const t = m.material; t.metalness = 0; t.metalnessMap = null; if (t.map) t.map.anisotropy = 8; if (/skin/.test(t.name)) { t.roughness = Math.min(1, (t.roughness ?? 1) * 1.05); } lit(t, TAPS, 1); }
	const elbow0 = wristAt.clone().negate().applyQuaternion(eq0.clone().invert()).normalize();   // from the wrist to the elbow, as the wrist sees it
	// the way from the wrist down to the last joint of a finger
	const chain = {}; for (const f in G.pads) { const l = []; let o = B(G.pads[f].b); while (o !== wrist) { l.unshift(o); o = o.parent; } chain[f] = l; }
	const e = new Euler(), q = new Quaternion(), m = new Matrix4(), m2 = new Matrix4(), one = new Vector3(1, 1, 1);
	const table = (L, w, n) => { let i = 0; while (i < L.length - 2 && w > L[i + 1][0]) i++; const [a, A] = L[i], [b, C] = L[i + 1], k = clamp((w - a) / (b - a), 0, 1.35), x = A[n], y = C[n]; return x ? [lerp(x[0], y[0], k), lerp(x[1], y[1], k), lerp(x[2], y[2], k)] : null; };
	const mixA = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
	/** the fingers. w: the gap in centimetres; tri: two fingers against the thumb; fan: the idle fingers spread rather than fold; poke: only the forefinger */
	function fingers(w, tri, fan, poke, t = 0, live = 1) {
		for (const n of JOINTS) {
			const idle = fan > 1 ? mixA(FAN[n] || O, OPEN[n] || O, fan - 1) : mixA(TUCK[n] || O, FAN[n] || O, fan); let a = table(G.pulp.two, w, n) || idle; if (tri > 0) a = mixA(a, table(G.pulp.tri, w, n) || idle, tri); if (poke > 0) a = mixA(a, POKE[n] || TUCK[n], poke);
			const loose = /ring|pinky/.test(n) || (/middle/.test(n) && tri < .5) ? live : 0, k = n.charCodeAt(2) + n.charCodeAt(n.length - 1); e.set((a[0] + loose * 1.6 * Math.sin(t * 1.1 + k)) * D, a[1] * D, a[2] * D); B(n).quaternion.copy(rest[n]).multiply(q.setFromEuler(e));
		}
	}
	function pad(f, out, ahead = 0) { m.identity(); for (const o of chain[f]) m.multiply(m2.compose(o.position, o.quaternion, one)); const p = G.pads[f].p; return out.set(p[0], p[1] + ahead, p[2]).applyMatrix4(m); }
	const palm0 = new Vector3(0, 0, 1).applyQuaternion(wi), tips0 = new Vector3(0, 1, 0).applyQuaternion(wi); const ti = new Vector3(), tm = new Vector3(), tt = new Vector3(), mid = new Vector3(), ax = new Vector3(), q1 = new Quaternion(), q2 = new Quaternion(), q3 = new Quaternion(), v = new Vector3(), v2 = new Vector3();
	const state = { at: new Vector3(), axis: new Vector3(0, 0, -1), aim: new Vector3(0, -1, 0), elbow: new Vector3(0, .4, 1), w: 1, tri: 0, fan: 0, tip: 0 };
	/** at: the middle of the grip; axis: from the thumb's pad to the finger's; aim: the way the finger ends point;
	 *  elbow: from the wrist to the elbow; w: the gap (cm); tip (cm): hold it that much nearer to the finger ends */
	function set(s, t = 0) {
		Object.assign(state, { tri: 0, fan: 0, tip: 0 }, s); fingers(state.w, state.tri, state.fan, 0, t);
		pad('index', ti); pad('thumb', tt); if (state.tri > 0) { pad('middle', tm); ti.lerp(tm, .5 * state.tri); } mid.addVectors(ti, tt).multiplyScalar(.5); ax.subVectors(ti, tt).normalize(); if (state.tip) mid.addScaledVector(palm0, state.tip);
		// first the axis, exactly; then turned about it until the finger ends point the right way
		const A_ = v2.copy(state.axis).normalize(); q1.setFromUnitVectors(ax, A_); v.copy(palm0).applyQuaternion(q1); const c = v.dot(state.aim) - v.dot(A_) * state.aim.dot(A_), n = v.clone().cross(A_).negate().dot(state.aim); q2.setFromAxisAngle(A_, Math.atan2(n, c)).multiply(q1);
		v.copy(mid).multiplyScalar(S).applyQuaternion(q2); v.subVectors(state.at, v);          // the wrist
		const e0 = v2.copy(elbow0).applyQuaternion(q2); q3.setFromUnitVectors(e0, ax.copy(state.elbow).normalize()); let A = 2 * Math.acos(clamp(Math.abs(q3.w), 0, 1)); if (A > 1.12) q3.slerp(new Quaternion(), 1 - 1.12 / A); state.bend = A / D;
		const F = q3.multiply(q2).multiply(q.copy(eq0).invert()); group.quaternion.copy(F); group.scale.setScalar(S); group.position.copy(wristAt).multiplyScalar(-S).applyQuaternion(F).add(v); wrist.quaternion.copy(q.copy(F).invert().multiply(q2)); group.visible = true; group.updateMatrixWorld(true); return state;
	}
	return { group, set, state, S, meshes, wrist, bones, hide() { group.visible = false; } };
}
