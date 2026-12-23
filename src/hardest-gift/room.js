import { LinearFilter, Float32BufferAttribute, HemisphereLight, Frustum, Sphere, MathUtils, Group, Vector3, Quaternion, Euler, Matrix4, WebGLRenderer, PCFShadowMap, ACESFilmicToneMapping, Scene, Color, FogExp2, PerspectiveCamera, TextureLoader, Texture, RepeatWrapping, SRGBColorSpace, MeshStandardMaterial, Mesh, PlaneGeometry, CatmullRomCurve3, TubeGeometry, SphereGeometry, TorusGeometry, CylinderGeometry, Shape, Path, BoxGeometry, ShaderMaterial, Vector4, DoubleSide, SpotLight, CircleGeometry, AdditiveBlending, BufferGeometry, BufferAttribute, Points, PointLight, CanvasTexture, SpriteMaterial, Sprite, MeshBasicMaterial, Box3, AnimationMixer, Vector2, FrontSide, NoColorSpace, Raycaster, DirectionalLight, Matrix3, ShapeGeometry, BackSide, IcosahedronGeometry, CubicBezierCurve3, MeshPhysicalMaterial, Timer, Camera, MeshLambertMaterial, DefaultLoadingManager } from "three";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import { handwrite } from "./handwriting.js";
import { LETTER } from "./letter.js";
import { WebGLRenderTarget, HalfFloatType, LoadingManager } from "three";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { windowMaterial, SKY } from "./sky.js";
import * as sound from "./sound.js";
import { growVines } from "./vines.js";
import blink from "../blink.js";
import giftask from "../giftask.js";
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
    },
    uEase: {
      value: 0
    }
  },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uWet, uSorrow, uAsp, uBlur, uEase; uniform vec4 uFocus; varying vec2 vUv;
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
      float l = dot(c, vec3(0.299,0.587,0.114)); vec3 plain = c;
      c = mix(vec3(l), c, 0.92);                                   // rich but not loud
      c = pow(max(c, 0.0), vec3(1.14));                             // deeper shadows, more contrast
      c += vec3(-0.010, 0.006, 0.016) * (1.0 - smoothstep(0.0, 0.25, l));  // teal in the shadows
      c *= mix(vec3(1.0), vec3(1.10, 1.0, 0.84), smoothstep(0.25, 0.9, l));  // amber in the light
      if (uSorrow > 0.002) {          // sorrow: most of the colour drained to a cool grey, the blacks lifted a little; still in colour
        float ls = dot(c, vec3(0.299,0.587,0.114)); vec3 g = mix(vec3(ls), c, 0.6) * vec3(0.95, 0.98, 1.03);
        g = g * 0.82 + vec3(0.012, 0.014, 0.018); c = mix(c, g, uSorrow); }
      vec2 d = vUv - 0.5; c *= 1.0 - uVig * dot(d*vec2(0.9,1.1), d*vec2(0.9,1.1)); c = mix(c, plain * (1.0 - 0.6 * dot(d, d)), uEase);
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
    let i = await gltf.loadAsync("./models_l/her.glb"),   // seen only from outside, through the window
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
// joints moved by hand are put back before the recorded movement is laid on again
var HANDMADE = ["Head_011", "Neck_2_010", "Neck_1_01", "Spine_2_00", "Spine_1_09", "R_Humerus_0111"];
function birdRest() { bird.kept && bird.kept.forEach(([b, q]) => b.quaternion.copy(q)); }
function birdKeep() { bird.kept || (bird.kept = HANDMADE.map(n => [bird.root.getObjectByName(n), new Quaternion()])); bird.kept.forEach(([b, q]) => q.copy(b.quaternion)); }
function moveBird(i) {
  // nothing of the robin is drawn, or even moved, while he is out of the picture
  if (!bird.ready) return;
  let near = pov.beat && /^(win|cage2|birdpov|write)$/.test(pov.beat.id) || camera.position.x < -1.5;
  if (bird.root.visible = !bird.gone && near && birdSeen(), !bird.root.visible) return;
  if (bird.ov) {
    let m = bird.ov(i);
    for (let [_, v] of Object.entries(bird.acts)) v.setEffectiveWeight(_ === m.clip ? 1 : 0);
    let x = bird.acts[m.clip];
    if (x && (x.time = m.ct % x.getClip().duration), birdRest(), bird.mixer.update(0), birdKeep(), bird.root.position.copy(m.pos), bird.root.rotation.y = m.look, bird.root.scale.setScalar(1), bird.root.updateMatrixWorld(!0), m.y !== null && bird.feet && bird.feet.length) {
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
  l && a[1] !== r[1] && (l.time = Math.min(l.time, l.getClip().duration - 0.01)), birdRest(), bird.mixer.update(0), birdKeep();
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
function hand(i, e, t, n, s, r, a = 1, o = 1, c, l, more) {
  pov.hw[i] = {
    kind: e,
    pose: t,
    at: n.clone(),
    f: s.clone(),
    pl: r.clone(),
    reach: a,
    close: o,
    swing: c,
    extra: l,
    ...more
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
    e.place(t, n.at.clone().add(r), n.f, n.pl, n.kind, n.elbow || l, n.swing ?? 0.85), s.anchor.visible = !0;
    // forearm, elbow, and a shoulder just behind the picture
    let q = s.anchor.quaternion, w = s.wristL.clone().applyQuaternion(q).add(s.anchor.position), d = s.armDir.clone().applyQuaternion(q), look = pov.lookDir || a, S = i.clone().addScaledVector(o, t === "R" ? .2 : -.2).add(vec(0, -.24, 0)).addScaledVector(look, -.12), E, A = w.clone().addScaledVector(d, .055);
    // the wrist bends: the forearm leans from the line of the hand towards her own shoulder
    if (n.bend) d = d.lerp(S.clone().sub(w).normalize(), n.bend * .6).normalize();
    E = w.clone().addScaledVector(d, n.fore || .25), s.anchor.worldToLocal(s.arm.uA0.value.copy(A)), s.arm.uDir.value.copy(s.arm.uA0.value).negate().add(s.anchor.worldToLocal(E.clone())).normalize();
    s.anchor.worldToLocal(s.arm.uElbow.value.copy(E)), s.anchor.worldToLocal(s.arm.uEnd.value.copy(S));
  }
}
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
/** the saffron sleeve of her dress. It follows her forearm, bends at the elbow and runs on to a shoulder
    beside and below her own eyes, so its far end is always behind the picture, however far she reaches. */
function addSleeve(h) {
  let N = PHONE ? 52 : 72, R = PHONE ? 36 : 48, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= R; j++) {
    // position.x: along the sleeve (closer together at the cuff); position.y: round it
    pos.push(Math.pow(i / N, 1.35), j / R * Math.PI * 2, 0), uv.push(j / R, i / N);
    i < N && j < R && idx.push(i * (R + 1) + j, i * (R + 1) + j + 1, (i + 1) * (R + 1) + j, i * (R + 1) + j + 1, (i + 1) * (R + 1) + j + 1, (i + 1) * (R + 1) + j);
  }
  let g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)), g.setAttribute("normal", new Float32BufferAttribute(new Float32Array(pos.length), 3)), g.setAttribute("uv", new Float32BufferAttribute(uv, 2)), g.setIndex(idx);
  let U = h.arm = { uA0: { value: h.wristL.clone().addScaledVector(h.armDir, .06) }, uDir: { value: h.armDir.clone() }, uElbow: { value: h.wristL.clone().addScaledVector(h.armDir, .25) }, uEnd: { value: h.wristL.clone().addScaledVector(h.armDir, .8) }, uSeed: { value: h.side === "R" ? 0 : 2.1 } };
  let m = new Mesh(g, new MeshStandardMaterial({ color: 14258218, roughness: .86, side: DoubleSide }));
  m.material.onBeforeCompile = c => {
    Object.assign(c.uniforms, U);
    c.vertexShader = c.vertexShader.replace("#include <common>", `#include <common>
      uniform vec3 uA0, uDir, uElbow, uEnd; uniform float uSeed; varying vec2 vCl;
      vec3 along(float s) {                       // cuff to elbow, a soft bend, elbow to shoulder
        float e = .4, w = .13; vec3 a = mix(uA0, uElbow, min(s, e) / e), b = mix(uElbow, uEnd, (max(s, e) - e) / (1. - e));
        if (s < e - w) return a; if (s > e + w) return b;
        float t = (s - e + w) / (2. * w); vec3 p = mix(uA0, uElbow, (e - w) / e), q = mix(uElbow, uEnd, w / (1. - e)); return mix(mix(p, uElbow, t), mix(uElbow, q, t), t); }
      float girth(float s, float a, float len) {
        float d = s * len, cuff = exp(-pow((d - .012) / .009, 2.)), r = .0365 + .030 * smoothstep(.012, .2, d) + .012 * smoothstep(.2, .5, d);
        float on = smoothstep(.014, .07, d);
        // gathers at the cuff, long soft folds along the arm, and the cloth bunched where the elbow bends
        r *= 1. + .055 * sin(a * 15. + uSeed + 2. * sin(d * 21.)) * exp(-d * 24.) * smoothstep(.008, .03, d) + on * (.050 * sin(a * 3. + d * 17. + uSeed) + .032 * sin(a * 5. - d * 26. + uSeed * 2.) + .020 * sin(a * 2. + d * 58. + 3. * sin(a + uSeed)));
        return r - .0022 * cuff - .004 * (1. - smoothstep(0., .004, d)); }
      vec3 onSleeve(float s, float a, float len) {
        vec3 c = along(s), T = normalize(along(min(1., s + .012)) - along(max(0., s - .012))), v = cross(uDir, T); float k = 1. + dot(uDir, T);
        vec3 n0 = normalize(abs(uDir.y) < .9 ? cross(uDir, vec3(0., 1., 0.)) : cross(uDir, vec3(1., 0., 0.))), b0 = cross(uDir, n0), n = n0 + cross(v, n0) + cross(v, cross(v, n0)) / max(k, .05), b = b0 + cross(v, b0) + cross(v, cross(v, b0)) / max(k, .05);
        return c + (normalize(n) * cos(a) + normalize(b) * sin(a) * .92) * girth(s, a, len); }`)
      .replace("#include <beginnormal_vertex>", `float sLen = distance(uA0, uElbow) + distance(uElbow, uEnd); vec3 sP = onSleeve(position.x, position.y, sLen), sX = onSleeve(position.x + .006, position.y, sLen) - sP, sY = onSleeve(position.x, position.y + .05, sLen) - sP;
        vec3 objectNormal = normalize(cross(sY, sX)); vCl = vec2(position.y * .06, position.x * sLen);`)
      .replace("#include <begin_vertex>", "vec3 transformed = sP;");
    c.fragmentShader = c.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vCl;").replace("#include <color_fragment>", `#include <color_fragment>
      { vec2 q = vCl * 1150.; float near = clamp(1.6 - fwidth(q.y), 0., 1.);                 // the weave, only where it is close enough to be seen
        diffuseColor.rgb *= 1. + near * (.10 * sin(q.x) * sin(q.y) + .05 * sin(q.y * .5 + sin(q.x * .13) * 2.));
        diffuseColor.rgb *= gl_FrontFacing ? 1. : .28; diffuseColor.rgb *= .8 + .2 * smoothstep(.0, .02, vCl.y); }`);
  };
  m.material.customProgramCacheKey = () => "sleeve", m.userData.sleeve = !0, m.frustumCulled = !1, h.anchor.add(m);
  // the bare arm goes only a little way into the sleeve
  h.root.traverse(o => { if (!o.isMesh || !o.geometry.index) return; let G = o.geometry = o.geometry.clone(), P = G.attributes.position, I = G.index.array, keep = [], far = new Uint8Array(P.count), v = new Vector3();
    for (let i = 0; i < P.count; i++) o.getVertexPosition(i, v), h.anchor.worldToLocal(o.localToWorld(v)), far[i] = v.sub(h.wristL).dot(h.armDir) > .1 ? 1 : 0;
    for (let i = 0; i < I.length; i += 3) far[I[i]] && far[I[i + 1]] && far[I[i + 2]] || keep.push(I[i], I[i + 1], I[i + 2]); G.setIndex(keep); });
}
/** her own lap as she looks down from the sofa: the saffron dress over her knees, falling to the floor in folds.
    It takes the place of the old throw, whose cloth was too coarse to be seen from so near. */
function buildLap(i) {
  let NX = PHONE ? 72 : 110, NS = PHONE ? 70 : 110, sofa = i.sitY - .03, L1 = .54, R = .07, La = L1 + R * Math.PI / 2, L = La + .36, z0 = -1.27, yT = sofa + .158, pos = [], col = [], uv = [], idx = [], S = MathUtils.smoothstep;
  // two lines of cloth, from hip to hem: over a leg, and lying flat on the seat beside it; the dress goes from one to the other
  let path = (s, y0, l, r) => { let a0 = r * Math.PI / 2; if (s < l) return [z0 - s, y0, 0]; if (s < l + a0) { let a = (s - l) / r; return [z0 - l - r * Math.sin(a), y0 - r * (1 - Math.cos(a)), a]; } let d = s - l - a0; return [z0 - l - r - .22 * d * d, y0 - r - d, Math.PI / 2]; };
  let crease = v => { v = .5 + .5 * Math.sin(v); return v * v * (3 - 2 * v) - .5 + .35 * v ** 6; };
  let at = (q, s) => {
    let fall = S(s, L1 - .02, L), x = q * (.33 + .12 * fall), u = Math.abs(x + .008 * Math.sin(s * 9)), w = .098 + .014 * S(s, .1, L1), W = S(u, w + .01, w + .16) * (1 - .45 * S(s, La, L)), A = path(s, yT, L1, R), B = path(s, yT - .148, L1 - .045, .055), z = A[0] + (B[0] - A[0]) * W, y = A[1] + (B[1] - A[1]) * W, a = A[2] + (B[2] - A[2]) * W, lap = 1 - S(s, L1 - .08, L1 + .06);
    // between the knees it sags; over them it is drawn into long soft creases; below them it falls in deep folds
    let h = -(.050 - .024 * S(s, .1, L1)) * (u < w ? .5 + .5 * Math.cos(Math.PI * u / w) : 0) * (1 - .55 * fall);
    h += .017 * crease(x * 46 + 1.7 * Math.sin(x * 11 + 1.3) + 1.2 * Math.sin(s * 3 + x * 5)) * S(s, L1 - .02, La + .16) * (1 - .5 * W);
    h += lap * (.0062 * crease(s * 44 + u * 52 + 2.2 * Math.sin(x * 13 + 2) + 1.4 * Math.sin(s * 9)) * S(u, w * .2, w * .9) + .0042 * crease(s * 70 - x * 66 + 2.6 * Math.sin(s * 13 + x * 6)) + .0052 * crease(x * 78 + 2.4 * Math.sin(s * 8 + x * 9)) * (.35 + .65 * S(s, .1, .5)));
    return [-.15 + x, y + h * Math.cos(a), z - h * Math.sin(a), h - .012 * W, fall];
  };
  for (let n = 0; n <= NS; n++) for (let j = 0; j <= NX; j++) { let s = L * n / NS, q = j / NX * 2 - 1, p = at(q, s), g = .74 * MathUtils.clamp(1.03 + p[3] * (8 + 4 * p[4]), .56, 1.1); pos.push(p[0], p[1], p[2]), col.push(g, g * (.86 + .14 * g), g * (.7 + .3 * g)), uv.push(p[0], s);
    n < NS && j < NX && idx.push(n * (NX + 1) + j, n * (NX + 1) + j + 1, (n + 1) * (NX + 1) + j, n * (NX + 1) + j + 1, (n + 1) * (NX + 1) + j + 1, (n + 1) * (NX + 1) + j); }
  let g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)), g.setAttribute("color", new Float32BufferAttribute(col, 3)), g.setAttribute("uv", new Float32BufferAttribute(uv, 2)), g.setIndex(idx), g.computeVertexNormals();
  let m = i.lap = new Mesh(g, new MeshStandardMaterial({ color: 14258218, roughness: .86, side: DoubleSide, vertexColors: !0 }));
  m.material.onBeforeCompile = c => { c.vertexShader = c.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vCl;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCl = uv;"), c.fragmentShader = c.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vCl;").replace("#include <color_fragment>", `#include <color_fragment>
      { vec2 q = vCl * 1150.; float near = clamp(1.6 - fwidth(q.y), 0., 1.); diffuseColor.rgb *= 1. + near * (.10 * sin(q.x) * sin(q.y) + .05 * sin(q.y * .5 + sin(q.x * .13) * 2.)); }`); };
  m.material.customProgramCacheKey = () => "lap", m.visible = !1, scene.add(m), i.throw = [], pov.room.traverse(n => { n.isMesh && /^plain_V40_8/.test(n.name) && i.throw.push(n); });
}
/** the cage's doorway. The bars inside it are cut away (between two uprights and two rails of the cage
    itself, so its edge is made of whole bars) and hang on the door instead, which is one piece on a hinge. */
var DOORWAY = { x: -4.474, z0: -.0685, z1: .0825, y0: .7695, y1: .9915 };
function buildCageDoor(i) {
  let D = DOORWAY, w = D.z1 - D.z0 - .0044, h = D.y1 - D.y0 - .0052;
  bakeU.cut0.value.set(D.x - .008, D.y0 + .0017, D.z0 + .0017), bakeU.cut1.value.set(D.x + .008, D.y1 - .0017, D.z1 - .0017);
  let src = null; pov.room.traverse(n => { n.isMesh && /^plain_V40_0/.test(n.name) && (src = n); });
  let pos = [], idx = [], bar = (a, b, r = .0015) => {
    let A = vec(...a), T = vec(...b).sub(A), q = new Quaternion().setFromUnitVectors(vec(0, 1, 0), T.clone().normalize()), k = pos.length / 3;
    for (let e = 0; e < 2; e++) for (let j = 0; j < 8; j++) { let v = vec(Math.cos(j * Math.PI / 4) * r, 0, Math.sin(j * Math.PI / 4) * r).applyQuaternion(q).add(A).addScaledVector(T, e); pos.push(v.x, v.y, v.z); }
    for (let j = 0; j < 8; j++) { let n = (j + 1) % 8; idx.push(k + j, k + 8 + j, k + n, k + n, k + 8 + j, k + 8 + n); }
  };
  bar([0, 0, 0], [0, h, 0], .0021), bar([0, 0, w], [0, h, w], .0021), bar([0, 0, 0], [0, 0, w], .0019), bar([0, h, 0], [0, h, w], .0019), bar([.002, .086, 0], [.002, .086, w]), bar([.002, .159, 0], [.002, .159, w]);
  for (let k = 1; k < 13; k++) bar([0, 0, w * k / 13], [0, h, w * k / 13], .0013);
  for (let k = 0; k < 14; k++) { let a = k / 14 * Math.PI * 2, b = (k + 1) / 14 * Math.PI * 2; bar([.0055, .086 + .0085 * Math.sin(a), w + .0075 * Math.cos(a) - .004], [.0055, .086 + .0085 * Math.sin(b), w + .0075 * Math.cos(b) - .004], .0013); }
  for (let y of [.03, h - .03]) bar([0, y - .006, 0], [0, y + .006, 0], .0034);
  let g = new BufferGeometry(), n = pos.length / 3; g.setAttribute("position", new Float32BufferAttribute(pos, 3)), g.setIndex(idx), g.computeVertexNormals();
  // the same metal in the same light as the cage: its baked light is taken from the bars that were cut away
  for (let k in src.geometry.attributes) { if (k === "position" || k === "normal") continue; let A = src.geometry.attributes[k], P = src.geometry.attributes.position, m = [0, 0, 0, 0], c = 0, v = new Vector3(), G = ["getX", "getY", "getZ", "getW"], out = new Float32Array(n * A.itemSize);
    for (let q = 0; q < P.count; q++) { v.fromBufferAttribute(P, q).applyMatrix4(src.matrixWorld); if (v.x > -4.482 && v.x < -4.466) { c++; for (let z = 0; z < A.itemSize; z++) m[z] += A[G[z]](q); } }
    for (let q = 0; q < n; q++) for (let z = 0; z < A.itemSize; z++) out[q * A.itemSize + z] = m[z] / Math.max(1, c) * (/^_(day|night)/.test(k) && z < 3 ? .86 + .22 * Math.sin(q * 1.7) ** 2 : 1);
    g.setAttribute(k, new Float32BufferAttribute(out, A.itemSize)); }
  let M = new Group(), d = new Mesh(g, src.material.clone()); d.material.onBeforeCompile = (r, x) => { src.material.onBeforeCompile(r, x), r.uniforms.uCut0 = r.uniforms.uCut1 = { value: new Vector3(9, 9, 9) }; }, d.material.customProgramCacheKey = src.material.customProgramCacheKey, d.material.side = DoubleSide;
  M.position.set(D.x, D.y0 + .0026, D.z0 + .0022), M.add(d), scene.add(M);
  i.door = { piv: M, w, h, latchLocal: vec(.0075, .086, w - .002) };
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
      g = new PlaneGeometry(p, b, FALL.W, FALL.H);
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
        },
        uOver: { value: 0 }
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
varying vec2 vBU; uniform float uOver;`).replace("#include <project_vertex>", "#include <project_vertex>\n gl_Position.z -= uOver * gl_Position.w;   // small twigs of the log do not come through the paper").replace("#include <begin_vertex>", `#include <begin_vertex>
  vBU = uv; float e0 = burnField(uv) - uTh;
  // paper curls up as the flame reaches it, the blackened edge lifting and twisting
  float lift = smoothstep(-0.045, 0.03, e0); float cr = bn(uv * vec2(16.0, 22.0) + 3.0);
  float ahead = smoothstep(-0.2, 0.0, e0) * step(uTh, 5.0), big = bn(uv * vec2(4.0, 6.0) + 7.0);
  transformed += objectNormal * (ahead * ahead * (0.004 + 0.020 * big) + lift * lift * (0.006 + 0.022 * cr) + smoothstep(0.0, 0.06, e0) * 0.006 * (bn(uv * vec2(34.0, 48.0)) - 0.3));`), R.fragmentShader = R.fragmentShader.replace("#include <common>", `#include <common>
` + M + `
varying vec2 vBU;`).replace("#include <map_fragment>", `#include <map_fragment>
  float e = burnField(vBU) - uTh;
  float n1 = bn(vBU * vec2(38.0, 54.0)), n2 = bn(vBU * vec2(150.0, 212.0));
  // the cooled char is brittle: it breaks into flakes and falls apart a little way behind the flame
  float crumble = smoothstep(0.018, 0.14, e + (n1 - 0.5) * 0.04);
  if (n1 * 0.75 + n2 * 0.25 < crumble * 1.1 - 0.06) discard;
  float ink = 1.0 - smoothstep(0.05, 0.2, dot(diffuseColor.rgb, vec3(0.33)));
  // the folds of the envelope, and the light catching the paper where it has begun to buckle
  diffuseColor.rgb *= 1.0 - 0.10 * exp(-pow((vBU.y - 0.655) / 0.0035, 2.0)) - 0.10 * exp(-pow((vBU.y - 0.305) / 0.0035, 2.0));
  { float buck = smoothstep(-0.2, -0.02, e) * step(uTh, 5.0); diffuseColor.rgb *= 1.0 + buck * 0.5 * (bn(vBU * vec2(9.0, 13.0)) - 0.55); }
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
  buildCageDoor(i), buildLap(i);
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
    e.uniforms.uDrops = jf.drops, e.uniforms.uT = jf.t, e.uniforms.uSize = { value: new Vector2(...letterSheet.size) };
    e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT; uniform vec2 uSize;\n" + LETTER_GIVE)
      .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
        vec2 gq = position.xz / uSize + .5; float g0 = give(gq, uT);
        objectNormal = normalize(objectNormal - vec3((give(gq + vec2(.01, 0.), uT) - g0) / (.01 * uSize.x), 0., (give(gq + vec2(0., .01), uT) - g0) / (.01 * uSize.y)));`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.y += g0;");
    e.fragmentShader = e.fragmentShader.replace("#include <common>", `#include <common>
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
/** the pictures of the last scenes: the robin's black feather, and the drawer (scripts/hardest-gift/feathers.py) */
function loadFeathers() {
  return ending.fp || (ending.fp = (async () => { let t = n => picture(`./tex${SMALL}/${n}.ktx2`), d = n => picture(`./tex${SMALL}/${n}.ktx2`, !1, !0), [plume, drawer, hero, flow, last, lastFlow] = await Promise.all([t("plume"), t("drawer"), t("drawer_hero"), d("drawer_flow"), t("last"), d("last_flow")]); for (let x of [plume, drawer, hero, flow, last, lastFlow]) film.warm && await quiet(1500), renderer.initTexture(x), await frameGap(); ending.pics = { drawer, hero, flow, last, lastFlow }, ending.plume = plume, ending.feathers = !0; })()), ending.fp;
}
/** the robin's feather, length e: a softly bent sheet that carries its picture; its nib is at the origin, it points along y */
function makeFeather(i, e) {
  if (!ending.plume) return null; let g = new PlaneGeometry(1, 1, 8, 30), P = g.attributes.position, U = g.attributes.uv;
  for (let k = 0; k < P.count; k++) { let a = P.getX(k), y = P.getY(k) + .5; P.setXYZ(k, a * .2742, y * 1.0968 - .0484, .030 * Math.sin(Math.PI * y) - 1.7 * (a * .274) ** 2 * Math.sin(Math.PI * Math.min(1, y * 1.1))), U.setXY(k, y, .5 + a); }
  g.computeVertexNormals();
  let m = new MeshLambertMaterial({ map: ending.plume, transparent: !0, depthWrite: !1, side: DoubleSide, emissiveMap: ending.plume, emissive: 5263440 });
  m.onBeforeCompile = c => { c.uniforms.uT = grade.uniforms.uTime; c.fragmentShader = c.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uT;").replace("#include <map_fragment>", `// its loose edge stirs
      { vec2 q = vMapUv; float e = smoothstep(.16, .5, abs(q.y - .5)); q.x += e * .006 * sin(uT * 2.7 + q.x * 30.) ; q.y += e * .010 * sin(uT * 1.9 + q.x * 17.); vec4 t = texture2D(map, q); diffuseColor *= t; }`); };
  m.customProgramCacheKey = () => "plume"; let o = new Mesh(g, m); o.renderOrder = 6, o.scale.setScalar(e); return o;
}
function orientFeather(i, e, t, n) {
  let s = t.clone().normalize(),
    r = n.clone().addScaledVector(s, -n.dot(s)).normalize(),
    a = new Vector3().crossVectors(s, r);
  i.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(a, s, r)), i.position.copy(e), i.updateMatrixWorld(!0);
}
var zv = "003",
  Cf = 0.07;
/** the drawer's little knob, turned round (the model's own has only a few sides) */
function roundKnob(e, t) {
  let b = new Box3(), v = new Vector3(); e.traverse(o => { if (!o.isMesh) return; let P = o.geometry.attributes.position; for (let k = 0; k < P.count; k++) v.fromBufferAttribute(P, k).applyMatrix4(o.matrixWorld), v.x > t.max.x - .016 && b.expandByPoint(v); }); if (b.isEmpty()) return;
  let c = b.getCenter(new Vector3()), r = Math.max(b.max.y - b.min.y, b.max.z - b.min.z) / 2 * 1.05, k = new Mesh(new SphereGeometry(r, 40, 28), new MeshStandardMaterial({ color: 12095574, roughness: .34, emissive: 1575428 })); k.position.set(t.max.x - r * .96, c.y, c.z), scene.add(k), e.attach(k);
}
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
  return o.position.set((t.min.x + t.max.x) / 2 - 0.01, a + 16e-4, (t.min.z + t.max.z) / 2), o.receiveShadow = !0, scene.add(o), e.attach(o), n.floorY = a + 35e-4, roundKnob(e, t), ending.td = n, n;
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
  r.rotateY(-Math.PI / 2), r.translate(e - .03, 0, 0);
  let a = triMat("large_sandstone_blocks_01", {
      scale: 0.22,
      tint: 14343630,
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
  let v = growVines({ x: e - .032, win: { y0: win.y0, y1: win.y1, w: win.w, z: t }, few: PHONE }); i.add(v);
  return ending.out = {
    G: i,
    sky: h,
    vines: v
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
/** how a hand writes: along the very strokes of the letters, slower where they bend, lifting a little between
    them and more between words. Gives the nib's place at any moment, and a picture of when each point is written. */
function penPlan(strokes, split) {
  let S = [], T = [0, 0], line = 0, last = null, smoothLine = P => { let c = new CatmullRomCurve3(P.map(p => vec(p[0], p[1], 0)), !1, "centripetal"), n = Math.max(6, Math.ceil(c.getLength() / 1.6)); return c.getSpacedPoints(n).map(p => [p.x, p.y]); };
  for (let k of strokes) {
    let P = k.pts.length > 2 ? smoothLine(k.pts) : k.pts, l = P.reduce((a, p) => a + p[1], 0) / P.length > split + 20 ? 1 : 0;
    if (l !== line) line = l, last = null;
    // the way to the next stroke, through the air
    if (last) { let d = Math.hypot(P[0][0] - last[0], P[0][1] - last[1]), t = .07 + d / 620 + (d > 26 ? .10 : 0); S.push({ line, up: !0, a: last, b: P[0], t0: T[line], t1: T[line] += t, h: Math.min(1, .25 + d / 60) }); }
    let t = [0]; for (let i = 1; i < P.length; i++) { let a = P[Math.max(0, i - 2)], b = P[i], c = P[Math.min(P.length - 1, i + 2)], u = Math.atan2(b[1] - a[1], b[0] - a[0]), v = Math.atan2(c[1] - b[1], c[0] - b[0]), turn = Math.abs(Math.atan2(Math.sin(v - u), Math.cos(v - u))), end = Math.min(i, P.length - i) / 4, d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); t.push(t[i - 1] + d / (190 / (1 + 1.5 * Math.cbrt(turn * 2)) * (.55 + .45 * Math.min(1, end)))); }
    k.dot && (t = t.map((_, i) => i * .05)); S.push({ line, P, t: t.map(x => x + T[line]), t0: T[line], t1: T[line] += Math.max(.05, t[t.length - 1]) }), last = P[P.length - 1];
  }
  let raw = (l, u) => { let t = u * T[l], k = S.find(x => x.line === l && t <= x.t1) || S.filter(x => x.line === l).pop(), q; if (k.up) return q = smooth(t, k.t0, k.t1), [MathUtils.lerp(k.a[0], k.b[0], q), MathUtils.lerp(k.a[1], k.b[1], q), k.h * Math.sin(Math.PI * q)]; q = 1; for (; q < k.t.length - 1 && k.t[q] < t;) q++; let v = MathUtils.clamp((t - k.t[q - 1]) / Math.max(1e-4, k.t[q] - k.t[q - 1]), 0, 1); return [MathUtils.lerp(k.P[q - 1][0], k.P[q][0], v), MathUtils.lerp(k.P[q - 1][1], k.P[q][1], v), 0]; };
  // the hand itself glides along evenly; only the fingers draw the letters
  let N = 240, arm = [0, 1].map(l => { let x = Array.from({ length: N + 1 }, (_, i) => raw(l, i / N)), w = Math.max(3, Math.round(.42 / T[l] * N)); return x.map((_, i) => { let a = 0, b = 0, c = 0; for (let j = -w * 2; j <= w * 2; j++) { let g = Math.exp(-((j / w) ** 2)), p = x[MathUtils.clamp(i + j, 0, N)]; a += p[0] * g, b += p[1] * g, c += g; } return [a / c, b / c]; }); });
  return {
    T, at: raw, arm: (l, u) => { let x = MathUtils.clamp(u, 0, 1) * N, i = Math.min(N - 1, Math.floor(x)), a = arm[l][i], b = arm[l][i + 1]; return [MathUtils.lerp(a[0], b[0], x - i), MathUtils.lerp(a[1], b[1], x - i)]; },
    map(w, h) { let c = document.createElement("canvas"); c.width = w, c.height = h; let g = c.getContext("2d"); g.fillStyle = "#000", g.fillRect(0, 0, w, h), g.lineCap = "round", g.lineWidth = 11; for (let k of S.filter(k => !k.up).reverse()) for (let i = k.P.length - 1; i > 0; i--) { let v = Math.round(k.t[i] / T[k.line] * 250) + 2; g.strokeStyle = k.line ? `rgb(0,${v},0)` : `rgb(${v},0,0)`, g.beginPath(), g.moveTo(...k.P[i - 1]), g.lineTo(...k.P[i]), g.stroke(); } return c; }
  };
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
  c.width = t, c.height = n; let pen = handwrite(c, letterSheet.G, {
    ink: "#1e130b",
    xh: 34,
    width: 0.15,
    seed: 5,
    kern: { gh: -.30, er: .14 },
    lineHeight: 2.1,
    fixed: {
      mx: 230,
      my: 280
    }
  });
  let words = `For my beloved
daughter`, plan = penPlan(pen.layout(words), 280 + 34 * 2.1 * .95); pen.write(words, !0);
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
    S = new CanvasTexture(c), Q = new CanvasTexture(plan.map(t, n));
  Q.minFilter = Q.magFilter = LinearFilter, Q.generateMipmaps = !1;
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
      uR: { value: 0 }, uWhen: { value: Q }, uSplit: { value: v }
    },
    L = new MeshStandardMaterial({
      map: S,
      transparent: !0,
      roughness: 0.8,
      metalness: 0,
      depthWrite: !1
    });
  L.onBeforeCompile = F => {
    // the ink is there from the moment the nib has passed (uR: 0..1 the first line, 1..2 the second); fresh ink still shines
    Object.assign(F.uniforms, z), F.fragmentShader = `uniform float uR, uSplit; uniform sampler2D uWhen;
` + F.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      float when; { vec2 w = texture2D(uWhen, vMapUv).rg; when = 1.0 - vMapUv.y < uSplit ? w.r : 1.0 + w.g; if (when > uR || uR <= 0.0) discard; }`).replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(0.12, 0.8, smoothstep(0.0, 0.35, uR - when));");
  }, L.customProgramCacheKey = () => "env2ink";
  let I = new PlaneGeometry(i, e, 24, 16);
  I.rotateX(-Math.PI / 2), E(I);
  let U = new Mesh(I, L);
  return U.position.y = 16e-4, U.renderOrder = 4, R.add(U), R.visible = !1, scene.add(R), ending.env2 = {
    env: R,
    U: z,
    L1: x,
    L2: _,
    plan,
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
/** how a held letter gives (metres off its flat): it sags between her hands, its head leans away under its own weight, the warm air moves it.
 *  u: left to right, v: top to bottom. The same sum stands in the letter's shader (LETTER_GIVE) */
var letterGive = (u, v, t) => { let a = 1 - 4 * (u - .5) ** 2, h = Math.max(0, .5 - v), f = Math.max(0, v - .72);
  return -.011 * a - .085 * h * h - .05 * f * f * a + (.0011 + .012 * h * h) * Math.sin(t * 1.15 - v * 5 + u * 1.6) + .0008 * Math.sin(t * 2.3 + u * 6 + v * 3); };
var LETTER_GIVE = `float give(vec2 q, float t) { float a = 1. - 4. * (q.x - .5) * (q.x - .5), h = max(0., .5 - q.y), f = max(0., q.y - .72);
  return -.011 * a - .085 * h * h - .05 * f * f * a + (.0011 + .012 * h * h) * sin(t * 1.15 - q.y * 5. + q.x * 1.6) + .0008 * sin(t * 2.3 + q.x * 6. + q.y * 3.); }`;
function $0(i, e, t, n = 15e-4) {
  let [s, r] = letterSheet.size;
  return vec((e - 0.5) * s, n + letterGive(e, t, jf.t.value), (t - 0.5) * r).applyQuaternion(i.q).add(i.pos);
}
function Q2(i, e, t = 1) {
  let n = i.q,
    s = vec(1, 0, 0).applyQuaternion(n),
    r = vec(0, 0, -1).applyQuaternion(n),
    a = vec(0, -1, 0).applyQuaternion(n);
  hand("L", "sheet", "sheet", $0(i, 0.03, 0.93), r.clone().multiplyScalar(0.55).addScaledVector(a, 0.6).addScaledVector(s, -0.2), s.clone(), e, t, 0.3), hand("R", "sheet", "sheet", $0(i, 0.93, 0.8), r.clone().multiplyScalar(0.5).addScaledVector(a, 0.6).addScaledVector(s, 0.3), s.clone().negate().addScaledVector(r, 0.25), e, t, 0.3);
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
  id: "record", dur: 19.8, tod: "night", needs: ["hands"], skinWarm: .42, warm: [-.2, 1.1, -2.2], warmI: 1.1, stops: [7, 18.6], song: .62, songAt: 0,
  run(i, e) {
    let y = e.sitY, a = vec(.62, y + .27, -1.52), b = vec(.5, y + .5, -1.56), t = smoother(i, 7.4, 11.4), eye = a.clone().lerp(b, t).add(vec(-.1 * smoother(i, 11, 17.5), 0, -.03 * smoother(i, 11, 17.5)));
    let shut = (c, w) => { let d = Math.abs(i - c) / w; return d > 1 ? 0 : Math.cos(d * Math.PI / 2) ** 2; };
    pov.lid = Math.max(1 - smooth(i, .5, 1.9), shut(2.7, .55) * .92, shut(4.3, .32)), pov.blur = 1 - smooth(i, 2.2, 6), pov.wet = .35 * (1 - smooth(i, 1, 6));
    let narrow = camera.aspect < 1; narrow && eye.lerp(vec(.3, y + .66, -1.12), t);
    let q0 = lookQ(eye, eye.clone().add(vec(-.34, 1, -.1)), vec(1, .3, 0)), at = narrow ? vec(-.72, .66, -2.6).lerp(vec(-.4, .64, -2.9), smoother(i, 12.4, 17)) : vec(-.36, .6, -3), q1 = lookQ(eye, at, vec(.2 * (1 - .5 * smoother(i, 11, 17)), 1, 0)), sway = vec(Math.sin(i * .5) * .004, Math.sin(i * 1.5) * .003, 0);
    pov.focus = i > 11 ? [.4, .45, .5, .25 * smooth(i, 11, 14)] : null;
    i > 11.6 && swayHand(eye, at, smoother(i, 11.8, 14.4));
    return { eye: eye.add(sway), look: at, quat: q0.slerp(q1, t), fov: narrow ? MathUtils.lerp(68, 74, t) : MathUtils.lerp(58, 50, t), raw: narrow };
  }
}, {
  // at the dresser: the drawer, the envelope, and the drawer shut again
  id: "drawerShut", dur: 12, drawer: !0, tod: "night", warm: [-1.6, 1.6, -2.4], warmI: 1.7, stops: [6.4, 11.4], song: .2, songAt: 0, needs: ["hands"],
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
      return caress(t, m, x, _, v, o, c, e.envText || [0.22, 0.62, 0.3, 0.52]), track([[0, r.toArray(), [e.seat.x - 0.05, e.seat.y, e.seat.z], 54], [1.2, r.toArray(), [e.seat.x - 0.1, e.seat.y + 0.03, e.seat.z - 0.05], 50], [2.55, r.toArray(), [e.seat.x - 0.1, e.seat.y + 0.03, e.seat.z - 0.05], 48], [2.95, r.toArray(), [l.x, l.y + 0.01, l.z - 0.2], 46], [4.8, r.toArray(), [l.x, l.y, l.z], 36], [12.6, r.toArray(), [l.x + 0.01, l.y, l.z], 32], [14.6, r.toArray(), [l.x, l.y, l.z], 30]], i);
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
    dur: 11.4,
    tod: "night",
    expo: 0.95,
    warm: [.5, 1.35, -2.35],
    warmI: .42,
    skinWarm: .34,
    fire: !0,
    run: placeScene
  }, { id: "burn", join: !0,
    dur: 33,
    tod: "night",
    expo: 0.78,
    warm: [0, 0.9, -3],
    warmI: 0.25,
        fire: !0,
    run(i, e) {
      let t = e.sheet;
      t.visible = !0, layPaper(e, 9), e.sheetU.uOver.value = .0008;
      // a sheet this heavy burns slowly: the flame takes the top first and creeps down to her last words
      let n = i < 1.6 ? 9 : i < 21 ? MathUtils.lerp(1.42, 0.034, .35 * (i - 1.6) / 19.4 + .65 * smooth(i, 1.6, 21)) : i < 27 ? MathUtils.lerp(0.034, 0.027, smoother(i, 21, 27)) : i < 30.4 ? MathUtils.lerp(0.027, -0.07, smoother(i, 27, 30.4)) : MathUtils.lerp(-0.07, -0.18, smoother(i, 30.4, 33));
      e.sheetU.uLo.value = MathUtils.lerp(0, 0.09, smoother(i, 21.8, 26)), e.sheetU.uTh.value = n, e.sheetU.uT.value = pov.T;
      let s = pov.T,
        r = f => {
          let p = Math.sin(f * 127.1) * 43758.5453;
          return p - Math.floor(p);
        },
        a = (f, p = 3e-3) => onPaper(f[0], f[1], p),
        o = n < 5 ? e.sheetFront(n) : [],
        c = n < 5 ? e.sheetFront(n, 0.012, 0.07) : [],
        l = 0.4 + 0.6 * smooth(n, 0.04, 0.3),
        h = Math.min(1, o.length / 30) * (1 - smooth(i, 30.4, 31.6));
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
      });
      let d = onPaper(e.sheetU.uM.value.x, e.sheetU.uM.value.y / (letterSheet.size[1] / letterSheet.size[0]), 0), u = onPaper(.5, .55, 0), lw = d.clone().lerp(u, .25);
      e.paperLight.position.copy(u).add(vec(0, .2, .15)), e.paperLight.intensity = .035 * h * (.8 + .2 * Math.sin(pov.T * 13)), pov.fireBoost = .38;
      return track([[0, ...PLACE.end], [12, [.24, .74, -2.92], u.toArray(), 36], [21.6, [.17, .60, -3.06], lw.toArray(), 27], [27, [.15, .54, -3.12], d.toArray(), 17], [33, [.15, .53, -3.13], d.toArray(), 14]], i);
    }
  }, {
  // the night gives way to the next morning
  id: "nextLapse", dur: 8.5, through: !0, tod: "night", needs: [],
  run(i) {
    let u = smoother(i, .6, 7.8), ph = linger(.889 + .579 * u);
    passing(ph, MathUtils.lerp(.2, .86, smooth(u, .35, 1)), ph * .9 + i * .004);
    return track([[0, [1.2, 1.5, -.9], [-5, 1.4, .1], 50], [8.5, [.5, 1.47, -.6], [-5, 1.45, .05], 44]], i);
  }
}, {
  // the cage is opened, and the robin gives her a feather
  id: "cage2", dur: 52, tod: "day",
  run: cageScene
}, {
  // the robin sees her face, and her tears; then he goes
  id: "birdpov", dur: 34.4, tod: "day",
  run: birdScene
}, {
  // the last letter, and the drawer where all the feathers are
  id: "write", dur: 42, tod: "day", warm: [-4, 1.6, .6], warmI: .6,
  run: writeScene
}];
var RATE = { drawer: 1.1, pick: 1.25, read: 1.2, place: 1, burn: 1, cage2: 1.25, birdpov: 1, write: 1 };
var STOPS = { drawer: [8], pick: [3.6, 13.6], read: [8, 16, 24, 32.6], place: [], burn: [13, 22, 32.4], cage2: [10.8, 22.6, 32.6, 39, 51.8], birdpov: [7.6, 14.7, 21.4], write: [18.4, 25.6] };
var NEEDS = { drawer: ["hands"], pick: ["hands"], read: ["hands"], place: ["hands"], burn: [], cage2: ["hands", "robin", "feathers", "outside"], birdpov: ["face", "hands", "feathers", "her", "robin", "outside"], write: ["hands", "feathers", "outside"] };
// the second evening: the song from 1:00, falling back behind the fire while the letter burns
var SONG2 = { sofa: .5, warm: .52, pick: .44, read: .38, place: .4, burn: .15 };
for (let b of beats) SONG2[b.id] && (b.song = SONG2[b.id], b.songAt = 10);
for (let b of beats) RATE[b.id] && (b.rate = RATE[b.id]), STOPS[b.id] && (b.stops = STOPS[b.id]), NEEDS[b.id] && (b.needs = NEEDS[b.id]);
window.__beats = beats;

