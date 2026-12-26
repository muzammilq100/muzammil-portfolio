/*
 * THE CLOWN AND THE ELEPHANT WHEN SHE IS FIFTEEN
 * ----------------------------------------------
 * Both move with the clips in their own files, shown at any moment that is asked for (so a scroll can
 * wind them forwards and back). On top of that: a head that can be held on a point while the body goes on.
 */
import { Vector3, Quaternion, Matrix4, Group, AnimationMixer } from 'three';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), deg = Math.PI / 180, q1 = new Quaternion(), q2 = new Quaternion(), q3 = new Quaternion(), v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), UP = new Vector3(0, 1, 0), M = new Matrix4();
const bump = (t, at, w) => { const x = clamp(1 - Math.abs(t - at) / w, 0, 1); return x * x * (3 - 2 * x); };

function actor(file) {
	const g = new Group(), mx = new AnimationMixer(file.scene), acts = {}, by = {}, skins = []; g.add(file.scene); g.visible = false;
	file.scene.traverse((o) => { if (o.isBone) by[o.name] = o; if (o.isMesh) skins.push(o); });
	for (const c of file.animations) { const a = acts[c.name] = mx.clipAction(c); a.play(); a.setEffectiveWeight(0); }
	/** [[clip, moment, how much]…] */
	const TOUCHED = ['Neck', 'Head', 'UpperArm_R', 'Key', 'Eyelid_L', 'Eyelid_R'].filter((n) => by[n]), raw = {}; for (const n of TOUCHED) raw[n] = by[n].quaternion.clone();   // the mixer only writes what has changed, so what was turned by hand is put back first
	const show = (L) => { for (const n of TOUCHED) by[n].quaternion.copy(raw[n]); for (const n in acts) acts[n].setEffectiveWeight(0); let w = 0; for (const [, , k = 1] of L) w += k; for (const [n, t, k = 1] of L) { const a = acts[n], d = a.getClip().duration; a.enabled = true; a.setEffectiveWeight(k / w); a.time = clamp(t, 0, d - 1e-4); } mx.update(0); for (const n of TOUCHED) raw[n].copy(by[n].quaternion); };
	/** turn a bone by q, given in the room's directions */
	const spin = (b, q) => { b.updateWorldMatrix(true, false); b.getWorldQuaternion(q1).premultiply(q); b.parent.getWorldQuaternion(q2); b.quaternion.copy(q2.invert().multiply(q1)); };
	/** the face held on a point, k of the way; roll: a tilt to one side */
	const face = (at, k = 1, roll = 0, neck = .35) => {
		if (k <= 0) return; const h = by.Head; g.updateMatrixWorld(true); const e = eye(v3); v1.copy(at).sub(e).normalize(); M.lookAt(v1, v2.set(0, 0, 0), UP); q3.setFromRotationMatrix(M).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), roll)); const to = q3.clone();
		if (by.Neck) { h.getWorldQuaternion(q1); const d = to.clone().multiply(q1.invert()); spin(by.Neck, new Quaternion().slerp(d, neck * k)); g.updateMatrixWorld(true); }
		h.parent.getWorldQuaternion(q2); h.quaternion.slerp(q2.invert().multiply(to), k); g.updateMatrixWorld(true);
	};
	let mid = new Vector3(); const eye = (v = new Vector3()) => { g.updateMatrixWorld(true); return by.Head.localToWorld(v.copy(mid)); };
	return { g, acts, by, skins, show, spin, face, eye, mid: (v) => { mid = v; } };
}

