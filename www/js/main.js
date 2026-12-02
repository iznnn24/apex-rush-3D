import * as THREE from 'three';
import {CARS,loadCar,makeKart,stats,getFlip,setFlip} from './cars.js';
import {TRACKS,buildTrack} from './tracks.js';
import {A} from './audio.js';
const $=id=>document.getElementById(id),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),V=THREE.Vector3;
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;
let mode='menu',sel=+localStorage.sel||0,tk=+localStorage.tk||0,tokn=0,scene,cam,track,karts=[],player,rockets=[],cd=0,raceT=0,endT=0,over=false,wrongT=0;
const inp={l:0,r:0,gas:0,brk:0,hop:0,item:0};
// ---------- input
const KM={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'gas',w:'gas',ArrowDown:'brk',s:'brk',' ':'hop',Shift:'hop',e:'item',Enter:'item'};
addEventListener('keydown',e=>{const k=KM[e.key];if(k){inp[k]=1;e.preventDefault()}A.init();A.resume()});addEventListener('keyup',e=>{const k=KM[e.key];if(k)inp[k]=0});
document.querySelectorAll('.t').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();inp[k]=1;b.style.background='#fff6'},off=e=>{e.preventDefault();inp[k]=0;b.style.background=''};
b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,off))});
addEventListener('pointerdown',()=>{A.init();A.resume()});
$('mute').onclick=e=>{$('mute').textContent=A.mute()?'🔇':'🔊'};
document.addEventListener('contextmenu',e=>e.preventDefault());
// ---------- garage
const gs=new THREE.Scene(),gc=new THREE.PerspectiveCamera(38,1,.1,100);gc.position.set(0,2,7.5);gc.lookAt(0,.8,0);
gs.add(new THREE.HemisphereLight(0xffffff,0x223355,1.4));const gl=new THREE.DirectionalLight(0xffffff,2.5);gl.position.set(4,6,5);gs.add(gl);
const rim=new THREE.PointLight(0xff3355,60,20);rim.position.set(-5,2,-4);gs.add(rim);
const ped=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.4,.25,48),new THREE.MeshStandardMaterial({color:0x1d2540,metalness:.8,roughness:.25}));ped.position.y=-.13;gs.add(ped);
gs.background=new THREE.Color(0x0a0d1a);let gk=null;
function resize(){R.setSize(innerWidth,innerHeight);gc.aspect=innerWidth/innerHeight;gc.updateProjectionMatrix();if(cam){cam.aspect=gc.aspect;cam.updateProjectionMatrix()}}addEventListener('resize',resize);resize();
async function show(){const c=CARS[sel],t=++tokn;localStorage.sel=sel;$('cname').textContent=c.name;$('ctag').textContent=c.tag;
$('cstat').innerHTML=[['Speed',c.spd],['Accel',c.acc],['Handling/Drift',c.hnd]].map(([n,v])=>`${n}<div class="bar"><i style="width:${v*10}%"></i></div>`).join('');$('flip').checked=getFlip(c.id);$('load').textContent='loading…';
const src=await loadCar(c,p=>{if(t===tokn)$('load').textContent=Math.round(p*100)+'%'});if(t!==tokn)return;$('load').textContent='';if(gk)gs.remove(gk.root);gk=makeKart(c,src);gs.add(gk.root)}
$('prev').onclick=()=>{sel=(sel+9)%10;show()};$('next').onclick=()=>{sel=(sel+1)%10;show()};
$('flip').onchange=e=>{setFlip(CARS[sel].id,e.target.checked);if(gk)gk.flipG.rotation.y=e.target.checked?Math.PI:0};
$('trk').innerHTML=TRACKS.map((t,i)=>`<option value="${i}">${t.name}</option>`).join('');$('trk').value=tk;
const tinfo=()=>{$('tinfo').textContent='🏁 '+TRACKS[tk].info};$('trk').onchange=e=>{tk=+e.target.value;localStorage.tk=tk;tinfo()};tinfo();
$('go').onclick=start;$('again').onclick=start;$('chg').onclick=toMenu;
function toMenu(){mode='menu';$('end').style.display='none';$('hud').style.display='none';$('hud').classList.remove('on');$('menu').style.display='flex';A.engine(0,0);show()}
// ---------- race
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
async function start(){A.init();A.resume();mode='load';$('menu').style.display='none';$('end').style.display='none';$('ld').style.display='flex';
const picks=[sel,...sh(CARS.map((c,i)=>i).filter(i=>i!==sel)).slice(0,5)];let n=0;$('ldt').textContent='Loading cars 0/6';
const srcs=await Promise.all(picks.map(i=>loadCar(CARS[i]).then(s=>{$('ldt').textContent=`Loading cars ${++n}/6`;return s})));$('ldt').textContent='Building circuit…';await new Promise(r=>setTimeout(r,40));
const T=TRACKS[tk];scene=new THREE.Scene();track=buildTrack(T,scene);cam=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.3,2500);scene.add(cam);
const S=track.S,N=track.N,slots=sh([0,1,2,4,5]);slots.splice(3,0,3);karts=[];rockets=[];
picks.forEach((ci,i)=>{const c=CARS[ci],sl=slots[i],row=sl>>1,idx=N-6-row*4,s=S[idx],o=(sl&1?3.6:-3.6),v=makeKart(c,srcs[i]);scene.add(v.root);
karts.push({c,vis:v,stat:{...stats(c)},ai:i>0,skill:.9+Math.random()*.08,lane:(Math.random()-.5)*6,pos:new V(s.p.x+s.r.x*o,0,s.p.z+s.r.z*o),h:Math.atan2(s.t.x,s.t.z),speed:0,vy:0,y:s.p.y,s:0,drift:0,chg:0,boost:0,star:0,spin:0,item:null,idx,lap:0,prog:0,lat:0,dIdx:0,fin:0,itemT:2+Math.random()*3,hopHeld:0,roll:0,pitch:0})});
player=karts[0];karts.forEach(k=>{k.stat.top*=k.ai?1:1;locate(k);k.lap=0;k.prog=k.idx});
// minimap
const mc=document.createElement('canvas');mc.width=mc.height=110;const x=mc.getContext('2d');let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;S.forEach(s=>{x0=Math.min(x0,s.p.x);x1=Math.max(x1,s.p.x);z0=Math.min(z0,s.p.z);z1=Math.max(z1,s.p.z)});
const sc=96/Math.max(x1-x0,z1-z0);mm={x0,z0,sc,img:mc};x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();S.forEach((s,i)=>x[i?'lineTo':'moveTo'](7+(s.p.x-x0)*sc,7+(s.p.z-z0)*sc));x.closePath();x.stroke();
cd=4.5;raceT=0;over=false;endT=0;mode='race';$('ld').style.display='none';$('hud').style.display='block';$('hud').classList.add('on');$('spd').style.display='block';lastN=-1}
let mm,lastN=-1;
function locate(k){const S=track.S,N=track.N;let b=1e9,bi=k.idx;for(let d=-14;d<=14;d++){const j=(k.idx+d+N)%N,p=S[j].p,dx=k.pos.x-p.x,dz=k.pos.z-p.z,q=dx*dx+dz*dz;if(q<b){b=q;bi=j}}
let dl=bi-k.idx;if(dl<-N/2){k.lap++;dl+=N}else if(dl>N/2){k.lap--;dl-=N}k.dIdx=dl;k.idx=bi;const s=S[bi];k.lat=(k.pos.x-s.p.x)*s.r.x+(k.pos.z-s.p.z)*s.r.z;k.prog=k.lap*N+bi;k.gy=s.p.y+Math.sin(s.bank)*cl(k.lat,-10,10)}
const ap=(v,t,r)=>v<t?Math.min(t,v+r):Math.max(t,v-r);
function aiIn(k,dt){const S=track.S,N=track.N,g=S[(k.idx+9)%N];let d=Math.atan2(g.p.x+g.r.x*k.lane-k.pos.x,g.p.z+g.r.z*k.lane-k.pos.z)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));const s=cl(-d*2.2,-1,1);
k.itemT-=dt;if(k.item&&k.itemT<0){useItem(k);k.itemT=2+Math.random()*5}return{l:s<0?-s:0,r:s>0?s:0,gas:Math.abs(d)<1.3?1:0,brk:0,hop:0}}
function step(k,dt,i){
locate(k);const T=track,st=k.stat,off=Math.abs(k.lat)>T.w/2+1.4;
let top=st.top*(off&&!k.star?.45:1)*(k.ai?k.skill*(player&&k.prog<player.prog?1.07:1):1);if(k.boost>0)top*=1.45;if(k.star>0)top*=1.1;
const s=i.r-i.l;k.s+=(s-k.s)*Math.min(1,dt*9);
if(k.spin>0){k.spin-=dt;k.speed*=.96}else{
const t=i.gas?top:i.brk?-top*.3:0,rate=(i.gas?st.acc:i.brk?40:7)*(k.boost>0?3:1);k.speed=k.speed>top?ap(k.speed,top,30*dt):ap(k.speed,t,rate*dt);
const gr=k.y<=k.gy+.05;
if(i.hop&&!k.hopHeld&&gr){k.vy=5.5;k.hopHeld=1;if(Math.abs(s)>.3&&k.speed>18){k.drift=s>0?1:-1;k.chg=0}}
if(!i.hop){if(k.drift){const t=k.chg>2.4?3:k.chg>1.5?2:k.chg>.8?1:0;if(t){k.boost=[0,.8,1.3,1.9][t];if(!k.ai)A.boost()}k.drift=0}k.hopHeld=0}
if(k.drift&&k.speed<12)k.drift=0;
const fac=cl(Math.abs(k.speed)/10,0,1)*Math.sign(k.speed||1);
const turn=k.drift?(k.drift*.9+k.s*.6)*1.05:k.s;k.h+=-turn*st.turn*fac*dt;
if(k.drift){k.chg+=dt*(1+Math.abs(k.s)*.4);if(!k.ai&&Math.random()<dt*8)A.spark()}}
if(k.boost>0)k.boost-=dt;if(k.star>0)k.star-=dt;
const ma=k.h+k.drift*.3;k.pos.x+=Math.sin(ma)*k.speed*dt;k.pos.z+=Math.cos(ma)*k.speed*dt;
if(Math.abs(k.lat)>T.w/2+16){const sd=Math.sign(k.lat),r=T.S[k.idx].r,e=k.lat-sd*(T.w/2+16);k.pos.x-=r.x*e;k.pos.z-=r.z*e;k.speed*=.94}
// ground / ramps / pads
const near=(a)=>a.some(o=>Math.abs(o.idx-k.idx)<=1);
if(Math.abs(k.lat)<T.w/2){if(near(T.pads)&&k.boost<.6){k.boost=1.2;if(!k.ai)A.boost()}if(near(T.ramps)&&k.y<=k.gy+.1&&k.speed>12)k.vy=k.speed*.2}
k.vy-=26*dt;k.y+=k.vy*dt;if(k.y<=k.gy){k.y=k.gy;if(k.vy<-3)k.pitch=-.15;k.vy=0}
// item boxes
for(const it of T.items)if(it.t<=0&&!k.item&&Math.hypot(it.mesh.position.x-k.pos.x,it.mesh.position.z-k.pos.z)<2.6&&Math.abs(it.mesh.position.y-k.y)<4){it.t=5;k.item=['nitro','rocket','star','rocket','nitro'][Math.random()*5|0];if(!k.ai)A.item();k.itemT=1.5+Math.random()*3}
if(!k.fin&&k.lap>=4){k.fin=raceT||.001;k.finT=raceT}}
function useItem(k){const it=k.item;if(!it)return;k.item=null;
if(it==='nitro'){k.boost=2.2;if(!k.ai)A.boost()}else if(it==='star'){k.star=7;k.boost=1;if(!k.ai)A.item()}
else{let tg=null,bd=1e9;for(const o of karts){const d=o.prog-k.prog;if(o!==k&&d>0&&d<bd&&d<track.N*.4){bd=d;tg=o}}
const m=new THREE.Mesh(new THREE.ConeGeometry(.35,1.6,8),new THREE.MeshStandardMaterial({color:0xff5500,emissive:0xff3300,emissiveIntensity:1.5}));m.rotation.x=Math.PI/2;const g=new THREE.Group();g.add(m);scene.add(g);
rockets.push({g,pos:new V(k.pos.x+Math.sin(k.h)*2.5,k.y+.8,k.pos.z+Math.cos(k.h)*2.5),h:k.h,tg,owner:k,life:4});A.beep(500,.3,'sawtooth',.2,150)}}
function hit(k){if(k.star>0)return;k.spin=1.3;k.speed*=.2;k.drift=0;k.boost=0;if(k===player)A.hit();else A.noise(.15,.1,800)}
// particles
const PN=120,pp=new Float32Array(PN*3),pc=new Float32Array(PN*3),pl=new Float32Array(PN),pv=new Float32Array(PN*3);let pi=0;
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('color',new THREE.BufferAttribute(pc,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.45,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;
function emit(x,y,z,col,sp=3){const i=pi++%PN;pp.set([x,y,z],i*3);const c=new THREE.Color(col);pc.set([c.r,c.g,c.b],i*3);pv.set([(Math.random()-.5)*sp,Math.random()*sp,(Math.random()-.5)*sp],i*3);pl[i]=.5}
function fx(k,dt){const fw=new V(Math.sin(k.h),0,Math.cos(k.h)),rt=new V(-fw.z,0,fw.x);
if(k.drift&&k.y<=k.gy+.1){const col=k.chg>2.4?0xc33cff:k.chg>1.5?0xff9a1a:k.chg>.8?0x33aaff:0xffffff;for(const sd of[-.9,.9])emit(k.pos.x-fw.x*1.3+rt.x*sd,k.y+.15,k.pos.z-fw.z*1.3+rt.z*sd,col)}
if(k.boost>0)emit(k.pos.x-fw.x*1.7,k.y+.4,k.pos.z-fw.z*1.7,0xff7722,4)}
// ---------- loop
let last=performance.now(),tt=0;const clock=()=>{requestAnimationFrame(clock);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;tt+=dt;
if(mode==='menu'){if(gk)gk.root.rotation.y+=dt*.7;R.render(gs,gc);return}if(mode!=='race')return;
cd-=dt;const num=Math.ceil(cd-1);if(num!==lastN){lastN=num;if(num>=1){$('msg').textContent=num;A.count(0)}else if(num===0){$('msg').textContent='GO!';A.count(1)}else $('msg').textContent=''}
const go=cd<=1;if(go)raceT+=dt;
track.anim.forEach(f=>f(tt,dt));
for(const k of karts){if(!go){locate(k);continue}const i=(k.ai||k.fin)?aiIn(k,dt):inp;
if(!k.ai&&!k.fin&&inp.item){useItem(k);inp.item=0}step(k,dt,i)}
for(let j=rockets.length-1;j>=0;j--){const r=rockets[j];r.life-=dt;if(r.tg){let d=Math.atan2(r.tg.pos.x-r.pos.x,r.tg.pos.z-r.pos.z)-r.h;d=Math.atan2(Math.sin(d),Math.cos(d));r.h+=cl(d,-4*dt,4*dt)}
r.pos.x+=Math.sin(r.h)*85*dt;r.pos.z+=Math.cos(r.h)*85*dt;r.g.position.copy(r.pos);r.g.rotation.y=r.h;emit(r.pos.x,r.pos.y,r.pos.z,0xffaa33,1);
let dead=r.life<=0;for(const k of karts)if(k!==r.owner&&Math.hypot(k.pos.x-r.pos.x,k.pos.z-r.pos.z)<2.2){hit(k);dead=true}
if(dead){scene.remove(r.g);rockets.splice(j,1)}}
// visuals
for(const k of karts){const v=k.vis;v.root.position.set(k.pos.x,k.y,k.pos.z);v.root.rotation.y=k.h+(k.spin>0?k.spin*9:0);
const tr=-k.s*.1*cl(k.speed/40,0,1)-k.drift*.09;k.roll+=(tr-k.roll)*.15;k.pitch+=((k.y>k.gy+.2?-k.vy*.02:0)-k.pitch)*.15;v.tilt.rotation.z=k.roll;v.tilt.rotation.x=k.pitch;
for(const w of v.wheels)w.rotation.x+=k.speed*dt/.35;for(const w of v.front)w.rotation.y=-k.s*.4;
v.glow.visible=k.star>0;if(k.star>0)v.glow.material.color.setHSL((tt*2)%1,1,.6);fx(k,dt)}
for(let i=0;i<PN;i++)if(pl[i]>0){pl[i]-=dt;pv[i*3+1]-=9*dt;pp[i*3]+=pv[i*3]*dt;pp[i*3+1]+=pv[i*3+1]*dt;pp[i*3+2]+=pv[i*3+2]*dt;if(pl[i]<=0)pp[i*3+1]=-999}else pp[i*3+1]=-999;pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true;if(!pts.parent)scene.add(pts);
// camera
const p=player,fw=new V(Math.sin(p.h),0,Math.cos(p.h)),tp=new V(p.pos.x-fw.x*(7.5+(p.boost>0?1.5:0)),p.y+3.6,p.pos.z-fw.z*(7.5+(p.boost>0?1.5:0)));cam.position.lerp(tp,Math.min(1,dt*6));cam.lookAt(p.pos.x+fw.x*4,p.y+1.2,p.pos.z+fw.z*4);cam.fov+=((62+cl(p.speed,0,70)*.35+(p.boost>0?10:0))-cam.fov)*.1;cam.updateProjectionMatrix();
track.sun.position.set(p.pos.x+30,p.y+60,p.pos.z+20);track.sun.target.position.copy(p.pos);
A.engine(p.speed,go);
// placement + HUD
const order=[...karts].sort((a,b)=>(b.fin&&a.fin?a.fin-b.fin:b.fin?1:a.fin?-1:b.prog-a.prog));const rk=order.indexOf(p)+1;
$('rank').textContent=rk+['st','nd','rd','th','th','th'][rk-1]+' / 6';$('lap').textContent='LAP '+Math.min(3,Math.max(1,p.lap))+' / 3';
const m=Math.floor(raceT/60),sc=raceT%60;$('time').textContent=`${m}:${sc.toFixed(2).padStart(5,'0')}`;$('spd').textContent=Math.round(Math.abs(p.speed)*3.2)+' km/h';
$('item').textContent={nitro:'🍄',rocket:'🚀',star:'⭐'}[p.item]||'';
const S=track.S,fd=Math.sin(p.h)*S[p.idx].t.x+Math.cos(p.h)*S[p.idx].t.z;wrongT=fd<-.3&&Math.abs(p.speed)>4?wrongT+dt:0;$('wrong').style.display=wrongT>1?'block':'none';
const mx=$('map').getContext('2d');mx.clearRect(0,0,110,110);mx.drawImage(mm.img,0,0);karts.forEach((k,i)=>{mx.fillStyle=i?'#f55':'#3f6';mx.beginPath();mx.arc(7+(k.pos.x-mm.x0)*mm.sc,7+(k.pos.z-mm.z0)*mm.sc,i?3:5,0,6.3);mx.fill()});
if(p.fin&&!over){endT+=dt;if(endT>2.5){over=true;finish(order)}}
R.render(scene,cam)};
function finish(order){mode='end';$('hud').classList.remove('on');$('end').style.display='flex';A.engine(0,0);
$('podium').innerHTML=order.map((k,i)=>`<div style="padding:4px;${k===player?'color:#ffd23c;font-weight:800':''}">${['🥇','🥈','🥉','4th','5th','6th'][i]} ${k.c.name}${k.fin?' – '+k.fin.toFixed(2)+'s':''}</div>`).join('')}
show();clock();