/** the drawer pulled by its handle: two fingers hooked behind the brass, never through it */
function pullDrawer(t, i, s) {
  hand("R", "hook", "hook", t.knob.clone().add(vec(0, -.004, Math.min(s, .22) + .03)), vec(-.08, -.22, -1), vec(0, -1, .2), smoother(i, .1, 1.2) * (1 - smoother(i, 5.4, 6.3)), smoother(i, .8, 1.35) * (1 - smoother(i, 5.2, 5.6)), .7);
}

// ---------------------------------------------------------------- the robin's own movements
/** quick, the way small birds move: a jump of the head, then stillness. K: [time, value] */
function darts(K, t, w = .13) { let v = K[0][1]; for (let [a, b] of K) { if (t < a) break; v = MathUtils.lerp(v, b, smoother(t, a, a + w)); } return v; }
var birdBone = n => (bird.B ||= {})[n] || (bird.B[n] = bird.root.getObjectByName(n));
/** brings the tip of his beak to a place, bending the neck a little at every joint */
function beakTo(at, k = 1, crown = null) {
  if (k < .001) return;
  let J = ["Head_011", "Neck_2_010", "Neck_1_01", "Spine_2_00"].map(birdBone), tip = birdBone("Tongue_2_end_015"), W = [.5, .42, .36, .13], was = J.map(j => j.quaternion.clone()), p = new Vector3(), e = new Vector3(), qw = new Quaternion(), qp = new Quaternion(), d = new Quaternion(), top = vec(0, 1, 0).applyQuaternion(J[0].getWorldQuaternion(qw).invert());
  for (let n = 0; n < 9; n++) J.forEach((j, x) => {
    j.getWorldPosition(p), tip.getWorldPosition(e); let a = e.clone().sub(p).normalize(), b = at.clone().sub(p).normalize(); d.setFromUnitVectors(a, b), d.slerp(new Quaternion(), 1 - W[x]);
    j.getWorldQuaternion(qw), j.parent.getWorldQuaternion(qp), j.quaternion.copy(qp.invert().multiply(d.multiply(qw))), j.updateMatrixWorld(!0);
  });
  // the crown of the head is kept uppermost, however far round the neck has turned
  if (crown) { let f = tip.getWorldPosition(e).sub(J[0].getWorldPosition(p)).normalize(), u = top.applyQuaternion(J[0].getWorldQuaternion(qw)), c = crown.clone(); u.addScaledVector(f, -u.dot(f)).normalize(), c.addScaledVector(f, -c.dot(f)).normalize(); d.setFromUnitVectors(u, c), J[0].parent.getWorldQuaternion(qp), J[0].quaternion.copy(qp.invert().multiply(d.multiply(qw))); }
  J.forEach((j, x) => j.quaternion.copy(was[x].slerp(j.quaternion.clone(), k))), J[3].updateMatrixWorld(!0);
}
/** turns a bone about an axis of the bird himself (x: his left, y: up, z: forward) */
function turnBone(n, axis, a) {
  let b = birdBone(n); if (!b || !a) return; let w = axis.clone().applyQuaternion(bird.root.quaternion), qw = b.getWorldQuaternion(new Quaternion()), qp = b.parent.getWorldQuaternion(new Quaternion()).invert();
  b.quaternion.copy(qp.multiply(new Quaternion().setFromAxisAngle(w, a).multiply(qw))), b.updateMatrixWorld(!0);
}
/** from the bird's own measure (metres, he stands at 0, looks along z) to the room */
var ofBird = (x, y, z) => bird.root.localToWorld(vec(x, y, z));