export function makeElephant(file) {
	const A = actor(file), { g, by } = A, cym = { _L: by.Cymbal_L.position.clone(), _R: by.Cymbal_R.position.clone() }, KEY = 1.5; A.mid(new Vector3(0, .050, .045));
	// when the plates meet, and how far short of each other they stop (metres of the file)
	const HITS = { Crash: [[.396, .0026]], CrashFast: [[.208, .0011], [.667, .0026], [1.208, .0010], [1.708, .0011]], RunDown: [[.396, .0026], [1.104, .0009], [2.062, .0022]] };
	let turn = null;
	function show(L) {
		A.show(L); const [n, t] = L[0]; let c = 0; for (const [at, d] of HITS[n] || []) c += bump(t, at, .09) * (d / 2 + .00015);
		for (const [s, x] of [['_L', -1], ['_R', 1]]) { const b = by['Cymbal' + s]; b.position.copy(cym[s]); if (c) { g.updateMatrixWorld(true); b.parent.getWorldQuaternion(q2).invert(); g.getWorldQuaternion(q1); b.position.add(v1.set(x * c, 0, 0).applyQuaternion(q1).applyQuaternion(q2)); } }
		by.Key.scale.setScalar(KEY); if (turn !== null) by.Key.quaternion.setFromAxisAngle(v1.set(0, 0, 1), turn); for (const o of A.skins) if (o.morphTargetInfluences) o.morphTargetInfluences.fill(0);   // he never smiles
		g.updateMatrixWorld(true);
	}
	return { ...A, show, HITS, key: (a) => { turn = a; } };
}

export function makeClown(file) {
	const A = actor(file), { g, by } = A; A.mid(new Vector3(0, .054, .040)); const sad = []; for (const o of A.skins) if (o.morphTargetDictionary && 'Sad' in o.morphTargetDictionary) sad.push([o, o.morphTargetDictionary.Sad]);
	/** degrees the right arm is held further from the body, where the clip would put it into his leg or his hair */
	const clear = (n, t) => n === 'Dance' ? 6 * Math.max(bump(t, 0, .5), bump(t, 4, .5)) - 9 * bump(t, 3.06, .5) : n === 'StandUp' ? 6 * clamp((t - 2) / .8, 0, 1) : n === 'Freeze' || n === 'LookAtYou' ? 6 : 0;
	function show(L) { A.show(L); let d = 0, w = 0; for (const [n, t, k = 1] of L) { d += clear(n, t) * k; w += k; } d /= w; if (d) { g.updateMatrixWorld(true); by.Chest.getWorldQuaternion(q3); const ax = new Vector3(0, 0, -1).applyQuaternion(q3); A.spin(by.UpperArm_R, new Quaternion().setFromAxisAngle(ax, d * deg)); } g.updateMatrixWorld(true); }
	return { ...A, show, sad: (k) => { for (const [o, i] of sad) o.morphTargetInfluences[i] = k; } };
}

