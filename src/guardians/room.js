/*
 * THE DOLLHOUSE  (behind "The Guardians I Built to Defend")
 * ---------------------------------------------------------
 * Noor's room, one wall open, on a table in the dark. This file sets the house up
 * and lets a visitor open it, look round, go near things and touch the toys. The
 * scenes (the knock, the choosing) will be built on top of it.
 * The light: light.js. How the files are made: scripts/guardians/README.md.
 */
import { WebGLRenderer, Scene, Color, PerspectiveCamera, LoadingManager, SRGBColorSpace, NoColorSpace, RepeatWrapping, Vector2, Vector3, Group, Mesh, Points, PlaneGeometry, BufferGeometry, BufferAttribute, MeshBasicMaterial, ShaderMaterial, AdditiveBlending, DoubleSide, HalfFloatType, DepthTexture, FloatType, WebGLRenderTarget, NoToneMapping, AnimationMixer, LoopOnce, LoopRepeat, Raycaster, Box3, Box3Helper, MathUtils, NearestFilter } from 'three';
import { weathered, atRest } from './weather.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { sceneOne } from './scene1.js';
import { playThings } from './toys.js';
import { U, SUN, baked, lit, makeSun, makeContact, loadAir, loadReflections } from './light.js';

const Q = new URLSearchParams(location.search), PHONE = matchMedia('(pointer: coarse)').matches || innerWidth < 820 || Q.has('lite'), L = PHONE ? '_l' : '', TAPS = PHONE ? 12 : 16, STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOOK = Q.has('look');   // ?look: no story, only the room to walk about in
const V = (x, y, z) => new Vector3(x, z, -y);   // the measures below are the model's own: x across, y into the room, z up
const { clamp, lerp, damp, smoothstep } = MathUtils;

// ------------------------------------------------------------------ the picture
const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }), PR = PHONE ? { min: .8, max: Math.min(devicePixelRatio, 1.75), now: Math.min(devicePixelRatio, 1.4) } : { min: .75, max: Math.min(devicePixelRatio, 1.6), now: Math.min(devicePixelRatio, 1.25) };
renderer.toneMapping = NoToneMapping; renderer.shadowMap.enabled = false; renderer.autoClear = true; renderer.info.autoReset = false; document.body.prepend(renderer.domElement);
renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!Q.has('lite')) { const u = new URL(location.href); u.searchParams.set('lite', '1'); location.replace(u); } });
const scene = new Scene(), camera = new PerspectiveCamera(40, 1, .03, 60); scene.background = new Color(.0012, .001, .0012);
const manager = new LoadingManager(), ktx = new KTX2Loader(manager).setTranscoderPath('./basis/').detectSupport(renderer), gltf = new GLTFLoader(manager).setKTX2Loader(ktx).setMeshoptDecoder(MeshoptDecoder);
const picture = (f, data, tile = true) => ktx.loadAsync(f).then((t) => { if (tile) t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = data ? NoColorSpace : SRGBColorSpace; t.anisotropy = PHONE ? 2 : 8; t.needsUpdate = true; return t; });

const rt = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: PHONE ? 2 : 4 }); rt.depthTexture = new DepthTexture(4, 4, FloatType); rt.depthTexture.minFilter = rt.depthTexture.magFilter = NearestFilter;
const composer = new EffectComposer(renderer, rt), bloom = new UnrealBloomPass(new Vector2(256, 256), .10, .5, 1.7);
const lens = new ShaderPass(new ShaderMaterial({
	uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, uPx: { value: new Vector2() }, uNF: { value: new Vector2(.03, 60) }, uFocus: { value: 4 }, uAp: { value: 0 }, uTime: U.uTime, toneMappingExposure: { value: 1.1 }, uDark: { value: 0 }, uAsp: { value: 1 } },
	vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
	fragmentShader: /* glsl */`
		#include <tonemapping_pars_fragment>
		uniform sampler2D tDiffuse, tDepth; uniform vec2 uPx, uNF; uniform float uFocus, uAp, uTime, uDark, uAsp; varying vec2 v;
		float dist(vec2 u) { float z = texture2D(tDepth, u).r * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)); }
		float coc(float d) { return clamp(uAp * (d - uFocus) / d, -.016, .016); }   // part of the picture's height
		float n1(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
		void main() {
			float d0 = dist(v), c0 = coc(d0), a = n1(gl_FragCoord.xy) * 6.2832; vec3 s = texture2D(tDiffuse, v).rgb; s = min(s, vec3(40.)); float w = 1.; float R = max(abs(c0), .006 * step(.00005, uAp));
			for (int i = 0; i < ${PHONE ? 14 : 30}; i++) {
				float r = sqrt((float(i) + .5) / ${PHONE ? 14 : 30}.) * R, t = a + float(i) * 2.39996; vec2 u = v + vec2(cos(t) / uAsp, sin(t)) * r; float d = dist(u), c = abs(coc(d));
				if (d > d0) c = min(c, abs(c0) * 1.6);          // what lies behind does not spill over an edge that is sharp
				float k = smoothstep(r - .0012, r + .0004, c); s += min(texture2D(tDiffuse, u).rgb, vec3(40.)) * k; w += k;
			}
			vec3 c = s / w; c = AgXToneMapping(c); c = max(c, 0.);
			c = mix(c * 12.92, 1.055 * pow(max(c, 1e-6), vec3(1. / 2.4)) - .055, step(.0031308, c));
			c = clamp(c, 0., 1.); c += (c * c * (3. - 2. * c) - c) * .40;                   // the film's contrast
			 float l = dot(c, vec3(.299, .587, .114)); c = l + (c - l) * mix(.72, 1.02, smoothstep(.02, .30, l)); c += clamp(1. - l * 2.6, 0., 1.) * vec3(-.004, .003, .010);
			vec2 q = v - .5; c *= 1. - .55 * clamp(q.x * q.x * 1.15 + q.y * q.y * 1.5 - .10, 0., 1.);
			c += (fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 91.7, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .034; gl_FragColor = vec4(c * (1. - uDark), 1.);
		}` }));
