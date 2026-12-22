// @ts-nocheck - the 3D engine below is plain JavaScript; the props of PurifierHero are typed.
"use client";
/* eslint-disable */
//
// SETUP
//   1. npm i three
//   2. Keep this file and purifier-model.js in the same folder. Nothing goes in "public".
//   3. <PurifierHero />
import { useEffect, useRef, type CSSProperties } from "react";

export type PurifierPart = "sediment" | "carbon" | "valve" | "ro" | "uf" | "mineral" | "tank";

export interface PurifierHeroProps {
  /** Height of the 3D view: a number of pixels or any CSS length. */
  height?: number | string;
  /** Product page for each part. A part with a link shows "Buy this part". */
  partLinks?: Partial<Record<PurifierPart, string>>;
  /** Any CSS background. Transparent if left out, so your own section shows through. */
  background?: string;
  /** Start the tour playing. Off by default — visitors start it with the play button. Reduced-motion users never get autoplay. */
  autoplay?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function PurifierHero({
  height = 640,
  partLinks,
  background = "transparent",
  autoplay = false,
  className,
  style,
}: PurifierHeroProps) {
  const stage = useRef<HTMLDivElement>(null);
  const links = JSON.stringify(partLinks ?? {});

  useEffect(() => {
    if (!stage.current) return;
    const tour = mountPurifierHero(stage.current, { partLinks: JSON.parse(links), autoplay });
    return () => tour.destroy();
  }, [links, autoplay]);

  return (
    <div
      ref={stage}
      className={className}
      style={{ position: "relative", width: "100%", height, overflow: "hidden", background, ...style }}
    />
  );
}

// ---- EDIT HERE: names, text and camera angles -----------------------------
// at: where the number sits. look: camera target. from: degrees round, degrees up. fit: width and height that must stay in view.
const STOPS = [
  { id: 'sediment', name: 'Sediment filter', text: 'Traps sand, rust and dirt.', at: [-1.27, 3.22, 1.02], look: [-1.12, 3.8, 0.85], from: [21, 9], fit: [2.3, 2.6] },
  { id: 'carbon', name: 'Pre-carbon filter', text: 'Takes out chlorine and bad smells.', at: [-0.635, 3.2, 1.02], look: [-0.55, 3.78, 0.85], from: [-13, 6], fit: [2.2, 2.5] },
  { id: 'valve', name: 'Smart valve', text: 'Sends water to RO or UF, depending on its TDS.', at: [0.04, 2.35, 0.86], look: [0.1, 2.25, 0.8], from: [-17, 13], fit: [2.5, 1.9] },
  { id: 'ro', name: 'RO membrane', text: 'Rolled sheets hold back salts. Clean water moves to the centre.', at: [0, 4.36, 1.06], look: [0.05, 3.8, 0.8], from: [22, 9], fit: [2.2, 2.6] },
  { id: 'uf', name: 'UF membrane', text: 'Hollow fibres block germs and keep the minerals in.', at: [0.635, 3.3, 1.02], look: [0.6, 3.75, 0.8], from: [-20, 6], fit: [2.0, 2.3] },
  { id: 'mineral', name: 'Copper and minerals', text: 'Puts minerals back for taste.', at: [1.25, 3.42, 1.03], look: [1.15, 3.62, 0.8], from: [-24, 7], fit: [1.7, 2.1] },
  { id: 'tank', name: 'UV-lit tank', text: 'UV LEDs help stop germs growing in stored water.', at: [-0.75, 1.27, 2.28], look: [0, 0.92, 1.75], from: [27, 11], fit: [3.9, 2.5] },
];
const HOME = { look: [0, 2.7, 1.05], from: [24, 5], fit: [4.0, 5.8] }, OPEN = { look: [0, 2.7, 1.0], from: [17, 5], fit: [3.8, 5.4] };
const LAB = { look: [0.02, 2.5, 0.42], from: [31, 27], fit: [4.1, 2.9] };
const HOLD = 4.6; // seconds at each stop
// ---------------------------------------------------------------------------

const CSS = `
.ph{position:relative;width:100%;height:100%;min-height:300px;font:15px/1.4 inherit;font-family:inherit;color:#fff;isolation:isolate}
.ph *{box-sizing:border-box}.ph [hidden]{display:none!important}
.ph canvas{position:absolute;inset:0;display:block;cursor:grab;transition:opacity .26s}.ph canvas:active{cursor:grabbing}
.ph button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer}
.ph :focus-visible{outline:3px solid #a4532f;outline-offset:2px;border-radius:99px}
.ph-dot{position:absolute;z-index:1;left:0;top:0;width:44px;height:44px;display:grid;place-items:center;transition:opacity .3s}
.ph-dot span{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#1c1d1fd9;box-shadow:0 0 0 2px #ffffffd9;font-weight:600;font-size:14px;transition:background .2s,scale .2s}
.ph-dot:hover span{scale:1.12}.ph-dot[aria-current] span{background:#a4532f;scale:1.12}
.ph-tip{position:absolute;z-index:2;left:0;top:0;width:max-content;max-width:min(250px,64vw);background:#1c1d1fee;border-radius:10px;padding:11px 14px 12px;transition:opacity .25s}
.ph-tip b{display:block;font-size:16px;font-weight:600}.ph-tip a{display:inline-block;margin-top:8px;color:#ffc9ae;font-weight:600;min-height:28px}
.ph-pill{position:absolute;z-index:2;bottom:max(18px,env(safe-area-inset-bottom,0px));display:flex;align-items:center;background:#1c1d1fe6;border-radius:99px;translate:-50% 0;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .25s}
.ph:hover .ph-pill,.ph:focus-within .ph-pill,.ph-pill:focus-within{opacity:1;pointer-events:auto}
.ph-pill button{width:46px;height:46px;display:grid;place-items:center}.ph-pill span{min-width:150px;text-align:center;font-weight:500}
.ph-pill svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
@media(hover:none){.ph-pill{opacity:1;pointer-events:auto}}
.ph-wait{position:absolute;inset:0;display:grid;place-items:center;text-align:center;color:#33353a;margin:0;padding:20px}
@media(prefers-reduced-motion:reduce){.ph *{transition:none!important}}`;
const ICON = { back: '<path d="M14.5 5 8 12l6.5 7"/>', next: '<path d="M9.5 5 16 12l-6.5 7"/>', play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', pause: '<path d="M8.5 6v12M15.5 6v12"/>' };
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (6 * x - 15) + 10); };
const rad = Math.PI / 180;

