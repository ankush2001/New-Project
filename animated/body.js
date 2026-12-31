// Extra 3D kit for the body channel: glass head, brain, airway, air flow, windpipe interior, finger joint, x-ray hand, nerve, ice cream, sets.
import * as THREE from 'three';
import { sphere, ellipsoid, capsule, rbox, smin, smax, ssub, noise3, mesh, rgb } from './sdf.js';
import { lightRig } from './engine.js';
import { xrayMaterial } from './sets.js';
import { clamp, lerp, rnd } from './lib.js';
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const col = (h) => new THREE.Color(h);
const gloss = (c, em = 0.18, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.3, emissive: c, emissiveIntensity: em, ...o });
const shadowed = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

/** glow material with a normal push (swelling) */
export function puffMaterial(color, push = 0) {
  const m = xrayMaterial(color); m.uniforms.uPush = { value: push }; m.uniforms.uA = { value: 0 };
  m.fragmentShader = 'uniform vec3 uCol; uniform float uS; uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0); gl_FragColor = vec4(uCol * (0.10 + f * 1.1) * uS + uCol * uA, 1.0); }';
  m.vertexShader = 'uniform float uPush; varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position + normal * uPush, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }';
  return m;
}
/** give a hero his own head material so the face can flush. returns fn(k 0..1) */
export function flushable(h, skin = '#FFFFFF') {
  const m = h.mat.clone(); h.parts[1].material = m; const base = col('#FFFFFF'), red = col('#FF8F78');
  h.lids.forEach((l) => (l.material = l.material.clone())); const lb = h.lids[0].material.color.clone();
  return (k) => { m.color.copy(base).lerp(red, k); h.lids.forEach((l) => l.material.color.copy(lb).multiply(m.color)); };
}
/** proper closed eyes: skin domes with a dark lash line. returns fn(closed 0/1) */
export function closedEyes(h) {
  const g = new THREE.Group(); h.head.add(g);
  for (const e of h.eyes) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.0246, 32, 24), h.lids[0].material); s.position.copy(e.position); g.add(s);
    const pts = []; for (let i = 0; i <= 12; i++) { const a = lerp(-1.0, 1.0, i / 12), e2 = -0.42 + 0.34 * a * a; pts.push(V3(Math.sin(a) * Math.cos(e2), Math.sin(e2), Math.cos(a) * Math.cos(e2)).multiplyScalar(0.0249)); }
    const l = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0014, 8), new THREE.MeshBasicMaterial({ color: '#3A2018' })); l.position.copy(e.position); g.add(l); }
  return (on) => { g.visible = on; h.lids.forEach((l) => (l.visible = !on)); h.eyes.forEach((e) => (e.visible = !on)); };
}
/** tone the rib cage down so organs and air read clearly */
export function dimBones(I, k = 0.4) { const b = I.group.children[0].material; b.color.set('#A9CBD8').multiplyScalar(k); b.emissiveIntensity = 0.06; I.lungs.forEach((l) => { l.material.opacity = 0.8; l.material.color.set('#FF9DB0'); l.material.emissive.set('#FF7C95'); l.material.emissiveIntensity = 0.22; }); }
/** turn the whole head to glass (hair, eyes and lids hidden) */
export function glassHead(h, mat) { h.head.children.forEach((c) => (c.visible = false)); h.parts[1].visible = true; h.parts[1].material = mat; h.parts[1].castShadow = false; }

let brainGeo;
/** brain, centred at its own origin, ~0.17 long, front = +z */
export function brain() {
  brainGeo ||= mesh((p) => {
    const hemi = (s) => ellipsoid(p, [s * 0.034, 0, 0], [0.04, 0.056, 0.08]);
    let d = smin(hemi(-1), hemi(1), 0.008);
    const f = 62, w = noise3(p[0] * 22, p[1] * 22, p[2] * 22) * 2.4;
    d += 0.0036 * Math.sin(p[0] * f + w * 1.6) * Math.sin(p[1] * f + w) + 0.0034 * Math.sin(p[2] * f * 1.05 + w * 1.5);
    d = smin(d, ellipsoid(p, [0, -0.046, -0.05], [0.042, 0.024, 0.03]), 0.006);
    return smin(d, capsule(p, [0, -0.04, -0.02], [0, -0.1, -0.03], 0.013), 0.012);
  }, [[-0.09, -0.12, -0.1], [0.09, 0.07, 0.1]], 0.0026);
  return new THREE.Mesh(brainGeo, gloss('#F08CA0', 0.16));
}

