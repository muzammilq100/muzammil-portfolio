import { Float32BufferAttribute, HemisphereLight, Frustum, Sphere, MathUtils, Group, Vector3, Quaternion, Euler, Matrix4, WebGLRenderer, PCFShadowMap, ACESFilmicToneMapping, Scene, Color, FogExp2, PerspectiveCamera, TextureLoader, Texture, RepeatWrapping, SRGBColorSpace, MeshStandardMaterial, Mesh, PlaneGeometry, CatmullRomCurve3, TubeGeometry, SphereGeometry, TorusGeometry, CylinderGeometry, Shape, Path, BoxGeometry, ShaderMaterial, Vector4, DoubleSide, SpotLight, CircleGeometry, AdditiveBlending, BufferGeometry, BufferAttribute, Points, PointLight, CanvasTexture, SpriteMaterial, Sprite, MeshBasicMaterial, Box3, AnimationMixer, Vector2, FrontSide, NoColorSpace, Raycaster, DirectionalLight, Matrix3, ShapeGeometry, BackSide, IcosahedronGeometry, CubicBezierCurve3, MeshPhysicalMaterial, Timer, DefaultLoadingManager } from "three";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import { handwrite } from "./handwriting.js";
import { LETTER } from "./letter.js";
import { WebGLRenderTarget, HalfFloatType, LoadingManager } from "three";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { windowMaterial, SKY } from "./sky.js";
import * as sound from "./sound.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
// ---------------------------------------------------------------- the picture
var PHONE = matchMedia("(pointer: coarse)").matches || innerWidth < 820,
  LITE = new URLSearchParams(location.search).has("lite");
var renderer = new WebGLRenderer({ antialias: !1, powerPreference: "high-performance" });
// how sharp the picture is: it starts here and is then fitted to what the machine can draw
var PR = LITE ? { min: 0.8, max: 1, now: 1 } : PHONE ? { min: 0.85, max: Math.min(devicePixelRatio, 1.75), now: Math.min(devicePixelRatio, 1.35) } : { min: 0.75, max: Math.min(devicePixelRatio, 1.5), now: Math.min(devicePixelRatio, 1.15) };
renderer.setPixelRatio(PR.now), renderer.setSize(innerWidth, innerHeight), renderer.toneMapping = ACESFilmicToneMapping, renderer.toneMappingExposure = 1.15, document.body.appendChild(renderer.domElement);
renderer.domElement.addEventListener("webglcontextlost", i => {
  i.preventDefault();
  let e = document.createElement("div");
  e.style.cssText = "position:fixed;inset:0;z-index:50;background:#0b0b0c;color:#e6d6b0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12%;font:italic 17px/1.6 Georgia,serif;letter-spacing:.06em";
  if (LITE) e.innerHTML = "This browser could not draw the room.<br>Please try again on a computer.";else {
    e.textContent = "Opening a lighter version of the room\u2026";
    let t = new URL(location.href);
    t.searchParams.set("lite", "1"), setTimeout(() => location.replace(t.toString()), 900);
  }
  document.body.appendChild(e);
}, !1);
var scene = new Scene();
scene.background = new Color(855568), scene.fog = new FogExp2(1711135, 0.012);
var camera = new PerspectiveCamera(52, innerWidth / innerHeight, 0.03, 80);
var Za = 8,
  Tc = 8,
  halfW = Za / 2,
  halfD = Tc / 2,
  Ja = 1.3,
  winZs = [0];
var MODELS = PHONE || LITE ? "./models_l/" : "./models/",
  SMALL = PHONE || LITE ? "_l" : "",
  firstLoad = new LoadingManager(),
  ktx = new KTX2Loader(firstLoad).setTranscoderPath("./basis/").detectSupport(renderer);
/** a compressed picture (KTX2). light: numbers, not colours */
var picture = (f, tile, data) => ktx.loadAsync(f).then(t => (tile && (t.wrapS = t.wrapT = RepeatWrapping), t.anisotropy = 4, t.colorSpace = data ? NoColorSpace : SRGBColorSpace, t.needsUpdate = !0, t));
var stones = {}, STONE = (n, k) => stones[n + "_" + k] || (stones[n + "_" + k] = { value: null, load: picture(`./tex${SMALL}/${n}_${k}.ktx2`, !0, k !== "diff").then(t => stones[n + "_" + k].value = t) });
function triMat(i, {
  scale: e = 0.45,
  tint: t = 16777215,
  rough: n = 1,
  normalStrength: s = 1,
  aoStrength: r = 0.85,
  uvRot: a = !1
} = {}) {
  let o = new MeshStandardMaterial({
    color: t,
    roughness: n,
    metalness: 0
  });
  return o.userData.tri = {
    set: i,
    scale: e,
    uvRot: a,
    ao: r
  }, o.onBeforeCompile = c => {
    Object.assign(c.uniforms, {
      tDiff: STONE(i, "diff"),
      tNor: STONE(i, "nor_gl"),
      tArm: STONE(i, "arm"),
      uScale: {
        value: e
      },
      uNS: {
        value: s
      },
      uAO: {
        value: r
      }
    }), c.vertexShader = c.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vWP = (modelMatrix * vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`), c.fragmentShader = c.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 vWP; varying vec3 vWN; uniform sampler2D tDiff, tNor, tArm; uniform float uScale, uNS, uAO;
        vec3 triW(){ vec3 b = pow(abs(normalize(vWN)), vec3(6.0)); return b/(b.x+b.y+b.z); }
        vec2 uvX(){ return vec2(vWP.z,-vWP.y)*uScale; } vec2 uvY(){ ${a ? "return vec2(vWP.z,-vWP.x)*uScale;" : "return vec2(vWP.x,-vWP.z)*uScale;"} } vec2 uvZ(){ return vec2(vWP.x,-vWP.y)*uScale; }
        vec4 tri(sampler2D t){ vec3 b=triW(); return texture2D(t,uvX())*b.x + texture2D(t,uvY())*b.y + texture2D(t,uvZ())*b.z; }`).replace("#include <color_fragment>", `#include <color_fragment>
        vec4 triArm = tri(tArm); diffuseColor.rgb *= tri(tDiff).rgb * mix(1.0, triArm.r, uAO);`).replace("#include <roughnessmap_fragment>", "float roughnessFactor = roughness * triArm.g;").replace("#include <normal_fragment_maps>", `{
        vec3 wn = normalize(vWN); vec3 b = triW();
        vec3 tx = texture2D(tNor, uvX()).xyz*2.0-1.0; vec3 ty = texture2D(tNor, uvY()).xyz*2.0-1.0; vec3 tz = texture2D(tNor, uvZ()).xyz*2.0-1.0;
        tx.xy*=uNS; ty.xy*=uNS; tz.xy*=uNS;
        vec3 nx = vec3(tx.xy + wn.zy, abs(tx.z)*wn.x).zyx;
        vec3 ny = vec3(ty.xy + wn.xz, abs(ty.z)*wn.y).xzy;
        vec3 nz = vec3(tz.xy + wn.xy, abs(tz.z)*wn.z);
        vec3 nW = normalize(nx*b.x + ny*b.y + nz*b.z);
        normal = normalize((viewMatrix * vec4(nW,0.0)).xyz) * faceDirection;
      }`);
  }, o;
}
var win = {
    w: 2.7,
    y0: 0.72,
    y1: 3.75
  },
  winX = -halfW - Ja + 0.08,
  glassMats = [],
  flameMeshes = [];
function VT(i, e) {
  let o = (win.y0 + win.y1) / 2,
    c = win.y0 + (win.y1 - win.y0) * 0.68,
    l = windowMaterial(win, PHONE);
  glassMats.push(l);
  let h = new Mesh(new PlaneGeometry(win.w, win.y1 - win.y0), l);
  h.rotation.y = Math.PI / 2, h.position.set(winX - 0.02, o, i), scene.add(h);
  let d = null;
  if (e) {
    let f = win.w / 2 - 0.05,
      p = c - win.y0 - 0.05,
      b = l.clone();
    b.uniforms.uHoleOn.value = 0, b.uniforms.uUV.value.set(0.025 / win.w, 0.025 / (win.y1 - win.y0), f / win.w, p / (win.y1 - win.y0)), b.defines = l.defines, glassMats.push(b);
    let g = new Group();
    g.position.set(winX - 0.23, 0, i + win.w / 2 - 0.01), scene.add(g);
    let m = new Mesh(new PlaneGeometry(f, p), b);
    m.rotation.y = Math.PI / 2, m.position.set(0, win.y0 + 0.025 + p / 2, -(0.015 + f / 2)), g.add(m), d = {
      piv: g,
      gm: l,
      cm: b
    };
  }
  return {
    cas: d
  };
}
var windows = winZs.map((i, e) => VT(i, e === 0)),
  firePlace = new Group();
scene.add(firePlace);
var billboards = [],
  fireU = {
    uTime: {
      value: 0
    }
  },
  cr;
{
  let i = firePlace;
  i.position.set(0, 0, -halfD);
  let f = (v, M) => new ShaderMaterial({
    uniforms: {
      uTime: fireU.uTime,
      uSeed: {
        value: v
      },
      uHot: {
        value: M
      }
    },
    transparent: !0,
    depthWrite: !1,
    blending: AdditiveBlending,
    side: DoubleSide,
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `varying vec2 vUv; uniform float uTime, uSeed, uHot;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.07; a*=.5; } return v; }
      void main(){
        float t = uTime*(0.9 + fract(uSeed*0.37)*0.4) + uSeed*11.0;
        float y = vUv.y; float x = (vUv.x - 0.5) * 2.0;
        x += (fbm(vec2(y*2.5 - t*1.1, uSeed)) - 0.5) * 0.9 * y;          // the tongue sways and bends
        float nz = fbm(vec2(x*2.2 + uSeed, y*3.5 - t*2.6));
        float radius = 0.62 * pow(max(1.0 - y, 0.0), 0.75) * (0.75 + 0.5*nz);
        float d = abs(x) / max(radius, 1e-3);
        float body = (1.0 - smoothstep(0.45, 1.0, d)) * (1.0 - smoothstep(0.35, 0.95, y + (nz - 0.5)*0.45));
        body *= smoothstep(0.0, 0.08, y);
        float core = body * (1.0 - smoothstep(0.0, 0.55, d)) * (1.0 - smoothstep(0.1, 0.6, y));
        vec3 col = mix(vec3(0.55,0.07,0.01), vec3(1.0,0.42,0.08), smoothstep(0.05, 0.6, body));
        col = mix(col, vec3(1.0,0.62,0.22), core * uHot);
        float a = body;
        gl_FragColor = vec4(col * a * 0.5, a * 0.9);
      }`
  });
  [[0, 0.26, 0.36, 0.5, 0.62, 1], [-0.27, 0.24, 0.33, 0.4, 0.48, 0.8], [0.26, 0.27, 0.4, 0.42, 0.5, 0.85], [0.1, 0.33, 0.46, 0.28, 0.36, 0.7], [-0.38, 0.12, 0.62, 0.22, 0.24, 0.5]].forEach(([v, M, S, y, w, R], E) => {
    for (let P of [0, 1]) {
      let N = new Mesh(new PlaneGeometry(y * (P ? 0.75 : 1), w * (P ? 0.8 : 1)).translate(0, w / 2, 0), f(E * 3.1 + P * 1.7, R));
      N.position.set(v + (P ? 0.06 : 0), M, S + (P ? -0.05 : 0)), N.renderOrder = 5, N.userData.billboard = !0, i.add(N), billboards.push(N);
    }
  });
  let b = 60,
    g = new Float32Array(b * 3),
    m = new Float32Array(b);
  for (let v = 0; v < b; v++) g.set([(Math.random() - 0.5) * 0.8, 0.2, 0.25 + Math.random() * 0.3], v * 3), m[v] = Math.random();
  let x = new BufferGeometry();
  x.setAttribute("position", new BufferAttribute(g, 3)), x.setAttribute("seed", new BufferAttribute(m, 1));
  let _ = new Points(x, new ShaderMaterial({
    uniforms: {
      uTime: fireU.uTime
    },
    transparent: !0,
    depthWrite: !1,
    blending: AdditiveBlending,
    vertexShader: `attribute float seed; uniform float uTime; varying float vA; void main(){ float life = fract(uTime*0.25*(0.6+seed) + seed*7.0);
      vec3 p = position + vec3(sin(uTime*2.0+seed*20.0)*0.08*life, life*1.4, -life*0.15); vA = (1.0-life)*step(0.55, fract(seed*13.7));
      vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = 3.0*(4.0/-mv.z); }`,
    fragmentShader: "varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.0,0.55,0.15)*vA*smoothstep(.5,0.,d), vA); }"
  }));
  i.add(_), cr = new PointLight(16747068, 18, 11, 1.8), cr.userData.pov = !0, cr.position.set(0, 1.05, 1.05), cr.castShadow = !PHONE, cr.shadow.mapSize.set(PHONE ? 256 : 512, PHONE ? 256 : 512), cr.shadow.bias = -2e-3, cr.shadow.radius = 6, i.add(cr);
}
var glowSprites = [],
  WT = (() => {
    let i = document.createElement("canvas");
    i.width = i.height = 128;
    let e = i.getContext("2d"),
      t = e.createRadialGradient(64, 64, 0, 64, 64, 64);
    t.addColorStop(0, "rgba(255,214,150,0.9)"), t.addColorStop(0.18, "rgba(255,170,90,0.35)"), t.addColorStop(0.5, "rgba(255,140,60,0.08)"), t.addColorStop(1, "rgba(255,120,40,0)"), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
    let n = new CanvasTexture(i);
    return n.colorSpace = SRGBColorSpace, n;
  })(),
  glowMat = new SpriteMaterial({
    map: WT,
    blending: AdditiveBlending,
    depthWrite: !1,
    transparent: !0
  });
