import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as B from './core/body.js';
import { label, pill } from './core/look2d.js';
import { ellipsoid, capsule, smin, mesh } from './core/sdf.js';
const V3 = B.V3, lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
function zap(x, y, s, a, rot = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); for (const [i, p] of [[-10, -80], [34, -80], [8, -18], [44, -18], [-22, 86], [0, 10], [-34, 10]].entries()) i ? ctx.lineTo(...p) : ctx.moveTo(...p); ctx.closePath(); ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = '#15151A'; ctx.stroke(); ctx.fillStyle = '#FFD43B'; ctx.fill(); ctx.restore(); }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08), cam = camera(30);
  const K = B.park(E), hero = new Human({ shirt: '#8E6BD1', hair: '#2A1B14', skin: '#D79A74', pants: '#3E5C86', iris: '#3B2A1E' }); hero.group.position.set(0, 0, -0.5); K.scene.add(hero.group); const shut = B.closedEyes(hero), flush = B.flushable(hero);
  const ice = B.iceCream(); K.scene.add(ice.group);
  const X = SETS.xrayStage(E); X.scene.children.filter((c) => c.type === 'GridHelper').forEach((g) => (g.visible = false));
  const xh = new Human({}), xmat = SETS.xrayMaterial('#4FD1E8', 0.75); xh.setBodyMaterial(xmat); B.glassHead(xh, xmat); X.scene.add(xh.group); const I = SETS.insides(); xh.spine.add(I.group); B.dimBones(I, 0.3); I.stomach.visible = false;
  const br = B.brain(); br.position.set(0, 0.185, -0.012); br.material.transparent = true; xh.head.add(br);
  const N = B.nerve(); xh.head.add(N.group);
  // roof of the mouth, tongue
  const palM = new THREE.MeshPhysicalMaterial({ color: '#F07A8A', roughness: 0.35, clearcoat: 0.7, emissive: '#F07A8A', emissiveIntensity: 0.25 }); const pal = new THREE.Mesh(mesh((p) => { const o = ellipsoid(p, [0, 0.06, 0.062], [0.032, 0.018, 0.044]), i = ellipsoid(p, [0, 0.05, 0.062], [0.028, 0.02, 0.04]); return Math.max(o, -i, 0.056 - p[1]); }, [[-0.04, 0.05, 0.01], [0.04, 0.085, 0.112]], 0.0018), palM); xh.head.add(pal);
  const tonM = new THREE.MeshPhysicalMaterial({ color: '#E8586E', roughness: 0.4, clearcoat: 0.8, emissive: '#E8586E', emissiveIntensity: 0.18 }); const ton = new THREE.Mesh(mesh((p) => smin(capsule(p, [0, 0, -0.03], [0, 0.004, 0.026], 0.0135, 0.011), ellipsoid(p, [0, 0, 0], [0.024, 0.011, 0.036]), 0.012), [[-0.035, -0.02, -0.055], [0.035, 0.025, 0.045]], 0.0022), tonM); ton.position.set(0, 0.034, 0.055); xh.head.add(ton);
  const xi = B.iceCream(); xh.head.add(xi.group); const chill = B.airDots(120, '#CDEEFF', 0.0022); xh.head.add(chill.mesh);
  const forehead = new THREE.Mesh(new THREE.SphereGeometry(0.05, 30, 20), B.puffMaterial('#FF4A38')); forehead.scale.set(1.25, 0.72, 0.42); forehead.position.set(0, 0.212, 0.082); xh.head.add(forehead);
  const VS = SETS.vessel(E), wall = VS.scene.children.find((c) => c.geometry?.type === 'CylinderGeometry'), cells = VS.scene.children.filter((c) => c.isInstancedMesh)[0]; const RED = new THREE.Color('#B8283A'), COLD = new THREE.Color('#6E7FC0');
  const frost = B.airDots(140, '#E6F6FF', 0.016); VS.scene.add(frost.mesh);
  const CONE = { shR: [24, -20, 35], elR: 130 }, HEAD = { shR: [100, -35, 10], elR: 100 };
  const tip = (h) => h.arm.R.el.localToWorld(V3(-0.01, -0.335, 0.035));
  const reset = () => { hero.pose({}); shut(false); flush(0); hero.head.scale.set(1, 1, 1); ice.group.visible = false; ice.group.rotation.set(0, 0, 0); xh.pose({}); N.group.visible = false; N.pulse(0, 0); N.base.color.set('#FFC94A').multiplyScalar(0.9); xi.group.visible = false; chill.set(() => null); forehead.visible = false; br.material.opacity = 0.9; br.material.color.set('#F08CA0'); br.material.emissive.set('#F08CA0'); br.material.emissiveIntensity = 0.16; palM.color.set('#F07A8A'); palM.emissive.set('#F07A8A'); palM.emissiveIntensity = 0.25; ton.position.set(0, 0.034, 0.055); ton.rotation.set(0, 0, 0); pal.visible = ton.visible = true; };
  const KR = (tgt, o = {}) => E.render(K.scene, cam, { aperture: 0.0025, maxblur: 0.01, bloom: 0.18, focus: cam.position.distanceTo(tgt), ...o });
  const XR = (tgt, o = {}) => E.render(X.scene, cam, { aperture: 0.001, bloom: 0.32, bloomThreshold: 0.6, vignette: 0.45, focus: cam.position.distanceTo(tgt), ...o });
  const hold = (lift = 0) => { ice.group.visible = true; const p = tip(hero); ice.group.position.copy(p).add(V3(0, 0.075 + lift, 0.012)); };
  const HO = 1.55;

  // 1 HOOK: grimace, then x-ray brain "not freezing"
  const isn = Wd('your', 0) - 0.05;
  add({ id: 'S1', at: 0, note: 'hook: brain-freeze grimace in the park', draw(lt, d, t, blit) {
    reset(); const sh = Math.sin(t * 38) * 1.1; hero.pose({ ...HEAD, head: [10 + sh, sh * 0.5, 5], spine: [5, 0, 2], shL: [-4, 0, 25], elL: 130 }); shut(true); hero.head.scale.set(1.0, 0.985, 1); flush(0.25);
    ice.group.visible = true; ice.group.position.copy(hero.arm.L.el.localToWorld(V3(0.01, -0.335, 0.035))).add(V3(0, 0.075, 0.012)); ice.group.rotation.z = 0.15;
    cam.position.copy(lerpV(V3(-0.2, 1.62, 1.12), V3(-0.12, 1.63, 0.92), eio(lt / d))); cam.lookAt(-0.03, 1.57, -0.45); KR(V3(0, 1.65, -0.38)); blit(); for (let i = 0; i < 3; i++) zap([250, 560, 850][i], [330, 190, 350][i], 1.15 + 0.12 * Math.sin(t * 20 + i * 2), 1, [-0.35, 0, 0.35][i]);
  } }); cue(0, 'zip'); cue(0.05, 'alarm', { dur: 1.3, gain: 0.7 });
  { const iw = Wd("isn't", 0) - isn;
    add({ id: 'S2', at: isn, note: 'brain with snowflake crossed out', draw(lt, d, t, blit) {
      reset(); pal.visible = ton.visible = false; const c = 1 - seg(lt, iw, iw + 0.35); br.material.color.set('#F08CA0').lerp(new THREE.Color('#7FC4FF'), c); br.material.emissive.copy(br.material.color); br.material.emissiveIntensity = 0.16 + 0.3 * c; chill.set((i) => { const a = rnd(i) * 6.28 + t * 0.5, e = (rnd(i + 7) - 0.5) * 2, r = 0.115 + rnd(i + 3) * 0.05; return c > 0.02 ? [V3(Math.cos(a) * r * Math.sqrt(1 - e * e), 0.185 + e * r * 0.8, Math.sin(a) * r * Math.sqrt(1 - e * e)), c * (1 + rnd(i))] : null; });
      const a = lerp(0.9, 0.35, eio(lt / d)), r = lerp(0.95, 0.75, eio(lt / d)); cam.position.set(Math.sin(a) * r, 1.76, Math.cos(a) * r); cam.lookAt(0, 1.68, 0); XR(V3(0, 1.72, 0.03)); blit();
      if (lt > iw) pill('NOT FREEZING', 540, 270, eob(clamp((lt - iw) / 0.25)), '#7CF29A', 'rgba(12,14,20,0.82)', 72); else pill('FROZEN BRAIN?', 540, 270, eob(seg(lt, 0.05, 0.25)), '#A9DBFF', 'rgba(12,14,20,0.82)', 72);
    } }); cue(isn, 'whoosh'); cue(isn + 0.05, 'sparkle', { dur: 0.6, gain: 0.7 }); cue(isn + iw, 'thud'); }
  // 3 icy hits the palate
  { const st = cut(1), h = Wd('hits', 1) - st, r0 = Wd('roof', 1) - st;
    add({ id: 'S3', at: st, note: 'glass head side: ice cream touches the roof of the mouth', draw(lt, d, t, blit) {
      reset(); br.material.opacity = 0.35; xi.group.visible = true; const k = eio(seg(lt, 0, h + 0.05)); xi.group.position.copy(lerpV(V3(0, -0.02, 0.24), V3(0, 0.006, 0.112), k)); xi.group.rotation.x = lerp(-0.5, -1.05, k); const c = seg(lt, h, h + 0.6); palM.color.set('#F07A8A').lerp(new THREE.Color('#5FB8FF'), c); palM.emissive.copy(palM.color); palM.emissiveIntensity = 0.25 + 0.6 * c; ton.position.y = 0.026;
      chill.set((i) => { if (rnd(i) > c) return null; const u = (rnd(i + 5) + t * 0.5) % 1; return [V3((rnd(i + 2) - 0.5) * 0.06, 0.065 + u * 0.03, 0.03 + rnd(i + 9) * 0.07), 1 - u]; });
      cam.position.copy(lerpV(V3(1.0, 1.66, 0.6), V3(0.62, 1.64, 0.42), eio(lt / d))); cam.lookAt(0, 1.62, 0.07); XR(V3(0, 1.61, 0.08)); blit(); label('ROOF OF MOUTH', 640, 470, ...screen(V3(0.01, HO + 0.074, 0.06), cam), eob(seg(lt, r0, r0 + 0.25)));
    } }); cue(st, 'whoosh'); cue(st + h, 'plop', { gain: 1.4 }); cue(st + h + 0.1, 'sparkle', { dur: 0.8, gain: 0.8 }); }
  // 4 vessel squeezes shut
  const ves = (t, z, r, cold, dark, spd) => { wall.scale.set(r, 1, r); wall.material.color.copy(RED).lerp(COLD, cold); wall.material.emissive.set('#5A0A14').lerp(new THREE.Color('#1B2C66'), cold); VS.scene.background.set('#2A0508').lerp(new THREE.Color('#0A1230'), cold); VS.scene.fog.color.set('#3A070C').lerp(new THREE.Color('#121C48'), cold); VS.light.intensity = lerp(3.5, 34, clamp((r - 0.4) / 0.6)); VS.light.color.set('#FFB0A0').lerp(new THREE.Color('#A9CCFF'), cold); VS.update(t * spd, z, 0, dark); cells.scale.set(r, r, 1); frost.set((i) => { if (rnd(i) > cold) return null; const a = rnd(i + 3) * 6.28, R = 1.42 * r * (0.92 + 0.08 * rnd(i + 6)); return [V3(Math.cos(a) * R, Math.sin(a) * R, z - 1.5 - ((rnd(i + 8) * 10 - 0 * t) % 10)), 0.6 + rnd(i + 2)]; }); };
  { const st = cut(2), sq = Wd('squeeze', 2) - st, su = Wd('shut', 2) - st;
    add({ id: 'S4', at: st, note: 'blood vessel turns cold and squeezes shut', draw(lt, d, t, blit) {
      reset(); const c = seg(lt, 0, sq), k = eio(seg(lt, sq, su + 0.2)), z = -lt * 1.0; ves(t, z, lerp(1, 0.4, k), 0.25 + 0.75 * c, 0.2 * k, 1); cam.position.set(Math.sin(lt * 1.5) * 0.12 * (1 - k * 0.6), 0, z + 0.2); cam.lookAt(0.05, -0.02, z - 5); E.render(VS.scene, cam, { aperture: 0.004, maxblur: 0.01, bloom: 0.22, bloomThreshold: 0.8, focus: 3.2 }); blit();
      pill('BLOOD VESSEL', 540, 250, eob(seg(lt, 0.15, 0.4)) * (lt < sq ? 1 : 0), '#FFFFFF'); if (lt >= sq) pill('SQUEEZING', 540, 250, eob(clamp((lt - sq) / 0.2)), '#A9DBFF', 'rgba(12,14,20,0.82)', 72);
    } }); cue(st, 'whoosh'); cue(st + sq, 'slide', { dur: 0.8, gain: 1.4 }); cue(st + su + 0.1, 'thud'); }
  // 5 bursts open
  { const st = cut(3), b = Wd('burst', 3) - st, w = Wd('warm', 3) - st;
    add({ id: 'S5', at: st, note: 'vessel bursts wide open, blood floods', draw(lt, d, t, blit) {
      reset(); const k = eob(clamp((lt - b) / 0.35)) * (lt > b ? 1 : 0), kick = lt > b ? Math.exp(-(lt - b) * 5) * 0.12 : 0, z = -lt * 2.2; ves(t + lt * 1.8, z, lerp(0.4, 1.15, k), 1 - clamp(k), 0, 1.6); cam.position.set(Math.sin(t * 60) * kick, Math.cos(t * 52) * kick, z); cam.lookAt(0.12, -0.05, z - 5); E.render(VS.scene, cam, { aperture: 0.005, maxblur: 0.012, bloom: 0.22, bloomThreshold: 0.8, focus: 3.2 }); blit();
      pill('WIDE OPEN', 540, 250, eob(clamp((lt - b - 0.3) / 0.25)) * (lt > b + 0.3 && lt < w ? 1 : 0), '#FF8A7A', 'rgba(12,14,20,0.82)', 72); if (lt >= w) pill('BLOOD FLOW ↑', 540, 250, eob(clamp((lt - w) / 0.25)), '#FF8A7A', 'rgba(12,14,20,0.82)', 72);
    } }); cue(st + b, 'slam'); cue(st + b + 0.1, 'whoosh', { gain: 1.8 }); for (let i = 0; i < 4; i++) cue(st + b + 0.7 + i * 0.6, 'heartbeat'); }
  // 6 nerve lights up
  { const st = cut(4), of = Wd('off', 4) - st, nv = Wd('nerve', 4) - st;
    add({ id: 'S6', at: st, note: 'face nerve lights up', draw(lt, d, t, blit) {
      reset(); N.group.visible = true; br.material.opacity = 0.4; const k = seg(lt, of - 0.5, of + 0.2), f = 0.6 + 0.4 * Math.sin(t * 24); N.base.color.set('#8A6A2A').lerp(new THREE.Color('#FFE36B').multiplyScalar(1.5), k * (0.6 + 0.4 * f)); palM.color.set('#FF4A4A'); palM.emissive.set('#FF4A4A'); palM.emissiveIntensity = 0.5 + 0.4 * f; N.pulse(t, k * 0.5);
      const a = lerp(1.35, 0.75, eio(lt / d)), r = lerp(0.95, 0.72, eio(lt / d)); cam.position.set(Math.sin(a) * r, 1.67, Math.cos(a) * r); cam.lookAt(0.02, 1.655, 0.03); XR(V3(0.06, 1.66, 0.04), { bloom: 0.45, bloomThreshold: 0.5 }); blit(); label('TRIGEMINAL NERVE', 540, 330, ...screen(V3(0.075, HO + 0.118, 0.002), cam), eob(seg(lt, nv, nv + 0.25)));
    } }); cue(st, 'whoosh'); cue(st + of, 'zip'); cue(st + of + 0.2, 'alarm', { dur: 1.2, gain: 0.8 }); }
  // 7 signal to the brain
  { const st = cut(5), pn = Wd('pain', 5) - st, bw = Wd('brain', 5) - st;
    add({ id: 'S7', at: st, note: 'pulses race to the brain, it flashes', draw(lt, d, t, blit) {
      reset(); N.group.visible = true; N.base.color.set('#FFE36B').multiplyScalar(1.2); N.pulse(t * 1.4, 1); const f = seg(lt, pn, bw + 0.2) * (0.5 + 0.5 * Math.sin(t * 20)); br.material.opacity = 0.75; br.material.color.set('#F08CA0').lerp(new THREE.Color('#FF4A38'), f); br.material.emissive.copy(br.material.color); br.material.emissiveIntensity = 0.16 + 0.7 * f;
      const a = lerp(0.75, 1.25, eio(lt / d)), r = lerp(0.62, 0.8, eio(lt / d)); cam.position.set(Math.sin(a) * r, lerp(1.62, 1.75, eio(lt / d)), Math.cos(a) * r); cam.lookAt(0.01, lerp(1.64, 1.69, eio(lt / d)), 0.02); XR(V3(0.05, 1.68, 0.02), { bloom: 0.45, bloomThreshold: 0.5 }); blit(); if (lt > pn) pill('PAIN SIGNAL', 540, 260, eob(clamp((lt - pn) / 0.25)) * (1 + 0.04 * Math.sin(t * 20)), '#FF8A7A', 'rgba(12,14,20,0.82)', 76);
    } }); cue(st, 'whoosh'); cue(st + 0.15, 'zip'); cue(st + pn, 'zip'); cue(st + bw, 'slam', { gain: 0.7 }); }
  // 8 wrong address
  { const st = cut(6), ad = Wd('address', 6) - st, wr = Wd('wrong', 6) - st, th = Wd('It', 6) - st, fo = Wd('forehead', 6) - st;
    add({ id: 'S8', at: st, note: 'real problem = mouth, felt = forehead', draw(lt, d, t, blit) {
      reset(); br.material.opacity = 0.55; const f = 0.6 + 0.4 * Math.sin(t * 12); palM.color.set('#5FB8FF'); palM.emissive.set('#5FB8FF'); palM.emissiveIntensity = 0.8; if (lt > th) { forehead.visible = true; forehead.material.uniforms.uA.value = 0.55 * f * eo(seg(lt, th, fo)); forehead.material.uniforms.uS.value = 1.5 * eo(seg(lt, th, fo)); }
      cam.position.copy(lerpV(V3(0.98, 1.68, 0.62), V3(0.78, 1.68, 0.5), eio(lt / d))); cam.lookAt(0, 1.665, 0.04); XR(V3(0, 1.66, 0.09)); blit();
      const m = screen(V3(0, HO + 0.07, 0.07), cam), h = screen(V3(0, HO + 0.225, 0.11), cam); label('REAL PROBLEM', 760, 1080, ...m, eob(seg(lt, 0.25, 0.5))); if (lt > th) { label('PAIN FELT HERE', 330, 330, ...h, eob(clamp((lt - fo + 0.55) / 0.25)));
        const k = eio(seg(lt, th, fo)); ctx.save(); ctx.strokeStyle = '#FFD43B'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.setLineDash([4, 34]); const cx = Math.min(m[0], h[0]) - 230, cy = (m[1] + h[1]) / 2; ctx.beginPath(); for (let i = 0; i <= 40 * k; i++) { const u = i / 40, x = (1 - u) ** 2 * (m[0] - 60) + 2 * u * (1 - u) * cx + u * u * (h[0] - 30), y = (1 - u) ** 2 * m[1] + 2 * u * (1 - u) * cy + u * u * h[1]; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
      if (lt > wr && lt < th + 0.4) pill('WRONG ADDRESS', 540, 230, eob(clamp((lt - wr) / 0.2)), '#FF8A7A', 'rgba(12,14,20,0.85)', 76);
    } }); cue(st, 'whoosh'); cue(st + 0.25, 'pop'); cue(st + wr, 'thud'); cue(st + th, 'slide', { dur: fo - th }); cue(st + fo - 0.5, 'pop'); }
  // 9 the fix: tongue to palate
  { const st = cut(7), pr = Wd('press', 7) - st, wm = Wd('warm', 7) - st;
    add({ id: 'S9', at: st, note: 'tongue presses the palate, it warms up', draw(lt, d, t, blit) {
      reset(); br.material.opacity = 0.35; const k = eio(seg(lt, pr, pr + 0.7)), w = seg(lt, pr + 0.7, wm + 0.6); ton.position.set(0, lerp(0.028, 0.0445, k), 0.058); ton.rotation.x = -0.06 * k; palM.color.set('#5FB8FF').lerp(new THREE.Color('#FF9A5A'), w); palM.emissive.copy(palM.color); palM.emissiveIntensity = 0.8 - 0.25 * w; tonM.emissiveIntensity = 0.18 + 0.35 * w;
      cam.position.copy(lerpV(V3(0.75, 1.63, 0.5), V3(0.46, 1.625, 0.36), eio(lt / d))); cam.lookAt(0, 1.612, 0.055); XR(V3(0, 1.6, 0.06)); blit(); pill('THE FIX', 540, 250, eob(seg(lt, 0.05, 0.3)), '#7CF29A', 'rgba(12,14,20,0.82)', 80); if (lt > pr) label('TONGUE UP', 760, 1090, ...screen(V3(0.02, HO + 0.04, 0.06), cam), eob(clamp((lt - pr - 0.2) / 0.25))); if (lt > wm) label('WARM', 330, 520, ...screen(V3(0.0, HO + 0.074, 0.075), cam), eob(clamp((lt - wm) / 0.25)));
    } }); cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + pr + 0.65, 'plop', { gain: 1.3 }); cue(st + wm, 'sparkle', { dur: 0.9 }); }
  // 10 slow down: tiny lick, relief, then a big bite look → loops
  { const st = cut(8), sl = Wd('slow', 8) - st;
    add({ id: 'S10', at: st, note: 'park: eyes the ice cream, cautious', draw(lt, d, t, blit) {
      reset(); hero.pose({ ...CONE, head: [lerp(0, 9, eio(seg(lt, sl, d))), lerp(-4, 4, eio(lt / d)), 0], look: [lerp(-2, 6, eio(seg(lt, 0, sl))), lerp(0, 14, eio(seg(lt, 0, sl)))], shL: [6, 0, 10] }); hold(-0.03); cam.position.copy(lerpV(V3(-0.2, 1.66, 1.25), V3(-0.1, 1.65, 0.95), eio(lt / d))); cam.lookAt(0.02, 1.56, -0.4); KR(V3(0, 1.62, -0.35)); blit();
    } }); cue(st, 'whoosh'); cue(st + sl, 'boing', { gain: 0.9 }); }
  return { shots: S, cues: CUES };
}