// ---------------------------------------------------------------- the cage is opened; the robin comes to her palm and gives his feather
var GIFT = { rise: [33.2, 37], pluck: 40.4, out: 43.1, front: 44.2, down: 45.3, let: 46.5, shut: 49.9 };
function cageScene(i, e) {
  let t = bird.cage, n = e.door, D = DOORWAY, s = vec(-3.9, 1.34, .3), zc = (D.z0 + D.z1) / 2, sill = vec(D.x, bird.floorY, zc);
  pov.walking = smooth(i, 4.4, 5) * (1 - smooth(i, 9.8, 10.6));
  let tall = camera.aspect < .9, o = [D.x, .86, zc], h = track([[0, $r, [fr[0], fr[1] - .6, fr[2]], 52], [1, $r, [-1, 1, .4], 52], [3.2, [2.7, 1.12, .35], [-1, 1, .2], 52], [4.4, [2.45, 1.5, -.1], [-2.5, 1, .2], 52], [6.6, [.3, 1.5, -.25], [-4.6, .95, 0], 50], [8.6, [-2.2, 1.46, .05], [-4.6, .9, 0], 48], [10.6, s.toArray(), o, 46], [18.6, s.toArray(), o, 44], [21.6, [-3.88, 1.2, .24], [-4.46, .84, zc + .01], 42], [27, [-3.88, 1.16, .22], [-4.42, .83, zc + .01], 40], [33, [-3.88, 1.16, .22], [-4.4, .83, zc + .01], 39]], i);
  pov.lid = i < 1.2 ? Math.max(0, 1 - smooth(i, .2, 1.1)) : 0;
  // the door: she reaches, draws back, reaches again, and opens it right back against the cage
  let swing = smoother(i, 19.2, 19.6) * .16 + smoother(i, 19.45, 21.7) * 2.5; n.piv.rotation.y = swing, n.piv.updateMatrixWorld(!0);
  let d = n.piv.localToWorld(n.latchLocal.clone());
  if (i > 10.6 && i < 22.4) {
    let F = d.clone().add(vec(.24, -.07, -.03)), V = d.clone().add(vec(.04, 0, -.004)), k = d.clone().add(vec(.11, -.02, -.02)), W, u = vec(-.88, -.26, .3).normalize(), go = smoother(i, 20.3, 21.5), held = d.clone();
    W = i < 13.6 ? F.clone().lerp(V, smoother(i, 11, 13.6) ** .8) : i < 15.2 ? V.clone().lerp(k, smoother(i, 13.6, 15.2)) : i < 18.2 ? k.clone().add(vec(.006 * Math.sin(i * 1.7), .004 * Math.sin(i * 2.3), .005 * Math.sin(i * 1.3))) : i < 19 ? k.clone().lerp(d, smoother(i, 18.2, 19)) : held;
    // once it is moving she lets it go and it swings on by itself
    if (i > 20.3) { let at = vec(D.x + .115, D.y0 + .085, zc - .03); W = at.add(vec(.12 * go, -.05 * go, -.13 * go)); if (i < 20.6) W.lerp(d, 1 - smoother(i, 20.3, 20.6)); }
    let J = i < 13.4 ? 0 : i < 18.4 ? smooth(i, 13.4, 14.2) * (1 - smooth(i, 18.1, 18.4)) : 0, hold = i > 18.7 && i < 20.45;
    hand("R", "pinch", hold ? "pinch" : "relax", W, u, vec(0, -1, 0), smoother(i, 10.6, 11.6) * (1 - smoother(i, 21, 22.2)), hold ? smooth(i, 18.7, 19) * (1 - smooth(i, 20.3, 20.45)) : .35, .4, J > .01 ? V2(i, J) : null);
  }
  // her palm: held just below the doorway, its fingertips short of the bars; then lifted to the height of her eyes
  let near = vec(D.x + .128, bird.floorY - .004, zc - .012), up = smoother(i, ...GIFT.rise), eyeAt = vec(-3.88, 1.36, .22), high = eyeAt.clone().add(vec(tall ? -.31 : -.33, -.074, .012)), gust = i > 37.4 ? Math.exp(-(i - 37.4) * 2.2) : 0;
  let m = near.clone().lerp(high, up).add(vec(.02 * Math.sin(Math.PI * up), .0016 * Math.sin(i * 1.3) + .0011 * Math.sin(i * 2.9), .0012 * Math.sin(i * 1.7) + .004 * gust * Math.sin((i - 37.4) * 13)));
  let f0 = vec(-1, -.05, .1), f1 = vec(-.62, .02, .78), give = i > 31.2 && i < 31.8 ? .004 * Math.sin((i - 31.2) / .6 * Math.PI) : 0; m.y -= give;
  if (i > 24.2) hand("R", "palm", "flat", m.clone().add(vec(.16, -.06, -.1).multiplyScalar(1 - smoother(i, 24.2, 27))), f0.lerp(f1, up).normalize(), vec(.02 + .3 * up, 1, .03).normalize(), smoother(i, 24.2, 25.8), 1, .3, CUPPED(i), { bend: .75, fore: .24 });
  pov.palm = m;

  // ---- the robin
  let step0 = vec(t.c.x, bird.perchY + .0055, t.c.z), fl = vec(t.c.x + .015, bird.floorY, zc), ed = vec(D.x - .035, bird.floorY, zc), lip = vec(D.x - .004, bird.floorY + .0025, zc), P0 = up > .02 || i > 33 ? palmSpot("feet", 0, 0) : m.clone().add(vec(0, .0005, 0)), her1 = W2(P0, eyeAt), hop = (a, b, u, c) => a.clone().lerp(b, u).add(vec(0, Math.sin(Math.PI * u) * c, 0));
  let w, feet = null, clip = "Idle", out = Math.PI / 2, face = -Math.PI / 2 + .3, G = GIFT, T = i;
  if (i < 23) w = step0, face = i < 20.8 ? -Math.PI / 2 + .3 : MathUtils.lerp(-Math.PI / 2 + .3, out - .2, smoother(i, 21.2, 21.6)), clip = i < 20.8 ? "Idle" : "Idle2";
  else if (i < 23.45) w = hop(step0, fl, smoother(i, 23, 23.45), .02), face = out - .2, clip = "Fly";
  else if (i < 26.2) w = fl, feet = bird.floorY, face = out + darts([[0, -.2], [24.3, .25], [25.2, 0]], i);
  else if (i < 26.5) w = hop(fl, ed, (i - 26.2) / .3, .016), face = out;
  else if (i < 28.6) w = ed, feet = bird.floorY, face = out + darts([[0, 0], [27.1, .2], [27.8, -.05]], i);
  else if (i < 28.86) w = hop(ed, lip, (i - 28.6) / .26, .013), face = out;
  else if (i < 30.9) w = lip, feet = lip.y, face = out + darts([[0, -.05], [29.6, .12]], i);
  else if (i < 31.35) w = hop(lip, P0, smooth(i, 30.9, 31.35), .035), face = out, clip = "Fly", T = i * 1.6;
  else {
    // on her palm: he turns side-on to preen, then to her again
    w = P0.clone(), feet = P0.y;
    let side = her1 + 1.02, F0 = i < 33 ? MathUtils.lerp(out, her1 + .35, smoother(i, 31.9, 32.05)) : her1 + .35;
    face = i < 39 ? F0 : darts([[0, her1 + .35], [39.2, side], [G.front, her1 + .5], [48.2, her1 + .16]], i, .22);
    if (i > 39.2 && i < 39.42 || i > G.front && i < G.front + .22) feet = null, w.y += .006 * Math.sin(Math.PI * ((i > 42 ? i - G.front : i - 39.2) / .22));
    w.add(vec(Math.sin(face), 0, Math.cos(face)).multiplyScalar(-.012 * smoother(i, 47.3, 47.5) - .01 * smoother(i, G.down, G.down + .3)));
  }
  let quick = i > 31.35 && i < 39 || i >= 48;
  bird.ov = () => ({ pos: w.clone(), y: feet, clip, ct: clip === "Fly" ? T : i > 31.35 ? .4 + .22 * Math.sin(pov.T * 1.1) : pov.T * .8 % 3, look: face, post: b => robinActs(i, quick, eyeAt) });

  // ---- the window blows open
  let U = windows[0].cas; U && (U.piv.rotation.y = smoother(i, 37.3, 38.8) * 1.05 + .04 * Math.sin(i * 1.3) * smoother(i, 38.8, 40), U.gm.uniforms.uHoleOn.value = 1);
  { let F = outside(); F.G.visible = i > 37.1, F.sky.material.uniforms.uT.value = pov.T; }
  // at the height of her eyes, the robin and the open sky behind him; then her eyes close
  if (i > 31.4) {
    let a = smoother(i, 31.6, 37), at = m.clone().add(vec(0, .043 + .004 * a, 0)); h.eye.lerp(eyeAt, a), h.look.lerp(at, smoother(i, 31.4, 33.4)), h.fov = MathUtils.lerp(39, tall ? 33 : 27, a), pov.focus = [.5, .52, tall ? .2 : .16, .85 * smoother(i, 35, 37.4)];
    if (i > 40) h.look.add(vec(0, -.008 * smoother(i, 45, 46.4) + .004 * smoother(i, 47, 48.5), 0)), h.fov -= 3 * smoother(i, 40, 46);
    gust > .02 && h.look.add(vec(0, .006 * gust * Math.sin((i - 37.4) * 17), .01 * gust));
    pov.wet = .5 * smoother(i, 46.6, 49.4), pov.lid = i > 47 ? Math.max(shutAt(i, 48.3, .3) * .95, smooth(i, G.shut, G.shut + 1.5) * 1.02) : 0;
  }
  return h;
}
var shutAt = (i, c, w) => { let d = Math.abs(i - c) / w; return d > 1 ? 0 : Math.cos(d * Math.PI / 2) ** 2; };
/** the palm a little hollowed, as one holds something that must not fall */
var CUPPED = i => { let b = Math.sin(i * 1.1) * 1.2; return { index: [9 + b, 13, 8], middle: [7 + b, 12, 8], ring: [9 + b, 14, 9], pinky: [15 + b, 17, 10], thumb: [4, 6, 6] }; };
/** the feather: loose under the folded wing, drawn out by the beak, carried round, laid along her fingers */
function robinActs(i, quick, eyeAt) {
  let G = GIFT, I = ending.palmF || (ending.feathers ? ending.palmF = makeFeather(zv, Cf) : null), ts = i - G.pluck, tip = () => birdBone("Tongue_2_end_015").getWorldPosition(vec(0, 0, 0));
  I && (I.parent || scene.add(I), I.visible = i > G.pluck + .9);
  // looking about: small, sudden turns of the head
  if (i > 21 && i < G.pluck || i > G.let + .7) {
    let yaw = darts([[0, 0], [23.7, .5], [24.6, -.4], [25.6, .1], [26.9, -.45], [27.6, .3], [28.3, 0], [29.2, .4], [30, -.3], [30.5, 0], [31.9, -.35], [32.4, -.1], [33.6, .5], [34.6, -.3], [35.5, -.35], [37.5, .9], [38.5, -.1], [39.1, 0], [47.6, -.3], [48.6, -.12]], i, .1), roll = darts([[0, 0], [25.2, .3], [26.9, 0], [29.2, -.35], [30.4, 0], [32.4, .42], [34, 0], [35.6, -.3], [37.4, 0], [47.6, .45], [48.7, .28]], i, .12);
    turnBone("Neck_2_010", vec(0, 1, 0), yaw * .4), turnBone("Head_011", vec(0, 1, 0), yaw * .6), turnBone("Head_011", vec(0, 0, 1), roll);
  }
  if (i <= G.pluck - .05 || i > G.let + 1) return I && i > G.let && laid(I, 1);
  // he reaches back over his shoulder to the wing nearest her eyes, nibbles along it, takes hold, and pulls
  let reach = smoother(i, G.pluck, G.pluck + .38), back = 1 - smoother(i, G.out, G.out + .42), rs = reach * back, nib = smooth(ts, .45, .6) * (1 - smooth(ts, 1.5, 1.7)), pull = smoother(i, G.pluck + 2.05, G.out - .08), tug = smooth(ts, 1.75, 1.95) * (1 - pull);
  let sd = -1, arc = smoother(i, G.pluck, G.pluck + .42) * back, A = ofBird(0, .062, .039), B = ofBird(sd * .036, .066, .012), C = ofBird(sd * (.0285 + .004 * pull), .0525 + .0016 * Math.sin(i * 23) * nib + .010 * pull, -.0115 + .0045 * Math.sin(i * 5.1) * nib + .016 * pull), bow = smoother(i, G.down, G.down + .55) * (1 - smoother(i, G.let + .35, G.let + .75));
  turnBone("R_Humerus_0111", vec(0, 0, 1), -.2 * rs), turnBone("R_Humerus_0111", vec(0, 1, 0), .1 * rs);
  if (rs > .001) { let at = arc < .5 ? A.clone().lerp(B, arc * 2) : B.clone().lerp(C, arc * 2 - 1); at.addScaledVector(ofBird(0, 0, 0).sub(ofBird(sd * .3, -.5, .5)).normalize(), -.0022 * tug * Math.sin(i * 38)); beakTo(at, Math.min(1, arc * 3), vec(0, 1, 0).addScaledVector(ofBird(sd, 0, 0).sub(ofBird(0, 0, 0)).normalize(), .35)); turnBone("Spine_2_00", vec(0, 0, 1), .07 * rs + .05 * pull * back); }
  if (bow > .001) { turnBone("Spine_1_09", vec(1, 0, 0), .34 * bow), turnBone("Spine_2_00", vec(1, 0, 0), .3 * bow); let g = giftPlace(); beakTo(g.at.clone().add(vec(0, .004, 0)), bow, 0); }
  bird.root.updateMatrixWorld(!0);
  if (!I || i < G.pluck + .9) return;
  if (i >= G.let) return laid(I, smooth(i, G.let, G.let + .5));
  // held near the quill's end. First it lies along the wing; free of it, it swings, and hangs across the beak
  let wing = ofBird(sd * .019, .027, -.043).sub(ofBird(sd * .024, .052, .006)).normalize(), beak = tip().sub(birdBone("Head_011").getWorldPosition(vec(0, 0, 0))).normalize(), left = new Vector3().crossVectors(vec(0, 1, 0), beak).normalize();
  let free = smoother(i, G.out - .25, G.out + .5), since = Math.max(0, i - G.out - .4), rock = Math.exp(-since * 2.6) * Math.sin(since * 13) * .28, hang = left.clone().multiplyScalar(-.8).addScaledVector(vec(0, 1, 0), -.42 + rock).addScaledVector(beak, .1).normalize(), dir = wing.clone().lerp(hang, free).normalize();
  let g = giftPlace(), down = smoother(i, G.down + .1, G.down + .75); dir.lerp(g.dir, down * .85).normalize();
  let at = tip().addScaledVector(beak, -.0035).addScaledVector(dir, -.008), nrm = vec(0, 1, 0).addScaledVector(beak, -.4 * (1 - down));
  // while it is still under the other feathers only its end shows
  let shown = .62 + .38 * smoother(i, G.pluck + 1.9, G.out); I.scale.setScalar(Cf * GIFTSIZE * shown);
  orientFeather(I, at, dir, nrm), I.visible = ts > 1.72;
}
var GIFTSIZE = .92;
/** a place on the skin of her palm: f metres towards her, l to her left; found once, then kept with the hand */
var spots = {};
function palmSpot(name, f, l) {
  let H = pov.hands && pov.hands.R, F = vec(camera.position.x - pov.palm.x, 0, camera.position.z - pov.palm.z).normalize(), S = new Vector3().crossVectors(vec(0, 1, 0), F).negate(), p = pov.palm.clone().addScaledVector(F, f).addScaledVector(S, l);
  if (!H || !H.anchor.visible || pov.local < 37.3) return p;
  if (!spots[name]) { let ray = new Raycaster(p.clone().add(vec(0, .06, 0)), vec(0, -1, 0), 0, .1), skin = []; H.root.updateMatrixWorld(!0), H.root.traverse(o => { o.isSkinnedMesh && (o.computeBoundingSphere(), o.computeBoundingBox(), skin.push(o)); }); let h = ray.intersectObjects(skin, !1)[0]; spots[name] = H.anchor.worldToLocal(h ? h.point : p); }
  return H.anchor.localToWorld(spots[name].clone());
}
/** where the feather comes to rest: across her palm in front of his feet */
function giftPlace() {
  let a = palmSpot("quill", .026, -.024), b = palmSpot("vane", .034, .02), f = vec(camera.position.x - a.x, 0, camera.position.z - a.z).normalize(); return { at: a.add(vec(0, .0016, 0)), dir: b.add(vec(0, .0022, 0)).sub(a).normalize(), f };
}
function laid(I, k) {
  let g = giftPlace(), r = Math.exp(-k * 4) * Math.sin(k * 14) * .16; I.scale.setScalar(Cf * GIFTSIZE);
  let dir = g.dir.clone().add(vec(0, .1 * (1 - k), 0)).normalize(), n = vec(0, 1, 0).addScaledVector(g.f, .55 + r + .03 * Math.sin(pov.T * 1.3)); I.visible = !0, orientFeather(I, g.at.clone().addScaledVector(g.dir, -.006).add(vec(0, .0035 * (1 - k), 0)), dir, n);
}