// airway centre line in HEAD-local coordinates (x = 0): lungs → windpipe → throat → nose / mouth
export const AIR = {
  trunk: [V3(0, -0.27, -0.012), V3(0, -0.18, -0.008), V3(0, -0.09, 0.0), V3(0, -0.02, 0.004), V3(0, 0.035, 0.0)],
  nose: [V3(0, 0.035, 0.0), V3(0, 0.075, 0.006), V3(0, 0.098, 0.03), V3(0, 0.1, 0.07), V3(0, 0.082, 0.112)],
  mouth: [V3(0, 0.035, 0.0), V3(0, 0.05, 0.02), V3(0, 0.054, 0.06), V3(0, 0.045, 0.106)],
  L: [V3(0, -0.27, -0.012), V3(-0.045, -0.31, -0.012), V3(-0.08, -0.37, -0.01)], R: [V3(0, -0.27, -0.012), V3(0.045, -0.31, -0.012), V3(0.08, -0.37, -0.01)],
};
export function airway(mat) {
  const g = new THREE.Group(), tube = (pts, r) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 20, false), mat); g.add(m); return m; };
  tube(AIR.trunk, 0.0165); tube(AIR.nose, 0.012); tube(AIR.mouth, 0.012); tube(AIR.L, 0.01); tube(AIR.R, 0.01);
  const ring = new THREE.MeshStandardMaterial({ color: '#DFF7FF', emissive: '#7FDDF2', emissiveIntensity: 0.35, roughness: 0.4 });
  for (let i = 0; i < 11; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.0175, 0.0024, 8, 36, Math.PI * 1.55), ring); r.rotation.set(Math.PI / 2, 0, -Math.PI * 0.275 ); r.position.set(0, -0.255 + i * 0.019, -0.01 + i * 0.0009); g.add(r); }
  return g;
}
/** glowing air particles. flow(fn(i) -> [Vector3, scale] | null) */
export function airDots(n = 220, color = '#CFF6FF', r = 0.0032) {
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: col(color).multiplyScalar(0.8) }), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  im.frustumCulled = false;
  return { mesh: im, set(fn) { for (let i = 0; i < n; i++) { const o = fn(i); s.setScalar(o ? o[1] : 0); m.compose(o ? o[0] : V3(0, 0, 0), q, s); im.setMatrixAt(i, m); } im.instanceMatrix.needsUpdate = true; } };
}
const cv = {}; for (const k in AIR) cv[k] = new THREE.CatmullRomCurve3(AIR[k]);
export const along = (k, u) => cv[k].getPointAt(clamp(u));
export const jitter = (p, i, r) => p.add(V3((rnd(i) - 0.5) * r, (rnd(i + 91) - 0.5) * r, (rnd(i + 37) - 0.5) * r));