function Qv(i, e, t) {
  let n = new Sprite(glowMat);
  return n.scale.setScalar(t), n.position.copy(e), i.add(n), glowSprites.push(n), n;
}
function Ac(i, e, t) {
  let n = new Group();
  n.position.set(i, 2.35, e), n.rotation.y = t, scene.add(n);
  let d = new Mesh(new SphereGeometry(0.022, 10, 8), new MeshBasicMaterial({
    color: 16765578
  }));
  d.scale.set(0.8, 1.9, 0.8), d.position.set(0, 0.255, 0.32), n.add(d), flameMeshes.push(d), Qv(n, new Vector3(0, 0.26, 0.32), 0.5);
}
Ac(-halfW + 0.02, 2.75, Math.PI / 2), Ac(-halfW + 0.02, -2.75, Math.PI / 2), Ac(halfW - 0.02, -1.4, -Math.PI / 2), Ac(-2.6, -halfD + 0.02, 0), Ac(2.6, -halfD + 0.02, 0), Ac(0.2, halfD - 0.02, Math.PI);
for (let [x, y, z, s] of [[3.5, 1.005, 3.3, 0.35], [-1.3, 2.655, -3.6, 0.35], [1.3, 2.655, -3.6, 0.35], [-3.5, 0.143, 3.68, 0.6]]) {
  let c = new Mesh(new SphereGeometry(0.016, 10, 8), new MeshBasicMaterial({
    color: 16765066
  }));
  c.scale.y = 2.2, c.position.set(x, y, z), scene.add(c), flameMeshes.push(c), Qv(scene, new Vector3(x, y, z), s);
}
var shaftMat = new ShaderMaterial({
  uniforms: {
    uTime: {
      value: 0
    },
    uFade: {
      value: 1
    },
    uCol: {
      value: new Color(1, 0.8, 0.52)
    }
  },
  transparent: !0,
  depthWrite: !1,
  blending: AdditiveBlending,
  side: DoubleSide,
  vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vWP;
    void main(){ vec4 wp=modelMatrix*vec4(position,1.); vWP=wp.xyz; vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-wp.xyz); vY=uv.y; gl_Position=projectionMatrix*viewMatrix*wp; }`,
  fragmentShader: `varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vWP; uniform float uTime, uFade; uniform vec3 uCol;
    float h(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){
      float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
      float along = smoothstep(0.0, 0.25, vY) * smoothstep(1.0, 0.55, vY);
      float flick = 0.85 + 0.15*sin(uTime*0.4 + vWP.z*1.7);
      float a = edge * along * flick * 0.42 * uFade;
      gl_FragColor = vec4(uCol*a, a);
    }`
});
function XT(i) {
  let e = new Vector3(winX, 2.4, i),
    t = new Vector3(-halfW + 3.6, 0, i - 0.9);
  for (let [n, s] of [[-0.68, 0.75], [0.68, 0.75], [-0.68, -0.55], [0.68, -0.55]]) {
    let r = e.clone().add(new Vector3(0, s, n)),
      a = t.clone().add(new Vector3(0, s * 0.6, n * 1.4)),
      o = r.distanceTo(a),
      c = new CylinderGeometry(0.62, 1, o, 4, 1, !0);
    c.rotateY(Math.PI / 4);
    let l = new Mesh(c, shaftMat);
    l.position.copy(r).add(a).multiplyScalar(0.5), l.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), r.clone().sub(a).normalize()), l.scale.set(1, 1, 0.7), l.renderOrder = 4, scene.add(l);
  }
}
XT(winZs[0]);
var jT = {
    uniforms: {
      uTime: {
        value: 0
      }
    }
  },
  gltf = new GLTFLoader(firstLoad);
gltf.setMeshoptDecoder(MeshoptDecoder), gltf.setKTX2Loader(ktx);
var composer = new EffectComposer(renderer, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: LITE ? 0 : PHONE ? 4 : 2 }));
composer.setPixelRatio(PR.now), composer.setSize(innerWidth, innerHeight);
composer.addPass(new RenderPass(scene, camera));
var bloom = new UnrealBloomPass(new Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.75, 0.82);
composer.addPass(bloom), LITE && (bloom.enabled = !1);
{
  let i = bloom.setSize.bind(bloom);
  bloom.setSize = (e, t) => i(Math.ceil(e / (PHONE ? 4 : 2)), Math.ceil(t / (PHONE ? 4 : 2)));
}
var grade = new ShaderPass({
  uniforms: {
    tDiffuse: {
      value: null
    },
    uTime: {
      value: 0
    },
    uVig: {
      value: 1.35
    },
    uWet: {
      value: 0
    },
    uBlur: {
      value: 0
    },
    uSorrow: {
      value: 0
    },
    uFocus: {
      value: new Vector4(0.5, 0.5, 0.2, 0)
    },
    uAsp: {
      value: 1.6
    }
  },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uWet, uSorrow, uAsp, uBlur; uniform vec4 uFocus; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (uWet > 0.002) {             // tears: the view swims and softens, most at the edges
        vec2 dd = vUv - 0.5; float e = uWet * 0.012 * dot(dd, dd) * 4.0;
        vec2 w = vec2(sin(vUv.y * 38.0 + uTime * 1.7), cos(vUv.x * 31.0 + uTime * 1.3)) * uWet * 0.0012 * (0.3 + 2.0 * dot(dd, dd));
        vec3 s = texture2D(tDiffuse, vUv + w).rgb * 0.2;
        for (int i = 0; i < 6; i++) { float a = float(i) * 1.047; s += texture2D(tDiffuse, vUv + w + vec2(cos(a), sin(a)) * e).rgb * (0.8 / 6.0); }
        c = mix(c, s, min(1.0, uWet * 0.7)); }
      if (uBlur > 0.01) {              // eyes that have only just opened: nothing is sharp yet
        vec3 s = c; float r = 0.022 * uBlur * uBlur + 0.006 * uBlur; for (int i = 0; i < 22; i++) { float a = float(i) * 2.39996, k = sqrt((float(i) + 0.5) / 22.0) * r; s += texture2D(tDiffuse, vUv + vec2(cos(a) / uAsp, sin(a)) * k).rgb; }
        c = mix(c, s / 23.0, min(1.0, uBlur * 3.0)); }
      if (uFocus.w > 0.002) {         // what she holds is sharp; the room behind it softens away
        vec2 fd = (vUv - uFocus.xy) * vec2(uAsp, 1.0); float m = smoothstep(uFocus.z, uFocus.z * 2.2, length(fd)) * uFocus.w;
        if (m > 0.01) { vec3 s = c * 0.16; float e = 0.0075 * m;
          for (int i = 0; i < 7; i++) { float a = float(i) * 0.8976 + 0.3; s += texture2D(tDiffuse, vUv + vec2(cos(a) / uAsp, sin(a)) * e).rgb * 0.12; }
          c = mix(c, s, min(1.0, m)); } }
      float l = dot(c, vec3(0.299,0.587,0.114));
      c = mix(vec3(l), c, 0.92);                                   // rich but not loud
      c = pow(max(c, 0.0), vec3(1.14));                             // deeper shadows, more contrast
      c += vec3(-0.010, 0.006, 0.016) * (1.0 - smoothstep(0.0, 0.25, l));  // teal in the shadows
      c *= mix(vec3(1.0), vec3(1.10, 1.0, 0.84), smoothstep(0.25, 0.9, l));  // amber in the light
      if (uSorrow > 0.002) {          // sorrow: most of the colour drained to a cool grey, the blacks lifted a little; still in colour
        float ls = dot(c, vec3(0.299,0.587,0.114)); vec3 g = mix(vec3(ls), c, 0.6) * vec3(0.95, 0.98, 1.03);
        g = g * 0.82 + vec3(0.012, 0.014, 0.018); c = mix(c, g, uSorrow); }
      vec2 d = vUv - 0.5; c *= 1.0 - uVig * dot(d*vec2(0.9,1.1), d*vec2(0.9,1.1));
      gl_FragColor = vec4(c, 1.0);
    }`
});
composer.addPass(grade), composer.addPass(new OutputPass());
var her = {
    root: null,
    bones: {},
    clips: {},
    mixer: null,
    act: null,
    cur: null,
    ready: !1,
    uKnee: {
      value: 0
    }
  },
  loadHer = async () => {
    let i = await gltf.loadAsync(MODELS + "her.glb"),
      e = new Group();
    e.add(i.scene), scene.add(e), e.visible = !1, i.scene.traverse(t => {
      t.isMesh && (t.frustumCulled = !1, t.material && (t.material.side = DoubleSide, t.material.normalScale && t.material.normalScale.setScalar(.35), t.material.metalness = 0, t.material.roughness = Math.max(t.material.roughness ?? 0.8, 0.7))), t.isBone && (her.bones[t.name] = t);
    }), i.scene.traverse(t => {
      t.isMesh && t.name === "Gown" && (t.material.onBeforeCompile = n => {
        n.uniforms.uKnee = her.uKnee, n.vertexShader = `varying float vRY;
` + n.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vRY = position.y;`), n.fragmentShader = `uniform float uKnee; varying float vRY;
` + n.fragmentShader.replace("void main() {", `void main() {
 if (uKnee > 0.5 && vRY < -0.40) discard;`);
      }, t.material.side = DoubleSide, t.material.needsUpdate = !0);
    }), her.mixer = new AnimationMixer(i.scene);
    for (let t of i.animations) her.clips[t.name] = t;
    return her.root = e, her.ready = !0, e;
  };
var letterSheet = {
  mesh: null,
  centre: null,
  size: [0.21, 0.297],
  col: 0.8
};
var letterReady = (async () => {
  let i = await (await fetch("./hand.json")).json();
  letterSheet.G = i;
  let e = 1400,
    t = 1980,
    n = document.createElement("canvas");
  n.width = e, n.height = t;
  let s = n.getContext("2d"),
    r = /* @__PURE__ */(_ => () => (_ = _ * 1664525 + 1013904223 >>> 0) / 4294967296)(11),
    a = s.createRadialGradient(e * 0.5, t * 0.45, e * 0.1, e * 0.5, t * 0.5, e * 0.9);
  a.addColorStop(0, "#dcc48e"), a.addColorStop(0.6, "#cfb276"), a.addColorStop(1, "#a07f45"), s.fillStyle = a, s.fillRect(0, 0, e, t);
  for (let _ = 0; _ < 9e3; _++) s.fillStyle = `rgba(${90 + r() * 60},${70 + r() * 40},${40 + r() * 30},${r() * 0.05})`, s.fillRect(r() * e, r() * t, 1 + r() * 2, 1 + r() * 2);
  let o = (_, v, M, S, y) => {
    let w = s.createRadialGradient(_, v, M * (y ? 0.82 : 0), _, v, M);
    w.addColorStop(0, `rgba(150,110,55,${y ? 0 : S})`), w.addColorStop(y ? 0.9 : 1, `rgba(140,100,50,${y ? S : 0})`), y && w.addColorStop(1, "rgba(140,100,50,0)"), s.fillStyle = w, s.beginPath(), s.arc(_, v, M, 0, Math.PI * 2), s.fill();
  };
  for (let _ = 0; _ < 70; _++) o(r() * e, r() * t, 4 + r() * 24, 0.12 + r() * 0.14, !1);
  for (let _ = 0; _ < 6; _++) {
    let v = r() * e,
      M = r() * t,
      S = 120 + r() * 220;
    o(v, M, S, 0.1, !1), o(v, M, S, 0.16, !0);
  }
  o(e * 0.2, t * 0.97, 170, 0.12, !1), o(e * 0.85, t * 0.96, 150, 0.1, !1), o(e * 0.88, t * 0.04, 120, 0.08, !1);
  let c = document.createElement("canvas");
  c.width = e, c.height = t;
  let l = Math.round(e * letterSheet.col);
  handwrite(c, i, {
    ink: "#2e1c0e",
    xh: 24,
    width: 0.13,
    seed: 21,
    lineHeight: 2.25,
    fixed: {
      mx: Math.round((e - l) / 2),
      my: 150
    }
  }).write(LETTER.replace(/\s*Your mother\s*$/, ""), !0), letterSheet.sig = {};
  for (let [_, v, M, S] of [["love", "Love,", 0.5, 0.835], ["mother", "Mother", 0.56, 0.895]]) {
    let y = document.createElement("canvas");
    y.width = e, y.height = t, handwrite(y, i, {
      ink: "#2e1c0e",
      xh: 26,
      width: 0.13,
      seed: _ === "love" ? 31 : 37,
      lineHeight: 2.25,
      fixed: {
        mx: Math.round(e * M),
        my: Math.round(t * S)
      }
    }).write(v, !0);
    let R = y.getContext("2d").getImageData(0, 0, e, t).data,
      E = e,
      P = 0,
      N = t,
      z = 0;
    for (let I = 0; I < t; I += 2) for (let U = 0; U < e; U += 2) R[(I * e + U) * 4 + 3] > 40 && (E = Math.min(E, U), P = Math.max(P, U), N = Math.min(N, I), z = Math.max(z, I));
    let L = c.getContext("2d").getTransform();
    letterSheet.sig[_] = [(E + P) / 2 / e + L.e / e, (N + z) / 2 / t + L.f / t, (P - E) / 2 / e + 0.012, (z - N) / 2 / t + 8e-3], c.getContext("2d").drawImage(y, 0, 0);
  }
  s.globalAlpha = 0.9, s.drawImage(c, 0, 0), s.globalAlpha = 1, s.save(), s.globalCompositeOperation = "multiply", o(e * 0.6, t * 0.74, 50, 0.25, !0), s.restore(), s.save(), s.globalAlpha = 0.25, s.fillStyle = "#e8d9b8", s.beginPath(), s.arc(e * 0.6, t * 0.74, 42, 0, Math.PI * 2), s.fill(), s.restore();
  let d = letterSheet.folds = [{
    h: !0,
    f: _ => 0.322 + 0.024 * _ + 4e-3 * Math.sin(_ * 7.1 + 0.6),
    k: 1
  }, {
    h: !0,
    f: _ => 0.678 - 0.021 * _ + 5e-3 * Math.sin(_ * 5.3 + 2.1),
    k: 1
  }, {
    h: !1,
    f: _ => 0.512 - 0.026 * _ + 4e-3 * Math.sin(_ * 6.7 + 1.2),
    k: 0.8
  }, {
    h: !0,
    f: _ => 0.355 + 0.012 * _,
    k: 0.32,
    a: 0.18,
    b: 0.62
  }];
  for (let _ of d) {
    let M = _.a ?? 0,
      S = _.b ?? 1;
    for (let [y, w, R] of [[-3, "90,65,35", 3], [0, "70,50,25", 2.4], [3, "255,248,230", 3]]) {
      s.lineWidth = R * (0.7 + 0.3 * _.k);
      for (let E = 0; E < 90; E++) {
        let P = M + (S - M) * E / 90,
          N = M + (S - M) * (E + 1) / 90,
          z = _.k * (0.55 + 0.45 * Math.sin(P * 13 + y) * Math.sin(P * 5.3 + 1));
        s.strokeStyle = `rgba(${w},${((y === 0 ? 0.42 : y < 0 ? 0.28 : 0.45) * z).toFixed(3)})`, s.beginPath(), _.h ? (s.moveTo(P * e, _.f(P) * t + y), s.lineTo(N * e, _.f(N) * t + y)) : (s.moveTo(_.f(P) * e + y, P * t), s.lineTo(_.f(N) * e + y, N * t)), s.stroke();
      }
    }
  }
  for (let _ = 0; _ < 14; _++) {
    let v = r() * e,
      M = r() * t,
      S = r() * Math.PI,
      y = 40 + r() * 140;
    s.strokeStyle = "rgba(80,60,30,0.10)", s.lineWidth = 1.5, s.beginPath(), s.moveTo(v, M), s.lineTo(v + Math.cos(S) * y, M + Math.sin(S) * y), s.stroke();
  }
  let u = s.createLinearGradient(0, 0, e, 0);
  u.addColorStop(0, "rgba(95,62,25,0.55)"), u.addColorStop(0.06, "rgba(0,0,0,0)"), u.addColorStop(0.94, "rgba(0,0,0,0)"), u.addColorStop(1, "rgba(95,62,25,0.55)"), s.fillStyle = u, s.fillRect(0, 0, e, t);
  {
    let _ = s.createLinearGradient(0, 0, 0, t);
    _.addColorStop(0, "rgba(95,62,25,0.5)"), _.addColorStop(0.05, "rgba(0,0,0,0)"), _.addColorStop(0.95, "rgba(0,0,0,0)"), _.addColorStop(1, "rgba(95,62,25,0.5)"), s.fillStyle = _, s.fillRect(0, 0, e, t);
  }
  s.save(), s.globalCompositeOperation = "multiply", s.fillStyle = "rgb(240,222,180)", s.fillRect(0, 0, e, t), s.restore();
  let f = new CanvasTexture(n);
  f.colorSpace = SRGBColorSpace, f.anisotropy = 8;
  let [p, b] = letterSheet.size,
    g = new PlaneGeometry(p, b, 36, 80),
    m = g.attributes.position;
  for (let _ = 0; _ < m.count; _++) {
    let v = m.getX(_),
      M = m.getY(_),
      S = v / p + 0.5,
      y = 0.5 - M / b,
      w = (z, L) => Math.max(0, 1 - Math.abs(z) / L),
      R = letterSheet.folds,
      E = 45e-4 * (w(y - R[0].f(S), 0.17) - w(y - R[1].f(S), 0.19)) + 25e-4 * w(S - R[2].f(y), 0.23) + 8e-4 * w(y - R[3].f(S), 0.05) * (S > 0.18 && S < 0.62 ? 1 : 0),
      P = Math.max(0, Math.abs(S - 0.5) * 2 - 0.75) * 4,
      N = Math.max(0, Math.abs(y - 0.5) * 2 - 0.75) * 4;
    E += 6e-3 * P * N + 2e-3 * (P * P + N * N), E += 11e-4 * Math.sin(S * 23 + y * 7) * Math.sin(y * 17 - S * 5) + 6e-4 * Math.sin(S * 41 - y * 13 + 0.7), m.setZ(_, E);
  }
  g.computeVertexNormals(), g.rotateX(-Math.PI / 2);
  let x = new Mesh(g, new MeshStandardMaterial({
    map: f,
    roughness: 0.92,
    metalness: 0,
    side: DoubleSide
  }));
  return x.position.set(1.95, 0.727, 1.22), x.rotation.y = -Math.PI / 2 + 0.14, x.receiveShadow = !1, x.castShadow = !1, x.material.transparent = !0, x.material.opacity = 1, x.material.depthWrite = !0, x.renderOrder = 10, x.material.polygonOffset = !0, x.material.polygonOffsetFactor = -2, x.material.polygonOffsetUnits = -2, scene.add(x), letterSheet.mesh = x, x;
})();
var bird = {
  root: null,
  mixer: null,
  acts: {},
  ready: !1
};
{
  bird.cage = {
    min: new Vector3(-4.7621, 0.7574, -0.1421),
    max: new Vector3(-4.4948, 1.1283, 0.1541),
    c: new Vector3(-4.6285, 0.9428, 6e-3)
  }, bird.perchY = 0.8835, bird.floorY = 0.7634, bird.dish = new Vector3(-4.5585, 0.7694, 0.096);
}
async function loadRobin() {
  let l = await gltf.loadAsync(MODELS + "robin.glb"),
    h = l.scene,
    d = new Box3().setFromObject(h),
    u = d.getSize(new Vector3()),
    f = 0.13 / Math.max(u.x, u.z);
  h.scale.setScalar(f), h.position.y = -d.min.y * f, h.traverse(b => {
    b.isMesh && (b.material && (b.material.metalness = 0, b.material.roughness = 0.85, b.material.emissiveMap = b.material.map, b.material.emissive.setRGB(.34, .27, .2)));
  });
  let p = new Group();
  p.add(h), scene.add(p), bird.root = p, bird.mixer = new AnimationMixer(h);
  for (let b of l.animations) {
    let g = bird.mixer.clipAction(b);
    g.play(), g.setEffectiveWeight(0), bird.acts[b.name] = g;
  }
  return bird.ready = !0, p;
}

var l2 = [[5, "Idle", "c", "w", 1], [2.6, "Call", "c", "w", 1], [2.4, "Idle2", "c", "r", 1], [0.9, "Walk", "w", "w", 1.2], [1.3, "Fly", "w", "w", 1.1], [4, "Idle", "w", "w", 0.8], [2.4, "Call2", "w", "w", 0.9], [0.9, "Walk", "r", "r", 1.2], [3.5, "Idle2", "r", "r", 0.7], [0.7, "Fly", "d", "w", 1], [2.6, "Eat2", "d", "w", 1], [0.8, "Fly", "c", "w", 1], [3, "Idle", "c", "w", 0.8]],
  h2 = [[9, "Idle2", "c", "r", 0.35], [6, "Idle", "c", "w", 0.3]],
  u2 = i => i.reduce((e, t) => e + t[0], 0);
function Bv(i) {
  let e = bird.cage,
    t = (e.max.x - e.min.x) * 0.34;
  return i === "d" ? new Vector3(bird.dish.x - 0.035, bird.floorY, bird.dish.z) : new Vector3(e.c.x + (i === "w" ? -t : i === "r" ? t : 0), bird.perchY + 55e-4, e.c.z);
}
var birdFrustum = new Frustum(), birdM = new Matrix4(), birdBall = new Sphere(new Vector3(), .16);
function birdSeen() {
  if (camera.position.distanceTo(bird.root.position) < 1.3) return !0;
  birdFrustum.setFromProjectionMatrix(birdM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)), birdBall.center.copy(bird.cage.c), birdBall.radius = .34;
  return birdFrustum.intersectsSphere(birdBall);
}
function moveBird(i) {
  // nothing of the robin is drawn, or even moved, while he is out of the picture
  if (!bird.ready) return;
  let near = pov.beat && /^(win|cage2|birdpov|write)$/.test(pov.beat.id) || camera.position.x < -1.5;
  if (bird.root.visible = !bird.gone && near && birdSeen(), !bird.root.visible) return;
  if (bird.ov) {
    let m = bird.ov(i);
    for (let [_, v] of Object.entries(bird.acts)) v.setEffectiveWeight(_ === m.clip ? 1 : 0);
    let x = bird.acts[m.clip];
    if (x && (x.time = m.ct % x.getClip().duration), bird.mixer.update(0), bird.root.position.copy(m.pos), bird.root.rotation.y = m.look, bird.root.scale.setScalar(1), bird.root.updateMatrixWorld(!0), m.y !== null && bird.feet && bird.feet.length) {
      let _ = 1 / 0,
        v = new Vector3();
      for (let M of bird.feet) _ = Math.min(_, M.getWorldPosition(v).y);
      bird.root.position.y += m.y - _;
    }
    m.post && (m.post(bird), bird.root.updateMatrixWorld(!0));
    return;
  }
  let e = tod.night ? h2 : l2,
    t = u2(e),
    n = i % t,
    s = 0;
  for (; n > e[s][0];) n -= e[s][0], s = (s + 1) % e.length;
  let r = e[s],
    a = e[(s + e.length - 1) % e.length],
    o = Math.min(1, n / 0.3);
  for (let [m, x] of Object.entries(bird.acts)) x.setEffectiveWeight(m === r[1] ? o : m === a[1] && m !== r[1] ? 1 - o : 0);
  let c = bird.acts[r[1]];
  c && (c.time = n * r[4] % c.getClip().duration);
  let l = bird.acts[a[1]];
  l && a[1] !== r[1] && (l.time = Math.min(l.time, l.getClip().duration - 0.01)), bird.mixer.update(0);
  let h = Bv(a[2]),
    d = Bv(r[2]),
    u = r[1] === "Walk" || r[1] === "Fly",
    f = u ? MathUtils.smoothstep(n / r[0], 0, 1) : 1,
    p = h.clone().lerp(d, f);
  if (r[1] === "Fly" && (p.y += Math.sin(Math.PI * f) * (r[2] === a[2] ? 0.05 : 0.03)), bird.root.position.copy(p), bird.root.updateMatrixWorld(!0), r[1] !== "Fly" && (bird.feet || (bird.feet = [], bird.root.traverse(m => {
    m.isBone && /Tarsus_2/.test(m.name) && bird.feet.push(m);
  })), bird.feet.length)) {
    let m = 1 / 0,
      x = new Vector3();
    for (let M of bird.feet) m = Math.min(m, M.getWorldPosition(x).y);
    let _ = r[2] === "d" ? bird.floorY : bird.perchY + 55e-4,
      v = u ? Math.max(0, (f - 0.85) / 0.15) : 1;
    bird.root.position.y += (_ - m) * v;
  }
  let b = r[3] === "w" ? -Math.PI / 2 : Math.PI / 2,
    g = bird.root.rotation.y + (b + (u ? 0 : Math.sin(i * 0.7) * 0.12) - bird.root.rotation.y) * 0.12;
  bird.root.rotation.y = g, bird.root.scale.set(tod.night ? 1.08 : 1, tod.night ? 0.94 : 1, tod.night ? 1.08 : 1);
}
function l_(i) {
  let e = camera.aspect;
  if (e >= 1.3) return i;
  let t = 2 * Math.atan(Math.tan(i * Math.PI / 360) * 1.78) * (e < 0.8 ? 0.62 : 0.8);
  return Math.min(68, Math.max(i, 2 * Math.atan(Math.tan(t / 2) / e) * 180 / Math.PI));
}
function Hh(i) {
  let e = l_(i);
  Math.abs(camera.fov - e) > 1e-3 && (camera.fov = e, camera.updateProjectionMatrix());
}
var beatGain = {
    lapse: 1.5,
    record: 1.05,
    dawn: 1.9,
    wake: 1.4,
    tea: 0.75,
    win: 1.53,
    eve: 1.53,
    drawerShut: 0.99,
    bed: 1.17,
    drawer: 0.98,
    sofa: 0.75,
    warm: 0.89,
    pick: 0.76,
    read: 1.27,
    place: 0.6,
    burn: 0.85,
    nextLapse: 1.31,
    cage2: 1.13,
    birdpov: 0.89,
    write: 1.39
  },
  pov = {
    gainD: 3.9,
    gainN: 1.8,
    ready: !1,
    i: -1,
    local: 0,
    beat: null,
    lid: 1,
    wet: 0,
    baked: !1,
    move: {},
    arms: null,
    H: null,
    live: null
  },
  bakeU = {
    mix: {
      value: 0
    },
    k: {
      value: 6
    },
    gain: {
      value: 1
    },
    tint: {
      value: new Color(1, 1, 1)
    },
    flick: {
      value: 0
    },
    cut0: {
      value: new Vector3(9, 9, 9)
    },
    cut1: {
      value: new Vector3(9, 9, 9)
    }
  },
  Lv = MathUtils.degToRad,
  Dv = {
    relax: {
      index: [10, 14, 8],
      middle: [12, 16, 9],
      ring: [14, 18, 10],
      pinky: [17, 20, 12],
      thumb: [4, 8, 8]
    },
    sheet: {
      index: [16, 18, 6],
      middle: [20, 22, 8],
      ring: [30, 34, 16],
      pinky: [36, 40, 20],
      thumb: [-6, 4, 12],
      spread: {
        thumb: -14
      }
    },
    pinch: {
      index: [30, 42, 24],
      middle: [34, 46, 24],
      ring: [42, 52, 28],
      pinky: [48, 56, 30],
      thumb: [32, 18, 26],
      spread: {
        thumb: 14
      }
    },
    hook: {
      index: [52, 74, 40],
      middle: [56, 78, 42],
      ring: [62, 80, 44],
      pinky: [66, 82, 46],
      thumb: [6, 10, 10]
    },
    grip: {
      index: [64, 82, 46],
      middle: [68, 86, 48],
      ring: [72, 88, 50],
      pinky: [76, 90, 52],
      thumb: [26, 30, 26],
      spread: {
        thumb: 16
      }
    },
    flat: {
      index: [3, 5, 3],
      middle: [3, 5, 3],
      ring: [4, 6, 3],
      pinky: [5, 7, 4],
      thumb: [2, 4, 4]
    },
    open: {
      index: [2, 4, 3],
      middle: [3, 5, 3],
      ring: [4, 6, 4],
      pinky: [6, 8, 5],
      thumb: [-6, 2, 4],
      spread: {
        index: -7,
        middle: -2,
        ring: 3,
        pinky: 9,
        thumb: -16
      }
    },
    point: {
      index: [6, 10, 6],
      middle: [58, 80, 44],
      ring: [64, 84, 46],
      pinky: [68, 86, 48],
      thumb: [22, 24, 18],
      spread: {
        thumb: 12
      }
    },
    fist: { index: [66, 92, 46], middle: [70, 94, 48], ring: [74, 95, 50], pinky: [78, 96, 52], thumb: [30, 36, 34], spread: { thumb: 18 } },
    push: { index: [16, 20, 12], middle: [12, 18, 12], ring: [16, 22, 14], pinky: [22, 28, 18], thumb: [10, 14, 12], spread: { index: -3, ring: 2, pinky: 5, thumb: -6 } },
    rub: { index: [-3, -2, -1], middle: [-3, -2, -1], ring: [-3, -2, -1], pinky: [-2, -2, -1], thumb: [-2, 4, 6], spread: { index: -1, pinky: 2, thumb: -10 } },
    ball: {
      index: [40, 48, 30],
      middle: [44, 52, 32],
      ring: [48, 56, 34],
      pinky: [52, 58, 36],
      thumb: [28, 26, 22],
      spread: {
        thumb: 18
      }
    }
  },
  OT = ["index", "middle", "ring", "pinky"];
function Nv(i, e = 0.01) {
  let t = a => {
      let o = new Group();
      o.name = "hand_" + a;
      let c = cloneSkinned(i);
      c.scale.set(a === "L" ? -e : e, e, e), o.add(c);
      let l = {};
      c.traverse(u => {
        u.isBone && (l[u.name.replace(/\./g, "").replace(/_\d+$/, "").replace(/R$/, "")] = u), u.isMesh && (u.frustumCulled = !1, u.castShadow = !0, u.receiveShadow = !0);
      });
      for (let u of Object.values(l)) u.userData.rest = u.quaternion.clone();
      o.updateMatrixWorld(!0);
      let h = l.hand.getWorldPosition(new Vector3()),
        d = l.forearm.getWorldPosition(new Vector3());
      return {
        side: a,
        anchor: o,
        root: c,
        B: l,
        pose: null,
        armDir: d.sub(h).normalize(),
        wristL: h
      };
    },
    n = {
      R: t("R"),
      L: t("L")
    };
  n.setPose = (a, o, c = 1, l) => {
    let h = n[a],
      d = Dv[o] || Dv.relax;
    for (let p of Object.values(h.B)) p.quaternion.copy(p.userData.rest);
    let u = new Quaternion(),
      f = new Euler();
    for (let p of [...OT, "thumb"]) {
      let b = l && l[p] || d[p];
      if (b) for (let g = 0; g < 3; g++) {
        let m = p === "thumb" ? `thumb0${g + 1}` : `f_${p}0${g + 1}`,
          x = h.B[m];
        if (!x) continue;
        let _ = g === 0 && d.spread && d.spread[p] ? Lv(d.spread[p]) * c : 0;
        f.set(Lv(b[g]) * c, 0, _), u.setFromEuler(f), x.quaternion.copy(x.userData.rest).multiply(u);
      }
    }
    h.pose = o, h.root.updateMatrixWorld(!0);
  };
  let s = (a, o) => {
      let c = a.B[o === "thumb" ? "thumb03" : `f_${o}03`],
        l = a.B[o === "thumb" ? "thumb02" : `f_${o}02`],
        h = c.getWorldPosition(new Vector3()),
        d = l.getWorldPosition(new Vector3());
      return h.clone().add(h.clone().sub(d).multiplyScalar(0.62));
    },
    r = (a, o, c) => a.B[o === "thumb" ? `thumb0${c}` : `f_${o}0${c}`].getWorldPosition(new Vector3());
  return n.gripPoint = (a, o) => {
    let c = n[a];
    c.anchor.updateMatrixWorld(!0);
    let l;
    if (o === "pinch") l = s(c, "thumb").lerp(s(c, "index"), 0.5);else if (o === "sheet") l = s(c, "thumb").lerp(r(c, "index", 3), 0.5);else if (o === "hook") l = r(c, "index", 2).lerp(r(c, "middle", 3), 0.5);else if (o === "grip") l = r(c, "middle", 2).lerp(r(c, "index", 2), 0.5);else if (o === "tip") l = s(c, "index");else if (o === "tips") l = s(c, "index").add(s(c, "middle")).add(s(c, "ring")).multiplyScalar(1 / 3);else if (o === "knuckle") { l = r(c, "index", 2).lerp(r(c, "middle", 2), .5); let b = c.B.hand.getWorldPosition(new Vector3()); l.addScaledVector(l.clone().sub(b).normalize(), .008); }else if (o === "palm" || o === "ball") {
      l = c.B.hand.getWorldPosition(new Vector3()).lerp(r(c, "middle", 1), 0.62);
      let h = new Vector3(0, 0, 1).applyQuaternion(c.anchor.getWorldQuaternion(new Quaternion()));
      l.addScaledVector(h, o === "ball" ? 0.04 : 0.012);
    } else l = r(c, "middle", 1);
    return c.anchor.worldToLocal(l);
  }, n.place = (a, o, c, l, h, d, u = 0.85) => {
    let f = n[a],
      p = c.clone().normalize(),
      b = l.clone().sub(p.clone().multiplyScalar(l.dot(p))).normalize(),
      g = new Vector3().crossVectors(p, b),
      m = new Matrix4().makeBasis(g, p, b);
    f.anchor.quaternion.setFromRotationMatrix(m), f.anchor.position.set(0, 0, 0), f.anchor.updateMatrixWorld(!0);
    let x = n.gripPoint(a, h);
    if (d) {
      let _ = f.armDir.clone().applyQuaternion(f.anchor.quaternion),
        v = d.clone().sub(o).normalize(),
        M = new Quaternion().setFromUnitVectors(_, v);
      M.slerp(new Quaternion(), 1 - u), f.anchor.quaternion.premultiply(M);
    }
    f.anchor.position.copy(o).sub(x.applyQuaternion(f.anchor.quaternion)), f.anchor.updateMatrixWorld(!0);
  }, n;
}
/** the baked light: two light maps (day and night) that the hour of the day mixes, over the
    piece's own picture. kind "lm": light maps; "vc": light kept in the points of the mesh.
    shiny: metal, lacquer and leather also catch the light of the fire and the window. */
function bakedMaterial(src, kind, maps, tri, shiny) {
  let m = shiny ? new MeshStandardMaterial({ map: src.map, normalMap: src.normalMap, roughnessMap: src.roughnessMap, metalnessMap: src.metalnessMap, roughness: src.roughness, metalness: src.metalness, normalScale: src.normalScale }) : new MeshBasicMaterial({ map: src.map || null });
  m.color.copy(src.color || new Color(1, 1, 1)), m.transparent = !!src.transparent, m.opacity = src.opacity ?? 1, m.alphaTest = src.alphaTest || 0, m.side = src.side ?? FrontSide, m.depthWrite = src.depthWrite ?? !0;
  let lm = kind === "lm", tint = tri !== null && tri !== void 0 || lm && !shiny && src.userData.tinted;
  m.onBeforeCompile = r => {
    Object.assign(r.uniforms, { uMix: bakeU.mix, uK: bakeU.k, uGain: bakeU.gain, uTint: bakeU.tint, uFlick: bakeU.flick, uCut0: bakeU.cut0, uCut1: bakeU.cut1 });
    lm && Object.assign(r.uniforms, { tD: maps.day, tN: maps.night });
    tri && Object.assign(r.uniforms, { tTD: STONE(tri.set, "diff"), tTA: STONE(tri.set, "arm"), uTS: { value: tri.scale }, uTAO: { value: tri.ao ?? .85 } });
    r.vertexShader = r.vertexShader.replace("#include <common>", `#include <common>
      varying vec3 vCutP; ${lm ? "attribute vec2 uv1; varying vec2 vLM;" : "attribute vec4 _day, _night; varying vec3 vLd, vLn;"} ${tint ? "attribute vec4 _tint; varying vec3 vTint;" : ""}`).replace("#include <begin_vertex>", `#include <begin_vertex>
      ${lm ? "vLM = uv1;" : "vLd = _day.rgb; vLn = _night.rgb;"} ${tint ? "vTint = _tint.rgb * _tint.rgb;" : ""} vCutP = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    let light = `vec3 ld = ${lm ? "texture2D(tD, vLM).rgb" : "vLd"}, ln = ${lm ? "texture2D(tN, vLM).rgb" : "vLn"};
        float nearFire = exp(-length(vCutP - vec3(0., .45, -3.4)) * .42);
        vec3 lit = mix(ld * ld * uTint, ln * ln, uMix) * uK * uGain * (1. + uFlick * nearFire * (.35 + .65 * uMix));`;
    // very bright places keep their colour instead of burning out to white
    let knee = "{ float l = max(X.r, max(X.g, X.b)); X *= l > .7 ? (.7 + .75 * (1. - exp(-(l - .7) / .75))) / l : 1.; }";
    r.fragmentShader = r.fragmentShader.replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
      if (all(greaterThan(vCutP, uCut0)) && all(lessThan(vCutP, uCut1))) discard;`).replace("#include <common>", `#include <common>
      varying vec3 vCutP; uniform vec3 uCut0, uCut1, uTint; uniform float uMix, uK, uGain, uFlick; ${lm ? "uniform sampler2D tD, tN; varying vec2 vLM;" : "varying vec3 vLd, vLn;"} ${tint ? "varying vec3 vTint;" : ""} ${tri ? "uniform sampler2D tTD, tTA; uniform float uTS, uTAO;" : ""}`);
    if (shiny) r.fragmentShader = r.fragmentShader.replace("#include <opaque_fragment>", `{ ${light} vec3 X = diffuseColor.rgb * (1. - .35 * metalnessFactor) * lit; ${knee}
      float dim = clamp(dot(lit, vec3(.6)), 0., 1.); outgoingLight = X + min((reflectedLight.directSpecular + reflectedLight.indirectSpecular) * (.25 + .75 * dim), vec3(.9)); }
      #include <opaque_fragment>`);
    else r.fragmentShader = r.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      ${tint ? "diffuseColor.rgb *= vTint;" : ""}
      ${tri ? `{ vec3 fn = normalize(cross(dFdx(vCutP), dFdy(vCutP))), tb = pow(abs(fn), vec3(6.)); tb /= tb.x + tb.y + tb.z;   // the stone's picture laid on from three sides
        vec2 ux = vec2(vCutP.z, -vCutP.y) * uTS, uy = ${tri.uvRot ? "vec2(vCutP.z, -vCutP.x)" : "vec2(vCutP.x, -vCutP.z)"} * uTS, uz = vec2(vCutP.x, -vCutP.y) * uTS;
        vec3 td = texture2D(tTD, ux).rgb * tb.x + texture2D(tTD, uy).rgb * tb.y + texture2D(tTD, uz).rgb * tb.z; float ta = texture2D(tTA, ux).r * tb.x + texture2D(tTA, uy).r * tb.y + texture2D(tTA, uz).r * tb.z;
        diffuseColor.rgb *= td * mix(1., ta, uTAO); }` : ""}
      { ${light} vec3 X = diffuseColor.rgb * lit; ${knee} diffuseColor.rgb = X; }`);
  };
  m.customProgramCacheKey = () => ["bk", kind, tint ? "t" : "", tri ? "s" + (tri.uvRot ? "r" : "") : "", shiny ? "g" : ""].join("");
  return m;
}
async function loadBaked() {
  let maps = {}, L = (a, t) => ((maps[a] ||= {})[t] = { value: null }, picture(`./lm${SMALL}/${a}_${t}.ktx2`, !1, !0).then(x => maps[a][t].value = x)), jobs = ["A", "B", "C"].flatMap(a => [L(a, "day"), L(a, "night")]);
  for (let n of ["medieval_blocks_03", "large_sandstone_blocks_01", "grey_plaster_02", "brown_planks_09"]) jobs.push(STONE(n, "diff").load, STONE(n, "arm").load);
  let [room, extra] = await Promise.all([gltf.loadAsync(MODELS + "room.glb"), gltf.loadAsync(MODELS + "extras.glb"), ...jobs]), all = new Group();
  let named = o => { for (let v = o; v; v = v.parent) if (v.userData && (v.userData.bake || v.userData.item || v.userData.dark)) return v; return o; };
  room.scene.traverse(u => {
    if (!u.isMesh) return;
    let n = named(u), d = n.userData, live = /^(tea_set_01|MOVE_teapot|MOVE_tdrawer)/.test(n.name);
    u.material.userData.tinted = !!u.geometry.attributes._tint;
    u.material = live ? new MeshStandardMaterial({ map: u.material.map, color: 16777215, roughness: .32, metalness: 0 }) : bakedMaterial(u.material, d.bake === "V" ? "vc" : "lm", maps[d.bake], d.tri || null);
  });
  extra.scene.traverse(u => {
    if (!u.isMesh) return; let n = named(u), item = n.userData.item;
    u.material.userData.tinted = !1, u.material = item ? bakedMaterial(u.material, "lm", maps.C, null, item === "gramophone") : (u.material.color.setRGB(.2, .19, .2), bakedMaterial(u.material, "lm", maps.C, null));
    item || (u.material.map = null, u.material.color.setRGB(.13, .13, .15));
  });
  all.add(room.scene, extra.scene), scene.add(all), all.updateMatrixWorld(!0);
  // the pieces that move: several parts of one thing are gathered into one
  let found = {}; all.traverse(u => { let f = (u.name || "").match(/^MOVE_([a-z]+)/); f && !(u.parent && /^MOVE_/.test(u.parent.name)) && (found[f[1]] ||= []).push(u); });
  for (let k in found) { if (found[k].length === 1) pov.move[k] = found[k][0]; else { let g = new Group(); all.add(g), found[k].forEach(u => g.attach(u)), pov.move[k] = g; } }
  pov.room = all, pov.baked = !0;
  let c = windows[0].cas; pov.move.casement && (c.piv.updateMatrixWorld(!0), c.piv.attach(pov.move.casement));
}
var tod = {
  night: 0
};
function liveLights(i, e, t = 1.5) {
  let n = pov.live;
  n && (i === "day" ? (n.hemi.color.set(14673648), n.hemi.groundColor.set(3811868), n.hemi.intensity = 0.95, n.key.color.set(16768176), n.key.intensity = 2.2, n.key.position.set(-6, 4, 1), n.warm.intensity = 0) : (n.hemi.color.set(3820134), n.hemi.groundColor.set(1182728), n.hemi.intensity = 0.55, n.key.color.set(9414870), n.key.intensity = 0.55, n.key.position.set(-6, 4, 1), n.warm.intensity = e ? t : 0, e && n.warm.position.set(...e)));
}
function E2(i, e, t) {
  pov.hold.push(t.clone());
}
function hand(i, e, t, n, s, r, a = 1, o = 1, c, l) {
  pov.hw[i] = {
    kind: e,
    pose: t,
    at: n.clone(),
    f: s.clone(),
    pl: r.clone(),
    reach: a,
    close: o,
    swing: c,
    extra: l
  };
}
pov.hw = {};
function placeHands(i) {
  let e = pov.hands;
  if (e) for (let t of ["R", "L"]) {
    let n = pov.hw[t],
      s = e[t];
    if (!n || n.reach < 0.02) {
      s.anchor.visible = !1;
      continue;
    }
    e.setPose(t, n.pose, 0.3 + 0.7 * n.close, n.extra);
    let r = vec(0, -0.16, 0).addScaledVector(i.clone().sub(n.at).normalize(), 0.1).multiplyScalar(1 - smoother(n.reach, 0, 1)),
      a = pov.lookDir ? pov.lookDir.clone() : vec(0, 0, -1);
    a.y = 0, a.lengthSq() < 1e-6 && a.set(0, 0, -1), a.normalize();
    let o = new Vector3().crossVectors(a, vec(0, 1, 0)).normalize(),
      l = i.clone().addScaledVector(o, t === "R" ? 0.17 : -0.17).add(vec(0, -0.24, 0)).addScaledVector(a, -0.04).clone().add(vec(0, -0.27, 0)).lerp(n.at, 0.22);
    if (e.place(t, n.at.clone().add(r), n.f, n.pl, n.kind, l, n.swing ?? 0.85), s.anchor.visible = !0, !pov.beat.letter && !pov.beat.handsShow) {
      let h = s.B.hand.getWorldPosition(vec(0, 0, 0)).addScaledVector(s.armDir.clone().applyQuaternion(s.anchor.quaternion), 0.115);
      pov.hold.push(h);
    }
  }
}
pov.hold = [], pov.pitch = 0;
function keepWristsOut() {
  if (!pov.hold.length) return pov.gf = null, 0;
  camera.updateMatrixWorld(!0);
  let i = camera.matrixWorldInverse,
    e = camera.aspect,
    t = MathUtils.degToRad(camera.fov) / 2;
  for (let a of pov.hold) {
    let o = a.clone().applyMatrix4(i);
    if (o.z > -0.02) continue;
    let c = Math.atan(Math.abs(o.x) / -o.z),
      l = Math.atan(Math.abs(o.y) / -o.z),
      h = Math.max(l / 1.14, Math.atan(Math.tan(c / 1.14) / e));
    t = Math.min(t, h);
  }
  let n = MathUtils.degToRad(8),
    s = Math.min(camera.fov, MathUtils.radToDeg(Math.max(n, t) * 2));
  pov.gf = window.__still || pov.gf == null ? s : pov.gf + (s - pov.gf) * 0.18, pov.gf < camera.fov - 0.01 && (camera.fov = pov.gf, camera.updateProjectionMatrix());
  let r = new Vector3();
  for (let a = 0; a < 12; a++) {
    camera.updateMatrixWorld(!0);
    let o = null;
    for (let l of pov.hold) if (r.copy(l).project(camera), r.z < 1 && Math.abs(r.x) < 1.12 && Math.abs(r.y) < 1.12) {
      o = r.clone();
      break;
    }
    if (!o) break;
    let c = 0.04;
    Math.abs(o.x) > Math.abs(o.y) ? camera.rotateY(Math.sign(o.x || 1) * c) : camera.rotateX(-Math.sign(o.y || -1) * c);
  }
  return pov.hold = [], 0;
}
pov.req = {};
pov.grips = {}, pov.lastGrip = {};
var vec = (i, e, t) => new Vector3(i, e, t);
function W0(i) {
  i.updateMatrixWorld(!0);
  let e = new Box3(),
    t = new Vector3();
  return i.traverse(n => {
    if (n.isMesh) {
      let s = n.geometry.attributes.position;
      for (let r = 0; r < s.count; r += 3) e.expandByPoint(t.fromBufferAttribute(s, r).applyMatrix4(n.matrixWorld));
    }
  }), e;
}
/** measures the inside of the cup, so that tea can rise in it: level(0..1) gives height and width */
function cupShape(cup, mesh) {
  let old = mesh.material.side; mesh.material.side = DoubleSide; let ray = new Raycaster(), lut = [], y0 = (cup.floor ?? cup.bot + .012) + .0012, y1 = cup.top - .009;
  for (let k = 0; k <= 12; k++) {
    let y = y0 + (y1 - y0) * k / 12, r = 1; for (let a = 0; a < 8; a++) { ray.set(new Vector3(cup.c.x, y, cup.c.z), new Vector3(Math.cos(a * .785 + .2), 0, Math.sin(a * .785 + .2))); let h = ray.intersectObject(mesh, !0)[0]; h && (r = Math.min(r, h.distance)); }
    lut.push(r < 1 ? r : cup.r * (.4 + .5 * Math.sqrt(k / 12)));
  }
  mesh.material.side = old;
  cup.level = o => { let v = Math.pow(Math.min(1, Math.max(0, o)), .8), f = v * 12, k = Math.min(11, Math.floor(f)); return { y: y0 + (y1 - y0) * v, r: MathUtils.lerp(lut[k], lut[k + 1], f - k) + .0006 }; };
}
/** the saffron sleeve of her dress, from the wrist up */
function addSleeve(h) {
  let L = .36, N = 26, R = 30, pos = [], uv = [], idx = [], q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), h.armDir), a0 = h.wristL.clone().addScaledVector(h.armDir, .07), sd = h.side === "R" ? 0 : 2.1, v = new Vector3();
  for (let i = 0; i <= N; i++) for (let j = 0; j <= R; j++) {
    let s = i / N, t = j / R * Math.PI * 2, cuff = Math.exp(-(((s - .055) / .05) ** 2)), r = .046 + .022 * MathUtils.smoothstep(s, .03, .5) + .012 * s - .003 * cuff;
    r *= 1 + (.07 * Math.sin(t * 5 + s * 9 + sd) + .05 * Math.sin(t * 8 - s * 21 + sd * 2) + .04 * Math.sin(t * 3 + s * 34)) * MathUtils.smoothstep(s, .05, .3), i === 0 && (r *= .93);
    v.set(Math.cos(t) * r * 1.08, s * L - (i === 0 ? -.004 : 0), Math.sin(t) * r * .92 - .012 * s).applyQuaternion(q).add(a0), pos.push(v.x, v.y, v.z), uv.push(j / R * 2, s * 3);
    i < N && j < R && idx.push(i * (R + 1) + j, (i + 1) * (R + 1) + j, i * (R + 1) + j + 1, i * (R + 1) + j + 1, (i + 1) * (R + 1) + j, (i + 1) * (R + 1) + j + 1);
  }
  let g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)), g.setAttribute("uv", new Float32BufferAttribute(uv, 2)), g.setIndex(idx), g.computeVertexNormals();
  let c = new TextureLoader().load("./tex/fabric_her.jpg"); c.wrapS = c.wrapT = RepeatWrapping, c.colorSpace = SRGBColorSpace;
  let m = new Mesh(g, new MeshStandardMaterial({ color: 14654512, roughness: .82, side: DoubleSide, bumpMap: c, bumpScale: 1.2 })); m.userData.sleeve = !0, m.frustumCulled = !1, h.anchor.add(m);
}
function buildProps() {
  let i = pov.p = {};
  scene.updateMatrixWorld(!0);
  let e = pov.move.teapot,
    t = pov.move.teapotlid;
  if (e) {
    let b = W0(e).getCenter(new Vector3()),
      g = [],
      m = new Vector3();
    e.traverse(F => {
      if (F.isMesh) {
        let V = F.geometry.attributes.position;
        for (let k = 0; k < V.count; k += 2) g.push(m.fromBufferAttribute(V, k).applyMatrix4(F.matrixWorld).clone());
      }
    });
    let x = 0,
      _ = 0,
      v = 0;
    for (let F of g) {
      let V = F.x - b.x,
        k = F.z - b.z;
      x += V * V, _ += k * k, v += V * k;
    }
    let M = 0.5 * Math.atan2(2 * v, x - _),
      S = vec(Math.cos(M), 0, Math.sin(M)),
      y = 1 / 0,
      w = -1 / 0;
    for (let F of g) {
      let V = F.clone().sub(b).dot(S);
      y = Math.min(y, V), w = Math.max(w, V);
    }
    let R = F => {
        let V = g.filter(re => (re.clone().sub(b).dot(S) - (F > 0 ? w : y)) * F > -0.03),
          k = V.reduce((re, X) => re.add(X), vec(0, 0, 0)).multiplyScalar(1 / V.length),
          W = V.reduce((re, X) => X.y > re.y ? X : re, V[0]),
          J = 1 / 0,
          le = -1 / 0;
        for (let re of V) J = Math.min(J, re.y), le = Math.max(le, re.y);
        return {
          m: k,
          top: W,
          span: le - J
        };
      },
      E = R(1),
      P = R(-1),
      N = E.span < P.span ? E : P,
      z = N === E ? P : E,
      L = new Group();
    L.position.copy(b), scene.add(L), L.updateMatrixWorld(!0), L.attach(e), t && L.attach(t);
    let I = N === E ? 1 : -1,
      U = g.reduce((F, V) => V.clone().sub(b).dot(S) * I > F.clone().sub(b).dot(S) * I && V.y > b.y ? V : F, N.top);
    i.pot = {
      piv: L,
      c: b,
      lip: U.clone().sub(b),
      spout: N.top.clone().sub(b),
      handle: z.m.clone().sub(b),
      ax: N === E ? S.clone() : S.clone().negate()
    };
  }
  let n = null;
  pov.room.traverse(p => {
    !n && /cup_small_01/.test(p.name) && (n = p);
  });
  let s = W0(n);
  if (i.cup = {
    c: s.getCenter(new Vector3()),
    top: s.max.y,
    bot: s.min.y,
    r: Math.min(s.max.x - s.min.x, s.max.z - s.min.z) * 0.5
  }, n) {
    let p = new Vector3(),
      b = [],
      g = n.geometry.attributes.position;
    n.updateMatrixWorld(!0);
    for (let m = 0; m < g.count; m++) p.fromBufferAttribute(g, m).applyMatrix4(n.matrixWorld), p.y > s.max.y - 4e-3 && b.push(p.clone());
    if (b.length > 8) {
      let m = _ => {
          let v = 0,
            M = 0,
            S = 0,
            y = 0,
            w = 0,
            R = 0,
            E = 0,
            P = 0,
            N = _.length;
          for (let F of _) {
            let V = F.x * F.x + F.z * F.z;
            v += F.x, M += F.z, S += F.x * F.x, y += F.z * F.z, w += F.x * F.z, R += F.x * V, E += F.z * V, P += V;
          }
          let z = new Matrix3().set(S, w, v, w, y, M, v, M, N).invert(),
            L = new Vector3(R, E, P).applyMatrix3(z),
            I = L.x / 2,
            U = L.y / 2;
          return {
            cx: I,
            cz: U,
            r: Math.sqrt(L.z + I * I + U * U)
          };
        },
        x = m(b);
      for (let _ = 0; _ < 3; _++) {
        let v = b.filter(M => Math.abs(Math.hypot(M.x - x.cx, M.z - x.cz) - x.r) < 6e-3);
        v.length > 8 && (x = m(v));
      }
      i.cup.c.set(x.cx, i.cup.c.y, x.cz), i.cup.r = x.r;
    }
    {
      let m = 1 / 0;
      for (let x = 0; x < g.count; x++) p.fromBufferAttribute(g, x).applyMatrix4(n.matrixWorld), Math.hypot(p.x - i.cup.c.x, p.z - i.cup.c.z) < i.cup.r * 0.3 && p.y > i.cup.bot + 8e-3 && (m = Math.min(m, p.y));
      isFinite(m) && (i.cup.floor = m);
      cupShape(i.cup, n);
    }
  }
  let r = new Mesh(new CircleGeometry(i.cup.r * 0.66, 40), new MeshStandardMaterial({
    color: 5909516,
    roughness: 0.08,
    metalness: 0
  }));
  r.rotation.x = -Math.PI / 2, r.visible = !1, scene.add(r), i.tea = r;
  let a = new MeshStandardMaterial({
    color: 8011282,
    roughness: 0.1,
    transparent: !0,
    opacity: 0.85
  });
  i.stream = new Mesh(new BufferGeometry(), a), i.stream.visible = !1, scene.add(i.stream);
  let o = document.createElement("canvas");
  o.width = o.height = 64;
  let c = o.getContext("2d"),
    l = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  l.addColorStop(0, "rgba(255,255,255,0.55)"), l.addColorStop(1, "rgba(255,255,255,0)"), c.fillStyle = l, c.fillRect(0, 0, 64, 64);
  let h = new CanvasTexture(o);
  i.steam = [];
  for (let p = 0; p < 7; p++) {
    let b = new Sprite(new SpriteMaterial({
      map: h,
      transparent: !0,
      depthWrite: !1,
      opacity: 0
    }));
    b.visible = !1, scene.add(b), i.steam.push(b);
  }
  let d = pov.move.drawer;
  if (d && d.traverse(p => {
    p.isMesh && (p.geometry.attributes.normal || p.geometry.computeVertexNormals(), p.userData.baked = p.material), p.isMesh && (p.userData.live = p.material = new MeshStandardMaterial({
      map: p.material.map,
      roughness: 0.8,
      color: 14206120,
      emissiveMap: p.material.map,
      emissive: 2892312
    }));
  }), d) {
    let p = W0(d);
    i.drawer = {
      o: d,
      home: d.position.clone(),
      b: p,
      knob: vec((p.min.x + p.max.x) / 2, (p.min.y + p.max.y) / 2 + 6e-3, p.max.z + 0.01)
    };
  }
  let u = new Mesh(new BoxGeometry(0.105, 6e-3, 0.14), new MeshStandardMaterial({
    color: 12166526,
    roughness: 1
  }));
  {
    let p = u.geometry.attributes.position;
    for (let b = 0; b < p.count; b++) p.setY(b, p.getY(b) + 3e-3 * Math.sin(p.getX(b) * 30));
    u.geometry.computeVertexNormals();
  }
  {
    let p = letterSheet.mesh.material.map;
    u.material = new MeshStandardMaterial({
      map: p,
      roughness: 0.95,
      color: 16777215,
      emissiveMap: p,
      emissive: 9206884
    });
    let b = u.geometry.attributes.uv;
    for (let g = 0; g < b.count; g++) b.setXY(g, b.getX(g), 0.02 + b.getY(g) * 0.12);
  }
  u.visible = !1, scene.add(u), i.folded = u;
  {
    let p = (I, U, F) => {
        let V = document.createElement("canvas");
        V.width = I, V.height = U;
        let k = V.getContext("2d"),
          W = /* @__PURE__ */(re => () => (re = re * 1664525 + 1013904223 >>> 0) / 4294967296)(F),
          J = k.createRadialGradient(I * 0.45, U * 0.45, I * 0.05, I * 0.5, U * 0.5, I * 0.75);
        J.addColorStop(0, "#c4a978"), J.addColorStop(0.6, "#b09260"), J.addColorStop(1, "#7a5c34"), k.fillStyle = J, k.fillRect(0, 0, I, U);
        for (let re = 0; re < 14e3; re++) k.fillStyle = `rgba(${80 + W() * 70},${60 + W() * 45},${30 + W() * 30},${W() * 0.07})`, k.fillRect(W() * I, W() * U, 1 + W() * 2.5, 1 + W() * 2.5);
        let le = (re, X, de, xe, ze, ge = "120,85,40") => {
          let Ge = k.createRadialGradient(re, X, ze ? de * 0.78 : 0, re, X, de);
          ze ? (Ge.addColorStop(0, `rgba(${ge},0)`), Ge.addColorStop(0.85, `rgba(${ge},${xe})`), Ge.addColorStop(1, `rgba(${ge},0)`)) : (Ge.addColorStop(0, `rgba(${ge},${xe})`), Ge.addColorStop(1, `rgba(${ge},0)`)), k.fillStyle = Ge, k.beginPath(), k.arc(re, X, de, 0, Math.PI * 2), k.fill();
        };
        for (let re = 0; re < 160; re++) le(W() * I, W() * U, 2 + W() * 10, 0.18 + W() * 0.3, !1, "100,62,25");
        for (let re = 0; re < 5; re++) le(W() * I, W() * U, 40 + W() * 80, 0.16, !1, "95,65,30");
        for (let re = 0; re < 5; re++) {
          let X = I * (0.1 + W() * 0.8),
            de = U * (0.1 + W() * 0.8),
            xe = 60 + W() * 110;
          le(X, de, xe, 0.1, !1, "115,80,38");
        }
        for (let [re, X] of [[0, 0], [I, 0], [0, U], [I, U]]) le(re, X, I * 0.22, 0.3, !1, "80,55,25");
        for (let re = 0; re < 9; re++) {
          let X = W() * I,
            de = W() * U,
            xe = W() * Math.PI,
            ze = I * (0.1 + W() * 0.35);
          k.strokeStyle = "rgba(70,50,25,0.18)", k.lineWidth = 2, k.beginPath(), k.moveTo(X, de), k.lineTo(X + Math.cos(xe) * ze, de + Math.sin(xe) * ze), k.stroke(), k.strokeStyle = "rgba(255,245,220,0.18)", k.lineWidth = 1.5, k.beginPath(), k.moveTo(X + 2, de + 2), k.lineTo(X + 2 + Math.cos(xe) * ze, de + 2 + Math.sin(xe) * ze), k.stroke();
        }
        return {
          cv: V,
          c: k,
          R: W
        };
      },
      m = p(1024, 690, 31),
      x = p(1024, 690, 47);
    if (letterSheet.G) {
      let I = document.createElement("canvas");
      I.width = 1024, I.height = 690, handwrite(I, letterSheet.G, {
        ink: "#3e2817",
        xh: 34,
        width: 0.15,
        seed: 5,
        lineHeight: 2.1,
        fixed: {
          mx: 230,
          my: 280
        }
      }).write(`To my beloved
daughter`, !0), m.c.globalAlpha = 0.85, m.c.drawImage(I, 0, 0), m.c.globalAlpha = 1;
      let F = I.getContext("2d").getImageData(0, 0, 1024, 690).data,
        V = 1024,
        k = 0,
        W = 690,
        J = 0;
      for (let le = 0; le < 690; le += 2) for (let re = 0; re < 1024; re += 2) F[(le * 1024 + re) * 4 + 3] > 40 && (V = Math.min(V, re), k = Math.max(k, re), W = Math.min(W, le), J = Math.max(J, le));
      i.envText = [V / 1024, k / 1024, W / 690, J / 690];
    }
    {
      let I = x.c;
      I.strokeStyle = "rgba(70,48,22,0.45)", I.lineWidth = 3, I.beginPath(), I.moveTo(0, 0), I.lineTo(512, 400), I.lineTo(1024, 0), I.stroke(), I.strokeStyle = "rgba(70,48,22,0.3)", I.beginPath(), I.moveTo(0, 690), I.lineTo(420, 330), I.moveTo(1024, 690), I.lineTo(604, 330), I.stroke();
    }
    let _ = new CanvasTexture(m.cv),
      v = new CanvasTexture(x.cv);
    for (let I of [_, v]) I.colorSpace = SRGBColorSpace, I.anisotropy = 8;
    let M = new MeshStandardMaterial({
        map: _,
        roughness: 0.95,
        emissiveMap: _,
        emissive: 3353119
      }),
      S = new MeshStandardMaterial({
        map: v,
        roughness: 0.95
      }),
      y = new MeshStandardMaterial({
        color: 11046238,
        roughness: 1
      }),
      w = new Group();
    w.name = "envelope";
    let R = new Mesh(new BoxGeometry(0.23, 35e-4, 0.155, 24, 1, 16), [y, y, M, S, y, y]);
    {
      let I = R.geometry.attributes.position;
      for (let U = 0; U < I.count; U++) {
        let F = I.getX(U),
          V = I.getZ(U);
        I.setY(U, I.getY(U) + 25e-4 * Math.cos(F / 0.23 * Math.PI) * Math.cos(V / 0.155 * Math.PI) + 6e-4 * Math.sin(F * 90 + V * 40));
      }
      R.geometry.computeVertexNormals();
    }
    w.add(R);
    let E = new Group();
    E.position.set(0, -21e-4, -0.155 / 2), w.add(E);
    let P = new Shape();
    P.moveTo(-0.23 / 2, 0), P.lineTo(0.23 / 2, 0), P.lineTo(0.012, 0.086), P.quadraticCurveTo(0, 0.092, -0.012, 0.086), P.closePath();
    let N = new ShapeGeometry(P, 12);
    N.rotateX(Math.PI / 2);
    {
      let I = N.attributes.uv,
        U = N.attributes.position;
      for (let F = 0; F < U.count; F++) I.setXY(F, U.getX(F) / 0.23 + 0.5, 1 - U.getZ(F) / 0.155);
    }
    let z = new Mesh(N, new MeshStandardMaterial({
      map: v,
      roughness: 0.95,
      side: DoubleSide
    }));
    E.add(z);
    let L = new Mesh(new CylinderGeometry(0.011, 0.012, 25e-4, 14), new MeshStandardMaterial({
      color: 5902864,
      roughness: 0.45
    }));
    {
      let I = L.geometry.attributes.position;
      for (let U = 0; U < I.count; U++) {
        let F = Math.atan2(I.getZ(U), I.getX(U)),
          V = 1 + 0.18 * Math.sin(F * 5 + 1) + 0.1 * Math.sin(F * 11);
        I.setX(U, I.getX(U) * V), I.setZ(U, I.getZ(U) * V);
      }
      L.geometry.computeVertexNormals();
    }
    L.position.set(4e-3, -15e-4, 0.08), z.add(L), w.visible = !1, scene.add(w), i.env = w, i.envFlap = E, i.envSize = [0.23, 0.155];
  }
  {
    let [p, b] = letterSheet.size,
      g = b / 3,
      m = letterSheet.mesh.material.map,
      x = document.createElement("canvas");
    x.width = 64, x.height = 128;
    {
      let P = x.getContext("2d"),
        N = P.createLinearGradient(0, 0, 0, 128);
      N.addColorStop(0, "#d9c8a2"), N.addColorStop(1, "#cdb88e"), P.fillStyle = N, P.fillRect(0, 0, 64, 128);
    }
    let _ = new CanvasTexture(x);
    _.colorSpace = SRGBColorSpace;
    let v = P => {
        let N = new PlaneGeometry(p, g, 8, 6);
        N.rotateX(-Math.PI / 2);
        let z = N.attributes.uv;
        for (let I = 0; I < z.count; I++) z.setXY(I, z.getX(I), 1 - (P + (1 - z.getY(I)) / 3));
        let L = new Group();
        return L.add(new Mesh(N, new MeshStandardMaterial({
          map: m,
          roughness: 0.92,
          side: FrontSide
        }))), L.add(new Mesh(N, new MeshStandardMaterial({
          map: _,
          roughness: 0.95,
          side: BackSide
        }))), L;
      },
      M = new Group();
    M.name = "folded letter";
    let S = v(1 / 3);
    M.add(S);
    let y = new Group();
    y.position.set(0, 0, -g / 2), M.add(y);
    let w = v(0);
    w.position.z = -g / 2, y.add(w);
    let R = new Group();
    R.position.set(0, 0, g / 2), M.add(R);
    let E = v(2 / 3);
    E.position.z = g / 2, R.add(E), M.userData.fold = P => {
      y.rotation.x = Math.PI * 0.985 * P, R.rotation.x = -Math.PI * 0.975 * P, y.position.y = 16e-4 * P, R.position.y = 8e-4 * P;
    }, M.userData.fold(1), M.visible = !1, scene.add(M), i.fold3 = M;
  }
  {
    let p = new IcosahedronGeometry(0.042, 2),
      b = p.attributes.position,
      g = /* @__PURE__ */(I => () => (I = I * 1664525 + 1013904223 >>> 0) / 4294967296)(77),
      m = (I, U, F) => `${I.toFixed(4)},${U.toFixed(4)},${F.toFixed(4)}`,
      x = {};
    for (let I = 0; I < b.count; I++) {
      let U = m(b.getX(I), b.getY(I), b.getZ(I));
      U in x || (x[U] = 0.72 + g() * 0.5);
      let F = x[U];
      b.setXYZ(I, b.getX(I) * F, b.getY(I) * F * 0.9, b.getZ(I) * F);
    }
    p.computeVertexNormals();
    let _ = {
        value: 0
      },
      v = {
        value: 0
      },
      M = new MeshStandardMaterial({
        map: letterSheet.mesh.material.map,
        color: 7235162,
        roughness: 0.95,
        flatShading: !0,
        side: DoubleSide
      });
    M.onBeforeCompile = I => {
      I.uniforms.uBurn = _, I.uniforms.uTime = v, I.vertexShader = I.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vOP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vOP = position;`), I.fragmentShader = I.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vOP; uniform float uBurn; uniform float uTime;
float h31(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float burnD(){ float n = vn(vOP * 60.0) * 0.6 + vn(vOP * 150.0) * 0.4; return n * 0.55 + (0.5 - vOP.y / 0.09) * 0.45 - (uBurn * 1.45 - 0.25); }`).replace("#include <map_fragment>", `#include <map_fragment>
  float bd = burnD(); float charA = 1.0 - smoothstep(-0.03, 0.05, bd); float ashA = 1.0 - smoothstep(-0.62, -0.4, bd);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.0015, 0.0012, 0.001), charA); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.025, 0.014, 0.007), (1.0 - smoothstep(0.0, 0.12, bd)) * smoothstep(-0.03, 0.05, bd) * 0.8);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.016, 0.0155, 0.015) * (0.5 + 1.0 * vn(vOP * 300.0)), ashA);`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
  float edge = (1.0 - smoothstep(0.0, 0.035, abs(bd - 0.0))) ;
  float fl = 0.7 + 0.3 * sin(uTime * 13.0 + vOP.x * 300.0) * sin(uTime * 7.0 + vOP.z * 200.0);
  float sp = step(0.84, vn(vOP * 260.0 + uTime * 0.6)) * charA * (1.0 - smoothstep(0.8, 1.0, uBurn));
  totalEmissiveRadiance += vec3(1.0, 0.38, 0.06) * (edge * 1.6 * fl + sp * 0.9) * step(0.001, uBurn);`);
    }, M.customProgramCacheKey = () => "burnball";
    let S = new Mesh(p, M);
    S.visible = !1, scene.add(S), i.ball = S, i.ballBurn = _, i.ballT = v;
    let y = I => {
        let V = document.createElement("canvas");
        V.width = 64, V.height = 128;
        let k = V.getContext("2d"),
          W = k.createImageData(64, 128);
        for (let le = 0; le < 128; le++) {
          let re = 1 - le / 127,
            X = 0.92 * (0.5 + 0.5 * Math.min(1, Math.sqrt(re / 0.16))) * Math.pow(1 - re, 0.85) + 0.02,
            de = 0.22 * Math.sin(re * 2.6 + I * 2.1) * re * re;
          for (let xe = 0; xe < 64; xe++) {
            let ze = xe / 63 * 2 - 1 - de,
              ge = Math.abs(ze) / X,
              Ge = Math.max(0, 1 - Math.pow(Math.min(ge, 1), 2.2)) * Math.min(1, (1 - re) * 3) * Math.min(1, re * 6),
              Ot = Math.max(0, 1 - ge) * Math.pow(1 - re, 0.6),
              Je,
              ot,
              ht;
            if (Ot > 0.55) {
              let ue = (Ot - 0.55) / 0.45;
              Je = 255, ot = 175 + 75 * ue, ht = 70 + 140 * ue;
            } else {
              let ue = Ot / 0.55;
              Je = 150 + 105 * ue, ot = 30 + 145 * ue, ht = 5 + 65 * ue;
            }
            let Q = Math.max(0, 1 - re / 0.16) * (1 - ge) * 0.8;
            Je = Je * (1 - Q) + 60 * Q, ot = ot * (1 - Q) + 90 * Q, ht = ht * (1 - Q) + 230 * Q;
            let he = (le * 64 + xe) * 4;
            W.data[he] = Je, W.data[he + 1] = ot, W.data[he + 2] = ht, W.data[he + 3] = 255 * Ge;
          }
        }
        k.putImageData(W, 0, 0);
        let J = new CanvasTexture(V);
        return J.colorSpace = SRGBColorSpace, J;
      },
      w = [y(0), y(1.3), y(2.7)];
    i.flames2 = [], i.embers = [], i.smoke = [], i.ash = [];
    for (let I = 0; I < 16; I++) {
      let U = new Sprite(new SpriteMaterial({
        map: w[I % 3],
        transparent: !0,
        depthWrite: !1,
        blending: AdditiveBlending,
        opacity: 0
      }));
      U.center.set(0.5, 0.04), U.visible = !1, U.userData.r = [Math.random(), Math.random(), Math.random()], scene.add(U), i.flames2.push(U);
    }
    let R = document.createElement("canvas");
    R.width = R.height = 64;
    {
      let I = R.getContext("2d");
      for (let U = 0; U < 7; U++) {
        let F = 20 + Math.random() * 24,
          V = 20 + Math.random() * 24,
          k = 10 + Math.random() * 14,
          W = I.createRadialGradient(F, V, 0, F, V, k);
        W.addColorStop(0, "rgba(255,255,255,0.35)"), W.addColorStop(1, "rgba(255,255,255,0)"), I.fillStyle = W, I.fillRect(0, 0, 64, 64);
      }
    }
    let E = new CanvasTexture(R);
    for (let I = 0; I < 12; I++) {
      let U = new Sprite(new SpriteMaterial({
        map: E,
        color: 6971996,
        transparent: !0,
        depthWrite: !1,
        opacity: 0
      }));
      U.visible = !1, U.userData.r = [Math.random(), Math.random(), Math.random(), Math.random()], scene.add(U), i.smoke.push(U);
    }
    let P = document.createElement("canvas");
    P.width = P.height = 32;
    {
      let I = P.getContext("2d");
      I.fillStyle = "#2a2724", I.beginPath();
      for (let U = 0; U < 9; U++) {
        let F = U / 9 * Math.PI * 2,
          V = 8 + Math.random() * 7;
        I[U ? "lineTo" : "moveTo"](16 + Math.cos(F) * V, 16 + Math.sin(F) * V * 0.7);
      }
      I.fill();
    }
    let N = new CanvasTexture(P);
    for (let I = 0; I < 14; I++) {
      let U = new Sprite(new SpriteMaterial({
        map: N,
        color: 10130832,
        transparent: !0,
        depthWrite: !1,
        opacity: 0
      }));
      U.visible = !1, U.userData.r = [Math.random(), Math.random(), Math.random(), Math.random()], scene.add(U), i.ash.push(U);
    }
    let z = document.createElement("canvas");
    z.width = z.height = 16;
    {
      let I = z.getContext("2d"),
        U = I.createRadialGradient(8, 8, 0, 8, 8, 8);
      U.addColorStop(0, "rgba(255,220,150,1)"), U.addColorStop(0.4, "rgba(255,120,30,0.8)"), U.addColorStop(1, "rgba(255,60,0,0)"), I.fillStyle = U, I.fillRect(0, 0, 16, 16);
    }
    let L = new CanvasTexture(z);
    for (let I = 0; I < 22; I++) {
      let U = new Sprite(new SpriteMaterial({
        map: L,
        transparent: !0,
        depthWrite: !1,
        blending: AdditiveBlending,
        opacity: 0
      }));
      U.visible = !1, U.userData.r = [Math.random(), Math.random(), Math.random(), Math.random()], scene.add(U), i.embers.push(U);
    }
  }
  {
    let [p, b] = letterSheet.size,
      g = new PlaneGeometry(p, b, 70, 100);
    g.rotateX(-Math.PI / 2);
    let m = letterSheet.sig || {
        love: [0.55, 0.84, 0.06, 0.02],
        mother: [0.6, 0.9, 0.08, 0.02]
      },
      x = b / p,
      _ = R => new Vector4(R[0], R[1] * x, R[2], R[3] * x),
      v = {
        uTh: {
          value: 9
        },
        uT: {
          value: 0
        },
        uM: {
          value: _(m.mother)
        },
        uL: {
          value: _(m.love)
        },
        uAR: {
          value: x
        },
        uLo: {
          value: 0
        }
      },
      M = `
uniform float uTh; uniform float uT; uniform vec4 uM; uniform vec4 uL; uniform float uAR; uniform float uLo;
float bh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }
float sdB(vec2 p, vec4 b){ vec2 d = abs(p - b.xy) - b.zw; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float burnField(vec2 uvv){ vec2 q = vec2(uvv.x, (1.0 - uvv.y) * uAR);
  float B = min(sdB(q, uM), sdB(q, uL) + uLo);
  float n = bn(q * 7.0) * 0.5 + bn(q * 23.0) * 0.3 + bn(q * 70.0) * 0.14 + bn(q * 190.0) * 0.06;
  return B + (n - 0.5) * 0.09 * (0.22 + 0.78 * smoothstep(0.0, 0.12, B)); }`,
      S = new MeshStandardMaterial({
        map: letterSheet.mesh.material.map,
        roughness: 0.95,
        emissiveMap: letterSheet.mesh.material.map,
        emissive: 3811864,
        side: DoubleSide
      });
    S.onBeforeCompile = R => {
      Object.assign(R.uniforms, v), R.vertexShader = R.vertexShader.replace("#include <common>", `#include <common>
` + M + `
varying vec2 vBU;`).replace("#include <begin_vertex>", `#include <begin_vertex>
  vBU = uv; float e0 = burnField(uv) - uTh;
  // paper curls up as the flame reaches it, the blackened edge lifting and twisting
  float lift = smoothstep(-0.045, 0.03, e0); float cr = bn(uv * vec2(16.0, 22.0) + 3.0);
  transformed.y += lift * lift * (0.005 + 0.016 * cr) + smoothstep(0.0, 0.06, e0) * 0.005 * (bn(uv * vec2(34.0, 48.0)) - 0.3);
  transformed.xz *= 1.0 - 0.045 * lift;`), R.fragmentShader = R.fragmentShader.replace("#include <common>", `#include <common>
` + M + `
varying vec2 vBU;`).replace("#include <map_fragment>", `#include <map_fragment>
  float e = burnField(vBU) - uTh;
  float n1 = bn(vBU * vec2(38.0, 54.0)), n2 = bn(vBU * vec2(150.0, 212.0));
  // the cooled char is brittle: it breaks into flakes and falls apart a little way behind the flame
  float crumble = smoothstep(0.018, 0.14, e + (n1 - 0.5) * 0.04);
  if (n1 * 0.75 + n2 * 0.25 < crumble * 1.1 - 0.06) discard;
  float ink = 1.0 - smoothstep(0.05, 0.2, dot(diffuseColor.rgb, vec3(0.33)));
  // browning just ahead of the flame: yellow to tan to dark brown
  float scorch = smoothstep(-0.05, -0.003, e);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.46, 0.25), scorch * 0.8);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.075, 0.025), smoothstep(-0.012, 0.0, e) * 0.85);
  // black char behind it, flecked with grey ash where it has burnt thin; the writing shows faintly as a sheen
  float charA = smoothstep(-0.001, 0.005, e);
  vec3 charC = vec3(0.017, 0.014, 0.012) * (0.7 + 0.6 * n2) + ink * 0.035;
  float ashA = smoothstep(0.025, 0.11, e) * smoothstep(0.62, 0.92, bn(vBU * vec2(80.0, 113.0)));
  charC = mix(charC, vec3(0.1, 0.095, 0.09) * (0.7 + 0.5 * n2), ashA * 0.7);
  diffuseColor.rgb = mix(diffuseColor.rgb, charC, charA);`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
  float fl = 0.72 + 0.28 * sin(uT * 9.0 + vBU.x * 80.0) * sin(uT * 5.7 + vBU.y * 60.0);
  float hot = 0.45 + 1.0 * bn(vBU * vec2(22.0, 31.0) + vec2(0.0, uT * 0.35));            // uneven hot spots along the front
  float core = exp(-pow((e - 0.0005) / 0.0018, 2.0));                                      // thin white-yellow leading line
  float band = smoothstep(-0.0005, 0.002, e) * (1.0 - smoothstep(0.002, 0.014 + 0.012 * n1, e));   // glowing ember band, cooling behind
  vec3 bandC = mix(vec3(1.0, 0.42, 0.07), vec3(0.45, 0.05, 0.005), smoothstep(0.002, 0.016, e));
  float through = smoothstep(-0.009, -0.0005, e) * (1.0 - smoothstep(-0.0005, 0.0005, e)); // the glow seen through the browning paper
  // thin smouldering lines still creeping through the warm char
  float vein = 1.0 - smoothstep(0.0, 0.016, abs(bn(vBU * vec2(28.0, 40.0) + uT * 0.025) - 0.5));
  float warmC = charA * (1.0 - smoothstep(0.006, 0.04, e)) * (1.0 - crumble);
  vec3 glow = vec3(1.0, 0.8, 0.45) * core * 1.5 + bandC * band * 1.0 + vec3(0.8, 0.3, 0.05) * through * 0.3
    + vec3(0.8, 0.16, 0.02) * vein * warmC * (0.35 + 0.65 * bn(vBU * 55.0 + uT * 0.6)) * 0.4;
  totalEmissiveRadiance += glow * fl * hot;`);
    }, S.customProgramCacheKey = () => "burnsheet";
    let y = new Mesh(g, S);
    y.visible = !1, scene.add(y), i.sheet = y, i.sheetU = v;
    let w = (R, E, P) => {
      let N = Math.abs(R - P.x) - P.z,
        z = Math.abs(E - P.y) - P.w;
      return Math.hypot(Math.max(N, 0), Math.max(z, 0)) + Math.min(Math.max(N, z), 0);
    };
    i.sheetFront = (R, E = -0.012, P = 0.012) => {
      let N = [];
      for (let z = 0; z <= 44; z++) for (let L = 0; L <= 60; L++) {
        let I = z / 44,
          U = L / 60,
          F = I,
          V = U * x,
          W = Math.min(w(F, V, v.uM.value), w(F, V, v.uL.value) + v.uLo.value) - R;
        W > E && W < P && N.push([I, U]);
      }
      return N;
    }, i.paperLight = new PointLight(16747066, 0, 1.2, 2), scene.add(i.paperLight);
  }
  {
    let p = new Raycaster(),
      b = (g, m) => {
        p.set(vec(g, 1.6, m), vec(0, -1, 0));
        let x = p.intersectObject(pov.room, !0).find(_ => _.point.y < 1);
        return x ? x.point.y : 0.45;
      };
    i.seat = vec(0.33, b(0.33, -1.62) + 4e-3, -1.62), i.sitY = b(-0.15, -1.5);
  }
  {
    let p = bird.cage,
      b = p.max.x - 4e-3,
      g = p.c.z,
      m = 0.12,
      x = p.min.y + 0.03,
      _ = 0.15;
    bakeU.cut0.value.set(b - 0.014, x - 4e-3, g - m / 2 - 2e-3), bakeU.cut1.value.set(b + 0.014, x + _ + 4e-3, g + m / 2 + 2e-3);
    let v = new MeshStandardMaterial({
        color: 10517050,
        metalness: 0.75,
        roughness: 0.38
      }),
      M = new Group();
    M.position.set(b, x, g - m / 2), scene.add(M);
    let S = (w, R, E, P, N, z, L = 16e-4) => {
      let I = vec(w, R, E),
        U = vec(P, N, z),
        F = new Mesh(new CylinderGeometry(L, L, I.distanceTo(U), 6), v);
      F.position.copy(I).lerp(U, 0.5), F.quaternion.setFromUnitVectors(vec(0, 1, 0), U.clone().sub(I).normalize()), M.add(F);
    };
    S(0, 0, 0, 0, 0, m, 22e-4), S(0, _, 0, 0, _, m, 22e-4), S(0, 0, 0, 0, _, 0, 22e-4), S(0, 0, m, 0, _, m, 22e-4), S(0, _ * 0.62, 0, 0, _ * 0.62, m);
    for (let w = 1; w < 6; w++) S(0, 0, m * w / 6, 0, _, m * w / 6);
    let y = new Mesh(new TorusGeometry(6e-3, 16e-4, 6, 12), v);
    y.position.set(4e-3, 0.03, m), y.rotation.y = Math.PI / 2, M.add(y), i.door = {
      piv: M,
      w: m,
      h: _,
      latchLocal: vec(4e-3, 0.03, m),
      thin: "x"
    };
  }
  let f = new Mesh(new SphereGeometry(26e-4, 12, 10), new MeshStandardMaterial({
    color: 15331572,
    roughness: 0.02,
    metalness: 0,
    transparent: !0,
    opacity: 0.75
  }));
  f.scale.set(1, 1.35, 1), f.visible = !1, scene.add(f), i.drop = f;
}
var wc = [[0.44, 0.8, 28.3, 0.03], [0.6, 0.86, 29.4, 0.034], [0.36, 0.9, 30.4, 0.028], [0, 0, 1e9, 0], [0, 0, 1e9, 0], [0, 0, 1e9, 0]],
  jf = {
    drops: {
      value: wc.map(() => new Vector4(0, 0, 1e9, 0))
    },
    t: {
      value: 0
    }
  };
function letterWet() {
  let i = letterSheet.mesh.material;
  i.onBeforeCompile = e => {
    e.uniforms.uDrops = jf.drops, e.uniforms.uT = jf.t, e.fragmentShader = e.fragmentShader.replace("#include <common>", `#include <common>
uniform vec4 uDrops[6]; uniform float uT;`).replace("#include <map_fragment>", `
        vec4 sampledDiffuseColor = texture2D(map, vMapUv);
        float wet = 0.0, rim = 0.0, splash = 0.0, run = 0.0; vec2 asp = vec2(1.0, 2.0);
        for (int i = 0; i < 6; i++) { vec4 d = uDrops[i]; float age = uT - d.z; if (age < 0.0) continue;
          vec2 dv = (vec2(vMapUv.x, 1.0 - vMapUv.y) - d.xy) * asp; float an = atan(dv.y, dv.x) + float(i) * 1.7;
          float r = (d.w * (1.0 - exp(-age * 0.9)) + 0.003) * (1.0 + 0.07 * sin(an * 3.0 + float(i)) + 0.045 * sin(an * 7.0 + 1.3 + float(i) * 2.1) + 0.02 * sin(an * 13.0)); float dd = length(dv);
          float w = smoothstep(r, r * 0.55, dd); wet = max(wet, w); rim = max(rim, smoothstep(r * 0.22, 0.0, abs(dd - r * 0.97)) * (1.0 - exp(-age * 0.6)));
          splash = max(splash, smoothstep(0.006, 0.0, abs(dd - age * 0.12)) * step(age, 0.3) * (1.0 - age * 3.3));
          // the water runs a little way down the page, thinning, dragging the ink with it
          float rl = min(age * 0.05, d.w * 1.6); float ry = dv.y / asp.y; float rx = dv.x + 0.004 * sin(ry * 140.0 + float(i));
          float rw = d.w * 0.32 * (1.0 - clamp(ry / max(rl, 1e-4), 0.0, 1.0));
          run = max(run, step(0.0, ry) * step(ry, rl) * smoothstep(rw, rw * 0.4, abs(rx))); }
        wet = max(wet, run * 0.85);
        if (wet > 0.001) {           // the wet ink runs: take the darkest of a few nearby samples, further as it soaks
          float k = 0.016 * wet; vec3 m0 = sampledDiffuseColor.rgb;
          for (int j = 0; j < 10; j++) { float a = float(j) * 0.628; vec2 o = vec2(cos(a), sin(a) * 0.5) * k * (0.5 + 0.5 * fract(float(j) * 0.618)); o.y += run * k * 0.8;
            vec3 s = texture2D(map, vMapUv + o).rgb; m0 = min(m0, mix(s, m0, 0.25)); }
          sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, m0, wet);
          sampledDiffuseColor.rgb *= mix(vec3(1.0), vec3(0.72, 0.6, 0.45), wet); }
        sampledDiffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.5, 0.36), rim * 0.5);
        sampledDiffuseColor.rgb += splash * 0.35;
        diffuseColor *= sampledDiffuseColor;`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(0.07, 0.055, 0.03) * wet;`);
  }, i.customProgramCacheKey = () => "wetletter", i.needsUpdate = !0;
}
function track(i, e) {
  let t = 0;
  for (; t < i.length - 2 && e > i[t + 1][0];) t++;
  let n = i[t],
    s = i[Math.min(t + 1, i.length - 1)],
    r = s[0] > n[0] ? MathUtils.smootherstep(e, n[0], s[0]) : 1;
  return {
    eye: vec(...n[1]).lerp(vec(...s[1]), r),
    look: vec(...n[2]).lerp(vec(...s[2]), r),
    fov: n[3] + (s[3] - n[3]) * r
  };
}
var smoother = MathUtils.smootherstep,
  smooth = MathUtils.smoothstep;
