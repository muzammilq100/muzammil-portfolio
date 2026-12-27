/*
 * THE END OF THE LAST SCENE
 * -------------------------
 * The camera leaves the house, passes the woman who has been playing with it, and turns until it faces her. The house has gone dark; there is only she, on a chair.
 * Behind her, where whoever is watching has just been standing, three pairs of eyes open. Three Dobermans walk out of the dark and sit down round her, each in a place of its own.
 * Six of our measures are one metre here. `O` is the floor under her chair; she looks towards -z, and so do they in the end.
 */
import { Vector3, Matrix4, Color, Group, Mesh, PlaneGeometry, BoxGeometry, CylinderGeometry, BufferGeometry, BufferAttribute, ShaderMaterial, MeshPhysicalMaterial, MeshDepthMaterial, PerspectiveCamera, WebGLRenderTarget, HalfFloatType, DepthTexture, UnsignedIntType, NearestFilter, LinearFilter, AdditiveBlending, DoubleSide, Points, MathUtils, Plane } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { night, LAMPS, SHADE } from './actors30.js';
const { clamp, lerp } = MathUtils, PI = Math.PI, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, v1 = new Vector3(), v2 = new Vector3(), M = 6.15;
const P3 = (x, y, z) => new Vector3(x, y, z);

export function makeFinale({ world, renderer, scene, camera, G, PHONE, STILL, K = 5.17, X0 = -.32, Z0 = 6.4, eye = 1.62 }) {
	const KD = K * 1.68;   /* (her file is drawn 1.68 times too big) */ const set = new Group(); set.visible = false; world.add(set);

	// ------------------------------------------------------------ where everything stands. She sits as she was made to: measured once
	const O = P3(X0, -6.2, Z0); let ready = false, lift = 0;
	function measure() { if (ready) return; ready = true; Object.assign(G.at, { x: X0, y: -Z0, lift: 0, yaw: PI }); G.g.scale.setScalar(K); G.snap('chair'); G.headNow(0, 0); G.S.feet = false; G.body(0, 0); G.g.updateMatrixWorld(true); lift = eye - G.brow().y; G.at.lift = lift; G.body(0, 0); G.g.updateMatrixWorld(true);
		const o = G.skin[0], a = o.geometry.attributes.position; let lo = 1e9; const L = []; for (let i = 0; i < a.count; i += 3) { o.getVertexPosition(i, v1).applyMatrix4(o.matrixWorld); L.push(v1.x, v1.y, v1.z); lo = Math.min(lo, v1.y); } O.y = lo; let seat = 1e9, back = -1e9; for (let i = 0; i < L.length; i += 3) { const z = (L[i + 2] - Z0) / KD, x = (L[i] - X0) / KD, y = (L[i + 1] - lo) / KD; if (Math.abs(x) < .1 && z > -.06 && z < .10 && y > .1) seat = Math.min(seat, y); if (Math.abs(x) < .12 && y > .40 && y < .75) back = Math.max(back, z); }
		chairOf(seat, back); skirtOf(); floor.position.y = O.y; mirror.y = O.y; set.updateMatrixWorld(true); }

	// ------------------------------------------------------------ the chair: plain, dark, older than she is
	const wood = night(new MeshPhysicalMaterial({ color: 0x2a1710, roughness: .46, metalness: 0, clearcoat: .25, clearcoatRoughness: .4, envMapIntensity: 0 })), chair = new Group(); set.add(chair); chair.position.set(X0, 0, Z0);
	function chairOf(seat, back) {
		const L = [], add = (g, x, y, z, rx = 0, rz = 0) => { g = g.index ? g.toNonIndexed() : g; g.applyMatrix4(new Matrix4().makeTranslation(x, y, z).multiply(new Matrix4().makeRotationX(rx)).multiply(new Matrix4().makeRotationZ(rz))); L.push(g); };
		const turned = (x, z, y0, y1, r = .0125, tip = 0) => { const n = 26, h = y1 - y0; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, q = (u) => r * (1 + .32 * Math.exp(-(((u - .70) / .05) ** 2)) + .22 * Math.exp(-(((u - .28) / .035) ** 2)) - .28 * Math.exp(-(((u - .36) / .04) ** 2)) - .25 * (1 - u) ** 4); add(new CylinderGeometry(q(b), q(a), h / n, 14, 1, true), x + tip * (a - .5), y0 + h * (a + b) / 2, z); } };
		const s = seat - .004, w = .155, f = -.185, b = Math.max(back + .018, .125);   // (half its width; its front; its back)
		add(new BoxGeometry(w * 2 + .02, .020, b - f + .03), 0, s - .010, (f + b) / 2); add(new BoxGeometry(w * 2 - .02, .034, .014), 0, s - .036, f + .016); add(new BoxGeometry(w * 2 - .02, .034, .014), 0, s - .036, b - .010); for (const x of [-1, 1]) { add(new BoxGeometry(.014, .034, b - f - .03), x * (w - .012), s - .036, (f + b) / 2); turned(x * (w - .012), f + .016, 0, s - .02); turned(x * (w - .012), b - .008, 0, s - .02); turned(x * (w - .012), b + .004, s, s + .445, .0115); add(new CylinderGeometry(.0075, .0075, b - f - .02, 10), x * (w - .012), s * .42, (f + b) / 2, PI / 2); }
		add(new CylinderGeometry(.0075, .0075, w * 2 - .03, 10), 0, s * .42, (f + b) / 2, 0, PI / 2); for (const [y, h] of [[.13, .030], [.26, .034], [.405, .072]]) { const n = 12; for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, g = new BoxGeometry((w * 2 - .012) / n + .001, h * (1 + (h > .05 ? .35 * (1 - u * u) : 0)), .012); g.rotateY(-u * .18); add(g, u * (w - .006), s + y, b + .004 + .020 * (1 - u * u)); } }
		const m = new Mesh(mergeGeometries(L.map((g) => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); return g; })), wood); m.scale.setScalar(KD); m.position.y = O.y; m.frustumCulled = false; m.layers.enable(5); chair.add(m);
	}

	// ------------------------------------------------------------ her skirt is made short, for walking about a small room. Here it is let down: it falls from her knees to the floor
	function skirtOf() {
		const o = G.skin[0], a = o.geometry.attributes.aB, R = []; for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y < .222 || y > .268 || Math.hypot(a.getX(i), a.getZ(i)) < .072) continue; o.getVertexPosition(i, v1).applyMatrix4(o.matrixWorld); R.push([-(v1.x - X0) / KD, (v1.y - O.y) / KD, -(v1.z - Z0) / KD]); }
		// (x to her left, y up from the floor, z ahead of her)  the outermost of the hem in every direction, seen from above
		const N_ = 96, A0 = -1.95, A1 = 1.95, c = [0, .235], top = []; for (let i = 0; i <= N_; i++) { const g = lerp(A0, A1, i / N_), d = [Math.sin(g), Math.cos(g)]; let m = 0; for (const p of R) { const x = p[0] - c[0], z = p[2] - c[1], k = x * d[0] + z * d[1], off_ = Math.abs(x * d[1] - z * d[0]); if (off_ < .022 && k > m) m = k; } top.push(m || .09); }
		const sm = top.map((_, i) => { let s = 0, w = 0; for (let j = -7; j <= 7; j++) { const k = Math.exp(-j * j / 18); s += k * top[clamp(i + j, 0, N_)]; w += k; } return s / w + .0035; }), hemY = Math.max(...R.map((p) => p[1])), H_ = 40, pos = [], nor = [], idx = [];
		const at = (i, h) => { const g = lerp(A0, A1, i / N_), u = h / H_, back_ = ss(1.0, 1.95, Math.abs(g)), r0 = sm[clamp(Math.round(i), 0, N_)], y0 = hemY + .006 - .012 * back_, fold = Math.sin(g * 8.3 + .6 + .25 * Math.sin(u * 3)) * .60 + Math.sin(g * 14.7 + 2. - u * .5) * .42 + Math.sin(g * 4.1 + 1.) * .3, open = ss(.0, 1., u), over = -.045 * (1 - ss(0, .10, u)); let y = u < .10 ? y0 - .010 * (u / .1) ** 2 : lerp(y0 - .010, .0, (u - .1) / .9); let r = r0 + over + .045 + .004 + open * (.028 + .020 * fold) - .045 * (1 - ss(.0, .12, u)) * 0; r = u < .10 ? r0 - .050 * (1 - Math.sin(u / .1 * PI / 2)) + .006 : r0 + .006 + Math.sin(open * PI) * -.012 + open * .010 + open ** .55 * .021 * fold; y = Math.max(y, 0) * .955 + .045 * u + .006 * fold * open; return [c[0] + Math.sin(g) * r, y, c[1] + Math.cos(g) * r * (1 - .10 * open)]; };
		for (let h = 0; h <= H_; h++) for (let i = 0; i <= N_; i++) pos.push(...at(i, h)); for (let h = 0; h < H_; h++) for (let i = 0; i < N_; i++) { const q = h * (N_ + 1) + i; idx.push(q, q + N_ + 1, q + 1, q + 1, q + N_ + 1, q + N_ + 2); }
		const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new Mesh(g, night(new MeshPhysicalMaterial({ color: new Color(.27, .010, .012), roughness: .78, metalness: 0, sheen: .22, sheenRoughness: .5, sheenColor: new Color(.5, .08, .06), side: DoubleSide, envMapIntensity: 0 }))); m.rotation.y = PI; m.scale.setScalar(KD); m.position.y = O.y; m.frustumCulled = false; m.layers.enable(5); chair.add(m); skirt = m;
	}
	let skirt = null;

	// ------------------------------------------------------------ the floor: old boards, waxed so often that they give back a little of what stands on them
	const RT = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: PHONE ? 0 : 4 }), SM = new WebGLRenderTarget(PHONE ? 1024 : 2048, PHONE ? 1024 : 2048, { depthTexture: new DepthTexture(PHONE ? 1024 : 2048, PHONE ? 1024 : 2048, UnsignedIntType) }); SM.depthTexture.minFilter = SM.depthTexture.magFilter = NearestFilter; LAMPS.uSM.value = SM.depthTexture;
	const F = { tR: { value: RT.texture }, uRM: { value: new Matrix4() }, uRK: { value: 1 }, uK: { value: 1 }, uO: { value: O }, uCam: { value: new Vector3() }, uB: { value: Array.from({ length: 4 }, () => P3(0, 0, 0)) }, uBr: { value: [0, 0, 0, 0] }, ...LAMPS };
	const floor = new Mesh(new PlaneGeometry(150, 150), new ShaderMaterial({ uniforms: F, vertexShader: 'varying vec3 vWP; void main() { vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: /* glsl */`
		varying vec3 vWP; uniform vec3 uNP[3], uNC[3], uAmb, uO, uCam, uB[4]; uniform float uBr[4], uRK, uK; uniform sampler2D tR; uniform mat4 uRM;
		#define uSPOS uNP[1]
		#define TAPS_ ${PHONE ? 12 : 26}
		${SHADE}
		float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), f.x), f.y); }
		float grain(vec2 p, float s) { return vn(p * vec2(9., .42) + s) * .5 + vn(p * vec2(26., 1.1) + s * 3.) * .3 + vn(p * vec2(71., 3.) + s * 7.) * .2; }
		void main() {
			vec2 q = (vWP.xz - uO.xz) / 6.15; float W = .165, bx = q.x / W, id = floor(bx), u = fract(bx), L = 2.3, bz = q.y / L + h1(vec2(id, 3.)) * 7., jd = floor(bz), s = h1(vec2(id, jd)) * 50.; float px = fwidth(bx), pz = fwidth(bz);
			float gap = max(1. - smoothstep(.010, .022 + px, min(u, 1. - u)), 1. - smoothstep(.0008, .0016 + pz, min(fract(bz), 1. - fract(bz)))) * smoothstep(.5, .12, px);
			vec2 w = q + .03 * (vn(q * 1.7 + s) - .5); float g = grain(w * (1. + .15 * h1(vec2(s, 1.))), s), worn = vn(q * 1.3 + 4.) * .6 + vn(q * 4.1) * .4;
			vec3 base = mix(vec3(.018, .0098, .0062), vec3(.060, .033, .0185), smoothstep(.18, .85, g)) * (.74 + .40 * h1(vec2(id, jd + 9.))) * (.72 + .50 * worn); base *= 1. - .92 * gap;
			float e = .012, bump = (grain(w + vec2(e, 0.), s) - g) * .30; vec3 n = normalize(vec3(-bump + (u - .5) * .045, 1., (vn(q * vec2(11., 3.)) - .5) * .03)); float rough = mix(.30, .62, clamp(worn * .7 + g * .4 + gap, 0., 1.));
			// what rests on it takes the light from under itself
			float ao = 1.; for (int i = 0; i < 4; i++) { float d = length(vWP.xz - uB[i].xz); ao *= 1. - .62 * uBr[i] * exp(-d * d / (uB[i].y * uB[i].y)); }
			vec3 V_ = normalize(uCam - vWP), c = uAmb * base * 3. * ao; float dl = length(uNP[1] - vWP); float sh = shaded(vWP, vec3(0., 1., 0.), .0052, .05);
			for (int i = 0; i < 3; i++) { vec3 l = uNP[i] - vWP; float d2 = dot(l, l); l /= sqrt(d2); vec3 h = normalize(l + V_); float nl = max(dot(n, l), 0.), nh = max(dot(n, h), 0.), a = rough * rough, a2 = a * a, dn = nh * nh * (a2 - 1.) + 1., D = a2 / (3.1416 * dn * dn), fr = .04 + .96 * pow(1. - max(dot(l, h), 0.), 5.); c += uNC[i] * (i == 2 ? .16 : i == 0 ? .10 : .62) / (d2 + .01) * nl * (i == 1 ? sh : 1.) * mix(ao, 1., .35) * (base + vec3(min(D * fr * .25 / max(nl * max(V_.y, .1), .08), 1.2) * .22)); }
			if (uRK > 0.) { vec4 r = uRM * vec4(vWP, 1.); vec2 ru = r.xy / r.w + vec2(-bump * .35 + (u - .5) * .010, 0.); float t = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, R = .0045 + .013 * rough; vec3 m = vec3(0.); for (int i = 0; i < ${PHONE ? 6 : 14}; i++) { float a = t + float(i) * 2.39996, k = sqrt((float(i) + .5) / ${PHONE ? 6 : 14}.); m += min(texture2D(tR, ru + vec2(cos(a) * .55, sin(a) * 1.7) * k * R).rgb, vec3(6.)); } float fr = .035 + .75 * pow(1. - max(V_.y, 0.), 5.); c += m / ${PHONE ? 6 : 14}. * fr * (1. - gap) * mix(1.15, .40, rough) * uRK; }
			gl_FragColor = vec4(c * uK, 1.); }` })); floor.rotation.x = -PI / 2; floor.position.set(X0, O.y, Z0); floor.frustumCulled = false; floor.renderOrder = -1; set.add(floor);
	const mirror = { y: O.y }, back_ = new PerspectiveCamera(), lamp = new PerspectiveCamera(44, 1, 8, 62), depth = new MeshDepthMaterial(); lamp.layers.set(5);

	// ------------------------------------------------------------ dust, turning over slowly in the lamp's light
	const DN = PHONE ? 90 : 220, dust = (() => { const g = new BufferGeometry(), a = new Float32Array(DN * 3), r = new Float32Array(DN); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < DN; i++) { a[i * 3] = (R() - .5) * 26; a[i * 3 + 1] = R() * 13; a[i * 3 + 2] = (R() - .5) * 26; r[i] = R(); } g.setAttribute('position', new BufferAttribute(a, 3)); g.setAttribute('aR', new BufferAttribute(r, 1));
		const p = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT: { value: 0 }, uK: { value: 0 }, uH: { value: 600 } }, vertexShader: 'attribute float aR; uniform float uT, uH; varying float vA; void main() { vec3 p = position; float a = uT * (.05 + .05 * aR) + aR * 40.; p += vec3(sin(a) * 1.3, sin(a * .7 + 2.) * .8 - mod(uT * .05 * aR, 1.), cos(a * .8) * 1.3); vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = max(1.2, uH * (.018 + .030 * aR) / -m.z); vA = (.25 + .75 * aR) * (.6 + .4 * sin(uT * .9 + aR * 60.)); }', fragmentShader: 'uniform float uK; varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1., .86, .66) * uK * vA * smoothstep(.5, .1, d), 1.); }' })); p.frustumCulled = false; set.add(p); return p; })();

	// ------------------------------------------------------------ the dogs. Each: how big, where its front feet come to rest (metres: to her left, behind her), which way it looks then, how it sits, when its eyes open, when it sets off, how many times round the walk goes
	const DOGS = [
		{ k: 3.62, x: 1.80, z: .22, yaw: PI / 2 + .42, bend: -.12, sit: 'Sit_Above', hold: 'Above_Loop', open: 2.2, go: 6.6, n: 3 },
		{ k: 3.46, x: -2.35, z: 1.05, yaw: PI / 2 - .50, bend: .08, sit: 'Sit_Across', hold: 'Across_Loop', open: 3.9, go: 8.6, n: 3 },
		{ k: 3.34, x: -1.22, z: -.72, yaw: PI / 2 - .12, bend: .10, sit: 'Sit_Down_Gaze', hold: 'Gaze_Loop', open: 5.3, go: 10.4, n: 4 }
	];
	const LAPS = 2.387, FRONT = .47, SLOW = [0, .07, .14, .20, .25, .30, .34, .37, .40, .42, .44, .45, .455, .455, .455, .455];   // how far one round of the walk carries a dog of size one; where its front feet are when it sits; and how it comes to a stop
	const eyes = DOGS.map(() => ['L', 'R'].map((n) => { const m = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { k: { value: 0 }, uL: { value: 1 } }, vertexShader: 'varying vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float k, uL; varying vec2 v; void main() { float r = length(v), lid = smoothstep(uL * .16 + .012, uL * .16 - .03, abs(v.y + .010)); float core = smoothstep(.150, .085, r) * lid, halo = exp(-r * r * 17.) * .055 * uL; vec3 c = mix(vec3(1., .50, .13), vec3(1., .86, .50), smoothstep(.11, .02, r)); gl_FragColor = vec4((c * core * 5.5 + vec3(1., .44, .12) * halo * smoothstep(1., .55, r)) * k, 1.); }' })); m.frustumCulled = false; m.userData.n = 'Eye_' + n; set.add(m); return m; }));
	let dogs = null; const bodies = [];
	/** one dog, t seconds after the camera has come to rest */
	function dog(d, i, t) {
		const o = DOGS[i], L = d.clips, W = L.HoundALL_WalkLoop, v = LAPS / W * o.k, UP_ = 1.3, walk = o.n * W, u = t - o.go, T0 = UP_ / 2; d.g.visible = t > o.open - .1; if (!d.g.visible) return; d.g.scale.setScalar(o.k);
		// how far it still has to go: it gathers speed, keeps it, and gives it up on its last step
		const run = (x) => x <= 0 ? 0 : x < UP_ ? v * x * x / (2 * UP_) : v * (x - UP_ / 2), all = run(walk + T0), w = Math.min(u, walk + T0), q = u - (walk + T0), j = clamp(q * 10, 0, 14.999), jj = Math.floor(j), tail = q > 0 ? lerp(SLOW[jj], SLOW[Math.min(15, jj + 1)], j - jj) * o.k : 0, left = all - run(w) + SLOW[15] * o.k - tail, whole = all + SLOW[15] * o.k;
		const way = (x) => o.yaw + (o.bend - (o.yaw - PI / 2)) * ss(0, whole * .62, x - o.k * .3); v1.set(O.x + o.x * M * (camera.aspect < .9 ? [.68, .79, .63][i] : 1), O.y + .009 * o.k, O.z + o.z * M).addScaledVector(v2.set(Math.cos(o.yaw), 0, -Math.sin(o.yaw)), -FRONT * o.k); const N_ = 24; for (let s = 0; s < N_; s++) { const a = way(left * (s + .5) / N_); v1.x -= Math.cos(a) * left / N_; v1.z += Math.sin(a) * left / N_; } d.g.position.copy(v1); d.g.rotation.set(0, way(left), 0);
		const ph = ((w - T0) % W + W) % W; if (u <= 0) d.show([['Walk_To_Stand', 1.49]]); else if (q < 0) { const k = ss(0, 1.1, u); d.show(k < 1 ? [['Walk_To_Stand', 1.49, 1 - k], ['HoundALL_WalkLoop', ph, k + 1e-4]] : [['HoundALL_WalkLoop', ph]]); } else if (q < L.Walk_To_Stand) d.show([['Walk_To_Stand', q]]); else { const r = q - L.Walk_To_Stand - .35 - i * .2; if (r < 0) d.show([['Walk_To_Stand', 1.49]]); else if (r < L.Sit_Down) d.show([['Sit_Down', r]]); else { const h = r - L.Sit_Down; d.show([h < L[o.sit] ? [o.sit, h] : [o.hold, (h - L[o.sit]) % L[o.hold]]]); } }
		d.g.updateMatrixWorld(true); const step = u > 0 && q < .5 ? Math.floor((w + .2) / (W / 4)) : d.step; if (step !== d.step) { d.step = step; if (u > .3) d.pawed?.(clamp(1 - left / whole, 0, 1)); }
		// its eyes give back what light there is, as long as it is dark round them
		const dark = 1 - ss(whole * .66, whole * .20, left), op = ss(o.open, o.open + .55, t), bl = 1 - Math.max(0, 1 - Math.abs(((t + i * 1.9) % (4.6 + i)) - 3.1) / .10); for (const m of eyes[i]) { const b = d.by[m.userData.n] || d.by[Object.keys(d.by).find((x) => x.startsWith(m.userData.n))]; b.getWorldPosition(v1); const c = d.by.Bip01_Head_034.getWorldPosition(v2), out = m.userData.n === 'Eye_L' ? -1 : 1; const a = d.g.rotation.y; m.position.set(v1.x + out * Math.sin(a) * .035 * o.k, v1.y, v1.z + out * Math.cos(a) * .035 * o.k); v2.copy(camera.position).sub(m.position).normalize(); m.position.addScaledVector(v2, .055 * o.k); m.quaternion.copy(camera.quaternion); m.scale.setScalar(.46 * o.k); m.material.uniforms.k.value = 1.7 * op * dark; m.material.uniforms.uL.value = op * Math.max(.04, bl); m.visible = op * dark > .004; }
		const b = F.uB.value[i + 1], sit = ss(L.Walk_To_Stand + .4, L.Walk_To_Stand + 2.6, q); b.set(d.g.position.x + Math.cos(d.g.rotation.y) * .18 * o.k * sit, lerp(.62, .56, sit) * o.k, d.g.position.z - Math.sin(d.g.rotation.y) * .18 * o.k * sit); F.uBr.value[i + 1] = lerp(.7, 1, sit);
	}

	// ------------------------------------------------------------ the light, the reflection and the shadows of this moment
	const tg = P3(0, 0, 0); let on = false, seen = 0;
	/** k: how much of the lamp over her there is; rim: the cold light behind them; pool: how wide the lamp's pool is */
	function light(k, rim, pool = 1, fill_ = 0) {
		const L = LAMPS.uNP.value, C = LAMPS.uNC.value; L[1].copy(O).add(v1.set(2.55 * M, 4.1 * M, -2.6 * M)); C[1].setRGB(1, .82, .58).multiplyScalar(4700 * k); L[2].copy(O).add(v1.set(-2.6 * M, 3.0 * M, 3.4 * M)); C[2].setRGB(.52, .68, 1).multiplyScalar(2300 * rim); L[0].copy(O).add(v1.set(-3.6 * M, 1.9 * M, -3.2 * M)); C[0].setRGB(1, .90, .78).multiplyScalar(720 * fill_); LAMPS.uAmb.value.setRGB(.020, .019, .021).multiplyScalar(Math.max(k, .15)); tg.copy(O).add(v1.set(-.02 * M, .35 * M, .10 * M)); LAMPS.uSD.value.copy(tg).sub(L[1]).normalize(); LAMPS.uSC.value.set(Math.cos(.20 * pool), Math.cos(.50 * pool), 1); LAMPS.uSS.value = 1;
	}
	function off() { LAMPS.uSC.value.z = 0; LAMPS.uSS.value = 0; set.visible = false; on = false; for (const e of eyes.flat()) e.visible = false; F.uBr.value.fill(0); }
	/** just before a picture is drawn */
	function before() {
		if (!on) return; dust.material.uniforms.uH.value = renderer.domElement.height; dust.position.copy(O); F.uCam.value.copy(camera.position); const hid = [floor.visible, dust.visible], bg = scene.background, au = renderer.autoClear;
		lamp.position.copy(LAMPS.uNP.value[1]); lamp.up.set(0, 1, 0); lamp.lookAt(tg); lamp.fov = 62; lamp.near = 9; lamp.far = 70; LAMPS.uSF.value.set(9, 70); lamp.updateProjectionMatrix(); lamp.updateMatrixWorld(true); LAMPS.uSV.value.multiplyMatrices(lamp.projectionMatrix, lamp.matrixWorldInverse); floor.visible = dust.visible = false; scene.overrideMaterial = depth; renderer.setRenderTarget(SM); renderer.clear(); renderer.render(scene, lamp); scene.overrideMaterial = null;
		if (F.uRK.value > 0) { const w = Math.round(renderer.domElement.width / 2), h = Math.round(renderer.domElement.height / 2); if (RT.width !== w || RT.height !== h) RT.setSize(w, h); const y = mirror.y; camera.updateMatrixWorld(true); camera.getWorldDirection(v1); v2.copy(camera.position).add(v1); back_.position.copy(camera.position); back_.position.y = 2 * y - back_.position.y; v2.y = 2 * y - v2.y; back_.up.set(0, 1, 0); back_.lookAt(v2); back_.projectionMatrix.copy(camera.projectionMatrix); back_.projectionMatrixInverse.copy(camera.projectionMatrixInverse); back_.updateMatrixWorld(true);
			F.uRM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(back_.projectionMatrix).multiply(back_.matrixWorldInverse); const E = eyes.flat().filter((m) => m.visible); for (const m of E) m.visible = false; renderer.setRenderTarget(RT); renderer.clear(); renderer.render(scene, back_); for (const m of E) m.visible = true; }
		renderer.setRenderTarget(null); [floor.visible, dust.visible] = hid;
	}
	return { set, O, M, DOGS, get skirt() { return skirt; }, eyes, measure, light, off, before, floor, dust, chair, F, lamp, get lift() { return lift; }, K, X0, Z0,
		on(yes = true) { on = yes; set.visible = yes; }, dogs(list, t) { if (!list) return; dogs = list; list.forEach((d, i) => dog(d, i, t)); }, her() { F.uB.value[0].set(O.x, 1.5, O.z - .3); F.uBr.value[0] = 1; } };
}