/** inside the windpipe: pink ribbed tunnel along -z, with a tear on the wall that opens (k 0..1) */
export function windpipe(E) {
  const scene = new THREE.Scene(); scene.background = col('#2B0A10'); scene.fog = new THREE.FogExp2('#4A141C', 0.085);
  const g = new THREE.CylinderGeometry(1.6, 1.6, 46, 110, 340, true), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), rib = Math.pow(0.5 + 0.5 * Math.sin(y * 4.2), 2.2), n = 1 - 0.13 * rib + 0.035 * noise3(Math.cos(a) * 4, y * 1.3, Math.sin(a) * 4); P.setXYZ(i, x * n, y, z * n); }
  g.computeVertexNormals();
  const wallM = new THREE.MeshPhysicalMaterial({ color: '#E58A92', roughness: 0.32, clearcoat: 1, side: THREE.BackSide, emissive: '#7A1F2C', emissiveIntensity: 0.35 });
  const wall = new THREE.Mesh(g, wallM); wall.rotation.x = Math.PI / 2; scene.add(wall);
  // tear: a dark lens-shaped slit with a hot rim
  const tear = new THREE.Group(); tear.position.set(0.86, 0.36, -5.4); tear.lookAt(0.1, 0.1, -1.6); scene.add(tear);
  const lens = (w, h) => { const s = new THREE.Shape(); s.moveTo(0, h); s.quadraticCurveTo(w, 0, 0, -h); s.quadraticCurveTo(-w, 0, 0, h); return new THREE.ShapeGeometry(s, 24); };
  const rim = new THREE.Mesh(lens(0.46, 0.5), new THREE.MeshBasicMaterial({ color: col('#FF3A2E').multiplyScalar(1.7), side: THREE.DoubleSide, fog: false })), hole = new THREE.Mesh(lens(0.32, 0.38), new THREE.MeshBasicMaterial({ color: '#0A0204', side: THREE.DoubleSide, fog: false })); hole.position.z = 0.02; tear.add(rim, hole);
  const l1 = new THREE.PointLight('#FFD9CF', 24, 16, 1.4); scene.add(l1); scene.add(new THREE.HemisphereLight('#FFA9A9', '#3A0A12', 0.7));
  const dots = airDots(150, '#EAFBFF', 0.024); scene.add(dots.mesh);
  return { scene, wallM, tear, dots, light: l1, update(t, camZ, speed, open, leak) {
    l1.position.set(-0.3, 0.4, camZ - 2.6); tear.scale.set(Math.max(0.001, open), Math.max(0.001, 0.35 + 0.65 * open), 1); tear.visible = open > 0.01;
    dots.set((i) => { const a = rnd(i) * 6.28, r = 0.2 + rnd(i + 7) * 0.95; let u = (rnd(i + 3) * 14 + t * speed) % 14, z = camZ + 1 - u; const p = V3(Math.cos(a) * r, Math.sin(a) * r, z);
      if (leak && i % 2 === 0) { const k = clamp((-z - 2.6) / 2.4); p.lerp(V3(0.86, 0.36, -5.38), Math.pow(k, 1.5)); if (k > 0.97) return null; } return [p, 0.6 + rnd(i + 11)]; });
  } };
}