var $r = [3.25, 0.95, 1],
  fr = [-5.24, 2.32, 0];
var ending = {
  fp: null,
  feathers: null,
  td: null,
  out: null,
  tear: null,
  env2: null,
  quill: null,
  palmF: null
};
function loadFeathers() {
  return ending.fp || (ending.fp = gltf.loadAsync(MODELS + "feathers.glb").then(i => {
    let e = {},
      t = (n, s, r) => {
        n.updateMatrixWorld(!0), n.traverse(a => {
          if (!a.isMesh) return;
          let o = a.geometry.clone();
          o.applyMatrix4(a.matrixWorld), r && o.rotateY(Math.PI / 2), s && o.rotateZ(Math.PI), o.computeBoundingBox();
          let c = o.boundingBox,
            l = c.getCenter(new Vector3());
          o.translate(-l.x, -c.min.y, -l.z), o.computeBoundingBox(), o.computeBoundingSphere();
          let h = a.material.clone();
          h.transparent = !1, h.alphaTest = 0.45, h.side = DoubleSide, h.depthWrite = !0, h.metalness !== void 0 && (h.metalness = 0, h.roughness = Math.max(0.55, h.roughness ?? 0.7)), h.map && h.emissive && (h.emissiveMap = h.map, h.emissive.setScalar(0.22)), e[a.name] = {
            geo: o,
            mat: h,
            len: o.boundingBox.max.y
          };
        });
      };
    return t(i.scenes[0], !1, !0), t(i.scenes[1], !0, !1), ending.feathers = e, e;
  })), ending.fp;
}
function makeFeather(i, e) {
  let t = ending.feathers, n = t && Object.keys(t).find(a => a.includes(i)); if (!n) return null;
  let s = t[n], m = i === zv ? s.black ||= blackFeather(s) : s.mat, r = new Mesh(s.geo, m);
  return r.scale.setScalar(e / s.len), r;
}
function blackFeather(s) {
  let m = s.mat.clone(), b = s.geo.boundingBox, w = b.max.x - b.min.x, d = b.max.z - b.min.z, wide = w > d ? "x" : "z", W = Math.max(w, d); m.emissive && m.emissive.setScalar(.0), m.roughness = .5;
  m.onBeforeCompile = c => {
    c.vertexShader = c.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vF;").replace("#include <begin_vertex>", `#include <begin_vertex>\nvF = vec2(position.${wide} / ${W.toFixed(5)}, position.y / ${s.len.toFixed(5)});`);
    c.fragmentShader = c.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vF;").replace("#include <map_fragment>", `#include <map_fragment>
      { float l = dot(diffuseColor.rgb, vec3(.33)), spots = 0.; for (int k = 0; k < 4; k++) { vec2 q = (vF - vec2(.13 - .03 * float(k), .42 + .115 * float(k))) * vec2(1., 4.2); spots = max(spots, smoothstep(.105, .07, length(q))); }
        float shaft = smoothstep(.05, .015, abs(vF.x)); diffuseColor.rgb = mix(vec3(.012, .013, .02) + l * vec3(.045, .05, .07) + shaft * .05, vec3(.86, .85, .8), spots); }`);
  };
  m.customProgramCacheKey = () => "blackfeather"; return m;
}
function orientFeather(i, e, t, n) {
  let s = t.clone().normalize(),
    r = n.clone().addScaledVector(s, -n.dot(s)).normalize(),
    a = new Vector3().crossVectors(s, r);
  i.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(a, s, r)), i.position.copy(e), i.updateMatrixWorld(!0);
}
var zv = "003",
  Cf = 0.07;
function tableDrawer() {
  if (ending.td) return ending.td;
    scene.updateMatrixWorld(!0);
  let e = pov.move.tdrawer;
  if (!e) return null;
  scene.attach(e);
  let t = new Box3().setFromObject(e),
    n = {
      o: e,
      home: e.position.clone(),
      b: t.clone(),
      inner: new Group(),
      filled: !1
    };
  n.knob = vec(t.max.x, (t.min.y + t.max.y) / 2 + 8e-3, (t.min.z + t.max.z) / 2);
  let r = new Raycaster(vec((t.min.x + t.max.x) / 2 - 0.02, t.max.y + 0.05, (t.min.z + t.max.z) / 2), vec(0, -1, 0)).intersectObject(e, !0)[0],
    a = r ? r.point.y : t.min.y + 0.012,
    o = new Mesh(new BoxGeometry(t.max.x - t.min.x - 0.045, 3e-3, t.max.z - t.min.z - 0.035), new MeshStandardMaterial({
      color: 11047024,
      roughness: 1
    }));
  return o.position.set((t.min.x + t.max.x) / 2 - 0.01, a + 16e-4, (t.min.z + t.max.z) / 2), o.receiveShadow = !0, scene.add(o), e.attach(o), n.floorY = a + 35e-4, ending.td = n, n;
}
var D2 = [["Object_4", 0.3, [0.3, 0.52], -18, 0, 0.1], ["feather_002", 0.24, [0.7, 0.5], 24, 2e-3, -0.12], ["feather_001", 0.22, [0.52, 0.44], 62, 4e-3, 0.08], ["Object_6", 0.2, [0.2, 0.36], 44, 6e-3, 0.05], ["feather_010", 0.21, [0.82, 0.4], -36, 6e-3, 0.14], ["feather_004", 0.19, [0.4, 0.66], -70, 8e-3, -0.06], ["Object_8", 0.2, [0.62, 0.3], -8, 9e-3, 0.12], ["feather_009", 0.18, [0.86, 0.68], 104, 0.01, -0.1], ["feather_005", 0.13, [0.16, 0.7], 150, 0.011, 0.2], ["feather_000", 0.19, [0.48, 0.22], 82, 0.012, -0.08], ["feather_006", 0.13, [0.72, 0.74], -128, 0.013, 0.16], ["feather_007", 0.17, [0.3, 0.18], 32, 0.014, -0.05]];
function fillFeathers() {
  let i = tableDrawer();
  if (!i || i.filled || !ending.feathers) return;
  i.filled = !0;
  let e = i.o.position.clone();
  i.o.position.copy(i.home), i.o.updateMatrixWorld(!0);
  let t = i.b,
    n = t.min.x + 0.03,
    s = t.max.x - 0.04,
    r = t.min.z + 0.03,
    a = t.max.z - 0.03,
    o = MathUtils.degToRad;
  for (let [c, l, [h, d], u, f, p] of D2) {
    let b = makeFeather(c, l);
    if (!b) continue;
    let g = vec(MathUtils.lerp(s, n, d), i.floorY + 3e-3 + f, MathUtils.lerp(a, r, h)),
      m = vec(-Math.cos(o(u)), 0, Math.sin(o(u))),
      x = vec(Math.sin(p) * 0.4, 1, 0).normalize();
    orientFeather(b, g.clone().addScaledVector(m, -l / 2), m, x), scene.add(b), i.o.attach(b);
  }
  i.o.position.copy(e), i.o.updateMatrixWorld(!0);
}
function slideTableDrawer(i) {
  let e = ending.td;
  e && (e.o.position.copy(e.home).add(vec(i, 0, 0)), e.o.updateMatrixWorld(!0));
}
function outside() {
  if (ending.out) return ending.out;
  let i = new Group();
  i.visible = !1, scene.add(i);
  let e = winX - 0.25,
    t = winZs[0],
    n = new Shape();
  n.moveTo(-18, -30), n.lineTo(18, -30), n.lineTo(18, 8.2), n.lineTo(-18, 8.2), n.closePath();
  let s = new Path();
  s.moveTo(t - win.w / 2, win.y0), s.lineTo(t + win.w / 2, win.y0), s.lineTo(t + win.w / 2, win.y1), s.lineTo(t - win.w / 2, win.y1), s.closePath(), n.holes.push(s);
  let r = new ShapeGeometry(n, 4);
  r.rotateY(-Math.PI / 2), r.translate(e - 2e-3, 0, 0);
  let a = triMat("large_sandstone_blocks_01", {
      scale: 0.22,
      tint: 14273976,
      normalStrength: 1.1
    }),
    o = new Mesh(r, a);
  o.receiveShadow = !0, i.add(o);
  for (let u = -17; u <= 17; u += 2) {
    let f = new Mesh(new BoxGeometry(0.9, 1.1, 1.1), a);
    f.position.set(e - 0.45, 8.75, u), i.add(f);
  }
  let c = new Mesh(new BoxGeometry(0.32, 0.1, win.w + 0.4), a);
  c.position.set(e - 0.14, win.y0 - 0.06, t), i.add(c);
  let l = new Mesh(new BoxGeometry(0.2, 0.22, win.w + 0.5), a);
  l.position.set(e - 0.08, win.y1 + 0.11, t), i.add(l);
  let h = new Mesh(new SphereGeometry(70, 48, 32), new ShaderMaterial({ side: BackSide, depthWrite: !1, fog: !1, defines: { OCT: PHONE ? 4 : 5 }, uniforms: { uT: { value: 0 } },
    vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `varying vec3 vW; uniform float uT; ${SKY} void main(){ gl_FragColor = vec4(sky(normalize(vW - cameraPosition), .45, .86, uT * .004) * .95, 1.); }` }));
  h.position.set(e, 0, t), h.renderOrder = -10, i.add(h);
  return ending.out = {
    G: i,
    sky: h
  }, ending.out;
}
function poseHer(i, e, t, n, s) {
  if (!her.ready) return !1;
  let r = her.root;
  r.visible = !0, r.position.copy(t), r.rotation.set(0, n, 0);
  let a = her.clips[i];
  return a ? (her.cur !== i && (her.mixer.stopAllAction(), her.act = her.mixer.clipAction(a), her.act.play(), her.cur = i), her.act.time = Math.min(e, a.duration - 1e-3), her.mixer.update(0), r.updateMatrixWorld(!0), s && b_("Right", s.at, s.up), !0) : !1;
}
var Sc = i => her.bones["mixamorig" + i] || her.bones["mixamorig:" + i];
function Gv(i, e, t) {
  let n = i.getWorldPosition(new Vector3()),
    r = e.getWorldPosition(new Vector3()).sub(n).normalize(),
    a = t.clone().sub(n).normalize(),
    o = new Quaternion().setFromUnitVectors(r, a),
    c = i.getWorldQuaternion(new Quaternion()),
    l = o.multiply(c),
    h = i.parent.getWorldQuaternion(new Quaternion()).invert();
  i.quaternion.copy(h.multiply(l)), i.updateMatrixWorld(!0);
}
function b_(i, e, t) {
  let n = Sc(i + "Arm"),
    s = Sc(i + "ForeArm"),
    r = Sc(i + "Hand");
  if (!n || !s || !r) return;
  let a = n.getWorldPosition(new Vector3()),
    o = s.getWorldPosition(new Vector3()),
    c = r.getWorldPosition(new Vector3()),
    l = a.distanceTo(o),
    h = o.distanceTo(c),
    u = e.clone().clone().sub(a),
    f = Math.min(u.length(), l + h - 2e-3);
  u.normalize();
  let p = (l * l + f * f - h * h) / (2 * l * f),
    b = Math.acos(MathUtils.clamp(p, -1, 1)),
    g = vec(0, -1, 0).addScaledVector(u, -u.y).normalize(),
    m = a.clone().addScaledVector(u, Math.cos(b) * l).addScaledVector(g, Math.sin(b) * l);
  Gv(n, s, m), Gv(s, r, a.clone().addScaledVector(u, f));
  let x = Sc(i + "HandIndex1"),
    _ = Sc(i + "HandPinky1");
  if (x && _ && t) {
    let v = r.getWorldPosition(new Vector3()),
      M = v.clone().sub(s.getWorldPosition(new Vector3())).normalize(),
      S = new Vector3().crossVectors(x.getWorldPosition(new Vector3()).sub(v), _.getWorldPosition(new Vector3()).sub(v)).normalize();
    i === "Right" && S.negate();
    let y = S.addScaledVector(M, -S.dot(M)).normalize(),
      w = t.clone().addScaledVector(M, -t.dot(M)).normalize(),
      R = Math.acos(MathUtils.clamp(y.dot(w), -1, 1));
    new Vector3().crossVectors(y, w).dot(M) < 0 && (R = -R);
    let E = new Quaternion().setFromAxisAngle(M, R),
      P = r.getWorldQuaternion(new Quaternion()),
      N = r.parent.getWorldQuaternion(new Quaternion()).invert();
    r.quaternion.copy(N.multiply(E.multiply(P))), r.updateMatrixWorld(!0);
  }
}
function F2() {
  let i = Sc("Head");
  if (!i) return null;
  let e = i.getWorldPosition(new Vector3()),
    t = vec(0, 0, 1).applyQuaternion(her.root.quaternion).normalize(),
    n = vec(0, 1, 0),
    s = new Vector3().crossVectors(t, n).normalize();
  return {
    hp: e,
    fw: t,
    up: n,
    rt: s
  };
}
function U2(i) {
  let e = [];
  her.root.traverse(r => {
    r.isMesh && !/gown/i.test(r.name) && e.push(r);
  });
  let t = null,
    n = -1e9,
    s = new Raycaster();
  for (let r = -6; r <= 6; r++) for (let a = -2; a <= 9; a++) {
    let o = i.hp.clone().addScaledVector(i.rt, r * 7e-3).addScaledVector(i.up, a * 0.01).addScaledVector(i.fw, 0.3);
    s.set(o, i.fw.clone().negate()), s.far = 0.5;
    let c = s.intersectObjects(e, !1)[0];
    if (!c) continue;
    let l = c.point.clone().sub(i.hp).dot(i.fw);
    l > n && (n = l, t = c.point.clone());
  }
  return t;
}
function O2(i, e, t, n = 0.09) {
  let s = [];
  her.root.traverse(l => {
    l.isMesh && l.name !== "Gown" && !/gown/i.test(l.name) && s.push(l);
  });
  let a = (i.nose || i.hp).clone().addScaledVector(i.rt, e).addScaledVector(i.up, t).addScaledVector(i.fw, 0.05),
    c = new Raycaster(a, i.fw.clone().negate(), 0, 0.14).intersectObjects(s, !1)[0];
  return c ? c.point.addScaledVector(i.fw, 9e-4) : null;
}
function buildTear(i, e) {
  let t = ending.tear || (ending.tear = {});
  t.mesh && (t.mesh.parent?.remove(t.mesh), t.bead.parent?.remove(t.bead), t.trail.parent?.remove(t.trail)), i.nose = i.nose || U2(i);
  let n = e.side < 0 ? -1 : 1,
    r = [[0.0165, 0.031], [0.019, 0.021], [0.024, 8e-3], [0.03, -6e-3], [0.036, -0.02], [0.04, -0.034], [0.043, -0.046]].map(([d, u]) => [d * n, u]).map(([d, u]) => O2(i, d, u, null)).filter(Boolean),
    a = new CatmullRomCurve3(r, !1, "centripetal"),
    o = new MeshPhysicalMaterial({
      color: 4861992,
      roughness: 0.05,
      metalness: 0,
      transparent: !0,
      opacity: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      depthWrite: !1
    }),
    c = new MeshBasicMaterial({
      color: 15134452,
      transparent: !0,
      opacity: 0.22,
      depthWrite: !1
    }),
    l = new CatmullRomCurve3(r.map(d => d.clone().addScaledVector(i.up, 35e-5).addScaledVector(i.rt, -3e-4).addScaledVector(i.fw, 4e-4)), !1, "centripetal");
  t.trail = new Mesh(new TubeGeometry(a, 90, 12e-4, 6, !1), o), t.mesh = new Mesh(new TubeGeometry(l, 90, 18e-5, 4, !1), c), t.bead = new Mesh(new SphereGeometry(19e-4, 14, 10), new MeshPhysicalMaterial({
    color: 13227228,
    roughness: 0.02,
    transparent: !0,
    opacity: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.01,
    depthWrite: !1
  }));
  let h = new Mesh(new SphereGeometry(45e-5, 8, 6), new MeshBasicMaterial({
    color: 16777215,
    transparent: !0,
    opacity: 0.75,
    depthWrite: !1
  }));
  h.position.set(-6e-4, 8e-4, 12e-4), t.bead.add(h);
  for (let d of [t.trail, t.mesh, t.bead]) d.renderOrder = 5, scene.add(d);
  return t.curve = a, t.n = t.trail.geometry.index.count, t.n2 = t.mesh.geometry.index.count, t;
}
function runTear(i, e) {
  let t = ending.tear;
  if (!t || !t.mesh) return;
  let n = Math.max(0, Math.min(1, i)),
    s = 36,
    r = 24;
  t.trail.geometry.setDrawRange(0, Math.floor(t.n * n / s) * s), t.mesh.geometry.setDrawRange(0, Math.floor(t.n2 * Math.max(0, n - 0.015) / r) * r), t.trail.visible = n > 0.01, t.mesh.visible = n > 0.03;
  let a = t.curve.getPointAt(Math.max(1e-3, n));
  t.bead.position.copy(a);
  let o = n < 0.01 ? Math.max(0.2, e) : 1 - 0.25 * n;
  t.bead.scale.set(o, o * (n > 0.01 ? 1.35 : 1), o), t.bead.visible = e > 0.05 || n > 0.01;
}
function x_() {
  let i = ending.tear;
  i && i.mesh && (i.mesh.visible = i.trail.visible = i.bead.visible = !1);
}
function buildEnvelope2() {
  if (ending.env2) return ending.env2;
  if (!letterSheet.G) return null;
  let i = 0.23,
    e = 0.155,
    t = 1024,
    n = 690,
    s = document.createElement("canvas");
  s.width = t, s.height = n;
  let r = s.getContext("2d"),
    a = /* @__PURE__ */(F => () => (F = F * 1664525 + 1013904223 >>> 0) / 4294967296)(71),
    o = r.createRadialGradient(t * 0.45, n * 0.45, t * 0.05, t * 0.5, n * 0.5, t * 0.75);
  o.addColorStop(0, "#e6d8b8"), o.addColorStop(0.7, "#d9c79f"), o.addColorStop(1, "#bfa77a"), r.fillStyle = o, r.fillRect(0, 0, t, n);
  for (let F = 0; F < 9e3; F++) r.fillStyle = `rgba(${110 + a() * 60},${90 + a() * 40},${60 + a() * 30},${a() * 0.05})`, r.fillRect(a() * t, a() * n, 1 + a() * 2, 1 + a() * 2);
  let c = document.createElement("canvas");
  c.width = t, c.height = n, handwrite(c, letterSheet.G, {
    ink: "#1e130b",
    xh: 34,
    width: 0.15,
    seed: 5,
    lineHeight: 2.1,
    fixed: {
      mx: 230,
      my: 280
    }
  }).write(`For my beloved
daughter`, !0);
  let h = c.getContext("2d").getImageData(0, 0, t, n).data,
    d = [];
  for (let F = 0; F < n; F++) {
    let V = 0,
      k = t,
      W = 0;
    for (let J = 0; J < t; J += 2) h[(F * t + J) * 4 + 3] > 40 && (V++, k = Math.min(k, J), W = Math.max(W, J));
    d.push([V, k, W]);
  }
  let u = 0,
    f = n - 1;
  for (; u < n && !d[u][0];) u++;
  for (; f > 0 && !d[f][0];) f--;
  let p = 280 + 34 * 2.1 * 0.95,
    b = Math.round(p),
    g = 1e9;
  for (let F = Math.round(p - 30); F < Math.round(p + 40); F++) d[F][0] < g && (g = d[F][0], b = F);
  let m = (F, V) => {
      let k = t,
        W = 0;
      for (let J = F; J < V; J++) d[J][0] && (k = Math.min(k, d[J][1]), W = Math.max(W, d[J][2]));
      return [k / t, W / t, F / n, V / n];
    },
    x = m(u, b),
    _ = m(b, f + 1),
    v = b / n,
    M = new CanvasTexture(s),
    S = new CanvasTexture(c);
  for (let F of [M, S]) F.colorSpace = SRGBColorSpace, F.anisotropy = 8;
  let y = new MeshStandardMaterial({
      color: 13482385,
      roughness: 1
    }),
    w = new MeshStandardMaterial({
      map: M,
      roughness: 0.95
    }),
    R = new Group(),
    E = F => {
      let V = F.attributes.position;
      for (let k = 0; k < V.count; k++) {
        let W = V.getX(k),
          J = V.getZ(k);
        V.setY(k, V.getY(k) + 22e-4 * Math.cos(W / i * Math.PI) * Math.cos(J / e * Math.PI));
      }
      F.computeVertexNormals();
    },
    P = new BoxGeometry(i, 3e-3, e, 24, 1, 16);
  E(P);
  let N = new Mesh(P, [y, y, w, y, y, y]);
  N.castShadow = N.receiveShadow = !0, R.add(N);
  let z = {
      uR: {
        value: 0
      },
      uL1: {
        value: new Vector4(...x)
      },
      uL2: {
        value: new Vector4(..._)
      },
      uSplit: {
        value: v
      }
    },
    L = new MeshStandardMaterial({
      map: S,
      transparent: !0,
      roughness: 0.8,
      metalness: 0,
      depthWrite: !1
    });
  L.onBeforeCompile = F => {
    Object.assign(F.uniforms, z), F.fragmentShader = `uniform float uR, uSplit; uniform vec4 uL1, uL2;
` + F.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      { float cx = vMapUv.x, cy = 1.0 - vMapUv.y; float lim = cy < uSplit ? mix(uL1.x - 0.01, uL1.y + 0.01, clamp(uR, 0.0, 1.0)) : mix(uL2.x - 0.01, uL2.y + 0.01, clamp(uR - 1.0, 0.0, 1.0));
        if (cy < uSplit && uR <= 0.0) discard; if (cy >= uSplit && uR <= 1.0) discard; if (cx > lim) discard; }`);
  }, L.customProgramCacheKey = () => "env2ink";
  let I = new PlaneGeometry(i, e, 24, 16);
  I.rotateX(-Math.PI / 2), E(I);
  let U = new Mesh(I, L);
  return U.position.y = 16e-4, U.renderOrder = 4, R.add(U), R.visible = !1, scene.add(R), ending.env2 = {
    env: R,
    U: z,
    L1: x,
    L2: _,
    split: v,
    EW: i,
    EH: e
  }, ending.env2;
}
function kh(i, e, t = 0) {
  let n = ending.env2;
  return vec((i - 0.5) * n.EW, 45e-4 + t, (e - 0.5) * n.EH).applyQuaternion(n.env.quaternion).add(n.env.position);
}
function buildInk() {
  if (ending.ink) return ending.ink;
  let i = new Group(),
    e = new Mesh(new CylinderGeometry(0.028, 0.032, 0.045, 24), new MeshPhysicalMaterial({
      color: 1911332,
      roughness: 0.08,
      metalness: 0,
      clearcoat: 1,
      transparent: !0,
      opacity: 0.82
    }));
  e.position.y = 0.0225, e.castShadow = !0, i.add(e);
  let t = new Mesh(new CylinderGeometry(0.012, 0.014, 0.012, 18, 1, !0), e.material);
  t.position.y = 0.051, i.add(t);
  let n = new Mesh(new CircleGeometry(0.0115, 18), new MeshStandardMaterial({
    color: 328707,
    roughness: 0.06
  }));
  return n.rotation.x = -Math.PI / 2, n.position.y = 0.05, i.add(n), i.visible = !1, scene.add(i), ending.ink = i, i;
}
function Vv(i, e) {
  let t = new Raycaster(vec(i, 1.5, e), vec(0, -1, 0)),
    n = pov.room,
    s = n ? t.intersectObject(n, !0).find(r => r.object.visible && r.point.y > 0.3 && r.point.y < 1.2) : null;
  return s ? s.point.y : 0.72;
}
function G2() {
  let i = winX - 0.25,
    e = winZs[0];
  ending.sun = new DirectionalLight(14673646, 0), ending.sun.position.set(i - 12, 14, e + 9), ending.sun.target.position.set(i, 2, e), scene.add(ending.sun), scene.add(ending.sun.target), ending.dl = new SpotLight(16769720, 0, 2.5, 0.85, 0.9, 1.5), scene.add(ending.dl), scene.add(ending.dl.target);
}
function V2(i, e) {
  let t = (s, r) => 0.5 + 0.5 * Math.sin(i * 2.3 + s) * Math.sin(i * 0.9 + s * 0.7),
    n = (s, r, a) => s.map((o, c) => o + a[c] * t(r) * e);
  return {
    index: n([10, 14, 8], 0, [26, 30, 16]),
    middle: n([12, 16, 9], 0.6, [30, 34, 18]),
    ring: n([14, 18, 10], 1.1, [30, 34, 18]),
    pinky: n([17, 20, 12], 1.5, [28, 30, 16]),
    thumb: [4 + 18 * e * (0.5 + 0.5 * Math.sin(i * 5.1)), 8 + 10 * e, 8 + 14 * e * (0.5 + 0.5 * Math.sin(i * 5.1 + 0.8))]
  };
}
var Pf = (i, e, t, n = 0.035) => i.clone().lerp(e, t).add(vec(0, Math.sin(Math.PI * t) * n, 0)),
  W2 = (i, e) => Math.atan2(e.x - i.x, e.z - i.z);
