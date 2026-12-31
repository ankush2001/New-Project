import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as B from './core/body.js';
import { label, pill } from './core/look2d.js';
const V3 = B.V3, lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
function burst(x, y, k, txt) { if (k <= 0 || k >= 1) return; const s = eob(clamp(k / 0.25)), a = 1 - seg(k, 0.75, 1); ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.1); ctx.beginPath(); for (let i = 0; i < 28; i++) { const r = i % 2 ? 150 : 235 + rnd(i) * 40, an = i / 28 * Math.PI * 2; ctx.lineTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * 0.8); } ctx.closePath(); ctx.lineJoin = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = '#15151A'; ctx.stroke(); ctx.fillStyle = '#FFD43B'; ctx.fill(); ctx.font = '900 150px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 26; ctx.strokeText(txt, 0, 6); ctx.fillStyle = '#FFFFFF'; ctx.fillText(txt, 0, 6); ctx.restore(); }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08), cam = camera(30);
  const K = B.study(E), hero = new Human({ shirt: '#D9574A', hair: '#1E1A1A', skin: '#A8714F', pants: '#39424F', iris: '#2E1D12' }); hero.group.position.set(0, 0, -0.5); K.scene.add(hero.group); const shut = B.closedEyes(hero);
  const friend = new Human({ shirt: '#5AA469', hair: '#C98A3C', skin: '#F0C3A0', iris: '#4B7FA8' }); friend.group.position.set(-0.52, 0, -0.95); friend.group.rotation.y = 0.45; K.scene.add(friend.group);
  const X = SETS.xrayStage(E); X.scene.children.filter((c) => c.type === 'GridHelper').forEach((g) => (g.visible = false));
  const HL = B.xrayHand(), HR = B.xrayHand(); HR.group.scale.x = -1; X.scene.add(HL.group, HR.group);
  const spark = new THREE.PointLight('#FFE27A', 0, 4, 1.5); X.scene.add(spark); const glow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFE9A0').multiplyScalar(1.3), transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false })); X.scene.add(glow);
  const J = B.joint(); const JLOOK = { aperture: 0.0025, maxblur: 0.009, bloom: 0.28, bloomThreshold: 0.65, vignette: 0.45 };
  const FISTS = { shR: [-8, -50, 50], elR: 105, shL: [-8, 50, 50], elL: 105 };
  const reset = () => { hero.pose({}); friend.pose({}); shut(false); friend.group.visible = false; HL.group.visible = HR.group.visible = true; HL.pull(0); glow.material.opacity = 0; HL.glass.uniforms.uCol.value.set('#4FD1E8'); HR.glass.uniforms.uCol.value.set('#4FD1E8'); HL.group.position.set(0, 0, 0); HL.group.rotation.set(0, 0, 0); HL.group.scale.x = 1; HR.group.scale.x = -1; HL.bone.color.set('#EAFBFF'); HR.bone.color.set('#EAFBFF'); };
  const KR = (tgt, o = {}) => E.render(K.scene, cam, { aperture: 0.003, maxblur: 0.01, bloom: 0.22, focus: cam.position.distanceTo(tgt), ...o });
  const XR = (tgt, o = {}) => E.render(X.scene, cam, { aperture: 0.0012, bloom: 0.32, bloomThreshold: 0.55, vignette: 0.45, focus: cam.position.distanceTo(tgt), ...o });
  const jcam = (a, r, y, t2 = V3(0, 0, 0)) => { cam.position.set(Math.sin(a) * r, y, Math.cos(a) * r); cam.lookAt(t2); return cam.position.distanceTo(t2) - 0.6; };
  const KN = V3(-0.153, 0.72, 0);

  // 1 HOOK x-ray hand, finger pulled, POP
  { const p = Wd('knuckles', 0) + 0.1;
    add({ id: 'S1', at: 0, note: 'x-ray hand, finger pulled, POP', draw(lt, d, t, blit) {
      reset(); HR.group.visible = false; const k = eio(seg(lt, 0.05, p)), snap = lt > p ? Math.exp(-(lt - p) * 9) : 0; HL.pull(k + snap * 0.5 * Math.sin(lt * 60)); HL.group.rotation.set(0.05, lerp(-0.32, 0.18, eio(lt / d)), Math.sin(lt * 70) * 0.012 * snap);
      glow.position.copy(KN); glow.material.opacity = clamp(snap); glow.scale.setScalar(1 + 1.4 * snap);
      cam.position.copy(lerpV(V3(0.25, 0.35, 5.6), V3(-0.05, 0.6, 4.0), eio(lt / d))); cam.lookAt(-0.05, lerp(0.1, 0.42, eio(lt / d)), 0); XR(V3(0, 0.5, 0)); blit(); burst(760, 330, (lt - p) / 1.6, 'POP!');
    } }); cue(p, 'slam'); cue(p, 'pop', { gain: 1.6 }); }
  // 2 inside: two bones, slippery fluid
  { const st = cut(1), f = Wd('slippery', 1) - st;
    add({ id: 'S2', at: st, note: 'joint: two bones in fluid', draw(lt, d, t, blit) {
      J.update(t, 0, 0); J.capM.uniforms.uS.value = 0.7 + 1.0 * seg(lt, f - 0.2, f + 0.3); const dd = jcam(lerp(-0.7, -0.15, eio(lt / d)), lerp(12.5, 9.2, eio(lt / d)), lerp(1.8, 0.6, eio(lt / d))); E.render(J.scene, cam, { ...JLOOK, focus: dd }); blit();
      label('BONE', 830, 520, ...screen(V3(0.35, 1.9, 0.4), cam), eob(seg(lt, 0.5, 0.75))); label('BONE', 850, 1190, ...screen(V3(0.4, -0.95, 0.5), cam), eob(seg(lt, 0.7, 0.95)) * (lt < f + 0.6 ? 1 : 0)); label('FLUID', 230, 830, ...screen(V3(-0.95, 0.0, 0.5), cam), eob(seg(lt, f, f + 0.25)));
    } }); cue(st, 'whoosh'); cue(st + 0.5, 'pop', { gain: 0.6 }); cue(st + 0.7, 'pop', { gain: 0.6 }); cue(st + f, 'plop'); }
  // 3 pull apart, pressure drops
  { const st = cut(2), pr = Wd('pressure', 2) - st, dr = Wd('drops', 2) - st;
    add({ id: 'S3', at: st, note: 'bones pull apart, pressure falls', draw(lt, d, t, blit) {
      const k = eio(seg(lt, 0, d * 0.95)); J.update(t, k * 0.9, 0); J.capM.uniforms.uS.value = 1.5; const sh = 0.012 * k; const dd = jcam(-0.15 + Math.sin(t * 50) * sh * 0.4, lerp(9.2, 7.6, eio(lt / d)), 0.6 + Math.sin(t * 43) * sh); E.render(J.scene, cam, { ...JLOOK, focus: dd }); blit();
      if (lt > pr) { const q = seg(lt, pr, dr + 0.2), x = 930, y0 = 420, h = 520; ctx.save(); ctx.globalAlpha = clamp((lt - pr) / 0.2); ctx.fillStyle = 'rgba(12,14,20,0.82)'; ctx.beginPath(); ctx.roundRect(x - 40, y0 - 30, 80, h + 60, 40); ctx.fill(); const lv = lerp(1, 0.08, eio(q)); ctx.fillStyle = lv > 0.5 ? '#4FD1E8' : '#FF5A5A'; ctx.beginPath(); ctx.roundRect(x - 22, y0 + h * (1 - lv), 44, h * lv, 22); ctx.fill(); ctx.restore(); pill('PRESSURE ↓', 540, 250, eob(clamp((lt - pr) / 0.25)), '#FFFFFF'); }
    } }); cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: d3(st) }); function d3() { return cut(3) - st - 0.1; } }
  // 4 bubble snaps open
  { const st = cut(3), sn = Wd('snaps', 3) - st;
    add({ id: 'S4', at: st, note: 'the bubble snaps open', draw(lt, d, t, blit) {
      const b = lt < sn ? 0.06 * seg(lt, 0, sn) : eob(clamp((lt - sn) / 0.16)), w = lt > sn ? (lt - sn) / 0.7 : -1, sh = lt > sn ? Math.exp(-(lt - sn) * 7) * 0.09 : 0; J.update(t, lerp(0.9, 1.0, b), b, w); J.capM.uniforms.uS.value = 1.5 + (lt > sn ? Math.exp(-(lt - sn) * 4) * 1.5 : 0);
      const dd = jcam(lerp(-0.15, 0.4, eio(lt / d)) + Math.sin(t * 90) * sh * 0.3, lerp(7.4, 5.6, eio(clamp(lt / (sn + 0.2)))), 0.55 + Math.cos(t * 80) * sh); E.render(J.scene, cam, { ...JLOOK, focus: dd, exposure: 1 + (lt > sn ? Math.exp(-(lt - sn) * 9) * 0.9 : 0) }); blit();
      label('HOLLOW BUBBLE', 540, 380, ...screen(V3(0.1, 0.25, 0.4), cam), eob(seg(lt, sn + 0.35, sn + 0.6)));
    } }); cue(st, 'whoosh', { gain: 0.6 }); cue(st + sn, 'slam'); cue(st + sn, 'pop', { gain: 2 }); cue(st + sn + 0.1, 'bubbles', { dur: 1.2 }); }
  // 5 MRI
  { const st = cut(4), m = Wd('moment', 4) - st, p = Wd('goes', 4) - st + 0.1;
    add({ id: 'S5', at: st, note: 'MRI-look replay', draw(lt, d, t, blit) {
      reset(); HR.group.visible = false; const k = eio(seg(lt, 0.2, p)), on = lt > p ? 1 : 0, sn = on * Math.exp(-(lt - p) * 6); HL.pull(k); HL.group.rotation.y = 0.0; glow.position.copy(KN); glow.material.opacity = on * 0.75; glow.scale.set(0.95 + sn, 0.6 + sn, 1);
      cam.position.copy(lerpV(V3(-0.1, 0.55, 3.9), V3(-0.13, 0.66, 2.5), eio(lt / d))); cam.lookAt(-0.12, lerp(0.35, 0.55, eio(lt / d)), 0); XR(V3(0, 0.5, 0), { warm: 0 }); ctx.save(); ctx.filter = 'grayscale(1) contrast(1.25) brightness(1.1)'; blit(); ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.10; ctx.fillStyle = '#000'; for (let y = 0; y < H; y += 8) ctx.fillRect(0, y, W, 3); ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 6; for (const [x, y, sx, sy] of [[70, 190, 1, 1], [1010, 190, -1, 1], [70, 1330, 1, -1], [1010, 1330, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x + 90 * sx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + 90 * sy); ctx.stroke(); } ctx.restore();
      pill('MRI SCAN · RECREATION', 540, 250, eob(seg(lt, 0.15, 0.4)), '#FFFFFF', 'rgba(0,0,0,0.75)', 46); if (lt > m - 0.1) { const [x, y] = screen(KN, cam); ctx.save(); ctx.strokeStyle = '#FFD43B'; ctx.lineWidth = 10; const s = lerp(1.8, 1, eo(seg(lt, m - 0.1, m + 0.25))); ctx.beginPath(); ctx.arc(x, y, 120 * s, 0, 7); ctx.stroke(); ctx.restore(); }
    } }); cue(st, 'whoosh'); for (let k = 0; k < 6; k++) cue(st + 0.2 + k * 0.45, 'tock', { gain: 0.8 }); cue(st + p, 'slam', { gain: 0.8 }); cue(st + p, 'pop', { gain: 1.5 }); }
  // 6 twenty minutes, then gone
  { const st = cut(5), tw = Wd('twenty', 5) - st, cn = Wd("can't", 5) - st, gn = Wd('gone', 5) - st;
    add({ id: 'S6', at: st, note: 'bubble shrinks over 20 minutes', draw(lt, d, t, blit) {
      const k = seg(lt, 0.2, gn + 0.1), b = lerp(1, 0, Math.pow(k, 1.6)); J.update(t, lerp(0.75, 0.05, eio(k)), b); J.capM.uniforms.uS.value = 1.2; const dd = jcam(lerp(0.5, -0.45, eio(lt / d)), lerp(6.6, 8.0, eio(lt / d)), lerp(1.4, 0.3, eio(lt / d))); E.render(J.scene, cam, { ...JLOOK, focus: dd }); blit();
      const mm = Math.min(20, Math.floor(k * 20.99)); pill(`${mm} MIN`, 540, 260, eob(seg(lt, 0.15, 0.4)), '#FFD43B', 'rgba(12,14,20,0.82)', 100); if (lt > cn && lt < gn) pill('NO CRACK YET', 540, 420, eob(clamp((lt - cn) / 0.25)), '#FF8A7A', 'rgba(12,14,20,0.8)', 50); if (lt >= gn) pill('READY AGAIN', 540, 420, eob(clamp((lt - gn) / 0.25)), '#7CF29A', 'rgba(12,14,20,0.8)', 50);
    } }); cue(st, 'whoosh'); for (let k = 0; k < 9; k++) cue(st + 0.25 + k * 0.48, 'tock'); cue(st + gn, 'plop', { gain: 1.4 }); }
  // 7 arthritis?
  { const st = cut(6);
    add({ id: 'S7', at: st, note: 'hero worried, fists together', draw(lt, d, t, blit) {
      reset(); hero.pose({ ...FISTS, head: [14, 0, Math.sin(lt * 3) * 3], lid: -0.35, look: [0, 9] }); cam.position.copy(lerpV(V3(0.35, 1.62, 1.35), V3(0.1, 1.6, 0.85), eio(lt / d))); cam.lookAt(0, 1.52, -0.45); KR(V3(0, 1.6, -0.4)); blit(); pill('ARTHRITIS?', 540, 235, eob(seg(lt, 0.5, 0.75)), '#FF8A7A', 'rgba(12,14,20,0.82)', 76);
    } }); cue(st, 'whoosh'); cue(st + 0.5, 'thud'); }
  // 8 the doctor: left hand 50 years, both fine
  { const st = cut(7), f = Wd('fifty', 7) - st, no = Wd('no', 7) - st, ei = Wd('either', 7) - st;
    add({ id: 'S8', at: st, note: 'two x-ray hands: left cracked 50 years, both clean', draw(lt, d, t, blit) {
      reset(); const sp = 1.1; HL.group.scale.x = -1; HR.group.scale.x = 1; HL.group.position.x = -sp; HR.group.position.x = sp; const c = lt < no ? Math.pow(Math.max(0, Math.sin(lt * 9)), 12) : 0; HL.pull(c); HL.group.rotation.y = 0.12; HR.group.rotation.y = -0.12; const w = seg(lt, 0.4, 0.9) * (1 - seg(lt, no - 0.2, no + 0.2)); HL.glass.uniforms.uCol.value.set('#4FD1E8').lerp(new THREE.Color('#FFC94A'), w); const gr = seg(lt, ei - 0.1, ei + 0.3), G = new THREE.Color('#5CF08C'); HL.glass.uniforms.uCol.value.lerp(G, gr); HR.glass.uniforms.uCol.value.lerp(G, gr);
      glow.position.set(-sp - KN.x, KN.y, 0); glow.material.opacity = c * 0.9; glow.scale.setScalar(1 + c);
      cam.position.copy(lerpV(V3(-0.5, 0.2, 13), V3(0, 0.1, 11.8), eio(lt / d))); cam.lookAt(0, -0.15, 0); XR(V3(0, 0.3, 0)); blit();
      const yr = Math.round(50 * eio(seg(lt, 0.9, f + 0.35))); pill(`${yr} YEARS`, 540, 240, eob(seg(lt, 0.8, 1.05)), '#FFD43B', 'rgba(12,14,20,0.82)', 90); pill('LEFT: CRACKED', 280, 1260, eob(seg(lt, 1.0, 1.25)) * 0.95, '#FFD43B', 'rgba(12,14,20,0.8)', 42); pill('RIGHT: NEVER', 800, 1260, eob(seg(lt, 1.3, 1.55)) * 0.95, '#FFFFFF', 'rgba(12,14,20,0.8)', 42);
      if (lt > ei) for (const x of [290, 795]) { const s = eob(clamp((lt - ei - (x > 500 ? 0.15 : 0)) / 0.25)); if (s > 0) { ctx.save(); ctx.translate(x, 440); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 66, 0, 7); ctx.fillStyle = '#2FBF62'; ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 18; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(-8, 24); ctx.lineTo(30, -20); ctx.stroke(); ctx.restore(); } }
    } }); cue(st, 'whoosh'); for (let k = 0; k < 5; k++) { const x = (Math.PI / 2 + k * 2 * Math.PI) / 9; if (x < no) cue(st + x, 'pop', { gain: 1.1 }); } cue(st + ei, 'sparkle', { dur: 1.0 }); }
  // 9 just annoys everyone (friend cringes)
  { const st = cut(8), an = Wd('annoys', 8) - st, cr = [an + 0.05, an + 0.75, Wd('you', 8) - st + 0.05];
    add({ id: 'S9', at: st, note: 'he cracks, friend cringes', draw(lt, d, t, blit) {
      reset(); friend.group.visible = true; const j = cr.reduce((a, c) => Math.max(a, lt > c ? Math.exp(-(lt - c) * 7) : 0), 0); hero.pose({ ...FISTS, elR: 105 - 5 * j, elL: 105 - 5 * j, head: [4, 0, 0], look: [lerp(0, -8, seg(lt, an - 0.5, an)), 0], lid: -0.1 }); friend.pose({ head: [6 * j, 14 + 22 * seg(lt, an, an + 0.3), 10 * j], spine: [-6 * j, 0, -5 * j], lid: lerp(0.15, -0.4, j), look: [12, 4], shL: [10 * j, 0, 10], shR: [10 * j, 0, 10] });
      cam.position.copy(lerpV(V3(0.2, 1.62, 2.3), V3(-0.12, 1.6, 1.75), eio(lt / d))); cam.lookAt(-0.22, 1.42, -0.65); KR(V3(-0.1, 1.5, -0.55)); blit(); cr.forEach((c, i) => { const u = (lt - c) / 0.6; if (u > 0 && u < 1) burst([690, 470, 640][i], [1130, 1150, 1120][i], u, 'POP!'); });
    } }); cue(st, 'whoosh'); cr.forEach((c) => { cue(st + c, 'pop', { gain: 2 }); cue(st + c, 'thud', { gain: 0.7 }); }); }
  return { shots: S, cues: CUES };
}
