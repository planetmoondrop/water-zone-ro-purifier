// @ts-nocheck - the 3D engine below is plain JavaScript; the props of PurifierHero are typed.
"use client";
/* eslint-disable */
//
// SETUP
//   1. npm i three
//   2. Keep this file and purifier-model.js in the same folder. Nothing goes in "public".
//   3. <PurifierHero />
//
// It turns slowly by itself. Hover (or tap, or press Enter) and it comes apart to show the water moving inside.
// Drag to turn it in any direction (arrow keys also work). It never turns by itself while it is apart.
import { useEffect, useRef, type CSSProperties } from "react";

export interface PurifierHeroProps {
  /** A number of pixels or any CSS length. */
  height?: number | string;
  /** Soft blue glow behind the product. */
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function PurifierHero({ height = 720, glow = true, className, style }: PurifierHeroProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => (host.current ? mountPurifier(host.current, { glow }) : undefined), [glow]);

  return (
    <div
      ref={host}
      className={className}
      role="button"
      tabIndex={0}
      aria-label="3D water purifier. Press Enter to see inside, arrow keys to turn it."
      style={{ position: "relative", width: "100%", height, cursor: "grab", ...style }}
    />
  );
}

// ---- EDIT HERE ------------------------------------------------------------
const SPIN_SECONDS = 16; // one full turn
const OPEN_SECONDS = 1.7; // time to come apart
const OPEN_FROM = -54, OPEN_TO = -38; // degrees; it opens only when facing within this range, so the filters are in view
const DRAG_SPEED = 0.45; // degrees turned per pixel dragged
const FILL_SECONDS = 7; // time for the tank to fill
// How far each part moves when open: right, up, forward
const APART = {
  Chassis: [0.42, 0.3, -1.75],
  Cover: [-1.86, 0.2, 2.7],
  Module: [-1.86, 0.2, 3.02],
  Panel: [-1.86, 0.2, 3.3],
  Display: [-1.86, 0.2, 3.62],
  Filter_Sediment: [-0.45, 0.45, 0.45],
  Filter_PreCarbon: [-0.115, 0.45, 0.45],
  RO_Membrane: [0.32, 0.45, 0.45],
  Filter_UF: [0.985, 0.45, 0.45],
  Filter_CopperMineral: [1.3, 0.45, 0.45],
  Clip_0: [-0.45, 0.45, -0.35],
  Clip_1: [-0.115, 0.45, -0.35],
  Clip_2: [0.32, 0.45, -0.35],
  Clip_3: [0.985, 0.45, -0.35],
  Clip_4: [1.3, 0.45, -0.35],
  Booster_Pump: [-0.3, -0.12, 0.55],
  Smart_Valve: [0.3, -0.12, 0.8],
  Control_Board: [0.75, -0.12, 0.45],
  Power_Supply: [1.1, -0.12, 0.45],
  Tank: [0.35, -1, 0],
  Window: [0.35, -1, 0.65],
  UV_LED: [0.25, -0.62, 0],
  Tap: [0.35, -0.98, 1.0],
  Lever: [0.35, -0.7, 1.0],
};
// ---------------------------------------------------------------------------

const rad = Math.PI / 180, clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };

function mountPurifier(host, options) {
  let gone = false, tries = 0, stop = () => {}; stop = startPurifier(host, options, again);
  function again() { if (!gone && tries++ < 4) { stop(); stop = startPurifier(host, options, again); } }
  return () => { gone = true; stop(); };
}

