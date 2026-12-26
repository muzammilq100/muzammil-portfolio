/*
 * WHAT THE FIVE TOYS CAN DO
 * -------------------------
 * the clown is all loose joints; the monkey can put his arms round somebody and cover
 * their eyes; the book opens, turns and stands its figures up; the train follows a line,
 * its trucks behind it; the elephant's key turns and he drums.
 */
import { Vector3, Quaternion, Matrix4, BufferAttribute, MathUtils } from 'three';
const { clamp, lerp } = MathUtils, X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), V = (x, y, z) => new Vector3(x, z, -y), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** joints turned in the toy's own directions, whatever way its bones happen to lie */
function puppet(root) {
	const list = [], by = {}; root.updateMatrixWorld(true); const inv = new Quaternion(); root.getWorldQuaternion(inv).invert(); const im = root.matrixWorld.clone().invert(); root.traverse((o) => { if (o.isBone) { const b = { o, rest: inv.clone().multiply(o.getWorldQuaternion(new Quaternion())), at: o.getWorldPosition(new Vector3()).applyMatrix4(im), up: null, d: new Quaternion() }; list.push(b); by[o.name] = b; } }); for (const b of list) b.up = by[b.o.parent.name] || null;
	const q = new Quaternion(); return { by, list, /** want: name -> turn in the toy's directions; a joint without one follows the joint above */ set(want) { for (const b of list) { if (want[b.o.name]) { b.d.copy(want[b.o.name]); if (b.up && !want[b.o.name].fixed) b.d.premultiply(b.up.d); } else if (b.up) b.d.copy(b.up.d); else b.d.identity(); if (b.up) b.o.quaternion.copy(q.copy(b.up.d).multiply(b.up.rest).invert().multiply(b.d).multiply(b.rest)); } } };
}
const R = (ax, a) => new Quaternion().setFromAxisAngle(ax, a), two = (a, b, u, v) => { const f = (p, n) => { const x = p.clone().normalize(), z = n.clone().addScaledVector(x, -n.dot(x)).normalize(), y = z.clone().cross(x); return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z)); }; return f(u, v).multiply(f(a, b).invert()); };

