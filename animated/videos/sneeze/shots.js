import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as B from './core/body.js';
import { label, pill, warning } from './core/look2d.js';
const V3 = B.V3, lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
function redX(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; for (const [c, w] of [['#FFFFFF', 40], ['#E5263A', 26]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-48, -48); ctx.lineTo(48, 48); ctx.moveTo(48, -48); ctx.lineTo(-48, 48); ctx.stroke(); } ctx.restore(); }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08), cam = camera(30);
  const XLOOK = { aperture: 0.0012, bloom: 0.3, bloomThreshold: 0.6, vignette: 0.45 };
  const K = SETS.kitchen(E), hero = new Human({ shirt: '#F2B632', hair: '#5A2E1A', skin: '#E8B090', iris: '#3F6E4E' }); hero.group.position.set(0.1, 0, -0.6); K.scene.add(hero.group); const flush = B.flushable(hero), shut = B.closedEyes(hero);
  const spray = B.airDots(260, '#E9F8FF', 0.0045); K.scene.add(spray.mesh);
  const X = SETS.xrayStage(E), xh = new Human({}), xmat = SETS.xrayMaterial('#4FD1E8', 0.75); xh.setBodyMaterial(xmat); const I = SETS.insides(); xh.spine.add(I.group); X.scene.add(xh.group); B.glassHead(xh, xmat); I.stomach.visible = false; B.dimBones(I);
  const amat = B.puffMaterial('#7FE9FF'); const air = B.airway(amat); xh.head.add(air); const br = B.brain(); br.position.set(0, 0.185, -0.012); br.material.transparent = true; br.material.opacity = 0.55; xh.head.add(br);
  const dots = B.airDots(200, '#DFFAFF', 0.0027); xh.head.add(dots.mesh); const leak = B.airDots(130, '#FFFFFF', 0.0058); leak.mesh.material = new THREE.MeshPhysicalMaterial({ color: '#D9F7FF', roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.55, emissive: '#7FD8EE', emissiveIntensity: 0.25 }); xh.head.add(leak.mesh);
  const neck = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), B.puffMaterial('#FF5A4A')); xh.head.add(neck);
  const WP = B.windpipe(E);
  const CY = new THREE.Color('#7FE9FF'), RED = new THREE.Color('#FF3B2E');
  const PINCH = { shR: [80, -40, 10], elR: 115 };
  const chest = (h, k) => h.parts[0].scale.set(1 + 0.05 * k, 1 + 0.012 * k, 1 + 0.12 * k);
  const reset = () => { hero.pose({}); shut(false); amat.uniforms.uA.value = 0.12; hero.head.scale.set(1, 1, 1); flush(0); chest(hero, 0); spray.set(() => null); xh.pose({}); chest(xh, 0); I.lungs.forEach((l) => l.scale.set(1, 1, 1)); I.heart.scale.setScalar(1); amat.uniforms.uCol.value.copy(CY); amat.uniforms.uPush.value = 0; xmat.uniforms.uCol.value.set('#4FD1E8'); dots.set(() => null); leak.set(() => null); neck.visible = false; };
  const KR = (tgt, extra = {}) => E.render(K.scene, cam, { aperture: 0.003, maxblur: 0.01, bloom: 0.2, focus: cam.position.distanceTo(tgt), ...extra });
  const XR = (tgt, extra = {}) => E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(tgt), ...extra });
  const FACE = V3(0.1, 1.67, -0.5), HO = 1.55;   // head origin height on the x-ray body
  // air stream up the trunk; fill > 0 = blocked: dots crowd the throat, nose and mouth
  const stream = (t, sp, spread = 0.018) => dots.set((i) => { const u = (rnd(i) + t * sp) % 1, src = i % 2 ? 'L' : 'R'; return u < 0.22 ? [B.jitter(B.along(src, 1 - u / 0.22), i, spread * 0.7), 1] : [B.jitter(B.along('trunk', (u - 0.22) / 0.78), i, spread), 1]; });
  const jam = (t, k, shake) => dots.set((i) => { const r = rnd(i), sh = V3(Math.sin(t * 31 + i) * shake, Math.cos(t * 27 + i * 2) * shake, Math.sin(t * 24 + i * 3) * shake); const path = i % 3 === 0 ? 'nose' : i % 3 === 1 ? 'mouth' : 'trunk'; if (rnd(i + 50) > k) return null; return [B.jitter(B.along(path, 1 - Math.pow(r, 1.6) * 0.92), i, 0.02).add(sh), 1.1]; });

  // 1 HOOK: nose pinched, face red, shaking
  add({ id: 'S1', at: 0, note: 'hook: pinched nose, red face, cheeks puffed', draw(lt, d, t, blit) {
    reset(); const k = 0.88 + 0.12 * eio(clamp(lt / (d * 0.8))), sh = Math.sin(t * 46) * 0.9 * k; hero.pose({ ...PINCH, head: [-4 + sh, sh * 0.6, sh * 0.5], spine: [-3, 0, sh * 0.4], lid: -0.4, look: [Math.sin(t * 9) * 5, -3], shL: [8, 0, 14], elL: 35 });
    hero.head.scale.set(1 + 0.07 * k, 1 + 0.012 * k, 1 + 0.03 * k); flush(k); chest(hero, 1);
    cam.position.copy(lerpV(V3(-0.42, 1.68, 0.75), V3(-0.28, 1.66, 0.42), eio(lt / d))); cam.lookAt(0.12, 1.62, -0.52); KR(FACE); blit();
  } });
  cue(0.0, 'inhale', { dur: 0.7 }); cue(0.5, 'alarm', { dur: 1.6, gain: 0.5 });

  // 2 lungs fire air
  { const st = cut(1), f = Wd('fire', 1) - st;
    add({ id: 'S2', at: st, note: 'x-ray chest: lungs squeeze', draw(lt, d, t, blit) {
      reset(); const q = eo(seg(lt, f, f + 0.35)); I.lungs.forEach((l) => l.scale.set(lerp(1.28, 0.72, q), lerp(1.12, 0.86, q), lerp(1.25, 0.75, q))); chest(xh, 1 - q); if (lt > f) stream(lt, 1.5); xh.pose({ spine: [6 * q, 0, 0] });
      cam.position.copy(lerpV(V3(0.75, 1.42, 1.6), V3(0.4, 1.45, 1.25), eio(lt / d))); cam.lookAt(0, 1.4, 0); XR(V3(0, 1.36, 0)); blit();
      label('LUNGS', 800, 760, ...screen(V3(0.09, 1.38, 0.04), cam), eob(seg(lt, 0.1, 0.35)));
    } }); cue(st, 'whoosh'); cue(st + f, 'zip'); cue(st + f, 'thud', { gain: 0.6 }); }
  // 3 up the windpipe (inside)
  { const st = cut(2);
    add({ id: 'S3', at: st, note: 'racing up the windpipe', draw(lt, d, t, blit) {
      reset(); const z = -lt * lt * 2.2 - lt * 3; WP.update(t, z, 11, 0, false); WP.wallM.color.set('#E58A92'); cam.position.set(Math.sin(lt * 5) * 0.12, Math.cos(lt * 4) * 0.1, z); cam.up.set(Math.sin(lt * 0.5) * 0.5, 1, 0); cam.lookAt(0, 0, z - 5); cam.up.set(0, 1, 0);
      E.render(WP.scene, cam, { aperture: 0.004, maxblur: 0.01, bloom: 0.3, bloomThreshold: 0.75, focus: 4 }); blit(); pill('WINDPIPE', 540, 330, eob(seg(lt, 0.1, 0.35)), '#FFD43B');
    } }); cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1.5 }); }
  // 4 nose + mouth shut
  { const st = cut(3), n = Wd('nose', 3) - st, m = Wd('mouth', 3) - st, go = Wd('nowhere', 3) - st;
    add({ id: 'S4', at: st, note: 'glass head side: blocked', draw(lt, d, t, blit) {
      reset(); const k = clamp(lt / 1.0); jam(t, k, 0.0012 + 0.002 * seg(lt, go, d)); amat.uniforms.uCol.value.copy(CY).lerp(RED, seg(lt, m, d) * 0.9); amat.uniforms.uA.value = 0.12 + 0.25 * seg(lt, m, d); amat.uniforms.uPush.value = 0.003 * seg(lt, go, d);
      cam.position.copy(lerpV(V3(1.25, 1.66, 0.42), V3(0.95, 1.65, 0.36), eio(lt / d))); cam.lookAt(0, 1.61, 0.03); XR(V3(0, 1.62, 0.02)); blit();
      redX(...screen(V3(0, HO + 0.082, 0.135), cam), eob(seg(lt, n, n + 0.22)) * 0.9); redX(...screen(V3(0, HO + 0.036, 0.128), cam), eob(seg(lt, m, m + 0.22)) * 0.9);
    } }); cue(st, 'whoosh'); cue(st + n, 'thud'); cue(st + m, 'thud'); cue(st + go, 'bubbles', { dur: 1.2 }); }
  // 5 pressure gauge
  { const st = cut(4), j = Wd('jump', 4) - st, tw = Wd('twenty', 4) - st;
    add({ id: 'S5', at: st, note: 'pressure climbs to 20x', draw(lt, d, t, blit) {
      reset(); const k = eio(seg(lt, j, tw + 0.25)), p = 0.5 + 0.5 * Math.sin(t * 22); jam(t, 1, 0.002 + 0.004 * k); amat.uniforms.uCol.value.copy(CY).lerp(RED, 0.7 + 0.3 * k); amat.uniforms.uA.value = 0.15 + 0.6 * k; amat.uniforms.uPush.value = 0.003 + (0.005 + 0.0015 * p) * k; xmat.uniforms.uCol.value.set('#4FD1E8').lerp(RED, 0.45 * k * p);
      xh.pose({ head: [Math.sin(t * 40) * k, 0, Math.sin(t * 33) * k] }); cam.position.copy(lerpV(V3(0.55, 1.55, 1.3), V3(0.38, 1.54, 0.95), eio(lt / d))); cam.lookAt(0, 1.64, 0); XR(V3(0, 1.55, 0.03), { bloom: 0.3 + 0.14 * k * p }); blit();
      const v = Math.round(lerp(1, 20, k)); pill(`${v}× ${k >= 1 ? '+' : ''}`.trim(), 540, 215, 1 + 0.05 * p * k, k > 0.5 ? '#FF6A5A' : '#FFFFFF', 'rgba(12,14,20,0.82)', 120); pill(k > 0.5 ? 'NORMAL PRESSURE' : 'AIRWAY PRESSURE', 540, 375, eob(seg(lt, 0.1, 0.35)), '#FFFFFF', 'rgba(12,14,20,0.7)', 46);
    } }); cue(st, 'whoosh'); cue(st + j, 'alarm', { dur: 2.2 }); cue(st + tw + 0.25, 'slam', { gain: 0.6 }); }
  // 6 one man, in his car → tear
  { const st = cut(5), tr = Wd('tore', 5) - 0.1;
    add({ id: 'S6', at: st, note: 'he holds it again (medium)', draw(lt, d, t, blit) {
      reset(); const sh = Math.sin(t * 40) * 0.8; hero.pose({ ...PINCH, head: [6 * eio(lt / d) + sh, -8, sh], spine: [6 * eio(lt / d), 0, 0], lid: 0, shL: [30, 0, 10], elL: 70 }); shut(true); hero.head.scale.set(1.07, 1.01, 1.03); flush(0.9); chest(hero, 0.8);
      cam.position.copy(lerpV(V3(0.95, 1.6, 0.95), V3(0.72, 1.62, 0.62), eio(lt / d))); cam.lookAt(0.12, 1.56, -0.5); KR(FACE); blit(); pill('REAL CASE · 2023', 540, 330, eob(seg(lt, 0.15, 0.4)), '#FFD43B');
    } }); cue(st, 'whoosh');
    add({ id: 'S7', at: tr, note: 'windpipe wall tears', draw(lt, d, t, blit) {
      reset(); const o = eob(seg(lt, 0.12, 0.42)), z = lerp(-0.8, -2.0, eio(lt / d)), sh = Math.exp(-lt * 5) * 0.09; WP.update(t, z, 7, o, true); WP.wallM.color.set('#E58A92').lerp(new THREE.Color('#D8404A'), 0.35);
      cam.position.set(-0.15 + Math.sin(lt * 60) * sh, Math.cos(lt * 55) * sh, z); cam.lookAt(lerp(0.3, 0.8, eio(lt / d)), lerp(0.15, 0.3, eio(lt / d)), -5.4); E.render(WP.scene, cam, { aperture: 0.004, maxblur: 0.01, bloom: 0.35, bloomThreshold: 0.75, focus: 5.4 + z }); blit();
      label('2 mm TEAR', 330, 560, ...screen(V3(0.72, 0.5, -5.38), cam), eob(seg(lt, 0.7, 0.95)));
    } }); cue(tr, 'whoosh'); cue(tr + 0.12, 'slam'); cue(tr + 0.4, 'sizzle', { dur: 1.3 }); }
  // 7 air leaks, neck swells
  { const st = cut(6), sw = Wd('swelled', 6) - st;
    add({ id: 'S8', at: st, note: 'air bubbles spread in the neck', draw(lt, d, t, blit) {
      reset(); const k = clamp(lt / 2.1), s = eio(seg(lt, sw - 0.5, sw + 0.7)); stream(t, 0.8); amat.uniforms.uCol.value.copy(CY).lerp(RED, 0.35);
      leak.set((i) => { const b = rnd(i) * 0.9; if (k < b) return null; const g = eo(clamp((k - b) / 0.35)), a = rnd(i + 5) * 6.28, r = (0.02 + 0.045 * Math.sqrt(rnd(i + 9))) * g * (1 + 0.25 * s), y = -0.045 + (rnd(i + 14) - 0.5) * 0.12 * g; return [V3(Math.cos(a) * r, y + Math.sin(t * 6 + i) * 0.0015, Math.sin(a) * r * 0.9 + 0.004), (0.55 + rnd(i + 21) * 0.9) * g]; });
      neck.visible = true; neck.position.set(0, -0.045, 0.006); neck.scale.set(0.052 + 0.03 * s, 0.07, 0.054 + 0.024 * s); neck.material.uniforms.uS.value = 0.4 + 0.9 * s * (0.7 + 0.3 * Math.sin(t * 10));
      cam.position.copy(lerpV(V3(-0.6, 1.58, 0.95), V3(-0.4, 1.53, 0.68), eio(lt / d))); cam.lookAt(0, 1.53, 0); XR(V3(0, 1.5, 0.03)); blit();
      label('TRAPPED AIR', 730, 620, ...screen(V3(0.055, 1.52, 0.03), cam), eob(seg(lt, 0.8, 1.05)));
    } }); cue(st, 'whoosh'); cue(st + 0.1, 'bubbles', { dur: 2.6, gain: 1.4 }); for (let i = 0; i < 7; i++) cue(Wd('crackled', 6) + i * 0.09, 'tock', { gain: 0.7 }); }
  // 8 rare, healed
  { const st = cut(7), h = Wd('healed', 7) - st;
    add({ id: 'S9', at: st, note: 'kitchen: relieved', draw(lt, d, t, blit) {
      reset(); const br2 = 0.5 + 0.5 * Math.sin(lt * 2.6); hero.pose({ shR: [40, -45, 10], elR: 140, head: [lerp(8, -2, eo(lt / 1.2)), 6, 0], look: [-4, 0] }); shut(lt > 0.3 && lt < 0.42); chest(hero, br2 * 0.5); flush(0.15 * (1 - lt / d));
      cam.position.copy(lerpV(V3(0.55, 1.66, 1.45), V3(0.35, 1.66, 1.15), eio(lt / d))); cam.lookAt(0.1, 1.62, -0.6); KR(FACE); blit();
      pill('EXTREMELY RARE', 540, 210, eob(seg(lt, 0.15, 0.4)), '#7CF29A'); pill('HEALED IN 5 WEEKS', 540, 335, eob(seg(lt, h, h + 0.25)), '#FFFFFF', 'rgba(12,14,20,0.8)', 52);
    } }); cue(st, 'whoosh'); cue(st + 0.15, 'pop'); cue(st + h, 'pop'); }
  // 9 let it out
  { const st = cut(8), b = Wd('let', 8) - st;
    add({ id: 'S10', at: st, note: 'ACHOO: spray at the camera', draw(lt, d, t, blit) {
      reset(); const up = eio(seg(lt, 0, b * 0.85)), hit = eo(seg(lt, b, b + 0.13)), back = eio(seg(lt, b + 0.6, d)); hero.pose({ head: [lerp(lerp(0, -20, up), 16, hit) * (1 - 0.8 * back), 0, 0], spine: [lerp(lerp(0, -7, up), 14, hit) * (1 - 0.8 * back), 0, 0], shL: [10, 0, 12], shR: [10, 0, 12] }); shut(lt > b * 0.45 && back < 0.35); chest(hero, up * (1 - hit)); flush(0.35 * up * (1 - back));
      const u = lt - b; if (u > 0) spray.set((i) => { const sp = 0.7 + rnd(i) * 2.2, x = u * sp / (1 + u * 1.3), a = rnd(i + 3) * 6.28, c = 0.32 * Math.sqrt(rnd(i + 8)); return [V3(0.1 + Math.cos(a) * c * x, 1.6 - 0.18 * x + Math.sin(a) * c * x - 0.25 * u * u, -0.36 + x), (0.5 + rnd(i + 4) * 1.3) * (1 - seg(u, 0.7, 1.4))]; });
      const kick = Math.exp(-Math.max(0, u) * 7) * (u > 0 ? 0.03 : 0); cam.position.copy(lerpV(V3(-0.1, 1.66, 1.05), V3(0.0, 1.64, 0.85), eio(lt / d))).add(V3(Math.sin(t * 70) * kick, Math.cos(t * 63) * kick, 0)); cam.lookAt(0.1, 1.6, -0.55); KR(FACE); blit();
    } }); cue(st, 'inhale', { dur: b, gain: 1.3 }); cue(st + b, 'slam'); cue(st + b, 'whoosh', { gain: 2 }); }
  return { shots: S, cues: CUES };
}