composer.addPass(new RenderPass(scene, camera)); if (!Q.has('nobloom')) composer.addPass(bloom); composer.addPass(lens);
function size() { const w = innerWidth, h = innerHeight; camera.aspect = w / h; renderer.setPixelRatio(PR.now); renderer.setSize(w, h); composer.setPixelRatio(PR.now); composer.setSize(w, h); lens.uniforms.uAsp.value = w / h; lens.uniforms.uPx.value.set(1 / (w * PR.now), 1 / (h * PR.now)); }
addEventListener('resize', size); size();

// ------------------------------------------------------------------ where the camera can be
// [stands at, looks at, lens (mm on a 36 mm film), f-number]
const VIEWS = {
	out: [V(-1.15, -11.2, 3.15), V(0, 1, 1.80), 36, .9], room: [V(-.35, -2.75, 1.55), V(.02, 2.2, 1.02), 24, .7], noor: [V(.22, .42, .50), V(-.50, 1.66, .34), 34, 1.1], toys: [V(.80, .55, .62), V(.52, 1.98, .12), 30, 1.2],
	train: [V(.72, -.12, .46), V(1.36, .82, .05), 32, 1.4], box: [V(-1.42, 1.02, .52), V(-.94, 2.72, .18), 27, 1.2], door: [V(-.10, .72, .86), V(-2.5, 1.36, .94), 27, .9], desk: [V(.55, .42, 1.20), V(2.38, 1.80, 1.04), 27, .8], mantel: [V(.35, 1.85, 1.25), V(.66, 3.66, 1.08), 34, .6], crayon: [V(.50, -.10, .26), V(-.20, 1.10, .15), 28, 1.2], lamp: [V(-1.05, 1.55, .95), V(-2.25, 2.42, .78), 34, .9]
};
const cam = { view: 'out', pos: VIEWS.out[0].clone(), at: VIEWS.out[1].clone(), mm: 36, ap: 0, yaw: 0, pitch: 0, ty: 0, tp: 0, zoom: 1, tz: 1, t: 1, T: 1, from: null };
function go(name, secs = 2.6) { if (!VIEWS[name]) return; const v = VIEWS[name]; cam.from = { pos: cam.pos.clone(), at: cam.at.clone(), mm: cam.mm }; cam.to = v; cam.view = name; cam.t = 0; cam.T = secs; cam.ty = cam.tp = 0; cam.tz = 1; document.body.classList.toggle('near', name !== 'room' && name !== 'out'); }
const ease = (x) => x * x * x * (x * (x * 6 - 15) + 10), tmp = new Vector3(), tmp2 = new Vector3();
function moveCamera(dt, time) {
	if (cam.t < 1) { cam.t = Math.min(1, cam.t + dt / cam.T); const k = ease(cam.t), f = cam.from, [p, a, mm] = cam.to; cam.pos.lerpVectors(f.pos, p, k); cam.at.lerpVectors(f.at, a, k); cam.mm = lerp(f.mm, mm, k); }
	cam.yaw = damp(cam.yaw, cam.ty, 5, dt); cam.pitch = damp(cam.pitch, cam.tp, 5, dt); cam.zoom = damp(cam.zoom, cam.tz, 5, dt);
	const breathe = STILL ? 0 : 1, sw = cam.view === 'out' ? .05 : .012; camera.position.copy(cam.pos); camera.position.x += Math.sin(time * .23) * sw * breathe; camera.position.y += Math.sin(time * .31) * sw * .6 * breathe;
	tmp.copy(cam.at).sub(cam.pos); const d = tmp.length(), y = Math.atan2(tmp.x, -tmp.z) + cam.yaw, p = Math.asin(tmp.y / d) + cam.pitch; tmp2.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)); camera.lookAt(tmp.copy(camera.position).add(tmp2));
	// a phone held upright sees less of the width, and more above and below
	const hf = 2 * Math.atan(18 / cam.mm), a = camera.aspect; let vf = 2 * Math.atan(Math.tan(hf / 2) / Math.max(a, .001)); vf = a > 1.78 ? vf : Math.min(vf, a < 1 ? lerp(1.0, .82, clamp((cam.mm - 24) / 12, 0, 1)) : vf); vf = clamp(vf, .30, 1.25); if (cam.view === 'out' && a < 1) vf = 1.1; camera.fov = MathUtils.radToDeg(vf) * cam.zoom; camera.updateProjectionMatrix();
	const A = lens.uniforms, f = cam.mm / 1000, N = cam.to ? cam.to[3] : .9; A.uFocus.value = damp(A.uFocus.value, d, 6, dt); const s = Math.max(A.uFocus.value, .2); A.uAp.value = Q.has('nodof') ? 0 : (f / N) * f / (s - f) / .036 * camera.aspect * .5;
}