function mountPurifierHero(host, { partLinks = {}, autoplay = false } = {}) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.createElement('div'); root.className = 'ph';
  root.innerHTML = `<style>${CSS}</style><p class="ph-wait" role="status">Loading 3D view…</p><div class="ph-tip" role="status" hidden></div>
  <div class="ph-pill" hidden><button type="button" data-a="back" aria-label="Previous part">${svg('back')}</button><span></span><button type="button" data-a="next" aria-label="Next part">${svg('next')}</button><button type="button" data-a="play"></button></div>`;
  host.append(root);
  const $ = (q) => root.querySelector(q), tip = $('.ph-tip'), pill = $('.ph-pill'), undo = []; let dead = false, raf = 0;
  const api = { go() {}, destroy() { dead = true; cancelAnimationFrame(raf); undo.forEach((f) => f()); root.remove(); } };
  (async () => {
    // three.js is loaded in the browser only, so it never slows the first page load
    let r; const fail = (t, e) => { if (dead) return; console.error('[PurifierHero]', t, e || ''); const local = /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname); $('.ph-wait').hidden = false; $('.ph-wait').textContent = 'The 3D view did not load.' + (local ? ' ' + t + ' ' + (e?.message || '') : ''); };
    let T, GLTFLoader, OrbitControls, MeshoptDecoder, model;
    try { [T, { GLTFLoader }, { OrbitControls }, { MeshoptDecoder }] = await Promise.all([import('three'), import('three/examples/jsm/loaders/GLTFLoader.js'), import('three/examples/jsm/controls/OrbitControls.js'), import('three/examples/jsm/libs/meshopt_decoder.module.js')]); } catch (e) { return fail('three.js is missing. Run: npm i three', e); }
    try { model = await import('./purifier-model.js'); } catch (e) { return fail('Keep purifier-model.js in the same folder as PurifierHero.tsx.', e); }
    if (dead) return;
    try {
    try { r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return fail('This browser could not start WebGL. Turn on hardware acceleration in its settings.', e); }
    undo.push(() => { r.dispose(); r.forceContextLoss(); }); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.12;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 0.1, 90), TL = new T.TextureLoader();
    const map = async (u) => { const t = await TL.loadAsync(u); t.flipY = false; t.colorSpace = T.NoColorSpace; t.anisotropy = 4; return t; };
    let gltf, light, shade;
    { const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), bin = atob(model.MODEL), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); [gltf, light, shade] = await Promise.all([L.parseAsync(bytes.buffer, ''), map(model.LIGHT), map(model.SHADOW)]); }
    if (dead) return;

    // Reflections: the same soft boxes that lit the bake
    const studio = new T.Scene(); studio.background = new T.Color(0.3, 0.305, 0.315);
    const box = (p, w, h, k, c = '#fff') => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); studio.add(m); };
    box([-8, 8, 9], 8, 8, 5, '#fff6ec'); box([9.5, 3, 7], 3, 11, 4.2, '#eef5ff'); box([0, 12, 4], 10, 5, 3.4); box([0, 0.5, 16], 13, 13, 0.75); box([0, -9, 4], 18, 10, 0.5);
    const pm = new T.PMREMGenerator(r); scene.environment = pm.fromScene(studio, 0.012).texture;

    // Baked light replaces live diffuse light. It is stored as a square root, up to 4.
    const chunk = T.ShaderChunk.lights_fragment_maps.replace('lightMapTexel.rgb * lightMapIntensity', 'lightMapTexel.rgb * lightMapTexel.rgb * 4.0 * lightMapIntensity').replace(/\w*irradiance \+= getIBLIrradiance\([^;]*;/gi, '');
    const occ = T.ShaderChunk.aomap_fragment.replace(/reflectedLight\.indirectDiffuse \*=[^;]*;/g, '');
    const lights = [0, 1].map((c) => { const t = light.clone(); t.channel = c; t.needsUpdate = true; return t; });
    const bake = (m) => { m.lightMap = lights[m.aoMap.channel || 0]; m.lightMapIntensity = Math.PI * 1.18; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', chunk).replace('#include <aomap_fragment>', occ); }; m.customProgramCacheKey = () => 'baked'; };
    const find = (n) => gltf.scene.getObjectByName(n) || scene.getObjectByName(n), unit = find('Purifier'), roll = find('Membrane'); scene.add(unit);
    const lab = new T.Group(); lab.position.set(0, 2.5, 0.4); lab.add(roll); lab.visible = false; scene.add(lab);
    const CLEAR = { ClearPC: 0.13, Window: 0.12, TankWater: 0.42, TankWaterTop: 0.7 }, mats = {};
    for (const g of [unit, roll]) g.traverse((o) => { if (!o.isMesh) return; const m = o.material, n = m.name; if (n in CLEAR) o.renderOrder = /Water/.test(n) ? 2 : 5; if (mats[n]) return; mats[n] = m;
      if (n in CLEAR) { m.transparent = true; m.opacity = CLEAR[n]; m.depthWrite = false; m.side = T.FrontSide; m.envMapIntensity = 1.3; }
      if (m.aoMap) bake(m); else if (/Mineral|Bead/.test(n)) m.envMapIntensity = 0.75; if (m.map) m.map.anisotropy = 8; });
    if (mats.Liner) mats.Liner.lightMapIntensity = Math.PI * 0.42;
    if (mats.UVGlow) mats.UVGlow.emissiveIntensity = 2.6;

    // Soft shadow on the page behind the product, drawn over any background colour
    const back = new T.Mesh(new T.PlaneGeometry(12, 14), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { m: { value: shade }, a: { value: 1 } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 v;uniform sampler2D m;uniform float a;void main(){gl_FragColor=vec4(.06,.06,.075,texture2D(m,vec2(v.x,1.-v.y)).r*.9*a);}' })); back.position.set(0, 2.5, -0.03); back.renderOrder = -2; scene.add(back);

    const cover = find('Front_Cover'), tubing = find('Tubing'), skins = [];
    cover.traverse((o) => { if (o.isMesh) { const m = o.material.clone(); if (m.lightMap) bake(m); o.material = m; skins.push(o); } });
    const fade = (a) => { cover.visible = a > 0.01; for (const o of skins) { o.material.transparent = a < 0.995; o.material.opacity = a; } };

    const flows = Object.entries(FLOW).map(([name, pts]) => { const P = pts.map((p) => new T.Vector3(...p)); if (name === 'Tube_1_inlet') P.reverse(); const curve = new T.CatmullRomCurve3(P), len = curve.getLength(), kind = /waste/.test(name) ? 'waste' : /_ro$/.test(name) ? 'ro' : /_uf$/.test(name) ? 'uf' : 'all';
      const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 0 }, n: { value: len / 0.42 }, c: { value: new T.Color(kind === 'waste' ? '#ffc4b6' : kind === 'uf' ? '#bdfff0' : '#c4ecff') } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec2 v;uniform float t,a,n;uniform vec3 c;void main(){float p=fract(v.x*n-t);float k=smoothstep(.1,.62,p)*(1.-smoothstep(.7,.96,p));gl_FragColor=vec4(c,k*a*.72);}' });
      const o = new T.Mesh(new T.TubeGeometry(curve, Math.ceil(len * 26), 0.0345, 10), m); o.renderOrder = 3; tubing.add(o); return { m, kind }; });

    // Membrane that unrolls
    const weave = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.lineWidth = 4.5; for (let k = -256; k < 512; k += 16) for (const [s, a, b] of [['#2d6fae', k, k + 256], ['#4a8dc8', k + 256, k]]) { x.strokeStyle = s; x.beginPath(); x.moveTo(a, 0); x.lineTo(b, 256); x.stroke(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })();
    const key = new T.DirectionalLight('#fff4e8', 2.1); key.position.set(-3, 6, 4); key.target = lab; key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 8; key.shadow.normalBias = 0.012; Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.2, bottom: -2.2, near: 1, far: 14 }); lab.add(key); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const X = 24, N = 58, leaf = (len, h, opt) => { const geo = new T.PlaneGeometry(1, 1, X, N), m = new T.Mesh(geo, new T.MeshStandardMaterial({ side: T.DoubleSide, envMapIntensity: 0.62, ...opt })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; roll.add(m);
      return (u) => { const L = Math.max(0.02, len * u), R = 0.251 + h, p = geo.attributes.position, q = geo.attributes.uv; let d = 0, pz = 0, py = 0; for (let i = 0; i <= N; i++) { let z, y; if (i <= 18) { const a = -Math.PI / 2 + 1.4 * (1 - i / 18); z = -R * Math.cos(a); y = R * Math.sin(a); } else { const f = (i - 18) / (N - 18), s = L * f, c = Math.max(0, (f - 0.72) / 0.28); z = s; y = -R + 0.11 * c * c * u + 0.006 * Math.sin(s * 11) * u; } if (i) d += Math.hypot(z - pz, y - py); pz = z; py = y; for (let j = 0; j <= X; j++) { const k = i * (X + 1) + j, x = -0.26 + 1.255 * j / X; p.setXYZ(k, x, y, z); q.setXY(k, x / 0.5, d / 0.5); } } p.needsUpdate = q.needsUpdate = true; geo.computeVertexNormals(); }; };
    const leaves = [leaf(1.45, 0.036, { color: '#f1efe8', roughness: 0.36 }), leaf(1.13, 0.024, { color: '#d2ae7c', roughness: 0.9 }), leaf(0.82, 0.012, { color: '#f1efe8', roughness: 0.36 }), leaf(0.52, 0.003, { map: weave, alphaTest: 0.4, roughness: 0.5 })];
    const floor = new T.Mesh(new T.PlaneGeometry(9, 9), new T.ShadowMaterial({ opacity: 0.26 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.36; floor.receiveShadow = true; lab.add(floor);
    const rnd = (a, b) => a + Math.random() * (b - a), tmp = new T.Object3D(), dots3 = (g, c, n) => { const o = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: c, roughness: 0.2, emissive: c, emissiveIntensity: 0.22 }), n); o.frustumCulled = false; roll.add(o); return o; };
    const drops = dots3(new T.SphereGeometry(0.017, 12, 10), '#2b9ade', 60), salts = dots3(new T.BoxGeometry(0.022, 0.022, 0.022), '#c0392b', 40), seeds = Array.from({ length: 60 }, () => [rnd(-0.2, 0.92), Math.random(), rnd(0.8, 1.2), rnd(-1, 1)]);
    // Tank level
    const level = new T.Group(), tank = find('Tank'); level.position.y = 0.225; tank.children.filter((o) => /TankWater/.test(o.name)).forEach((o) => { level.add(o); o.position.y -= 0.225; }); tank.add(level);

    // ---- tour. stop -1 is the whole product, closed.
    let stop = -1, at = 0, clock = 0, playing = autoplay && !calm, move = null, W = 0, H = 0, free = null, seen = true, frames = 0, cur = HOME, inLab = false, coverT = 0, flowT = 0, unroll = 0, drag = false, idleAt = 0, spinDir = 1;
    const AZ = 1.05; // ~±60° from the current pose — matches OrbitControls swing
    const oc = new OrbitControls(cam, r.domElement); oc.enableZoom = oc.enablePan = false; oc.enableDamping = true; oc.dampingFactor = 0.07; oc.minPolarAngle = 0.75; oc.maxPolarAngle = 1.62; undo.push(() => oc.dispose());
    root.prepend(r.domElement); r.domElement.style.touchAction = 'pan-y'; r.domElement.setAttribute('role', 'img'); r.domElement.setAttribute('aria-label', '3D water purifier. Drag to turn it, or use the numbered parts.');
    oc.addEventListener('start', () => { move = null; setPlay(false); drag = true; });
    oc.addEventListener('end', () => { drag = false; idleAt = clock; });
    const pose = (v) => { const k = 2 * Math.tan(cam.fov * rad / 2); return { t: new T.Vector3(...v.look), a: v.from[0] * rad, e: v.from[1] * rad, d: Math.max(v.fit[1] / (k * free.h / H), v.fit[0] / (k * free.w / H)) }; };
    const now = () => { const o = cam.position.clone().sub(oc.target), d = o.length(); return { t: oc.target.clone(), a: Math.atan2(o.x, o.z), e: Math.asin(o.y / d), d }; };
    const put = (p) => { cam.position.set(Math.sin(p.a) * Math.cos(p.e), Math.sin(p.e), Math.cos(p.a) * Math.cos(p.e)).multiplyScalar(p.d).add(p.t); oc.target.copy(p.t); cam.lookAt(p.t); };
    const glide = (v, cut) => { cur = v; const b = pose(v); oc.minAzimuthAngle = b.a - AZ; oc.maxAzimuthAngle = b.a + AZ; if (cut || calm) { put(b); move = null; } else move = { a: now(), b, s: clock, n: 1.9 }; };
    const size = () => { W = root.clientWidth; H = root.clientHeight; if (!W || !H) return false; r.setPixelRatio(Math.min(devicePixelRatio, W < 760 ? 1.75 : 2)); r.setSize(W, H); const bottomPad = W < 560 ? 72 : 52, topPad = 12; free = { x: 0, y: topPad, w: W, h: H - topPad - bottomPad }; cam.aspect = W / H; cam.setViewOffset(W, H, W / 2 - (free.x + free.w / 2), H / 2 - (free.y + free.h / 2), W, H); cam.updateProjectionMatrix(); pill.style.left = free.x + free.w / 2 + 'px'; return true; };
    const dots = STOPS.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ph-dot'; b.innerHTML = `<span>${i + 1}</span>`; b.setAttribute('aria-label', s.name); b.onclick = () => { setPlay(false); go(i); }; root.insertBefore(b, tip); return b; });
    const setLab = (on, then) => { if (on === inLab) return then && then(); inLab = on; const f = () => { lab.visible = on; unit.visible = back.visible = !on; unroll = 0; then && then(); }; if (calm) { f(); return; } r.domElement.style.opacity = 0; setTimeout(() => { if (dead) return; f(); r.domElement.style.opacity = 1; }, 270); };
    const go = (i) => { stop = i >= STOPS.length ? -1 : i < -1 ? STOPS.length - 1 : i; at = clock; const s = STOPS[stop]; if (inLab) setLab(false, () => glide(s || HOME, true)); else glide(s || HOME);
      dots.forEach((b, k) => k === stop ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); pill.querySelector('span').textContent = s ? `${stop + 1} / ${STOPS.length}  ${s.name}` : 'Look inside'; tip.replaceChildren();
      if (s) { const b = document.createElement('b'); b.textContent = s.name; tip.append(b, s.text); if (partLinks[s.id]) { const a = document.createElement('a'); a.href = partLinks[s.id]; a.textContent = 'Buy this part'; tip.append(document.createElement('br'), a); } } tip.hidden = true; }; api.go = go;
    function setPlay(on) { playing = on; at = clock; const b = $('[data-a=play]'); b.innerHTML = svg(on ? 'pause' : 'play'); b.setAttribute('aria-label', on ? 'Pause the tour' : 'Play the tour'); } api.play = setPlay;
    pill.onclick = (e) => { const a = e.target.closest('button')?.dataset.a; if (a === 'play') setPlay(!playing); else if (a) { setPlay(false); go(stop + (a === 'next' ? 1 : -1)); } };
    const v = new T.Vector3(), spot = (p) => { v.set(...p).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }, toward = (a, b, k) => a + Math.sign(b - a) * Math.min(Math.abs(b - a), k);
    let last = performance.now();
    const tick = (ms) => {
      if (dead) return; raf = requestAnimationFrame(tick); const dt = Math.min((ms - last) / 1000, 0.06); last = ms; if (!seen || document.hidden) return; clock += dt; const since = clock - at, s = STOPS[stop];
      // cover: opens for every stop, and before the first one while playing
      coverT = toward(coverT, stop >= 0 ? 1 : 0, calm ? 1 : dt / 1.7); const c = ease(coverT); cover.position.set(-0.5 * c, 0.5 * c, 2.5 * c); cover.rotation.set(-0.12 * c, 0.22 * c, 0); fade(1 - ease((coverT - 0.42) / 0.5));
      flowT = toward(flowT, stop >= 0 && stop < 6 ? 1 : 0, dt * 1.4); const mode = s?.id === 'ro' ? 'ro' : s?.id === 'valve' ? (Math.floor(since / 2.3) % 2 ? 'ro' : 'uf') : 'uf';
      for (const f of flows) { const on = f.kind === 'all' || f.kind === mode || (f.kind === 'waste' && mode === 'ro'); const u = f.m.uniforms; u.a.value += ((on ? flowT : 0) - u.a.value) * Math.min(1, dt * 5); u.t.value = calm ? 0.4 : clock * 1.25; f.m.visible = u.a.value > 0.02; }
      level.scale.y = s?.id === 'tank' && !calm ? 0.45 + 0.55 * ease((since - 0.8) / 3) : 1;
      if (s?.id === 'ro' && !inLab && since > (calm ? 0 : 3) && !move) setLab(true, () => { glide(LAB, true); });
      if (lab.visible) { unroll = toward(unroll, 1, calm ? 1 : dt / 2.6); const u = ease(unroll); leaves.forEach((f) => f(u));
        seeds.forEach(([x, q, k, j], i) => { const f = (q + (calm ? 0 : clock) * 0.12 * k) % 1, hide = f >= 0.6 && f < 0.72; if (f < 0.6) tmp.position.set(x, -0.222 + 0.012 * j, 0.5 * (1 - f / 0.6) * u); else { const e = (f - 0.72) / 0.28; tmp.position.set(1.56 + 0.5 * e, -0.01 - 0.3 * e * e + 0.02 * j, 0.02 * j); } tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(hide ? 0.001 : u * Math.min(1, f * 18, (1 - f) * 12)); tmp.updateMatrix(); drops.setMatrixAt(i, tmp.matrix);
          if (i < 40) { const g = (q + 0.4 + (calm ? 0 : clock) * 0.1 * k) % 1; tmp.position.set(-0.24 + 1.6 * g, -0.212 - (g > 0.77 ? (g - 0.77) * 0.4 : 0), (0.14 + 0.32 * Math.abs(j)) * u); tmp.rotation.set(q * 6 + clock * k, x * 9, 0); tmp.scale.setScalar(u * Math.min(1, g * 16, (1 - g) * 9)); tmp.updateMatrix(); salts.setMatrixAt(i, tmp.matrix); } }); drops.instanceMatrix.needsUpdate = salts.instanceMatrix.needsUpdate = true; }
      if (move) { const k = ease((clock - move.s) / move.n), A = move.a, B = move.b, m = Math.sin(k * Math.PI) * 0.1 * Math.max(A.d, B.d); put({ t: A.t.clone().lerp(B.t, k), a: A.a + (B.a - A.a) * k, e: A.e + (B.e - A.e) * k, d: A.d + (B.d - A.d) * k + m }); if (k >= 1) move = null; }
      else if (playing) { const b = pose(cur), q = Math.min(1, since / 5); b.a += 0.07 * Math.sin((since - 1.9) * 0.45) * (since > 1.9 ? 1 : 0); b.d *= 1 - 0.03 * q * (since > 1.9 ? Math.min(1, (since - 1.9) / 3) : 0); put(b); }
      else if (!calm && !drag && !inLab && stop < 0 && clock - idleAt > 0.6) {
        const mid = pose(HOME).a, lo = mid - AZ, hi = mid + AZ;
        const b = now();
        b.a += 0.28 * dt * spinDir;
        if (b.a >= hi) { b.a = hi; spinDir = -1; }
        else if (b.a <= lo) { b.a = lo; spinDir = 1; }
        oc.minAzimuthAngle = lo; oc.maxAzimuthAngle = hi;
        put(b);
      }
      else oc.update();
      // numbers and label
      const show = stop >= 0 && !inLab && coverT > 0.85; dots.forEach((b, i) => { b.hidden = !show; if (show) { const [x, y] = spot(STOPS[i].at); b.style.transform = `translate(${x - 22}px,${y - 22}px)`; b.style.opacity = x < free.x - 10 || x > free.x + free.w || y < 0 || y > H - 80 ? 0 : 1; b.style.pointerEvents = b.style.opacity === '0' ? 'none' : ''; } });
      tip.hidden = !s || (!inLab && (move || coverT < 0.85)); if (!tip.hidden) { const small = free.w < 560, [x, y] = inLab ? [free.x + free.w * 0.5 - tip.offsetWidth / 2 - 22, free.y + free.h * 0.1 + 20] : spot(s.at), w = tip.offsetWidth, h = tip.offsetHeight, L = x + 22 + w > free.x + free.w - 12 ? x - 22 - w : x + 22; tip.style.transform = small ? `translate(${free.x + (free.w - w) / 2}px,${H - h - 78}px)` : `translate(${Math.max(free.x + 12, Math.min(L, free.x + free.w - w - 12))}px,${Math.max(12, Math.min(y - 20, H - h - 84))}px)`; }
      if (playing && since > (s?.id === 'ro' ? 9.5 : s ? HOLD + 1.6 : 3.2)) go(stop + 1);
      r.render(scene, cam); root.dataset.frames = ++frames;
    };
    // A hidden or zero-height container: wait until it can be seen
    if (!size()) await new Promise((done) => { const o = new ResizeObserver(() => { if (dead || size()) { o.disconnect(); done(); } }); o.observe(root); undo.push(() => { o.disconnect(); done(); }); });
    if (dead) return;
    put(pose(HOME)); fade(1); pill.hidden = false; setPlay(playing); go(-1); move = null; $('.ph-wait').hidden = true;
    const ro = new ResizeObserver(() => { if (size()) { move = null; put(pose(cur)); } }), io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }); ro.observe(root); io.observe(root); undo.push(() => { ro.disconnect(); io.disconnect(); });
    raf = requestAnimationFrame(tick); root.dataset.ready = 1;
    } catch (e) { fail('Unexpected error:', e); }
  })();
  return api;
}