/** finger joint, macro. gap 0..1 pulls the bones apart, bub 0..1 opens the bubble */
export function joint() {
  const scene = new THREE.Scene(); scene.background = col('#04101C'); scene.fog = new THREE.FogExp2('#06182A', 0.05);
  const boneF = (p, s) => { let d = capsule(p, [0, s * 0.35, 0], [0, s * 3.4, 0], 0.62, 0.42); d = smin(d, ellipsoid(p, [-0.34, s * 0.2, 0], [0.52, 0.46, 0.6]), 0.3); d = smin(d, ellipsoid(p, [0.34, s * 0.2, 0], [0.52, 0.46, 0.6]), 0.3); return d + 0.018 * noise3(p[0] * 3, p[1] * 3, p[2] * 3); };
  const cart = rgb('#8FE3F2'), bc = rgb('#F4E7CF'), mk = (s) => mesh((p) => boneF(p, s), s > 0 ? [[-1.1, -0.5, -0.9], [1.1, 4, 0.9]] : [[-1.1, -4, -0.9], [1.1, 0.5, 0.9]], 0.055, (p) => { const k = clamp((0.42 - Math.abs(p[1])) / 0.3); return [0, 1, 2].map((j) => lerp(bc[j], cart[j], k)); });
  const bm = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.5, emissive: '#3A6A78', emissiveIntensity: 0.25 });
  const top = new THREE.Mesh(mk(1), bm), bot = new THREE.Mesh(mk(-1), bm); scene.add(top, bot);
  const capM = puffMaterial('#4FD1E8'); const cap = new THREE.Mesh(mesh((p) => smax(ellipsoid(p, [0, 0, 0], [1.42, 1.25, 1.2]), Math.abs(p[1]) - 1.05, 0.25), [[-1.6, -1.4, -1.4], [1.6, 1.4, 1.4]], 0.06), capM); scene.add(cap);
  const flesh = new THREE.Mesh(new THREE.CapsuleGeometry(1.75, 9, 20, 48), puffMaterial('#2C7F98')); scene.add(flesh);
  const bg = new THREE.SphereGeometry(1, 64, 40), bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i), n = 1 + 0.12 * noise3(x * 2.2, y * 2.2, z * 2.2); bp.setXYZ(i, x * n, y * n, z * n); } bg.computeVertexNormals();
  const bub = new THREE.Mesh(bg, new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.5, emissive: '#BFF4FF', emissiveIntensity: 0.65 })); scene.add(bub);
  const shell = new THREE.Mesh(bg, puffMaterial('#FFFFFF')); scene.add(shell);
  const wave = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 10, 90), new THREE.MeshBasicMaterial({ color: col('#FFE27A').multiplyScalar(1.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(wave);
  const dots = airDots(150, '#7FE6FF', 0.022); scene.add(dots.mesh);
  const k = new THREE.DirectionalLight('#EAFBFF', 3); k.position.set(3, 4, 6); scene.add(k); const r = new THREE.DirectionalLight('#4FD1E8', 2.2); r.position.set(-4, -1, -3); scene.add(r); scene.add(new THREE.HemisphereLight('#A9E6FF', '#0A1622', 0.9));
  return { scene, top, bot, capM, bub, update(t, gap, b, wv = -1) {
    top.position.y = 0.42 + gap * 0.34; bot.position.y = -0.42 - gap * 0.34; cap.scale.set(1 - gap * 0.12, 1 + gap * 0.3, 1 - gap * 0.12);
    const s = Math.max(0.001, b); bub.scale.set(0.72 * s, 0.34 * s, 0.55 * s); shell.scale.copy(bub.scale).multiplyScalar(1.03); bub.visible = shell.visible = b > 0.01; bub.rotation.y = t * 0.4;
    wave.visible = wv >= 0 && wv < 1; wave.scale.setScalar(0.5 + wv * 3.4); wave.material.opacity = 1 - wv; 
    dots.set((i) => { const a = rnd(i) * 6.28 + t * 0.25 * (rnd(i + 2) - 0.3), R = 0.25 + rnd(i + 5) * 0.95, y = (rnd(i + 8) - 0.5) * (0.35 + gap * 0.5) * (1.2 - R * 0.5) + (R > 0.95 ? (rnd(i + 4) - 0.5) * 1.1 : 0); const p = V3(Math.cos(a) * R, y, Math.sin(a) * R * 0.85); if (b > 0.05 && R < 0.75 * b) p.multiplyScalar(0.8 * b / R); return [p, 0.5 + rnd(i + 9)]; });
  } };
}

/** x-ray hand (right, palm to camera): bones in a glass hand. pull 0..1 stretches the index finger */
export function xrayHand() {
  const g = new THREE.Group(), bone = new THREE.MeshStandardMaterial({ color: '#EAFBFF', emissive: '#7FDDF2', emissiveIntensity: 0.35, roughness: 0.4 }), glass = puffMaterial('#4FD1E8');
  const F = [[-0.42, 0.55, 0.2, 0.9, 0.09], [-0.15, 0.72, 0.05, 1.08, 0.1], [0.14, 0.7, -0.06, 1.0, 0.1], [0.4, 0.58, -0.2, 0.8, 0.085]];
  const seg3 = (len, r) => mesh((p) => { let d = capsule(p, [0, 0.06, 0], [0, len - 0.06, 0], r * 0.55, r * 0.46); d = smin(d, ellipsoid(p, [0, 0.05, 0], [r * 1.05, r * 0.7, r * 0.8]), r * 0.5); return smin(d, ellipsoid(p, [0, len - 0.05, 0], [r * 0.85, r * 0.62, r * 0.7]), r * 0.5); }, [[-0.16, -0.06, -0.14], [0.16, len + 0.06, 0.14]], 0.018);
  const movers = [];
  F.forEach(([x, y, rz, L, r], fi) => {
    const mc = new THREE.Mesh(seg3(0.72, r * 1.1), bone); mc.position.set(x * 0.72, y - 0.78, 0); mc.rotation.z = rz * 0.55; g.add(mc);
    const f = new THREE.Group(); f.position.set(x * 1.02, y, 0); f.rotation.z = rz; g.add(f); const inner = new THREE.Group(); f.add(inner);
    let o = 0.02; for (const q of [0.46, 0.3, 0.2]) { const b = new THREE.Mesh(seg3(L * q, r), bone); b.position.y = o; inner.add(b); o += L * q + 0.035; }
    const sk = new THREE.Mesh(new THREE.CapsuleGeometry(r * 1.65, o + 0.02, 12, 28), glass); sk.position.y = o / 2 - 0.02; inner.add(sk); movers.push(inner);
  });
  const th = new THREE.Group(); th.position.set(-0.48, -0.25, 0.05); th.rotation.z = 0.85; g.add(th); let o = 0; for (const q of [0.42, 0.34, 0.24]) { const b = new THREE.Mesh(seg3(q, 0.1), bone); b.position.y = o; th.add(b); o += q + 0.03; } const ts = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, o, 12, 28), glass); ts.position.y = o / 2; th.add(ts);
  for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), bone); c.scale.set(1, 0.8, 0.8); c.position.set(-0.26 + (i % 4) * 0.17, -0.42 - (i > 3 ? 0.17 : 0), 0); g.add(c); }
  for (const s of [-1, 1]) { const b = new THREE.Mesh(seg3(1.6, 0.14), bone); b.position.set(s * 0.13, -2.3, 0); g.add(b); }
  const palm = new THREE.Mesh(mesh((p) => { let d = rbox(p, [0, 0.12, 0], [0.56, 0.52, 0.17], 0.16); return smin(d, capsule(p, [0, -0.4, 0], [0, -2.4, 0], 0.3, 0.33), 0.25); }, [[-0.75, -2.6, -0.45], [0.75, 0.8, 0.45]], 0.04), glass); g.add(palm);
  return { group: g, glass, bone, movers, pull(k) { movers[1].position.y = k * 0.13; } };
}

