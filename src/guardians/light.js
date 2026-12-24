/*
 * THE LIGHT OF THE DOLLHOUSE
 * --------------------------
 * What never changes was worked out beforehand (scripts/guardians/bake.py) in two
 * layers that can be turned up and down apart from each other:
 *   day    the window's sky, the lamp over the table, and the sun after its first bounce
 *   warm   the bedside lamp and the fire
 * The sun itself is drawn live, through the window, so that whoever moves in the
 * room throws a shadow. Whoever moves takes the baked light from a lattice of
 * points in the air (six sides each), so Noor and her toys belong to the room.
 */
import { Vector2, Vector3, Matrix4, OrthographicCamera, WebGLRenderTarget, DepthTexture, FloatType, NearestFilter, Data3DTexture, RGBAFormat, HalfFloatType, LinearFilter, ClampToEdgeWrapping, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, Scene, DoubleSide, FrontSide, Mesh, PlaneGeometry, DataTexture, EquirectangularReflectionMapping, PMREMGenerator, Color, NoBlending } from 'three';

export const SUN = new Vector3(1, .42, -.10).normalize();          // towards the sun
const PROBES = [8, 8, 6];
export const U = {
	uDay: { value: new Color(1, 1, 1) }, uWarm: { value: new Color(1, 1, 1) }, uSunC: { value: new Color(1, .60, .28).multiplyScalar(23) }, uSunM: { value: new Matrix4() }, uSunS: { value: new Vector2(1, 1) },
	uPt: { value: [new Vector3(0, -9, 0), new Vector3(0, -9, 0)] }, uPtC: { value: [new Color(0, 0, 0), new Color(0, 0, 0)] },
	tSS: { value: null }, tSD: { value: null }, tCt: { value: null }, tPD: { value: null }, tPW: { value: null }, uTime: { value: 0 }, uFar: { value: 1 },
	tAd: { value: null }, tBd: { value: null }, tCd: { value: null }, uOpen: { value: 0 }, tAw: { value: null }, tBw: { value: null }
};

const PARS = (taps) => /* glsl */`
	uniform vec3 uDay, uWarm, uSunC, uPt[2], uPtC[2]; uniform mat4 uSunM; uniform vec2 uSunS; uniform highp sampler2D tSS, tSD; uniform sampler2D tCt; uniform float uTime, uFar;
	varying vec3 vWP;
	#ifndef SOFT
	#define SOFT(x) 1.
	#endif
	#ifndef BIAS
	#define BIAS .004
	#endif
	const vec3 SUN = vec3(${SUN.toArray().map((x) => x.toFixed(6)).join()});
	float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
	float depthAt(vec2 u) { return min(texture2D(tSS, u).r, texture2D(tSD, u).r); }
	// the sun: how much of its disc is seen from here (sharp near what blocks it, soft far away)
	float sunAt(vec3 P) {
		vec3 s = (uSunM * vec4(P, 1.)).xyz * .5 + .5; if (s.x < .004 || s.y < .004 || s.x > .996 || s.y > .996 || s.z > 1.) return 0.;
		float a = ign(gl_FragCoord.xy) * 6.2832, zb = 0., n = 0.; vec2 k = 1. / uSunS;
		for (int i = 0; i < 6; i++) { float r = sqrt((float(i) + .5) / 6.), t = a + float(i) * 2.39996; float z = depthAt(s.xy + vec2(cos(t), sin(t)) * r * .022 * k); if (z < s.z) { zb += z; n += 1.; } }
		if (n < .5) return 1.;
		float w = clamp((s.z - zb / n) * uFar * .0095, .0012, .03), l = 0.;
		for (int i = 0; i < ${taps}; i++) { float r = sqrt((float(i) + .5) / ${taps}.), t = a + float(i) * 2.39996; l += step(s.z, depthAt(s.xy + vec2(cos(t), sin(t)) * r * w * k)); }
		return l / ${taps}.;
	}
	vec3 boxed(vec3 P, vec3 R) {   // a reflection that knows how near the walls are
		vec3 lo = vec3(-2.6, -.05, -3.85), hi = vec3(2.6, 2.75, 3.); if (any(lessThan(P, lo)) || any(greaterThan(P, hi))) return R;
		vec3 t = max((hi - P) / R, (lo - P) / R); return P + R * min(min(t.x, t.y), t.z) - vec3(0., 1.15, -1.6);
	}
	vec3 envAt(vec3 P, vec3 V, vec3 N, float rough) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 R = reflect(-V, N); R = normalize(mix(R, N, rough * rough)); return textureCubeUV(envMap, normalize(boxed(P, inverseTransformDirection(R, viewMatrix))), rough).rgb;
		#else
			return vec3(0.);
		#endif
	}
	float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
`;
const SAFE = '#include <opaque_fragment>\n{ float q = gl_FragColor.r + gl_FragColor.g + gl_FragColor.b; if (!(q < 1e4)) gl_FragColor.rgb = vec3(0.); gl_FragColor.rgb = clamp(gl_FragColor.rgb, 0., 40.); }';   // one bad number would spread through the bloom
const SUNLIGHT = /* glsl */`
	{ IncidentLight sl; sl.direction = (viewMatrix * vec4(SUN, 0.)).xyz; sl.visible = true; float nl = dot(geometryNormal, sl.direction);
	  #ifdef THIN
		float sh = sunAt(vWP + SUN * .05); reflectedLight.directDiffuse += uSunC * sh * abs(nl) * diffuseColor.rgb * RECIPROCAL_PI * THIN;
	  #else
		if (nl > 0.) { float sh = sunAt(vWP + inverseTransformDirection(nonPerturbedNormal, viewMatrix) * BIAS + SUN * BIAS); sl.color = uSunC * sh * SOFT(nl); if (sh > 0.) RE_Direct(sl, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
	  #endif
	}`;

