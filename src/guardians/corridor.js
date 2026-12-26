/*
 * WHAT IS OUTSIDE HER DOOR
 * ------------------------
 * A corridor in full light: clean paper on the walls, a runner, a tall window at its end. Everything out there has been looked after,
 * except the child. She has waited here often: her drawings are on the wall at the height she can reach, there is a pillow and a quilt
 * on the floor, and plates that nobody took in.
 * It is only there while the door is open. Its light is worked out in the material: the window, two lamps, the corners, what stands on the floor.
 * Measures: l goes away from the door, w to the right as one looks out, z up; all in metres of the room.
 */
import { Group, Mesh, PlaneGeometry, CylinderGeometry, LatheGeometry, SphereGeometry, BoxGeometry, ShaderMaterial, Vector2, Vector3, Vector4, Color, DoubleSide } from 'three';
export const HALL = { uK: { value: 0 }, uTint: { value: new Color(1, .88, .70) }, uShade: { value: Array.from({ length: 6 }, () => new Vector4(0, 0, 1, 0)) } };
const LEN = 5.2, W0 = -.66, W1 = .74, TOP = 2.36;
const VERT = 'varying vec2 vU; varying vec3 vL, vN; uniform mat4 uTo; void main() { vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 q = (uTo * w).xyz; vL = vec3(-q.x, -q.z, q.y); vec3 n = mat3(uTo) * mat3(modelMatrix) * normal; vN = normalize(vec3(-n.x, -n.z, n.y)); gl_Position = projectionMatrix * viewMatrix * w; }';
const LIGHT = /* glsl */`
	varying vec2 vU; varying vec3 vL, vN; uniform float uK; uniform vec3 uTint, uEye; uniform vec4 uShade[6];
	float bx(vec2 p, vec2 c, vec2 h, float s) { vec2 d = abs(p - c) - h; return (1. - smoothstep(-s, s, d.x)) * (1. - smoothstep(-s, s, d.y)); }
	float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
	float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
	vec3 lit(vec3 n) {
		vec3 e = vec3(0.); for (int i = 0; i < 2; i++) { vec3 d = vec3(i == 0 ? 1.15 : 3.35, .04, 1.98) - vL; float r = dot(d, d); e += vec3(1., .80, .54) * (.25 + .75 * max(dot(n, d) / sqrt(r), 0.)) * .92 / (r + .42); }
		vec3 d = vec3(${LEN.toFixed(2)}, .04, 1.25) - vL; float r = dot(d, d); e += vec3(1., .97, .92) * (.32 + .68 * max(dot(n, d) / sqrt(r), 0.)) * 5.2 / (r + 1.6);
		float a = 1.; if (abs(n.x) < .7) a *= mix(.62, 1., smoothstep(0., .5, ${LEN.toFixed(2)} - vL.x)); if (abs(n.y) < .7) a *= mix(.50, 1., smoothstep(0., .34, vL.y - (${W0.toFixed(2)}))) * mix(.50, 1., smoothstep(0., .34, ${W1.toFixed(2)} - vL.y)); if (abs(n.z) < .7) a *= mix(.58, 1., smoothstep(0., .30, vL.z)) * mix(.7, 1., smoothstep(0., .4, ${TOP.toFixed(2)} - vL.z));
		if (vL.z < .06) for (int i = 0; i < 6; i++) { vec4 s = uShade[i]; if (s.w > 0.) a *= 1. - s.w * exp(-pow(length(vL.xy - s.xy) / s.z, 2.) * 1.4); } return (e * .74 + vec3(.20, .17, .13)) * a; }`;