/** glowing face nerve (trigeminal-like: three branches from a hub near the ear) in HEAD-local coords, with travelling pulses */
export function nerve() {
  const g = new THREE.Group(), base = new THREE.MeshBasicMaterial({ color: col('#FFC94A').multiplyScalar(0.9) }), hub = V3(0.07, 0.115, 0.0), end = V3(0.02, 0.15, -0.03);
  const B = [[hub, V3(0.075, 0.15, 0.05), V3(0.045, 0.185, 0.1), V3(0.02, 0.21, 0.108)], [hub, V3(0.085, 0.11, 0.045), V3(0.06, 0.09, 0.09), V3(0.02, 0.066, 0.075)], [hub, V3(0.085, 0.08, 0.03), V3(0.06, 0.04, 0.07), V3(0.03, 0.02, 0.095)], [end, V3(0.045, 0.13, -0.02), hub]].map((p) => new THREE.CatmullRomCurve3(p));
  B.forEach((c, i) => g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, i === 3 ? 0.0042 : 0.003, 10), base)));
  const node = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 20, 14), base); node.position.copy(hub); g.add(node);
  const dots = airDots(26, '#FFF3B0', 0.0048); g.add(dots.mesh);
  return { group: g, base, /** pulses run palate → hub → brain; on 0..1 */ pulse(t, on) { dots.set((i) => { if (on <= 0 || i / 26 > on) return null; const u = (i / 26 * 2 + t * 1.5) % 2; return [u < 1 ? B[1].getPointAt(1 - u) : B[3].getPointAt(2 - u), 0.7 + 0.5 * Math.sin(u * 9) ** 2]; }); } };
}

export function iceCream() {
  const g = new THREE.Group();
  const cone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.13, 32), new THREE.MeshStandardMaterial({ color: '#D9A05B', roughness: 0.7 }))); cone.rotation.x = Math.PI; cone.position.y = -0.065; g.add(cone);
  const sc = shadowed(new THREE.Mesh(mesh((p) => { let d = ellipsoid(p, [0, 0.025, 0], [0.043, 0.038, 0.043]); d = smin(d, ellipsoid(p, [0.004, 0.068, 0.0], [0.034, 0.03, 0.034]), 0.012); d = smin(d, ellipsoid(p, [0, 0.1, 0], [0.02, 0.022, 0.02]), 0.014); return d + 0.0025 * noise3(p[0] * 90, p[1] * 90, p[2] * 90); }, [[-0.06, -0.03, -0.06], [0.06, 0.14, 0.06]], 0.0035), new THREE.MeshPhysicalMaterial({ color: '#FF9FC4', roughness: 0.45, clearcoat: 0.6 }))); g.add(sc);
  return { group: g, scoop: sc };
}