// a candle, a match: small lights that come and go
const SMALL = /* glsl */`
	for (int i = 0; i < 2; i++) { vec3 pw = uPt[i] - vWP; float d2 = dot(pw, pw); if (d2 > 9. || uPtC[i].r <= 0.) continue; IncidentLight pl; pl.direction = normalize((viewMatrix * vec4(pw, 0.)).xyz); pl.visible = true; pl.color = uPtC[i] * (1. - smoothstep(1.5, 3., sqrt(d2))) / (d2 + .006); RE_Direct(pl, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); reflectedLight.directDiffuse += diffuseColor.rgb * metalnessFactor * pl.color * max(dot(geometryNormal, pl.direction), 0.) * .16; }`;

/** a piece of the room with its light on it.  o: { map, nr, rough, rmap, relief, atlas: 'A'|'B'|'C'|'V', thin, alpha, glow, metal, coat } */
export function baked(o, taps) {
	const m = new MeshStandardMaterial({ roughness: 1, metalness: o.metal ? 1 : 0, side: o.front ? FrontSide : DoubleSide, transparent: !!o.alpha, depthWrite: !o.alpha }), lm = { A: ['tAd', 'tAw', 2.5], B: ['tBd', 'tBw', 2.5], C: ['tCd', null, 8] }[o.atlas];
	const D = [o.map && 'B_MAP', o.nr && 'B_NR', o.rmap && 'B_RMAP', lm ? 'B_LM' : 'B_V', lm && lm[1] && 'B_W', o.thin && 'THIN ' + o.thin.toFixed(3), o.atlas !== 'C' && 'B_SUN'].filter(Boolean).map((d) => '#define ' + d).join('\n') + '\n';
	m.onBeforeCompile = (s) => {
		Object.assign(s.uniforms, U, { tMap: { value: o.map || null }, tNR: { value: o.nr || null }, uGlow: o.glow || { value: new Color(0, 0, 0) }, tL: lm ? U[lm[0]] : { value: null }, tW: lm && lm[1] ? U[lm[1]] : { value: null } }, o.uniforms || {});
		s.vertexShader = D + s.vertexShader.replace('#include <common>', `#include <common>
			attribute vec4 _c; varying vec4 vC; varying vec2 vU; varying vec3 vWP; varying vec3 vWN;
			#ifdef B_LM
				attribute vec2 uv1; varying vec2 vL;
			#else
				attribute vec4 _lv, _lw; varying vec3 vD, vW;
			#endif
			uniform float uTime; ${o.vpars || ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>
			vC = _c; vU = uv;
			#ifdef B_LM
				vL = uv1;
			#else
				vD = _lv.rgb; vW = _lw.rgb;
			#endif
			${o.vert || ''}`).replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = mat3(modelMatrix) * objectNormal;');
		s.fragmentShader = D + s.fragmentShader.replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + PARS(taps) + /* glsl */`
			varying vec4 vC; varying vec2 vU; varying vec3 vWN; uniform sampler2D tMap, tNR, tL, tW; uniform float uOpen; uniform vec3 uGlow;
			#ifdef B_LM
				varying vec2 vL;
			#else
				varying vec3 vD, vW;
			#endif`)
			.replace('#include <map_fragment>', `
			#ifdef B_MAP
				vec4 tx = texture2D(tMap, vU); diffuseColor.rgb = tx.rgb; ${o.alpha ? 'diffuseColor.a = tx.a;' : ''}
			#else
				diffuseColor.rgb = pow(clamp(vC.rgb, 0., 1.), vec3(2.2)); ${o.opacity ? 'diffuseColor.a = ' + o.opacity.toFixed(3) + ';' : ''}
			#endif
			${o.frag || ''}`)
			.replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(vC.a, .08, 1.);
			#ifdef B_NR
				vec3 nr = texture2D(tNR, vU).xyz;
			#endif
			#ifdef B_RMAP
				roughnessFactor = nr.b;
			#endif`)
			.replace('#include <normal_fragment_maps>', `
			#ifdef B_NR
				{ vec2 nx = (nr.xy * 2. - 1.) * ${(o.relief || .5).toFixed(2)}, w = vec2(vU.x, -vU.y); vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 s0 = dFdx(w), s1 = dFdy(w); vec3 q1p = cross(q1, normal), q0p = cross(normal, q0), T = q1p * s0.x + q0p * s1.x, B = q1p * s0.y + q0p * s1.y; float dt = max(dot(T, T), dot(B, B)), sc = dt == 0. ? 0. : inversesqrt(dt) ; normal = normalize(T * sc * nx.x + B * sc * nx.y + normal); }
			#endif`)
			.replace('#include <opaque_fragment>', SAFE).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += uGlow;')
			.replace('#include <lights_fragment_maps>', /* glsl */`
			{ vec3 day, warm = vec3(0.);
			  #ifdef B_LM
				day = texture2D(tL, vL).rgb; ${o.atlas === 'C' ? '' : ''} day *= day * ${lm ? lm[2].toFixed(1) : '1.'};
				#ifdef B_W
					warm = texture2D(tW, vL).rgb; warm *= warm * 2.5;
				#endif
			  #else
				day = clamp(vD, 0., 1.); day *= day * 8.; warm = clamp(vW, 0., 1.); warm *= warm * 8.;
			  #endif
			  ${o.front2 ? 'day *= min(1., .75 / max(lum(day), .001)); day = max(day, vec3(.20, .165, .135) * (.6 + .4 * smoothstep(0., 2.7, vWP.y)));   // (the open left half stands in the sun; not so bright that it blooms)\n\t\t\t  day = mix(vec3(.30, .25, .21) * (.75 + .25 * smoothstep(0., 2.7, vWP.y)), day, uOpen);   // (until the shut house has light of its own)' : ''}
			  vec3 L = day * uDay ${o.atlas === 'C' ? '' : '* mix(.55, 1., uOpen)'} + warm * uWarm, wn = normalize(vWN);
			  // the relief of the surface, by the side the light comes from
			  vec3 to = vWP.z < .1 ? normalize(vec3(2.4, 1.7, -1.5) - vWP) + vec3(-.1, .25, .35) : vec3(-.3, .6, 1.); L *= clamp(1. + 1.15 * dot(normal - nonPerturbedNormal, (viewMatrix * vec4(normalize(to), 0.)).xyz), .35, 1.7);
			  // what stands on the floor darkens it
			  if (vWP.y < .07 && vWP.z < .1 && vWP.y > -.02) L *= 1. - .78 * texture2D(tCt, vec2(.5 - vWP.x / 5., -vWP.z / 3.8)).r * smoothstep(.3, .8, abs(wn.y));
			  irradiance = L * PI; iblIrradiance = vec3(0.);${o.metal ? ' totalEmissiveRadiance += pow(clamp(vC.rgb, 0., 1.), vec3(2.2)) * L * .12;' : ''}
			  float occ = ${o.metal ? 'clamp(.35 + lum(L) * 9., 0., 1.) * 2.8' : 'clamp(lum(L) * 7., 0., 1.) * mix(1.5, .8, material.roughness)'}; radiance += envAt(vWP, geometryViewDir, geometryNormal, material.roughness) * occ * lum(uDay * .8 + uWarm * .2);
			  #ifdef B_SUN
				${SUNLIGHT}
			  #endif
			  ${SMALL}
			}`);
	};
	m.customProgramCacheKey = () => D + taps + (o.vert || '') + (o.frag || '') + !!o.alpha + !!o.metal + o.atlas + !!o.front2 + (o.opacity || 0) + (o.relief || 0);
	return m;
}