// ---------------------------------------------------------------- her hand on the envelope, her hand in the music
/** her whole hand passes over the words: the four fingers lie together, soft, their pads on the paper, and trail
    a little behind the wrist. Two slow strokes, then the hand comes to rest on them.
    m(x, y, z): a point of the envelope; X, Y, Z: its right, its face, its lower side; T: where the writing is */
function caress(t, m, X, Y, Z, w, h, T) {
  let keys = [[1.1, T[0] - .06, .62, 1], [2.3, T[0] + .02, .40, 0], [5.9, T[1] + .06, .44, 0], [6.7, T[1] - .02, .5, 1], [7.7, T[0] + .06, .64, 0], [10.6, T[1] - .10, .60, 0], [12.4, T[1] - .12, .585, 0]], k = 0;
  for (; k < keys.length - 2 && t > keys[k + 1][0];) k++;
  let a = keys[k], b = keys[k + 1], u = smooth(t, a[0], b[0]), px = MathUtils.lerp(a[1], b[1], u), py = MathUtils.lerp(a[2], b[2], u) + .012 * Math.sin(u * Math.PI) * (k === 1 || k === 4 ? -1 : 0), lift = MathUtils.lerp(a[3], b[3], u), vx = (b[1] - a[1]) / (b[0] - a[0]) * 6 * u * (1 - u);
  // the pads press a little more in the middle of a stroke; each finger follows the one before it
  let soft = n => 3.2 * Math.sin(t * 1.15 - n * .55) * (1 - .5 * lift), drag = MathUtils.clamp(vx * 26, -5, 6), pose = { index: [13 + soft(0) + drag, 12, 7], middle: [9 + soft(1) + drag, 13, 7], ring: [11 + soft(2) + drag, 14, 8], pinky: [17 + soft(3) + drag, 17, 10], thumb: [8, 10, 12] };
  let at = m((px - .5) * w, .0078 + .022 * lift, (py - .5) * h), f = Z.clone().multiplyScalar(-.80).addScaledVector(X, -.62).addScaledVector(Y, -.16 - .10 * lift).normalize(), pl = Y.clone().multiplyScalar(-1).addScaledVector(X, -.10).normalize();
  hand("R", "tips", "flat", at, f, pl, smoother(t, .5, 2.2) * (1 - smoother(t, 11.4, 12)), 1, .3, pose, { bend: .5 });
}
/** lying by the fire she holds one hand out to the music; the fingers rise and fall one after another with the beat */
function swayHand(eye, look, k) {
  if (k < .01) return;
  let b = sound.songBeat() * Math.PI, F = look.clone().sub(eye).normalize(), R = new Vector3().crossVectors(F, vec(0, 1, 0)).normalize(), U = new Vector3().crossVectors(R, F), slow = Math.sin(b / 2), tall = camera.aspect < .9;
  let at = eye.clone().addScaledVector(F, tall ? .46 : .43).addScaledVector(R, (tall ? .062 : .12) + .019 * slow).addScaledVector(U, (tall ? -.105 : -.088) + .008 * Math.sin(b + .5)).addScaledVector(U, -.05 * (1 - k));
  let f = F.clone().multiplyScalar(.62).addScaledVector(U, .55 + .05 * Math.sin(b + 1)).addScaledVector(R, -.42 + .2 * Math.sin(b / 2 + .7)).normalize(), pl = U.clone().multiplyScalar(-.55).addScaledVector(F, .62).addScaledVector(R, -.38 + .16 * Math.sin(b / 2 - .4)).normalize();
  let wave = n => .5 + .5 * Math.sin(b - n * .75), g = (n, c) => { let q = wave(n); return [c[0] + 17 * q, c[1] + 20 * q, c[2] + 11 * q]; };
  hand("R", "palm", "relax", at, f, pl, k, 1, .35, { index: g(0, [2, 7, 4]), middle: g(1, [5, 9, 6]), ring: g(2, [8, 12, 8]), pinky: g(3, [8, 13, 9]), thumb: [2 + 5 * wave(1.5), 5 + 5 * wave(2), 6] }, { bend: .55 });
}

// ---------------------------------------------------------------- the tea
function teaScene(i, e) {
  let t = e.pot, n = e.cup, dt = Math.min(.1, Math.max(0, pov.T - (pour.lastT ?? pov.T)));
  pour.lastT = pov.T;
  if (i < 2.6) pour.fill = 0, pour.tilt = 0, pour.done = !1, pour.head = 0, pour.tail = 0;
  // pour.want: how full she means the cup to be. Every swipe asks for a third of a cup, however quick or
  // slow it was, also while she is still reaching for the pot; the pot stays tipped until it is poured.
  pour.active = !pour.done && Math.abs(i - 3.8) < .06;
  let want = pour.active ? (pour.fill < pour.want - .004 ? 1 : pour.want > 0 ? .2 : 0) : 0;
  pour.tilt += (want - pour.tilt) * Math.min(1, dt * (want > pour.tilt ? 4.2 : 3.2));
  let flow = smooth(pour.tilt, .3, .62);
  // the tea leaves the spout, falls, and only then begins to gather in the cup
  if (flow > .02) pour.head = Math.min(1, pour.head + dt * 5), pour.tail = 0; else pour.tail = Math.min(1, pour.tail + dt * 5), pour.tail >= 1 && (pour.head = 0, pour.tail = 0);
  if (pour.active && pour.head >= 1) { pour.fill = Math.min(1, pour.fill + dt * .25 * flow); if (pour.fill >= 1) pour.done = !0, pour.active = !1, pour.want = 0, setTimeout(() => beats[film.cur].id === "tea" && step(1), 1100); }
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
// The sheet's fall is recorded from a small simulation of real letter paper (scripts/hardest-gift/letter-fall.c):
// held by its lower edge, tossed, slowed by the air, lifted a moment by the fire's warmth, come to rest across the log.
var PLACE = { end: [[.27, .98, -2.74], [.08, .33, -3.5], 44] };
/** which moment of the recording belongs to second i of the scene; the fall itself plays a little slower than life */
function fallTime(i) {
  let hold = 1.42 + .36 * Math.sin(i * .95 - 1), a = 5.2, b = 6, g = 2.4;
  if (i < a) return hold; if (i < b) return MathUtils.lerp(1.42 + .36 * Math.sin(a * .95 - 1), 1.75, smooth(i, a, b));
  let up = b + (g - 1.75) / .85; return i < up ? 1.75 + (i - b) * .85 : Math.min(3.967, g + (i - up) * (.58 + .3 * smooth(i, up + 1, up + 2.4)));
}
function placeScene(i, e) {
  let t = fallTime(i), end = vec(.07, 1.27, -2.60), cam = track([[0, [.05, 1.5, -2.12], [.03, 1.02, -2.72], 50], [3.4, end.toArray(), [0, .82, -3.12], 50], [6.4, end.toArray(), [0, .82, -3.16], 50], [8.6, [.16, 1.12, -2.66], [.06, .42, -3.48], 46], [11.4, ...PLACE.end]], i), away = cam.eye.clone().sub(end).multiplyScalar(1 - smooth(i, 3.2, 3.6));
  if (i > 3.6) away.set(0, 0, 0); away.y += .0025 * Math.sin(i * 1.3) * (1 - smooth(i, 5, 5.6));
  e.sheet.visible = !0, e.sheetU.uTh.value = 9, layPaper(e, t, away);
  // the eye follows the paper down
  let mid = onPaper(.5, .5, 0), f = smoother(i, 6.5, 7.3) * (1 - smoother(i, 8.8, 10.6)); cam.look.lerp(mid, f * .75);
  e.sheet.material.emissiveIntensity = 1 + 7 * (1 - smooth(i, 6.6, 7.8)), pov.fireLow = 1 - smooth(i, 8.4, 10.4), pov.fireBoost = .05 - .044 * smooth(i, 6.9, 7.5) + .374 * smooth(i, 8.5, 10.4), e.sheetU.uOver.value = .0008 * smooth(i, 7.5, 8);
  // thumb on top, fingers beneath, until it leaves them; the open hand follows it a moment and then drops away
  let G = FALL.grip ||= {}, off = Math.max(0, t - 2.4); if (off < .001) G.at = onPaper(.571, .955, .001), G.up = onPaper(.571, .80, .001).sub(onPaper(.571, .97, .001)).normalize(), G.n = onPaper(.571, .95, .02).sub(onPaper(.571, .95, 0)).normalize();
  if (G.at) { let k = 1 - Math.exp(-off * 6), at = G.at.clone().add(vec(.012 * k, .05 * k - .16 * smoother(off, .15, 1.1), -.09 * k + .10 * smoother(off, .15, 1.1))), d = G.up.clone().multiplyScalar(.95).addScaledVector(G.n, -.25 + .25 * k).normalize();
    hand("R", "pinch", off > 0 ? "relax" : "pinch", at, d, G.n.clone().negate().addScaledVector(d, .2), smoother(i, 0, .8) * (1 - smoother(off, .35, 1.2)), 1, .45, null, { bend: .6 }); }
  return cam;
}
/** bends the sheet to a moment of the recording (seconds), moved by off; between the recorded points it is smooth */
function layPaper(e, t, off) {
  let F = FALL, key = t.toFixed(4) + (off ? off.x.toFixed(4) + off.y.toFixed(4) + off.z.toFixed(4) : ""); if (!F.data || F.key === key) return; F.key = key;
  let T = F.times, k = 0; for (; k < T.length - 2 && t > T[k + 1];) k++;
  let u = MathUtils.clamp((t - T[k]) / (T[k + 1] - T[k]), 0, 1), n = 945, A = F.data, G = F.grid ||= new Float32Array(n), ox = off ? off.x : 0, oy = off ? off.y : 0, oz = off ? off.z : 0;
  for (let q = 0; q < n; q += 3) G[q] = (A[k * n + q] * (1 - u) + A[(k + 1) * n + q] * u) / 2e4 + ox, G[q + 1] = (A[k * n + q + 1] * (1 - u) + A[(k + 1) * n + q + 1] * u) / 2e4 + oy, G[q + 2] = (A[k * n + q + 2] * (1 - u) + A[(k + 1) * n + q + 2] * u) / 2e4 - 3.2 + oz;
  let m = e.sheet, P = m.geometry.attributes.position, N = m.geometry.attributes.normal, p = new Vector3(), a = new Vector3(), b = new Vector3();
  for (let y = 0, x = 0; y <= F.H; y++) for (let i = 0; i <= F.W; i++, x++) paperAt(i / F.W, y / F.H, p, a, b), P.setXYZ(x, p.x, p.y, p.z), a.cross(b).normalize(), N.setXYZ(x, a.x, a.y, a.z);
  P.needsUpdate = N.needsUpdate = !0, m.position.set(0, 0, 0), m.quaternion.identity(), m.frustumCulled = !1, m.updateMatrixWorld(!0);
}
var FALL = { W: PHONE ? 44 : 70, H: PHONE ? 62 : 100, times: [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, ...Array.from({ length: 42 }, (_, k) => (59 + k) / 30), 3.4, 3.467, 3.567, 3.667, 3.767, 3.867, 3.967] };
{ let w = (t, o) => { let a = t * t, b = a * t; o[0] = (-t + 2 * a - b) / 2, o[1] = (2 - 5 * a + 3 * b) / 2, o[2] = (t + 4 * a - 3 * b) / 2, o[3] = (b - a) / 2; }, d = (t, o) => { let a = t * t; o[0] = (-1 + 4 * t - 3 * a) / 2, o[1] = (-10 * t + 9 * a) / 2, o[2] = (1 + 8 * t - 9 * a) / 2, o[3] = (3 * a - 2 * t) / 2; }, U = [0, 0, 0, 0], V = [0, 0, 0, 0], dU = [0, 0, 0, 0], dV = [0, 0, 0, 0];
  // u to the right, v from the top of the page down; down and right are the directions along it
  FALL.at = (u, v, p, down, right) => { let G = FALL.grid, x = Math.min(13.999, Math.max(0, u * 14)), y = Math.min(19.999, Math.max(0, v * 20)), i = Math.floor(x), j = Math.floor(y); w(x - i, U), w(y - j, V), d(x - i, dU), d(y - j, dV); p.set(0, 0, 0), down && down.set(0, 0, 0), right && right.set(0, 0, 0);
    for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) { let q = (Math.min(20, Math.max(0, j + b - 1)) * 15 + Math.min(14, Math.max(0, i + a - 1))) * 3, k = U[a] * V[b]; p.x += G[q] * k, p.y += G[q + 1] * k, p.z += G[q + 2] * k; if (down) { let e = U[a] * dV[b], f = dU[a] * V[b]; down.x += G[q] * e, down.y += G[q + 1] * e, down.z += G[q + 2] * e, right.x += G[q] * f, right.y += G[q + 1] * f, right.z += G[q + 2] * f; } } return p; }; }