function Z2(i, e) {
  let t = e.clone().add(vec(0.03, -0.24, -0.4)),
    n = e.clone().sub(t).normalize(),
    s = new Vector3().crossVectors(vec(0, 1, 0), n).normalize(),
    r = n.clone(),
    a = -0.15 + Math.sin(i * 0.29) * 6e-3 + Math.sin(i * 0.71 + 1) * 3e-3,
    o = new Quaternion().setFromAxisAngle(n, a);
  s.applyQuaternion(o);
  let c = new Vector3().crossVectors(s, r),
    l = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(s, r, c));
  l.multiply(new Quaternion().setFromAxisAngle(vec(1, 0, 0), -0.1 + Math.sin(i * 0.37) * 8e-3));
  let h = t.add(vec(Math.sin(i * 0.43) * 12e-4, Math.sin(i * 1.3) * 9e-4 + Math.sin(i * 0.21) * 15e-4, Math.sin(i * 0.31 + 1) * 15e-4));
  return {
    pos: h,
    q: l,
    look: h.clone(),
    fov: 46
  };
}
function $0(i, e, t, n = 15e-4) {
  let [s, r] = letterSheet.size;
  return vec((e - 0.5) * s, n, (t - 0.5) * r).applyQuaternion(i.q).add(i.pos);
}
function Q2(i, e, t = 1) {
  let n = i.q,
    s = vec(1, 0, 0).applyQuaternion(n),
    r = vec(0, 0, -1).applyQuaternion(n),
    a = vec(0, -1, 0).applyQuaternion(n);
  hand("L", "sheet", "sheet", $0(i, 0.015, 0.5), r.clone().multiplyScalar(0.55).addScaledVector(a, 0.6).addScaledVector(s, -0.2), s.clone(), e, t, 0.3), hand("R", "sheet", "sheet", $0(i, 0.93, 0.8), r.clone().multiplyScalar(0.5).addScaledVector(a, 0.6).addScaledVector(s, 0.3), s.clone().negate().addScaledVector(r, 0.25), e, t, 0.3);
}
function readLetter(i, e) {
  let [t, n] = letterSheet.size,
    s = letterSheet.mesh;
  jf.t.value = i;
  let a = 0.1 + smooth(i, 2, 28.5) * 0.8,
    o = Z2(i, e);
  s.position.copy(o.pos), s.quaternion.copy(o.q), s.updateMatrixWorld(!0), s.visible = !0;
  let c = (f, p) => $0(o, f, p);
  Q2(o, 1 - smoother(i, 33.2, 34), 1);
  let l = c(0.5, a),
    h = e.distanceTo(l),
    d = 2 * Math.atan(t * (letterSheet.col * 1.12 + 0.08 * smooth(i, 29.5, 33.5)) / 2 / h);
  pov.letterFov = Math.min(64, MathUtils.radToDeg(2 * Math.atan(Math.tan(d / 2) / camera.aspect)));
  let u = 0;
  pov.p.drop.visible = !1, pov.p.drop.scale.set(1.6, 2.6, 1.6);
  for (let [f, p, b] of wc) {
    let g = i - b;
    if (g > -0.4 && g < 0) {
      let m = c(f, p),
        x = (g + 0.4) / 0.4,
        _ = e.clone().lerp(m, 0.25).add(vec(0, -0.02, 0));
      pov.p.drop.position.copy(_.lerp(m, x * x)), pov.p.drop.visible = !0;
    }
    g > -1.8 && (u = Math.max(u, smooth(g, -1.8, 0.1) * (1 - 0.45 * smooth(g, 0.1, 1.2))));
  }
  return pov.wet = Math.min(1, u * 0.6 + smooth(i, 28, 29) * (1 - smooth(i, 31.5, 33)) * 0.35), pov.lid = 0, {
    eye: e.clone(),
    look: l,
    fov: pov.letterFov,
    raw: !0
  };
}
// ---------------------------------------------------------------- the light of the room
// N: how much night (0 day, 1 night); gold: how low and warm the sun is; sun: its strength
var DAY = { phase: .45, cover: .86 }, NIGHT = { phase: .84, cover: .2 };
function roomLight(N, gold = 0, sun = 1) {
  tod.night = N;
  let g = pov.beat ? beatGain[pov.beat.id] || 1 : 1, e = pov.beat || {}, L = MathUtils.lerp;
  bakeU.mix.value = N, bakeU.gain.value = L(pov.gainD, pov.gainN, N) * (e.gain || 1), bakeU.tint.value.setRGB(L(1, 1.3, gold) * sun, L(1, .74, gold) * sun, L(1, .46, gold) * sun);
  renderer.toneMappingExposure = (e.expo || L(1.12, 1.55, N)) * 1.15 * g;
  flameMeshes.forEach(r => r.visible = N > .5), glowMat.opacity = smooth(N, .35, .8), glowSprites.forEach(r => r.visible = N > .35);
  scene.background.setHex(855568).lerp(new Color(329224), N), scene.fog.color.setHex(1711135).lerp(new Color(723984), N), bloom.threshold = L(.95, .86, N), bloom.strength = L(.34, .46, N);
  shaftMat.uniforms.uCol.value.setRGB(L(L(1, 1.15, gold), .4, N), L(L(.8, .56, gold), .5, N), L(L(.52, .26, gold), .72, N)), pov.shaft = L(sun, .5, N);
}
function windowSky(phase, cover, wind = pov.T * .004) {
  glassMats.forEach(m => (m.uniforms.uPhase.value = phase, m.uniforms.uCover.value = cover, m.uniforms.uWind.value = wind, m.uniforms.uBright.value = MathUtils.lerp(.62, 1.25, tod.night)));
}
function setTime(t) {
  let N = t === "night" ? 1 : 0, S = N ? NIGHT : DAY;
  roomLight(N), windowSky(S.phase, S.cover);
}
/** time slows a little at every sunrise and sunset */
var linger = p => p + .05 * Math.sin(4 * Math.PI * p);
/** the days going by: phase counts days (whole numbers are midnights) */
function passing(phase, cover, wind) {
  let h = Math.sin((phase - .25) * 2 * Math.PI), N = 1 - smooth(h, -.2, .26), gold = Math.exp(-(((h - .05) / .3) ** 2)) * (1 - N * .5);
  roomLight(N, gold * .85, MathUtils.lerp(.45, 1, smooth(h, .02, .6))), windowSky(phase, cover, wind);
}

