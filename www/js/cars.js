import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
export const CARS=[
{id:'huracan',name:'Lamborghini Huracán',tag:'Balanced / Drift',spd:7,acc:7,hnd:8,col:0x7cff00},
{id:'aventador',name:'Lamborghini Aventador',tag:'High Top Speed',spd:9,acc:6,hnd:5,col:0xff8c00},
{id:'chiron',name:'Bugatti Chiron',tag:'Ultra Top Speed',spd:10,acc:6,hnd:4,col:0x2255ff},
{id:'veyron',name:'Bugatti Veyron',tag:'Heavy / High Speed',spd:9,acc:5,hnd:4,col:0x222222},
{id:'zonda',name:'Pagani Zonda',tag:'Agile / Drift',spd:7,acc:7,hnd:9,col:0xcccccc},
{id:'huayra',name:'Pagani Huayra',tag:'Turbo Boost / Balanced',spd:8,acc:8,hnd:7,col:0x9933ff},
{id:'utopia',name:'Pagani Utopia',tag:'Precision Handling',spd:7,acc:6,hnd:10,col:0xeeeeee},
{id:'camaro',name:'Chevrolet Camaro',tag:'Muscle / Drift',spd:6,acc:8,hnd:7,col:0xffd800},
{id:'corvette',name:'Chevrolet Corvette',tag:'Quick Acceleration',spd:7,acc:10,hnd:6,col:0xdd1122},
{id:'gtr',name:'Nissan GT-R',tag:'AWD Grip / Fast Launch',spd:7,acc:9,hnd:8,col:0x00aaff}];
const dr=new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
const gl=new GLTFLoader().setDRACOLoader(dr),cache={};
export const stats=c=>({top:28+c.spd*3.4,acc:12+c.acc*3,turn:1.3+c.hnd*.11});
export const getFlip=id=>localStorage.getItem('flip_'+id)==='1';
export const setFlip=(id,v)=>localStorage.setItem('flip_'+id,v?'1':'0');
function fallback(c){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:c.col,metalness:.6,roughness:.3});
const b=new THREE.Mesh(new THREE.BoxGeometry(1.5,.5,2.9),m);b.position.y=.5;g.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(1.2,.4,1.3),new THREE.MeshStandardMaterial({color:0x111111}));t.position.set(0,.9,-.1);g.add(t);
[['fl',-.8,1],['fr',.8,1],['rl',-.8,-1],['rr',.8,-1]].forEach(([n,x,z])=>{const geo=new THREE.CylinderGeometry(.36,.36,.3,14);geo.rotateZ(Math.PI/2);const w=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x111}));w.name='wheel_'+n;w.position.set(x,.36,z*.95);g.add(w)});return g}
export function loadCar(c,onP){return cache[c.id]||(cache[c.id]=new Promise(res=>gl.load('./models/'+c.id+'.glb',g=>res(g.scene),e=>onP&&e.total&&onP(e.loaded/e.total),()=>res(fallback(c)))))}
export function makeKart(c,src){
const m=clone(src),V=THREE.Vector3;let b=new THREE.Box3().setFromObject(m),s=b.getSize(new V());
if(s.x>s.z*1.05)m.rotation.y=Math.PI/2;m.updateMatrixWorld(true);b.setFromObject(m);b.getSize(s);const ctr=b.getCenter(new V());
const fit=new THREE.Group();fit.add(m);m.position.set(-ctr.x,-b.min.y,-ctr.z);fit.scale.setScalar(2.9/s.z);
const wheels=[],front=[];m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;const n=o.name;
if(/wheel|tire|tyre|^(fl|fr|rl|rr)\b|[_.\- ](fl|fr|rl|rr)($|[_.\- ])/i.test(n)){wheels.push(o);if(/fl|fr|front/i.test(n))front.push(o)}}});
const flipG=new THREE.Group();flipG.add(fit);flipG.rotation.y=getFlip(c.id)?Math.PI:0;
const tilt=new THREE.Group();tilt.add(flipG);const root=new THREE.Group();root.add(tilt);
const glow=new THREE.Mesh(new THREE.SphereGeometry(2.2,16,12),new THREE.MeshBasicMaterial({color:0xffee55,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));glow.position.y=.7;glow.visible=false;root.add(glow);
return{root,tilt,flipG,wheels,front,glow}}