var paperAt = (u, v, p, a, b) => FALL.at(u, v, p, a, b);
/** a point of the sheet as it lies now, h metres off its face */
function onPaper(u, v, h) { let p = new Vector3(), a = new Vector3(), b = new Vector3(); if (!FALL.grid) return vec(0, .3, -3.5); paperAt(u, v, p, a, b); return p.addScaledVector(a.cross(b).normalize(), h); }

// ---------------------------------------------------------------- what the robin sees
// Her face, from as near as he stands: made in Blender from her own model (scripts/hardest-gift/face.py) with real
// eyelids, lashes and hair, and laid here over its true relief so that it has depth when he moves. Her eyelids are a
// row of pictures; the tears are drawn on the skin as they would run: they gather along the lower lid, spill at the
// inner corner when the eyes close, and slide down beside the nose, stopping and slipping, leaving the skin wet.
var CRY = { shut: [8, 9.7], one: 9.1, two: 10.9, stay: 14.9, nuzzle: [15.1, 16.1, 19.5, 20.7], fly: 21.8 };
var EYES = vec(-3.79, 1.36, .22);
function facePlate() {
  if (ending.face) return ending.face; let X = ending.facePics; if (!X) return null;
  let J = X.info, N = PHONE ? 72 : 120, k = Math.tan(MathUtils.degToRad(J.fov) / 2) * 2, D = X.depth, W = ([a, b, c]) => vec(b, c, a), cam = W([J.cam[0], J.cam[1], J.cam[2] - 1.5493]), ax = [0, 1, 2].map(c => W([J.rot[0][c], J.rot[1][c], J.rot[2][c]])), pos = [], uv = [], idx = [];
  let deep = (u, v) => { let x = MathUtils.clamp(u * 128 - .5, 0, 126.999), y = MathUtils.clamp(v * 128 - .5, 0, 126.999), i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, q = (m, n) => D[n * 128 + m] / 3e4; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { let u = i / N, v = j / N, d = deep(u, v), p = cam.clone().addScaledVector(ax[0], (u - .5) * k * d).addScaledVector(ax[1], (.5 - v) * k * d).addScaledVector(ax[2], -d); pos.push(p.x, p.y, p.z), uv.push(u, 1 - v); if (i < N && j < N) { let q = j * (N + 1) + i; idx.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); } }
  let g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)), g.setAttribute("uv", new Float32BufferAttribute(uv, 2)), g.setIndex(idx);
  let v2 = L => L.map(p => new Vector2(p[0], p[1])), U = { tA: { value: X.face }, tL: { value: X.lids }, uC: { value: 0 }, uT: { value: 0 }, uMm: { value: J.mm }, uWell: { value: new Vector2(0, 0) }, uRun: { value: new Vector2(0, 0) }, uP0: { value: v2(J.tears[0]) }, uP1: { value: v2(J.tears[1]) }, uL0: { value: v2(J.lids[0]) }, uL1: { value: v2(J.lids[1]) }, uGain: { value: 1.32 }, uCrop: { value: new Vector4(...J.crop) } };
  let m = new ShaderMaterial({ uniforms: U, transparent: !0, vertexShader: "varying vec2 vU; void main(){ vU = vec2(uv.x, 1. - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 vU; uniform sampler2D tA, tL; uniform float uC, uT, uMm, uGain; uniform vec2 uWell, uRun; uniform vec2 uP0[9], uP1[9], uL0[8], uL1[8]; uniform vec4 uCrop;
      float hs(float x){ return fract(sin(x * 91.7) * 4375.5); } float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(hs(i), hs(i + 1.), f); }
      vec3 lid(float k, vec2 q){ float c = mod(k, ${J.cols}.), r = floor(k / ${J.cols}.); vec2 s = clamp(q, .004, .996); return texture2D(tL, vec2((c + s.x) / ${J.cols}., (r + s.y) / ${J.rows}.)).rgb; }
      vec3 face(vec2 u, out float a){ vec4 c = texture2D(tA, u); a = c.a; vec3 o = c.rgb;
        vec2 q = vec2((u.x - uCrop.x) / (uCrop.y - uCrop.x), (u.y - (1. - uCrop.w)) / (uCrop.w - uCrop.z)); vec2 e = smoothstep(vec2(.0), vec2(.05, .09), q) * smoothstep(vec2(.0), vec2(.05, .09), 1. - q); float w = e.x * e.y * step(.001, uC);
        if (w > 0.) { float k = clamp(uC, 0., 1.) * ${J.frames - 1}., i = floor(k); vec3 l = mix(lid(i, q), lid(min(i + 1., ${J.frames - 1}.), q), k - i); o = mix(o, l, w); } return o; }
      void near(vec2 p, vec2 a, vec2 b, float i, inout float d, inout float s){ vec2 e = b - a; float t = clamp(dot(p - a, e) / dot(e, e), 0., 1.), x = length(p - a - e * t); if (x < d) { d = x; s = i + t; } }
      float water(vec2 p, int k){ float d = 9., s = 0.; if (k == 0) for (int i = 0; i < 8; i++) near(p, uP0[i], uP0[i + 1], float(i), d, s); else for (int i = 0; i < 8; i++) near(p, uP1[i], uP1[i + 1], float(i), d, s);
        float run = k == 0 ? uRun.x : uRun.y, well = k == 0 ? uWell.x : uWell.y, h = 0.; d /= uMm; s /= 8.; float L = 40.;
        if (run > 0.) { float wob = n1(s * 23. + float(k) * 7.), w = mix(1.05, .72, s) * (.75 + .5 * wob); h += (.15 + .07 * n1(s * 17. + 3.)) * (1. - .8 * smoothstep(run - .10, run, s)) * exp(-pow(d / w, 2.)) * smoothstep(run + .004, run - .05, s);
          float y = (s - run) * L; h += 1.25 * exp(-pow(d / (1.35 - .13 * clamp(-y, 0., 5.)), 2.) - (y > 0. ? pow(y / 1.25, 2.) : pow(y / 2.7, 2.))) * smoothstep(0., .02, run) * smoothstep(1.02, .9, run); }
        float e = 9., t = 0.; vec2 up = vec2(0., uC * .75 * uMm); if (k == 0) for (int i = 0; i < 7; i++) near(p + up, uL0[i], uL0[i + 1], float(i), e, t); else for (int i = 0; i < 7; i++) near(p + up, uL1[i], uL1[i + 1], float(i), e, t);
        e /= uMm; t /= 7.; float in_ = k == 0 ? t : 1. - t, left = well * (1. - .75 * smoothstep(0., .25, run)), th = .24 + .42 * left; h += (.10 + .50 * left) * exp(-pow(e / th, 2.)) * smoothstep(0., .08, t) * smoothstep(1., .92, t) * (1. - .55 * uC);
        // the drop itself, heavy near the inner corner, trembling before it goes
        h += 1.45 * left * left * exp(-pow((in_ - .84) / .13, 2.) - pow(e / (.80 + .45 * left + .03 * sin(uT * 9.)), 2.)); return h; }
      void main(){ vec2 u = vU; float a; int k = u.x < .5 * (uP0[0].x + uP1[0].x) ? 0 : 1; vec2 c = k == 0 ? uP0[3] : uP1[3];
        float h = 0.; vec2 g = vec2(0.); vec2 q = abs(u - c) / uMm; if (q.x < 28. && q.y < 34. && (uWell.x + uWell.y + uRun.x + uRun.y) > .001) { float o = .16 * uMm; h = water(u, k); if (h > .004) g = vec2(water(u + vec2(o, 0.), k) - h, water(u + vec2(0., o), k) - h) / .16; }
        vec3 col = face(u - g * .55 * uMm * min(1., h * 2.), a);
        if (h > .004) { vec3 n = normalize(vec3(-g, .85)); float wet = smoothstep(.01, .12, h), r = 1. - n.z;
          // water darkens the skin a little, bends what is under it, and gives back the window in one bright point
          col *= 1. - .07 * wet; col *= 1. - .26 * smoothstep(.2, .7, r) * max(0., .35 - n.y) * smoothstep(.12, .5, h); vec3 H = normalize(vec3(-.42, -.52, 1.15)); float s1 = pow(max(0., dot(n, H)), 210.) * smoothstep(.10, .5, h), s2 = pow(max(0., dot(n, normalize(vec3(.42, .55, 1.)))), 14.) * smoothstep(.2, .8, h), line = pow(max(0., dot(n, normalize(vec3(-.30, -.20, 1.2)))), 60.) * wet;
          float gl = smoothstep(.02, .3, h) * (.5 - .5 * n.x * 1.2 - .5 * n.y);
          col += vec3(.82, .92, 1.) * (1.5 * s1 + .17 * line + .062 * gl) + col * s2 * .75; }
        col = pow(col, vec3(1.16, 1.17, 1.17)) * uGain; gl_FragColor = vec4(col, smoothstep(.02, .9, a)); }` });
  let o = new Mesh(g, m); o.frustumCulled = !1, o.renderOrder = 3, o.position.copy(EYES), o.visible = !1, scene.add(o); return ending.face = { o, U, cam: cam.clone().add(EYES) };
}
/** how far a tear has come, t seconds after it lets go: it slips, waits, and slips again */
var slide = t => t <= 0 ? 0 : Math.min(1, .16 * smooth(t, 0, .5) + .10 * smooth(t, .7, 1.5) + .34 * smooth(t, 1.5, 2.3) + .08 * smooth(t, 2.4, 3.1) + .32 * smooth(t, 3.0, 4.1));
function birdScene(i, e) {
  let P = facePlate(), s = outside(), r = windows[0].cas, C = CRY, j = i - 7.4; bird.gone = !0, pov.walking = 0, s.G.visible = !0, s.sky.material.uniforms.uT.value = pov.T, ending.sun && (ending.sun.intensity = 2.9 * smooth(i, C.fly, C.fly + 1.2)), camera.near = i < 24 ? .012 : .03;
  r && (r.piv.rotation.y = 1.05 + .03 * Math.sin(pov.T * .9), r.gm.uniforms.uHoleOn.value = 1);
  if (!P) return { eye: vec(-4.1, 1.35, .22), look: EYES.clone(), fov: 40, raw: !0 };
  let B = P.cam.clone(), tall = camera.aspect < .9, calm = 1 - smoother(i, C.nuzzle[0], C.nuzzle[1]) * (1 - smoother(i, C.nuzzle[2], C.nuzzle[3]));
  if (i < C.fly + 2.2) {
    let blink = shutAt(i, 3.1, .16) * .9, U = P.U, shut = smoother(i, ...C.shut); P.o.visible = !0; U.uT.value = pov.T, U.uC.value = Math.max(blink, shut + .02 * Math.sin(i * 7) * smooth(shut, .9, 1) * (1 - smooth(i, 12, 13)));
    let press = 1 + .35 * smooth(shut, .2, .8); U.uWell.value.set(smoother(i, 1.4, 7.2) * (i < C.two ? press : 1), smoother(i, 1.0, 6.6) * press), U.uRun.value.set(slide(i - C.two), slide(i - C.one));
    // she breathes; the breath catches once
    P.o.position.copy(EYES).add(vec(0, .0011 * Math.sin(i * 1.25) + .0014 * smooth(i, 9.8, 10) * Math.exp(-Math.max(0, i - 10) * 3) * Math.sin(i * 40) * (i > 10 ? 1 : 0), 0));
  } else P.o.visible = !1;
  // her palm under him, seen from just above it: its heel and her wrist, then her sleeve
  let n = 1 - calm, ph = Math.max(0, i - C.nuzzle[1] + .25) / 1.72 * Math.PI * 2, rub = Math.sin(ph) * n, at = B.clone().add(vec(.052, -.0186 - .0190 * n, -.004)), body = EYES.clone().add(vec(.10, -.34, -.17));
  if (i < C.fly + 1.6) hand("R", "palm", "flat", at.clone().add(vec(0, .0004 * Math.sin(i * 1.25) + .0016 * Math.max(0, Math.sin(ph)) * n, 0)), vec(-.80, .10, .55).normalize(), vec(.10, 1, .02).normalize(), 1, 1, .3, CUPPED(i), { bend: .7, fore: .23, shoulder: body, elbow: body });
  let I = ending.palmF || (ending.feathers ? ending.palmF = makeFeather(zv, Cf) : null); if (I) { I.parent || scene.add(I), I.visible = i < C.fly + 1.6, I.scale.set(Cf * GIFTSIZE * .50, Cf * GIFTSIZE, Cf * GIFTSIZE), orientFeather(I, at.clone().add(vec(-.002, .0110, -.010)), vec(.12, .02, 1), vec(-.45, 1, .1)); }
  pov.sorrow = .45 - .12 * smooth(i, C.fly, C.fly + 2), pov.blur = i < 1.6 ? .5 * (1 - smooth(i, .3, 1.6)) : .34 * n;
  pov.lid = Math.max(1 - smooth(i, .15, .55), shutAt(i, .95, .14), shutAt(i, 6.1, .11), shutAt(i, 13.4, .12), n * (.30 + .16 * Math.cos(ph)), shutAt(i, 21, .12));
  let look0 = EYES.clone().add(vec(0, tall ? .004 : -.002, -.0105)), v;
  if (j < 14.4) {
    // robins hold still and then move all at once: small turns of the head
    let tilt = darts([[0, 0], [2.2, .10], [5.2, -.07], [10.2, .12], [12.6, .04], [14.4, 0], [20.9, -.10]], i, .16) * calm, side = darts([[0, 0], [2.2, .003], [5.2, -.003], [10.2, .002], [14.4, 0]], i, .16) * calm;
    let shiver = n * .0007 * Math.sin(i * 53), eye = B.clone().add(vec(.010 * n + shiver, -.0135 * n - .004 * Math.abs(rub) + .0003 * Math.sin(pov.T * 3.1) * calm, side + .0135 * rub)), heel = at.clone().add(vec(.030, .000, -.012 + .010 * rub)), look = look0.clone().add(vec(0, 0, side)).lerp(heel, smoother(n, 0, 1));
    // brushing: his head goes down on one side and is drawn along the skin, and back on the other
    v = { still: !0, eye, look, quat: lookQ(eye, look, vec(0, 1, tilt + .95 * Math.cos(ph - .5) * n).normalize()), fov: tall ? 36 - 1.6 * smooth(i, 1, 14) : 23.5 - 1 * smooth(i, 1, 14), raw: !0 }; if (n > .5) v.fov += 16 * smooth(n, .5, 1);
    pov.focus = n > .3 ? [.5, .5, .34, .8 * n] : [.5, tall ? .60 : .56, tall ? .33 : .40, .85];
    return v;
  }
  let u = vec(winX - .2, (win.y0 + win.y0 + (win.y1 - win.y0) * .68) / 2 + .1, winZs[0] + win.w / 4), ex = smooth(j, 17, 19.5); renderer.toneMappingExposure = (pov.ex0 || 1) * (1 + .10 * ex);
  if (j < 16) { let M = smoother(j, 14.4, 16); return { eye: B.clone().add(vec(0, .02 * M, 0)), look: look0.clone().lerp(u, M).add(vec(0, .1 * Math.sin(Math.PI * M), .15 * Math.sin(Math.PI * M))), fov: MathUtils.lerp(tall ? 34.4 : 22.5, 50, M), raw: !0 }; }
  poseHer("Opening", .15, vec(-4.12, 0, .42), -Math.PI / 2, null);
  casementOutside(smooth(j, 15.6, 17.4));
  let f = vec(winX - .25, 2.05, winZs[0] + .35), p = new CatmullRomCurve3([B.clone().add(vec(0, .02, 0)), vec(-4.3, 1.62, .55), vec(-4.95, 1.75, .62), u.clone().add(vec(-.1, 0, 0)), vec(-6.4, 2.15, .9), vec(-8.4, 2.6, 1.4), vec(-11, 3.2, 2.1), vec(-14.2, 3.9, 2.9)], !1, "centripetal"), b = smoother(j, 16, 26.6) ** .85, g = p.getPointAt(b), m = p.getPointAt(Math.min(1, b + .04)).add(vec(0, -.14 * smoother(j, 17.5, 19), 0)), x = smoother(j, 19.2, 21.6);
  return { eye: g.add(vec(0, .012 * Math.sin(pov.T * 9) * (1 - x * .6), 0)), look: m.clone().lerp(f, x).add(vec(0, 0, Math.sin(pov.T * 2.4) * .025)), fov: 50 - 6 * x, raw: !0 };
}
/** seen from outside, the open window's frame is old dark wood, not lit by the room */
function casementOutside(k) {
  let c = pov.move.casement; if (!c) return; ending.cas || (ending.cas = [], c.traverse(o => { if (!o.isMesh) return; let m = o.material; o.material = m.clone(), o.material.onBeforeCompile = m.onBeforeCompile, o.material.customProgramCacheKey = m.customProgramCacheKey, ending.cas.push([o.material, m.color.clone()]); }));
  ending.cas.forEach(([m, q]) => m.color.copy(q).multiplyScalar(1 - .76 * k));
}

// ---------------------------------------------------------------- the last letter, and the drawer
// Seconds: the first line, the second, the drawer drawn out, the feather laid in it, and the long look
var PEN = { a: [3.4, 11.9], b: [12.7, 17.1], out: [18.9, 21.2], lay: [20.9, 23.7], free: 24.0, look: 25.8 }, QUILL = SMALL ? .17 : .19;
function writeScene(i, e) {
  bird.gone = !0;
  let t = buildEnvelope2(), n = tableDrawer(), s = buildInk(); n && drawerPicture();
  let r = windows[0].cas; r && (r.piv.rotation.y = 1.05 + .03 * Math.sin(pov.T * .9), r.gm.uniforms.uHoleOn.value = 1);
  { let R = outside(); R.G.visible = i < 24, R.sky.material.uniforms.uT.value = pov.T; }
  let a = vec(-3.76, 1.13, .02); if (!t) return { eye: a, look: vec(-4.33, .74, .02), fov: 44 };
  let top = ending.topY ?? (ending.topY = Vv(-4.33, .02)), P = PEN;
  t.env.visible = !0, t.env.position.set(-4.335, top + 16e-4, .02), t.env.rotation.set(0, Math.PI / 2, 0), t.env.updateMatrixWorld(!0), s.visible = !0, s.position.set(-4.31, Vv(-4.31, -.29), -.29);
  let well = s.position.clone().add(vec(0, .05, 0)), px = (q, h) => kh(q[0] / 1024, q[1] / 690, h), plan = t.plan, l = i < P.b[0] - .3 ? 0 : 1, w = l ? P.b : P.a, u = MathUtils.clamp((i - w[0]) / (w[1] - w[0]), 0, 1), q = plan.at(l, u), arm = plan.arm(l, u);
  t.U.uR.value = i < P.a[0] ? 0 : i < P.b[0] ? Math.max(1e-4, (i - P.a[0]) / (P.a[1] - P.a[0])) : 1 + Math.max(1e-4, (i - P.b[0]) / (P.b[1] - P.b[0]));
  // where the nib is: on the very stroke, or lifted between two; the ink, the line's end and its next beginning
  let nib = px(q, .0004 + .0075 * q[2]), hold = px(arm, .0008), first = px(plan.at(0, 0), .014), over = null;
  if (i < P.a[0]) { let c = i < 1.9 ? kh(.85, .45, .05).lerp(well.clone().add(vec(0, .06, 0)), smoother(i, .7, 1.7)) : i < 2.7 ? well.clone().add(vec(0, .06 - .066 * Math.sin(Math.PI * smoother(i, 1.8, 2.7)), 0)) : well.clone().add(vec(0, .06, 0)).lerp(px(plan.at(0, 0), 0), smoother(i, 2.6, P.a[0])).add(vec(0, .03 * Math.sin(Math.PI * smoother(i, 2.6, P.a[0])), 0)); nib = c, hold = c.clone(); }
  else if (i > P.a[1] && i < P.b[0]) { let k = smoother(i, P.a[1], P.b[0]), c = px(plan.at(0, 1), 0).lerp(px(plan.at(1, 0), 0), k); c.y += .016 * Math.sin(Math.PI * k), nib = c, hold = px(plan.arm(0, 1), 0).lerp(px(plan.arm(1, 0), 0), k), hold.y += .012 * Math.sin(Math.PI * k); }
  else if (i > P.b[1]) { let k = smoother(i, P.b[1], P.b[1] + 1.2); nib = nib.clone().add(vec(.02, .05, -.03).multiplyScalar(k)), hold = hold.clone().add(vec(.02, .05, -.03).multiplyScalar(k)); }
  // the shaft rests in her fingers; the nib is moved by them, so the plume above answers every stroke
  let lean = vec(.30, .70, -.64).normalize(), GR = .041, grip = hold.clone().addScaledVector(lean, GR), dir = grip.clone().sub(nib).normalize();
  let m = smoother(i, ...P.out) * .33; n && slideTableDrawer(m);
  n && i > P.out[0] - .9 && i < P.out[1] + 1.4 && hand("L", "pinch", "pinch", n.knob.clone().add(vec(m + .006, .004, 0)), vec(-.86, -.46, -.20).normalize(), vec(-.45, -.95, -.2).normalize(), smoother(i, P.out[0] - .9, P.out[0]) * (1 - smoother(i, P.out[1] + .2, P.out[1] + 1.3)), smoother(i, P.out[0] - .3, P.out[0]) * (1 - smoother(i, P.out[1], P.out[1] + .3)), .5);
  let S = n ? vec((n.b.min.x + n.b.max.x) / 2 + m, n.floorY, (n.b.min.z + n.b.max.z) / 2) : t.env.position.clone(), pic = ending.pic, laidIn = smooth(i, P.free + .42, P.free + .62);
  pic && (pic.U.uHero.value = laidIn, pic.U.uT.value = pov.T, pic.U.uDim.value = 1, pic.U.uExp.value = renderer.toneMappingExposure);
  grade.uniforms.uEase.value = smooth(i, P.look, P.look + 3);
  // the sides of the drawer sink into the same dark as in the last shot
  if (n) { let k = 1 - .9 * smooth(i, P.look + .2, P.look + 3.2); n.o.traverse(o => { let m = o.material; o.isMesh && m.color && (m.userData.c0 ||= m.color.clone(), m.color.copy(m.userData.c0).multiplyScalar(k)); }); }
  let x = ending.quill || (ending.quill = makeFeather(zv, QUILL));
  if (x) {
    x.parent || scene.add(x), x.visible = laidIn < .999, x.material.opacity = laidIn < .5 ? 1 : 2 - 2 * laidIn; let A = nib, E = dir, N = vec(.2, .3, 1), Lk = 0;
    if (i > P.lay[0] && n) {
      // carried over the drawer, well above its sides; let down from above; let go a little over the others, and it settles by itself
      let rest = heroPlace(n, m), k = smoother(i, P.lay[0], P.lay[0] + 1.5), dn = smoother(i, P.lay[0] + 1.0, P.lay[1]), t = Math.max(0, i - P.free), fall = 1 - Math.min(1, (t / .42) ** 2), over = rest.at.clone().add(vec(0, .15, 0));
      let mid = nib.clone().lerp(over, .45).add(vec(.03, .10, 0)); A = nib.clone().lerp(mid, k).lerp(mid.lerp(over, k), k), A.lerp(rest.at.clone().add(vec(0, .020 * fall, 0)), dn), Lk = Math.max(k * .75, dn);
      let q = smoother(i, P.lay[0] + .3, P.lay[1] - .1), air = Math.sin(Math.min(1, t / .42) * Math.PI) * .05; E = dir.clone().lerp(rest.dir, q).add(vec(0, .10 * (1 - fall * 0) * dn * fall + .5 * q * (1 - q) + air, 0)).normalize(), N = N.lerp(vec(.05 * air, 1, 0), q);
      let H = pic && pic.uv(A), T2 = pic && pic.uv(A.clone().addScaledVector(E, QUILL)); if (pic) { let up = Math.max(0, A.y - rest.at.y); pic.U.uSh.value.set(H.x, H.y, T2.x, T2.y), pic.U.uShK.value.set(up, smoother(i, P.lay[0] + .5, P.lay[1]) * (1 - laidIn), smoother(i, P.lay[0] + .8, P.lay[1]) * (1 - smoother(i, P.free, P.free + 1.2))); }
    }
    x.scale.setScalar(QUILL), orientFeather(x, A, E, N);
    let dv = (q[1] - arm[1]) / 690 * .155, dh = (q[0] - arm[0]) / 1024 * .23, f = Math.max(0, 1 - Lk * 3), fl = MathUtils.clamp(-dv * 2200, -9, 9) * f, sd = MathUtils.clamp(dh * 900, -5, 5) * f, off = smoother(i, P.free - .12, P.free + .25);
    // in the drawer the hand hangs from above, fingers down: it never comes near the sides
    let gp = i < P.free ? A.clone().addScaledVector(E, GR) : (n ? heroPlace(n, m).at.clone().add(vec(0, .020, 0)).addScaledVector(heroPlace(n, m).dir, GR) : A.clone()), rise = smoother(i, P.free + .1, P.free + 1.2);
    if (i < P.free + 1.25) hand("R", "pinch", "pinch", gp.add(vec(.05, .15, -.03).multiplyScalar(rise)), vec(.62, .60, -.36).normalize().lerp(vec(.74, .62, -.24).normalize(), Lk).negate().add(vec(-.25 * (1 - Lk), -.1, 0)).normalize(), vec(-.1, -1.6, .6).normalize().lerp(vec(.30, -1.1, .42).normalize(), Lk).normalize(), smoother(i, .1, .8) * (1 - smoother(i, P.free + .5, P.free + 1.25)), 1 - off * .8, .45, { index: [30 - fl, 42 + fl * 1.3, 24 + sd], ...{ middle: [38 - fl * .8, 50 + fl, 30], ring: [43 - fl * .6, 54 + fl * .5, 34], pinky: [49, 58, 36] }, thumb: [32 + fl * .5, 18 - fl * .7, 26] }, Lk > .02 ? { bend: .4, elbow: gp.clone().add(vec(.245, .215, -.10)) } : { bend: .4 });
  }
  let M = t.env.position, tall = camera.aspect < .9, wd = l ? .55 : .5, foll = nib.z * .35 + M.z * .65, y = tall ? vec(.17, .36, .02) : vec(.185, .27, .02), v;
  if (i < P.look) {
    v = track([[0, a.toArray(), [M.x, M.y, M.z], 46], [1.6, a.toArray(), [M.x + .01, M.y, M.z - .08], 42], [3.4, M.clone().add(y).toArray(), [M.x, M.y, M.z], 38], [11.9, M.clone().add(y).add(vec(-.012, -.03, 0)).toArray(), [M.x, M.y, M.z], 33], [17.1, M.clone().add(y).add(vec(-.016, -.05, 0)).toArray(), [M.x + .004, M.y, M.z], 31], [18.4, M.clone().add(y).toArray(), [M.x, M.y, M.z], 36], [21.6, S.clone().add(vec(.15, .44, .02)).toArray(), [S.x, S.y, S.z], 46], [25.8, S.clone().add(vec(.10, .42, .01)).toArray(), [S.x - .004, S.y, S.z], 44]], i);
    let k = smooth(i, 3, 4.4) * (1 - smooth(i, 17.4, 19)); v.look.z = MathUtils.lerp(v.look.z, foll, k), v.eye.z = MathUtils.lerp(v.eye.z, foll, k * .6), i > 2.6 && i < 18.6 && (pov.focus = [.5, .5, tall ? .3 : .24, .5 * k]);
  } else {
    // the last shot: the camera sinks to the very place the picture was taken from, and the picture takes over
    let k = smoother(i, P.look, P.look + 3.9), w0 = { eye: S.clone().add(vec(.10, .42, .01)), look: vec(S.x - .004, S.y, S.z) }, e1 = n ? inDrawer(n, m, ...LAST.at) : w0.eye, l1 = n ? inDrawer(n, m, ...LAST.to) : w0.look, asp = camera.aspect, hw = 18 / LAST.lens, half = asp * LAST.asp > 1 ? hw / asp : hw * LAST.asp;
    let f0 = tall ? l_(44) : 44; v = { eye: w0.eye.lerp(e1, k), look: w0.look.lerp(l1, k), fov: MathUtils.lerp(f0, 2 * Math.atan(half) * 180 / Math.PI, k), raw: !0, still: i > P.look + 1.5 };
    let q = lastShot(); if (q) { let on = smooth(i, P.look + 3.3, P.look + 5.4), a = asp * LAST.asp; q.k = on, q.U.uK.value = on, q.U.uT.value = pov.T, q.U.uFit.value.set(a > 1 ? 1 : a, a > 1 ? 1 / a : 1), q.U.uZ.value = 1 + .055 * (1 - Math.exp(-Math.max(0, i - P.look - 4.4) / 16)), q.U.uOn.value = smooth(i, 31, 34.5); }
  }
  if (!v.raw) { let z = v.fov; v.fov = tall ? l_(z) : z, v.raw = !0; }
  return pov.lid = i < 1.4 ? Math.max(0, 1 - smooth(i, .1, 1.3)) : 0, v;
}
/** the inside of the table drawer: feathers grown barb by barb and lit in Blender (scripts/hardest-gift/feathers.py).
    Here their soft edges stir: a second picture says how loose each point is and which way its barbs run. */
function drawerPicture() {
  if (ending.pic || !ending.pics) return ending.pic; let n = ending.td, X = ending.pics, W = n.b.max.z - n.b.min.z - .026, H = n.b.max.x - n.b.min.x - .034;
  let U = { tA: { value: X.drawer }, tB: { value: X.hero }, tF: { value: X.flow }, uT: { value: 0 }, uHero: { value: 0 }, uDim: { value: 1 }, uGain: { value: 1 }, uExp: { value: 1.3 }, uSh: { value: new Vector4(0, 0, 0, 0) }, uShK: { value: vec(0, 0, 0) } };
  let m = new ShaderMaterial({ uniforms: U, vertexShader: "varying vec2 vU; varying vec3 vV; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `varying vec2 vU; varying vec3 vV; uniform sampler2D tA, tB, tF; uniform float uT, uHero, uDim, uGain, uExp; uniform vec4 uSh; uniform vec3 uShK;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec2 par = -vV.zx * vec2(-1., -1.) / max(vV.y, .05);
        #define UP(p) vec2((p).x, 1. - (p).y)
        vec4 fl = texture2D(tF, UP(vU)); vec2 barb = (fl.gb - .5) * 2.; float loose = fl.r;
        // a breath of air crosses the drawer; what is loose follows it, each barb a little after its neighbour
        float gust = n(vU * 2.2 + vec2(uT * .22, -uT * .13)), quick = sin(uT * 2.3 + dot(vU, vec2(38., 23.)) + 5. * n(vU * 9.)) + .55 * sin(uT * 4.1 + dot(vU, vec2(-61., 47.)));
        vec2 side = vec2(-barb.y, barb.x), off = (side * (.35 + quick * .65) + barb * .3 * sin(uT * 1.1 + vU.x * 9.)) * loose * (.15 + 1.25 * gust * gust) * .0016;
        vec2 p = vU - off + par * fl.a * .0; vec3 c = mix(texture2D(tA, UP(p)).rgb, texture2D(tB, UP(p)).rgb, uHero);
        // the shadow of the feather coming down, and of her hand over it: wide and faint from high up, close and dark as they arrive
        { vec2 a = uSh.xy, b = uSh.zw - a, o = vec2(.022, -.014) * (.4 + uShK.x * 40.); vec2 w = p - o - a; float t = clamp(dot(w, b) / max(dot(b, b), 1e-4), 0., 1.), d = length(w - b * t), soft = .010 + uShK.x * .55;
          c *= 1. - .62 * uShK.y * smoothstep(.030 + soft, .004, d) / (1. + uShK.x * 14.); vec2 g = (p - a - b * .18 - vec2(.035, -.05)) * vec2(1., .8); c *= 1. - .55 * uShK.z * exp(-dot(g, g) / (.010 + uShK.x * .12)); }
        // the day outside: a cloud, and then the light again
        float cloud = n(vU * 1.1 + vec2(uT * .05, uT * .03)) * .6 + .4 * n(vU * 2.3 - uT * .04); c *= mix(vec3(.90, .93, .97), vec3(1.05, 1.03, 1.), smoothstep(.22, .72, cloud));
        c = clamp(c * uGain * uDim, 0., .86); vec3 a_ = 2.43 * c - 2.51, b_ = .59 * c - .03; gl_FragColor = vec4((-b_ - sqrt(max(b_ * b_ - .56 * a_ * c, 0.))) / (2. * a_) * 1.2 / uExp, 1.); }` });
  let g = new PlaneGeometry(W, H); g.rotateX(-Math.PI / 2), g.rotateY(Math.PI / 2); let o = new Mesh(g, m), at = n.o.position.clone(); n.o.position.copy(n.home), n.o.updateMatrixWorld(!0), o.position.set((n.b.min.x + n.b.max.x) / 2 - .003, n.floorY + .011, (n.b.min.z + n.b.max.z) / 2), scene.add(o), n.o.attach(o), n.o.position.copy(at), n.o.updateMatrixWorld(!0);
  // dust in the light above the drawer
  let N = PHONE ? 34 : 70, P = new Float32Array(N * 3).map(() => Math.random()), d = new BufferGeometry(); d.setAttribute("position", new Float32BufferAttribute(P, 3)); let dust = new Points(d, new ShaderMaterial({ uniforms: { uT: U.uT }, transparent: !0, depthWrite: !1, blending: AdditiveBlending, vertexShader: "uniform float uT; varying float vA; void main(){ vec3 p = fract(position + vec3(.013, .009, -.011) * uT + .02 * sin(uT * .3 + position.yzx * 40.)); vA = smoothstep(0., .2, p.y) * smoothstep(1., .7, p.y) * (.4 + .6 * fract(position.x * 91.)); vec4 v = modelViewMatrix * vec4((p - vec3(.5, 0., .5)) * vec3(.42, .24, .42), 1.); gl_Position = projectionMatrix * v; gl_PointSize = (1.2 + 2.2 * fract(position.z * 57.)) * .55 / -v.z; }", fragmentShader: "varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .93, .8) * .5 * vA * smoothstep(1., .1, d), 1.); }" })); dust.frustumCulled = !1, dust.position.copy(o.position), o.parent.worldToLocal(dust.position), o.parent.add(dust);
  return ending.pic = { o, U, W, H, uv: p => { let q = o.worldToLocal(p.clone()); return { x: .5 - q.z / W, y: .5 - q.x / H }; } };
}
/** the place of the robin's feather in that picture: where its quill ends, and which way it points (centimetres in the drawer, from scene.py) */
var LAID = SMALL ? { a: [-6.62, -11.2], b: [7.02, -2.0] } : { a: [-8.32, -8.62], b: [9.52, -4.18] };
function inDrawer(n, m, x, y, z = 0) { let p = ending.pic, W = p ? p.W : .36, H = p ? p.H : .37; return vec((n.b.min.x + n.b.max.x) / 2 - .003 + m - y / 36.2 * H, n.floorY + .011 + z / 100, (n.b.min.z + n.b.max.z) / 2 - x / 36.2 * W); }
function heroPlace(n, m) { let a = inDrawer(n, m, ...LAID.a, .3), b = inDrawer(n, m, ...LAID.b, .3); return { at: a, dir: b.sub(a).normalize() }; }
/** the last shot: a picture of its own (his feathers in the drawer, scripts/hardest-gift/last-shot), drawn straight on the screen, so that it is sharp
    and light to show. The camera has come to the very place it was taken from; the loose edges stir a little, and it comes slowly nearer. */
var LAST = { at: SMALL ? [0, -17, 50] : [0, -30, 35], to: SMALL ? [0, -.4, 0] : [0, .7, 0], lens: SMALL ? 112 : 44.5, asp: SMALL ? 19.5 / 9 : 9 / 16 };
function lastShot() {
  if (ending.last || !ending.pics) return ending.last;
  let U = { tP: { value: ending.pics.last }, tF: { value: ending.pics.lastFlow }, uT: { value: 0 }, uK: { value: 0 }, uZ: { value: 1 }, uFit: { value: new Vector2(1, 1) }, uOn: { value: 0 } };
  let m = new ShaderMaterial({ uniforms: U, transparent: !0, depthTest: !1, depthWrite: !1, vertexShader: "varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }",
    fragmentShader: `varying vec2 vU; uniform sampler2D tP, tF; uniform float uT, uK, uZ, uOn; uniform vec2 uFit;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      #define UP(p) vec2((p).x, 1. - (p).y)
      void main(){
        vec2 c0 = vec2(.5, .44), u = (vU - .5) * uFit + .5; u = (u - c0) / uZ + c0; vec2 A = uFit.x > 0. ? vec2(${SMALL ? "1., .4615" : "1., 1.7778"}) : vec2(1.);
        // a breath of air: only the loose ends answer it, each strand a little after its neighbour
        vec3 f = texture2D(tF, UP(u)).rgb; vec2 barb = (f.gb - .5) * 2.; float air = n(u * 2.1 + vec2(uT * .16, -uT * .10)), q = sin(uT * 1.7 + dot(u, vec2(41., 27.)) + 4. * n(u * 11.)) * .65 + .35 * sin(uT * 3.1 + dot(u, vec2(-73., 58.)));
        vec2 off = vec2(-barb.y, barb.x) * A * (.25 + q) * f.r * (.25 + air * air) * .00115; vec3 c = texture2D(tP, UP(u - off)).rgb;
        float cloud = n(vU * 1.1 + vec2(uT * .045, uT * .03)); c *= mix(vec3(.86, .89, .94), vec3(1.08, 1.06, 1.02), smoothstep(.15, .85, cloud));
        c *= 1. - uOn * .30 * smoothstep(.95, .55, vU.y) * smoothstep(.38, .62, vU.y); vec2 v = vU - .5; c *= 1. - .55 * dot(v, v);
        c *= 1. + (h(vU * 917. + fract(uT)) - .5) * .05; gl_FragColor = vec4(max(c, 0.), uK);
        #include <colorspace_fragment>
      }` });
  let S = new Scene(), o = new Mesh(new PlaneGeometry(1, 1), m); o.frustumCulled = !1, S.add(o); return ending.last = { S, U, cam: new Camera(), k: 0 };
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
  her: loadHer,
  // her face for the robin's eyes
  face: async () => { let t = (n, d) => picture(`./tex${SMALL}/${n}.ktx2`, !1, d), [face, lids, info, depth] = await Promise.all([t("face"), t("lids"), fetch("./models/face.json").then(r => r.json()), fetch("./models/face-depth.bin").then(r => r.arrayBuffer())]); for (let x of [face, lids]) x.anisotropy = 1, film.warm && await quiet(1500), renderer.initTexture(x), await frameGap(); ending.facePics = { face, lids, info, depth: new Uint16Array(depth) }; let p = facePlate(); p.o.visible = !0, await settle(p.o), p.o.visible = !1; }
};
var need = n => parts[n] || (parts[n] = PART[n]().then(o => o && o.traverse ? settle(o) : 0).catch(e => console.warn(n, e)));
async function fillIn() {
  await need("robin"), await need("hands");
  for (let n of ["outside", "feathers", "face", "her"]) await quiet(12000), await need(n);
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
  S2(), await Promise.all([loadBaked(), letterReady, fetch("./models/letter-fall.bin").then(r => r.arrayBuffer()).then(b => FALL.data = new Int16Array(b))]);
  buildProps(), letterWet(), G2(), pov.ready = !0;
}

// ---------------------------------------------------------------- entering a scene
/** saffron by day; at night the shadows of the dress stay warm (the blue of the night would turn them olive) */
function dressLight(m, e) { let n = e.tod === "night"; m.color.set(14258218), n && (m.color.g *= .74, m.color.b *= .5), m.emissive.setRGB(.34, .115, .022).multiplyScalar(n ? Math.max(.26, (e.skinWarm || 0) * .8) : 0); }
async function enterBeat(i) {
  film.loading = !0, film.cur = i;
  let e = beats[i];
  await povReady, await Promise.all((e.needs || []).map(need)), pov.i = i, pov.beat = e, pov.cam = null, pov.T = pov.T || 0, pour.want = 0, e.id === "tea" && (pour.done = !1);
  film.ui && (film.ui.hint.firstChild.textContent = PHONE ? "Swipe up" : "Scroll"), setTime(e.tod), liveLights(e.tod, e.warm, e.warmI);
  if (pov.hands) for (let s of ["R", "L"]) pov.hands[s].anchor.traverse(r => {
    if (!r.isMesh) return; if (r.userData.sleeve) return dressLight(r.material, e);
    let a = r.material; !a.emissiveMap && a.map && (a.emissiveMap = a.map, a.needsUpdate = !0), a.emissive.setRGB(.5, .22, .08).multiplyScalar(e.skinWarm || 0), a.color.setScalar(e.tod === "day" ? .74 : 1);
  });
  pov.hold = [], bird.ov = null, bird.gone = !1, pour.active = !1, pov.sorrow = 0, pov.focus = null, pov.lid = 0, pov.blur = 0, pov.wet = 0, pov.walking = 0, pov.steamOn = 0, pov.fireBoost = 1, pov.fireLow = 0, ending.out && (ending.out.G.visible = !1), ending.sun && (ending.sun.intensity = e.id === "birdpov" ? 2.4 : 0, ending.dl.intensity = 0);
  { let s = windows[0].cas; s.piv.rotation.y = 0, s.gm.uniforms.uHoleOn.value = 0; }
  her.root && (her.root.visible = !1), ending.face && (ending.face.o.visible = !1), camera.near !== .03 && (camera.near = .03, camera.updateProjectionMatrix()), ending.cas && casementOutside(0), ending.env2 && (ending.env2.env.visible = !1), ending.ink && (ending.ink.visible = !1), ending.quill && (ending.quill.visible = !1), ending.palmF && (ending.palmF.visible = !1), ending.td && slideTableDrawer(0);
  let t = pov.p, n = beats.findIndex(s => s.letter); pov.ex0 = renderer.toneMappingExposure;
  t.tea.visible = e.id === "win" ? !1 : !1, t.stream.visible = !1, t.steam.forEach(s => s.visible = !1), t.pot && (t.pot.piv.position.copy(t.pot.c), t.pot.piv.quaternion.setFromAxisAngle(vec(0, 1, 0), POT_REST)), t.drawer && (t.drawer.o.position.copy(t.drawer.home), t.drawer.o.traverse(s => { s.isMesh && (s.material = e.drawer ? s.userData.live : s.userData.baked); })), t.door && (t.door.piv.rotation.y = /^(birdpov|write)$/.test(e.id) ? 2.66 : 0);
  { let on = /^(sofa|warm|pick|read)$/.test(e.id); t.lap && (t.lap.visible = on, dressLight(t.lap.material, e), t.lap.material.emissive.multiplyScalar(1.7)), t.throw && t.throw.forEach(o => o.visible = !on); }
  letterSheet.mesh.visible = !!e.letter, t.env.visible = !1, t.envFlap.rotation.x = 0, t.flames2.forEach(s => s.visible = !1), t.embers.forEach(s => s.visible = !1), t.smoke.forEach(s => s.visible = !1), t.ash.forEach(s => s.visible = !1), t.sheet.visible = !1, t.paperLight.intensity = 0, t.drop.visible = !1;
  jf.drops.value.forEach((s, r) => s.set(wc[r][0], wc[r][1], e.letter ? wc[r][2] : i > n ? -100 : 1e9, wc[r][3]));
  // the record plays on the first evening until she has shut the drawer, and all through the second one by the fire
  if (e.song) (!sound.songOn() || sound.songCue() !== e.songAt || e.id === "record" || e.id === "sofa") && sound.startSong(e.songAt); else sound.songOn() && setTimeout(() => { beats[film.cur].song || sound.stopSong(); }, 2600);
  film.loading = !1;
}
function runPov(i) {
  ending.out && ending.out.G.visible && ending.out.vines.userData.update(i);
  let e = pov.beat; if (!e || !pov.ready || film.loading) return;
  let t = pov.local, n; pov.T = i, pov.hw = {}, pov.lastDt = Math.min(.1, Math.max(0, i - (pov.lastT ?? i))), pov.lastT = i;
  if (pov.p.ballT && (pov.p.ballT.value = i), e.letter) n = readLetter(t, vec(-.15, pov.p.sitY + .72, -1.42)); else n = e.run(t, pov.p);
  e.id !== "lapse" && e.id !== "nextLapse" && windowSky((tod.night ? NIGHT : DAY).phase + t * 2e-5, (tod.night ? NIGHT : DAY).cover, i * .004);
  let s = pov.walking || 0, r = i * 3.4;
  pov.lookDir = n.look.clone().sub(n.eye).normalize(), pov.prone = !!e.letter, placeHands(n.eye);
  let a = n.eye.clone().add(vec(0, Math.sin(i * 1.55) * (n.still ? 0 : .004) + s * (Math.abs(Math.sin(r)) * .022 - .011), 0)), o = vec(Math.sin(i * .37) * .012 + Math.sin(i * 1.1) * .004, Math.sin(i * .53) * .008, 0).multiplyScalar(n.still ? 0 : e.letter ? .2 : 1), c = n.look.clone().add(o), snap = !pov.cam || window.__still;
  if (snap) pov.cam = { e: a.clone(), l: c.clone(), q: n.quat && n.quat.clone() }; else pov.cam.e.lerp(a, 1 - Math.exp(-pov.lastDt * 7)), pov.cam.l.lerp(c, 1 - Math.exp(-pov.lastDt * 4.5)), n.quat && pov.cam.q.slerp(n.quat, 1 - Math.exp(-pov.lastDt * 6));
  camera.position.copy(pov.cam.e), n.quat ? camera.quaternion.copy(pov.cam.q) : camera.lookAt(pov.cam.l), s > 0 && camera.rotateZ(Math.sin(r * .5) * .014 * s);
  n.raw ? Math.abs(camera.fov - n.fov) > .001 && (camera.fov = n.fov, camera.updateProjectionMatrix()) : Hh(n.fov);
  let D = window.__dbg; D && (camera.position.set(...D.pos), camera.up.set(0, 1, 0), camera.lookAt(...D.tgt), camera.fov = D.fov || 40, camera.updateProjectionMatrix());
  camera.updateMatrixWorld(!0), pov.hold = [];
  let U = grade.uniforms; e.id !== "write" && (U.uEase.value = 0); U.uWet.value = pov.wet, U.uSorrow.value = pov.sorrow || 0, U.uBlur.value = pov.blur || 0, U.uAsp.value = camera.aspect, pov.focus && !D ? U.uFocus.value.set(...pov.focus) : U.uFocus.value.w = 0;
  pov.p.steam.forEach((d, u) => {
    let f = pov.steamOn || 0; if (d.visible = f > .01, !d.visible) return;
    let p = pov.steamAt, L = pov.p.steam.length, b = (i * .11 + u / L) % 1, w = u * 2.4;
    d.position.set(p.x + Math.sin(w + i * .5 + b * 3) * .011 * (.4 + b * 2), p.y + .004 + b * .15, p.z + Math.cos(w * 1.3 + i * .42 + b * 2.4) * .009 * (.4 + b * 2)), d.scale.set(.03 + b * .05, .05 + b * .1, 1), d.material.rotation = Math.sin(w + i * .3) * .5, d.material.opacity = f * .1 * Math.sin(Math.PI * Math.min(1, b * 1.15)) ** 1.3;
  });
  // the record turns while the song plays
  let disc = pov.move.disc; disc && e.song && (disc.rotation.y -= pov.lastDt * 4.6);
}

// ---------------------------------------------------------------- the film: one swipe plays to the next resting place
var pour = { active: !1, want: 0, tilt: 0, fill: 0, head: 0, tail: 0, done: !1, snd: 0, lastT: null },
  film = { on: !1, G: 0, cur: -1, loading: !1, starts: [], intro: 2.4, outro: 1, lastT: 0, ui: null, target: 0, idle: 0, stops: [0], warm: !1 };
{
  let i = film.intro; for (let e of beats) film.starts.push(i), i += e.dur;
  film.end = i, film.total = i + film.outro, beats.forEach((b, e) => { for (let n of b.stops || []) film.stops.push(film.starts[e] + n); }), film.stops.push(film.total);
}
var soundCues = [["record", 0, "", 0], ["drawerShut", 1.4, "drawer", .5], ["drawerShut", 8.3, "drawer", .36, 1.6, .92], ["wake", 1, "yawn", .5], ["win", .1, "steps", .32, 4], ["win", 5.2, "sit", .3], ...KNOCKS.map((k, n) => ["win", k, "knock" + (1 + n % 4), n < 3 ? .5 : .72]), ["drawer", 1.4, "drawer", .6], ["sofa", .4, "sit", .3], ["sofa", 4.4, "paper", .24], ["pick", .7, "paper", .28], ["read", .3, "paper", .3], ["read", 26.3, "sob", .3, 7.6], ["place", 5.9, "paper", .32], ["place", 7.9, "paper", .14], ["burn", 1.4, "burn", .55, 13.6], ["burn", 13.2, "burn", .42, 14, .9], ["cage2", 4.4, "steps", .3, 6.2], ["cage2", 19.05, "tap", .4, 0, 1.6], ["cage2", 23.05, "wings", .22, .7], ["cage2", 30.9, "wings", .3, .8], ["cage2", 37.3, "winopen", .55], ["cage2", 37.7, "wind", .18, 12], ["birdpov", 9.9, "sob", .10, 1.6], ["birdpov", 16.1, "wings", .06, 1.2, .6], ["birdpov", 17.9, "wings", .06, 1.2, .6], ["birdpov", 23.4, "wings", .55], ["birdpov", 25.9, "wind", .32, 8.5], ["write", .4, "wind", .12, 20], ["write", 2.3, "tap", .16, 0, 2.2], ["write", 3.4, "quill", .5, 8.4], ["write", 12.7, "quill", .5, 4.4], ["write", 18.9, "drawer", .45], ["write", 26, "wind", .10, 20]], cueList = null, lastCue = 0, nextChirp = 0;
function soundTick(i, e, t) {
  if (!sound.audio.ctx) return;
  cueList || (cueList = [], beats.forEach((l, h) => { for (let [d, u, f, p, b, g] of soundCues) d === l.id && f && cueList.push([film.starts[h] + u, f, p, b, g]); }));
  if (t > lastCue && t - lastCue < 1.5) for (let [l, h, d, u, f] of cueList) l > lastCue && l <= t && sound.play(h, d, u || void 0, f || 1);
  lastCue = t;
  let b = beats[i], r = b ? b.id : "", ph = r === "lapse" || r === "nextLapse" ? 1 - tod.night : 0, still = film.idle > 0;
  sound.loop("fire", { record: .34, drawerShut: .1, drawer: .12, sofa: .42, warm: .55, pick: .45, read: .4, place: .62, burn: .85 }[r] || 0);
  sound.loop("cage", r === "win" ? .34 : r === "cage2" && e < 19 ? .08 : 0, .3), sound.loop("birds", { lapse: .2 * ph, wake: .22, tea: .1, win: .05, nextLapse: .26 * ph, cage2: .2 + .15 * Math.min(1, Math.max(0, e - 37)), birdpov: e > 24 ? .32 : .16, write: e > 26 ? .12 : .22 }[r] || 0);
  sound.loop("tea", r === "tea" ? pour.snd : 0, .1), sound.songLevel(b && b.song ? b.song * (r === "record" ? smooth(e, 0, 2.5) * .55 + .45 * smooth(e, 6, 11) : 1) : 0, r === "drawerShut" ? 2600 : r === "burn" ? 2300 : 6800);
  // rubbing: a stroke of sound for each stroke of the palms
  if (r === "warm" && e > 1.3 && e < 5.4) { rubAt || (rubAt = pov.T, sound.play("rub", .3, 4.2)); } else rubAt = 0;
  if (r === "win" && pov.T > nextChirp) nextChirp = pov.T + .5 + Math.random() * 1.3, sound.chirp(Math.random() < .8 ? "tic" : "seep", .085);
}
var rubAt = 0;
function step(i) {
  if (sound.unlock(), film.lockTo && film.G < film.lockTo) return;
  // until the cup is full, a swipe forward is a swipe that pours
  if (i > 0 && teaWaits()) return tip(.36);
  let e = film.stops;
  if (i > 0) { if (film.target - film.G > .6) return; let n = e.find(n => n > film.target + .001); film.target = n ?? e[e.length - 1]; }
  else { let b = e.filter(n => n < film.G - .3); film.target = b.length ? b[b.length - 1] : 0; }
}
/** she has come to the teapot, or is on her way to it, and the cup is not full yet */
function teaWaits() { let k = beats.findIndex(b => b.id === "tea"), g = film.starts[k] + beats[k].stops[0]; return !pour.done && film.cur === k && !film.loading && film.G > film.starts[k] + .3 && film.G <= g + .06 && film.target >= g - .001 && film.target < g + .02; }
var tip = a => { sound.unlock(), film.idle = 0, pour.want = Math.min(1, Math.max(pour.want, pour.fill) + a), pour.want > .96 && (pour.want = 1); };
/** straight to the next scene */
function skip() {
  if (!film.warm) return; sound.unlock(); let k = film.starts.findIndex(s => s > film.G + .01), g = k < 0 ? film.end : film.starts[k]; pour.active = !1, pour.want = 0; film.G = g + .001, film.target = film.stops.find(n => n > g) ?? film.total, film.lockTo = 0;
}
var ss = (i, e, t) => { let n = Math.min(1, Math.max(0, (i - e) / (t - e))); return n * n * (3 - 2 * n); };
function filmUi() {
  if (film.ui) return film.ui;
  let el = (tag, css, txt) => { let m = document.createElement(tag); m.style.cssText = css; txt && (m.textContent = txt); return m; };
  let pad = el("div", "position:fixed;inset:0;z-index:5;touch-action:none"), layer = el("div", 'position:fixed;inset:0;z-index:6;pointer-events:none;font-family:Georgia,"Times New Roman",serif;color:#e6d6b0'), lid = up => el("div", `position:absolute;left:-15%;right:-15%;height:58%;${up ? "top:-4%" : "bottom:-4%"};background:#020101;transform:translateY(${up ? -112 : 112}%);border-radius:${up ? "0 0 50% 50% / 0 0 42% 42%" : "50% 50% 0 0 / 42% 42% 0 0"};box-shadow:0 0 60px 40px #020101;will-change:transform`);
  let lidT = lid(!0), lidB = lid(!1), veil = el("div", "position:absolute;inset:0;background:#000"), title = document.getElementById("title"), feather = title.querySelector("i"), hint = el("div", "position:absolute;left:0;right:0;bottom:calc(7% + env(safe-area-inset-bottom));text-align:center;font-size:12px;letter-spacing:.24em;text-transform:uppercase;opacity:0;text-shadow:0 1px 10px #000"), bar = el("div", "position:absolute;left:0;top:0;height:2px;width:100%;transform-origin:0 0;transform:scaleX(0);background:rgba(230,214,176,.5)");
  hint.innerHTML = `<span>${PHONE ? "Swipe up" : "Scroll"}</span><div style="margin:10px auto 0;width:1px;height:28px;background:linear-gradient(#e6d6b0,transparent)"></div>`;
  // the ending: the last shot stays; its name comes up over it like breath on glass, and under it the way back
  // Marcellus, every word the same size, in the ivory of the white feathers; as on the first screen (index.html)
  let face = "font-family:Marcellus,Georgia,serif;font-weight:400;", gold = "background:linear-gradient(180deg,#fffaf0 12%,#ecd9b4 92%);-webkit-background-clip:text;background-clip:text;color:transparent;";
  let end = el("div", `position:absolute;inset:0;visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:${innerWidth > innerHeight ? "21vh" : "10.4vh"};text-align:center;box-sizing:border-box`), dusk = el("div", "display:none"), barT = el("div", "position:absolute;left:0;right:0;top:0;height:50vh;background:#000;transform:translateY(-101%)"), barB = el("div", "position:absolute;left:0;right:0;bottom:0;height:50vh;background:#000;transform:translateY(101%)"), name = el("div", `position:relative;${face}line-height:1.12;filter:drop-shadow(0 2px 14px rgba(0,0,0,.55))`), go = el("a", `position:relative;margin-top:clamp(12px,2.5vh,28px);${face}font-size:clamp(16px,1.6vh + .3vw,20px);letter-spacing:.02em;color:#fffaf0;text-decoration:none;padding:10px 24px;line-height:1.4;border:1px solid rgba(226,197,144,.38);background:rgba(16,9,5,.30);opacity:0;transition:background .5s,border-color .5s`, "Back to the gallery"); go.href = "../../";
  go.onmouseenter = () => { go.style.background = "rgba(226,197,144,.14)", go.style.borderColor = "rgba(226,197,144,.75)"; }, go.onmouseleave = () => { go.style.background = "rgba(16,9,5,.30)", go.style.borderColor = "rgba(226,197,144,.38)"; };
  // one line where there is room for it, three on a phone
  let wide = innerWidth > innerHeight, size = wide ? "font-size:clamp(24px,min(5.2vw,10vh),104px)" : "font-size:min(12.6vw,6.2vh)", lines = (wide ? ["The Hardest Gift I Gave"] : ["The", "Hardest Gift", "I Gave"]).map(t => [t, size]).map(([t, c]) => { let d = el("div", c + ";white-space:nowrap;will-change:transform,opacity,filter;padding:.04em .1em;" + gold, t); name.appendChild(d); return d; });
  end.append(dusk, name, go);
  layer.append(lidT, lidB, veil, barT, barB, end, hint, bar);
  let link = el("a", "position:fixed;z-index:7;top:calc(8px + env(safe-area-inset-top));left:8px;color:#e6d6b0;font:14px Georgia,serif;letter-spacing:.08em;text-decoration:none;padding:12px 12px;opacity:.7;text-shadow:0 1px 8px #000", "\u2190 Gallery"); link.href = "../../";
  let tools = el("div", "position:fixed;z-index:7;top:calc(8px + env(safe-area-inset-top));right:8px;display:flex;align-items:center;color:#e6d6b0;opacity:.75"), tool = (t, label, f) => { let b = el("button", "background:none;border:0;color:inherit;font:14px Georgia,serif;letter-spacing:.06em;min-width:44px;height:44px;cursor:pointer;text-shadow:0 1px 8px #000", t); b.setAttribute("aria-label", label), b.title = label, b.onclick = e => { e.stopPropagation(), f(b); }, tools.appendChild(b); return b; };
  // the letter in plain type, for whoever finds handwriting hard to read
  let text = el("div", "position:fixed;inset:0;z-index:8;display:none;overflow:auto;background:rgba(10,8,6,.94);color:#e9dcc0;font:18px/1.65 Georgia,serif;padding:76px 8% 60px"), inner = el("div", "max-width:34em;margin:0 auto;white-space:pre-line", LETTER), close = el("button", "position:fixed;top:14px;right:14px;height:44px;padding:0 14px;background:none;border:0;color:#e6d6b0;font:15px Georgia,serif;cursor:pointer", "Close"); text.append(inner, close), close.onclick = () => text.style.display = "none", film.text = text;
  let read = tool("Aa", "Read the letter as plain text", () => text.style.display = "block"); read.style.display = "none";
  tool("\u266A", "Sound on or off", b => { sound.unlock(), sound.mute(!sound.audio.muted), b.style.opacity = sound.audio.muted ? .4 : 1, b.style.textDecoration = sound.audio.muted ? "line-through" : ""; });
  document.body.append(pad, layer, link, tools, text);
  // home is a blink away: the eyes close here and open again before the painting
  for (let a of [go, link]) a.addEventListener("click", m => { if (m.metaKey || m.ctrlKey || m.shiftKey) return; m.preventDefault(), m.stopPropagation(), sound.hush(), blink.go("../../", "home-again", viaBlink && document.referrer.startsWith(location.origin)); });
  let wheel = 0, last = 0, y0 = null, y1 = null, reading = () => text.style.display === "block";
  let go1 = d => { if (!film.warm && !window.__still) return; let t = performance.now(); t - last < 420 || (last = t, step(d)); }, gave = 0;
  addEventListener("wheel", m => { if (reading()) return; m.preventDefault(); if (teaWaits() && m.deltaY > 0) return tip(Math.min(.2, m.deltaY / 900)); wheel += m.deltaY, Math.abs(wheel) > 40 && (go1(Math.sign(wheel)), wheel = 0); }, { passive: !1 });
  pad.addEventListener("touchstart", m => { y0 = y1 = m.touches[0].clientY, gave = 0; }, { passive: !0 });
  pad.addEventListener("touchmove", m => { if (m.preventDefault(), y1 !== null) { let y = m.touches[0].clientY, a = (y1 - y) / 420; a > 0 && teaWaits() && (tip(a), gave += a), y1 = y; } }, { passive: !1 });
  pad.addEventListener("touchend", m => { if (y0 === null) return; let d = y0 - m.changedTouches[0].clientY; y0 = y1 = null, m.preventDefault(); if (teaWaits() && d > -30) return gave < .36 && tip(.36 - gave); go1(Math.abs(d) > 30 ? Math.sign(d) : 1); });
  pad.addEventListener("click", () => teaWaits() ? tip(.36) : go1(1));
  addEventListener("keydown", m => { if (reading()) return m.key === "Escape" && close.onclick(); let f = ["ArrowDown", "PageDown", " ", "ArrowRight"].includes(m.key), b = ["ArrowUp", "PageUp", "ArrowLeft"].includes(m.key); if (!f && !b || m.target.tagName === "BUTTON" && m.key === " ") return; m.preventDefault(), teaWaits() && f ? tip(.36) : go1(f ? 1 : -1); });
  for (let t of ["pointerdown", "keydown", "touchend"]) addEventListener(t, sound.unlock, { passive: !0 });
  return film.ui = { layer, dusk, lines, go, barT, barB, link, tools, veil, title, feather, hint, bar, lidT, lidB, end, read };
}
/** the loading: her feather fills with light from the quill to the tip. It never stands still: while the last
    things are made ready (no file tells of those) it still creeps on, and it is full before the eyes open */