// ---------------------------------------------------------------- the story
var lookQ = (eye, at, up) => new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(eye, at, up));
/** knuckles on wood: at each time in hits they touch the table; between them the hand lifts */
var KNOCKS = [9.2, 9.46, 9.71, 12.3, 12.54, 12.77, 13.0];
function knockLift(t) {
  let y = 1;
  for (let k of KNOCKS) { let d = t - k; if (d > -.15 && d <= 0) y = Math.min(y, (-d / .15) ** 1.6); else if (d > 0 && d < .16) y = Math.min(y, smooth(d, .012, .16)); }
  return y;
}
/** the robin that will not settle: hops, flutters and turns between perch, floor and bars */
function restless(t) {
  let c = bird.cage, P = [vec(c.c.x - .07, bird.perchY + .0055, c.c.z), vec(c.c.x + .07, bird.perchY + .0055, c.c.z), vec(c.max.x - .05, bird.floorY, c.c.z - .05), vec(c.min.x + .06, bird.floorY, c.c.z + .06), vec(c.c.x, bird.floorY, c.min.z + .05)], order = [0, 1, 2, 1, 3, 0, 4, 1, 0, 2, 4, 3], step = .92, k = Math.floor(t / step), u = t / step - k, a = P[order[k % 12]], b = P[order[(k + 1) % 12]], fly = smooth(u, .58, .98), floor = p => p.y < bird.perchY - .02, pos = a.clone().lerp(b, fly);
  pos.y += Math.sin(Math.PI * fly) * .035;
  let da = [1.3, -.6, 1.7, -1.2, 2.2][order[k % 12]], db = [1.3, -.6, 1.7, -1.2, 2.2][order[(k + 1) % 12]];
  return { pos, y: fly > .02 && fly < .98 ? null : floor(fly >= .98 ? b : a) ? bird.floorY : null, clip: fly > .03 && fly < .97 ? "Fly" : k % 3 === 1 ? "Call" : "Idle2", ct: t * 1.5, look: MathUtils.lerp(da, db, smooth(u, .45, .8)) + .35 * Math.sin(t * 5.3) * (1 - fly), post: b => { let h = b.root.getObjectByName("Head_011"); h && h.rotateZ(.35 * Math.sin(t * 7.1) * Math.sin(t * 2.3)); } };
}
var beats = [{
  id: "lapse", dur: 15.5, through: !0, tod: "night", quietHint: !0,
  run(i) {
    let u = Math.min(1, i / 14.6), k = u * u * (3 - 2 * u), ph = linger(.36 + 2.529 * k);
    passing(ph, .2 + .22 * (.5 + .5 * Math.sin(ph * 4.1)) , ph * .9 + i * .004);
    return track([[0, [2.1, 1.42, 1.25], [-5.2, 1.95, .05], 46], [15.5, [-2.35, 1.5, .28], [-5.3, 2.02, -.02], 50]], i);
  }
}, {
  // she lies on the sofa: the ceiling, blurred, then clear; then she turns to the record and the fire
  id: "record", dur: 17.5, tod: "night", warm: [-.2, 1.1, -2.2], warmI: 1.1, stops: [7, 16.4], song: .62,
  run(i, e) {
    let y = e.sitY, a = vec(.62, y + .27, -1.52), b = vec(.5, y + .5, -1.56), t = smoother(i, 7.4, 11.4), eye = a.clone().lerp(b, t).add(vec(-.1 * smoother(i, 11, 17.5), 0, -.03 * smoother(i, 11, 17.5)));
    let shut = (c, w) => { let d = Math.abs(i - c) / w; return d > 1 ? 0 : Math.cos(d * Math.PI / 2) ** 2; };
    pov.lid = Math.max(1 - smooth(i, .5, 1.9), shut(2.7, .55) * .92, shut(4.3, .32)), pov.blur = 1 - smooth(i, 2.2, 6), pov.wet = .35 * (1 - smooth(i, 1, 6));
    let narrow = camera.aspect < 1; narrow && eye.lerp(vec(.3, y + .66, -1.12), t);
    let q0 = lookQ(eye, eye.clone().add(vec(-.34, 1, -.1)), vec(1, .3, 0)), at = narrow ? vec(-.72, .66, -2.6).lerp(vec(-.5, .66, -2.9), smoother(i, 12.4, 17)) : vec(-.36, .6, -3), q1 = lookQ(eye, at, vec(.2 * (1 - .5 * smoother(i, 11, 17)), 1, 0)), sway = vec(Math.sin(i * .5) * .004, Math.sin(i * 1.5) * .003, 0);
    pov.focus = i > 11 ? [.4, .45, .5, .25 * smooth(i, 11, 14)] : null;
    return { eye: eye.add(sway), look: at, quat: q0.slerp(q1, t), fov: narrow ? MathUtils.lerp(68, 74, t) : MathUtils.lerp(58, 50, t), raw: narrow };
  }
}, {
  // at the dresser: the drawer, the envelope, and the drawer shut again
  id: "drawerShut", dur: 12, drawer: !0, tod: "night", warm: [-1.6, 1.6, -2.4], warmI: 1.7, stops: [6.4, 11.4], song: .2, needs: ["hands"],
  run(i, e) {
    let t = e.drawer, n = e.env, out = smoother(i, 1.4, 2.4) * .05 + smoother(i, 2.7, 5.2) * .17, s = Math.max(0, out - smoother(i, 8.3, 9.9) * .22), a = (t.b.min.x + t.b.max.x) / 2, face = t.b.max.z, my = (t.b.min.y + t.b.max.y) / 2;
    t.o.position.copy(t.home).add(vec(0, 0, s)), t.o.updateMatrixWorld(!0);
    pullDrawer(t, i, s);
    n.visible = s > .02, n.quaternion.setFromEuler(new Euler(0, .06, 0)), n.position.set(a + .005, t.b.min.y + .052, face + s - e.envSize[1] / 2 - .03), n.updateMatrixWorld(!0);
    // she shuts it with her fingertips on its front, below the edge of the top; the hand stops where the drawer stops
    i > 7.2 && hand("R", "tips", "push", vec(a + .055, my - .012, face + s + .004), vec(-.06, .02, -1), vec(0, -1, -.05), smoother(i, 7.3, 8.3) * (1 - smoother(i, 10.1, 11)), 1, .5);
    let r = n.position;
    return track([[0, [-2.19, 1.42, -2.55], [-2.2, .86, -3.5], 46], [4.6, [-2.19, 1.4, -2.57], [-2.2, .8, -3.42], 46], [6.4, [-2.18, 1.22, -2.9], [r.x, r.y, face + .05], 38], [7.4, [-2.18, 1.22, -2.9], [r.x, r.y, face + .05], 38], [9, [-2.18, 1.36, -2.66], [-2.19, .76, -3.42], 42], [12, [-2.18, 1.4, -2.6], [-2.2, .82, -3.45], 45]], i);
  }
}, {
  // the morning
  id: "wake", dur: 9, tod: "day", stops: [8],
  run(i) {
    let shut = (c, w) => { let d = Math.abs(i - c) / w; return d > 1 ? 0 : Math.cos(d * Math.PI / 2) ** 2; };
    pov.lid = Math.max(1 - smooth(i, .4, 1.5), shut(2.3, .5) * .9), pov.wet = .6 * (1 - smooth(i, 1, 4.4)), pov.blur = .7 * (1 - smooth(i, 1.4, 3.6));
    return track([[0, [3.2, 1, 1.25], [-1.6, 2.5, .6], 60], [2.6, [3.2, 1, 1.25], [-2.2, 2.2, .45], 58], [5.4, [3.05, 1.27, 1.24], [-4.62, 1.5, .05], 50], [9, [3, 1.29, 1.24], [-4.62, 1.18, 0], 43]], i);
  }
}, {
  id: "tea", dur: 13, tod: "day", gain: 4.2, stops: [3.8, 9.6], needs: ["hands"],
  run: teaScene
}, {
  // the stool by the window; the robin will not settle, and her knocking does not quiet him
  id: "win", dur: 18, tod: "day", stops: [7, 16.6], needs: ["hands", "robin"],
  run(i, e) {
    pov.walking = smooth(i, .1, .7) * (1 - smooth(i, 3.7, 4.5));
    bird.ov = t => restless(t);
    let top = .7225, K = camera.aspect < .9 ? vec(-4.33, top, -.095) : vec(-4.36, top, -.235), up = knockLift(i), r = smoother(i, 7.8, 8.9) * (1 - smoother(i, 13.5, 14.8)), c = bird.cage.c;
    r > .01 && hand("R", "knuckle", "fist", K.clone().add(vec(.028 * up, .001 + .042 * up, -.004 * up)), vec(-.8, -.5 - .22 * (1 - up), .16).normalize(), vec(-.45, -1, .1).normalize(), r, 1, .75);
    return track([[0, [-2.5, 1.43, -2.35], [-4.2, 1, -.6], 52], [4, [-3.2, 1.44, -.42], [-4.62, .92, 0], 50], [4.7, [-3.36, 1.4, -.12], [-4.62, .9, 0], 48], [6.6, [-3.62, 1.15, .02], [-4.62, .94, 0], 40], [8.4, [-3.64, 1.15, .01], [-4.55, .88, -.06], 41], [13.4, [-3.66, 1.15, .01], [-4.55, .88, -.06], 40], [18, [-3.8, 1.1, .02], [c.x, c.y - .02, c.z], 30]], i);
  }
}, { id: "drawer",
    dur: 9,
    drawer: !0,
    tod: "night",
    warm: [-1.6, 1.6, -2.4],
    warmI: 1.7,
    stops: [5.6],
    run(i, e) {
      let t = e.drawer,
        n = e.env,
        s = smoother(i, 1.4, 2.4) * 0.05 + smoother(i, 2.7, 5.2) * 0.17;
      if (t) {
        t.o.position.copy(t.home).add(vec(0, 0, s)), t.o.updateMatrixWorld(!0), hand("R", "hook", "hook", t.knob.clone().add(vec(0, -6e-3, s + 0.03)), vec(-0.1, -0.3, -1), vec(0, -1, 0.2), smoother(i, 0, 1.2) * (1 - smoother(i, 5.4, 6.4)), smoother(i, 0.8, 1.4) * (1 - smoother(i, 5.2, 5.7)));
        let a = (t.b.min.x + t.b.max.x) / 2;
        n.visible = !0, n.quaternion.setFromEuler(new Euler(0, 0.06, 0)), n.position.set(a + 5e-3, t.b.min.y + 0.052, t.b.max.z + s - e.envSize[1] / 2 - 0.03), n.updateMatrixWorld(!0);
      }
      let r = n.position;
      return track([[0, [-2.19, 1.42, -2.55], [-2.2, 0.86, -3.5], 46], [5, [-2.19, 1.4, -2.57], [-2.2, 0.8, -3.42], 46], [7.4, [-2.18, 1.18, -2.98], [r.x, r.y, r.z - 0.01], 34], [9, [-2.18, 1.16, -3], [r.x, r.y, r.z - 0.01], 31]], i);
    }
  }, {
  // on the sofa by the fire: the letter laid down beside her
  id: "sofa", dur: 8.6, tod: "night", warm: [0, .9, -3], warmI: 1.2, stops: [7.8], needs: ["hands"],
  run(i, e) {
    let t = e.env, s = e.sitY + .72, S = e.seat, a = smoother(i, 2.6, 4.6);
    let r = track([[0, [-.17, s + .1, -1.44], [.02, .62, -3.5], 52], [1.7, [-.16, s, -1.42], [.02, .55, -3.5], 50], [2.9, [-.15, s, -1.42], [S.x - .05, S.y + .02, S.z], 54], [5.6, [-.15, s, -1.42], [S.x - .05, S.y, S.z + .02], 54], [8.6, [-.15, s, -1.4], [.02, .55, -3.5], 50]], i);
    t.visible = !0; let o = vec(S.x - .1, S.y + .26, S.z - .02), c = S.clone();
    t.quaternion.setFromEuler(new Euler(1.0 * (1 - a), .35, 0)), t.position.copy(o.lerp(c, a)), t.updateMatrixWorld(!0);
    let l = vec(-e.envSize[0] / 2 + .012, .002, .02).applyQuaternion(t.quaternion).add(t.position);
    hand("R", "pinch", "pinch", l, vec(.75, -.55, -.3), vec(.1, -1, .15), 1 - smoother(i, 4.7, 5.9), 1 - smoother(i, 4.5, 4.9), .5);
    return r;
  }
}, {
  // palm against palm, then opened to the fire
  id: "warm", dur: 13, join: !0, tod: "night", warm: [-.15, .98, -1.98], warmI: 1.8, stops: [5.2, 12.2], skinWarm: .28, needs: ["hands"],
  run: warmScene
}, { id: "pick",
    dur: 14.6,
    join: !0,
    tod: "night",
    warm: [-0.5, 1.3, -1.2],
    warmI: 1.4,
    stops: [3.2, 8.1],
    run(i, e) {
      let t = i - 2.6,
        n = i < 2.75 ? 0 : 1;
      pov.lid = 1 - smooth(Math.abs(i - 2.75), 0.06, 0.34);
      let s = e.sitY + 0.72,
        r = vec(-0.15, s, -1.42),
        a = e.env,
        [o, c] = e.envSize,
        l = vec(-0.12, s - 0.25, -1.72).add(vec(Math.sin(i * 0.5) * 2e-3, Math.sin(i * 0.9) * 15e-4, 0)),
        h = r.clone().sub(l).normalize(),
        d = vec(0, 1, 0).addScaledVector(h, -h.y).normalize(),
        u = h.clone(),
        f = d.clone().negate(),
        p = new Vector3().crossVectors(u, f),
        b = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(p, u, f)).multiply(new Quaternion().setFromAxisAngle(vec(0, 1, 0), 0.08)),
        g = new Quaternion().setFromEuler(new Euler(0, 0.35, 0));
      a.visible = !0, a.quaternion.copy(n ? b : g), a.position.copy(n ? l : e.seat), a.updateMatrixWorld(!0);
      let m = (U, F, V) => vec(U, F, V).applyQuaternion(a.quaternion).add(a.position),
        x = vec(1, 0, 0).applyQuaternion(a.quaternion),
        _ = vec(0, 1, 0).applyQuaternion(a.quaternion),
        v = vec(0, 0, 1).applyQuaternion(a.quaternion);
      n && hand("L", "sheet", "sheet", m(-o / 2 + 0.014, 0, 0.025), v.clone().negate().multiplyScalar(0.7).addScaledVector(x, -0.3).addScaledVector(_, -0.4), x.clone(), 1, 1, 0.3);
      let M = e.envText || [0.22, 0.62, 0.3, 0.52],
        S = U => (U - 0.5) * o,
        y = U => (U - 0.5) * c,
        w = M[2] * 0.62 + M[3] * 0.38,
        R = M[2] * 0.2 + M[3] * 0.8,
        E = smoother(t, 2.6, 6.2),
        P = smoother(t, 6.8, 9.4),
        N = t < 6.5 ? MathUtils.lerp(M[0] + 0.02, M[1] - 0.02, E) : MathUtils.lerp(M[0] + 0.04, M[0] + (M[1] - M[0]) * 0.7, P),
        z = t < 6.5 ? w : R,
        L = smooth(t, 2.4, 2.8) * (1 - smooth(t, 6.1, 6.4)) + smooth(t, 6.7, 7) * (1 - smooth(t, 9.3, 9.7)),
        I = m(S(N), 3e-3 + 0.012 * (1 - L), y(z) + 6e-3);
      return hand("R", "tip", "point", I, v.clone().negate().multiplyScalar(0.75).addScaledVector(_, -0.55).addScaledVector(x, 0.2), _.clone().negate(), smoother(t, 1.2, 2.4) * (1 - smoother(t, 10, 11.2)), 1, 0.35), track([[0, r.toArray(), [e.seat.x - 0.05, e.seat.y, e.seat.z], 54], [1.2, r.toArray(), [e.seat.x - 0.1, e.seat.y + 0.03, e.seat.z - 0.05], 50], [2.55, r.toArray(), [e.seat.x - 0.1, e.seat.y + 0.03, e.seat.z - 0.05], 48], [2.95, r.toArray(), [l.x, l.y + 0.01, l.z - 0.2], 46], [4.8, r.toArray(), [l.x, l.y, l.z], 36], [12.6, r.toArray(), [l.x + 0.01, l.y, l.z], 32], [14.6, r.toArray(), [l.x, l.y, l.z], 30]], i);
    }
  }, { id: "read",
    dur: 34,
    tod: "night",
    letter: !0,
    warm: [-0.4, 1.3, -1.2],
    warmI: 1.7,
    stops: [6, 12, 18, 24, 30],
    run() {
      return null;
    }
  }, { id: "place",
    dur: 11,
    tod: "night",
    expo: 0.95,
    warm: [0, 0.9, -3],
    warmI: 0.6,
    stops: [5.5],
    fire: !0,
    run: placeScene
  }, { id: "burn",
    dur: 19,
    tod: "night",
    expo: 0.78,
    warm: [0, 0.9, -3],
    warmI: 0.25,
    stops: [9.5, 13.6],
    fire: !0,
    run(i, e) {
      let t = e.sheet;
      t.visible = !0, t.position.set(0, 0.142, -3.36), t.quaternion.setFromEuler(new Euler(0.42, 0.04, 0)), t.updateMatrixWorld(!0);
      let n = i < 1.2 ? 9 : i < 10 ? MathUtils.lerp(1.45, 0.034, smoother(i, 1.2, 10)) : i < 15.2 ? MathUtils.lerp(0.034, 0.027, smoother(i, 10, 15.2)) : i < 17.4 ? MathUtils.lerp(0.027, -0.07, smoother(i, 15.2, 17.4)) : MathUtils.lerp(-0.07, -0.18, smoother(i, 17.4, 19));
      e.sheetU.uLo.value = MathUtils.lerp(0, 0.09, smoother(i, 10.6, 13.4)), e.sheetU.uTh.value = n, e.sheetU.uT.value = pov.T;
      let s = pov.T,
        r = f => {
          let p = Math.sin(f * 127.1) * 43758.5453;
          return p - Math.floor(p);
        },
        a = (f, p = 3e-3) => t.localToWorld(vec((f[0] - 0.5) * letterSheet.size[0], p, (f[1] - 0.5) * letterSheet.size[1])),
        o = n < 5 ? e.sheetFront(n) : [],
        c = n < 5 ? e.sheetFront(n, 0.012, 0.07) : [],
        l = 0.4 + 0.6 * smooth(n, 0.04, 0.3),
        h = Math.min(1, o.length / 30) * (i < 17.6 ? 1 : 0);
      e.flames2.forEach((f, p) => {
        let b = f.userData.r,
          g = 1.1 + b[0] * 1.4,
          m = s * g + b[1] * 7,
          x = m % 1,
          _ = Math.floor(m),
          v = o[Math.floor(r(_ * 13.7 + p * 3.1) * o.length)];
        if (f.visible = !!v && h > 0.02 && p < 6 + 10 * l, !f.visible) return;
        let M = Math.sin(Math.PI * x),
          S = 0.75 + 0.25 * Math.sin(s * (17 + p) + p) * Math.sin(s * (9 + b[2] * 5));
        f.position.copy(a(v, 9e-3));
        let y = (0.022 + 0.03 * b[2]) * l * M * S;
        f.scale.set(y * (0.38 + 0.1 * Math.sin(s * 11 + p)), y, 1), f.material.rotation = 0.25 * Math.sin(s * 3 + p * 1.7) * (1 - l * 0.5), f.material.opacity = (0.55 + 0.25 * S) * h;
      }), e.embers.forEach((f, p) => {
        let b = f.userData.r,
          g = s * (0.5 + b[0] * 0.5) + b[1] * 5,
          m = g % 1,
          x = Math.floor(g),
          _ = o[Math.floor(r(x * 7.3 + p * 1.9) * o.length)];
        if (f.visible = !!_ && h > 0.02 && b[3] < 0.35 + 0.65 * l, !f.visible) return;
        let v = a(_);
        f.position.copy(v).add(vec(Math.sin(s * 2.3 + p) * 0.012 * m + (b[2] - 0.5) * 0.02 * m, m * (0.05 + b[3] * 0.12), 0)), f.scale.setScalar((18e-4 + 2e-3 * b[0]) * (1 - m * 0.6)), f.material.opacity = h * Math.pow(1 - m, 1.5) * (0.7 + 0.3 * Math.sin(s * 30 + p));
      }), e.smoke.forEach((f, p) => {
        let b = f.userData.r,
          g = s * (0.22 + b[0] * 0.12) + b[1] * 4,
          m = g % 1,
          x = Math.floor(g),
          _ = c.length ? c : o,
          v = _[Math.floor(r(x * 5.1 + p * 2.3) * _.length)];
        f.visible = !!v && h > 0.02, f.visible && (f.position.copy(a(v)).add(vec(Math.sin(s * 0.9 + p * 1.3) * 0.03 * m + (b[2] - 0.5) * 0.04 * m, 0.015 + m * (0.18 + 0.12 * b[3]), 0)), f.scale.setScalar(0.02 + m * 0.09), f.material.rotation = b[3] * 6 + s * 0.2 * (b[2] - 0.5), f.material.opacity = 0.16 * Math.sin(Math.PI * m) * h * (0.5 + 0.5 * l));
      }), e.ash.forEach((f, p) => {
        let b = f.userData.r,
          g = s * (0.3 + b[0] * 0.25) + b[1] * 6,
          m = g % 1,
          x = Math.floor(g),
          _ = c[Math.floor(r(x * 3.7 + p * 4.1) * c.length)];
        f.visible = !!_ && h > 0.02 && b[3] < 0.3 + 0.7 * l, f.visible && (f.position.copy(a(_)).add(vec(Math.sin(s * 1.7 + p * 2) * 0.02 * m, m * (0.07 + 0.1 * b[2]), Math.cos(s * 1.3 + p) * 0.015 * m)), f.scale.setScalar(3e-3 + 4e-3 * b[3]), f.material.rotation = s * (b[0] - 0.5) * 4, f.material.opacity = Math.min(1, m * 6) * (1 - m) * 0.9);
      }), e.paperLight.position.copy(t.position).add(vec(0, 0.3, 0.1)), e.paperLight.intensity = 0.03 * h * (0.8 + 0.2 * Math.sin(pov.T * 13)), pov.fireBoost = 0.38;
      let d = t.localToWorld(vec((e.sheetU.uM.value.x - 0.5) * letterSheet.size[0], 0, (e.sheetU.uM.value.y / (letterSheet.size[1] / letterSheet.size[0]) - 0.5) * letterSheet.size[1])),
        u = t.position;
      return track([[0, [0.28, 0.62, -2.66], [u.x, u.y, u.z], 36], [9.5, [0.12, 0.42, -2.98], [u.x * 0.4 + d.x * 0.6, u.y, u.z * 0.4 + d.z * 0.6], 30], [13.6, [0.07, 0.33, -3.08], [d.x, d.y, d.z], 15], [19, [0.06, 0.3, -3.12], [d.x, d.y, d.z], 12]], i);
    }
  }, {
  // the night gives way to the next morning
  id: "nextLapse", dur: 8.5, through: !0, tod: "night", needs: [],
  run(i) {
    let u = smoother(i, .6, 7.8), ph = linger(.889 + .579 * u);
    passing(ph, MathUtils.lerp(.2, .86, smooth(u, .35, 1)), ph * .9 + i * .004);
    return track([[0, [1.2, 1.5, -.9], [-5, 1.4, .1], 50], [8.5, [.5, 1.47, -.6], [-5, 1.45, .05], 44]], i);
  }
}, { id: "cage2",
      dur: 46,
      tod: "day",
      handsShow: !0,
      stops: [11, 22, 31.6, 38.4, 44.6],
      run(i, e) {
        ;
        let t = bird.cage,
          n = e.door,
          s = vec(-3.9, 1.34, 0.34),
          r = t.max.x - 4e-3,
          a = t.min.y + 0.03,
          o = vec(r, a + 0.07, t.c.z);
        pov.walking = smooth(i, 4.4, 5) * (1 - smooth(i, 9.8, 10.6));
        let c = smoother(i, 1, 3.2),
          l = smoother(i, 3.2, 4.4),
          h = track([[0, $r, [fr[0], fr[1] - 0.6, fr[2]], 52], [1, $r, [-1, 1, 0.4], 52], [3.2, [2.7, 1.12, 0.35], [-1, 1, 0.2], 52], [4.4, [2.45, 1.5, -0.1], [-2.5, 1, 0.2], 52], [6.6, [0.3, 1.5, -0.25], [-4.6, 0.95, 0], 50], [8.6, [-2.2, 1.46, 0.05], [-4.6, 0.9, 0], 48], [10.6, s.toArray(), o.toArray(), 46], [19, s.toArray(), o.toArray(), 44], [21, s.toArray(), [r - 0.08, a + 0.05, t.c.z], 42], [29, s.toArray(), [r - 0.06, a + 0.04, t.c.z], 40], [34, s.toArray(), [r + 0.02, a + 0.02, t.c.z], 40]], i);
        pov.lid = i < 1.2 ? Math.max(0, 1 - smooth(i, 0.2, 1.1)) : 0;
        let d = n ? n.piv.localToWorld(n.latchLocal.clone()) : o.clone(),
          u = vec(-0.85, -0.3, -0.35).normalize();
        if (i > 10.6 && i < 22) {
          let F = d.clone().add(vec(0.24, -0.07, 0.06)),
            V = d.clone().add(vec(0.035, 0, 0.012)),
            k = d.clone().add(vec(0.11, -0.02, 0.03)),
            W;
          i < 13.6 ? W = F.clone().lerp(V, smoother(i, 11, 13.6) ** 0.8) : i < 15.2 ? W = V.clone().lerp(k, smoother(i, 13.6, 15.2)) : i < 18.4 ? W = k.clone().add(vec(6e-3 * Math.sin(i * 1.7), 4e-3 * Math.sin(i * 2.3), 5e-3 * Math.sin(i * 1.3))) : i < 19 ? W = k.clone().lerp(d, smoother(i, 18.4, 19)) : W = d.clone().add(vec(0, 4e-3 * smoother(i, 19, 19.3), 0)).lerp(d.clone().add(vec(0.12, -0.04, 0.04)), smoother(i, 20.4, 21.6));
          let J = i < 13.4 ? 0 : i < 18.4 ? smooth(i, 13.4, 14.2) * (1 - smooth(i, 18.1, 18.4)) : 0,
            le = i > 18.7 && i < 20.6 ? "pinch" : "relax";
          hand("R", "pinch", le, W, u, vec(0, -1, 0), smoother(i, 10.6, 11.6) * (1 - smoother(i, 20.8, 21.8)), i > 18.7 && i < 20.6 ? smooth(i, 18.7, 19) : 0.35, 0.4, J > 0.01 ? V2(i, J) : null);
        }
        n && (n.piv.rotation.y = smoother(i, 19.2, 19.5) * 0.25 + smoother(i, 19.5, 20.8) * 1.3, n.piv.updateMatrixWorld(!0));
        let f = vec(r + 0.075, a - 8e-3, t.c.z),
          p = smoother(i, 34.4, 37.6),
          b = s.clone().add(vec(-0.3, -0.075, 0)),
          g = Math.exp(-Math.max(0, i - 37.1) * 5) * (i > 37.1 ? 1 : 0),
          m = f.clone().lerp(b, p).add(vec(0, 3e-3 * Math.sin(i * 1.3) + 0.012 * g * Math.sin((i - 37.1) * 30), 8e-3 * g * Math.sin((i - 37.1) * 23)));
        i > 28.6 && hand("R", "palm", "flat", m, vec(-1, -0.12, 0.08).normalize(), vec(0.05, 1, 0.1).normalize(), smoother(i, 28.6, 30.6), 1, 0.22), pov.palm = m;
        let x = vec(t.c.x, bird.perchY + 55e-4, t.c.z),
          _ = vec(t.c.x - 0.02, bird.floorY, t.c.z + 0.03),
          v = vec(t.c.x + 0.05, bird.floorY, t.c.z - 0.01),
          M = vec(t.max.x - 0.05, bird.floorY, t.c.z),
          S = vec(t.max.x - 0.025, bird.floorY, t.c.z),
          y = F => W2(F, s),
          w,
          R = null,
          E = "Idle",
          P = -Math.PI / 2 + 0.3,
          N = null;
        i < 23.5 ? (w = x, E = i < 20.8 ? "Idle" : "Idle2", P = i < 20.8 ? -Math.PI / 2 + 0.3 : MathUtils.lerp(-Math.PI / 2 + 0.3, Math.PI / 2 - 0.2, smoother(i, 21.2, 23))) : i < 24.1 ? (w = Pf(x, _, smoother(i, 23.5, 24.1), 0.02), P = Math.PI / 2 - 0.2) : i < 25.4 ? (w = _, R = bird.floorY, P = Math.PI / 2 - 0.3 + 0.3 * smoother(i, 24.4, 25.2)) : i < 25.9 ? (w = Pf(_, v, smoother(i, 25.4, 25.9)), P = Math.PI / 2) : i < 27 ? (w = v, R = bird.floorY, P = Math.PI / 2 + 0.2 * Math.sin(i * 2)) : i < 27.5 ? (w = Pf(v, M, smoother(i, 27, 27.5)), P = Math.PI / 2) : i < 31.8 ? (w = M, R = bird.floorY, P = y(M)) : i < 32.3 ? (w = M.clone().lerp(S, smoother(i, 31.8, 32.3)), R = bird.floorY, P = y(S)) : i < 32.9 ? (w = S.clone().lerp(M, smoother(i, 32.4, 32.9)), R = bird.floorY, P = y(S)) : i < 33.4 ? (w = M, R = bird.floorY, P = y(M)) : i < 34.1 ? (w = Pf(M, m, smoother(i, 33.4, 34.1), 0.04), P = y(m)) : (w = m.clone(), R = m.y, P = y(m) + 0.15 * Math.sin(i * 0.7) - 0.5 * g, E = i < 38.6 ? "Idle" : "Idle2", i > 40 && i < 41.6 ? (E = "Eat", P = y(m) + 0.9 * smoother(i, 39.6, 40.2)) : i >= 41.6 && i < 42.6 ? (E = "Idle", P = y(m) + 0.9 * (1 - smoother(i, 41.7, 42.5))) : i >= 42.6 && i < 43.6 ? (E = "Eat", P = y(m)) : i >= 43.6 && (E = "Idle", P = y(m), w.add(vec(-0.012 * smoother(i, 43.7, 44.3), 0, 0))));
        let z = (i > 21 && i < 34 ? 0.3 * Math.sin(i * 1.9) * Math.sin(i * 0.7) : 0) + (i > 37.1 && i < 39 ? 0.45 * g : 0) + (i > 38.6 && i < 40 ? 0.3 * Math.sin(i * 3.1) : 0);
        N = F => {
          let V = F.root.getObjectByName("Head_011");
          V && z && V.rotateZ(z);
        };
        let L = E === "Eat" ? (i < 42 ? i - 40 : i - 42.6) * 1.05 : pov.T * 0.8 % 3;
        bird.ov = () => ({
          pos: w.clone(),
          y: R,
          clip: E,
          ct: L,
          look: P,
          post: N
        });
        let I = ending.palmF || (ending.feathers ? ending.palmF = makeFeather(zv, Cf) : null);
        if (I) {
          I.parent || scene.add(I), I.visible = i > 41.05;
          let F = vec(s.x - w.x, 0, s.z - w.z).normalize();
          if (i > 41.05 && i < 43.15) {
            let V = bird.root.getObjectByName("Beak_012"),
              k = bird.root.getObjectByName("Head_011"),
              W = V ? V.getWorldPosition(vec(0, 0, 0)) : w.clone().add(vec(0, 0.05, 0)),
              J = k ? k.getWorldPosition(vec(0, 0, 0)) : W.clone().add(vec(0, 0, -0.01)),
              le = bird.root.getWorldPosition(vec(0, 0, 0)),
              re = Math.max(0.012, W.clone().sub(le).setY(0).dot(F)),
              X = W.clone().sub(le).setY(0).normalize(),
              de = W.clone().addScaledVector(X, 5e-3).add(vec(0, -5e-3, 0)),
              xe = F.clone().multiplyScalar(0.35).add(vec(0, -1, 0)).normalize();
            orientFeather(I, de, xe, new Vector3().crossVectors(xe, vec(0, 1, 0)).normalize().lerp(F, 0.3).normalize());
          } else if (i >= 43.15) {
            let V = w.clone().addScaledVector(F, 0.04).add(vec(0, 0.014, 0)),
              k = s.clone().sub(V).normalize();
            V.addScaledVector(k, 0.014);
            let W = new Vector3().crossVectors(k, vec(0, 1, 0)).normalize().add(vec(0, 0.45, 0)).normalize();
            orientFeather(I, V.addScaledVector(W, -Cf * 0.5), W, k);
          }
        }
        let U = windows[0].cas;
        U && (U.piv.rotation.y = smoother(i, 37.1, 38.6) * 1.05 + 0.04 * Math.sin(i * 1.3) * smoother(i, 38.6, 40), U.gm.uniforms.uHoleOn.value = 1);
        {
          let F = outside();
          F.G.visible = i > 36.9, F.sky.material.uniforms.uT.value = pov.T;
        }
        return i > 34.4 && (h.eye = s.clone(), h.look = m.clone().add(vec(0, 0.05, 0)), h.fov = MathUtils.lerp(40, 32, p), pov.focus = [0.5, 0.56, 0.12, 0.9 * p]), g > 0.01 && h.look.add(vec(0, 0.01 * g * Math.sin((i - 37.1) * 26), 0.025 * g)), h;
      }
    }, { id: "birdpov",
      dur: 27,
      tod: "day",
      stops: [13.6, 19.6],
      run(i, e) {
        bird.gone = !0, pov.sorrow = smooth(i, 0, 0.6) * .7, pov.blur = i < 14 ? .3 - .05 * Math.sin(pov.T) : 0, pov.walking = 0, ending.sun && (ending.sun.intensity = 4.2);
        let t = vec(-3.93, 0, 0.36),
          n = -Math.PI / 2,
          s = outside();
        s.G.visible = !0, s.sky.material.uniforms.uT.value = pov.T;
        let r = windows[0].cas;
        r && (r.piv.rotation.y = 1.05 + 0.03 * Math.sin(pov.T * 0.9), r.gm.uniforms.uHoleOn.value = 1);
        let a = null;
        if (her.ready) {
          {
            poseHer("Opening", 0.15, t, n, null), a = F2();
            let M = a.hp.clone().addScaledVector(a.up, 0.085).addScaledVector(a.fw, 0.07),
              S = M.clone().addScaledVector(a.fw, 0.34).addScaledVector(a.up, -0.15).addScaledVector(a.rt, 0.05);
            b_("Right", S.clone().addScaledVector(a.fw, -0.07).addScaledVector(a.up, -0.02), vec(0, 1, 0)), pov.birdCam = {
              palm: S,
              eyeC: M,
              F: a
            }, (!ending.tear || ending.tear.for !== "her") && (buildTear(a, {
              side: -0.031,
              h: 0.082
            }), ending.tear.for = "her");
          }
          i >= 15.5 && poseHer("Opening", 0.15, vec(-4.12, 0, 0.42), n, null);
        }
        let o = smooth(i, 1.4, 3.6),
          c = i < 4 ? 0 : Math.min(1, ((i - 4) / 9.5) ** 1.15 - 0.03 * Math.sin((i - 4) * 1.7) * smooth(i, 5, 6));
        i < 15.5 ? runTear(Math.max(0, c), o) : x_();
        let l = pov.birdCam;
        if (!l) return {
          eye: vec(-4, 1.5, 0.36),
          look: vec(-3.9, 1.5, 0.36),
          fov: 40,
          raw: !0
        };
        let h = l.palm.clone().add(vec(0, 0.05, 0)),
          d = l.eyeC.clone().addScaledVector(l.F.up, -0.02),
          u = vec(winX - 0.2, (win.y0 + win.y0 + (win.y1 - win.y0) * 0.68) / 2 + 0.1, winZs[0] + win.w / 4);
        if (i < 14) return {
          eye: h.clone().add(vec(0, 2e-3 * Math.sin(pov.T * 3.1), 0)),
          look: d.clone().add(vec(0, 3e-3 * Math.sin(pov.T * 1.7), 0)),
          fov: 32,
          raw: !0
        };
        if (i < 16) {
          let M = smoother(i, 14, 16);
          return {
            eye: h,
            look: d.clone().lerp(u, M).add(vec(0, 0.1 * Math.sin(Math.PI * M), 0.15 * Math.sin(Math.PI * M))),
            fov: 38 + 12 * M,
            raw: !0
          };
        }
        let f = vec(winX - 0.25, 2.05, winZs[0] + 0.35),
          p = new CatmullRomCurve3([h, vec(-4.3, 1.62, 0.55), vec(-4.95, 1.75, 0.62), u.clone().add(vec(-0.1, 0, 0)), vec(-6.4, 2.15, 0.9), vec(-8.6, 2.9, 1.6), vec(-11.5, 3.8, 2.6), vec(-15.5, 4.8, 3.6)], !1, "centripetal"),
          b = smoother(i, 16, 26.6) ** 0.85,
          g = p.getPointAt(b),
          m = p.getPointAt(Math.min(1, b + 0.04)).add(vec(0, -0.14 * smoother(i, 17.5, 19), 0)),
          x = smoother(i, 19.2, 21.6),
          _ = m.clone().lerp(f, x),
          v = Math.sin(pov.T * 2.4) * 0.025;
        return {
          eye: g.add(vec(0, 0.012 * Math.sin(pov.T * 9) * (1 - x * 0.6), 0)),
          look: _.add(vec(0, 0, v)),
          fov: 50 - 6 * x,
          raw: !0
        };
      }
    }, { id: "write",
      dur: 44,
      tod: "day",
      warm: [-4, 1.6, 0.6],
      warmI: 0.6,
      handsShow: !0,
      stops: [12.6, 20.2, 27.4],
      run(i, e) {
        bird.gone = !0;
        let t = buildEnvelope2(),
          n = tableDrawer(),
          s = buildInk();
        ending.feathers && fillFeathers();
        let r = windows[0].cas;
        r && (r.piv.rotation.y = 1.05 + 0.03 * Math.sin(pov.T * 0.9), r.gm.uniforms.uHoleOn.value = 1);
        {
          let R = outside();
          R.G.visible = !0, R.sky.material.uniforms.uT.value = pov.T;
        }
        let a = vec(-3.76, 1.13, 0.02);
        if (!t) return {
          eye: a,
          look: vec(-4.33, 0.74, 0.02),
          fov: 44
        };
        let o = ending.topY ?? (ending.topY = Vv(-4.33, 0.02));
        t.env.visible = !0, t.env.position.set(-4.335, o + 16e-4, 0.02), t.env.rotation.set(0, Math.PI / 2, 0), t.env.updateMatrixWorld(!0), s.visible = !0, s.position.set(-4.31, Vv(-4.31, -0.29), -0.29);
        let c = s.position.clone().add(vec(0, 0.05, 0)),
          l = i < 4.2 ? 0 : i < 12.5 ? smoother(i, 4.2, 12.5) * 0.999 + 0 : i < 13.6 ? 1 : i < 18.6 ? 1 + smoother(i, 13.6, 18.6) : 2;
        t.U.uR.value = l;
        let h = l <= 1 ? t.L1 : t.L2,
          d = l <= 1 ? l : l - 1,
          u = h[2] + (h[3] - h[2]) * 0.62,
          f = i > 4.2 && i < 12.5 || i > 13.6 && i < 18.6,
          p = f ? 0.012 * Math.sin(i * 29) + 6e-3 * Math.sin(i * 47) : 0,
          b = f ? 12e-4 * Math.max(0, Math.sin(i * 7.3)) ** 6 : 0.012,
          g = kh(MathUtils.lerp(h[0], h[1], Math.min(1, d + 4e-3)), u + p, b);
        if (i < 4.2) {
          let R = kh(0.85, 0.45, 0.05),
            E = kh(t.L1[0], t.L1[2] + (t.L1[3] - t.L1[2]) * 0.62, 0.012);
          i < 2.2 ? g = R.clone().lerp(c.clone().add(vec(0, 0.05, 0)), smoother(i, 1.2, 2.2)) : i < 3.4 ? g = c.clone().add(vec(0, 0.05 - 0.055 * Math.sin(Math.PI * smoother(i, 2.3, 3.3)), 0)) : g = c.clone().add(vec(0, 0.05, 0)).lerp(E, smoother(i, 3.4, 4.2));
        } else i > 12.5 && i < 13.6 ? g = kh(t.L1[1], t.L1[2] + (t.L1[3] - t.L1[2]) * 0.62, 0.012).lerp(kh(t.L2[0], t.L2[2] + (t.L2[3] - t.L2[2]) * 0.62, 0.012), smoother(i, 12.5, 13.6)) : i >= 18.6 && (g = g.clone().add(vec(0.02, 0.03 * smoother(i, 18.6, 19.6), -0.02)));
        let m = smoother(i, 21, 22.9) * 0.33;
        n && slideTableDrawer(m), n && i > 20.2 && i < 24.4 && hand("L", "hook", "hook", n.knob.clone().add(vec(m + 0.028, -6e-3, 0)), vec(-1, -0.25, 0).normalize(), vec(0, -0.2, 1).normalize(), smoother(i, 20.2, 21) * (1 - smoother(i, 23.4, 24.4)), smoother(i, 20.6, 21) * (1 - smoother(i, 23, 23.4)), 0.5);
        let x = ending.quill || (ending.feathers ? ending.quill = makeFeather(zv, Cf) : null),
          _ = vec(0.12, 0.6, -0.79).normalize();
        if (x) {
          x.parent || scene.add(x), x.visible = !0;
          let R = g,
            E = _,
            P = 0;
          if (i > 22.9 && n) {
            let z = vec((n.b.min.x + n.b.max.x) / 2 + m - 0.02, n.floorY + 0.028, (n.b.min.z + n.b.max.z) / 2 + 0.02),
              L = vec(-0.45, 0, 0.9).normalize(),
              I = z.clone().addScaledVector(L, -Cf / 2),
              U = smoother(i, 22.9, 25.6);
            R = g.clone().lerp(I, U), E = _.clone().lerp(L, U).normalize(), P = U;
          }
          let N = new Vector3().crossVectors(E, vec(0, 1, 0));
          orientFeather(x, R, E, N.lengthSq() > 1e-4 ? N.normalize().lerp(vec(0, 1, 0), P) : vec(0, 1, 0)), i < 25.9 && hand("R", "pinch", "pinch", R.clone().addScaledVector(E, 0.017), (P > 0 ? E : vec(0.55, 0.78, -0.3).normalize()).clone().negate().add(vec(-0.25, -0.1, 0)).normalize(), vec(0.1, -0.45, 1).normalize(), smoother(i, 0.2, 1) * (1 - smoother(i, 25.6, 26.8)), 1 - smoother(i, 25.6, 25.9), 0.45, {
            index: [30, 42, 24],
            middle: [52, 70, 40],
            ring: [66, 86, 50],
            pinky: [70, 88, 52],
            thumb: [32, 18, 26]
          });
        }
        let v,
          M = t.env.position.clone(),
          S = n ? vec((n.b.min.x + n.b.max.x) / 2 + m, n.floorY, (n.b.min.z + n.b.max.z) / 2) : M,
          y = M.clone().add(vec(0.13, 0.36, 0.025)),
          w = S.clone().add(vec(0.12, 0.4, 0.03));
        if (i < 27.4) v = track([[0, a.toArray(), [M.x, M.y, M.z], 46], [1.6, a.toArray(), [M.x + 0.01, M.y, M.z - 0.05], 42], [4, y.toArray(), [M.x - 5e-3, M.y, M.z + 0.01], 40], [12.5, y.clone().add(vec(-0.01, -0.03, 0)).toArray(), [M.x - 5e-3, M.y, M.z + 0.015], 36], [18.6, y.clone().add(vec(-0.015, -0.05, 0)).toArray(), [M.x - 5e-3, M.y, M.z + 0.015], 34], [20.2, y.clone().add(vec(-0.01, -0.03, 0)).toArray(), [M.x, M.y, M.z], 36], [23, w.toArray(), [S.x, S.y, S.z], 42], [27.4, w.clone().add(vec(-0.01, -0.03, 0)).toArray(), [S.x, S.y, S.z], 40]], i), i > 3 && (pov.focus = [0.5, 0.5, 0.2, 0.45 * smooth(i, 3, 4.5)]);else {
          let R = smoother(i, 27.4, 32.5),
            E = smoother(i, 32.5, 44),
            P = 0.35 + 0.18 * E,
            N = S.clone().add(vec(0.02 + 0.05 * Math.cos(P), 0.3 - 0.08 * E, 0.05 * Math.sin(P)));
          v = {
            eye: w.clone().add(vec(-0.01, -0.03, 0)).lerp(N, R),
            look: S.clone().add(vec(-0.01, 0, 0.01)),
            fov: MathUtils.lerp(40, 30, R) - 4 * E
          }, pov.focus = [0.5, 0.5, 0.24, 0.45 + 0.1 * R], ending.dl && (ending.dl.intensity = 0.55 * R);
        }
        return ending.dl.position.copy(S).add(vec(-0.25, 0.9, 0.2)), ending.dl.target.position.copy(S), ending.dl.target.updateMatrixWorld(), i < 27.4 && (ending.dl.intensity = 0), pov.lid = i < 1.4 ? Math.max(0, 1 - smooth(i, 0.1, 1.3)) : 0, v;
      }
    }];
