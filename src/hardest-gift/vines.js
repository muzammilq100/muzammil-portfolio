// What has grown over the outside of her window in all this time: living ivy that climbs the wall and
// frames the window, and among it an old bare climber with dry strands hanging. Everything is grown here
// from a few seeds (always the same way), so nothing has to be downloaded.
import { Group, Mesh, InstancedMesh, BufferGeometry, Float32BufferAttribute, ShapeGeometry, Shape, MeshStandardMaterial, MeshBasicMaterial, DoubleSide, Vector3, Matrix4, Quaternion, Color, CatmullRomCurve3, TubeGeometry } from 'three';

/** x: where the wall is (its outside looks towards -x); win: { y0, y1, w, z } the window's hole; few: for phones */
export function growVines({ x, win, few }) {
	let s = 20261223; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, rr = (a, b) => a + (b - a) * rnd(), pick = (a) => a[Math.min(a.length - 1, Math.floor(rnd() * a.length))];
	const G = new Group(), time = { value: 0 }, L = win.z - win.w / 2, R = win.z + win.w / 2, B = win.y0, T = win.y1;
	/** how far a point of the wall is outside the window's edge (negative: in the opening) */
	const outside = (z, y) => { const dz = Math.max(L - z, z - R), dy = Math.max(B - y, y - T); return dz > 0 && dy > 0 ? Math.hypot(dz, dy) : Math.max(dz, dy); };
	const stems = [], leaves = [];
	/** one shoot: climbs by small steps, wanders, and turns aside before the window */
	function shoot(z, y, dir, len, r, kind, depth) {
		const pts = []; let a = dir, off = rr(.012, .03), wob = rr(0, 6), n = Math.round(len / .07);
		for (let i = 0; i < n; i++) {
			const u = i / n, d = outside(z, y); pts.push(new Vector3(x - off - r * .6 - .012 * Math.sin(i * .7 + wob), y, z));
			a += rr(-.24, .24) + .10 * Math.sin(i * .23 + wob) + (kind.up - a) * kind.pull;
			if (d < kind.keep && !kind.over) { const e = .05, gz = outside(z + e, y) - outside(z - e, y), gy = outside(z, y + e) - outside(z, y - e), want = Math.atan2(gz, gy), k = Math.atan2(Math.sin(want - a), Math.cos(want - a)); a += k * Math.min(1, .5 * (1 - d / kind.keep)); if (d < .012) { z += gz * .5; y += gy * .5; } }
			z += Math.sin(a) * .07; y += Math.cos(a) * .07; off += rr(-.004, .004); off = Math.min(.05, Math.max(.008, off));
			if (kind.leaf && i > 1 && rnd() < kind.leaf * (d < .5 ? 1.15 : .85)) { const c = kind.dry ? 1 : 1 + (rnd() < .62 ? 1 : 0) + (rnd() < .34 ? 1 : 0); for (let k = 0; k < c; k++) leaves.push({ z: z + rr(-.11, .11), y: y + rr(-.09, .09), out: off + rr(.012, .12), size: rr(.078, .165) * (1 - .35 * u) * (depth ? .88 : 1), dry: kind.dry || rnd() < .11, a, age: rnd() }); }
			if (depth < 2 && rnd() < kind.fork * (1 - u * .5)) shoot(z, y, a + (rnd() < .5 ? -1 : 1) * rr(.6, 1.25), len * rr(.16, .36), r * .55, kind, depth + 1);
		}
		pts.length > 3 && stems.push({ pts, r, kind });
	}
	const ivy = { up: 0, pull: .05, keep: .16, leaf: .86, fork: .078 }, bare = { up: .15, pull: .03, keep: .16, leaf: .05, fork: .075, dry: true, bark: 1 }, hang = { up: Math.PI, pull: .16, keep: 0, over: true, leaf: .16, fork: .05, dry: true, bark: 1 }, trail = { up: Math.PI, pull: .12, keep: 0, over: true, leaf: .8, fork: .03 };
	const k = few ? .66 : 1;
	// living ivy: thick on her left and below, reaching over the top, thinner to the right
	for (const [z, y, d, len] of [[R + .5, B - 3.6, .02, 7.6], [R + 1.0, B - 3.6, -.1, 8.2], [R + 1.7, B - 3.6, .08, 8.4], [R + .25, B - 3.4, -.05, 6.4], [R + 2.6, B - 3.6, 0, 7.6], [R + 3.6, B - 3.6, -.12, 7], [L - .4, B - 3.6, .05, 6.6], [L - .2, B - 3.4, -.02, 6.2], [R + .7, B - 3.5, .05, 8.4], [R + 1.3, B - 3.5, -.02, 8.6], [win.z, B - 3.6, .02, 3.4], [L - 1.6, B - 3.6, .02, 7], [L - 1.1, B - 3.6, -.03, 6.8], [L - 2.1, B - 3.6, .1, 6], [L - 3.4, B - 3.6, .05, 6.6], [win.z - .2, B - 3.4, .1, 3.1], [win.z + .35, B - 3.5, -.15, 3.3], [R + 5, B - 3.6, 0, 6.4], [L - 5, B - 3.6, 0, 5.4]]) if (rnd() < k + .2) shoot(z, y, d, len * rr(.92, 1.06), rr(.010, .017), ivy, 0);
	// over the lintel, and a few green ends let down in front of the glass
	for (const [z, d, len] of [[R + .35, -1.45, 2.4], [R + .3, -1.3, 1.9], [L - .3, 1.4, 1.5], [R + .5, -1.5, 2.8], [L - .4, 1.3, 1.7], [win.z, .2, 1.2]]) shoot(z, T + .14 + rr(0, .16), d, len, .010, { ...ivy, up: d, pull: .3, keep: .1 }, 1);
	for (const [z, len] of [[R - .06, .95], [R - .22, .62], [R - .42, .34], [L + .10, .60], [L + .28, .30], [R + .12, 1.3], [L - .1, 1.0]]) shoot(z, T + .12, Math.PI, len, .006, trail, 2);
	// the old climber: a grey twisted trunk on the right, its arms across the wall, and dry strands hanging
	for (const [z, y, d, len, r] of [[L - .62, B - 3.6, .04, 7.4, .058], [L - .72, B - 3.6, .1, 7, .044], [L - .56, B - 1.2, -.5, 3.6, .028], [L - .7, T - .2, .95, 3.4, .025], [L - .7, T + .3, .7, 3.6, .020], [R + .8, B - 3.6, .02, 5.2, .022], [L - 1.8, B - 3.6, .1, 6.8, .030], [L - 1.1, B - 2, .5, 5.2, .024], [R + 1.4, B - 3.6, -.15, 7.4, .030], [R + .35, T + .5, -1.35, 3.4, .018], [L - .3, B - .35, 1.45, 3, .018]]) shoot(z, y, d, len, r, bare, 0);
	for (let i = 0; i < (few ? 26 : 44); i++) { const z = pick([rr(L - 2.4, L + .1), rr(L - .2, R + .4), rr(R, R + 2.6)]); shoot(z, T + rr(.25, 1.9), Math.PI + rr(-.3, .3), rr(.8, 2.8), rr(.006, .012), hang, 1); }

	// ---- the wood
	const wood = (list, col, rough) => { const pos = [], nor = [], idx = [], c = []; for (const { pts, r, kind } of list) { const seg = Math.max(3, Math.round(pts.length * (few ? .42 : .6))), rad = r > .012 ? (few ? 5 : 6) : 3, g = new TubeGeometry(new CatmullRomCurve3(pts), seg, 1, rad), P = g.attributes.position, N = g.attributes.normal, b = pos.length / 3; const path = g.parameters.path; for (let i = 0; i <= seg; i++) { const o = path.getPointAt(i / seg), th = r * (1 - .78 * i / seg) * (kind.bark ? 1 + .16 * Math.sin(i * 1.9) : 1); for (let j = 0; j <= rad; j++) { const q = i * (rad + 1) + j, t = th * (kind.bark && r > .012 ? 1 + .28 * Math.sin(j / rad * Math.PI * 4 + i * .35) : 1); pos.push(o.x + N.getX(q) * t, o.y + N.getY(q) * t, o.z + N.getZ(q) * t); nor.push(N.getX(q), N.getY(q), N.getZ(q)); const v = (.72 + .4 * rnd()); c.push(col.r * v, col.g * v, col.b * v); } } for (const v of g.index.array) idx.push(v + b); g.dispose(); } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setAttribute('color', new Float32BufferAttribute(c, 3)); g.setIndex(idx); const m = new Mesh(g, new MeshStandardMaterial({ vertexColors: true, roughness: rough })); m.frustumCulled = false; return m; };
	G.add(wood(stems.filter((s) => s.kind.bark), new Color('#8d8072'), .95), wood(stems.filter((s) => !s.kind.bark), new Color('#5b4a34'), .9));

	// ---- the leaves: five points, folded a little along the middle
	const half = [[0, 0], [.10, -.07], [.30, -.10], [.50, .06], [.44, .22], [.33, .33], [.46, .52], [.30, .60], [.17, .66], [0, 1]], shape = new Shape(); half.forEach(([a, b], i) => i ? shape.lineTo(a, b) : shape.moveTo(a, b)); shape.closePath();
	const h = new ShapeGeometry(shape), hp = h.attributes.position, pos = [], idx = []; for (const sd of [1, -1]) { const b = pos.length / 3; for (let i = 0; i < hp.count; i++) { const a = hp.getX(i), y = hp.getY(i); pos.push(a * sd, y, .30 * a - .16 * y * y - .35 * a * a); } for (let i = 0; i < h.index.count; i += 3) { const t = [h.index.getX(i), h.index.getX(i + 1), h.index.getX(i + 2)]; sd < 0 && t.reverse(); idx.push(...t.map((v) => v + b)); } }
	const leaf = new BufferGeometry(); leaf.setAttribute('position', new Float32BufferAttribute(pos, 3)); leaf.setIndex(idx); leaf.computeVertexNormals();
	// each leaf's soft shadow on the stone is only a few corners
	const blot = new BufferGeometry(); blot.setAttribute('position', new Float32BufferAttribute([0, .02, 0, .46, .10, 0, .36, .55, 0, 0, .95, 0, -.36, .55, 0, -.46, .10, 0], 3)); blot.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5]);
	const wind = `
		{ vec3 at = instanceMatrix[3].xyz; float gust = .5 + .5 * sin(uT * .55 + at.z * .5 - at.y * .22) , f = sin(uT * 2.1 + at.z * 7. + at.y * 5.) + .5 * sin(uT * 3.7 + at.y * 11.);
		  float s = (.05 + .17 * gust) * f; transformed.z += s * transformed.y * .8; transformed.x += .4 * s * transformed.y; }`;
	const mat = new MeshStandardMaterial({ roughness: .62, side: DoubleSide });
	mat.onBeforeCompile = (c) => { c.uniforms.uT = time; c.vertexShader = c.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying vec2 vLf;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLf = position.xy;' + wind);
		c.fragmentShader = c.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vLf;').replace('#include <color_fragment>', `#include <color_fragment>
			{ vec2 p = vec2(abs(vLf.x), vLf.y); float vein = smoothstep(.022, .0, p.x) + .75 * smoothstep(.018, .0, abs(p.y - .10 - p.x * .10)) + .75 * smoothstep(.018, .0, abs(p.y - .24 - p.x * .72)) ;
			  diffuseColor.rgb *= .80 + .34 * smoothstep(.0, .5, p.x) - .16 * smoothstep(.75, 1., p.y); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.7 + .02, min(1., vein) * .55); if (!gl_FrontFacing) diffuseColor.rgb *= vec3(1.12, 1.16, .92); }`); };
	mat.customProgramCacheKey = () => 'ivy';
	const max = few ? 3400 : 9000, list = leaves.length > max ? leaves.filter((_, i) => (i * max) % leaves.length < max) : leaves; list.sort((a, b) => a.out - b.out);
	const M = new InstancedMesh(leaf, mat, list.length), S = new InstancedMesh(blot, new MeshBasicMaterial({ color: 0x0b0d0a, transparent: true, opacity: .34, depthWrite: false, side: DoubleSide }), list.length), m = new Matrix4(), q = new Quaternion(), c = new Color(), green = ['#4f6a45', '#425c3c', '#61794f', '#344b39', '#707c54', '#4a6347', '#7b8258'], dead = ['#7c6238', '#6b4a30', '#8a7444', '#574232'];
	const X = new Vector3(), Y = new Vector3(), Z = new Vector3();
	list.forEach((l, i) => {
		// the tip hangs down and away from the stem; the face looks out and up, for the light
		Y.set(-.18 - .3 * rnd(), -1, rr(-.75, .75)).normalize(); Z.set(-1, rr(.1, .75), rr(-.45, .45)); if (l.dry) Z.set(-1, rr(-.6, .6), rr(-1.1, 1.1)); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); X.crossVectors(Y, Z); m.makeBasis(X, Y, Z); q.setFromRotationMatrix(m); const k = l.size * (few ? 1.22 : 1), sz = l.dry ? k * .8 : k;
		m.compose(Z.set(x - l.out, l.y + sz * .4, l.z), q, X.set(sz * (l.dry ? .62 : 1), sz, sz * (l.dry ? 2.1 : 1))); M.setMatrixAt(i, m); c.set(l.dry ? pick(dead) : pick(green)).multiplyScalar((.62 + .55 * Math.min(1, l.out / .09)) * rr(.85, 1.2)); M.setColorAt(i, c);
		m.compose(Z.set(x - .004, l.y + sz * .4 - l.out * .75, l.z + l.out * .25), q.setFromRotationMatrix(m.makeBasis(X.set(0, 0, 1), Y.set(0, -1, 0), Z.set(1, 0, 0))), Y.set(sz * 1.12, sz * 1.12, .001)); m.setPosition(x - .004, l.y + sz * .4 - l.out * .75, l.z + l.out * .25); S.setMatrixAt(i, m);
	});
	S.renderOrder = 1; M.frustumCulled = S.frustumCulled = false; G.add(S, M);
	// a few that have let go
	const nf = few ? 7 : 14, F = new InstancedMesh(leaf, mat, nf), fall = Array.from({ length: nf }, () => ({ z: rr(L - 2.4, R + 2.4), x: rr(.4, 2.6), v: rr(.10, .2), p: rnd(), w: rr(0, 6), s: rr(.05, .085) })); fall.forEach((_, i) => F.setColorAt(i, c.set(pick(dead)))); F.frustumCulled = false; G.add(F);
	G.userData.update = (t) => { time.value = t; fall.forEach((l, i) => { const u = (l.p + t * l.v / 7) % 1, y = T + 2.6 - u * 7, a = t * 1.3 + l.w; q.setFromAxisAngle(X.set(.3, 1, .2).normalize(), a).multiply(new Quaternion().setFromAxisAngle(Y.set(1, 0, 0), .9 * Math.sin(t * 1.9 + l.w))); m.compose(Z.set(x - l.x + .22 * Math.sin(a * .8), y + .05 * Math.sin(a * 1.6), l.z + .30 * Math.sin(a * .7 + 1) + u * .8), q, X.set(l.s, l.s, l.s)); F.setMatrixAt(i, m); }); F.instanceMatrix.needsUpdate = true; };
	return G;
}