// ------------------------------------------------------------------ the house
const world = new Group(); scene.add(world); const things_ = {}, things = things_, glow = { shade: { value: new Color(1, .16, .06).multiplyScalar(.55) }, bulb: { value: new Color(1, .72, .38).multiplyScalar(14) }, ember: { value: new Color(1, .22, .03).multiplyScalar(5) } };
const TEX = { mah: ['mahogany', 'mahogany', 1, 1], floor: ['floor', 'floor', 1, .7], oak: ['oak', 'oak', 1, .5], walnut: ['walnut', 'walnut', 1, .5], trim: ['creampaint', 'painted', 0, .35], plaster: ['creampaint'], paper: ['wallpaper', 'wallpaper', 0, .6], redpaint: ['redpaint', 'painted', 0, .5], shingle: ['shingle', 'shingle', 0, 1], rug: ['rug', 'rug', 0, 1], quilt: ['quilt', 'quilt', 0, 1], cream: ['cream', 'cloth', 0, 1], ochre: ['ochre', 'cloth', 0, 1], red: ['red', 'cloth', 0, 1], lace: ['lace'] };
for (const n of ['draw1', 'draw2', 'draw3', 'draw4', 'colouring', 'pic1', 'pic2', 'pic3', 'clock', 'globe']) TEX[n] = [n];
// wallpaper that has come off the wall: [wall 0 back 1 left 2 right, along it, top, width, length]. uTorn 0: as new, 1: twenty-two years on
const TEARS = [[0, -2.12, 2.24, .36, .84], [0, -.30, 2.22, .30, 1.02], [0, -.86, 2.24, .24, .50], [0, 1.30, 2.22, .22, .72], [0, -1.62, .98, .42, .30], [1, .42, 2.24, .40, .96], [1, 2.42, 2.24, .30, .56], [1, 3.36, 2.24, .34, 1.02], [2, 3.25, 2.24, .36, .90], [2, .42, 2.20, .34, 1.10]]; things_.tears = TEARS; things_.torn = { value: 0 }; things_.mad = { value: null }; things_.madK = { value: 0 };   // mad: the black paint she put over it, madK: 1 once it is there
function tearable(m) {
	const f0 = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => { f0(s, r); s.uniforms.uTorn = things_.torn; s.uniforms.uMad = things_.mad; s.uniforms.uMadK = things_.madK; s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
		uniform float uTorn, uMadK; uniform sampler2D uMad; float tH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float tN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(tH(i), tH(i + vec2(1., 0.)), f.x), mix(tH(i + vec2(0., 1.)), tH(i + 1.), f.x), f.y); }
		float tF(vec2 p) { return tN(p) * .55 + tN(p * 2.7) * .28 + tN(p * 7.3) * .17; }
		float tear(vec2 q, float w) { float d = 9.; vec2 n = vec2(tF(q * vec2(9., 5.)) - .5, tF(q.yx * vec2(8., 13.) + 7.) - .5); vec4 T[${TEARS.length}]; float W[${TEARS.length}]; ${TEARS.map((t, i) => `T[${i}] = vec4(${t.slice(1).map((x) => x.toFixed(3)).join()}); W[${i}] = ${t[0]}.;`).join(' ')}
			for (int i = 0; i < ${TEARS.length}; i++) { if (abs(W[i] - w) > .5) continue; vec4 t = T[i]; float down = (t.y - q.y) / t.w, nar = mix(1., .62, clamp(down, 0., 1.)); d = min(d, max(abs(q.x + n.x * .10 - t.x) - t.z * .5 * nar, max(q.y - t.y, t.y - t.w - q.y + n.y * .10))); }
			return min(d, (tF(q * vec2(3.1, 2.3) + w * 9.) < .235 ? -.01 : .05)); }`).replace('float roughnessFactor = clamp(vC.a, .08, 1.);', `float mk = 0.; if (uTorn > .01) { vec3 aw = abs(normalize(vWN)); float w = aw.z > .6 ? 0. : vWP.x < 0. ? 1. : 2.; vec2 q = w < .5 ? vec2(vWP.x, vWP.y) : vec2(-vWP.z, vWP.y); if (vWP.z < -.02 && aw.y < .5) {
			float d = tear(q, w), d2 = tear(q + vec2(.006, .012), w), st = tF(q * 2.2 + 3.), damp_ = smoothstep(.52, .74, tF(q * vec2(1.7, .8) + 11.)) * .55; vec3 pap = diffuseColor.rgb * mix(vec3(1.), vec3(.74, .62, .46), .45 + .4 * st) * (1. - damp_ * .5);
			vec3 wall = mix(vec3(.30, .25, .19), vec3(.17, .135, .10), tF(q * vec2(11., 7.))) * (.72 + .4 * tN(q * 60.)); wall = mix(wall, vec3(.40, .35, .27), step(.62, tN(q * vec2(30., 16.))) * .35); vec3 core = vec3(.60, .53, .41) * (.85 + .3 * tN(q * 90.));
			vec3 c = d > .009 ? pap : d > 0. ? core : wall * (d2 > 0. ? .45 : 1.); diffuseColor.rgb = mix(diffuseColor.rgb, c, uTorn);
			if (uMadK > .01) { vec2 m = w < .5 ? vec2((q.x + 2.5) / 5., (2.42 - q.y) / 5.) : vec2((q.x + .12) / 8. + (w > 1.5 ? .5 : 0.), .5 + (2.42 - q.y) / 5.); mk = texture2D(uMad, m).r; mk = smoothstep(.26, .60, mk + (tN(q * vec2(230., 170.)) - .5) * .30 * step(.02, mk)) * uMadK; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.011, .010, .011) * (.7 + .6 * tN(q * vec2(90., 90.))), mk * .97); } } }
			float roughnessFactor = mix(clamp(vC.a, .08, 1.), .34, mk);`); }; m.customProgramCacheKey = () => key() + 'torn';
}
const texs = {}, texture = (n) => { const o = texs[n]; if (o && o.isTexture) return o; if (o) return null; texs[n] = picture(`./tex${L}/${n}.ktx2`).then((t) => (texs[n] = t)).catch(() => { setTimeout(() => { texs[n] = undefined; }, 1500); }); return null; };   // (one that did not come is asked for again)
async function house() {
	const need = new Map(), P = (n, data) => { const k = n + (data ? '_nr' : ''); if (!need.has(k)) need.set(k, picture(`./tex${L}/${k}.ktx2`, data).then((t) => { if (!data) texs[k] = t; return t; })); return need.get(k); };
	const file = gltf.loadAsync(`./models${L}/room.glb`), lm = Object.entries({ tAd: 'A_day', tBd: 'B_day', tCd: 'C_day', tAw: 'A_warm', tBw: 'B_warm' }).map(([u, f]) => picture(`./lm${L}/${f}.ktx2`, true, false).then((t) => { t.anisotropy = 1; U[u].value = t; }));
	for (const v of Object.values(TEX)) { P(v[0]); if (v[1]) P(v[1], true); }
	const g = await file, mats = {}, wind = { value: 0 }; things.wind = wind; await Promise.all([...lm, ...need.values()]);
	const casters = [];
	for (const o of [...g.scene.children]) world.add(o); world.updateMatrixWorld(true);
	const all = []; world.traverse((o) => o.isMesh && all.push(o));
	for (const o of all) {
		const [key, atlas] = o.material.name.split('|'), thin = key.endsWith('_thin'), k = key.replace('_thin', '');
		if (k === 'evening') { o.material = new MeshBasicMaterial({ color: new Color(1, .74, .44).multiplyScalar(2), side: DoubleSide }); things.evening = o; continue; }
		const front2 = o.parent.name.startsWith('Facade'), id = o.material.name + (front2 ? '|front' : '');
		if (!mats[id]) {
			const t = TEX[k], a = { atlas, front2, thin: thin ? (k === 'lace' ? .5 : .16) : 0, metal: k === 'metal', alpha: k === 'lace' || k === 'glass', opacity: k === 'glass' ? .07 : 0, glow: glow[k] };
			if (t) { a.map = await P(t[0]); if (t[1]) a.nr = await P(t[1], true); a.rmap = !!t[2]; a.relief = t[3]; }
			if (k === 'clock') { things.clock = { value: a.map, six: a.map, five: await P('clock555') }; a.uniforms = { tMap: things.clock }; }
			if (/^pic\d$/.test(k)) { things[k] = { value: a.map }; a.uniforms = { tMap: things[k] }; }   // (what hangs in the frames changes as she grows up)
			if (thin) { a.uniforms = { uWind: wind }; a.vpars = 'uniform float uWind;'; a.vert = `{ vec3 w = (modelMatrix * vec4(position, 1.)).xyz; float k = smoothstep(2.25, ${k === 'lace' ? '.9' : '.2'}, w.y); transformed.x -= ${k === 'lace' ? '.030' : '.010'} * k * (.6 + .6 * sin(uWind * .9 + w.z * 2.2) + .25 * sin(uWind * 2.3 + w.z * 7. + w.y * 2.)); }`; }
			mats[id] = baked(a, TAPS); if (k === 'paper' && !front2) tearable(mats[id]); if ((atlas === 'C' && k !== 'walnut') || k === 'shingle') weathered(mats[id], k, front2);
		}
		if (front2) atRest(o); o.material = mats[id]; if (k === 'lace') o.renderOrder = 3; if (k === 'glass') o.renderOrder = 4;
		let own = o; while (own.parent !== world) own = own.parent; if (own !== o) things[own.name] = own;
		if (PHONE && k === 'lace') { /* (too fine for a phone's shadow) */ } else if (atlas !== 'C' && k !== 'glass') casters.push([o, k === 'lace' ? await P('lace') : null]); else if (/walnut|shingle/.test(k) === false && k !== 'glass') casters.push([o, null]);
	}
	things.casters = casters;
	// the dark room round the table, and the two flames
	const far = new Mesh(new PlaneGeometry(44, 19.2), new MeshBasicMaterial({ map: await picture(`./tex${L}/backdrop.ktx2`, false, false) })); far.material.map.repeat.set(1, -1); far.material.map.offset.set(0, 1); far.position.set(0, 6.6, -17); scene.add(far); things.far = far;
	const ft = await picture(`./tex${L}/flame.ktx2`, false, false); ft.wrapS = ft.wrapT = RepeatWrapping; things.fire = { value: 1 };
	for (const [x0, x1, y, z0, z1, s] of [[.42, .82, 3.71, .07, .43, 0], [.5, .8, 3.67, .07, .33, 7]]) {
		const m = new Mesh(new PlaneGeometry(x1 - x0, z1 - z0), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { t: { value: ft }, uTime: U.uTime, uK: things.fire }, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform sampler2D t; uniform float uTime, uK; varying vec2 v; void main() { float h = v.y; vec2 u = v; u.x += (sin(h * 9. - uTime * 6.3 + ${s}.) * .035 + sin(h * 21. - uTime * 11. + ${s * 2}.) * .015) * h * h; u.y = h * (1.08 + .10 * sin(uTime * 7.1 + ${s}.) + .06 * sin(uTime * 13.7)); vec4 c = u.y > .99 || u.x < .01 || u.x > .99 ? vec4(0.) : texture2D(t, vec2(u.x, 1. - u.y)); gl_FragColor = vec4(c.rgb * vec3(1., .74, .46) * c.a * 3.2 * uK, 1.); }` }));
		m.position.copy(V((x0 + x1) / 2, y, (z0 + z1) / 2)); world.add(m);
	}
}