var RATE = { drawer: 1.1, pick: 1.25, read: 1.2, place: 1.15, burn: 1.15, cage2: 1.25, birdpov: 1.35, write: 1.3 };
var STOPS = { drawer: [8], pick: [3.6, 13.6], read: [8, 16, 24, 32.6], place: [10], burn: [10, 17.6], cage2: [10.8, 22.4, 31.6, 44.6], birdpov: [12.8, 25.4], write: [13, 20, 31] };
var NEEDS = { drawer: ["hands"], pick: ["hands"], read: ["hands"], place: ["hands"], burn: [], cage2: ["hands", "robin", "feathers", "outside"], birdpov: ["her", "robin", "outside"], write: ["hands", "feathers", "outside"] };
for (let b of beats) RATE[b.id] && (b.rate = RATE[b.id]), STOPS[b.id] && (b.stops = STOPS[b.id]), NEEDS[b.id] && (b.needs = NEEDS[b.id]);
window.__beats = beats;

/** the drawer pulled by its handle: two fingers hooked behind the brass, never through it */
function pullDrawer(t, i, s) {
  hand("R", "hook", "hook", t.knob.clone().add(vec(0, -.004, Math.min(s, .22) + .03)), vec(-.08, -.22, -1), vec(0, -1, .2), smoother(i, .1, 1.2) * (1 - smoother(i, 5.4, 6.3)), smoother(i, .8, 1.35) * (1 - smoother(i, 5.2, 5.6)), .7);
}