// Water paths through the tubes, taken from the 3D model.
const FLOW = {"Tube_1_inlet":[[-1.27,2.82,0.76],[-1.269,2.804,0.759],[-1.268,2.79,0.758],[-1.266,2.776,0.755],[-1.264,2.762,0.754],[-1.263,2.749,0.752],[-1.263,2.736,0.753],[-1.265,2.723,0.755],[-1.27,2.71,0.76],[-1.289,2.68,0.78],[-1.311,2.663,0.804],[-1.335,2.653,0.831],[-1.361,2.647,0.859],[-1.387,2.642,0.888],[-1.413,2.634,0.915],[-1.438,2.617,0.939],[-1.46,2.59,0.96],[-1.478,2.556,0.975],[-1.491,2.523,0.986],[-1.5,2.489,0.992],[-1.506,2.454,0.995],[-1.51,2.418,0.995],[-1.513,2.381,0.991],[-1.516,2.341,0.986],[-1.52,2.3,0.98],[-1.526,2.235,0.968],[-1.529,2.177,0.952],[-1.53,2.123,0.934],[-1.529,2.072,0.914],[-1.528,2.022,0.89],[-1.525,1.971,0.863],[-1.522,1.918,0.833],[-1.52,1.86,0.8],[-1.518,1.821,0.776],[-1.516,1.787,0.753],[-1.514,1.756,0.729],[-1.511,1.726,0.705],[-1.509,1.698,0.681],[-1.506,1.668,0.655],[-1.503,1.636,0.628],[-1.5,1.6,0.6]],"Tube_2":[[-1.27,4.66,0.76],[-1.271,4.674,0.76],[-1.272,4.687,0.76],[-1.273,4.699,0.76],[-1.275,4.711,0.76],[-1.276,4.722,0.76],[-1.275,4.734,0.76],[-1.274,4.747,0.76],[-1.27,4.76,0.76],[-1.26,4.789,0.76],[-1.249,4.815,0.76],[-1.237,4.839,0.76],[-1.223,4.861,0.76],[-1.207,4.881,0.76],[-1.188,4.899,0.76],[-1.166,4.915,0.76],[-1.14,4.93,0.76],[-1.116,4.939,0.76],[-1.093,4.944,0.76],[-1.07,4.944,0.76],[-1.048,4.942,0.76],[-1.025,4.939,0.76],[-1.002,4.935,0.76],[-0.977,4.931,0.76],[-0.95,4.93,0.76],[-0.923,4.931,0.76],[-0.898,4.935,0.76],[-0.875,4.939,0.76],[-0.852,4.943,0.76],[-0.83,4.945,0.76],[-0.807,4.944,0.76],[-0.784,4.94,0.76],[-0.76,4.93,0.76],[-0.735,4.915,0.76],[-0.713,4.899,0.76],[-0.695,4.881,0.76],[-0.68,4.86,0.76],[-0.666,4.838,0.76],[-0.655,4.814,0.76],[-0.645,4.788,0.76],[-0.635,4.76,0.76],[-0.632,4.747,0.76],[-0.63,4.734,0.76],[-0.63,4.722,0.76],[-0.63,4.711,0.76],[-0.632,4.699,0.76],[-0.633,4.687,0.76],[-0.635,4.674,0.76],[-0.635,4.66,0.76]],"Tube_3":[[-0.635,2.82,0.76],[-0.636,2.804,0.76],[-0.637,2.79,0.758],[-0.64,2.776,0.757],[-0.642,2.763,0.756],[-0.643,2.75,0.755],[-0.642,2.737,0.755],[-0.64,2.724,0.757],[-0.635,2.71,0.76],[-0.62,2.682,0.77],[-0.602,2.66,0.783],[-0.583,2.643,0.797],[-0.563,2.629,0.812],[-0.54,2.618,0.828],[-0.515,2.606,0.843],[-0.489,2.594,0.857],[-0.46,2.58,0.87],[-0.431,2.567,0.88],[-0.403,2.557,0.886],[-0.375,2.55,0.891],[-0.347,2.544,0.895],[-0.32,2.538,0.898],[-0.293,2.529,0.903],[-0.266,2.517,0.91],[-0.24,2.5,0.92],[-0.215,2.48,0.933],[-0.194,2.461,0.946],[-0.177,2.441,0.96],[-0.162,2.421,0.974],[-0.149,2.399,0.988],[-0.137,2.376,1.002],[-0.126,2.349,1.016],[-0.115,2.32,1.03],[-0.107,2.296,1.042],[-0.102,2.273,1.054],[-0.099,2.25,1.066],[-0.097,2.228,1.076],[-0.097,2.206,1.085],[-0.097,2.183,1.09],[-0.096,2.157,1.092],[-0.095,2.13,1.09],[-0.094,2.111,1.086],[-0.094,2.094,1.081],[-0.094,2.079,1.073],[-0.094,2.064,1.065],[-0.094,2.052,1.054],[-0.095,2.04,1.041],[-0.095,2.029,1.027],[-0.095,2.02,1.01],[-0.095,2.015,0.997],[-0.095,2.013,0.985],[-0.095,2.012,0.973],[-0.095,2.013,0.962],[-0.095,2.015,0.95],[-0.095,2.018,0.937],[-0.095,2.019,0.924],[-0.095,2.02,0.91]],"Tube_4_ro":[[0.43,2.02,0.62],[0.44,2.019,0.625],[0.45,2.018,0.629],[0.46,2.018,0.633],[0.469,2.017,0.636],[0.477,2.016,0.64],[0.486,2.015,0.645],[0.493,2.013,0.652],[0.5,2.01,0.66],[0.52,1.998,0.692],[0.537,1.984,0.724],[0.548,1.97,0.756],[0.555,1.956,0.787],[0.557,1.941,0.819],[0.553,1.927,0.852],[0.545,1.913,0.885],[0.53,1.9,0.92],[0.503,1.885,0.966],[0.472,1.874,1.004],[0.436,1.866,1.035],[0.396,1.86,1.062],[0.352,1.857,1.084],[0.305,1.855,1.104],[0.254,1.852,1.122],[0.2,1.85,1.14],[0.106,1.845,1.166],[0.019,1.84,1.18],[-0.065,1.836,1.186],[-0.147,1.835,1.185],[-0.229,1.837,1.182],[-0.314,1.842,1.178],[-0.404,1.853,1.176],[-0.5,1.87,1.18],[-0.588,1.889,1.187],[-0.668,1.908,1.194],[-0.742,1.929,1.202],[-0.813,1.953,1.21],[-0.882,1.981,1.216],[-0.951,2.014,1.222],[-1.023,2.054,1.227],[-1.1,2.1,1.23],[-1.131,2.121,1.233],[-1.159,2.143,1.239],[-1.185,2.165,1.246],[-1.209,2.188,1.251],[-1.231,2.211,1.254],[-1.252,2.235,1.251],[-1.271,2.258,1.24],[-1.29,2.28,1.22],[-1.295,2.287,1.21],[-1.298,2.292,1.199],[-1.298,2.295,1.187],[-1.297,2.297,1.175],[-1.295,2.298,1.162],[-1.293,2.298,1.149],[-1.291,2.299,1.135],[-1.29,2.3,1.12],[-1.29,2.301,1.109],[-1.29,2.301,1.099],[-1.29,2.301,1.089],[-1.29,2.301,1.08],[-1.29,2.301,1.071],[-1.29,2.3,1.061],[-1.29,2.3,1.051],[-1.29,2.3,1.04]],"Tube_5_ro":[[-1.11,2.08,1.04],[-1.111,2.079,1.057],[-1.113,2.078,1.073],[-1.116,2.076,1.088],[-1.118,2.075,1.103],[-1.12,2.074,1.117],[-1.119,2.074,1.131],[-1.116,2.076,1.146],[-1.11,2.08,1.16],[-1.094,2.09,1.183],[-1.077,2.102,1.2],[-1.058,2.115,1.212],[-1.037,2.129,1.221],[-1.015,2.143,1.227],[-0.991,2.159,1.231],[-0.966,2.174,1.235],[-0.94,2.19,1.24],[-0.867,2.233,1.253],[-0.799,2.272,1.263],[-0.735,2.308,1.268],[-0.672,2.343,1.268],[-0.609,2.376,1.264],[-0.544,2.41,1.255],[-0.475,2.444,1.24],[-0.4,2.48,1.22],[-0.352,2.502,1.206],[-0.307,2.52,1.191],[-0.264,2.535,1.175],[-0.224,2.549,1.157],[-0.186,2.563,1.135],[-0.15,2.577,1.109],[-0.114,2.592,1.078],[-0.08,2.61,1.04],[-0.06,2.62,1.011],[-0.044,2.627,0.981],[-0.032,2.631,0.95],[-0.023,2.635,0.918],[-0.017,2.641,0.887],[-0.011,2.651,0.857],[-0.006,2.667,0.827],[0.0,2.69,0.8],[0.003,2.704,0.789],[0.004,2.719,0.781],[0.004,2.734,0.776],[0.003,2.75,0.772],[0.002,2.767,0.77],[0.001,2.784,0.768],[0.0,2.801,0.765],[0.0,2.82,0.76]],"Tube_6_uf":[[0.175,2.02,0.91],[0.175,2.019,0.924],[0.174,2.018,0.937],[0.173,2.016,0.949],[0.172,2.015,0.961],[0.172,2.014,0.973],[0.172,2.014,0.985],[0.173,2.016,0.997],[0.175,2.02,1.01],[0.18,2.028,1.029],[0.184,2.038,1.046],[0.19,2.048,1.06],[0.196,2.06,1.073],[0.203,2.073,1.084],[0.211,2.087,1.094],[0.22,2.103,1.102],[0.23,2.12,1.11],[0.255,2.161,1.124],[0.28,2.2,1.133],[0.303,2.237,1.136],[0.326,2.273,1.135],[0.35,2.308,1.129],[0.375,2.344,1.12],[0.401,2.381,1.106],[0.43,2.42,1.09],[0.456,2.453,1.073],[0.48,2.481,1.055],[0.503,2.506,1.035],[0.524,2.528,1.013],[0.544,2.549,0.989],[0.564,2.571,0.962],[0.582,2.594,0.933],[0.6,2.62,0.9],[0.608,2.633,0.882],[0.615,2.642,0.862],[0.62,2.65,0.843],[0.624,2.658,0.824],[0.627,2.666,0.805],[0.63,2.677,0.788],[0.632,2.691,0.773],[0.635,2.71,0.76],[0.636,2.724,0.754],[0.637,2.737,0.751],[0.637,2.75,0.751],[0.637,2.763,0.752],[0.636,2.776,0.755],[0.636,2.79,0.757],[0.635,2.804,0.759],[0.635,2.82,0.76]],"Tube_7_ro":[[0.135,4.58,0.76],[0.135,4.595,0.76],[0.134,4.61,0.758],[0.132,4.623,0.757],[0.131,4.636,0.756],[0.131,4.649,0.755],[0.131,4.662,0.755],[0.132,4.675,0.757],[0.135,4.69,0.76],[0.145,4.729,0.772],[0.154,4.763,0.786],[0.165,4.794,0.802],[0.178,4.823,0.819],[0.192,4.849,0.838],[0.211,4.873,0.858],[0.233,4.897,0.879],[0.26,4.92,0.9],[0.294,4.944,0.925],[0.328,4.963,0.948],[0.362,4.976,0.969],[0.396,4.986,0.99],[0.433,4.992,1.009],[0.472,4.996,1.027],[0.514,4.998,1.044],[0.56,5.0,1.06],[0.598,5.0,1.073],[0.634,4.999,1.084],[0.668,4.995,1.095],[0.701,4.99,1.102],[0.734,4.982,1.108],[0.768,4.973,1.109],[0.803,4.963,1.107],[0.84,4.95,1.1],[0.859,4.943,1.095],[0.875,4.935,1.089],[0.89,4.927,1.082],[0.903,4.918,1.074],[0.915,4.91,1.064],[0.926,4.902,1.052],[0.936,4.896,1.037],[0.945,4.89,1.02],[0.951,4.886,1.002],[0.954,4.885,0.986],[0.955,4.884,0.969],[0.953,4.885,0.952],[0.951,4.887,0.936],[0.948,4.888,0.918],[0.946,4.889,0.9],[0.945,4.89,0.88]],"Tube_8_uf":[[0.635,4.66,0.76],[0.634,4.674,0.76],[0.633,4.687,0.76],[0.632,4.699,0.76],[0.63,4.711,0.76],[0.63,4.722,0.76],[0.63,4.734,0.76],[0.631,4.747,0.76],[0.635,4.76,0.76],[0.642,4.779,0.76],[0.649,4.796,0.76],[0.657,4.812,0.76],[0.666,4.827,0.76],[0.677,4.84,0.76],[0.689,4.853,0.76],[0.703,4.864,0.76],[0.72,4.875,0.76],[0.735,4.882,0.76],[0.749,4.887,0.76],[0.764,4.889,0.76],[0.778,4.889,0.76],[0.792,4.889,0.76],[0.807,4.889,0.76],[0.823,4.889,0.76],[0.84,4.89,0.76]],"Tube_9_pure":[[1.05,4.89,0.76],[1.067,4.888,0.76],[1.083,4.887,0.76],[1.098,4.887,0.76],[1.112,4.886,0.76],[1.127,4.885,0.76],[1.141,4.883,0.76],[1.155,4.878,0.76],[1.17,4.87,0.76],[1.186,4.859,0.76],[1.199,4.848,0.76],[1.211,4.836,0.76],[1.221,4.823,0.76],[1.229,4.81,0.76],[1.237,4.795,0.76],[1.244,4.778,0.76],[1.25,4.76,0.76],[1.253,4.747,0.76],[1.255,4.734,0.76],[1.255,4.722,0.76],[1.255,4.711,0.76],[1.253,4.699,0.76],[1.252,4.687,0.76],[1.25,4.674,0.76],[1.25,4.66,0.76]],"Tube_10_pure":[[1.25,2.82,0.76],[1.25,2.809,0.759],[1.249,2.798,0.758],[1.247,2.788,0.757],[1.246,2.778,0.755],[1.246,2.769,0.754],[1.246,2.759,0.755],[1.247,2.75,0.756],[1.25,2.74,0.76],[1.263,2.713,0.777],[1.277,2.694,0.798],[1.293,2.68,0.821],[1.31,2.671,0.845],[1.329,2.662,0.87],[1.348,2.653,0.895],[1.369,2.639,0.918],[1.39,2.62,0.94],[1.408,2.601,0.956],[1.426,2.584,0.97],[1.444,2.567,0.981],[1.461,2.55,0.991],[1.476,2.532,1.0],[1.491,2.511,1.007],[1.504,2.487,1.014],[1.515,2.46,1.02],[1.523,2.431,1.025],[1.527,2.404,1.028],[1.529,2.378,1.028],[1.528,2.352,1.027],[1.526,2.326,1.026],[1.523,2.299,1.024],[1.521,2.271,1.022],[1.52,2.24,1.02],[1.52,2.201,1.019],[1.522,2.164,1.02],[1.524,2.13,1.02],[1.525,2.097,1.02],[1.525,2.064,1.019],[1.523,2.031,1.016],[1.518,1.997,1.01],[1.51,1.96,1.0],[1.502,1.934,0.991],[1.492,1.912,0.98],[1.482,1.893,0.968],[1.471,1.875,0.956],[1.459,1.858,0.943],[1.446,1.841,0.929],[1.433,1.822,0.915],[1.42,1.8,0.9]],"Tube_waste":[[-0.135,4.58,0.76],[-0.135,4.595,0.76],[-0.133,4.61,0.759],[-0.132,4.623,0.758],[-0.131,4.636,0.757],[-0.13,4.649,0.757],[-0.13,4.662,0.757],[-0.132,4.675,0.758],[-0.135,4.69,0.76],[-0.142,4.717,0.765],[-0.149,4.744,0.77],[-0.157,4.771,0.775],[-0.166,4.795,0.782],[-0.177,4.815,0.789],[-0.191,4.83,0.798],[-0.208,4.839,0.808],[-0.23,4.84,0.82],[-0.261,4.829,0.836],[-0.282,4.808,0.847],[-0.297,4.78,0.853],[-0.306,4.745,0.856],[-0.312,4.705,0.857],[-0.315,4.664,0.857],[-0.319,4.621,0.858],[-0.325,4.58,0.86],[-0.34,4.473,0.868],[-0.348,4.375,0.871],[-0.349,4.281,0.871],[-0.346,4.191,0.87],[-0.341,4.101,0.869],[-0.335,4.007,0.871],[-0.33,3.908,0.878],[-0.328,3.8,0.89],[-0.328,3.708,0.906],[-0.329,3.626,0.925],[-0.33,3.549,0.947],[-0.331,3.475,0.97],[-0.331,3.401,0.994],[-0.331,3.324,1.015],[-0.33,3.242,1.035],[-0.328,3.15,1.05],[-0.326,3.102,1.056],[-0.325,3.057,1.059],[-0.322,3.016,1.06],[-0.32,2.975,1.061],[-0.317,2.935,1.06],[-0.315,2.893,1.059],[-0.312,2.849,1.059],[-0.31,2.8,1.06],[-0.308,2.744,1.062],[-0.305,2.694,1.064],[-0.303,2.646,1.067],[-0.301,2.6,1.069],[-0.3,2.554,1.071],[-0.298,2.506,1.072],[-0.296,2.456,1.072],[-0.295,2.4,1.07],[-0.294,2.347,1.068],[-0.294,2.298,1.068],[-0.294,2.252,1.067],[-0.294,2.207,1.065],[-0.294,2.163,1.062],[-0.293,2.118,1.055],[-0.292,2.071,1.045],[-0.29,2.02,1.03],[-0.288,1.987,1.017],[-0.286,1.958,1.004],[-0.284,1.931,0.988],[-0.281,1.907,0.972],[-0.279,1.882,0.955],[-0.276,1.857,0.937],[-0.273,1.83,0.919],[-0.27,1.8,0.9]]};