function fillFeather(e, dt) {
  let f = film.fill || 0; if (f >= 1) return;
  let files = (film.pct || 0) / 100, to = film.warm ? 1.02 : .05 + .80 * files; files > .98 && !film.warm && (film.creep = (film.creep || 0) + (1 - (film.creep || 0)) * Math.min(1, dt * .22), to += .11 * film.creep);
  film.fill = Math.min(1, f + Math.max(0, to - f) * Math.min(1, dt * (film.warm ? 9 : 3.2))); film.fill > .985 && (film.fill = 1);
  e.feather.style.setProperty("--f", (film.fill * 88 + 11).toFixed(1) + "%"), film.fill >= 1 && (e.feather.style.setProperty("--f", "120%"), e.title.setAttribute("aria-label", "The Hardest Gift I Gave"));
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
  let h = Math.min(a === 0 || o.join ? 9 : c, a === beats.length - 1 || beats[a + 1].join ? 9 : o.dur - c), d = 0, u = 1 - ss(r, .3, film.intro + 2.2), b = 1 - ss(h, .05, .5), g = Math.min(1, Math.max(pov.lid, b));
  e.lidT.style.transform = `translateY(${(-112 + g * 112).toFixed(2)}%)`, e.lidB.style.transform = `translateY(${(112 - g * 112).toFixed(2)}%)`, e.veil.style.opacity = !film.warm && !window.__still ? 0 : l ? Math.max(u * .38, d).toFixed(3) : 1;
  // the last shot: the picture narrows to a film's shape, the name is drawn together out of the light, then the button
  let W = o.id === "write" ? r - film.starts[a] : 0, fin = W > 26, near = ss(W, 27, 31), on = ss(W, 31.5, 35), tall = innerHeight > innerWidth, shape = Math.max(0, tall ? innerHeight * .035 : (innerHeight - innerWidth / 2.02) / 2);
  if (fin || e.fin) {
    e.fin = fin, e.barT.style.transform = `translateY(calc(-100% + ${(shape * near).toFixed(1)}px))`, e.barB.style.transform = `translateY(calc(100% - ${(shape * near).toFixed(1)}px))`, e.end.style.visibility = fin && on > 0 ? "visible" : "hidden", e.dusk.style.opacity = on.toFixed(3);
    e.lines.forEach((m, k) => { let q = ss(W, 32 + k * 1.1, 35.6 + k * 1.1); m.style.opacity = (q * .94).toFixed(3), m.style.filter = q > .995 ? "none" : `blur(${((1 - q) * 9).toFixed(2)}px)`, m.style.transform = `scale(${(1.10 - .10 * q).toFixed(4)})`; });
    let b = ss(W, 38, 40.5); e.go.style.opacity = b.toFixed(3), e.go.style.pointerEvents = b > .5 ? "auto" : "none", e.link.style.opacity = e.tools.style.opacity = (.7 * (1 - on)).toFixed(3), e.link.style.pointerEvents = e.tools.style.pointerEvents = on > .5 ? "none" : "";
  }
  e.title.style.opacity = u.toFixed(3), fillFeather(e, s), e.tools.style.visibility = film.warm ? "" : "hidden";
  let last = r > film.starts[beats.length - 1] + 25.8; e.hint.style.opacity = film.warm && !last ? (Math.max(u > .97 ? 1 : 0, pour.active ? .95 : 0, smooth(film.idle, 3.2, 5) * .6) * (.62 + .25 * Math.sin(i * 2.2))).toFixed(3) : 0, e.bar.style.transform = `scaleX(${(r / film.total).toFixed(4)})`, e.read.style.display = o.letter ? "" : "none", o.letter || film.text.style.display === "none" || (film.text.style.display = "none");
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
// the fire's light on her things: usually a little out in the room; low among the logs when she kneels at it
var FIREAT = [vec(0, 1.05, 1.05), vec(.05, .45, .5)];
function frame(i) {
  film.warm && !film.held && !window.__still && adaptQuality(), filmTick(i), moveBird(i), fireU.uTime.value = i, shaftMat.uniforms.uTime.value = i, grade.uniforms.uTime.value = i;
  let f = .82 + .1 * Math.sin(i * 7.3) + .06 * Math.sin(i * 13.1 + 1.3) + .05 * Math.sin(i * 3.1); cr.intensity = 18 * (pov.fireBoost || 1) * f, cr.position.lerpVectors(FIREAT[0], FIREAT[1], pov.fireLow || 0), bakeU.flick.value = (f - .82) * .75;
  runPov(i), shaftMat.uniforms.uFade.value = MathUtils.smoothstep(camera.position.x, -2.2, .4) * (pov.shaft ?? 1);
  for (let e of billboards) { let t = e.getWorldPosition(new Vector3()); e.rotation.y = Math.atan2(camera.position.x - t.x, camera.position.z - t.z) - firePlace.rotation.y; }
  if ((!film.warm || film.held) && !window.__still) return;   // the eyes are still shut: all the strength goes into getting the room ready
  let q = ending.last, on = q ? q.k : 0; on < 1 && composer.render();
  if (on > 0) { let a = renderer.autoClear; renderer.setRenderTarget(null), renderer.autoClear = on >= 1, renderer.render(q.S, q.cam), renderer.autoClear = a, q.k = 0; }
}
window.__pour = pour, window.renderAt = frame, window.__scene = scene, window.__camera = camera, window.__renderer = renderer, window.__pov = pov, window.__bird = bird, window.__let = letterSheet, window.__ending = ending;
firstLoad.onProgress = (i, e, t) => { film.pct = Math.max(film.pct || 0, Math.min(99, e / Math.max(14, t) * 100)); };
addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight, camera.updateProjectionMatrix(), renderer.setSize(innerWidth, innerHeight), composer.setSize(innerWidth, innerHeight); });
document.addEventListener("visibilitychange", () => { let c = sound.audio.ctx; c && (document.hidden ? c.suspend() : c.resume()); });
// the visitor blinked in the gallery: the eyes are shut until the room is there, and then they open
var viaBlink = blink.cameFrom("to-her-room"); blink.shut(4);
// come by the room's own address: the question first (in the gallery they have met it already), and the room
// gets ready behind it; the title and its feather after it
var asking = viaBlink || giftask.asked() ? null : new Promise(done => {
  let t = document.getElementById("title"); t.animate && t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(a => { a.cancel(); }, () => { }), setTimeout(() => { answered || (t.style.visibility = "hidden"); }, 480); let answered = !1;
  giftask.ask({ api: "../../api/gifts", bare: !0, touched: sound.unlock, done: () => { answered = !0, t.style.visibility = "", t.animate && t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease" }), setTimeout(done, 1500); } });
});
asking && asking.then(() => asking.over = !0);
addEventListener("pageshow", i => { i.persisted && location.reload(); });
var povReady = loadPov();
filmUi(), film.on = window.__furn = !0, renderer.setAnimationLoop(() => (clock.update(), frame(clock.getElapsed())));
(async () => {
  await povReady, await enterBeat(0), pov.local = 0, await settle(scene), film.warm = !0, await frameGap(), await frameGap();
  for (let t = performance.now(); film.fill < 1 && performance.now() - t < 1400;) await frameGap();   // (the feather fills, then the eyes open)
  asking && !asking.over && (film.held = !0), await asking, film.held = !1, await frameGap(), blink.open(), fillIn();   // (nothing is drawn behind the question)
})();