/** sunny park: sky dome, grass, soft trees */
export function park(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.35; scene.background = col('#8FD0F5'); scene.fog = new THREE.Fog('#BFE6FA', 7, 26);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(30, 60), new THREE.MeshStandardMaterial({ color: '#7DBB55', roughness: 0.95 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; scene.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 30), new THREE.MeshStandardMaterial({ color: '#E9D3AC', roughness: 0.95 })); path.rotation.x = -Math.PI / 2; path.rotation.z = 0.25; path.position.y = 0.005; path.receiveShadow = true; scene.add(path);
  const lf = ['#5FA544', '#78B94F', '#4F9440'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 })), tr = new THREE.MeshStandardMaterial({ color: '#8A5A36', roughness: 0.9 }), ball = new THREE.IcosahedronGeometry(1, 3);
  for (let i = 0; i < 22; i++) { const x = (rnd(i) - 0.5) * 20, z = -3.5 - rnd(i + 20) * 10, h = 1.1 + rnd(i + 40) * 0.8; const t = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, h * 1.5, 12), tr)); t.position.set(x, h * 0.75, z); scene.add(t); for (let k = 0; k < 4; k++) { const b = shadowed(new THREE.Mesh(ball, lf[(i + k) % 3])); b.position.set(x + (rnd(i * 7 + k) - 0.5) * 1.1, h * 1.5 + 0.35 + (rnd(i * 5 + k) - 0.5) * 0.8, z + (rnd(i * 3 + k) - 0.5) * 0.9); b.scale.setScalar(0.62 + rnd(i + k * 9) * 0.35); scene.add(b); } }
  for (let i = 0; i < 6; i++) { const c = new THREE.Group(); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: '#FFFFFF', fog: false })); b.position.set(k * 0.8 - 1.2, Math.sin(k * 2) * 0.2, 0); b.scale.set(0.9, 0.5, 0.5); c.add(b); } c.position.set(-11 + i * 4.4, 7 + rnd(i) * 3, -20); scene.add(c); }
  lightRig(scene, { key: '#FFE9C4', keyI: 3.6, keyPos: [2.4, 4.2, 2.6], target: [0, 1, 0], rimCol: '#FFFFFF', rimI: 1.6, sky: '#D8F0FF', ground: '#7DA35A', hemiI: 1.0, shadowBox: 3.2 });
  return { scene };
}
/** evening desk room: teal wall, shelf, lamp */
export function study(E) {
  const scene = new THREE.Scene(); scene.environment = E.envMap; scene.environmentIntensity = 0.22; scene.background = col('#2C4B5E');
  const m = (c, r = 0.8, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o }), box = (w, h, d, x, y, z, mat) => { const b = shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); b.position.set(x, y, z); scene.add(b); return b; };
  box(14, 4, 0.2, 0, 2, -2.3, m('#3E6E82', 0.95)); box(14, 0.1, 12, 0, -0.05, 0, m('#8B5E3C', 0.7)); box(2.6, 0.06, 0.34, -0.7, 1.75, -2.05, m('#C99A62', 0.6)); box(2.6, 0.06, 0.34, -0.7, 2.3, -2.05, m('#C99A62', 0.6));
  const bk = ['#E2574C', '#F2B84B', '#5AA9A3', '#EDE3D0', '#7C6BB0', '#D98BA0']; for (let s = 0; s < 2; s++) { let x = -1.85; for (let i = 0; x < 0.4; i++) { const w = 0.06 + rnd(i + s * 30) * 0.07, h = 0.28 + rnd(i * 3 + s * 9) * 0.14; if (rnd(i + s * 17) > 0.16) box(w, h, 0.22, x, 1.78 + s * 0.55 + h / 2, -2.02, m(bk[(i + s * 2) % 6], 0.7)); x += w + 0.012; } }
  box(1.0, 1.3, 0.05, 1.5, 2.0, -2.17, m('#F0E6D2', 0.8)); box(0.84, 1.14, 0.06, 1.5, 2.0, -2.16, m('#D9764A', 0.8));
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.24, 0.28, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#FFE3B0', emissive: '#FFC36A', emissiveIntensity: 1.6, side: THREE.DoubleSide })); sh.position.set(-1.35, 1.35, -1.5); scene.add(sh); box(0.03, 1.2, 0.03, -1.35, 0.65, -1.5, m('#D8B35A', 0.4));
  const pl = new THREE.PointLight('#FFC27A', 6, 5, 1.6); pl.position.set(-1.3, 1.45, -1.1); scene.add(pl);
  lightRig(scene, { key: '#FFDDB0', keyI: 3.0, keyPos: [2.6, 3.4, 3.4], target: [0, 1.1, 0], rimCol: '#7FC8FF', rimI: 2.0, sky: '#BFE0F0', ground: '#5A4030', hemiI: 0.75, shadowBox: 3 });
  return { scene };
}