// ---------------------------------------------------------------- the tea
function teaScene(i, e) {
  let t = e.pot, n = e.cup, dt = Math.min(.1, Math.max(0, pov.T - (pour.lastT ?? pov.T)));
  pour.lastT = pov.T;
  if (i < 3.3) pour.fill = 0, pour.drive = 0, pour.tilt = 0, pour.done = !1, pour.head = 0, pour.tail = 0;
  pour.active = !pour.done && Math.abs(i - 3.8) < .06 && Math.abs(film.target - film.G) < .02;
  // each swipe tips the pot; it rights itself when the swiping stops
  pour.drive *= Math.exp(-dt * .95);
  let want = pour.active ? Math.min(1, pour.drive) : 0;
  pour.tilt += (want - pour.tilt) * Math.min(1, dt * 3.2);
  let flow = smooth(pour.tilt, .3, .62);
  // the tea leaves the spout, falls, and only then begins to gather in the cup
  if (flow > .02) pour.head = Math.min(1, pour.head + dt * 5), pour.tail = 0; else pour.tail = Math.min(1, pour.tail + dt * 5), pour.tail >= 1 && (pour.head = 0, pour.tail = 0);
  if (pour.active && pour.head >= 1) { pour.fill = Math.min(1, pour.fill + dt * .19 * flow); if (pour.fill >= 1) pour.done = !0, pour.active = !1, pour.drive = 0, setTimeout(() => step(1), 1100); }
  i > 4.3 && !pour.active && (pour.fill = 1, pour.done = !0);
  pour.snd = pour.head >= 1 ? flow * .5 : 0;
  let o = pour.fill, cam = track([[0, [-2.3, 1.4, -2.86], [n.c.x + .09, n.top, n.c.z], 42], [3.8, [-2.31, 1.3, -2.98], [n.c.x + .05, n.top + .03, n.c.z], 36], [5, [-2.31, 1.3, -2.98], [n.c.x + .05, n.top + .03, n.c.z], 36], [8.6, [-2.33, 1.27, -3.08], [n.c.x + .01, n.top + .015, n.c.z], 30], [13, [-2.33, 1.31, -3], [n.c.x, n.top + .02, n.c.z], 31]], i);
  // on a tall screen she stands a little further back, so the cup, the pot and her hand all fit
  if (camera.aspect < .9) { let k = 1 - smoother(i, 5, 8.6); cam.eye.add(vec(.07 * k, .05, .2 * k + .04)), cam.look.add(vec(.075 * k, 0, 0)), cam.fov += 3; }
  pov.focus = camera.aspect < .9 ? null : [.5, .52, .24, .6 * smooth(i, 2, 3.6)];
  if (!t) return cam;
  let l = smoother(i, 1, 3.5) * (1 - smoother(i, 5, 7.6)), tip = .07 * smoother(i, 2.8, 3.7) * (1 - smoother(i, 4.2, 5.2)) + pour.tilt * .66, d = vec(n.c.x - t.c.x, 0, n.c.z - t.c.z).normalize(), p = Math.atan2(-d.z, d.x) - Math.atan2(-t.ax.z, t.ax.x);
  for (; p > Math.PI;) p -= 2 * Math.PI;
  for (; p < -Math.PI;) p += 2 * Math.PI;
  let turn = new Quaternion().setFromAxisAngle(vec(0, 1, 0), MathUtils.lerp(POT_REST, p, l)), ax = t.ax.clone().applyQuaternion(turn), side = new Vector3().crossVectors(vec(0, 1, 0), ax).normalize(), q = new Quaternion().setFromAxisAngle(side, tip).multiply(turn);
  let v = vec(n.c.x, n.top + .05, n.c.z).addScaledVector(ax, -.016).sub(t.lip.clone().applyQuaternion(q)), M = t.c.clone().lerp(v, l).add(vec(0, .035 * Math.sin(Math.PI * Math.min(1, l)) + .012 * l * (1 - Math.min(1, tip / .5)), 0));
  t.piv.position.copy(M), t.piv.quaternion.copy(q), t.piv.updateMatrixWorld(!0);
  holdPot(t, q, M, i);
  let S = t.lip.clone().applyQuaternion(q).add(M), depth = n.level(o), y = depth.y;
  e.tea.visible = o > .004, e.tea.position.set(n.c.x, y, n.c.z), e.tea.scale.setScalar(depth.r / e.tea.geometry.parameters.radius);
  let on = pour.head > .02 && pour.tail < 1;
  if (e.stream.visible = on, on) {
    let R = vec(n.c.x, y, n.c.z).addScaledVector(ax, -.004), E = ax.clone().multiplyScalar(.01 + .016 * Math.max(flow, .25)), C = new CubicBezierCurve3(S, S.clone().add(E).add(vec(0, -.002, 0)), R.clone().add(vec(0, .032, 0)), R), a = pour.tail, b = pour.head * pour.head, w = [];
    for (let k = 0; k <= 14; k++) w.push(C.getPoint(a + (Math.max(b, a + .03) - a) * k / 14));
    let g = new TubeGeometry(new CatmullRomCurve3(w), 16, 1, 7), P = g.attributes.position, base = .0021 * (.45 + .55 * Math.max(flow, .3));
    for (let k = 0; k <= 16; k++) { let c = w[Math.min(14, Math.round(k * 14 / 16))], u = k / 16; for (let j = 0; j <= 7; j++) { let x = k * 8 + j, f = base * (1.25 - .55 * u) * (1 + .1 * Math.sin(pov.T * 34 + k * 1.3)); P.setXYZ(x, c.x + (P.getX(x) - g.parameters.path.getPointAt(u).x) * f, c.y + (P.getY(x) - g.parameters.path.getPointAt(u).y) * f, c.z + (P.getZ(x) - g.parameters.path.getPointAt(u).z) * f); } }
    g.computeVertexNormals(), e.stream.geometry.dispose(), e.stream.geometry = g;
  }
  pov.steamOn = Math.min(1, o * 1.6), pov.steamAt = vec(n.c.x, y, n.c.z);
  film.ui && film.ui.hint.firstChild && (film.ui.hint.firstChild.textContent = pour.active ? PHONE ? "Swipe up to pour" : "Scroll to pour" : PHONE ? "Swipe up" : "Scroll");
  return cam;
}
// the pot stands with its handle towards her right hand
var POT_REST = -2.27;
/** fingers through the handle, thumb on its top, the knuckles kept off the pot's side */
function holdPot(t, q, M, i) {
  let H = t.handle.clone().applyQuaternion(q).add(M), up = vec(0, 1, 0).applyQuaternion(q), away = H.clone().sub(M); away.addScaledVector(up, -away.dot(up)).normalize();
  let side = new Vector3().crossVectors(up, away).normalize();
  hand("R", "grip", "grip", H.clone().addScaledVector(away, HOLD.out).addScaledVector(up, HOLD.up).addScaledVector(side, HOLD.side), side.clone().multiplyScalar(HOLD.fs).addScaledVector(up, HOLD.fu).addScaledVector(away, HOLD.fa), away.clone().negate().addScaledVector(side, HOLD.ps), smoother(i, .1, 1) * (1 - smoother(i, 7.8, 9)), HOLD.close * smoother(i, .75, 1.15) * (1 - smoother(i, 7.5, 7.9)), HOLD.swing);
}
var HOLD = window.__HOLD = { out: .004, up: -.004, side: 0, fs: 1, fu: .3, fa: 0, ps: 0, close: .8, swing: .6 };

// ---------------------------------------------------------------- warming her hands
var RUB = window.__RUB = { swing: 0, lean: .16, gap: .0125, amp: .021, y: -.21, z: -1.76, tiltF: [0, .8, -.6] };
function warmScene(i, e) {
  pov.fireBoost = .5;
  let t = e.sitY + .72, l = e.env; l.visible = !0, l.position.copy(e.seat), l.quaternion.setFromEuler(new Euler(0, .35, 0)), l.updateMatrixWorld(!0);
  let cam = track([[0, [-.15, t, -1.4], [.02, .55, -3.5], 50], [1.6, [-.15, t, -1.41], [-.13, .84, -2.6], 50], [5.2, [-.15, t, -1.41], [-.13, .84, -2.6], 49], [8, [-.15, t - .01, -1.42], [-.08, .7, -3], 50], [13, [-.15, t, -1.43], [-.05, .62, -3.3], 50]], i);
  let r = smoother(i, .4, 1.5) * (1 - smoother(i, 5.6, 6.5)), a = smoother(i, 6.1, 7.4) * (1 - smoother(i, 12.2, 13)), C = vec(-.15, t + RUB.y, RUB.z), f = vec(...RUB.tiltF).normalize();
  if (r > .01 && a < .02) {
    // one palm slides up as the other slides down, pressed together, in little bursts with a rest between
    let burst = .5 + .5 * Math.sin(i * 1.25 - 1.2), w = i * 2 * Math.PI * 1.75, o = Math.sin(w) * RUB.amp * (.55 + .45 * smooth(burst, .1, .6)) * smooth(i, 1.2, 1.9), roll = .05 * Math.cos(w), press = RUB.gap;
    hand("R", "palm", "rub", C.clone().add(vec(press, 0, 0)).addScaledVector(f, o), f.clone().add(vec(-RUB.lean, 0, 0)), vec(-1, roll, roll), r, 1, RUB.swing), hand("L", "palm", "rub", C.clone().add(vec(-press, 0, 0)).addScaledVector(f, -o), f.clone().add(vec(RUB.lean, 0, 0)), vec(1, roll, roll), r, 1, RUB.swing);
  } else if (a > .01) {
    let b = Math.sin(i * 1.3) * .004, D = vec(-.15, t - .2, -1.8);
    hand("R", "palm", "open", D.clone().add(vec(.1, .05 + b, -.02)), vec(.08, 1, -.22), vec(-.05, .05, -1), a, .62 + .12 * Math.sin(i * .9), .5), hand("L", "palm", "open", D.clone().add(vec(-.1, .05 - b, -.02)), vec(-.08, 1, -.22), vec(.05, .05, -1), a, .62 + .12 * Math.sin(i * .9 + 1), .5);
  }
  return cam;
}

// ---------------------------------------------------------------- the letter given to the fire
function placeScene(i, e) {
  let t = e.sheet, cam = track([[0, [.05, 1.5, -2.12], [.04, .85, -3.3], 48], [1.6, [.05, 1.5, -2.14], [.04, .8, -3.32], 48], [5.6, [.06, .98, -2.62], [0, .2, -3.38], 46], [8.5, [.06, .96, -2.64], [0, .16, -3.38], 42], [11, [.06, .95, -2.66], [0, .16, -3.38], 38]], i);
  // she kneels with it held before her, then lets it down onto the hearth; it never leaves her sight
  let ahead = cam.look.clone().sub(cam.eye).normalize(), held = cam.eye.clone().addScaledVector(ahead, .5).add(vec(.015, -.055 + Math.sin(i * 1.1) * .003, 0)), rest = vec(0, .142, -3.36), c = smoother(i, 4.6, 7.2);
  let up = new Vector3().crossVectors(vec(1, 0, 0), ahead).normalize(), qa = lookQ(vec(0, 0, 0), ahead, vec(0, 1, 0)).multiply(new Quaternion().setFromEuler(new Euler(Math.PI / 2 - .12, 0, .05))), qb = new Quaternion().setFromEuler(new Euler(.42, .04, 0));
  t.visible = !0, e.sheetU.uTh.value = 9, t.position.copy(held).lerp(rest, c), t.position.y += Math.sin(Math.PI * c) * .05, t.quaternion.copy(qa).slerp(qb, c), t.updateMatrixWorld(!0);
  t.material.emissiveIntensity = 1 + 11 * (1 - smooth(i, 4.8, 6.6)), pov.fireBoost = .16 - .08 * smooth(i, 2, 4) + .3 * smooth(i, 7, 8.6);
  let l = t.localToWorld(vec(.05, .002, letterSheet.size[1] / 2 - .012)), f = vec(0, -.35, -1).applyQuaternion(t.quaternion).normalize();
  hand("R", "pinch", "pinch", l, f, vec(0, -1, 0).applyQuaternion(t.quaternion), smoother(i, 0, .8) * (1 - smoother(i, 7.4, 8.6)), 1 - smoother(i, 7.1, 7.5), .5);
  return cam;
}