/** whatever moves (Noor, the toys): its own material, lit by the lattice and the live sun */
export function lit(m, taps, gain = 1) {
	m.onBeforeCompile = (s) => {
		Object.assign(s.uniforms, U);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;');
		s.fragmentShader = '#define SOFT(x) smoothstep(.03, .34, x)\n#define BIAS ' + (taps < 14 ? '.0150' : '.0085') + '\n' + s.fragmentShader.replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + PARS(taps) + /* glsl */`
			uniform highp sampler3D tPD, tPW; uniform float uOpen;
			float cell(float z) { return z < .35 ? (z - .10) / .25 : z < .75 ? 1. + (z - .35) / .40 : z < 1.3 ? 2. + (z - .75) / .55 : z < 2. ? 3. + (z - 1.3) / .7 : 4. + (z - 2.) / .45; }
			vec3 airOf(highp sampler3D t, vec3 g, vec3 n) { vec3 q = n * n; vec3 side = vec3(n.x < 0. ? 1. : 0., n.y < 0. ? 3. : 2., n.z < 0. ? 5. : 4.); vec3 k = vec3(1. / 48., 1. / 8., 1. / 6.);
				return q.x * texture(t, (g + vec3(side.x * 8. + .5, .5, .5)) * k).rgb + q.y * texture(t, (g + vec3(side.y * 8. + .5, .5, .5)) * k).rgb + q.z * texture(t, (g + vec3(side.z * 8. + .5, .5, .5)) * k).rgb; }
			vec3 air(vec3 P, vec3 n) { vec3 g = clamp(vec3((P.x + 2.25) / 4.5 * 7., (-P.z + 1.2) / 4.65 * 7., cell(P.y)), vec3(0.), vec3(7., 7., 5.)); return airOf(tPD, g, n) * uDay * mix(.55, 1., uOpen) + airOf(tPW, g, n) * uWarm; }`)
			.replace('#include <opaque_fragment>', SAFE)
			.replace('#include <lights_fragment_maps>', /* glsl */`
			{ vec3 wn = inverseTransformDirection(geometryNormal, viewMatrix), L = air(vWP + wn * .03, wn); float ao = mix(.45, 1., smoothstep(-.02, .16, vWP.y + max(wn.y, 0.) * .2)); L *= ao * ${gain.toFixed(2)};
			  irradiance = L * PI; iblIrradiance = vec3(0.); radiance += envAt(vWP, geometryViewDir, geometryNormal, material.roughness) * max(clamp(lum(L) * 4., 0., 1.), metalnessFactor * .55) * (1. + metalnessFactor * 1.6) * lum(uDay * .8 + uWarm * .2);
			  if (metalnessFactor > .5) { vec3 R = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix); radiance += vec3(.62, .50, .38) * (smoothstep(.05, .75, R.y) + .5 * smoothstep(.25, .0, abs(R.x - .45))) * lum(uDay * .7 + .3); reflectedLight.indirectDiffuse += diffuseColor.rgb * L * .30; }
			  ${SUNLIGHT}
			  ${SMALL}
			}`);
	};
	m.customProgramCacheKey = () => 'lit' + taps + gain;
	return m;
}

