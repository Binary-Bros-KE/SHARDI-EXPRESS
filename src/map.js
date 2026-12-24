// Hero: destination picker, flat fallback map and the 3D scene
import {$, $$, C, still} from './lib.js';
import {GEO} from './data/geo.js';

const LON=37,CT={Nairobi:[36.82,-1.29],Mombasa:[39.67,-4.05],Kampala:[32.58,.32],Kigali:[30.06,-1.95],Bujumbura:[29.36,-3.38],Juba:[31.58,4.85],'Addis Ababa':[38.75,9.02],Mogadishu:[45.33,2.04],'Dar es Salaam':[39.28,-6.8]};
const INFO={Kampala:'By road from Mombasa through Nairobi and Malaba, or by air through Nairobi.',Kigali:'By road from Mombasa through Kampala, or by the shorter route through Tanzania.',Bujumbura:'By road along the Northern Corridor, continuing south from Kigali.',Juba:'By road through Uganda, or by air from Nairobi for urgent cargo.','Addis Ababa':'By air from Nairobi, or by road north through Moyale.',Mogadishu:'By sea up the coast from Mombasa, or by air from Nairobi.','Dar es Salaam':'By road through Tanzania, or by sea down the coast.'};
const tint={ke:C.sun,ug:'#8FD3EF',tz:'#B8E3F4',rw:'#5FC0E8',bi:'#8FD3EF',ss:'#B8E3F4',et:'#8FD3EF',so:'#CDEBF7',cd:'#DDF1FA',dj:'#B8E3F4',lake:'#FFFFFF'};
let pick='Kampala',onPick=()=>{};

export function startPicker(){
$('#flat').innerHTML=GEO.map(([id,p])=>{let d='';for(let i=0;i<p.length;i+=2)d+=(i?'L':'M')+(p[i]-LON).toFixed(2)+' '+(-p[i+1]).toFixed(2);return `<path d="${d}Z" fill="${tint[id]}" stroke="#fff" stroke-width=".08"/>`}).join('');
$('#chips').innerHTML=Object.keys(INFO).map(c=>`<button aria-pressed="${c==pick}">${c}</button>`).join('');
const say=()=>$('#legs').textContent=INFO[pick];say();
$$('#chips button').forEach(b=>b.onclick=()=>{pick=b.textContent;$$('#chips button').forEach(o=>o.setAttribute('aria-pressed',o==b));say();onPick()});
}