function startPurifier(host, { glow = true } = {}, again) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, noHover = matchMedia('(hover: none)').matches;
  const undo = []; let dead = false, raf = 0, canvas = null, note = null;
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); undo.push(() => t.removeEventListener(e, f, o)); };
  const fail = (t, e) => {
    if (dead) return; console.error('[PurifierHero]', t, e || '');
    if (!/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname)) return; // visitors see an empty area, developers see the reason
    note = document.createElement('p'); note.textContent = 'PurifierHero: ' + t + ' ' + (e?.message || ''); note.style.cssText = 'position:absolute;inset:auto 16px 16px;margin:0;padding:12px 16px;border-radius:10px;background:#7f1d1d;color:#fff;font:14px/1.4 system-ui'; host.append(note);
  };
  (async () => {
    let T, GLTFLoader, MeshoptDecoder, model, r;
    try { [T, { GLTFLoader }, { MeshoptDecoder }] = await Promise.all([import('three'), import('three/examples/jsm/loaders/GLTFLoader.js'), import('three/examples/jsm/libs/meshopt_decoder.module.js')]); } catch (e) { return fail('three.js is missing. Run: npm i three.', e); }
    try { model = await import('./purifier-model.js'); } catch (e) { return fail('Keep purifier-model.js in the same folder as PurifierHero.tsx.', e); }
    if (dead) return;
    try { r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return fail('This browser could not start WebGL. Turn on hardware acceleration.', e); }
    undo.push(() => { r.dispose(); r.forceContextLoss(); });
    on(r.domElement, 'webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); if (!dead) { const f = () => { if (document.hidden) return; document.removeEventListener('visibilitychange', f); again(); }; document.addEventListener('visibilitychange', f); undo.push(() => document.removeEventListener('visibilitychange', f)); setTimeout(f, 300); } });
    try {
      r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.0;
      const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.5, 80), raw = (b) => { const t = atob(b), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }, bytes = raw(model.MODEL);
      // Decode the images straight from memory. No blob: or network address is used, so a strict Content Security Policy cannot drop them.
      const picture = async (data, type) => { let img; const blob = new Blob([data], { type }); try { img = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { img = new Image(); img.src = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); }); await img.decode(); } const t = new T.Texture(img); t.flipY = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.needsUpdate = true; return t; };
      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).register((g) => ({ name: 'EXT_texture_webp', loadTexture: async (i) => { const d = g.json.textures[i], im = g.json.images[d.extensions?.EXT_texture_webp?.source ?? d.source], t = await picture(await g.getDependency('bufferView', im.bufferView), im.mimeType); g.associations.set(t, { textures: i }); return t; } }));
      const [gltf, light] = await Promise.all([loader.parseAsync(bytes.buffer, ''), picture(raw(model.LIGHT.split(',')[1]), 'image/webp')]);
      if (dead) return; light.colorSpace = T.NoColorSpace; light.anisotropy = 4;

      // Dark-blue studio: white soft boxes in front, blue light from behind
      const studio = new T.Scene(); studio.background = new T.Color(0.07, 0.13, 0.25);
      const box = (p, w, h, k, c) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); studio.add(m); };
      box([-8, 7, 9], 7, 8, 4.4, '#ffffff'); box([10, 2, 6], 2.4, 11, 3.2, '#dff1ff'); box([0, 12, 2], 10, 6, 2.6, '#eaf4ff'); box([-9, 1, -8], 3, 12, 5, '#3aa0ff'); box([9, 3, -9], 4, 12, 4.5, '#38d6f5'); box([1, 1, 15], 15, 13, 1.35, '#eef6ff'); box([-14, 2, 3], 5, 12, 1.6, '#f4f9ff');
      const pm = new T.PMREMGenerator(r); scene.environment = pm.fromScene(studio, 0.015).texture;
      const key = new T.DirectionalLight('#fff8ef', 1.15); key.position.set(-5, 7, 9); const rim = new T.DirectionalLight('#6fbcff', 1.2); rim.position.set(6, 3, -8); const rim2 = new T.DirectionalLight('#5b98ff', 0.45); rim2.position.set(-7, 1, -7); scene.add(key, rim, rim2);

      const chunk = T.ShaderChunk.lights_fragment_maps.replace('lightMapTexel.rgb * lightMapIntensity', 'lightMapTexel.rgb * lightMapTexel.rgb * 4.0 * lightMapIntensity').replace(/\w*irradiance \+= getIBLIrradiance\([^;]*;/gi, '');
      const occ = T.ShaderChunk.aomap_fragment.replace(/reflectedLight\.indirectDiffuse \*=[^;]*;/g, '');
      const lights = [0, 1].map((c) => { const t = light.clone(); t.channel = c; t.needsUpdate = true; return t; });
      const bake = (m, k = 1.0) => { m.lightMap = lights[m.aoMap.channel || 0]; m.lightMapIntensity = Math.PI * k * 0.86; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', chunk).replace('#include <aomap_fragment>', occ); }; m.customProgramCacheKey = () => 'baked'; };

      const turn = new T.Group(), body = new T.Group(); turn.add(body); scene.add(turn);
      const unit = gltf.scene.getObjectByName('Purifier'), roll = gltf.scene.getObjectByName('Membrane'); body.add(unit, roll); const find = (n) => unit.getObjectByName(n);
      const CLEAR = { ClearPC: 0.15, Window: 0.14, TankWater: 0.5, TankWaterTop: 0.7 }, seen = new Set(), mats = {};
      for (const g of [unit, roll]) g.traverse((o) => { if (!o.isMesh) return; const m = o.material, n = m.name; if (n in CLEAR) o.renderOrder = /Water/.test(n) ? 2 : 5; if (seen.has(m)) return; seen.add(m); mats[n] = m; m.forceSinglePass = true;
        if (n in CLEAR) { m.transparent = true; m.opacity = CLEAR[n]; m.depthWrite = false; m.envMapIntensity = 1.2; }
        if (m.aoMap) bake(m); else if (/Mineral|Bead/.test(n)) m.envMapIntensity = 0.9; if (m.map) m.map.anisotropy = 8; });
      // the front glass is dark from behind: its picture only shows on the front
      find('Display').traverse((q) => { if (!q.isMesh) return; const g = q.geometry.clone(), P = g.attributes.position, I = g.index.array, keep = []; q.updateMatrix(); const v = new T.Vector3(), z = Array.from({ length: P.count }, (_, i) => v.fromBufferAttribute(P, i).applyMatrix4(q.matrix).z), back = Math.min(...z) + 0.002; for (let i = 0; i < I.length; i += 3) if (Math.max(z[I[i]], z[I[i + 1]], z[I[i + 2]]) > back) keep.push(I[i], I[i + 1], I[i + 2]); g.setIndex(keep); q.geometry = g; q.material.onBeforeCompile = (u) => { u.fragmentShader = u.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (!gl_FrontFacing) totalEmissiveRadiance *= 0.;'); }; });
      if (mats.Display) mats.Display.envMapIntensity = 0.8; if (mats.RoseGold) mats.RoseGold.aoMapIntensity = 0.3;
      if (mats.TankWater) { mats.TankWater.color.set('#1a9be6'); mats.TankWater.emissive?.set('#0869c4'); mats.TankWater.emissiveIntensity = 0.6; mats.TankWater.opacity = 0.62; }

      // Parts that move
      // A part mounted on another one rides along with it and only then lifts off, so surfaces never cross on the way
      const RIDES = { Module: 'Cover', Panel: 'Module', Display: 'Panel', Window: 'Tank', UV_LED: 'Tank', Tap: 'Tank', Lever: 'Tap' };
      const DELAY = { Cover: 0, Module: 0.1, Panel: 0.13, Display: 0.16, Chassis: 0.05, Tank: 0.08, Window: 0.18, UV_LED: 0.16, Tap: 0.18, Lever: 0.24 };
      const parts = Object.entries(APART).map(([n, p], i) => { const o = find(n); return o && { n, o, to: new T.Vector3(...p), at: o.position.clone(), d: DELAY[n] ?? 0.16 + (i % 5) * 0.03, off: new T.Vector3() }; }).filter(Boolean);
      for (const p of parts) { p.on = parts.find((q) => q.n === RIDES[p.n]); p.own = p.on ? p.to.clone().sub(p.on.to) : p.to; } parts.sort((a, b) => depthOf(a) - depthOf(b)); function depthOf(p) { return p.on ? 1 + depthOf(p.on) : 0; }
      // Corners of everything in its open position, used to keep it all in view at any angle
      scene.updateMatrixWorld(true); const corners = []; const addBox = (b) => { for (let i = 0; i < 8; i++) corners.push(new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z)); };
      for (const q of parts) if (q.n !== 'Lever') addBox(new T.Box3().setFromObject(q.o).translate(q.to)); addBox(new T.Box3(new T.Vector3(-1.4, 5, 1.1), new T.Vector3(2.4, 5.86, 1.3)));
      // Fades keep the same shader and depth settings from start to end: nothing pops and nothing is recompiled mid-way
      const fader = (o, keep) => { const L = []; o.traverse((q) => { if (!q.isMesh || (keep && keep.test(q.material.name))) return; const base = q.material.transparent ? q.material.opacity : 1, m = q.material.clone(); m.forceSinglePass = true; m.transparent = true; m.depthWrite = base === 1; if (m.aoMap) bake(m); q.material = m; if (base < 1) q.renderOrder = 5; L.push([q, m, base]); }); let was = -1; return (a) => { if (Math.abs(a - was) < 1e-4) return; was = a; for (const [q, m, b] of L) { q.visible = a > 0.012; m.opacity = b * a; } }; };
      const tubes = ['Tubing', 'Merge_Tee', 'TDS_Sensor_In', 'TDS_Sensor_Out'].map(find).filter(Boolean).map((o) => fader(o));
      const fadeRO = fader(find('RO_Membrane')), fadeCarbon = fader(find('Filter_PreCarbon'), /CarbonBead|BluePP|Chip/);

      // ---- water between the parts, drawn at their open positions
      const pulse = (pts, color, radius = 0.026, smooth = 0.5) => { const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), false, 'catmullrom', smooth), len = c.getLength();
        const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 0 }, n: { value: len / 0.55 }, g: { value: 0 }, c: { value: new T.Color(color) } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: 'varying vec2 v;uniform float t,a,n,g;uniform vec3 c;void main(){float p=fract(v.x*n-t);float k=smoothstep(.05,.7,p)*(1.-smoothstep(.76,.98,p));float e=smoothstep(0.,.05,v.x)*(1.-smoothstep(.95,1.,v.x));gl_FragColor=vec4(mix(c,vec3(1.),k*.55),(.2+.8*k)*a*e*step(v.x,g));}' });
        const o = new T.Mesh(new T.TubeGeometry(c, Math.ceil(len * 22), radius, 10), m); o.renderOrder = 4; o.frustumCulled = false; body.add(o); return m; };
      const X = [-1.72, -0.75, 0.32, 1.62, 2.55], hi = 5.12, lo = 3.3, z = 1.21, V = [0, 1.95, 1.82];
      const lines = [
        { k: 'all', m: pulse([[X[0] - 0.02, 2.72, z + 0.12], [X[0], 2.98, z + 0.03], [X[0], lo, z]], '#7fd4ff') },
        { k: 'all', m: pulse([[X[0], hi, z], [X[0], hi + 0.25, z], [(X[0] + X[1]) / 2, hi + 0.44, z], [X[1], hi + 0.25, z], [X[1], hi, z]], '#7fd4ff') },
        { k: 'all', m: pulse([[X[1], lo, z], [X[1], lo - 0.35, z + 0.03], [-0.35, 2.5, z + 0.35], [0.1, 2.28, z + 0.72], [0.205, V[1], V[2]]], '#7fd4ff') },
        { k: 'uf', m: pulse([[0.475, V[1], V[2]], [0.62, 2.2, z + 0.75], [1.2, 2.6, z + 0.35], [X[3], lo - 0.3, z + 0.03], [X[3], lo, z]], '#4dffd8') },
        { k: 'uf', m: pulse([[X[3], hi, z], [X[3], hi + 0.25, z], [(X[3] + X[4]) / 2, hi + 0.42, z], [X[4], hi + 0.25, z], [X[4], hi, z]], '#4dffd8') },
        { k: 'ro', m: pulse([[0.73, 1.9, 1.45], [0.85, 1.72, 1.8], [-0.2, 1.6, 2.0], [-1.3, 1.72, 1.9], [-1.59, 2.08, 1.68]], '#58b4ff') },
        { k: 'ro', m: pulse([[-1.41, 1.95, 1.68], [-1.0, 2.15, 1.95], [-0.1, 2.6, 1.6], [X[2], lo - 0.35, z + 0.05], [X[2], lo - 0.05, z]], '#58b4ff') },
        { k: 'ro', m: pulse([[X[2], hi + 0.1, z], [X[2], hi + 0.4, z], [1.3, hi + 0.72, z], [X[4] - 0.05, hi + 0.4, z], [X[4], hi, z]], '#58b4ff') },
        { k: 'all', m: pulse([[X[4], lo, z], [X[4] + 0.08, lo - 0.45, z], [2.78, 2.2, 1.2], [2.35, 1.42, 1.25], [1.25, 1.22, 1.3], [0.7, 1.12, 1.3], [0.65, 0.92, 1.3], [0.65, 0.7, 1.3]], '#9be7ff') },
      ];
      // ---- inside the filters
      const rnd = (a, b) => a + Math.random() * (b - a), tmp = new T.Object3D();
      const swarm = (geo, color, n, parent, glowK = 0.35) => { const o = new T.InstancedMesh(geo, new T.MeshStandardMaterial({ color, roughness: 0.5, emissive: color, emissiveIntensity: glowK }), n); o.frustumCulled = false; o.renderOrder = 3; parent.add(o); return { o, s: Array.from({ length: n }, () => [Math.random(), rnd(0, 6.283), rnd(0.7, 1.3), rnd(-1, 1)]) }; };
      const run = (w, i, f) => { w.o.visible = i > 0.02; if (!w.o.visible) return; w.s.forEach((q, k) => { tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); f(q, k); tmp.scale.multiplyScalar(i); tmp.updateMatrix(); w.o.setMatrixAt(k, tmp.matrix); }); w.o.instanceMatrix.needsUpdate = true; };
      const ball = new T.SphereGeometry(1, 10, 8), rock = new T.IcosahedronGeometry(1, 0), cube = new T.BoxGeometry(1, 1, 1);
      const dirt = swarm(rock, '#c08a4a', 90, find('Filter_Sediment'), 0.25), smell = swarm(ball, '#c9e265', 60, find('Filter_PreCarbon'), 0.6), germs = swarm(ball, '#ff7a8a', 34, find('Filter_UF'), 0.5), fresh = swarm(ball, '#c9f4ff', 60, find('Filter_CopperMineral'), 0.5);
      const drops = swarm(ball, '#38b2ff', 60, roll, 0.7), salts = swarm(cube, '#ff5a45', 42, roll, 0.5);
      const fibre = new T.Mesh(new T.CylinderGeometry(0.236, 0.236, 0.95, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.NormalBlending, uniforms: { t: { value: 0 }, a: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float t,a;float h(float x){return fract(sin(x*91.7)*4375.5);}void main(){float c=floor(v.x*52.);float p=fract(v.y*1.4-t*(.5+h(c)*.6)+h(c+3.));float k=smoothstep(.55,.9,p)*(1.-smoothstep(.93,1.,p));gl_FragColor=vec4(.2,.95,.8,k*a*.85*smoothstep(0.,.1,v.y)*(1.-smoothstep(.9,1.,v.y)));}' })); fibre.position.set(0.635, 3.65, 0.76); fibre.renderOrder = 4; find('Filter_UF').add(fibre);

      // Membrane: sits inside the RO cartridge, then unrolls
      roll.scale.setScalar(0.6); roll.rotation.set(0, 80 * rad, Math.PI / 2, 'YXZ'); const rollAt = new T.Vector3(0, 3.66, 0.76);
      // keep the rolled element and its centre tube, drop the cut-open housing around it
      roll.updateMatrixWorld(true); const inv = roll.matrixWorld.clone().invert(), vv = new T.Vector3();
      roll.traverse((q) => { if (!q.isMesh) return; const n = q.material.name; if (/CutFace|BluePP/.test(n)) { q.visible = false; return; } if (n !== 'WhitePP') return; const g = q.geometry.clone(), P = g.attributes.position, I = g.index.array, M = inv.clone().multiply(q.matrixWorld), keepI = [], xOf = new Float32Array(P.count); for (let i = 0; i < P.count; i++) xOf[i] = vv.fromBufferAttribute(P, i).applyMatrix4(M).x; for (let i = 0; i < I.length; i += 3) if (Math.max(xOf[I[i]], xOf[I[i + 1]], xOf[I[i + 2]]) > -0.6) keepI.push(I[i], I[i + 1], I[i + 2]); g.setIndex(keepI); q.geometry = g; });
      const weave = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.lineWidth = 5; for (let k = -256; k < 512; k += 16) for (const [s, a, b] of [['#2a86d8', k, k + 256], ['#63b4f2', k + 256, k]]) { x.strokeStyle = s; x.beginPath(); x.moveTo(a, 0); x.lineTo(b, 256); x.stroke(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })();
      const XN = 20, N = 50, leaf = (len, h, opt) => { const geo = new T.PlaneGeometry(1, 1, XN, N), m = new T.Mesh(geo, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.45, ...opt })); m.frustumCulled = false; roll.add(m);
        return (u) => { m.visible = u > 0.01; if (!m.visible) return; const L = Math.max(0.02, len * u), R = 0.251 + h, p = geo.attributes.position, q = geo.attributes.uv; let d = 0, pz = 0, py = 0; for (let i = 0; i <= N; i++) { let zz, y; if (i <= 16) { const a = -Math.PI / 2 + 1.4 * (1 - i / 16); zz = -R * Math.cos(a); y = R * Math.sin(a); } else { const f = (i - 16) / (N - 16), s = L * f; zz = s; y = -R - 0.32 * f * f * u * (0.5 + h * 14) + 0.012 * Math.sin(s * 9) * u; } if (i) d += Math.hypot(zz - pz, y - py); pz = zz; py = y; for (let j = 0; j <= XN; j++) { const k = i * (XN + 1) + j, x = -0.26 + 1.255 * j / XN; p.setXYZ(k, x, y, zz); q.setXY(k, x / 0.5, d / 0.5); } } p.needsUpdate = q.needsUpdate = true; geo.computeVertexNormals(); }; };
      const leaves = [leaf(1.5, 0.036, { color: '#eef5fa' }), leaf(1.24, 0.024, { color: '#e3bd86', roughness: 0.9 }), leaf(0.98, 0.012, { color: '#eef5fa' }), leaf(0.72, 0.003, { map: weave, alphaTest: 0.4 })];

      // Tank: see-through while open; it fills through an inlet in the lid
      const shell = []; find('Tank').traverse((q) => { if (q.isMesh && !/TankWater/.test(q.material.name)) shell.push(q); });
      const shellMats = shell.map((q) => { const m = q.material.clone(); m.forceSinglePass = true; m.transparent = true; m.depthWrite = false; bake(m); const base = m.onBeforeCompile; m.onBeforeCompile = (u) => { base(u); u.fragmentShader = u.fragmentShader.replace('#include <opaque_fragment>', 'float edge = pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.5); diffuseColor.a = mix(diffuseColor.a, 1., edge * .75);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'shell'; q.material = m; q.renderOrder = 6; const z = new T.Mesh(q.geometry, new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide, transparent: true })); z.material.forceSinglePass = true; z.renderOrder = 5.5; z.position.copy(q.position); z.quaternion.copy(q.quaternion); z.scale.copy(q.scale); q.parent.add(z); return m; });
      // the white inside of the tank, drawn behind the water while the shell is still solid
      const liner = shell.map((q) => { const m = q.material.clone(); m.side = T.FrontSide; m.forceSinglePass = true; bake(m); const o = new T.Mesh(q.geometry, m); o.renderOrder = 1; o.position.copy(q.position); o.quaternion.copy(q.quaternion); o.scale.copy(q.scale); q.parent.add(o); return o; });
      const fadeTank = (a) => { for (const m of shellMats) m.opacity = a; const k = clamp((a - 0.2) / 0.8); for (const o of liner) { o.visible = k > 0.01; o.material.opacity = k; } };
      const LOW = 0.36, FULL = 1.3, SHUT_LEVEL = 0.98, FLOOR = 0.23, IN = [0.3, 1.3], tank = find('Tank'), flat = [], water = new T.Group(); let level = calm ? FULL : SHUT_LEVEL, pour = 0, fullFor = 0;
      water.position.y = FLOOR; tank.add(water); water.updateWorldMatrix(true, false); { const w = []; tank.traverse((q) => { if (q.isMesh && q.material.name === 'TankWater') w.push(q); }); w.forEach((q) => { water.attach(q); q.material.depthWrite = true; q.renderOrder = 3; // open the top: the moving surface closes it
        const g = q.geometry.clone(), P = g.attributes.position, I = g.index.array, keep = [], h = new Float32Array(P.count), v = new T.Vector3(); let top = -9; q.updateMatrix(); for (let i = 0; i < P.count; i++) { h[i] = v.fromBufferAttribute(P, i).applyMatrix4(q.matrix).y; top = Math.max(top, h[i]); } for (let i = 0; i < I.length; i += 3) if (Math.min(h[I[i]], h[I[i + 1]], h[I[i + 2]]) < top - 0.02) keep.push(I[i], I[i + 1], I[i + 2]); g.setIndex(keep); q.geometry = g; }); }
      const inlet = new T.Mesh(new T.CylinderGeometry(0.075, 0.09, 0.1, 28), new T.MeshStandardMaterial({ color: '#1f6fd0', roughness: 0.35 })); inlet.position.set(IN[0], 1.7, IN[1]); tank.add(inlet);
      const stream = new T.Mesh(new T.CylinderGeometry(0.066, 0.046, 1, 20, 1, true).translate(0, -0.5, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 0 }, h: { value: 1 } }, vertexShader: 'varying vec2 v;varying float f;uniform float t;void main(){v=uv;vec3 p=position;p.xz*=1.+.16*sin(p.y*9.+t*16.);f=abs(normalize(normalMatrix*normal).z);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'varying vec2 v;varying float f;uniform float t,a,h;void main(){float y=(1.-v.y)*h;float s=.5+.5*sin(v.x*31.+sin(y*7.-t*9.)*1.6);float k=.5+.5*sin(y*22.-t*26.+v.x*12.);vec3 c=mix(vec3(.16,.6,.95),vec3(1.),.28*s+.3*k*s+.45*pow(1.-f,2.));gl_FragColor=vec4(c,a*(.72+.28*s));}' })); stream.position.set(IN[0], 1.64, IN[1]); stream.renderOrder = 4; tank.add(stream);
      const splash = swarm(ball, '#d8f5ff', 46, tank, 0.75), bubbles = swarm(ball, '#ffffff', 54, tank, 0.6); bubbles.o.material.transparent = splash.o.material.transparent = true; bubbles.o.material.opacity = 0.75; splash.o.renderOrder = 4; bubbles.o.renderOrder = 1.5; bubbles.o.material.depthWrite = false; tank.traverse((q) => { if (q.isMesh && q.material.name === 'TankWaterTop') flat.push(q); }); flat.forEach((q) => { q.visible = false; });
      const wave = new T.Mesh(new T.PlaneGeometry(3.03, 1.79, 44, 26).rotateX(-Math.PI / 2), new T.MeshPhysicalMaterial({ color: '#b4efff', roughness: 0.05, transparent: true, opacity: 0.72, depthWrite: true, side: T.DoubleSide, forceSinglePass: true, emissive: '#3cb4ee', emissiveIntensity: 0.4 })); wave.position.set(0, FULL, 1.26); wave.renderOrder = 2; tank.add(wave); const flatY = wave.geometry.attributes.position.array.slice();
      const beam = new T.Mesh(new T.CylinderGeometry(0.3, 0.72, 1.15, 32, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { a: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float a;void main(){gl_FragColor=vec4(.52,.42,1.,a*.5*v.y*v.y);}' })); beam.position.set(-0.75, 0.93, 1.72); beam.renderOrder = 4; tank.add(beam);
      const lamp = new T.Mesh(ball, new T.MeshBasicMaterial({ color: '#4dffb0' })); lamp.scale.setScalar(0.022); lamp.position.set(0.44, 2.5, 0.27); find('Control_Board').add(lamp);
      const coils = [-0.095, 0.175].map((x) => { const m = new T.Mesh(ball, new T.MeshBasicMaterial({ color: '#fff' })); m.scale.setScalar(0.03); m.position.set(x, 2.31, 0.79); find('Smart_Valve').add(m); return m; });
      // Soft glow behind the product
      let halo = null; if (glow) { halo = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { a: { value: 0.34 } }, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float a;float r(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){float d=length(v);float k=pow(max(0.,1.-d),2.);gl_FragColor=vec4(.13,.45,.95,max(0.,k*a+(r(gl_FragCoord.xy)-.5)/255.));}' })); halo.renderOrder = -5; scene.add(halo); }

      // ---- view
      const SHUT = { c: [0, 2.55, 1.14], fit: [4.9, 6.75] }, OPEN = { c: [-0.7, 2.0, 1.6], fit: [9.5, 7.6] };
      let W = 0, H = 0, E = 0, want = false, angle = 24 * rad, lift = 0, clock = 0, last = performance.now(), visible = true, frames = 0, grab = null, vx = 0, vy = 0, rest = 9, turning = null, view = null, aimed = '', aim = null, auto = noHover && !calm, autoAt = 0, leaveT = 0;
      let quality = 1, resized = true, unrolled = -1;
      const size = () => { W = host.clientWidth; H = host.clientHeight; resized = true; return !!(W && H); };
      const applySize = () => { resized = false; r.setPixelRatio(Math.max(Math.min(devicePixelRatio, W < 700 ? 1.75 : 2) * quality, Math.min(1, devicePixelRatio))); r.setSize(W, H, false); cam.aspect = W / H; aimed = ''; };
      // If a device cannot keep up, draw fewer pixels: checked while nothing is opening or closing
      // A browser that is simply limited to 30 frames a second (battery saver) gets its full sharpness back.
      let sum = 0, count = 0, before = 0, settled = false; const setQ = (q) => { quality = q; resized = true; };
      const pace = (gap) => { if (settled || gap > 250 || (E > 0 && E < 1)) return; sum += gap; if (++count < 40) return; const avg = sum / count; sum = count = 0; if (quality === 1) { if (avg > 20) { before = avg; setQ(0.62); } } else if (avg > before * 0.8) { setQ(1); settled = true; } else { settled = true; if (avg > 24) setQ(0.5); } host.dataset.pace = avg.toFixed(1); };
      const fitD = (f) => { const k = 2 * Math.tan(cam.fov * rad / 2); return Math.max(f[1] / k, f[0] / (k * cam.aspect)); };
      if (!size()) await new Promise((done) => { const o = new ResizeObserver(() => { if (dead || size()) { o.disconnect(); done(); } }); o.observe(host); undo.push(() => { o.disconnect(); done(); }); });
      if (dead) return;
      canvas = r.domElement; canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;pointer-events:none;opacity:0;transition:opacity .7s'; host.append(canvas);
      Object.assign(host.style, { touchAction: 'pan-y', userSelect: 'none', webkitUserSelect: 'none', webkitTouchCallout: 'none', webkitTapHighlightColor: 'transparent', cursor: 'grab' });
      const two = Math.PI * 2, wrap = (a) => a - two * Math.round(a / two);
      // Before opening, turn just far enough to face the visitor. While the parts are apart, only dragging turns it.
      const set = (v) => { if (v && !want && E < 0.02 && !grab) { const a = wrap(angle), lo_ = OPEN_FROM * rad, hi_ = OPEN_TO * rad, g = a < lo_ || a > hi_ ? [wrap(lo_ - a), wrap(hi_ - a)].sort((p, q) => Math.abs(p) - Math.abs(q))[0] : 0; turning = { from: angle, by: g, t: 0, s: calm || !g ? 0 : 0.35 + 0.17 * Math.abs(g) }; vx = vy = 0; } if (!v) turning = null; want = v; host.dataset.open = v; };
      const over = (e) => { const b = host.getBoundingClientRect(), x = (e.clientX - b.left) / W * 2 - 1, y = (e.clientY - b.top) / H * 2 - 1, k = 2 * Math.tan(cam.fov * rad / 2) * fitD(SHUT.fit); return Math.abs(x) < 3.9 / (k * cam.aspect) && Math.abs(y) < 5.9 / k; };
      const LIFT = [-34 * rad, 62 * rad], move = (dx, dy) => { angle += dx; lift = Math.min(LIFT[1], Math.max(LIFT[0], lift + dy)); };
      on(host, 'pointerdown', (e) => { if (e.button || grab) return; grab = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), far: 0, touch: e.pointerType === 'touch' }; vx = vy = 0; rest = 0; clearTimeout(leaveT); if (!grab.touch) { turning = null; try { host.setPointerCapture(e.pointerId); } catch {} host.style.cursor = 'grabbing'; } });
      on(host, 'pointermove', (e) => {
        if (grab && e.pointerId === grab.id) { const dx = e.clientX - grab.x, dy = e.clientY - grab.y, now = performance.now(), s = Math.max(0.008, (now - grab.at) / 1000), k = DRAG_SPEED * rad; grab.x = e.clientX; grab.y = e.clientY; grab.at = now; grab.far += Math.hypot(dx, dy); if (grab.far < 6) return; turning = null; autoAt = -8; move(dx * k, dy * k * 0.75); vx += (dx * k / s - vx) * 0.4; vy += (dy * k * 0.75 / s - vy) * 0.4; return; }
        if (e.pointerType === 'touch') return; clearTimeout(leaveT); if (!want && over(e)) set(true); });
      const drop = (e) => { if (!grab || e.pointerId !== grab.id) return; const g = grab; grab = null; rest = 0; host.style.cursor = 'grab'; if (calm || performance.now() - g.at > 90) vx = vy = 0; vx = Math.max(-2.8, Math.min(2.8, vx)); vy = Math.max(-1.6, Math.min(1.6, vy)); if (g.touch && e.type === 'pointerup' && g.far < 10) { auto = false; set(!want); } };
      on(host, 'pointerup', drop); on(host, 'pointercancel', drop);
      on(host, 'pointerleave', (e) => { if (e.pointerType === 'touch' || grab) return; clearTimeout(leaveT); leaveT = setTimeout(() => set(false), 220); });
      const KEYS = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
      on(host, 'keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(!want); } else if (e.key === 'Escape') set(false); else if (KEYS[e.key]) { e.preventDefault(); turning = null; rest = 0; move(KEYS[e.key][0] * rad, KEYS[e.key][1] * rad); } }); on(host, 'blur', () => set(false));
      const ro = new ResizeObserver(size), io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); ro.observe(host); io.observe(host); undo.push(() => { ro.disconnect(); io.disconnect(); clearTimeout(leaveT); });

      const c0 = new T.Vector3(...SHUT.c), c1 = new T.Vector3(...OPEN.c), pv = new T.Vector3(), M = new T.Matrix4(), M2 = new T.Matrix4();
      // Smallest distance, and sideways shift, that shows every open part from this angle
      const N3 = corners.length, X3 = new Float32Array(N3), Y3 = new Float32Array(N3), Z3 = new Float32Array(N3);
      const frame = (yaw, up) => { M.makeRotationX(up).multiply(M2.makeRotationY(yaw)); for (let i = 0; i < N3; i++) { pv.copy(corners[i]).sub(c1).applyMatrix4(M); X3[i] = pv.x; Y3[i] = pv.y; Z3[i] = pv.z; } const k = Math.tan(cam.fov * rad / 2); let d = 20, x = 0, y = 0; for (let n = 0; n < 6; n++) { let a = 9, b = -9, c = 9, f = -9; for (let i = 0; i < N3; i++) { const w = d - Z3[i], u = (X3[i] - x) / w, v = (Y3[i] - y) / w; if (u < a) a = u; if (u > b) b = u; if (v < c) c = v; if (v > f) f = v; } x += (a + b) / 2 * d; y += (c + f) / 2 * d; d *= 0.15 + 0.85 * 1.03 * Math.max((b - a) / (2 * k * cam.aspect), (f - c) / (2 * k)); } return { d, x, y }; };
      const tick = (ms) => {
        if (dead) return; raf = requestAnimationFrame(tick); const gap = ms - last, dt = Math.max(0, Math.min(gap / 1000, 0.05)); last = ms; if (!visible || document.hidden || !W || !H) return; pace(gap); if (resized) applySize(); clock += dt; const t = calm ? 2.2 : clock;
        if (auto && !grab) { autoAt += dt; if (autoAt > (want ? 11 : 5)) { autoAt = 0; set(!want); } }
        if (turning) { turning.t += dt; const f = turning.s ? clamp(turning.t / turning.s) : 1; angle = turning.from + turning.by * f * f * (3 - 2 * f); lift *= 1 - f; if (f === 1) turning = null; }
        const go = want && !turning; E = calm ? (want ? 1 : 0) : clamp(E + (go ? dt : want ? 0 : -dt) / OPEN_SECONDS); const e = ease(E), inner = ease((E - 0.62) / 0.38);
        // glide after a drag; then, only while closed, go back to turning slowly
        if (!grab) { move(vx * dt, vy * dt); const f = Math.exp(-dt * 4.2); vx *= f; vy *= f; rest += dt; }
        if (!calm && !want && !grab && E === 0) { const s = ease((rest - 1.2) / 1.6); angle += s * dt * two / SPIN_SECONDS; lift *= 1 - s * (1 - Math.exp(-dt * 2)); } else if (E > 0) rest = Math.min(rest, 0.9);
        const up = 9 * rad + lift; turn.rotation.y = angle; body.position.copy(c0).lerp(c1, e).negate(); if (!calm) body.position.y += 0.035 * Math.sin(clock * 1.1) * (1 - e);
        const key_ = angle.toFixed(4) + up.toFixed(4) + W + H; if (key_ !== aimed) { aimed = key_; aim = frame(angle, up); } if (!view || E < 0.05 || calm) view = { ...aim }; else { const f = 1 - Math.exp(-dt * 7); for (const k in view) view[k] += (aim[k] - view[k]) * f; }
        const dist = fitD(SHUT.fit) + (view.d - fitD(SHUT.fit)) * e; cam.position.set(0, Math.sin(up), Math.cos(up)).multiplyScalar(dist); cam.lookAt(0, 0, 0); cam.near = Math.max(1, dist - 8.5); cam.far = dist * 2.4; cam.updateProjectionMatrix(); turn.position.set(-view.x, -view.y * Math.cos(up), view.y * Math.sin(up)).multiplyScalar(e);
        for (const p of parts) { p.off.copy(p.own).multiplyScalar(ease((E - p.d) / 0.72)); if (p.on) p.off.add(p.on.off); p.o.position.copy(p.at).add(p.off); }
        const q = ease((E - 0.16) / 0.7), ghost = 1 - clamp((E - 0.02) / 0.22); tubes.forEach((f) => f(ghost)); fadeRO(1 - inner); fadeCarbon(1 - 0.8 * inner); fadeTank(1 - 0.8 * ease((E - 0.35) / 0.5));
        roll.visible = E > 0.3; const R = find('RO_Membrane').position; roll.position.copy(rollAt).add(R);
        const u = roll.visible ? ease((inner - 0.15) / 0.85) : 0; if (roll.visible && u !== unrolled) { unrolled = u; leaves.forEach((f) => f(u)); }
        const ro_ = Math.floor(t / 5) % 2 === 1; for (const l of lines) { const k = l.k === 'all' || (l.k === 'ro') === ro_, un = l.m.uniforms; un.a.value += ((k ? inner : 0) * (l === lines[lines.length - 1] ? 0.15 + 0.85 * pour : 1) - un.a.value) * Math.min(1, dt * 5 + (calm ? 1 : 0)); un.g.value = ease((E - 0.7) / 0.3) * 1.01; un.t.value = t * 1.1; }
        run(dirt, inner, ([s, a, k]) => { const f = (s + t * 0.17 * k) % 1, g = Math.min(1, f * 1.7), rr = 0.238 - 0.036 * g; tmp.position.set(-1.27 + rr * Math.cos(a + f), 3.18 + ((s * 7.3 + k) % 1) * 0.98 - 0.2 * (1 - g), 0.76 + rr * Math.sin(a + f)); tmp.scale.setScalar(0.017 * k * Math.min(1, f * 9, (1 - f) * 9)); });
        run(smell, inner, ([s, a, k]) => { const f = (s + t * 0.15 * k) % 1, rr = 0.262 - 0.05 * f; tmp.position.set(-0.635 + rr * Math.cos(a), 4.3 - 1.05 * f, 0.76 + rr * Math.sin(a)); tmp.scale.setScalar(0.02 * k * Math.min(1, f * 8) * (1 - f)); });
        run(germs, inner, ([s, a, k, j]) => { const f = (s + t * 0.1 * k) % 1; tmp.position.set(0.635 + 0.249 * Math.cos(a + 0.3 * Math.sin(t + j * 9)), 3.2 + 0.22 * f + 0.03 * j, 0.76 + 0.249 * Math.sin(a + 0.3 * Math.sin(t + j * 9))); tmp.scale.setScalar(0.015 * k * Math.min(1, f * 7, (1 - f) * 7)); });
        run(fresh, inner, ([s, a, k]) => { const f = (s + t * 0.2 * k) % 1; tmp.position.set(1.25 + 0.243 * Math.cos(a + f * 2), 4.22 - 1.05 * f, 0.76 + 0.243 * Math.sin(a + f * 2)); tmp.scale.setScalar(0.013 * k * Math.min(1, f * 9, (1 - f) * 9)); });
        fibre.material.uniforms.a.value = inner; fibre.material.uniforms.t.value = t; fibre.visible = inner > 0.02;
        run(drops, u, ([s, , k, j], i) => { const f = (s + t * 0.13 * k) % 1, x = -0.18 + ((i * 0.618) % 1) * 1.08; if (f < 0.62) tmp.position.set(x, -0.262 - 0.01 * Math.abs(j), 0.78 * (1 - f / 0.62)); else { const g = (f - 0.72) / 0.28; tmp.position.set(1.0 + 0.95 * g, 0.03 * j, 0.03 * Math.cos(i)); } tmp.scale.setScalar(f >= 0.62 && f < 0.72 ? 0.0001 : 0.018 * Math.min(1, f * 14, (1 - f) * 9)); });
        run(salts, u, ([s, , k, j]) => { const f = (s + t * 0.11 * k) % 1; tmp.position.set(-0.22 + 1.45 * f, -0.275, 0.12 + 0.62 * Math.abs(j)); tmp.rotation.set(t * k, s * 9, t); tmp.scale.setScalar(0.022 * Math.min(1, f * 12, (1 - f) * 8)); });
        // tank: pour, rise, hold, then go down again as if someone took a glass
        if (!calm) { if (want && E === 1) { if (level < FULL && fullFor === 0) level = Math.min(FULL, level + dt * (FULL - LOW) / FILL_SECONDS); else { fullFor += dt; if (fullFor > 4) level = Math.max(LOW, level - dt * (FULL - LOW) / 2.6); if (level === LOW) fullFor = 0; } } else { fullFor = 0; level += ((want ? LOW : SHUT_LEVEL) - level) * (1 - Math.exp(-dt * (turning ? 0 : 3.2))); } pour += ((want && E === 1 && fullFor === 0 ? 1 : 0) - pour) * (1 - Math.exp(-dt * 5)); }
        water.scale.y = Math.max(0.01, level - FLOOR); wave.position.y = level; const fall = 1.64 - level; stream.visible = pour > 0.02; stream.scale.set(0.5 + 0.5 * pour, fall, 0.5 + 0.5 * pour); stream.material.uniforms.a.value = pour; stream.material.uniforms.t.value = t; stream.material.uniforms.h.value = fall;
        run(splash, pour, ([s, a, k]) => { const f = (s + t * 1.7 * k) % 1, d = 0.05 + 0.2 * k * f; tmp.position.set(IN[0] + d * Math.cos(a), level + 0.42 * k * f * (1 - f), IN[1] + d * Math.sin(a)); tmp.scale.setScalar(0.017 * k * (1 - 0.6 * f)); });
        run(bubbles, pour, ([s, a, k, j]) => { const f = (s + t * 0.75 * k) % 1, d = 0.03 + 0.2 * Math.abs(j) * (0.4 + f); tmp.position.set(IN[0] + d * Math.cos(a), level - 0.02 - 0.42 * Math.sin(Math.PI * f) * k * 0.8, IN[1] + d * Math.sin(a)); tmp.scale.setScalar(0.015 * k * Math.min(1, f * 6, (1 - f) * 6)); });
        const P = wave.geometry.attributes.position; if (!calm) { for (let i = 0; i < P.count; i++) { const x = flatY[i * 3], zz = flatY[i * 3 + 2]; P.array[i * 3 + 1] = 0.014 * Math.sin(x * 3.1 + clock * 2) + 0.01 * Math.sin(zz * 4.7 - clock * 1.7 + x); if (pour > 0.02) { const d = Math.hypot(x - IN[0], zz + 1.26 - IN[1]); P.array[i * 3 + 1] += pour * 0.034 * Math.sin(d * 13 - clock * 11) * Math.exp(-d * 1.7); } } P.needsUpdate = true; wave.geometry.computeVertexNormals(); }
        beam.material.uniforms.a.value = (0.35 + 0.65 * inner) * (0.88 + 0.12 * Math.sin(t * 3)); if (mats.UVGlow) mats.UVGlow.emissiveIntensity = 2 + inner; lamp.visible = Math.sin(t * 5) > -0.2; coils[0].material.color.set(ro_ ? '#3ba4ff' : '#24405e'); coils[1].material.color.set(ro_ ? '#24405e' : '#3dffd0');
        if (halo) { halo.position.copy(cam.position).multiplyScalar(-0.35); halo.quaternion.copy(cam.quaternion); const far = cam.position.length() * 1.35 * 2 * Math.tan(cam.fov * rad / 2); halo.scale.set(far * cam.aspect, far, 1); }
        r.render(scene, cam); host.dataset.frames = ++frames; host.dataset.state = [angle.toFixed(3), lift.toFixed(3), E.toFixed(3), level.toFixed(3)]; if (frames === 2) canvas.style.opacity = 1;
      };
      // Warm up: prepare everything that appears later, so the first opening does not stutter
      { applySize(); cam.position.set(0, 3, 20); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); const hidden = []; scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } }); leaves.forEach((f) => f(1)); lines.forEach((l) => { l.m.uniforms.a.value = 0; });
        try { await (r.compileAsync ? Promise.race([r.compileAsync(scene, cam), new Promise((ok) => setTimeout(ok, 6000))]) : r.compile(scene, cam)); } catch {} if (dead) return;
        const tiny = new T.WebGLRenderTarget(16, 16); r.setRenderTarget(tiny); r.render(scene, cam); r.setRenderTarget(null); tiny.dispose(); hidden.forEach((o) => { o.visible = false; }); }
      last = performance.now(); raf = requestAnimationFrame(tick); host.dataset.ready = 1;
    } catch (e) { fail('Unexpected error.', e); }
  })();
  return () => { dead = true; cancelAnimationFrame(raf); undo.forEach((f) => f()); canvas?.remove(); note?.remove(); };
}
