// The sky over the valley, and the leaded window it is seen through.
// The sky is worked out for the direction one looks in (not painted on the glass), so
// it moves rightly behind the window as the camera moves. phase: 0 midnight, .25 sunrise,
// .5 noon, .75 sunset; cover: how overcast it is.
import { ShaderMaterial, Vector4, DoubleSide } from 'three';

export const SKY = /* glsl */`
  float sh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float sh3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(sh(i), sh(i + vec2(1, 0)), f.x), mix(sh(i + vec2(0, 1)), sh(i + vec2(1, 1)), f.x), f.y); }
  float sf(vec2 p){ float a = .5, s = 0.; mat2 r = mat2(.8, .6, -.6, .8); for (int i = 0; i < OCT; i++) { s += a * sn(p); p = r * p * 2.04; a *= .5; } return s; }
  float ridge(float a, float k, float s){ return sf(vec2(a * k + s, s)) ; }
  vec3 sky(vec3 d, float phase, float cover, float wind){
    float f = fract(phase), az = atan(d.z, -d.x), el = asin(clamp(d.y, -1., 1.));
    float df = (f - .25) * 2.;                                         // 0 at sunrise, 1 at sunset
    float h = sin((f - .25) * 6.2831853);                              // the sun's height
    float day = smoothstep(-.12, .3, h), gold = exp(-pow((h - .02) / .28, 2.));
    float saz = mix(-.34, .22, clamp(df, -.15, 1.15)), sel = .62 * h; vec3 sun = vec3(-cos(saz) * cos(sel), sin(sel), sin(saz) * cos(sel));
    float mf = fract(f + .5), mdf = (mf - .25) * 2., mh = sin((mf - .25) * 6.2831853), maz = mix(-.36, .4, clamp(mdf, -.15, 1.15)), mel = .52 * mh; vec3 moon = vec3(-cos(maz) * cos(mel), sin(mel), sin(maz) * cos(mel));
    float up = clamp(el / .9, 0., 1.), sd = acos(clamp(dot(d, sun), -1., 1.)), md = acos(clamp(dot(d, moon), -1., 1.));
    // the air: night, the gold of the low sun, the day
    vec3 col = mix(vec3(.022, .036, .072), vec3(.004, .008, .024), pow(up, .55));
    col = mix(col, mix(vec3(.52, .64, .74), vec3(.09, .22, .47), pow(up, .6)), day);
    vec3 low = mix(vec3(1.25, .56, .18), vec3(.42, .22, .32), smoothstep(0., .7, up)); low = mix(low, low * vec3(1., .8, .95), step(.5, f));
    col = mix(col, low * (.45 + .5 * exp(-sd * 1.5)), gold * (1. - .55 * up) * mix(.55, 1., exp(-sd * .9)));
    // stars and a faint river of them; they wheel slowly round the pole
    float night = 1. - smoothstep(-.22, .02, h);
    if (night > .01 && el > -.02) {
      float a = phase * 1.7, c = cos(a), s = sin(a); vec3 ax = normalize(vec3(-.55, .8, -.25)); vec3 q = d * c + cross(ax, d) * s + ax * dot(ax, d) * (1. - c); float st = 0.; vec3 sc = vec3(0.);
      for (int k = 0; k < 2; k++) { float g = k == 0 ? 46. : 92.; vec3 p = q * g, i = floor(p); float r = sh3(i + float(k) * 17.); if (r > (k == 0 ? .955 : .93)) { vec3 o = .28 + .44 * vec3(sh3(i + 3.1), sh3(i + 5.7), sh3(i + 9.2)); float m = length(p - i - o), w = max(fwidth(p.x) + fwidth(p.y), .05); float b = pow(sh3(i + 1.3), 3.) * (k == 0 ? 1. : .45) + .08; float v = smoothstep(w * 1.3 + .035, 0., m) * b * smoothstep(.5, .3, max(abs(o.x - .5), abs(o.y - .5))); sc += v * mix(vec3(.72, .82, 1.), vec3(1., .9, .75), sh3(i + 7.7)); } }
      float band = exp(-pow(dot(q, normalize(vec3(.35, .5, .8))) / .2, 2.)); vec3 mw = vec3(.03, .034, .05) * band * sf(q.xy * 5. + q.z * 3.);
      col += (sc * 1.5 + mw) * night * smoothstep(-.02, .22, el) * (1. - .75 * exp(-md * 3.));
    }
    // sun and moon
    float su = smoothstep(-.16, .02, h); col += vec3(1., .82, .58) * (smoothstep(.034, .024, sd) * 3. + .5 * exp(-sd * 7.) + .16 * exp(-sd * 2.2)) * su * (1. - cover);
    float mo = smoothstep(-.1, .1, mh) * (1. - day); vec2 mp = vec2(az - maz, el - mel) / .042; float disc = smoothstep(1.04, .96, length(mp)), mare = .72 + .28 * sf(mp * 1.6 + 4.);
    col = mix(col, vec3(.95, .93, .86) * mare * 1.15, disc * mo); col += vec3(.5, .58, .72) * (.3 * exp(-md * 9.) + .1 * exp(-md * 2.6)) * mo;
    // clouds, drifting on the wind, lit from where the light is
    if (el > -.05) {
      vec2 q = d.xz / (max(d.y, 0.) + .16) * .62 + vec2(wind * .35, wind); float w1 = sf(q * 1.1), dn = sf(q * 1.6 + w1 * 1.3 + 3.), th = mix(.5, .26, cover);
      float c = smoothstep(th, th + .3, dn) * smoothstep(-.03, .12, el); vec2 ld = normalize((day + gold > .3 ? sun.xz : moon.xz) + 1e-3) * .13; float lit = clamp(.5 + (dn - sf((q + ld) * 1.6 + w1 * 1.3 + 3.)) * 3.2, 0., 1.);
      vec3 cd = mix(vec3(.36, .4, .46), vec3(.93, .92, .9), lit), cg = mix(vec3(.3, .17, .24), vec3(1., .58, .32), lit * (.35 + .65 * exp(-sd * 1.1))), cn = mix(vec3(.006, .009, .018), vec3(.055, .068, .1), lit * (.3 + .7 * exp(-md * 1.5)));
      vec3 cc = mix(cn, cd, day); cc = mix(cc, cg, gold * .9); col = mix(col, cc, c * mix(.82, .94, cover));
    }
    col = mix(col, mix(vec3(.012, .017, .028), vec3(.66, .7, .72), day) * mix(vec3(1.), vec3(1.15, .86, .7), gold * .6), cover * .45 * (1. - .4 * up));
    // three lines of hills, each paler and further; mist lies between them at dawn
    vec3 haze = mix(mix(vec3(.02, .03, .052), vec3(.6, .67, .72), day), vec3(.86, .52, .34), gold * .62 * exp(-abs(az - saz) * .9)); vec3 land = mix(vec3(.004, .006, .009), vec3(.075, .1, .07), day) + vec3(.09, .04, .015) * gold;
    for (int k = 0; k < 3; k++) { float K = float(k), top = -.005 - .05 * K + (.15 - .02 * K) * ridge(az, 1.5 + K * 1.3, 3. + K * 9.) + (k == 2 ? .014 * pow(sn(vec2(az * 120., 2.)), 2.) + .008 * sn(vec2(az * 300., 7.)) : 0.) - .02;
      float aa = fwidth(el) * 1.2 + .0008, m = smoothstep(top + aa, top - aa, el), deep = clamp((top - el) / .09, 0., 1.); vec3 lc = mix(haze, land, .22 + .3 * K); lc = mix(lc, haze * (1. + .25 * gold), (.28 + .3 * gold) * deep * (1. - .3 * K)); col = mix(col, lc, m); }
    // looking down into the valley: soft fields and copses under drifting mist
    if (el < -.04) { vec2 q = d.xz / max(-d.y, .04) * 1.7; float fl = sf(q * .9 + 2.), tr = smoothstep(.5, .72, sf(q * 2.3 + 9.)), rv = smoothstep(.05, .0, abs(q.y * .5 + .5 * sin(q.x * .7) + .8)); vec3 g = mix(vec3(.17, .21, .13), vec3(.34, .36, .22), fl); g = mix(g, vec3(.07, .1, .07), tr * .8); g = mix(g, vec3(.5, .56, .6), rv * .7); g = mix(g * mix(.05, 1., day), haze, clamp(.42 + .35 * sf(q * .5 + wind) - .5 * (-el - .3), .15, .85)); col = mix(col, g, smoothstep(-.06, -.26, el)); }
    return col; }
`;