export function startMap(T){

 const cv=$('#map3d');let rd;try{rd=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{return}
 T.ColorManagement.legacyMode=false;rd.outputEncoding=T.sRGBEncoding;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene,cam=new T.PerspectiveCamera(27,1,1,200),world=new T.Group;sc.add(world);
 sc.add(new T.AmbientLight(0xffffff,.74));const sun=new T.DirectionalLight(0xffffff,.42);sun.position.set(-12,24,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:60});sun.shadow.radius=3;sc.add(sun);
 const mat=c=>new T.MeshLambertMaterial({color:c}),box=(w,h,d,c,x=0,y=0,z=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;return m};
 const KE=.62,EL=.26;
 for(const[id,p]of GEO){const s=new T.Shape;for(let i=0;i<p.length;i+=2)i?s.lineTo(p[i]-LON,p[i+1]):s.moveTo(p[i]-LON,p[i+1]);
  const lk=id=='lake',tur=lk&&p[0]>35.3,h=id=='ke'?KE:lk?.02:EL,g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);
  const side=new T.Color(tint[id]).multiplyScalar(.8);const m=new T.Mesh(g,[mat(tint[id]),new T.MeshLambertMaterial({color:side})]);if(lk)m.position.y=tur?KE:EL;m.receiveShadow=true;m.castShadow=!lk;world.add(m);
  if(!lk){const pts=[];for(let i=0;i<p.length;i+=2)pts.push(new T.Vector3(p[i]-LON,h+.012,-p[i+1]));world.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffffff})))}}
 const sea=new T.Mesh(new T.PlaneGeometry(90,70),new T.ShadowMaterial({color:0x1b1e52,opacity:.13,depthWrite:false}));sea.rotation.x=-Math.PI/2;sea.receiveShadow=true;world.add(sea);
 const at=(n,e=0)=>{const[a,b]=CT[n]||n,k=n=='Nairobi'||n=='Mombasa'||n[2];return new T.Vector3(a-LON,(k?KE:EL)+e,-b)};
 /* web of nodes behind and around the map */
 const N=innerWidth<700?90:190,nodes=[],hubs=Object.keys(CT).map(n=>at(n,1.1));let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const spot=()=>{for(let n=0;;n++){const x=-27+rn()*48,z=-20+rn()*31;if(x>-9||n>3&&rn()<.1)return new T.Vector3(x,-2.5+rn()*2.3,z)}};for(let i=0;i<N;i++)nodes.push({b:spot(),p:new T.Vector3,f:rn()*6.28,s:.25+rn()*.4});
 const seg=new Float32Array(N*24),sg=new T.BufferGeometry;sg.setAttribute('position',new T.BufferAttribute(seg,3));sc.add(Object.assign(new T.LineSegments(sg,new T.LineBasicMaterial({color:0x1fabe0,transparent:true,opacity:.36})),{frustumCulled:false}));
 const dg=new T.InstancedMesh(new T.OctahedronGeometry(.085),new T.MeshBasicMaterial({color:0x1fabe0}),N),M=new T.Matrix4;dg.frustumCulled=false;sc.add(dg);
 function web(t){let k=0;for(let i=0;i<N;i++){const n=nodes[i];n.p.set(n.b.x+Math.sin(t*n.s+n.f)*.9,n.b.y+Math.cos(t*n.s*.8+n.f)*.35,n.b.z+Math.cos(t*n.s+n.f*2)*.9);M.makeTranslation(n.p.x,n.p.y,n.p.z);dg.setMatrixAt(i,M)}
  for(let i=0;i<N;i++)for(let j=i+1,c=0;j<N&&c<4;j++){const a=nodes[i].p,b=nodes[j].p;if(a.distanceToSquared(b)<13&&k+6<=seg.length){seg[k++]=a.x;seg[k++]=a.y;seg[k++]=a.z;seg[k++]=b.x;seg[k++]=b.y;seg[k++]=b.z;c++}}
  sg.setDrawRange(0,k/3);sg.attributes.position.needsUpdate=true;dg.instanceMatrix.needsUpdate=true}
 /* routes */
 const tube=(c,r,col)=>{const m=new T.Mesh(new T.TubeGeometry(c,80,r,6),new T.MeshBasicMaterial({color:col}));world.add(m);return m};
 const arcs={};for(const n in INFO){const a=at(n=='Dar es Salaam'?'Mombasa':'Nairobi',.05),b=at(n,.05),m=a.clone().lerp(b,.5);m.y+=a.distanceTo(b)*.42+.4;const c=new T.QuadraticBezierCurve3(a,m,b);arcs[n]={c,thin:tube(c,.028,C.indigo),fat:tube(c,.075,C.red),bx:[0,.5].map(o=>{const q=box(.42,.2,.2,o?C.sky:C.red);world.add(q);q.o=o;return q})}}
 const road=new T.CatmullRomCurve3([at('Mombasa',.03),at([38.55,-3.4,1],.03),at([37.6,-2.35,1],.03),at('Nairobi',.03),at([36.07,-.3,1],.03),at([35.27,.52,1],.03),at([34.35,.62,1],.03),at([34.0,.6],.03),at([33.2,.45],.03),at('Kampala',.03),at([31.74,-.34],.03),at([30.65,-.6],.03),at([30.0,-1.25],.03),at('Kigali',.03)],false,'catmullrom',.3);
 {const g=new T.TubeGeometry(road,200,.085,6);g.scale(1,1,1);world.add(new T.Mesh(g,new T.MeshBasicMaterial({color:C.ink})))}
 for(const n in CT){const h=n=='Nairobi'||n=='Mombasa',m=new T.Mesh(new T.CylinderGeometry(h?.22:.15,h?.22:.15,.12,24),mat(h?C.indigo:C.ink));m.position.copy(at(n,.06));world.add(m)}
 /* vehicles, all built facing +x */
 const lorry3=c=>{const g=new T.Group;g.add(box(.62,.27,.26,c,-.08,.28),box(.9,.05,.24,C.ink,.05,.11),box(.2,.26,.25,'#ffffff',.38,.25),box(.06,.1,.2,C.sky,.47,.3));for(const x of[-.3,-.14,.36])g.add(box(.11,.11,.28,'#20233F',x,.06));g.scale.setScalar(1.15);world.add(g);return g};
 const lorries=[C.red,C.sky,C.indigo].map(lorry3);
 const ship=new T.Group;{const s=new T.Shape;s.moveTo(-1.5,-.34);s.lineTo(1.05,-.34);s.quadraticCurveTo(1.5,-.2,1.8,0);s.quadraticCurveTo(1.5,.2,1.05,.34);s.lineTo(-1.5,.34);const g=new T.ExtrudeGeometry(s,{depth:.36,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new T.Mesh(g,mat(C.indigo));m.castShadow=true;ship.add(m);const g2=g.clone();g2.scale(1.002,.28,1.004);ship.add(new T.Mesh(g2,mat(C.red)));const cc=[C.sun,C.red,C.sky,'#ffffff','#2E8B7A'];for(let x=0;x<5;x++)for(let z=0;z<3;z++)for(let y=0;y<2+(x*z)%2;y++)ship.add(box(.4,.18,.19,cc[(x*3+z*2+y)%5],-.72+x*.42,.46+y*.185,-.2+z*.2));ship.add(box(.3,.72,.56,'#ffffff',-1.26,.7),box(.32,.1,.58,C.ink,-1.26,.92),box(.12,.24,.14,C.sun,-1.36,1.15))}ship.scale.setScalar(1.05);world.add(ship);
 const plane=new T.Group;{const f=new T.Mesh(new T.CapsuleGeometry(.17,1.5,6,16),mat('#ffffff'));f.rotation.z=Math.PI/2;f.castShadow=true;const w=(pts,h,c)=>{const s=new T.Shape;pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new T.Mesh(g,mat(c));m.castShadow=true;return m};const wing=w([[.32,0],[-.3,1.25],[-.5,1.25],[-.22,0],[-.5,-1.25],[-.3,-1.25]],.045,C.sky);wing.position.y=-.06;const tail=w([[-.62,0],[-.9,.44],[-1.03,.44],[-.92,0],[-1.03,-.44],[-.9,-.44]],.035,C.sky);const fin=w([[-.55,0],[-.86,.5],[-1.05,.5],[-.95,0]],.04,C.indigo);fin.rotation.x=Math.PI/2;fin.position.set(0,.1,-.02);plane.add(f,wing,tail,fin,box(.1,.07,.2,C.ink,.86,.08));for(const z of[-.5,.5])plane.add(box(.3,.13,.13,C.indigo,.02,-.13,z))}plane.scale.setScalar(1.15);world.add(plane);
 const V=(x,y,z)=>new T.Vector3(x,y,z),sea1=new T.CatmullRomCurve3([V(24,0,-3),V(15,0,1),V(8,0,3.600),V(4.700,0,5.100),V(5,0,8),V(9,0,14)]),sky1=new T.CatmullRomCurve3([V(22,5.500,-9),V(11,4.400,-5.500),V(4,2.900,-1.600),V(0,2.500,1.800),V(-5,3.800,6),V(-14,6,14)]);
 const X=V(1,0,0),q=new T.Quaternion,ride=(o,c,u,back)=>{c.getPointAt(u,o.position);const t=c.getTangentAt(u);if(back)t.negate();o.rotation.set(0,Math.atan2(-t.z,t.x),Math.atan2(t.y,Math.hypot(t.x,t.z)),'YXZ')};
 /* labels */
 const LB=Object.keys(CT).map(n=>{const e=document.createElement('span');e.className='city'+(n=='Nairobi'||n=='Mombasa'?' hub':'');e.textContent=n;$('#cities').append(e);return{n,e,v:at(n,.1)}});
 const off={Nairobi:[-50,-122],Mombasa:[10,-110],Kampala:[-108,-120],Kigali:[-112,-60],Bujumbura:[-112,10],Juba:[-50,-150],'Addis Ababa':[-50,-150],Mogadishu:[-20,-150],'Dar es Salaam':[14,-30]};
 let W,H,wide,tx=0,ty=0,rx=0,ry=0,zoom=0,fx=0,fz=0;const p=new T.Vector3;
 function size(){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;wide=W>960;rd.setPixelRatio(Math.min(devicePixelRatio,wide?1.75:2));rd.setSize(W,H,false);cam.aspect=W/H;if(wide)cam.setViewOffset(W,H,-W*.21,-H*.01,W,H);else cam.clearViewOffset();cam.updateProjectionMatrix();if(!run)draw(last)}
 function draw(t){last=t;if(!W)return;rx+=(tx-rx)*.05;ry+=(ty-ry)*.05;const g=at(pick);const k=still?1:.03;fx+=(g.x*.12-fx)*k;fz+=(g.z*.12-fz)*k;
  world.rotation.y=-.1+rx*.1;const D=wide?Math.max(47,47*(1.62/(W/H))**.6):Math.max(50,50*(1/(W/H)));cam.position.set(fx*.6,D*.74+ry*1.5,D*.68+1);cam.lookAt(fx+(wide?.4:.2),0,fz+(wide?.1:.6));
  web(t);
  for(const n in arcs){const a=arcs[n],on=n==pick;a.fat.visible=on;a.thin.visible=!on;a.bx.forEach(b=>{b.visible=on;if(on)ride(b,a.c,(t*.13+b.o)%1)})}
  lorries.forEach((l,i)=>{const u=(t*.017+i*.37)%1,s=u<.5?u*2:2-u*2,e=Math.min(.997,Math.max(.003,s));ride(l,road,e,u>=.5);l.position.y+=.05;const side=u>=.5?-.14:.14,t2=road.getTangentAt(e);l.position.x-=t2.z*side;l.position.z+=t2.x*side});
  ride(ship,sea1,(t*.016+.42)%1);ride(plane,sky1,(t*.05+.36)%1);
  rd.render(sc,cam);
  for(const l of LB){p.copy(l.v);world.localToWorld(p);p.project(cam);const o=off[l.n],lw=l.e.offsetWidth,x=Math.min(W-lw-4,Math.max(4,(p.x*.5+.5)*W+o[0]/100*lw));l.e.style.transform=`translate(${x}px,${(.5-p.y*.5)*H}px) translateY(${o[1]}%)`;l.e.classList.toggle('on',l.n==pick)}}
 let run=false,last=9,t0=0,seen=true;function loop(n){if(!run)return;if(!t0)t0=n;const t=9+acc+(n-t0)/1000;draw(t);requestAnimationFrame(loop)}let acc=0;
 function gate(){const go=!still&&seen&&!document.hidden;if(go==run)return;run=go;if(go){acc=last-9;t0=0;requestAnimationFrame(loop)}}
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;gate()}).observe(cv);document.addEventListener('visibilitychange',gate);
 const szo=new ResizeObserver(size);szo.observe(cv);size();$('#flat').remove();onPick=()=>{if(!run)draw(last)};draw(9);gate();
 $('.hero').addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}});
}