export function makeHall(world, data, at, floor, turn = .16) {
	const g = new Group(), box = new Group(); g.add(box); g.position.set(at.x, floor, -at.y); g.rotation.y = -turn; g.visible = false; world.add(g); world.updateMatrixWorld(true); g.updateMatrixWorld(true);
	const to = { value: g.matrixWorld.clone().invert() }, eye = { value: new Vector3() }, mats = [];
	const mat = (body, tex = {}, o = {}) => { const u = { ...HALL, uTo: to, uEye: eye }; let need = 0; const m = new ShaderMaterial({ uniforms: u, vertexShader: VERT, side: DoubleSide, ...o, fragmentShader: LIGHT + Object.keys(tex).map((k) => `uniform sampler2D ${k};`).join('') + `void main() { vec3 n = normalize(vN); vec3 c = vec3(.5); float glow = 0.; ${body} gl_FragColor = vec4(c * (glow > 0. ? vec3(1.) : lit(n)) * uTint * uK, 1.); }` }); m.visible = false; for (const k in tex) { u[k] = { value: null }; need++; data(tex[k], false).then((t) => { u[k].value = t; if (!--need) m.visible = true; }).catch(() => {}); } if (!need) m.visible = true; mats.push(m); return m; };
	const put = (geo, m, l, w, z, r = [0, 0, 0]) => { const o = new Mesh(geo, m); o.position.set(-l, z, -w); o.rotation.set(...r, 'YXZ'); o.frustumCulled = false; box.add(o); return o; }, P = Math.PI;
	// walls: skirting, panels, a rail, and paper above
	const wall = mat(/* glsl */`float l = abs(vN.x) > .5 ? vL.y : vL.x, z = vL.z; vec3 pt = texture2D(tP, vec2(l, z) * .9).rgb * 1.12; vec3 pw = texture2D(tW, vec2(l, -z) * 1.0).rgb;
		c = pw * 1.15; if (z < .86) { float q = abs(fract(l / .56) - .5) * .56, a = max(q - .205, abs(z - .50) - .235); c = pt; float gr = smoothstep(.012, .0, abs(a)); c *= 1. - .34 * gr; c *= 1. + .10 * smoothstep(.012, .0, abs(a + .014)); if (a < -.012) c *= .97; }
		if (z > .80 && z < .875) { c = pt * mix(1.12, .78, smoothstep(.875, .80, z)); } if (abs(z - .797) < .006) c *= .45; if (z < .155) { c = pt * .95; if (z > .135) c *= 1.12; if (abs(z - .155) < .006) c *= .6; } if (z > 2.24) { c = pt * (.86 + .2 * sin((z - 2.24) * 60.)); }`, { tP: 'creampaint', tW: 'wallpaper' });
	put(new PlaneGeometry(LEN, TOP), wall, LEN / 2, W1, TOP / 2); put(new PlaneGeometry(LEN, TOP), wall, LEN / 2, W0, TOP / 2, [0, P, 0]); put(new PlaneGeometry(W1 - W0, TOP), wall, LEN, (W0 + W1) / 2, TOP / 2, [0, P / 2, 0]);
	put(new PlaneGeometry(LEN, W1 - W0), mat('c = vec3(.80, .77, .70);'), LEN / 2, (W0 + W1) / 2, TOP, [P / 2, 0, 0]);
	// polished boards with the window lying in them, and a runner down the middle
	put(new PlaneGeometry(LEN + .2, W1 - W0), mat(/* glsl */`c = texture2D(tF, vec2(vL.x, vL.y) * .62).rgb * 1.25; vec2 q = vL.xy; float in_ = step(abs(q.y - .04), .36) * step(.10, q.x) * step(q.x, 4.7);
		if (in_ > .5) { vec2 r = vec2((q.y + .32) / .72, (q.x - .10) / 4.6); c = texture2D(tR, vec2(r.x, fract(r.y * 3.4))).rgb * 1.2; float e = min(.36 - abs(q.y - .04), min(q.x - .10, 4.7 - q.x)); if (e < .035) c = vec3(.30, .055, .045) * (.8 + .4 * vn(q * 160.)); if (abs(e - .037) < .004) c = vec3(.62, .47, .22); c *= .86 + .24 * vn(q * 220.); }
		else { float s = smoothstep(.0, .016, abs(abs(q.y - .04) - .36)); c *= mix(.55, 1., s); }
		vec3 v = normalize(vL - uEye), r = vec3(v.xy, -v.z); float t = (${LEN.toFixed(2)} - vL.x) / max(r.x, .001); vec3 h = vL + r * t; float f = .06 + .55 * pow(1. - abs(v.z), 4.); float wn = bx(h.yz, vec2(.04, 1.22), vec2(.33, .78), .10 + t * .05); c += (1. - in_) * wn * f * vec3(1.5, 1.42, 1.3) / max(lit(n), vec3(.2)) * step(0., r.x);`, { tF: 'floor', tR: 'rug' }), LEN / 2 - .1, (W0 + W1) / 2, 0, [-P / 2, 0, 0]);
	// the window at the end, with nets
	put(new PlaneGeometry(.92, 1.80), mat(/* glsl */`vec2 q = vec2(vL.y - .04, vL.z - 1.22); glow = 1.; vec2 d = vec2(.46, .90) - abs(q); float fr = min(d.x, d.y); c = vec3(3.0, 2.86, 2.6) * (.62 + .5 * smoothstep(-.9, .9, q.y)); float fold = sin(q.x * 62. + sin(q.y * 3.) * 1.4) * .5 + .5; c *= mix(1., .60 + .30 * fold, smoothstep(.10, .20, abs(q.x))); if (abs(q.x) < .014 || abs(q.y - .30) < .012 || abs(q.y + .35) < .012) c = vec3(1.25, 1.15, 1.0); if (fr < .055) c = vec3(.92, .86, .76) * (.7 + .5 * smoothstep(0., .05, fr));`), LEN - .012, .04, 1.22, [0, P / 2, 0]);
	// two lamps on their cords
	for (const l of [1.15, 3.35]) { put(new CylinderGeometry(.004, .004, .22, 6), mat('c = vec3(.12, .10, .08);'), l, .04, 2.25); put(new LatheGeometry([[.03, .10], [.055, .085], [.10, .03], [.13, 0]].map((p) => new Vector2(...p)), 28), mat('glow = 1.; c = mix(vec3(2.6, 1.9, 1.15), vec3(1.15, .80, .46), smoothstep(2.03, 2.14, vL.z));'), l, .04, 2.04); }
	// her pictures, as high as she can reach: some straight, some not
	const pic = (n, l, z, w, r) => { put(new PlaneGeometry(w, w * .74), mat('vec2 q = vec2(1. - vU.x, 1. - vU.y); q.x = 1. - q.x; c = texture2D(tD, q).rgb * 1.10; float e = min(min(vU.x, 1. - vU.x), min(vU.y, 1. - vU.y)); c *= .90 + .10 * smoothstep(0., .03, e); if (bx(vU, vec2(.5, .97), vec2(.09, .05), .004) > .5) c = mix(c, vec3(.88, .82, .62), .7);', { tD: n }), l, W1 - .006, z, [0, 0, r]); };
	pic('draw1', .52, .98, .25, .05); pic('draw3', .86, .84, .23, -.07); pic('colouring', 1.20, 1.03, .24, .03); pic('draw2', 1.58, .90, .26, -.03); pic('draw4', 1.98, 1.00, .24, .06); pic('draw1', 2.42, .88, .22, -.05);
	// where she sleeps when the door does not open: a pillow against the wall, and a small quilt pushed back
	const quilt = mat('c = texture2D(tQ, vU * vec2(.62, .5) + .13).rgb * 1.05; c *= .82 + .36 * smoothstep(-.02, .10, vL.z);', { tQ: 'quilt' }), qg = new PlaneGeometry(.62, .40, 46, 30), a = qg.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), k = Math.min(1, Math.min(.31 - Math.abs(x), .20 - Math.abs(y)) / .05); a.setZ(i, .008 + k * (.030 + .030 * Math.sin(x * 19 + y * 9) * Math.sin(y * 21 - x * 6 + 1) + .022 * Math.sin(x * 37 + 2 + y * 15) + .055 * Math.exp(-(((x + .16) / .10) ** 2) - (((y - .02) / .13) ** 2)))); a.setX(i, x + .02 * Math.sin(y * 17)); a.setY(i, y + .025 * Math.sin(x * 13)); } qg.computeVertexNormals();
	put(qg, quilt, 1.02, .53, 0, [-P / 2, 0, .06]); const pl = put(new SphereGeometry(1, 28, 18), mat('c = vec3(.86, .82, .74) * (.92 + .12 * vn(vL.xz * 60.)); float h = length((vL.xz - vec2(.56, .11)) / vec2(.11, .05)); c *= 1. - .16 * exp(-h * h);'), .56, .60, .085, [0, .08, 0]); pl.scale.set(.165, .075, .10); { const q = pl.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const f = (v) => Math.sign(v) * Math.pow(Math.abs(v), .55); q.setXYZ(i, f(q.getX(i)), q.getY(i) * (1 - .28 * Math.exp(-(q.getX(i) ** 2 + q.getZ(i) ** 2) * 3) * (q.getY(i) > 0 ? 1 : 0)), f(q.getZ(i))); } pl.geometry.computeVertexNormals(); }
	// plates, each with a piece on it that has gone hard
	const china = mat('c = vec3(.90, .89, .86); float r = length(vU - .5);'), icing = mat('c = vec3(.86, .66, .64) * (.85 + .3 * vn(vL.xy * 90.));'), sponge = mat('c = mix(vec3(.62, .42, .20), vec3(.80, .70, .62), step(.040, vL.z)) * (.75 + .4 * vn(vL.xz * 140.));');
	const plate = new LatheGeometry([[0, .004], [.040, .004], [.046, .006], [.068, .013], [.070, .015], [.066, .0125], [.044, .009], [0, .008]].map((p) => new Vector2(...p)), 36), shade = [];
	for (const [l, w, r] of [[.30, -.42, .4], [.55, -.50, 1.6], [.84, -.41, 2.7]]) { put(plate, china, l, w, .001); put(new CylinderGeometry(.050, .050, .036, 8, 1, false, 0, .72), sponge, l + .012, w, .030, [0, r, 0]); put(new CylinderGeometry(.052, .052, .009, 8, 1, false, -.01, .74), icing, l + .012, w, .052, [0, r, 0]); shade.push([l, w, .085, .42]); }
	shade.push([1.02, .53, .34, .30], [.56, .60, .19, .42]); shade.forEach((q, i) => HALL.uShade.value[i].set(...q));
	return { g, /** l, w, z out there -> the room */ at: (l, w, z) => new Vector3(-l, z, -w).applyMatrix4(g.matrixWorld), stand: (p, k = .5) => { const q = p.clone().applyMatrix4(to.value); HALL.uShade.value[5].set(-q.x, -q.z, .13, k); }, frame: (camera) => { const q = camera.position.clone().applyMatrix4(to.value); eye.value.set(-q.x, -q.z, q.y); } };
}
