import * as THREE from 'three';
const V=THREE.Vector3;
export const TRACKS=[
{id:'london',name:'London – Westminster Thames Loop',sky:[0x6f8fb5,0xcfd8e0],ground:0x4d6b3a,night:0,bh:[10,35],bcol:'#8a6f55',lit:'#ffe9a0',tree:'tree',lm:['bigben','eye'],info:'Big Ben, Parliament & the London Eye',
pts:[[0,0,0],[80,0,10],[140,0,60],[150,0,130],[100,1,190],[20,2,200],[-50,1,160],[-60,0,100],[-130,0,70],[-150,0,0],[-100,0,-60],[-40,0,-40]]},
{id:'singapore',name:'Singapore – Marina Bay Night',sky:[0x050818,0x1a2250],ground:0x1b2a2e,night:1,bh:[20,60],bcol:'#1c2a3a',lit:'#7fe6ff',tree:'palm',lm:['mbs','eye'],info:'Marina Bay Sands, Supertrees & Flyer',
pts:[[0,0,0],[120,0,0],[170,0,40],[170,0,120],[110,0,150],[40,0,120],[-10,0,160],[-80,0,150],[-110,0,90],[-80,0,30]]},
{id:'dubai',name:'Dubai – Sheikh Zayed Road',sky:[0x4f9fe0,0xf2d9a8],ground:0xc9a76a,night:0,bh:[30,90],bcol:'#9db4c4',lit:'#ffffff',tree:'palm',lm:['burj','frame'],info:'Burj Khalifa & Dubai Frame in the desert',
pts:[[0,0,0],[200,0,0],[250,0,40],[200,0,80],[60,0,80],[20,2,130],[100,4,180],[250,0,190],[260,0,260],[0,0,260],[-60,0,180],[-60,0,60]]},
{id:'tokyo',name:'Tokyo – Neon Shibuya Rush',sky:[0x120a2a,0x5a2a6a],ground:0x24202c,night:1,bh:[15,50],bcol:'#2a2438',lit:'#ff6ad5',tree:'sakura',lm:['tokyo','torii'],info:'Tokyo Tower, torii gates & sakura',
pts:[[0,0,0],[90,0,-20],[150,2,30],[120,3,100],[160,0,160],[80,0,200],[10,0,150],[-60,0,190],[-120,0,130],[-90,0,60],[-130,0,-10],[-60,0,-50]]},
{id:'newyork',name:'New York – Manhattan Grid',sky:[0x3a6ea5,0xb9d3e6],ground:0x3b3f44,night:0,bh:[30,95],bcol:'#6b6258',lit:'#ffeeaa',tree:'tree',lm:['esb','liberty'],info:'Empire State Building & Statue of Liberty',
pts:[[0,0,0],[160,0,0],[160,0,60],[80,0,60],[80,0,140],[170,0,140],[170,0,220],[-20,0,220],[-20,0,140],[-90,0,140],[-90,0,60],[-30,0,60]]},
{id:'delhi',name:'Delhi – Rajpath & India Gate',sky:[0xc98a4a,0xf4d8a8],ground:0x9a8a5a,night:0,bh:[8,22],bcol:'#c9936a',lit:'#ffe9a0',tree:'tree',lm:['gate','fort','qutub'],info:'India Gate, Red Fort & Qutub Minar',
pts:[[0,0,0],[220,0,0],[250,0,50],[220,0,100],[130,0,100],[100,0,60],[70,0,100],[20,0,120],[-40,0,80],[-40,0,20]]},
{id:'mexico',name:'Mexico City – Reforma',sky:[0x4a8fd0,0xe8dcc0],ground:0x6a7a3a,night:0,bh:[12,45],bcol:'#c97a5a',lit:'#fff2c0',tree:'tree',lm:['angel','pyramid','torre'],info:'Angel of Independence & Aztec pyramid',
pts:[[0,0,0],[110,0,-10],[170,0,40],[160,0,110],[90,0,140],[100,0,200],[30,2,230],[-50,3,190],[-40,0,120],[-110,0,90],[-130,0,20],[-70,0,-30]]}];
const mat=(c,e=0)=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:.15,emissive:e?c:0,emissiveIntensity:e});
const B=(g,w,h,d,c,x,y,z,e)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c,e));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
const C=(g,rt,rb,h,c,x,y,z,sg=16,e)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,sg),mat(c,e));m.position.set(x,y+h/2,z);m.castShadow=true;g.add(m);return m};
const Sp=(g,r,c,x,y,z,e)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),mat(c,e));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
function eye(g,A,R=26){const w=new THREE.Group();w.position.y=R+4;g.add(w);const t=new THREE.Mesh(new THREE.TorusGeometry(R,.6,8,48),mat(0xf2f2f2,.3));w.add(t);
for(let i=0;i<12;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,R*2,4),mat(0xdddddd));s.rotation.z=i*Math.PI/12;w.add(s)}
for(let i=0;i<16;i++){const a=i/16*6.283;Sp(w,1.3,0x66ccff,Math.cos(a)*R,Math.sin(a)*R,0,.5)}
for(const x of[-4,4]){const l=C(g,.7,1.2,R+6,0xeeeeee,x,0,-2);l.rotation.z=x>0?.12:-.12}A.push((t,dt)=>w.rotation.z+=dt*.06)}
const LM={
bigben(g){B(g,8,38,8,0xc9a85c,0,0,0);const c=C(g,.1,5.8,14,0x3a4a5a,0,38,0,4);c.rotation.y=.785;for(const[x,z,r]of[[0,4.1,0],[0,-4.1,0],[4.1,0,1.57],[-4.1,0,1.57]]){const d=new THREE.Mesh(new THREE.CircleGeometry(3,24),mat(0xffffee,.8));d.position.set(x,33,z);d.rotation.y=r;g.add(d)}
B(g,50,12,12,0xbfa46a,-32,0,0);B(g,6,20,6,0xbfa46a,-60,0,0)},
eye:(g,A)=>eye(g,A),
mbs(g){for(let i=0;i<3;i++)B(g,10,52,13,0xd5dde5,-16+i*16,0,0,0);const s=B(g,58,3,12,0xeeeeee,0,52,0);B(g,56,.5,10,0x39c6ff,0,55,0,.6);
for(let i=0;i<5;i++){C(g,1,2,26,0x5a3a2a,-60+i*8,0,40);C(g,.5,9,3,0x39d98a,-60+i*8,26,40,12,.8)}Sp(g,10,0xffffff,50,0,-10,.2)},
burj(g){C(g,6,10,60,0x9fc4e0,0,0,0,6,.1);C(g,3.5,6,60,0xb5d3ea,0,60,0,6,.15);C(g,.4,3.5,50,0xdde8f2,0,120,0,6);const l=new THREE.PointLight(0xffffff,0,0);g.add(l)},
frame(g){B(g,6,48,6,0xd4af37,-20,0,0,.15);B(g,6,48,6,0xd4af37,20,0,0,.15);B(g,46,6,6,0xd4af37,0,46,0,.15)},
tokyo(g){const t=C(g,1.2,14,70,0xe8472a,0,0,0,4);t.rotation.y=.785;const b=C(g,3.2,5.5,5,0xffffff,0,30,0,4);b.rotation.y=.785;B(g,13,4,13,0xe8472a,0,38,0,.3);B(g,7,3,7,0xe8472a,0,56,0,.3);C(g,.2,1.2,26,0xffffff,0,70,0,6)},
torii(g){B(g,2,16,2,0xcc2200,-9,0,0);B(g,2,16,2,0xcc2200,9,0,0);B(g,26,2,3,0xcc2200,0,15,0);B(g,20,1.5,2,0x111111,0,12,0)},
esb(g){B(g,22,50,22,0xc9c2b0,0,0,0);B(g,16,25,16,0xc9c2b0,0,50,0);B(g,10,15,10,0xc9c2b0,0,75,0,.1);C(g,.2,1.2,22,0xdddddd,0,90,0,6)},
liberty(g){B(g,12,14,12,0xb8b0a0,0,0,0);C(g,2.5,3.6,18,0x6fbf9d,0,14,0);Sp(g,2,0x6fbf9d,0,33,0);const a=C(g,.5,.5,10,0x6fbf9d,2.5,30,0);a.rotation.z=-.2;Sp(g,1.3,0xffaa22,3.4,41,0,1)},
gate(g){B(g,8,32,14,0xd9a066,-14,0,0);B(g,8,32,14,0xd9a066,14,0,0);B(g,36,10,14,0xd9a066,0,26,0);B(g,40,3,16,0xd9a066,0,36,0)},
fort(g){B(g,80,18,8,0xa52a2a,0,0,0);for(let i=0;i<20;i++)B(g,2.4,3,3,0xa52a2a,-38+i*4,18,0);for(const x of[-20,0,20])Sp(g,4,0xffffff,x,22,0)},
qutub(g){C(g,3,6,50,0xc0562a,0,0,0,12);C(g,2.2,3,10,0xd9a066,0,50,0,12)},
angel(g){B(g,22,2,22,0xe8e0d0,0,0,0);B(g,15,2,15,0xe8e0d0,0,2,0);B(g,6,30,6,0xf2eee0,0,4,0);B(g,1,10,5,0xffd23c,-2,36,0,.5);B(g,1,10,5,0xffd23c,2,36,0,.5);Sp(g,2,0xffd23c,0,40,0,.6)},
pyramid(g){for(let i=0;i<5;i++)B(g,50-i*9,6,50-i*9,0xb9a98b,0,i*6,0);B(g,10,6,10,0xc9b99b,0,30,0)},
torre(g){B(g,12,50,12,0xaab4be,0,0,0,.05);B(g,4,18,4,0xdddddd,0,50,0)}};
function winTex(base,lit){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,64,128);for(let y=4;y<128;y+=8)for(let i=4;i<64;i+=8){x.fillStyle=Math.random()<.5?lit:'#0c1018';x.fillRect(i,y,4,5)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function strip(S,a,b,col,ya){const pos=[],cl=[],ix=[],N=S.length;for(let i=0;i<=N;i++){const s=S[i%N];for(const o of[a,b])pos.push(s.p.x+s.r.x*o,s.p.y+ya+Math.sin(s.bank)*o,s.p.z+s.r.z*o);const c=col(i);cl.push(...c,...c);if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setIndex(ix);g.computeVertexNormals();
const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.85}));m.receiveShadow=true;return m}
export function buildTrack(T,scene){
let seed=T.id.length*7919+13;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
const W=14,N=420,curve=new THREE.CatmullRomCurve3(T.pts.map(p=>new V(...p)),true,'catmullrom',.5),S=[],anim=[];
for(let i=0;i<N;i++){const p=curve.getPointAt(i/N),t=curve.getTangentAt(i/N);S.push({p,t,r:new V(-t.z,0,t.x).normalize(),bank:0})}
for(let i=0;i<N;i++){const a=S[i].t,b=S[(i+1)%N].t;S[i].c=a.z*b.x-a.x*b.z}
for(let i=0;i<N;i++){let c=0;for(let k=-6;k<=6;k++)c+=S[(i+k+N)%N].c;S[i].bank=Math.max(-.22,Math.min(.22,c/13*9))}
// sky
const cv=document.createElement('canvas');cv.width=2;cv.height=256;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#'+T.sky[0].toString(16).padStart(6,'0'));gr.addColorStop(1,'#'+T.sky[1].toString(16).padStart(6,'0'));x.fillStyle=gr;x.fillRect(0,0,2,256);
const sk=new THREE.CanvasTexture(cv);sk.colorSpace=THREE.SRGBColorSpace;scene.background=sk;scene.fog=new THREE.Fog(T.sky[1],150,900);
scene.add(new THREE.HemisphereLight(T.night?0x6670aa:0xffffff,T.ground,T.night?.7:1.1));
const sun=new THREE.DirectionalLight(T.night?0x9aa8ff:0xfff2d8,T.night?1.2:2.4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=sc.bottom=-60;sc.right=sc.top=60;sc.far=300;scene.add(sun,sun.target);
if(T.night){const p=[];for(let i=0;i<500;i++){const a=rnd()*6.283,e=rnd()*1.3+.1;p.push(Math.cos(a)*Math.cos(e)*1400,Math.sin(e)*1400,Math.sin(a)*Math.cos(e)*1400)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:3,fog:false})))}
const gnd=new THREE.Mesh(new THREE.PlaneGeometry(5000,5000),new THREE.MeshStandardMaterial({color:T.ground,roughness:1}));gnd.rotation.x=-Math.PI/2;gnd.position.y=-.25;gnd.receiveShadow=true;scene.add(gnd);
// road
const asph=i=>{const v=.2+(i%12<6?.02:0);return[v,v,v+.02]};
scene.add(strip(S,-W/2,W/2,asph,.02),strip(S,-.2,.2,i=>i%10<5?[.9,.9,.9]:asph(i),.04),strip(S,-W/2+.5,-W/2+.8,()=>[.95,.95,.95],.04),strip(S,W/2-.8,W/2-.5,()=>[.95,.95,.95],.04));
const cu=i=>i%6<3?[.9,.1,.1]:[.95,.95,.95];scene.add(strip(S,-W/2-1.3,-W/2,cu,.03),strip(S,W/2,W/2+1.3,cu,.03));
scene.add(strip(S,W/2+1.3,W/2+9,()=>{const c=new THREE.Color(T.ground).multiplyScalar(.8);return[c.r,c.g,c.b]},0));scene.add(strip(S,-W/2-9,-W/2-1.3,()=>{const c=new THREE.Color(T.ground).multiplyScalar(.8);return[c.r,c.g,c.b]},0));
const far=(px,pz,m)=>{for(let i=0;i<N;i+=2){const s=S[i].p,dx=px-s.x,dz=pz-s.z;if(dx*dx+dz*dz<m*m)return false}return true};
// start gantry
{const s=S[0],g=new THREE.Group();g.position.copy(s.p);g.rotation.y=Math.atan2(s.t.x,s.t.z);B(g,1,9,1,0x333333,-W/2-2,0,0);B(g,1,9,1,0x333333,W/2+2,0,0);
const c=document.createElement('canvas');c.width=128;c.height=16;const q=c.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<4;j++){q.fillStyle=(i+j)%2?'#fff':'#111';q.fillRect(i*4,j*4,4,4)}const tx=new THREE.CanvasTexture(c);const b=new THREE.Mesh(new THREE.BoxGeometry(W+5,2,.6),new THREE.MeshBasicMaterial({map:tx}));b.position.y=9;g.add(b);
const ln=new THREE.Mesh(new THREE.PlaneGeometry(W,1.5),new THREE.MeshBasicMaterial({map:tx}));ln.rotation.x=-Math.PI/2;ln.position.y=.08;g.add(ln);scene.add(g)}
// lamps (instanced)
{const n=Math.floor(N/10)*2,post=new THREE.InstancedMesh(new THREE.CylinderGeometry(.15,.2,7,6),mat(0x444444),n),bulb=new THREE.InstancedMesh(new THREE.SphereGeometry(.5,8,6),new THREE.MeshBasicMaterial({color:T.night?0xffcc77:0xdddddd}),n),m=new THREE.Matrix4();let k=0;
for(let i=0;i<N;i+=10)for(const sd of[-1,1]){const s=S[i],o=sd*(W/2+3.5);m.makeTranslation(s.p.x+s.r.x*o,3.5,s.p.z+s.r.z*o);post.setMatrixAt(k,m);m.makeTranslation(s.p.x+s.r.x*o,7.2,s.p.z+s.r.z*o);bulb.setMatrixAt(k++,m)}scene.add(post,bulb)}
// landmarks: best open spots
const bb=new THREE.Box3();T.pts.forEach(p=>bb.expandByPoint(new V(...p)));const used=[];
for(const k of T.lm){let best=null,bd=-1;for(let j=0;j<80;j++){const px=bb.min.x+rnd()*(bb.max.x-bb.min.x),pz=bb.min.z+rnd()*(bb.max.z-bb.min.z);let d=1e9;for(let i=0;i<N;i+=3){const s=S[i].p;d=Math.min(d,Math.hypot(px-s.x,pz-s.z))}for(const u of used)d=Math.min(d,Math.hypot(px-u.x,pz-u.z)*.8);if(d>bd){bd=d;best=[px,pz]}}
const g=new THREE.Group();g.position.set(best[0],0,best[1]);LM[k](g,anim);g.rotation.y=Math.atan2(S[0].p.x-best[0],S[0].p.z-best[1]);scene.add(g);used.push(new V(best[0],0,best[1]))}
// city
const tex=[winTex(T.bcol,T.lit),winTex('#2a2f3a',T.lit),winTex(T.bcol,'#ffffff')],bm=tex.map(t=>new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:T.night?1:.12,roughness:.7}));
for(let i=0,c=0;c<130&&i<600;i++){const s=S[(rnd()*N)|0],o=(rnd()<.5?-1:1)*(W/2+14+rnd()*70),w=7+rnd()*10,h=T.bh[0]+rnd()*(T.bh[1]-T.bh[0]),px=s.p.x+s.r.x*o,pz=s.p.z+s.r.z*o;
if(!far(px,pz,W/2+w+10))continue;let ok=true;for(const u of used)if(Math.hypot(px-u.x,pz-u.z)<35)ok=false;if(!ok)continue;c++;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),bm[c%3]);b.position.set(px,h/2,pz);b.castShadow=true;scene.add(b)}
// trees (instanced)
if(T.tree){const tn=90,tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.5,5,6),mat(0x6a4a2a),tn),cr=new THREE.InstancedMesh(T.tree==='palm'?new THREE.ConeGeometry(3.2,2.5,6):new THREE.SphereGeometry(3,8,6),mat(T.tree==='sakura'?0xffb6d9:T.tree==='palm'?0x2f9a3a:0x2f7a2f),tn),m=new THREE.Matrix4();let k=0;
for(let i=0;i<500&&k<tn;i++){const s=S[(rnd()*N)|0],o=(rnd()<.5?-1:1)*(W/2+4+rnd()*20),px=s.p.x+s.r.x*o,pz=s.p.z+s.r.z*o;if(!far(px,pz,W/2+4))continue;m.makeTranslation(px,2.5,pz);tr.setMatrixAt(k,m);m.makeTranslation(px,T.tree==='palm'?6:6.5,pz);cr.setMatrixAt(k++,m)}tr.count=cr.count=k;tr.castShadow=cr.castShadow=true;scene.add(tr,cr)}
// pads, ramps, item boxes
const pads=[],ramps=[],items=[];
for(const i of[40,150,290]){const s=S[i],m=new THREE.Mesh(new THREE.PlaneGeometry(6,9),new THREE.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.85}));m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(s.t.x,s.t.z);m.position.set(s.p.x,s.p.y+.1+Math.sin(s.bank)*0,s.p.z);m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,Math.atan2(s.t.x,s.t.z),0);scene.add(m);pads.push({idx:i});anim.push(t=>m.material.opacity=.55+.4*Math.sin(t*8))}
for(const i of[95,230]){const s=S[i],g=new THREE.Group();g.position.copy(s.p);g.rotation.y=Math.atan2(s.t.x,s.t.z);const r=new THREE.Mesh(new THREE.BoxGeometry(8,.5,9),mat(0xffaa00,.3));r.position.y=.6;r.rotation.x=-.22;r.castShadow=true;g.add(r);scene.add(g);ramps.push({idx:i})}
const qc=document.createElement('canvas');qc.width=qc.height=64;const qx=qc.getContext('2d');qx.fillStyle='#ffc933';qx.fillRect(0,0,64,64);qx.fillStyle='#fff';qx.font='bold 50px sans-serif';qx.textAlign='center';qx.fillText('?',32,50);const qt=new THREE.CanvasTexture(qc);
for(const i of[20,120,200,320,380])for(const o of[-4,0,4]){const s=S[i],m=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.6,1.6),new THREE.MeshBasicMaterial({map:qt}));m.position.set(s.p.x+s.r.x*o,s.p.y+1.4,s.p.z+s.r.z*o);scene.add(m);const it={mesh:m,t:0};items.push(it);anim.push((t,dt)=>{m.rotation.y+=dt*2.5;m.position.y=s.p.y+1.4+Math.sin(t*3+i)*.25;if(it.t>0){it.t-=dt;m.visible=false}else m.visible=true})}
return{S,w:W,N,pads,ramps,items,anim,sun}}