export function windowMaterial(win, PHONE) {
	const m = new ShaderMaterial({
		defines: { OCT: PHONE ? 4 : 5 },
		uniforms: { uTime: { value: 0 }, uPhase: { value: .45 }, uCover: { value: .85 }, uWind: { value: 0 }, uBright: { value: .5 }, uHole: { value: new Vector4(0, 0, .5, .68) }, uHoleOn: { value: 0 }, uUV: { value: new Vector4(0, 0, 1, 1) } },
		vertexShader: 'varying vec2 vUv0; varying vec3 vWP; void main(){ vUv0 = uv; vWP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.); }',
		fragmentShader: `varying vec2 vUv0; varying vec3 vWP; uniform float uTime, uPhase, uCover, uWind, uBright, uHoleOn; uniform vec4 uHole, uUV; ${SKY}
      void main(){
        vec2 uvw = uUV.xy + vUv0 * uUV.zw;                               // where on the whole window this piece of glass is
        if (uHoleOn > .5 && uvw.x > uHole.x && uvw.x < uHole.z && uvw.y > uHole.y && uvw.y < uHole.w) discard;   // the casement swings out here
        vec2 p = uvw * vec2(${win.w.toFixed(2)}, ${(win.y1 - win.y0).toFixed(2)}), q = vec2(p.x + p.y * .62, p.x - p.y * .62) * 5.2, f = abs(fract(q) - .5), id = floor(q);
        float e = min(.5 - f.x, .5 - f.y), aa = fwidth(q.x) + .004, lead = smoothstep(.03 + aa, .03 - aa * .5, e), rim = smoothstep(.075, .03, e) * (1. - lead);
        // each old pane sits at its own slight angle, and is a little wavy
        vec3 d = normalize(vWP - cameraPosition); vec2 wv = vec2(sn(p * 7. + 3.) - .5, sn(p * 9.) - .5) * .02 + (vec2(sh(id), sh(id + 7.)) - .5) * .014;
        vec3 c;
        if (!gl_FrontFacing) {                                         // from outside: dark old glass with the sky faint in it
          vec3 r = mix(vec3(.3, .33, .36), vec3(.55, .58, .6), smoothstep(.2, 1., uvw.y)) * (.55 + .2 * sn(q * .9)); gl_FragColor = vec4(mix(r, vec3(.05), lead), mix(.42, 1., lead)); return; }
        d = normalize(d + vec3(0., wv.y, wv.x)); c = sky(d, uPhase, uCover, uWind) * uBright * (.9 + .16 * sn(q * .9 + 5.)) * (.96 + .08 * sh(id + 3.)) * vec3(.97, 1., .98);
        c = mix(c, c * .62, rim); c = mix(c, vec3(.018, .018, .02) + c * .04, lead);
        gl_FragColor = vec4(c, 1.); }`
	});
	m.side = DoubleSide; m.transparent = true; return m;
}