/** iron and old paint. Front wheels first; line(s) -> [x, y, heading] in the model's measures (x across, y into the room) */
export function makeTrain(file, lit) {
	const g = new Group(), part = (n) => file.scene.children.find((o) => o.name.startsWith(n)), eng = part('Engine'), car = part('Carriage'), cars = [eng, car, car.clone(true), car.clone(true)], wheels = []; for (const c of cars) { g.add(c); c.position.set(0, 0, 0); c.traverse((o) => { if (/^(Engine|Carriage)Wheel/.test(o.name) && !/^(Engine|Carriage)Wheel/.test(o.parent.name)) wheels.push(o); }); } g.visible = false; cars[3].visible = false;
	const find = (r, n) => { let q = null; r.traverse((o) => { if (o.name === n || (o.isMesh && o.parent.name === n)) q ||= o; }); return q; }, lamp = find(eng, 'Lamp'), pupil = find(eng, 'Pupil'), px = pupil.position.clone(); lamp.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); lit(o.material); o.material.emissive.setRGB(1, .72, .34); o.material.emissiveIntensity = 0; } });
	const GAP = [0, .135, .262, .389]; let run = null; const roll = (d) => { for (const w of wheels) w.rotation.z -= d / .0165; };
	return { g, cars, wheels, lamp, pupil, GAP, roll,
		/** standing in a row, the engine at the middle */ flat() { cars.forEach((c, i) => { c.scale.setScalar(1); c.position.set(-GAP[i], 0, 0); c.rotation.set(0, 0, 0); }); run = null; },
		along(line, s, size, y = 0) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); cars.forEach((c, i) => { const [x, yy, a] = line(s - GAP[i] * size); c.scale.setScalar(size); c.position.set(x, y, -yy); c.rotation.set(0, a, 0); }); if (run !== null) roll((s - run) / size); run = s; g.updateMatrixWorld(true); },
		light(k) { lamp.traverse((o) => { if (o.isMesh) o.material.emissiveIntensity = k * 3.4; }); }, coal(v, i) { cars.forEach((c, j) => { if (j === 0 || (i !== undefined && i !== j)) return; c.traverse((o) => { if (o.name.startsWith('Coal')) o.visible = v; }); }); },
		/** the eye turned to a point */ gaze(at, k = 1) { eng.updateMatrixWorld(true); const v = eng.worldToLocal(at.clone()).sub(new Vector3(.066, .0735, 0)).normalize(); pupil.position.set(px.x - (v.z * v.z + (v.y - 0) ** 2) * .001 * k, px.y + clamp(v.y, -1, 1) * .0042 * k, px.z + clamp(v.z, -1, 1) * .0042 * k); }, eye: () => eng.localToWorld(new Vector3(.069, .0735, 0)) };
}

/** a wood, a bear in jointed pieces with something looking out of him, a girl who lies still */
export function makeBook(file) {
	const g = new Group(); g.add(file.scene); g.visible = false; const p = {}; file.scene.traverse((o) => { for (const n of ['Book15Pages', 'Wood', 'BearHead', 'BearEyes', 'BearArmL', 'BearArmR', 'Bear', 'Girl']) if (o.name === n) p[n] ||= o; if (o.isMesh) { o.material.alphaTest = .5; o.material.transparent = false; o.material.depthWrite = true; o.material.side = 2; } }); const e0 = p.BearEyes.position.clone();
	/** up: 0 lying in the page, 1 standing; lean: over her, towards the reader; yaw, nod, tilt: his head; ex, ey: his eyes; arms: 0 hanging, 1 stretched out to the front; swing: to the sides */
	const pose = ({ up = 1, lean = 0, yaw = 0, nod = 0, tilt = 0, ex = 0, ey = 0, armL = 0, armR = 0, swing = 0, wood = 1 } = {}) => {
		p.Bear.rotation.x = -Math.PI / 2 * (1 - up) * .985 + lean; p.Bear.visible = up > .01; p.Wood.rotation.x = -Math.PI / 2 * (1 - wood) * .985; p.BearHead.rotation.set(nod, yaw, tilt, 'YXZ'); p.BearEyes.position.set(e0.x + clamp(ex, -1, 1) * .0017, e0.y + clamp(ey, -1, 1) * .0012, e0.z);
		for (const [n, k, s] of [['BearArmL', armL, 1], ['BearArmR', armR, -1]]) p[n].rotation.set(-k * 1.45, 0, s * (.10 + swing), 'XYZ'); g.updateMatrixWorld(true);
	};
	/** how far his head must turn to face a point */
	const towards = (at) => { p.Bear.updateWorldMatrix(true, false); const v = p.Bear.worldToLocal(at.clone()).sub(p.BearHead.position); return { yaw: Math.atan2(v.x, v.z), nod: -Math.atan2(v.y, Math.hypot(v.x, v.z)) }; };
	return { g, p, pose, towards, eye: () => { g.updateMatrixWorld(true); return p.BearHead.localToWorld(new Vector3(0, .036, .01)); }, paw: (s) => p[s > 0 ? 'BearArmL' : 'BearArmR'].localToWorld(new Vector3(0, -.09, .004)) };
}