export function playThings(things, toys) {
	// ------------------------------------------------------------ the clown: every limb swings
	const cl = puppet(toys.clown.children[0]), limbs = { head: [38, 5, 26, .55], hat: [60, 4, 60, 1.1], armL: [75, 5, 95, 1.9], armR: [75, 5, 95, 1.9], legL: [55, 4.5, 80, 1.5], legR: [55, 4.5, 80, 1.5], footL: [120, 7, 50, 1], footR: [120, 7, 50, 1] }, sw = {}; for (const n in limbs) sw[n] = { x: 0, z: 0, vx: 0, vz: 0 }; const last = { p: null, v: new Vector3() }, tmp = new Vector3(), iq = new Quaternion();
	function clown(dt, droop = 1, byCap = false) {
		const g = toys.clown; if (!last.p) last.p = g.position.clone(); if (dt > 0) { tmp.copy(g.position).sub(last.p).divideScalar(dt); const a = tmp.clone().sub(last.v).divideScalar(dt); last.v.copy(tmp); last.p.copy(g.position); if (a.length() > 60) a.setLength(60); a.y *= .35; a.applyQuaternion(iq.copy(g.quaternion).invert());
			const n = Math.max(1, Math.ceil(dt / .012)), h = dt / n; for (const k in limbs) { const s = sw[k], [K, C, , gain] = limbs[k], up = k === 'head' ? -1 : 1, side = k.endsWith('L') ? 1 : k.endsWith('R') ? -1 : 0; for (let i = 0; i < n; i++) { s.vx += (-K * s.x - C * s.vx + up * a.z * gain * 1.5) * h; s.vz += (-K * s.z - C * s.vz - up * a.x * gain * 1.5 + side * Math.abs(a.y) * gain * 2.4) * h; s.x += s.vx * h; s.z += s.vz * h; } const m = limbs[k][2] * Math.PI / 180; if (Math.abs(s.x) > m) { s.x = Math.sign(s.x) * m; s.vx *= -.3; } if (Math.abs(s.z) > m) { s.z = Math.sign(s.z) * m; s.vz *= -.3; } if (side && k[0] === 'a') s.z = side > 0 ? Math.max(s.z, -.05) : Math.min(s.z, .05); } }
		const w = {}; for (const k in limbs) w[k] = R(X, sw[k].x).multiply(R(Z, sw[k].z)); if (byCap) { w.hat = R(X, 0); w.head = R(X, sw.head.x * .25).multiply(R(Z, sw.head.z * .25)); }   // the cap is pulled straight
		cl.set(w);
	}
	/** sitting down, legs out in front, leaning back a little */
	const sitClown = () => { still(); cl.set({ legL: R(X, -1.42).multiply(R(Z, .16)), legR: R(X, -1.42).multiply(R(Z, -.16)), head: R(X, .10), armL: R(Z, .10), armR: R(Z, -.10) }); };
	const still = () => { last.p = null; last.v.set(0, 0, 0); for (const k in sw) Object.assign(sw[k], { x: 0, z: 0, vx: 0, vz: 0 }); };

	// ------------------------------------------------------------ the monkey: arms that reach round
	const mo = puppet(toys.monkey.children[0]), rel = (n) => mo.by[n].at;
	/** k 0: his hands beside him; k 1: at the given places (in his own measures) with the palms towards 'face'. legs: 0 out in front, 1 hanging */
	function monkey(o) {
		const w = {}, { hands, legs = 0, nod = 0, grow = 1, bend } = o || {};
		w.head = R(X, nod); for (const [s, g] of [['L', 1], ['R', -1]]) {
			w['leg' + s] = R(X, 1.45 * legs).multiply(R(Z, 0)); w['foot' + s] = R(X, .5 * legs);
			const arm = mo.by['arm' + s]; const palm_ = mo.by['hand' + s].o; arm.o.scale.setScalar(1); palm_.scale.setScalar(1); if (!hands) continue; const S = rel('arm' + s), E = rel('fore' + s), W = rel('hand' + s), l1 = E.distanceTo(S), l2 = W.distanceTo(E), h = hands[s], T = h.at; const d = T.clone().sub(S), L = d.length(), k = clamp(Math.max(grow, L / ((l1 + l2) * .985)), .6, 2.2); arm.o.scale.setScalar(k); palm_.scale.setScalar(1.2 / k); const a1 = l1 * k, a2 = l2 * k; d.normalize(); const c = clamp((a1 * a1 - a2 * a2 + L * L) / (2 * L), -a1, a1), r = Math.sqrt(Math.max(0, a1 * a1 - c * c)), p = h.pole.clone().addScaledVector(d, -h.pole.dot(d)).normalize(), el = S.clone().addScaledVector(d, c).addScaledVector(p, r);
			const q1 = new Quaternion().setFromUnitVectors(E.clone().sub(S).normalize(), el.clone().sub(S).normalize()), q2 = new Quaternion().setFromUnitVectors(W.clone().sub(E).normalize(), T.clone().sub(el).normalize()), q3 = two(new Vector3(.043 * g, -.006, .052), new Vector3(0, -1, 0), h.dir, h.palm); for (const [n, q] of [['arm' + s, q1], ['fore' + s, q2], ['hand' + s, q3]]) { q.fixed = true; w[n] = q; }
		}
		mo.set(w);
	}

	// ------------------------------------------------------------ the book. k: open; page: 0..2, a fraction is a leaf in the air
	const bk = things.book, part = (n) => bk.getObjectByName(n), left = part('Left'), leaves = ['LeafA', 'LeafB'].map(part), pops = ['Pop1Forest', 'Pop1Walk', 'Pop2Tree', 'Pop2Bear', 'Pop3Bear', 'Pop3Lying'].map(part), spine = part('Spine'); const base = leaves.map((l) => { const g = l.geometry; g.userData.p = g.attributes.position.array.slice(); g.setAttribute('normal', new BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); return g; }); for (const p of pops) p.traverse((o) => { if (!o.isMesh) return; const m = o.material, c = m.clone(), f = m.onBeforeCompile, k = m.customProgramCacheKey(); c.onBeforeCompile = (h) => { f(h); h.fragmentShader = h.fragmentShader.replace('vec3 wn = inverseTransformDirection(geometryNormal, viewMatrix)', 'vec3 wn = normalize(vec3(0., 1., 0.) + .45 * inverseTransformDirection(geometryNormal, viewMatrix))'); }; c.customProgramCacheKey = () => k + 'paper'; c.color.multiplyScalar(1.4); o.material = c; });   // thin paper: lit from both sides
	const homeP = new Map(pops.map((p) => [p, p.position.clone()])), cz = (u) => u > 0 ? .016 + .012 * Math.max(0, Math.sin(Math.min(1, u * 1.35) * Math.PI)) ** .8 * (1 - u * .5) - .004 * u : .010;
	const leafEdge = [new Vector3(), new Vector3()];
	function leaf(i, a, open) {   // a: 0 on the right .. 1 on the left
		const g = base[i], P = g.userData.p, A = g.attributes.position.array, W = .17 * .985, n = 24, X_ = [0], Z_ = [.0165], th = a * Math.PI, lag = Math.sin(th) * 1.25; let x = 0, z = .0165; const right = (u) => cz(u) + .0012 * (i ? 1 : 2), leftZ = (u) => cz(u) + .0012 * (i ? 2 : 1);
		for (let k = 1; k <= n; k++) { const u = k / n, t = th + lag * (.55 - u) * .9 * (a > .5 ? 1 : 1); x += Math.cos(t) * W / n; z += Math.sin(t) * W / n; const u_ = Math.abs(x) / .17, floor = x >= 0 ? right(u_) : leftZ(u_), flat = Math.max(1 - a * 14, a * 14 - 13, 0); z = Math.max(z, floor); X_.push(x); Z_.push(flat > 0 ? lerp(z, floor, flat) : z); }
		for (let v = 0; v < P.length; v += 3) { const u = clamp(P[v] / W, 0, 1) * n, k = Math.min(n - 1, Math.floor(u)), f = u - k, nx = Z_[k + 1] - Z_[k], nz = X_[k + 1] - X_[k], l = Math.hypot(nx, nz) || 1, e = P[v + 1]; A[v] = lerp(X_[k], X_[k + 1], f) - nx / l * e; A[v + 1] = lerp(Z_[k], Z_[k + 1], f) + nz / l * e; A[v + 2] = P[v + 2]; }
		g.attributes.position.needsUpdate = true; g.computeVertexNormals(); leafEdge[i].set(X_[n], Z_[n], 0);
	}
	function book(k, page = 0, away = 0) {
		left.rotation.z = -Math.PI * (1 - k); const close = 1 - k; leaf(0, clamp(page, 0, 1), k); leaf(1, clamp(page - 1, 0, 1), k); spine.visible = true; const s = lerp(.0345, .0082, ss(.0, .8, k)); spine.scale.set(s, 1, 1); spine.rotation.z = lerp(Math.PI / 2, 0, ss(0, .8, k)); spine.position.set(lerp(-.0035, 0, ss(0, .8, k)), lerp(.0165, .0002, ss(0, .8, k)), 0);
		const stand = [ss(.62, 1, k) * (1 - ss(0, .30, page)), ss(.60, .98, page) * (1 - ss(1, 1.30, page)), ss(1.60, 1.98, page)]; pops.forEach((p, i) => { const n = +p.name[3] - 1; let u = stand[n]; const h = homeP.get(p); p.position.copy(h); if (p.name === 'Pop3Bear') { p.position.x += away * .05; u *= 1 - ss(.35, 1, away); } if (p.name === 'Pop2Bear') u = ss(.66 + i * .02, 1, page) * (1 - ss(1, 1.25, page)); p.rotation.x = -1.52 * (1 - u) + Math.sin(u * Math.PI) * .10; p.visible = u > .02; });
	}

	// ------------------------------------------------------------ the train
	const wheels = toys.train.userData.wheels; let run = 0;
	/** line(d) -> [x, y, heading] in the model's measures at d along the way; s: how far the engine has come */
	const GAP = [0, .135, .262]; function train(line, s, size) { const g = toys.train; g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); things.train.forEach((c, i) => { const [x, y, a] = line(s - GAP[i] * size); c.scale.setScalar(size); c.position.copy(V(x, y, .0002)); c.rotation.set(0, a, 0); }); const d = s - run; run = s; for (const w of wheels) w.rotation.z -= d / (.0165 * size); }
	/** held in the hand by the engine: the trucks hang from their couplings */
	function trainHeld(a = 0, b = 0) { let x = 0, y = 0, t = 0; things.train.forEach((c, i) => { c.scale.setScalar(1); if (i) { t += i === 1 ? a : b; const jx = i === 1 ? -.074 : -.060, jy = .022; x += 0; } }); const [e, c1, c2] = things.train; e.position.set(0, 0, 0); e.rotation.set(0, 0, 0); const place = (c, jx, jy, ang) => { const o = new Vector3(-.066, -.022, 0).applyAxisAngle(Z, ang); c.position.set(jx + o.x, jy + o.y, 0); c.rotation.set(0, 0, ang); return [c.position.x + (-.0605 * Math.cos(ang)) - .022 * Math.sin(ang), c.position.y - .0605 * Math.sin(ang) + .022 * Math.cos(ang)]; }; const j = place(c1, -.069, .022, a); place(c2, j[0], j[1], a + b); }

	// ------------------------------------------------------------ the elephant
	const el = toys.elephant, clips = el.userData.clips, key = el.getObjectByName('key'), keyRest = key ? key.quaternion.clone() : null; const KEY = 2.2; if (key) key.scale.setScalar(KEY);   // a key that a grown-up finger and thumb can get hold of
	const wind = (a) => { if (key) key.scale.setScalar(KEY); if (key) key.quaternion.copy(keyRest).multiply(R(Y, a)); };
	return { clown, still, sitClown, monkey, book, leafEdge, train, trainHeld, wind, key, clips, puppet, V, mo, cl };
}