// ---------------------------------------------------------------- what is loaded, and when
// The room itself comes first. Everything only needed later is fetched, unpacked and handed
// to the graphics chip in the quiet moments, while the picture rests and waits for a swipe.
var parts = {}, frameGap = () => new Promise(r => requestAnimationFrame(r));
var quiet = async (most = 4000) => { let t = performance.now(); while (!(film.warm && film.idle > .35) && performance.now() - t < most) await frameGap(); };
async function settle(o) {
  let tx = new Set(); o.traverse(n => { for (let m of [].concat(n.material || [])) for (let k in m) m[k] && m[k].isTexture && tx.add(m[k]); });
  for (let t of tx) { film.warm && await quiet(1500); renderer.initTexture(t), await frameGap(); }
  try { await renderer.compileAsync(o, camera, scene); } catch { }
}
var PART = {
  robin: loadRobin, hands: loadHands, feathers: async () => { await loadFeathers(); },
  outside: async () => { let o = outside(), v = o.G.visible; o.G.visible = !0; await settle(o.G); o.G.visible = v; },
  her: loadHer
};
var need = n => parts[n] || (parts[n] = PART[n]().then(o => o && o.traverse ? settle(o) : 0).catch(e => console.warn(n, e)));
async function fillIn() {
  await need("robin"), await need("hands");
  for (let n of ["outside", "feathers", "her"]) await quiet(12000), await need(n);
}
async function loadHands() {
  let i = await gltf.loadAsync(MODELS + "hands.glb"), g = new Group(); pov.hands = Nv(i.scene);
  for (let e of ["R", "L"]) { let t = pov.hands[e].anchor; t.visible = !1, scene.add(t), addSleeve(pov.hands[e]); }
  return pov.hands.R.anchor;
}
function S2() {
  let i = new HemisphereLight(14673648, 3811868, .9);
  i.userData.pov = !0;
  let e = new DirectionalLight(16769724, 2);
  e.position.set(-6, 4, 1), e.target.position.set(0, .6, 0), e.userData.pov = !0;
  let t = new PointLight(16754528, 0, 4, 1.6);
  t.userData.pov = !0, scene.add(i, e, e.target, t), pov.live = {
    hemi: i,
    key: e,
    warm: t
  };
}
async function loadPov() {
  S2(), await Promise.all([loadBaked(), letterReady]);
  buildProps(), letterWet(), G2(), pov.ready = !0;
}

// ---------------------------------------------------------------- entering a scene
async function enterBeat(i) {
  film.loading = !0, film.cur = i;
  let e = beats[i];
  await povReady, await Promise.all((e.needs || []).map(need)), pov.i = i, pov.beat = e, pov.cam = null, pov.T = pov.T || 0;
  film.ui && (film.ui.hint.firstChild.textContent = PHONE ? "Swipe up" : "Scroll"), setTime(e.tod), liveLights(e.tod, e.warm, e.warmI);
  if (pov.hands) for (let s of ["R", "L"]) pov.hands[s].anchor.traverse(r => {
    if (!r.isMesh || r.userData.sleeve) return;
    let a = r.material; !a.emissiveMap && a.map && (a.emissiveMap = a.map, a.needsUpdate = !0), a.emissive.setRGB(.5, .22, .08).multiplyScalar(e.skinWarm || 0), a.color.setScalar(e.tod === "day" ? .74 : 1);
  });
  pov.hold = [], bird.ov = null, bird.gone = !1, pour.active = !1, pov.sorrow = 0, pov.focus = null, pov.lid = 0, pov.blur = 0, pov.wet = 0, pov.walking = 0, pov.steamOn = 0, pov.fireBoost = 1, ending.out && (ending.out.G.visible = !1), ending.sun && (ending.sun.intensity = e.id === "birdpov" ? 2.4 : 0, ending.dl.intensity = 0);
  { let s = windows[0].cas; s.piv.rotation.y = 0, s.gm.uniforms.uHoleOn.value = 0; }
  her.root && (her.root.visible = !1), x_(), ending.env2 && (ending.env2.env.visible = !1), ending.ink && (ending.ink.visible = !1), ending.quill && (ending.quill.visible = !1), ending.palmF && (ending.palmF.visible = !1), ending.td && slideTableDrawer(0);
  let t = pov.p, n = beats.findIndex(s => s.letter);
  t.tea.visible = e.id === "win" ? !1 : !1, t.stream.visible = !1, t.steam.forEach(s => s.visible = !1), t.pot && (t.pot.piv.position.copy(t.pot.c), t.pot.piv.quaternion.setFromAxisAngle(vec(0, 1, 0), POT_REST)), t.drawer && (t.drawer.o.position.copy(t.drawer.home), t.drawer.o.traverse(s => { s.isMesh && (s.material = e.drawer ? s.userData.live : s.userData.baked); })), t.door && (t.door.piv.rotation.y = 0);
  letterSheet.mesh.visible = !!e.letter, t.env.visible = !1, t.envFlap.rotation.x = 0, t.flames2.forEach(s => s.visible = !1), t.embers.forEach(s => s.visible = !1), t.smoke.forEach(s => s.visible = !1), t.ash.forEach(s => s.visible = !1), t.sheet.visible = !1, t.paperLight.intensity = 0, t.drop.visible = !1;
  jf.drops.value.forEach((s, r) => s.set(wc[r][0], wc[r][1], e.letter ? wc[r][2] : i > n ? -100 : 1e9, wc[r][3]));
  // the record plays from the evening on the sofa until she has shut the drawer
  if (e.song) (!sound.songOn() || e.id === "record") && sound.startSong(); else sound.songOn() && setTimeout(() => { beats[film.cur].song || sound.stopSong(); }, 2600);
  film.loading = !1;
}
function runPov(i) {
  let e = pov.beat; if (!e || !pov.ready || film.loading) return;
  let t = pov.local, n; pov.T = i, pov.hw = {}, pov.lastDt = Math.min(.1, Math.max(0, i - (pov.lastT ?? i))), pov.lastT = i;
  if (pov.p.ballT && (pov.p.ballT.value = i), e.letter) n = readLetter(t, vec(-.15, pov.p.sitY + .72, -1.42)); else n = e.run(t, pov.p);
  e.id !== "lapse" && e.id !== "nextLapse" && windowSky((tod.night ? NIGHT : DAY).phase + t * 2e-5, (tod.night ? NIGHT : DAY).cover, i * .004);
  let s = pov.walking || 0, r = i * 3.4;
  pov.lookDir = n.look.clone().sub(n.eye).normalize(), pov.prone = !!e.letter, placeHands(n.eye);
  let a = n.eye.clone().add(vec(0, Math.sin(i * 1.55) * .004 + s * (Math.abs(Math.sin(r)) * .022 - .011), 0)), o = vec(Math.sin(i * .37) * .012 + Math.sin(i * 1.1) * .004, Math.sin(i * .53) * .008, 0).multiplyScalar(e.letter ? .2 : 1), c = n.look.clone().add(o), snap = !pov.cam || window.__still;
  if (snap) pov.cam = { e: a.clone(), l: c.clone(), q: n.quat && n.quat.clone() }; else pov.cam.e.lerp(a, 1 - Math.exp(-pov.lastDt * 7)), pov.cam.l.lerp(c, 1 - Math.exp(-pov.lastDt * 4.5)), n.quat && pov.cam.q.slerp(n.quat, 1 - Math.exp(-pov.lastDt * 6));
  camera.position.copy(pov.cam.e), n.quat ? camera.quaternion.copy(pov.cam.q) : camera.lookAt(pov.cam.l), s > 0 && camera.rotateZ(Math.sin(r * .5) * .014 * s);
  n.raw ? Math.abs(camera.fov - n.fov) > .001 && (camera.fov = n.fov, camera.updateProjectionMatrix()) : Hh(n.fov);
  let D = window.__dbg; D && (camera.position.set(...D.pos), camera.up.set(0, 1, 0), camera.lookAt(...D.tgt), camera.fov = D.fov || 40, camera.updateProjectionMatrix());
  camera.updateMatrixWorld(!0), pov.hold = [];
  let U = grade.uniforms; U.uWet.value = pov.wet, U.uSorrow.value = pov.sorrow || 0, U.uBlur.value = pov.blur || 0, U.uAsp.value = camera.aspect, pov.focus && !D ? U.uFocus.value.set(...pov.focus) : U.uFocus.value.w = 0;
  pov.p.steam.forEach((d, u) => {
    let f = pov.steamOn || 0; if (d.visible = f > .01, !d.visible) return;
    let p = pov.steamAt, L = pov.p.steam.length, b = (i * .11 + u / L) % 1, w = u * 2.4;
    d.position.set(p.x + Math.sin(w + i * .5 + b * 3) * .011 * (.4 + b * 2), p.y + .004 + b * .15, p.z + Math.cos(w * 1.3 + i * .42 + b * 2.4) * .009 * (.4 + b * 2)), d.scale.set(.03 + b * .05, .05 + b * .1, 1), d.material.rotation = Math.sin(w + i * .3) * .5, d.material.opacity = f * .1 * Math.sin(Math.PI * Math.min(1, b * 1.15)) ** 1.3;
  });
  // the record turns while the song plays
  let disc = pov.move.disc; disc && e.song && (disc.rotation.y -= pov.lastDt * 4.6);
}

// ---------------------------------------------------------------- the film: one swipe plays to the next resting place
var pour = { active: !1, drive: 0, tilt: 0, fill: 0, head: 0, tail: 0, done: !1, snd: 0, lastT: null },
  film = { on: !1, G: 0, cur: -1, loading: !1, starts: [], intro: 2.4, outro: 9, lastT: 0, ui: null, target: 0, idle: 0, stops: [0], warm: !1 };
{
  let i = film.intro; for (let e of beats) film.starts.push(i), i += e.dur;
  film.end = i, film.total = i + film.outro, beats.forEach((b, e) => { for (let n of b.stops || []) film.stops.push(film.starts[e] + n); }), film.stops.push(film.total);
}
var soundCues = [["record", 0, "", 0], ["drawerShut", 1.4, "drawer", .5], ["drawerShut", 8.3, "drawer", .36, 1.6, .92], ["wake", 1, "yawn", .5], ["win", .1, "steps", .32, 4], ["win", 5.2, "sit", .3], ...KNOCKS.map((k, n) => ["win", k, "knock" + (1 + n % 4), n < 3 ? .5 : .72]), ["drawer", 1.4, "drawer", .6], ["sofa", .4, "sit", .3], ["sofa", 4.4, "paper", .24], ["pick", .7, "paper", .28], ["read", .3, "paper", .3], ["read", 26.3, "sob", .3, 7.6], ["place", 4.8, "paper", .32], ["burn", .6, "burn", .6, 18], ["cage2", 4.4, "steps", .3, 6.2], ["cage2", 19.05, "tap", .4, 0, 1.6], ["cage2", 37, "winopen", .55], ["cage2", 37.4, "wind", .18, 9], ["birdpov", 16, "wings", .55], ["birdpov", 18.5, "wind", .32, 8.5], ["write", .4, "wind", .12, 20], ["write", 2.7, "tap", .18, 0, 2.2], ["write", 4.2, "quill", .5, 8.3], ["write", 13.6, "quill", .5, 5], ["write", 21, "drawer", .45]], cueList = null, lastCue = 0, nextChirp = 0;
function soundTick(i, e, t) {
  if (!sound.audio.ctx) return;
  cueList || (cueList = [], beats.forEach((l, h) => { for (let [d, u, f, p, b, g] of soundCues) d === l.id && f && cueList.push([film.starts[h] + u, f, p, b, g]); }));
  if (t > lastCue && t - lastCue < 1.5) for (let [l, h, d, u, f] of cueList) l > lastCue && l <= t && sound.play(h, d, u || void 0, f || 1);
  lastCue = t;
  let b = beats[i], r = b ? b.id : "", ph = r === "lapse" || r === "nextLapse" ? 1 - tod.night : 0, still = film.idle > 0;
  sound.loop("fire", { record: .34, drawerShut: .1, drawer: .12, sofa: .42, warm: .55, pick: .45, read: .4, place: .62, burn: .85 }[r] || 0);
  sound.loop("cage", r === "win" ? .34 : r === "cage2" && e < 19 ? .08 : 0, .3), sound.loop("birds", { lapse: .2 * ph, wake: .22, tea: .1, win: .05, nextLapse: .26 * ph, cage2: .2 + .15 * Math.min(1, Math.max(0, e - 37)), birdpov: e > 17 ? .32 : .18, write: .24 }[r] || 0);
  sound.loop("tea", r === "tea" ? pour.snd : 0, .1), sound.songLevel(b && b.song ? b.song * (r === "record" ? smooth(e, 0, 2.5) * .55 + .45 * smooth(e, 6, 11) : 1) : 0, r === "drawerShut" ? 2600 : 6800);
  // rubbing: a stroke of sound for each stroke of the palms
  if (r === "warm" && e > 1.3 && e < 5.4) { rubAt || (rubAt = pov.T, sound.play("rub", .3, 4.2)); } else rubAt = 0;
  if (r === "win" && pov.T > nextChirp) nextChirp = pov.T + .5 + Math.random() * 1.3, sound.chirp(Math.random() < .8 ? "tic" : "seep", .085);
}
var rubAt = 0;
function step(i) {
  if (sound.unlock(), film.lockTo && film.G < film.lockTo || pour.active && i > 0) return;
  let e = film.stops;
  if (i > 0) { if (film.target - film.G > .6) return; let n = e.find(n => n > film.target + .001); film.target = n ?? e[e.length - 1]; }
  else { let b = e.filter(n => n < film.G - .3); film.target = b.length ? b[b.length - 1] : 0; }
}
/** straight to the next scene */
function skip() {
  if (!film.warm) return; sound.unlock(); let k = film.starts.findIndex(s => s > film.G + .01), g = k < 0 ? film.end : film.starts[k]; pour.active = !1; film.G = g + .001, film.target = film.stops.find(n => n > g) ?? film.total, film.lockTo = 0;
}
var ss = (i, e, t) => { let n = Math.min(1, Math.max(0, (i - e) / (t - e))); return n * n * (3 - 2 * n); };
function filmUi() {
  if (film.ui) return film.ui;
  let el = (tag, css, txt) => { let m = document.createElement(tag); m.style.cssText = css; txt && (m.textContent = txt); return m; };
  let pad = el("div", "position:fixed;inset:0;z-index:5;touch-action:none"), layer = el("div", 'position:fixed;inset:0;z-index:6;pointer-events:none;font-family:Georgia,"Times New Roman",serif;color:#e6d6b0'), lid = up => el("div", `position:absolute;left:-15%;right:-15%;height:58%;${up ? "top:-4%" : "bottom:-4%"};background:#020101;transform:translateY(${up ? -112 : 112}%);border-radius:${up ? "0 0 50% 50% / 0 0 42% 42%" : "50% 50% 0 0 / 42% 42% 0 0"};box-shadow:0 0 60px 40px #020101;will-change:transform`);
  let lidT = lid(!0), lidB = lid(!1), veil = el("div", "position:absolute;inset:0;background:#000"), title = el("div", "position:absolute;left:7%;right:7%;top:38%;text-align:center;font-size:clamp(24px,6.6vw,44px);letter-spacing:.06em;line-height:1.25;text-shadow:0 2px 20px #000", "The Hardest Gift I Gave"), sub = el("div", "position:absolute;left:8%;right:8%;top:calc(38% + clamp(48px,11vw,80px));text-align:center;font-style:italic;font-size:clamp(14px,3.6vw,18px);letter-spacing:.16em"), hint = el("div", "position:absolute;left:0;right:0;bottom:calc(7% + env(safe-area-inset-bottom));text-align:center;font-size:12px;letter-spacing:.24em;text-transform:uppercase;opacity:0;text-shadow:0 1px 10px #000"), bar = el("div", "position:absolute;left:0;top:0;height:2px;width:100%;transform-origin:0 0;transform:scaleX(0);background:rgba(230,214,176,.5)");
  hint.innerHTML = `<span>${PHONE ? "Swipe up" : "Scroll"}</span><div style="margin:10px auto 0;width:1px;height:28px;background:linear-gradient(#e6d6b0,transparent)"></div>`;
  // the ending: the painting itself
  let end = el("div", "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6vh;opacity:0;visibility:hidden"), img = el("img", "max-height:66vh;max-width:76vw;filter:brightness(1.3);box-shadow:0 0 0 1px rgba(230,214,176,.14),0 24px 90px #000"), cap = el("div", "text-align:center;font-size:clamp(18px,4.6vw,27px);letter-spacing:.06em", "The Hardest Gift I Gave"), by = el("div", "font-style:italic;font-size:14px;letter-spacing:.08em;opacity:.75;margin-top:6px", "Muzammil Qureshi, oil on canvas"), go = el("a", "pointer-events:auto;color:#e6d6b0;font-size:14px;letter-spacing:.1em;text-decoration:none;border-bottom:1px solid rgba(230,214,176,.4);padding:10px 2px 6px", "Return to the gallery"), again = el("button", "pointer-events:auto;background:none;border:0;color:#e6d6b0;opacity:.7;font:14px Georgia,serif;letter-spacing:.1em;cursor:pointer;padding:10px", "Watch again");
  img.alt = "The painting: a woman in a saffron dress, eyes closed, holding a black feather beside an open cage"; go.href = "../../"; cap.appendChild(by); let row = el("div", "display:flex;gap:26px;align-items:center"); row.append(go, again); end.append(img, cap, row); again.onclick = e => { e.stopPropagation(), film.G = film.target = 0, film.lockTo = 0; };
  layer.append(lidT, lidB, veil, end, title, sub, hint, bar);
  let link = el("a", "position:fixed;z-index:7;top:calc(8px + env(safe-area-inset-top));left:8px;color:#e6d6b0;font:14px Georgia,serif;letter-spacing:.08em;text-decoration:none;padding:12px 12px;opacity:.7;text-shadow:0 1px 8px #000", "\u2190 Gallery"); link.href = "../../";
  let tools = el("div", "position:fixed;z-index:7;top:calc(8px + env(safe-area-inset-top));right:8px;display:flex;align-items:center;color:#e6d6b0;opacity:.75"), tool = (t, label, f) => { let b = el("button", "background:none;border:0;color:inherit;font:14px Georgia,serif;letter-spacing:.06em;min-width:44px;height:44px;cursor:pointer;text-shadow:0 1px 8px #000", t); b.setAttribute("aria-label", label), b.title = label, b.onclick = e => { e.stopPropagation(), f(b); }, tools.appendChild(b); return b; };
  // the letter in plain type, for whoever finds handwriting hard to read
  let text = el("div", "position:fixed;inset:0;z-index:8;display:none;overflow:auto;background:rgba(10,8,6,.94);color:#e9dcc0;font:18px/1.65 Georgia,serif;padding:76px 8% 60px"), inner = el("div", "max-width:34em;margin:0 auto;white-space:pre-line", LETTER), close = el("button", "position:fixed;top:14px;right:14px;height:44px;padding:0 14px;background:none;border:0;color:#e6d6b0;font:15px Georgia,serif;cursor:pointer", "Close"); text.append(inner, close), close.onclick = () => text.style.display = "none", film.text = text;
  let read = tool("Aa", "Read the letter as plain text", () => text.style.display = "block"); read.style.display = "none";
  tool("Skip", "Skip to the next scene", skip), tool("\u266A", "Sound on or off", b => { sound.unlock(), sound.mute(!sound.audio.muted), b.style.opacity = sound.audio.muted ? .4 : 1, b.style.textDecoration = sound.audio.muted ? "line-through" : ""; });
  document.body.append(pad, layer, link, tools, text);
  let wheel = 0, last = 0, y0 = null, y1 = null, reading = () => text.style.display === "block";
  let go1 = d => { if (!film.warm && !window.__still) return; let t = performance.now(); t - last < 420 || (last = t, step(d)); }, tip = a => (sound.unlock(), film.idle = 0, pour.drive = Math.min(1.15, pour.drive + a));
  addEventListener("wheel", m => { if (reading()) return; m.preventDefault(); if (pour.active && m.deltaY > 0) return tip(Math.min(.3, m.deltaY / 420)); wheel += m.deltaY, Math.abs(wheel) > 40 && (go1(Math.sign(wheel)), wheel = 0); }, { passive: !1 });
  pad.addEventListener("touchstart", m => { y0 = y1 = m.touches[0].clientY; }, { passive: !0 });
  pad.addEventListener("touchmove", m => { if (m.preventDefault(), pour.active && y1 !== null) { let y = m.touches[0].clientY; y1 - y > 0 && tip((y1 - y) / 210), y1 = y; } }, { passive: !1 });
  pad.addEventListener("touchend", m => { if (y0 === null) return; let d = y0 - m.changedTouches[0].clientY; if (y0 = y1 = null, pour.active && d > -30) return sound.unlock(); m.preventDefault(), go1(Math.abs(d) > 30 ? Math.sign(d) : 1); });
  pad.addEventListener("click", () => pour.active ? tip(.3) : go1(1));
  addEventListener("keydown", m => { if (reading()) return m.key === "Escape" && close.onclick(); let f = ["ArrowDown", "PageDown", " ", "ArrowRight"].includes(m.key), b = ["ArrowUp", "PageUp", "ArrowLeft"].includes(m.key); if (!f && !b || m.target.tagName === "BUTTON" && m.key === " ") return; m.preventDefault(), pour.active && f ? tip(.28) : go1(f ? 1 : -1); });
  for (let t of ["pointerdown", "keydown", "touchend"]) addEventListener(t, sound.unlock, { passive: !0 });
  return film.ui = { layer, veil, title, sub, hint, bar, lidT, lidB, end, img, read };
}
function filmTick(i) {
  if (!film.on) return;
  let e = film.ui, s = Math.min(.1, Math.max(0, i - film.lastT)); film.lastT = i;
  if (window.__still) film.G = film.target; else if (!film.loading) {
    let m = beats.findIndex((M, S) => M.through && film.G >= film.starts[S] - .001 && film.G < film.starts[S] + M.dur), at = film.G;
    if (m >= 0) { let M = film.starts[m] + beats[m].dur; film.lockTo = M; let S = film.stops.find(y => y > M + .001); S !== void 0 && film.target < S && film.target > at && (film.target = S); } else film.lockTo = 0;
    let k = Math.max(0, film.starts.findLastIndex(x => at >= x)), rate = beats[k].rate || 1, x = film.target - film.G;
    film.G = x >= 0 ? Math.min(film.target, film.G + s * rate) : Math.max(film.target, film.G - s * Math.max(5, -x * 1.5)), film.idle = Math.abs(film.target - film.G) < .001 ? film.idle + s : 0;
  }
  let r = film.G, a = Math.max(0, film.starts.findLastIndex(x => r >= x)), o = beats[a], c = Math.min(o.dur, Math.max(0, r - film.starts[a]));
  soundTick(a, c, r), a !== film.cur && !film.loading && enterBeat(a);
  let l = !film.loading && film.cur === a; l && (pov.local = c);
  let h = Math.min(a === 0 || o.join ? 9 : c, a === beats.length - 1 || beats[a + 1].join ? 9 : o.dur - c), d = ss(r, film.end - 1.6, film.end + .6), u = 1 - ss(r, .3, film.intro + 2.2), b = 1 - ss(h, .05, .5), g = Math.min(1, Math.max(pov.lid, b));
  e.lidT.style.transform = `translateY(${(-112 + g * 112).toFixed(2)}%)`, e.lidB.style.transform = `translateY(${(112 - g * 112).toFixed(2)}%)`, e.veil.style.opacity = !film.warm && !window.__still ? .55 + .45 * (pov.ready ? 0 : 1) : l ? Math.max(u * .38, d).toFixed(3) : 1;
  let p = ss(r, film.end + .8, film.end + 3.6); e.end.style.opacity = p.toFixed(3), e.end.style.visibility = p > .01 ? "visible" : "hidden", r > film.starts[beats.length - 2] && !e.img.src && (e.img.src = "./painting.webp");
  e.title.style.opacity = u.toFixed(3), e.sub.textContent = film.warm ? "" : "Loading the room\u2026 " + Math.round(film.pct || 0) + "%", e.sub.style.opacity = film.warm ? 0 : .8;
  let last = r > film.end - .5; e.hint.style.opacity = film.warm && !last ? (Math.max(u > .97 ? 1 : 0, pour.active ? .95 : 0, smooth(film.idle, 3.2, 5) * .6) * (.62 + .25 * Math.sin(i * 2.2))).toFixed(3) : 0, e.bar.style.transform = `scaleX(${(r / film.total).toFixed(4)})`, e.read.style.display = o.letter ? "" : "none", o.letter || film.text.style.display === "none" || (film.text.style.display = "none");
}
window.__film = { ui: () => film.ui, state: film, step, skip, seek: i => { film.target = i, film.G = i; } };

// ---------------------------------------------------------------- every frame
var clock = new Timer(), pace = { n: 0, acc: 0, last: 0, good: 0 };
/** keeps the picture as sharp as the machine can carry; it only sharpens again while the picture rests */
function adaptQuality() {
  let t = performance.now(), d = t - pace.last; if (pace.last = t, d > 200) return;
  if (pace.acc += d, ++pace.n < 45) return;
  let e = pace.acc / pace.n, to = PR.now; pace.n = pace.acc = 0;
  if (e > 25) to = Math.max(PR.min, PR.now * (e > 40 ? .8 : .9)), pace.good = 0; else if (e < 18.2 && ++pace.good > 5 && film.idle > .5) to = Math.min(PR.max, PR.now + .12), pace.good = 0;
  Math.abs(to - PR.now) > .02 && (PR.now = to, renderer.setPixelRatio(to), composer.setPixelRatio(to), window.__pr = to);
}
function frame(i) {
  film.warm && !window.__still && adaptQuality(), filmTick(i), moveBird(i), fireU.uTime.value = i, shaftMat.uniforms.uTime.value = i, grade.uniforms.uTime.value = i;
  let f = .82 + .1 * Math.sin(i * 7.3) + .06 * Math.sin(i * 13.1 + 1.3) + .05 * Math.sin(i * 3.1); cr.intensity = 18 * (pov.fireBoost || 1) * f, bakeU.flick.value = (f - .82) * .75;
  runPov(i), shaftMat.uniforms.uFade.value = MathUtils.smoothstep(camera.position.x, -2.2, .4) * (pov.shaft ?? 1);
  for (let e of billboards) { let t = e.getWorldPosition(new Vector3()); e.rotation.y = Math.atan2(camera.position.x - t.x, camera.position.z - t.z) - firePlace.rotation.y; }
  composer.render();
}
window.__pour = pour, window.renderAt = frame, window.__scene = scene, window.__camera = camera, window.__renderer = renderer, window.__pov = pov, window.__bird = bird, window.__let = letterSheet, window.__ending = ending;
firstLoad.onProgress = (i, e, t) => { film.pct = Math.max(film.pct || 0, Math.min(99, e / Math.max(14, t) * 100)); };
addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight, camera.updateProjectionMatrix(), renderer.setSize(innerWidth, innerHeight), composer.setSize(innerWidth, innerHeight); });
document.addEventListener("visibilitychange", () => { let c = sound.audio.ctx; c && (document.hidden ? c.suspend() : c.resume()); });
var povReady = loadPov();
filmUi(), film.on = window.__furn = !0, renderer.setAnimationLoop(() => (clock.update(), frame(clock.getElapsed())));
(async () => {
  await povReady, await enterBeat(0), pov.local = 0, await settle(scene), film.warm = !0, fillIn();
})();