/** the sun's own view through the window: the house once, whoever moves each time */
export function makeSun(renderer, size) {
	const cam = new OrthographicCamera(); const at = new Vector3(2.5, 1.57, -1.70), rt = () => { const t = new WebGLRenderTarget(size, size, { minFilter: NearestFilter, magFilter: NearestFilter }); t.depthTexture = new DepthTexture(size, size, FloatType); return t; }, a = rt(), b = rt();
	cam.position.copy(at).addScaledVector(SUN, .72); cam.lookAt(at); cam.updateMatrixWorld();
	const inv = cam.matrixWorldInverse, v = new Vector3(); let X = 0, Y = 0;
	for (const z of [-1.08, -2.32]) for (const y of [.94, 2.20]) { v.set(2.5, y, z).applyMatrix4(inv); X = Math.max(X, Math.abs(v.x)); Y = Math.max(Y, Math.abs(v.y)); }
	Object.assign(cam, { left: -X, right: X, top: Y, bottom: -Y, near: .01, far: 7 }); cam.updateProjectionMatrix();
	U.uSunM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); U.uSunS.value.set(2 * X, 2 * Y); U.uFar.value = 7; U.tSS.value = a.depthTexture; U.tSD.value = b.depthTexture;
	const flat = new MeshBasicMaterial({ colorWrite: false, side: DoubleSide }), house = new Scene();
	return {
		/** list: [mesh, lace picture or null] */
		house(list) { house.clear(); for (const [m, lace] of list) { const c = new Mesh(m.geometry, lace ? new MeshBasicMaterial({ map: lace, alphaTest: .5, side: DoubleSide, colorWrite: false }) : flat); m.updateWorldMatrix(true, false); c.matrixAutoUpdate = false; c.matrix.copy(m.matrixWorld); house.add(c); } renderer.setRenderTarget(a); renderer.clear(); renderer.render(house, cam); renderer.setRenderTarget(null); },
		moving(scene) { const o = scene.overrideMaterial, bg = scene.background; scene.overrideMaterial = flat; scene.background = null; cam.layers.set(1); renderer.setRenderTarget(b); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); scene.overrideMaterial = o; scene.background = bg; }
	};
}

