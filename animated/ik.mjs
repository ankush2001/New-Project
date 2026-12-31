import * as THREE from './sneeze/vendor/three.module.js';
const D=THREE.MathUtils.degToRad, V=(x,y,z)=>new THREE.Vector3(x,y,z);
// right arm (s=+1): shoulder (0.2,1.40,-.005), tip (0,-.36,.018) in elbow
function tip(f,y,o,el,t=V(0,-.355,.018)){const e=new THREE.Euler(D(-f),D(y),D(o)),q=new THREE.Quaternion().setFromEuler(e);
 const p=t.clone().applyAxisAngle(V(1,0,0),-D(el)).add(V(0,-.27,0)).applyQuaternion(q);const elb=V(0,-.27,0).applyQuaternion(q);return [p.add(V(.2,1.40,-.005)),elb.add(V(.2,1.40,-.005))]}
function solve(T,name,pref){let b=null;for(let f=-20;f<=130;f+=4)for(let y=-120;y<=120;y+=5)for(let o=-30;o<=90;o+=5)for(let el=20;el<=150;el+=5){const [p,e]=tip(f,y,o,el);const c=p.distanceTo(T)*10+pref(e);if(!b||c<b.c)b={c,f,y,o,el,d:p.distanceTo(T),e:e.toArray().map(v=>+v.toFixed(2))}}console.log(name,JSON.stringify(b))}
solve(V(0.012,1.632,.135),'nose',e=>Math.max(0,e.y-1.22)*2+Math.max(0,.24-e.x)*2);
solve(V(0.05,1.50,.10),'neck',e=>Math.max(0,e.y-1.22)*2+Math.max(0,.24-e.x)*2);
solve(V(0.03,1.735,.13),'forehead',e=>Math.max(0,e.y-1.3)*2+Math.max(0,.26-e.x)*2);
solve(V(0.02,1.585,.20),'cone',e=>Math.max(0,e.y-1.2)*2+Math.max(0,.24-e.x)*2);
solve(V(0.02,1.25,.30),'chestfront',e=>Math.max(0,e.y-1.22)*2+Math.max(0,.24-e.x)*2);
solve(V(0.21,1.36,.26),'icelow',e=>Math.max(0,e.y-1.22)*2+Math.max(0,.24-e.x)*2);
solve(V(0.13,1.485,.24),'icechin',e=>Math.max(0,e.y-1.22)*2+Math.max(0,.24-e.x)*2);
