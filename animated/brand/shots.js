import * as THREE from 'three';
import { ctx, W, H } from './core/lib.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import * as B from './core/body.js';
const V3 = B.V3;
export function buildShots(E) {
  const cam = camera(30), S = [];
  const mk = (s) => { const c = new THREE.Scene(); c.background = new THREE.Color(s); return c; };
  const A = mk('#2F8FD0'); A.environment = E.envMap; A.environmentIntensity = 0.3; const k = new THREE.DirectionalLight('#FFF1DC', 2.2); k.position.set(-2, 3, 4); A.add(k); const r = new THREE.DirectionalLight('#FFFFFF', 1.6); r.position.set(3, 2, -2); A.add(r); A.add(new THREE.HemisphereLight('#FFFFFF', '#5A9AC0', 0.6));
  const hero = new Human({ shirt: '#F2B632', hair: '#5A2E1A', skin: '#E8B090', iris: '#3F6E4E' }); A.add(hero.group);
  const X = SETS.xrayStage(E); X.scene.background = new THREE.Color('#06121F'); X.scene.children.filter((c) => c.type === 'GridHelper').forEach((g) => (g.visible = false)); const xh = new Human({}), xm = SETS.xrayMaterial('#4FD1E8', 1); xh.setBodyMaterial(xm); B.glassHead(xh, xm); X.scene.add(xh.group); const I = SETS.insides(); xh.spine.add(I.group); B.dimBones(I, 0.75);
  const br = B.brain(); br.position.set(0, 0.185, -0.012); xh.head.add(br); const e = xh.eyes; e.forEach((q) => { q.visible = true; }); 
  const pose = { head: [0, 0, 0], lid: -0.28, look: [0, 0], shL: [0, 0, 8], shR: [0, 0, 8] };
  const views = [[V3(0, 1.67, 1.42), V3(0, 1.645, 0)], [V3(0, 1.45, 2.3), V3(0, 1.38, 0)]];
  views.forEach(([p, t], i) => { for (const x of [0, 1]) S.push({ id: `B${i}${x}`, at: i * 2 + x, draw(lt, d, tt, blit) { hero.pose(pose); xh.pose(pose); cam.position.copy(p); cam.lookAt(t); E.render(x ? X.scene : A, cam, { aperture: 0, bloom: x ? 0.3 : 0.08, bloomThreshold: x ? 0.6 : 0.95, vignette: 0, grain: 0, warm: 0 }); blit(); } }); });
  return { shots: S, cues: [] };
}