/** the soft dark under whatever stands on the floor, seen from below */
export function makeContact(renderer) {
	const H = .16, cam = new OrthographicCamera(-2.5, 2.5, 1.9, -1.9, 0, H), rt = () => new WebGLRenderTarget(640, 480), a = rt(), b = rt(), q = new Mesh(new PlaneGeometry(2, 2), null), qs = new Scene(), qc = new OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(q); q.frustumCulled = false;
	cam.position.set(0, .012, -1.9); cam.up.set(0, 0, -1); cam.lookAt(0, 1, -1.9); cam.updateMatrixWorld(); cam.layers.set(1);
	const mat = new MeshBasicMaterial({ side: DoubleSide }); mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor = vec4(vec3(1. - gl_FragCoord.z), 1.);'); };
	const blur = new ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new Vector2() } }, depthTest: false, depthWrite: false, blending: NoBlending, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform sampler2D t; uniform vec2 d; varying vec2 v; void main() { float s = 0., w = 0.; for (int i = -7; i <= 7; i++) { float x = float(i), g = exp(-x * x / 22.); s += texture2D(t, v + d * x).r * g; w += g; } gl_FragColor = vec4(vec3(s / w), 1.); }' });
	U.tCt.value = a.texture; q.material = blur;
	return (scene) => {
		const o = scene.overrideMaterial, bg = scene.background; scene.overrideMaterial = mat; scene.background = null; renderer.setRenderTarget(a); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(scene, cam); scene.overrideMaterial = o; scene.background = bg;
		for (const k of [1, 2.2]) for (const [x, y, from, to] of [[1 / 640, 0, a, b], [0, 1 / 480, b, a]]) { blur.uniforms.t.value = from.texture; blur.uniforms.d.value.set(x * k, y * k); renderer.setRenderTarget(to); renderer.render(qs, qc); }
		renderer.setRenderTarget(null);
	};
}

export async function loadAir(url) {
	const f = new Uint16Array(await (await fetch(url)).arrayBuffer()), [X, Y, Z] = PROBES, one = X * Y * Z * 18;
	['tPD', 'tPW'].forEach((n, l) => { const d = new Uint16Array(X * 6 * Y * Z * 4); let i = l * one; for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) for (let s = 0; s < 6; s++) { const j = ((z * Y + y) * X * 6 + s * X + x) * 4; d[j] = f[i++]; d[j + 1] = f[i++]; d[j + 2] = f[i++]; d[j + 3] = 15360; } const t = new Data3DTexture(d, X * 6, Y, Z); t.format = RGBAFormat; t.type = HalfFloatType; t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = t.wrapR = ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true; U[n].value = t; });
}
/** what shiny things reflect */
export async function loadReflections(renderer, url) {
	const i = new Image(); i.src = url; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); const p = g.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height, d = new Float32Array(W * H * 4);
	for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (y * W + (x + W / 4) % W) * 4, b = ((H - 1 - y) * W + x) * 4; for (let k = 0; k < 3; k++) { const v = p[a + k] / 255; d[b + k] = v * v * 8; } d[b + 3] = 1; }
	const t = new DataTexture(d, W, H, RGBAFormat, FloatType); t.mapping = EquirectangularReflectionMapping; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; const gen = new PMREMGenerator(renderer), r = gen.fromEquirectangular(t).texture; t.dispose(); gen.dispose(); return r;
}
