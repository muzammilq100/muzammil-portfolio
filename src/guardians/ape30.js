/*
 * THE MONKEY WHEN SHE IS THIRTY: his skin
 * ---------------------------------------
 * No pictures: everything on him is worked out where it lies, from the place each point had when he was made (scripts/guardians/monkey30/sculpt.py).
 * _mask: how much fur grows there, how open the place is, how raw it is, how hard (nail, tooth; on his face the two rings that were white plush when he was a toy).
 */
import { Color } from 'three';
const NOISE = /* glsl */`
	float aH(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
	float aN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(aH(i), aH(i + vec3(1, 0, 0)), f.x), mix(aH(i + vec3(0, 1, 0)), aH(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aH(i + vec3(0, 0, 1)), aH(i + vec3(1, 0, 1)), f.x), mix(aH(i + vec3(0, 1, 1)), aH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
	// the lines that run through old skin, and the height of it
	float aCrack(vec3 p) { float n = aN(p * 5.) * .65 + aN(p * 11.) * .35; return smoothstep(.035, .0, abs(n - .5)); }
	float aHigh(vec3 p, float hard) { float w = aN(p * 34.) * .6 + aN(p * 75.) * .4; return hard > .5 ? aN(p * vec3(60., 14., 60.)) * .25 : w - aCrack(p) * .9; }`;
export const APE = { uWet: { value: .35 }, uTears: { value: 0 } };
export function apeSkin(m, unit = 1) {
	if (m.userData.ape) return m; m.userData.ape = 1; const kind = m.name; m.color = new Color(1, 1, 1); m.metalness = 0; m.roughness = kind === 'eyes' ? .06 : .6;
	const f0 = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => {
		f0 && f0.call(m, s, r); Object.assign(s.uniforms, APE); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 _mask; varying vec4 vM; varying vec3 vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM = _mask; vA = position * ' + unit.toFixed(5) + ';');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vM; varying vec3 vA; uniform float uWet, uTears;\n' + NOISE);
		if (kind === 'eyes') { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = vec3(.012, .004, .004);'); return; }
		s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', /* glsl */`#include <map_fragment>
		float big_ = aN(vA * 2.3) * .6 + aN(vA * 6.1) * .4, fine_ = aN(vA * 21.), cr_ = aCrack(vA), open_ = clamp(vM.y, 0., 1.);
		${kind === 'fur' ? /* glsl */`
		// at the root nearly black, at the tip the brown he had when he was seven, gone grey
		vec3 c_ = mix(vec3(.010, .008, .008), mix(vec3(.060, .030, .017), vec3(.13, .115, .10), smoothstep(.62, .95, vM.z)), vM.y * vM.y); diffuseColor.rgb = c_ * (.55 + .9 * fine_);`
		: kind === 'nail' ? /* glsl */`
		// teeth: yellow, brown at the gum; nails: black horn
		vec3 tooth = mix(vec3(.50, .40, .24), vec3(.15, .070, .030), clamp(vM.z * 1.1 + cr_ * .5 + smoothstep(.55, .8, big_) * .4, 0., 1.)), horn = mix(vec3(.030, .024, .022), vec3(.16, .12, .085), fine_ * .6); diffuseColor.rgb = vM.z > .001 || vM.y < .999 ? tooth : horn;`
		: /* glsl */`
		vec3 pale = mix(vec3(.36, .285, .235), vec3(.22, .150, .130), smoothstep(.35, .75, big_)), dark = vec3(.045, .036, .034), c_ = mix(pale, dark, smoothstep(.52, .70, aN(vA * 3.7 + 4.)) * .75);
		c_ = mix(c_, vec3(.23, .060, .046), smoothstep(.60, .78, aN(vA * 4.3 + 9.)) * .65);                // raw
		c_ = mix(c_, vec3(.62, .57, .48) * (.7 + .5 * fine_), vM.w * .92);                                    // the two rings
		c_ = mix(c_, vec3(.008, .006, .006), smoothstep(.0, .75, vM.x) * .97);                                                     // under the fur
		c_ = mix(c_, mix(vec3(.17, .018, .016), vec3(.030, .004, .004), smoothstep(.1, .6, 1. - open_)), vM.z);  // the mouth
		c_ *= mix(1., .30, cr_ * (1. - vM.x) * .9) * mix(.16, 1., smoothstep(.10, .85, open_)); diffuseColor.rgb = c_;`}`)
			.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor = ${kind === 'fur' ? '.52 - .22 * uWet' : kind === 'nail' ? '.28' : 'mix(mix(.62, .34, uWet * smoothstep(.3, .7, big_)), .16, vM.z)'};`)
			.replace('#include <normal_fragment_maps>', kind === 'fur' ? '#include <normal_fragment_maps>' : /* glsl */`#include <normal_fragment_maps>
		{ float e = .0045, h0 = aHigh(vA, vM.w * float(${kind === 'nail' ? 1 : 0})); vec3 g = vec3(aHigh(vA + vec3(e, 0., 0.), vM.w * float(${kind === 'nail' ? 1 : 0})), aHigh(vA + vec3(0., e, 0.), vM.w * float(${kind === 'nail' ? 1 : 0})), aHigh(vA + vec3(0., 0., e), vM.w * float(${kind === 'nail' ? 1 : 0}))) - h0;
		  // the slope along the surface, from how the height changes on the screen
		  vec3 dx_ = dFdx(-vViewPosition), dy_ = dFdy(-vViewPosition), ax_ = dFdx(vA), ay_ = dFdy(vA); float hx = dot(g, ax_), hy = dot(g, ay_); vec3 r1 = cross(dy_, normal), r2 = cross(normal, dx_); float det = dot(dx_, r1); vec3 gr = (hx * r1 + hy * r2) * sign(det) / e; float k_ = .0040 * (1. - .7 * vM.x); normal = normalize(abs(det) * normal - k_ * gr); }`);
	}; m.customProgramCacheKey = () => (key ? key.call(m) : '') + 'ape' + kind; m.needsUpdate = true; return m;
}