// ------------------------------------------------------------------ the air: beams through the window, and dust in them
function air() {
	const n = PHONE ? 9 : 18, y0 = 1.14, y1 = 2.26, pos = [], uv = [], idx = [], dir = SUN.clone().negate();
	for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * (i + .5) / n, b = i * 4; for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = V(2.44, y, 1.0 + 1.14 * v).addScaledVector(dir, u * 4.6); pos.push(p.x, p.y, p.z); uv.push(u, v); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3); }
	const sample = 'uniform highp sampler2D tSS, tSD; uniform mat4 uSunM; float sees(vec3 P) { vec3 s = (uSunM * vec4(P, 1.)).xyz * .5 + .5; if (s.x < 0. || s.y < 0. || s.x > 1. || s.y > 1.) return 0.; return step(s.z, min(texture2D(tSS, s.xy).r, texture2D(tSD, s.xy).r)); }';
	const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(idx);
	const beams = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { ...U, uK: { value: .0095 * 18 / n } }, vertexShader: 'varying vec2 v; varying vec3 w; void main() { v = uv; w = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: sample + /* glsl */`
		uniform float uTime, uK; uniform vec3 uSunC; varying vec2 v; varying vec3 w; float r(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
		void main() { float j = r(gl_FragCoord.xy), s = 0.; for (int i = 0; i < 3; i++) s += sees(w + vec3(0., (float(i) - 1. + j - .5) * .035, (j - .5) * .05)); float f = smoothstep(0., .04, v.x) * pow(max(1. - v.x, 0.), 1.2), m = .8 + .2 * sin(v.y * 31. + uTime * .11 + w.z * 5.) * sin(v.y * 13. - uTime * .07); gl_FragColor = vec4(vec3(1., .66, .34) * uK * s / 3. * f * m * (uSunC.r / 23.), 1.); }` })); beams.renderOrder = 6; beams.frustumCulled = false; world.add(beams); things.beams = beams;
	const N = PHONE ? 220 : 520, p = new Float32Array(N * 3), a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const q = V(2.35, lerp(1.16, 2.24, Math.random()), lerp(1.02, 2.1, Math.random())).addScaledVector(dir, Math.random() * 4.3); q.y = Math.max(q.y, .05); p.set([q.x, q.y, q.z], i * 3); a.set([Math.random() * 6.28, Math.random(), Math.random(), Math.random()], i * 4); }
	const d = new BufferGeometry(); d.setAttribute('position', new BufferAttribute(p, 3)); d.setAttribute('a', new BufferAttribute(a, 4));
	const dust = new Points(d, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { ...U, uH: { value: 800 } }, vertexShader: sample + /* glsl */`
		attribute vec4 a; uniform float uTime, uH; uniform vec3 uSunC; varying float k; void main() { vec3 q = position + .07 * vec3(sin(uTime * (.10 + .1 * a.y) + a.x), sin(uTime * (.08 + .1 * a.z) + a.x * 2.), cos(uTime * (.09 + .1 * a.w) + a.x)); q.y -= .0; vec4 m = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * m; float r = mix(.0016, .0042, a.y * a.y); gl_PointSize = clamp(r * uH / -m.z, 1.2, 9.); k = sees(q) * (.35 + .65 * a.z) * (.6 + .4 * sin(uTime * (.6 + a.w) + a.x * 3.)) * (uSunC.r / 23.) * smoothstep(.15, .5, -m.z); }`, fragmentShader: 'varying float k; void main() { float r = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1., .72, .42) * k * 1.1 * smoothstep(.5, .1, r), 1.); }' })); dust.frustumCulled = false; beams.userData.k = beams.material.uniforms.uK.value; dust.renderOrder = 7; world.add(dust); things.dust = dust;
}

// ------------------------------------------------------------------ Noor and her toys
const mixers = [], toys = {};
function join(o, gain) { o.traverse((c) => { if (!c.isMesh) return; c.layers.enable(1); c.frustumCulled = false; const m = c.material; if (m.map) m.map.anisotropy = 8; m.envMapIntensity = 1; lit(m, TAPS, gain); }); return o; }
async function people() {
	const get = (n) => gltf.loadAsync(`./models${L}/${n}.glb`), [noor, el, clown, monkey, train, book, props, hand] = await Promise.all(['noor', 'elephant', 'clown', 'monkey', 'train', 'book', 'props', 'hand'].map(get)); things.noorFile = noor; things.handFile = hand; things.propsFile = props; for (const n of ['pineapple', 'matchbox']) texture(n); await Promise.all(Object.values(texs));
	const put = (name, o, x, y, z, turn, tip = 0, s = 1) => { const g = new Group(); g.add(o); g.position.copy(V(x, y, z)); g.rotation.set(tip, turn, 0, 'YXZ'); g.scale.setScalar(s); world.add(join(g)); toys[name] = g; return g; };
	put('elephant', el.scene, .62, 1.62, .0125, -.55, 0, .148); const mx = new AnimationMixer(el.scene); mixers.push(mx); toys.elephant.userData.clips = Object.fromEntries(el.animations.map((c) => [c.name, mx.clipAction(c)])); toys.elephant.userData.mx = mx;
	put('clown', clown.scene, -.36, 2.60, .0, .12, -.11); put('monkey', monkey.scene, 1.00, 1.86, .012, -.45);
	put('book', book.scene, .28, 2.10, .012, .12);
	const t = new Group(), part = (n) => train.scene.children.find((o) => o.name.startsWith(n)), eng = part('Engine'), car = part('Carriage'), car2 = car.clone(true); eng.position.x = 0; car.position.x = -.135; car2.position.x = -.262; t.add(eng, car, car2); things.train = [eng, car, car2]; put('train', t, 1.42, .74, .0, 2.75, 0, 1.12);
	t.traverse((o) => { if (o.isMesh) { o.material.roughness = .32; o.material.side = DoubleSide; } }); toys.train.userData.wheels = []; t.traverse((o) => /Wheel/.test(o.name) && !o.isMesh ? toys.train.userData.wheels.push(o) : /Wheel/.test(o.name) && !/Wheel/.test(o.parent.name) && toys.train.userData.wheels.push(o));
	things.book = book.scene; book.scene.traverse((o) => { if (o.isMesh) { o.material.alphaTest = .5; o.material.transparent = false; o.material.side = DoubleSide; o.material.depthWrite = true; } });
}

// ------------------------------------------------------------------ what a touch does
const live = { lamp: 1, tlamp: 1, open: 0, topen: 0, lid: 0, tlid: 0, book: 1, tbook: 1, train: 0, look: 0, tlook: 0, hop: {} };
const touch = {
	elephant() { const c = toys.elephant.userData.clips, mx = toys.elephant.userData.mx; mx.stopAllAction(); const once = (a) => { a.reset(); a.setLoop(LoopOnce, 1); a.clampWhenFinished = true; return a; }; once(c.Wind).play(); live.drum = 0; live.drumAt = [2, 2 + .8 * 7, 2 + .8 * 7 + 4]; },
	train() { if (live.train <= 0) live.train = 5; }, book() { live.tbook = live.tbook ? 0 : 1; }, clown() { live.hop.clown = 1; }, monkey() { live.hop.monkey = 1; }, noor() { live.tlook = 1; live.lookFor = 4; },
	lamp() { live.tlamp = live.tlamp ? 0 : 1; }, box() { live.tlid = live.tlid ? 0 : 1; }
};
const SPOTS = [   // [view, touch, box in the model's measures]
	['noor', 'noor', [-.85, 1.2, 0], [.02, 2.0, .66]], ['toys', 'elephant', [.45, 1.48, 0], [.80, 1.78, .24]], ['toys', 'monkey', [.84, 1.68, 0], [1.18, 2.02, .29]], ['box', 'clown', [-.48, 2.48, 0], [-.22, 2.74, .38]], ['toys', 'book', [.09, 1.95, 0], [.47, 2.25, .24]], ['train', 'train', [1.1, .55, 0], [1.75, .95, .16]],
	['box', 'box', [-1.66, 2.5, 0], [-.94, 3.02, .30]], ['door', null, [-2.56, .60, 0], [-2.4, 1.70, 2.1]], ['desk', null, [1.88, .99, .3], [2.6, 2.41, 2.2]], ['mantel', null, [-.05, 3.35, 0], [1.3, 3.8, 2.0]], ['lamp', 'lamp', [-2.5, 2.10, .55], [-2.0, 2.6, 1.05]], ['crayon', null, [-.7, .3, 0], [.6, 1.3, .06]]
].map(([v, t, a, b]) => ({ v, t, box: new Box3().setFromPoints([V(...a), V(...b)]) }));
const ray = new Raycaster(), nd = new Vector2();
function spotAt(x, y) { nd.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(nd, camera); let best = null, bd = 1e9; for (const s of SPOTS) { const p = ray.ray.intersectBox(s.box, tmp); if (p) { const d = p.distanceTo(ray.ray.origin) + (s.v === 'crayon' ? .4 : 0); if (d < bd && d > .02) { bd = d; best = s; } } } return best; }
function openHouse() { if (live.topen) return; live.topen = 1; document.body.classList.add('open'); setTimeout(() => go('room', 5.2), 700); setTimeout(() => document.body.classList.add('in'), 5600); }
let down = null; const pts = new Map(), cv = renderer.domElement; if (LOOK) {
cv.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); down = { x: e.clientX, y: e.clientY, ty: cam.ty, tp: cam.tp, moved: 0, d: pts.size > 1 ? gap() : 0, z: cam.tz }; cv.setPointerCapture(e.pointerId); });
var gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
cv.addEventListener('pointermove', (e) => {
	if (!down) { cv.style.cursor = !live.topen ? 'pointer' : spotAt(e.clientX, e.clientY) ? 'pointer' : 'grab'; return; } pts.set(e.pointerId, [e.clientX, e.clientY]);
	if (pts.size > 1) { cam.tz = clamp(down.z * down.d / Math.max(gap(), 1), .55, 1.1); down.moved = 99; return; }
	const dx = e.clientX - down.x, dy = e.clientY - down.y; down.moved = Math.max(down.moved, Math.hypot(dx, dy)); if (!live.topen) { if (Math.abs(dx) + Math.abs(dy) > 60) openHouse(); return; }
	const k = MathUtils.degToRad(camera.fov) / innerHeight, m = cam.view === 'room' ? [.62, .3] : [.5, .35]; cam.ty = clamp(down.ty - dx * k, -m[0], m[0]); cam.tp = clamp(down.tp + dy * k, -m[1], m[1]);
});
var up = (e) => { pts.delete(e.pointerId); if (!down) return; const t = down; if (!pts.size) down = null; if (t.moved > 8) return; if (!live.topen) return openHouse(); const s = spotAt(e.clientX, e.clientY); if (!s) return; if (cam.view === s.v) { if (s.t) touch[s.t](); } else { go(s.v); if (s.t && s.t !== 'lamp' && s.t !== 'box') setTimeout(() => touch[s.t](), 2200); } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); down = null; });
addEventListener('wheel', (e) => { if (!live.topen) return openHouse(); cam.tz = clamp(cam.tz * Math.exp(e.deltaY * .0009), .55, 1.1); }, { passive: true });
}
const back = () => { if (cam.view !== 'room' && live.topen) go('room'); }; document.getElementById('back').addEventListener('click', back); if (LOOK) addEventListener('keydown', (e) => { if (e.key === 'Escape') back(); if ((e.key === 'Enter' || e.key === ' ') && !live.topen) openHouse(); });

const turn = (b, x, y, z) => { if (!b) return; b.quaternion.copy(b.userData.q); b.rotateX(x); b.rotateY(y); b.rotateZ(z); };
let sun = null, contact = null;
function act(dt, t) {
	U.uTime.value = t; things.wind.value = t; const L_ = live;
	// the fire is never still; the lamp hardly moves
	const f = .86 + .10 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + .06 * Math.sin(t * 17.7); L_.lamp = damp(L_.lamp, L_.tlamp, 9, dt); const w = f * .35 + L_.lamp * .65; U.uWarm.value.setRGB(w, w, w); glow.shade.value.setRGB(1, .16, .06).multiplyScalar(.55 * L_.lamp); glow.bulb.value.setRGB(1, .72, .38).multiplyScalar(14 * L_.lamp); glow.ember.value.setRGB(1, .22, .03).multiplyScalar(5 * f); things.fire.value = f;
	// the front of the house
	if (!story) L_.open = Math.min(L_.topen, L_.open + dt / 4.2); const o = ease(L_.open), A = 104 * Math.PI / 180 * (1 - o); things.FacadeL.rotation.y = A; things.FacadeR.rotation.y = -A * (1 - .04 * Math.sin(o * Math.PI)); for (const [n, k] of [['FacadeL', 1], ['FacadeR', -1]]) { const g = things[n]; g.userData.x ??= g.position.x; g.position.x = g.userData.x + .075 * k * (1 - o); } U.uOpen.value = o; things.evening.visible = o > .3;
	L_.lid = damp(L_.lid, L_.tlid, 4, dt); things.ToyBoxLid.rotation.x = -1.75 * L_.lid;
	const B = null, br = 0; L_.lookFor -= dt; if (L_.lookFor < 0) L_.tlook = 0; L_.look = damp(L_.look, L_.tlook, 3, dt); if (B && !STILL) { turn(B.chest, br * .010, 0, 0); turn(B.neck, -br * .006 - .10 * L_.look, .10 * L_.look, 0); turn(B.head, Math.sin(t * .37) * .025 - .16 * L_.look, Math.sin(t * .29) * .03 + .22 * L_.look, Math.sin(t * .23) * .015); }
	if (L_.drumAt) { const c = toys.elephant.userData.clips; L_.drum += dt; if (L_.drum > L_.drumAt[0] && L_.drum < L_.drumAt[1] && !c.Drum.isRunning()) { toys.elephant.userData.mx.stopAllAction(); c.Drum.reset().setLoop(LoopRepeat, Infinity).play(); } if (L_.drum > L_.drumAt[1] && !L_.rd) { L_.rd = 1; toys.elephant.userData.mx.stopAllAction(); const r = c.RunDown.reset(); r.setLoop(LoopOnce, 1); r.clampWhenFinished = true; r.play(); } if (L_.drum > L_.drumAt[2]) { L_.drumAt = null; L_.rd = 0; } }
	for (const m of mixers) m.update(dt);
	if (L_.train > 0) { L_.train -= dt; const g = toys.train, u = 1 - Math.max(L_.train, 0) / 5, s = Math.sin(u * Math.PI) * .30, d = s - (g.userData.s || 0); g.userData.s = s; g.position.copy(V(1.42, .74, 0)).addScaledVector(tmp.set(Math.cos(2.75), 0, -Math.sin(2.75)), s); for (const q of g.userData.wheels) q.rotation.z -= d / .017; }
	L_.book = damp(L_.book, L_.tbook, 3.2, dt); if (LOOK && things.shelf) things.shelf.book(L_.book, 0);
	for (const n of ['clown', 'monkey']) if (L_.hop[n] > 0) { L_.hop[n] = Math.max(0, L_.hop[n] - dt / 1.1); const k = L_.hop[n], s = Math.sin(k * 22) * k * .10; toys[n].rotation.z = s; toys[n].scale.set(1 + Math.abs(s) * .25, 1 - Math.abs(s) * .35, 1 + Math.abs(s) * .25); }
}
let story = null;
/** the scene's camera: [place, what it looks at, lens, f-number] for a wide picture; an upright phone sees a little more above and below */
function aimCamera(c, dt, t) {
	if (window.__cam) { const k = window.__cam; c.p.set(k[0], k[1], k[2]); c.a.set(k[3], k[4], k[5]); c.mm = k[6]; }   // (a test looks from somewhere else)
	const a = camera.aspect, k = STILL ? 0 : 1, d = c.p.distanceTo(c.a), s = Math.min(d, 2) * .0035; camera.position.copy(c.p); camera.position.x += Math.sin(t * .31) * s * k; camera.position.y += Math.sin(t * .43 + 1) * s * .7 * k; camera.lookAt(c.a);
	const hf = 2 * Math.atan(18 / c.mm), base = 2 * Math.atan(Math.tan(hf / 2) / 1.78); let vf = a >= 1.78 ? base : 2 * Math.atan(Math.tan(hf / 2) / a); if (a < 1.78) vf = Math.min(vf, base * (c.tall || 1.75)); camera.fov = MathUtils.radToDeg(clamp(vf, .1, 1.45)); camera.updateProjectionMatrix(); const A = lens.uniforms, f = c.mm / 1000, z = c.f ? c.focus.dot(camera.getWorldDirection(tmp2)) - camera.position.dot(tmp2) : d, fd = things.fd = dt && c.f ? damp(things.fd ?? d, z, 5, dt) : c.f ? z : d; A.uFocus.value = fd; A.uAp.value = Q.has('nodof') ? 0 : Math.min((f / c.n) * f / (Math.max(fd, .25) - f) / .036 * 1.78 * .5, .05);
}
function draw(dt, t) { act(dt, t); if (story) story.run(dt, t); else moveCamera(dt, t); if (things.before) things.before(); if (things.dust) things.dust.material.uniforms.uH.value = innerHeight * PR.now / (2 * Math.tan(MathUtils.degToRad(camera.fov) / 2)); if (sun && (!things.lastSun || t - things.lastSun > (PHONE ? .06 : .03) || dt === 0)) { things.lastSun = t; sun.moving(scene); contact(scene); } renderer.info.reset(); lens.uniforms.tDepth.value = composer.readBuffer.depthTexture; lens.uniforms.uDark.value = things.night ?? damp(lens.uniforms.uDark.value, things.ready ? 0 : 1, 2.2, dt); composer.render(dt); }

// as sharp as the machine can draw it
let slow = 0, fast = 0, last = 0; function tune(ms) { slow = ms > 24 ? slow + 1 : Math.max(0, slow - 1); fast = ms < 13 ? fast + 1 : 0; let to = PR.now; if (slow > 24) { to = Math.max(PR.min, PR.now * .86); slow = 0; } if (fast > 240) { to = Math.min(PR.max, PR.now * 1.12); fast = 0; } if (Math.abs(to - PR.now) > .03) { PR.now = to; size(); } }

const bar = document.getElementById('key'); let shown = 0; manager.onProgress = (_, a, b) => { shown = Math.max(shown, a / Math.max(b, 62)); bar.style.setProperty('--k', Math.min(1, shown)); };
async function start() {
	const [env] = await Promise.all([loadReflections(renderer, './lm/env.png'), loadAir('./lm/probes.bin'), house(), people()]); scene.environment = env; air(); if (!LOOK) { story = sceneOne({ things, toys, live, camera, world, TAPS, PHONE, STILL, noor: things.noorFile, props: things.propsFile.scene, texture, aimCamera, canvas: cv, data: (n, plain) => picture(`./tex${L}/${n}.ktx2`, plain), dark: (v) => { things.night = v; }, sun: () => sun, renderer, scene, lens: () => lens }); things.more = Promise.all([gltf.loadAsync(`./models${L}/noor15.glb`), gltf.loadAsync(`./models${L}/props2.glb`), ...['monkey15', 'elephant15', 'clown15', 'train15', 'book15'].map((n) => gltf.loadAsync(`./models${L}/${n}.glb`))]).then(([a, b, ape, el, cl, tr, bk]) => { story.second(a, b.scene, { ape, el, cl, tr, bk }); return Promise.all(['noor22', 'props3'].map((n) => gltf.loadAsync(`./models${L}/${n}.glb`))); }).then(([n, q]) => { story.third(n, q.scene); }); things.last = things.more.then(() => story.picked).then((toy) => { if (!['clown', 'monkey'].includes(toy)) return null; const get4 = () => Promise.all(['noor30', toy + '30'].map((n) => gltf.loadAsync(`./models${L}/${n}.glb`))); return get4().catch(() => new Promise((r) => setTimeout(r, 4000)).then(get4)).then(([n, c]) => { story.fourth(n, c); }).catch((e) => console.warn('scene four did not come: the story ends after scene three', e)); }); document.body.classList.add('story'); }
	world.updateMatrixWorld(true); sun = makeSun(renderer, PHONE ? 1536 : 2048); contact = makeContact(renderer); sun.house(things.casters);
	if (Q.has('hold') || /^[234]$/.test(Q.get('scene'))) await things.more; if (Q.get('scene') === '4') await things.last;
	act(0, 0); if (story) story.run(0, 0); else go('out', .01); await renderer.compileAsync(scene, camera); things.ready = !0; bar.style.setProperty('--k', 1); document.body.classList.add('ready');
	document.getElementById('begin').addEventListener('click', () => { if (story && story.T.i < 0) { document.getElementById('begin').blur(); story.begin(); } }); document.getElementById('again').addEventListener('click', () => location.reload());
	if (Q.has('hold')) { things.held = true; return; }
	const loop = (now) => { requestAnimationFrame(loop); if (document.hidden) { last = now; return; } const ms = now - last; last = now; if (ms < 250) tune(ms); draw(Math.min(ms / 1000, .05), now / 1000); }; requestAnimationFrame((n) => { last = n; loop(n); });
}
// for tests: ?hold stops the clock; __room.shot('noor') puts the camera there and draws one picture
window.__room = { get story() { return story; }, things, toys, live, cam, U, VIEWS, renderer, scene, camera, lens, bloom, go, touch, draw, shot(view, t = 3, o = 1) { live.open = live.topen = o; const v = VIEWS[view]; cam.view = view; cam.to = v; cam.t = 1; cam.pos.copy(v[0]); cam.at.copy(v[1]); cam.mm = v[2]; cam.yaw = cam.ty; cam.pitch = cam.tp; lens.uniforms.uFocus.value = v[0].distanceTo(v[1]); lens.uniforms.uDark.value = 0; draw(0, t); return renderer.info.render; } };
start();
