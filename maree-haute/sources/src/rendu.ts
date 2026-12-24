// Affichage : la maquette, les figurines en séries, l'eau, les effets et la profondeur de champ.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {MODELES_ENNEMIS,MODELES_DEFENSES,chateau,Piece,P,F,sph,cyl,ico,box,cone} from './modeles';
import {decor,atelier,herbe} from './decors';
import {cle,DT,Jeu} from './simulation';
import {E,D} from './donnees';
const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(x:number,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a:number,b:number,x:number)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const X=(c:number)=>c-9.5,Z=(r:number)=>r-5.5;
export const options={flou:true,reduits:false,contraste:false,symboles:false};

export let renderer:T.WebGLRenderer;const scene=new T.Scene();export const cam=new T.PerspectiveCamera(20,2,1,200);
const soleil=new T.DirectionalLight('#fff',3.3),ciel=new T.HemisphereLight('#cfe4ff','#e0b98a',1.2),contre=new T.DirectionalLight('#bfe0ff',.5);
let M:Record<string,T.Material>;let rt:T.WebGLRenderTarget,post:T.Mesh,postCam=new T.OrthographicCamera(-1,1,1,-1,0,1),postScene=new T.Scene();
const O=new T.Object3D(),B=new T.Matrix4(),G=new T.Object3D(),C1=new T.Color(),v1=new T.Vector3(),v2=new T.Vector3();

// ---------- séries d'objets identiques
class Lot{mesh:T.InstancedMesh;n=0;constructor(g:T.BufferGeometry,m:T.Material,public max:number,ombre=true,parent:T.Object3D=scene){this.mesh=new T.InstancedMesh(g,m,max);this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);this.mesh.setColorAt(0,C1.set('#fff'));this.mesh.castShadow=ombre;this.mesh.receiveShadow=ombre;this.mesh.frustumCulled=false;parent.add(this.mesh)}
  add(m:T.Matrix4,c?:T.Color){if(this.n>=this.max)return;this.mesh.setMatrixAt(this.n,m);this.mesh.setColorAt(this.n,c||BLANC);this.n++}
  fin(){this.mesh.count=this.n;this.mesh.visible=this.n>0;this.mesh.instanceMatrix.needsUpdate=true;if(this.mesh.instanceColor)this.mesh.instanceColor.needsUpdate=true;this.n=0}}
const BLANC=new T.Color(1,1,1);
class Modele{lots:Lot[];constructor(public p:Piece[],max:number){this.lots=p.map(q=>new Lot(q.g,M[q.m||'o'],max,q.m!=='v'))}
  add(base:T.Matrix4,c:any,col?:T.Color){this.p.forEach((q,i)=>{O.position.set(0,0,0);O.rotation.set(0,0,0,'XYZ');O.scale.set(1,1,1);if(q.a&&q.a(O,c)===false)return;O.updateMatrix();B.multiplyMatrices(base,O.matrix);this.lots[i].add(B,col)})}
  fin(){this.lots.forEach(l=>l.fin())}}
let mE:Record<string,Modele>={},mD:Record<string,Modele>={},mC:Modele;
let grains:Lot,barreF:Lot,barreP:Lot,rayons:Lot,anneaux:Lot,cases:Lot,ombres:Lot,symA:Lot,symE:Lot,symB:Lot,contours:Lot,caseSel:T.Mesh,disque:T.Mesh,brins:Lot|null=null;

// ---------- initialisation
export function init(canvas:HTMLCanvasElement){
  renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.LinearSRGBColorSpace;renderer.setPixelRatio(1);
  const st=(o:any)=>new T.MeshStandardMaterial({vertexColors:true,...o});
  M={o:st({roughness:.92}),p:st({roughness:.36}),d:st({roughness:.6,side:T.DoubleSide}),v:st({roughness:.05,transparent:true,opacity:.45,depthWrite:false})};
  soleil.position.set(-9,17,7);soleil.castShadow=true;soleil.shadow.mapSize.set(2048,2048);Object.assign(soleil.shadow.camera,{left:-15,right:15,top:11,bottom:-11,near:1,far:45});soleil.shadow.bias=-.0006;soleil.shadow.normalBias=.025;soleil.shadow.radius=3;contre.position.set(8,6,-10);
  scene.add(soleil,soleil.target,ciel,contre);
  for(const k in MODELES_ENNEMIS)mE[k]=new Modele(MODELES_ENNEMIS[k],E[k]?.boss?6:170);for(const k in MODELES_DEFENSES)mD[k]=new Modele(MODELES_DEFENSES[k],64);mC=new Modele(chateau,1);
  const bas=(o:any)=>new T.MeshBasicMaterial(o);
  grains=new Lot(P(ico(1),'#fff'),M.o,700);
  barreF=new Lot(new T.PlaneGeometry(1,1),bas({color:'#24424F',depthTest:false,transparent:true}),200,false);barreP=new Lot(new T.PlaneGeometry(1,1),bas({depthTest:false,transparent:true}),200,false);barreF.mesh.renderOrder=8;barreP.mesh.renderOrder=9;
  rayons=new Lot(new T.CylinderGeometry(.045,.02,1,8,1,true),bas({color:'#FFE07A',transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false}),150,false);
  anneaux=new Lot(new T.RingGeometry(.86,1,40).rotateX(-PI/2),bas({transparent:true,opacity:.7,depthWrite:false}),60,false);
  cases=new Lot(new T.PlaneGeometry(.86,.86).rotateX(-PI/2),bas({color:'#fff',transparent:true,opacity:.17,depthWrite:false}),240,false);
  ombres=new Lot(new T.CircleGeometry(.4,20).rotateX(-PI/2),bas({color:'#241038',transparent:true,opacity:.55,depthWrite:false}),64,false);
  const sy=(g:T.BufferGeometry)=>new Lot(g,bas({vertexColors:true,depthTest:false,transparent:true}),170,false);
  symA=sy(F(P(new T.CircleGeometry(.13,16),'#fff'),P(new T.CircleGeometry(.09,3),'#2d6fb0',0,-.01,.01,[0,0,PI/2])));symE=sy(F(P(new T.CircleGeometry(.13,16),'#fff'),P(new T.CircleGeometry(.09,3),'#8a5a2a',0,.01,.01,[0,0,-PI/2])));symB=sy(F(P(new T.CircleGeometry(.13,16),'#fff'),P(new T.CircleGeometry(.09,6),'#54626b',0,0,.01)));for(const s of [symA,symE,symB])s.mesh.renderOrder=10;
  contours=new Lot(new T.RingGeometry(.3,.38,24).rotateX(-PI/2),bas({color:'#000',transparent:true,depthWrite:false}),170,false);
  disque=new T.Mesh(new T.CircleGeometry(1,72).rotateX(-PI/2),bas({color:'#fff',transparent:true,opacity:.28,depthWrite:false}));disque.visible=false;disque.renderOrder=3;scene.add(disque);
  caseSel=new T.Mesh(new T.PlaneGeometry(.96,.96).rotateX(-PI/2),bas({color:'#2E9C93',transparent:true,opacity:.6,depthWrite:false}));caseSel.visible=false;scene.add(caseSel);
  rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});
  post=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:rt.texture},px:{value:new T.Vector2()},foyer:{value:.52},net:{value:.2},force:{value:1},encre:{value:0},gris:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float foyer,net,force,encre,gris;
   vec3 s(vec2 p){return min(texture2D(t,p).rgb,vec3(3.));}
   vec3 neutre(vec3 c){float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24;float n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}
   void main(){float f=smoothstep(net,.62,abs(u.y-foyer))*force;vec3 c=s(u);if(f>.02){float r=f*px.y*.016,a=0.;vec3 q=c;float w=1.;for(int i=1;i<15;i++){a+=2.399963;float k=sqrt(float(i)/14.)*r;q+=s(u+vec2(cos(a),sin(a))*k/px);w+=1.;}c=q/w;}
   c=neutre(c*1.0);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,mix(1.12,.25,gris));vec2 v=u-.5;c*=1.-dot(v,v)*.42;c=mix(c,c*vec3(.55,.4,.75),encre*smoothstep(.1,.7,length(v)));
   gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)),1.);}`}));postScene.add(post);
}

// ---------- la plage
let monde=new T.Group();scene.add(monde);let carte:any,jeu:Jeu|null=null,sol:T.Mesh,eau:T.Mesh,cote:T.Mesh,mobiles:any[]=[],niveau=-.25,niveauV=-.25,herbes:number[][]=[],grille={nx:176,nz:112,x0:-10.7,x1:10.7,z0:-6.95,z1:6.55};
const bruit=(x:number,y:number)=>{const h=(a:number,b:number)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(y),u=ss(0,1,x-i),v=ss(0,1,y-j);return h(i,j)*(1-u)*(1-v)+h(i+1,j)*u*(1-v)+h(i,j+1)*(1-u)*v+h(i+1,j+1)*u*v};
let ptsSol:number[][]=[];
function distRoute(c:number,r:number){let m=9;for(let i=1;i<ptsSol.length;i++){const [a,b]=ptsSol[i-1],[x,y]=ptsSol[i],dx=x-a,dy=y-b,t=cl(((c-a)*dx+(r-b)*dy)/(dx*dx+dy*dy));m=Math.min(m,Math.hypot(c-a-dx*t,r-b-dy*t))}return m}
const dansCase=(c:number,r:number,i:number,j:number,m=.16)=>(1-ss(.5-m,.5+m*.6,Math.abs(c-i)))*(1-ss(.5-m,.5+m*.6,Math.abs(r-j)));
const masqueBas=(c:number,r:number)=>{const i=Math.round(c),j=Math.round(r);let bas=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=cle(i+a,j+b);if(carte.basses.has(k)&&!(jeu&&jeu.secs.has(k)))bas=Math.max(bas,(1-ss(.46,.62,Math.abs(c-i-a)))*(1-ss(.46,.62,Math.abs(r-j-b))))}return bas};
export function hauteur(c:number,r:number){
  const d=distRoute(c,r);let h=(bruit(c*1.3,r*1.3)-.5)*.05*ss(.45,.8,d)+(bruit(c*4,r*4)-.5)*.018;
  h-=.07*(1-ss(.4,.5,d));h+=.075*Math.exp(-(((d-.57)/.07)**2));
  const i=Math.round(c),j=Math.round(r);h-=masqueBas(c,r)*.19*ss(.5,.7,d);
  if(jeu){if(jeu.douves.size)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(jeu.douves.has(cle(i+a,j+b)))h-=.13*dansCase(c,r,i+a,j+b);
    if(jeu.buttes.size)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(jeu.buttes.has(cle(i+a,j+b)))h+=.3*(1-ss(.32,.66,Math.hypot(c-i-a,r-j-b)))}
  const bord=10.45+.14*sin(c*1.15)+.07*sin(c*2.7+1);h-=ss(bord,12.1,r)*.8;h+=ss(-.6,-1.4,r)*.14+ss(19.2,20.1,c)*.06*ss(9,7,r)+ss(-.4,-1.1,c)*.06*ss(9,7,r);return h}
function dessinerSol(){
  const {nx,nz,x0,x1,z0,z1}=grille,p=sol.geometry.attributes.position as any,co=sol.geometry.attributes.color as any,he=eau.geometry.attributes.h as any,s=new T.Color(carte.data.sable),ch=new T.Color(carte.data.sentier),clair=s.clone().lerp(new T.Color('#fff'),.25),mouille=s.clone().multiplyScalar(.62).lerp(ch,.25),c=new T.Color(),bord=ch.clone().multiplyScalar(.6),douve=ch.clone().multiplyScalar(.5),noir=new T.Color('#1d1a18'),cc=new T.Color(carte.data.sentier).lerp(s,.22);
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const n=j*(nx+1)+i,x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz,a=x+9.5,b=z+5.5,h=hauteur(a,b),d=distRoute(a,b),k=cle(Math.round(a),Math.round(b)),g=bruit(a*14,b*14);
    p.setY(n,h);he.setX(n,h);c.copy(s).lerp(clair,bruit(a*.8+9,b*.8)*.6);
    c.lerp(mouille,.8*masqueBas(a,b)*ss(.5,.62,d));
    c.lerp(mouille,ss(10.1,10.8,b)*.85);c.lerp(cc,1-ss(.4,.47,d));c.lerp(options.contraste?noir:bord,(options.contraste?1:.85)*Math.exp(-(((d-.475)/.05)**2)));
    if(jeu&&jeu.douves.has(k))c.lerp(douve,.8*dansCase(a,b,Math.round(a),Math.round(b)));
    if(jeu&&jeu.buttes.has(k))c.lerp(clair,.5*dansCase(a,b,Math.round(a),Math.round(b)));
    c.multiplyScalar(.93+g*.12+(bruit(a*31,b*31)>.84?-.17:0));co.setXYZ(n,c.r,c.g,c.b)}
  p.needsUpdate=co.needsUpdate=he.needsUpdate=true;sol.geometry.computeVertexNormals();dessinerCote()}
function dessinerCote(){ // tranche de sable visible sur les bords, comme un gâteau
  const {nx,nz,x0,x1,z0,z1}=grille,p=sol.geometry.attributes.position as any,pos:number[]=[],col:number[]=[],idx:number[]=[],s=new T.Color(carte.data.sable),c2=new T.Color(carte.data.sentier),bande=[s.clone().multiplyScalar(.92),c2.clone().lerp(s,.3),s.clone().multiplyScalar(.8),c2.clone().multiplyScalar(.75)];
  const ligne=(l:number[])=>{for(let q=0;q<l.length;q++){const x=p.getX(l[q]),y=p.getY(l[q]),z=p.getZ(l[q]);[0,.22,.24,.5,.52,.8,.82,1].forEach((f,k)=>{const o=sin(x*1.4+z*1.7+k)*.03;pos.push(x,y+(-1.15-y)*cl(f+(k>0&&k<7?o:0)),z);const b=bande[k>>1];col.push(b.r,b.g,b.b)});if(q){const a=pos.length/3-16;for(let k=0;k<7;k++)idx.push(a+k,a+k+1,a+k+8,a+k+8,a+k+1,a+k+9)}}};
  const w=nx+1;ligne(Array.from({length:nx+1},(_,i)=>nz*w+i));ligne(Array.from({length:nz+1},(_,j)=>(nz-j)*w+nx));ligne(Array.from({length:nz+1},(_,j)=>j*w));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();cote.geometry.dispose();cote.geometry=g}
const eauMat=(face:boolean)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{temps:{value:0},niv:{value:-.15},mer:{value:new T.Color()},sol:{value:new T.Vector3(-.45,.8,.35).normalize()},lum:{value:new T.Color()}},
  vertexShader:`attribute float h;varying float vh;varying vec3 w;uniform float temps,niv;void main(){vh=h;vec3 p=position;${face?'p.y=mix(h,niv+sin(p.x*1.7+temps*1.3)*.012+sin(p.x*3.1-temps)*.008,p.y);if(p.y<h)p.y=h;':'p.y=niv+sin(p.x*1.7+temps*1.3+p.z)*.012+sin(p.x*3.1-temps+p.z*2.)*.008;'}w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:face?`varying vec3 w;varying float vh;uniform vec3 mer,lum;uniform float niv;void main(){if(niv<vh+.004)discard;float k=clamp((niv-w.y)/.75,0.,1.);gl_FragColor=vec4(mix(mix(mer,vec3(1.),.35),mer*.55,k)*lum*1.05,.86);}`
  :`varying float vh;varying vec3 w;uniform float temps,niv;uniform vec3 mer,sol,lum;
  void main(){float d=w.y-vh;if(d<.0)discard;vec2 p=w.xz;float a=sin(p.x*2.6+temps*1.1+sin(p.y*3.+temps)),b=sin(p.y*4.3-temps*1.4+sin(p.x*2.2-temps*.7)),e=sin((p.x+p.y)*6.+temps*2.);
  vec3 n=normalize(vec3(a*.07+e*.04,1.,b*.08+e*.03));float dif=.75+.35*max(dot(n,sol),0.);vec3 v=normalize(cameraPosition-w);float sp=pow(max(dot(reflect(-sol,n),v),0.),70.);float fr=pow(1.-max(dot(n,v),0.),3.);
  float pr=smoothstep(0.,.5,d);vec3 c=mix(mix(mer,vec3(.85,1.,.95),.38),mer*.72,pr)*dif;c+=vec3(1.)*(sp*.9+fr*.25);
  float bord=.028+.016*sin(p.x*5.+temps*1.6)+.012*sin(p.x*13.-temps*2.2+p.y*9.);float ec=1.-smoothstep(bord*.5,bord,d);float li=smoothstep(.93,1.,sin(d*46.-temps*1.5+a*.9))*(1.-smoothstep(.05,.34,d))*.55;
  float cr=smoothstep(.72,1.,a*b)*.16*pr;c=mix(c,vec3(1.),clamp(ec+li+cr,0.,1.));gl_FragColor=vec4(c*lum,clamp(mix(.62,.93,pr)+ec*.4+li,0.,1.));}`});
export function chargerCarte(c:any,j:Jeu|null){
  carte=c;jeu=j;monde.traverse((o:any)=>{if(o.geometry)o.geometry.dispose()});monde.clear();const {nx,nz,x0,x1,z0,z1}=grille;
  const p=c.pts,a=p[0],b=p[1],dx=Math.sign(b[0]-a[0]),dy=Math.sign(b[1]-a[1]);ptsSol=[[a[0]-dx*2,a[1]-dy*2],...p];
  const g=new T.PlaneGeometry(x1-x0,z1-z0,nx,nz).rotateX(-PI/2).translate((x0+x1)/2,0,(z0+z1)/2);g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3));
  sol=new T.Mesh(g,M.o);sol.receiveShadow=true;const ge=g.clone();ge.setAttribute('h',new T.BufferAttribute(new Float32Array(g.attributes.position.count),1));eau=new T.Mesh(ge,eauMat(false));eau.renderOrder=2;cote=new T.Mesh(new T.BufferGeometry(),M.d);
  const lum=new T.Color(c.data.soleil);soleil.color.copy(lum);ciel.color.set(c.data.id==='recif'?'#ffd3c4':'#e2f0ff');ciel.groundColor.set(c.data.sable).multiplyScalar(.8);soleil.position.set(c.data.id==='recif'?-15:-9,c.data.id==='recif'?11:17,7);
  dessinerSol();
  // face avant de l'eau, comme de la résine coupée
  const fg=new T.PlaneGeometry(x1-x0,1,160,1).translate(0,.5,z1),hh=new Float32Array(fg.attributes.position.count);for(let i=0;i<hh.length;i++)hh[i]=hauteur(fg.attributes.position.getX(i)+9.5,z1+5.5);fg.setAttribute('h',new T.BufferAttribute(hh,1));
  const face=new T.Mesh(fg,eauMat(true));face.renderOrder=2;const cotes=[x0,x1].map(x=>{const g2=new T.PlaneGeometry(1.7,1,24,1).rotateY(PI/2).translate(x,.5,z1-.85),h2=new Float32Array(g2.attributes.position.count);for(let i=0;i<h2.length;i++)h2[i]=hauteur(x+9.5,g2.attributes.position.getZ(i)+5.5);g2.setAttribute('h',new T.BufferAttribute(h2,1));const m=new T.Mesh(g2,eauMat(true));m.renderOrder=2;return m});
  for(const m of [eau,face,...cotes]){const u=(m.material as any).uniforms;u.mer.value.set(c.data.mer);u.lum.value.copy(lum).lerp(new T.Color('#fff'),.4)}
  // socle en bois, plaque et table
  const bois=(x:number,y:number,z:number)=>{const k=bruit(x*2,z*14+y*9)*.5+bruit(x*9,z*40)*.2;return '#'+C1.set('#8a5a38').lerp(new T.Color('#b98254'),k).getHexString()};
  const base=new T.Mesh(F(P(new T.BoxGeometry(22.3,.38,14.4,60,1,40),bois,0,-1.33,-.2),P(new T.BoxGeometry(22.8,.14,14.9,30,1,20),bois,0,-1.56,-.2),P(box(4.6,.26,.05,.02),'#d9b45c',0,-1.33,7.03)),M.p);base.receiveShadow=true;base.castShadow=true;
  const tex=document.createElement('canvas');tex.width=1024;tex.height=58;const q=tex.getContext('2d')!;q.fillStyle='#d9b45c';q.fillRect(0,0,1024,58);q.fillStyle='#4a3413';q.font='800 34px Poppins,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('MARÉE HAUTE — '+c.data.nom.toUpperCase(),512,31);const ct=new T.CanvasTexture(tex);ct.colorSpace=T.SRGBColorSpace;const plaque=new T.Mesh(new T.PlaneGeometry(4.5,.24),new T.MeshStandardMaterial({map:ct,roughness:.4}));plaque.position.set(0,-1.33,7.062);
  const table=new T.Mesh(P(new T.PlaneGeometry(120,80,1,1).rotateX(-PI/2),c.data.table,0,-1.63,0),M.o);table.receiveShadow=true;const at=new T.Mesh(atelier(),M.p);at.position.y=-1.63;at.castShadow=at.receiveShadow=true;
  const de=decor(c.data.id,c,hauteur),df=new T.Mesh(de.fixe,M.d);df.castShadow=df.receiveShadow=true;mobiles=de.mob.map((m:any)=>{const o=new T.Mesh(m.g,M.d) as any;o.position.set(m.x,m.y,m.z);o.castShadow=o.receiveShadow=true;o.userData={c:m.c,r:m.r,k:1};monde.add(o);return o});
  herbes=de.herbes;if(herbes.length&&!brins)brins=new Lot(herbe(),M.d,140);
  monde.add(sol,eau,cote,face,...cotes,base,plaque,table,at,df);eauFaces=[eau,face,...cotes];niveau=niveauV=j?.maree?-.082:-.25;scene.background=new T.Color(c.data.table);fx.length=0;vus.clear();mourants.length=0;
}
let eauFaces:T.Mesh[]=[];
export const redessiner=()=>carte&&dessinerSol();

// ---------- effets
type Grain={p:T.Vector3,v:T.Vector3,g:number,t:number,d:number,s:number,c:T.Color,arc?:any,s2?:number};
const fx:Grain[]=[],ann:any[]=[],mourants:any[]=[],vus=new Map<number,any>();
export function grain(x:number,y:number,z:number,n:number,c:string,o:any={}){if(options.reduits)n=Math.ceil(n/2);for(let i=0;i<n;i++){const a=Math.random()*PI*2,f=(o.f??1.4)*(.5+Math.random()*.7);if(fx.length>650)fx.shift();fx.push({p:new T.Vector3(x,y,z),v:new T.Vector3(cos(a)*f*.6,(o.h??2.2)*(.6+Math.random()*.6),sin(a)*f*.6),g:o.g??8,t:0,d:(o.d??.45)*(.7+Math.random()*.6),s:(o.s??.05)*(.7+Math.random()*.6),c:new T.Color(c)})}}
const arc=(a:T.Vector3,b:any,h:number,d:number,s:number,c:string)=>fx.push({p:a.clone(),v:v1.clone(),g:0,t:0,d,s,c:new T.Color(c),arc:{a:a.clone(),b,h}});
const anneau=(x:number,z:number,r:number,d:number,c:string)=>ann.push({x,z,r,d,t:0,c:new T.Color(c)});
let zoomBoss=0,secousse=0,vEncre=0;
const actes=new Map<number,any>();
const ySol=(c:number,r:number)=>hauteur(c,r);
export function evenement(e:any){
  const d=e.d,x=d?X(d.c):0,z=d?Z(d.r):0;
  if(e.t==='tir'){const o=d.id==='galets'?1.2:d.id==='cerf'?.95:d.id==='pelle'?.42:.3;actes.set(d.n,{t:0,d:o,cx:X(e.x)-x,cz:Z(e.y)-z});d.ang=-Math.atan2(e.y-d.r,e.x-d.c);
    if(d.id==='galets')arc(new T.Vector3(x,ySol(d.c,d.r)+.95,z),e.c[0],1.1,.35,d.spec===2?.17:.11,'#8D99A3');
    if(d.id==='moulinet'){for(const c of e.c)for(let i=0;i<5;i++)arc(new T.Vector3(x+(Math.random()-.5)*.3,ySol(d.c,d.r)+.75+(Math.random()-.5)*.3,z+(Math.random()-.5)*.3),c,.1,.12+i*.035,.05,'#ffffff')}}
  else if(e.t==='zone'){grain(X(e.x),.1,Z(e.y),9,carte.data.sable,{h:2.6,f:2});anneau(X(e.x),Z(e.y),e.r,.28,'#ffffff')}
  else if(e.t==='rebond')arc(new T.Vector3(X(e.x),.15,Z(e.y)),e.e,.7,.25,.09,'#8D99A3');
  else if(e.t==='coup')grain(X(e.e.x),e.e.id==='goeland'?1.2:.3,Z(e.e.y),2,e.e.id==='goeland'?'#ffffff':carte.data.sable,{s:.035});
  else if(e.t==='mort'){mourants.push({e:e.e,t:0});const b=E[e.e.id].boss;grain(X(e.e.x),.1,Z(e.e.y),b?40:5,b&&e.e.id==='ressac'?'#dff5fa':carte.data.sentier,{h:b?4.5:2,f:b?3:1.2,s:b?.09:.055,d:b?.9:.35});if(b){anneau(X(e.e.x),Z(e.e.y),3,.6,'#ffffff');secousse=.5}
    fx.push({p:new T.Vector3(X(e.e.x),.4,Z(e.e.y)),v:new T.Vector3(0,1.8,0),g:3,t:0,d:.6,s:.06,c:new T.Color('#F2A08E')})}
  else if(e.t==='fuite'){grain(X(carte.b[0]),.7,Z(carte.b[1]),14,'#E9C27C',{h:3,f:2.4,s:.08,d:.7});secousse=.35}
  else if(e.t==='coquille'){grain(X(e.e.x),.35,Z(e.e.y),9,'#b79bdc',{h:2.8,f:2.2,s:.07,d:.6})}
  else if(e.t==='pose'||e.t==='mieux'){actes.set(-d.n,{t:0,d:.2});grain(x,ySol(d.c,d.r)+.05,z,e.t==='pose'?8:12,e.t==='pose'?carte.data.sable:'#FFD766',{h:e.t==='pose'?1.6:3,f:1.8})}
  else if(e.t==='vente')grain(x,.3,z,10,'#F2A08E',{h:3});
  else if(e.t==='seau'){actes.set(d.n,{t:0,d:.5});grain(x,.6,z,7,'#FFE3D2',{h:3.2,f:1,s:.06,d:.7})}
  else if(e.t==='creuse'){dessinerSol();grain(X(e.c),.1,Z(e.r),18,carte.data.sentier,{h:3.2,f:2.2,s:.07,d:.6})}
  else if(e.t==='boss'){zoomBoss=1.5}
  else if(e.t==='bloc'){grain(x,.7,z,12,'#4d8bb0',{h:2.4,f:1.6})}
  else if(e.t==='gel'){anneau(x,z,D.parasol.portee,.5,'#9fe3f5');grain(x,.6,z,12,'#dff8ff',{f:4,h:1.5,d:.6})}
  else if(e.t==='maree'){for(let i=0;i<30;i++)grain(-10+i*.7,-.05,Z(11),1,'#ffffff',{h:2,f:1,s:.06,d:.8})}
  else if(e.t==='gagne')for(let i=0;i<60;i++)grain(X(carte.b[0])-Math.random()*5,1.5,Z(carte.b[1])-2+Math.random()*4,1,['#EE6650','#F2B632','#2E9C93','#4C8FCB'][i%4],{h:6,f:4,g:5,d:1.8,s:.08});
}

// ---------- caméra
export const vue={mode:'menu',zoom:1,x:0,z:0,bas:.16,haut:.0,az:0};let camPos=new T.Vector3(0,30,30),camCible=new T.Vector3(),taille=[1,1],distBase=40;const COINS=[[-10.9,-6.9],[10.9,-6.9],[-10.9,6.7],[10.9,6.7]];
export function redimensionner(w:number,h:number,ratio:number){taille=[w,h];renderer.setSize(w*ratio,h*ratio,false);rt.setSize(w*ratio,h*ratio);(post.material as any).uniforms.px.value.set(w*ratio,h*ratio);cam.aspect=w/h;cadrer()}
const TILT=.93;// angle de la caméra au-dessus de l'horizon
function cadrer(){cam.fov=20;cam.clearViewOffset();cam.updateProjectionMatrix();let a=10,b=120;const dir=new T.Vector3(0,sin(TILT),cos(TILT)),H=1-vue.bas;for(let i=0;i<24;i++){const m=(a+b)/2;cam.position.copy(dir).multiplyScalar(m);cam.lookAt(0,0,0);cam.updateMatrixWorld();let ok=true,mi=9,ma=-9;for(const [x,z] of COINS){v1.set(x,z<0?.95:-.3,z).project(cam);if(Math.abs(v1.x)>.985)ok=false;mi=Math.min(mi,v1.y);ma=Math.max(ma,v1.y)}if(ma-mi>2*H*.985)ok=false;if(ok)b=m;else a=m}distBase=b;cadreY=0;
  cam.position.copy(dir).multiplyScalar(b);cam.lookAt(0,0,0);cam.updateMatrixWorld();let mi=9,ma=-9;for(const [x,z] of COINS){v1.set(x,z<0?.95:-.3,z).project(cam);mi=Math.min(mi,v1.y);ma=Math.max(ma,v1.y)}cadreY=((mi+ma)/2-vue.bas);camSaute=true}
let cadreY=0,camSaute=true;
function camera(dt:number,t:number){let dist=distBase,az=0,ti=TILT,cx=0,cz=0,dy=cadreY,fo=.5;
  if(vue.mode==='menu'){dist=distBase*.5;az=sin(t*.09)*.3+.1;ti=.5+sin(t*.13)*.04;cx=-3.4;cz=-.2;dy=.0;fo=.5}
  else{const z=vue.zoom*(1+(options.reduits?0:.08*sin(PI*cl(zoomBoss/1.5))));dist/=z;const mx=10*(1-1/vue.zoom),mz=6*(1-1/vue.zoom);vue.x=cl(vue.x,-mx,mx);vue.z=cl(vue.z,-mz,mz);cx=vue.x;cz=vue.z;dy=cadreY/Math.max(1,vue.zoom*.9)}
  v2.set(cx,0,cz);v1.set(cx+sin(az)*cos(ti)*dist,sin(ti)*dist,cz+cos(az)*cos(ti)*dist);const k=camSaute?1:1-Math.exp(-dt*(vue.mode==='menu'?2.2:9));camPos.lerp(v1,k);camCible.lerp(v2,k);camSaute=false;
  if(secousse>0&&!options.reduits){camPos.x+=(Math.random()-.5)*secousse*.25;camPos.y+=(Math.random()-.5)*secousse*.25}
  cam.position.copy(camPos);cam.lookAt(camCible);const h=1000,w=h*cam.aspect;offY+=(dy-offY)*k;cam.setViewOffset(w,h,vue.mode==='menu'?-w*0:0,-offY*h/2,w,h);cam.updateMatrixWorld();cam.updateProjectionMatrix();(post.material as any).uniforms.foyer.value=vue.mode==='menu'?fo:.5+vue.bas/2}
let offY=0;
const ray=new T.Raycaster(),plan=new T.Plane(new T.Vector3(0,1,0),0),nd=new T.Vector2();
export function caseSous(x:number,y:number):[number,number]|null{nd.set(x/taille[0]*2-1,1-y/taille[1]*2);ray.setFromCamera(nd,cam);return ray.ray.intersectPlane(plan,v1)?[v1.x+9.5,v1.z+5.5]:null}
export function ecran(c:number,r:number,y=.5):[number,number]{v1.set(X(c),y,Z(r)).project(cam);return[(v1.x+1)/2*taille[0],(1-v1.y)/2*taille[1]]}

// ---------- une image
export const pointage:any={fantome:null,sel:null,grille:null,cible:null};
const cote_=(d:any,j:Jeu)=>j.portee(d);
const flash=new T.Color(5,5,5),vert=new T.Color(1.15,1.25,1.15),rouge=new T.Color(1.6,.45,.4),bleu=new T.Color(.55,.75,1.35),gris=new T.Color(.55,.55,.6);
let angV=new Map<number,number>();
export function image(dt:number,t:number,k:number,jeuActif:boolean){
  zoomBoss=Math.max(0,zoomBoss-dt);secousse=Math.max(0,secousse-dt);const j=jeu;
  camera(dt,t);const nCible=j?.maree?-.082:-.25;niveau+=cl(nCible-niveau,-dt*.07,dt*.07);for(const m of eauFaces){const u=(m.material as any).uniforms;u.temps.value=t;u.niv.value=niveau}
  cam.getWorldQuaternion(G.quaternion);
  // décor
  for(const m of mobiles){const pris=j&&j.defs.some(d=>d.c===m.userData.c&&d.r===m.userData.r)||(pointage.cible&&pointage.cible[0]===m.userData.c&&pointage.cible[1]===m.userData.r);m.userData.k+=((pris?0:1)-m.userData.k)*Math.min(1,dt*12);m.scale.setScalar(Math.max(.001,m.userData.k));m.visible=m.userData.k>.02}
  if(brins){for(const [c,r,a,b] of herbes){if(a!==undefined&&j&&j.defs.some(d=>d.c===a&&d.r===b))continue;O.position.set(X(c),ySolC(c,r),Z(r));O.rotation.set(0,c*9,sin(t*2.2+c*.8+r)*.16-.12,'ZYX');O.scale.setScalar(1);O.updateMatrix();brins.add(O.matrix)}brins.fin()}
  // château
  G.position.set(0,0,0);if(carte){O.position.set(X(carte.b[0]),ySolC(carte.b[0],carte.b[1])+.02,Z(carte.b[1]));O.rotation.set(0,0,0,'XYZ');O.scale.setScalar(1.05);O.updateMatrix();mC.add(O.matrix.clone(),{t,vie:j?j.vies/j.diff.vies:1})}mC.fin();
  if(j){
    // défenses
    for(const [n,a] of actes){a.t+=dt;if(a.t>a.d)actes.delete(n)}
    const dessineDef=(d:any,col?:T.Color,dy=0)=>{const a=actes.get(d.n),pp=actes.get(-d.n);const va=angV.get(d.n)??d.ang;let da=((d.ang-va+PI)%(PI*2)+PI*2)%(PI*2)-PI;const na=va+da*Math.min(1,dt*(d.id==='loupe'?9:18));angV.set(d.n,na);d.tv=(d.tv||0)+(a&&d.id==='moulinet'?dt*22:0);
      const s=(pp?1.1-.1*(pp.t/pp.d):1)*(1.13+d.niv*.035);let hy=ySolC(d.c,d.r);if(carte.pontons.has(cle(d.c,d.r)))hy=.055;let rx=0,rz=0;if(a&&d.id==='galets'&&a.t<.1){rx=-cos(na)*.08;rz=sin(na)*.08}
      O.position.set(X(d.c)+rx,hy+dy,Z(d.r)+rz);O.rotation.set(0,0,0,'XYZ');O.scale.setScalar(s);O.updateMatrix();mD[d.id].add(O.matrix.clone(),{t:d.bloc>j.tick?0:t,n:d.n,ang:na,act:a?Math.max(.001,a.t/a.d):0,cx:a?.cx,cz:a?.cz,niv:d.niv,spec:d.spec,tours:d.tv},col);return[hy,na]};
    for(const d of j.defs){const bl=d.bloc>j.tick;if(d.ray[0])d.ang=-Math.atan2(d.ray[0].y-d.r,d.ray[0].x-d.c);const [hy,na]=dessineDef(d,bl?bleu:j.inondee(d)?gris.setRGB(.72,.85,1):undefined) as number[];
      if(d.id==='parasol'){O.position.set(X(d.c),hy+.02,Z(d.r));O.rotation.set(0,0,0,'XYZ');O.scale.setScalar(1);}
      for(const e of d.ray){const p=lisse(e,k);v1.set(X(d.c)+cos(na)*.05,hy+.76,Z(d.r)-sin(na)*.05);v2.set(p[0],e.id==='goeland'?1.15:.2,p[1]);const L=v1.distanceTo(v2);O.position.copy(v1).add(v2).multiplyScalar(.5);O.quaternion.setFromUnitVectors(HAUT,v1.clone().sub(v2).normalize());const w=(1+d.niv*.45+(d.spec===2?cl(d.focT/5)*1.5:0))*(.85+.15*sin(t*30));O.scale.set(w,L,w);O.updateMatrix();rayons.add(O.matrix);if(Math.random()<dt*14)grain(v2.x,v2.y,v2.z,1,'#FFD766',{s:.04,h:1.2,d:.3})}
      if(bl&&Math.random()<dt*8)grain(X(d.c),.6,Z(d.r),1,'#7fc3e8',{h:1,f:.6})}
    // fantôme de placement
    disque.visible=caseSel.visible=false;const f=pointage.fantome;if(f){const q={n:9999,id:f.id,c:f.c,r:f.r,niv:0,spec:0,ang:0,bloc:0,ray:[],tv:0};dessineDef(q,f.ok?vert:rouge,.06+sin(t*5)*.03);cercle(q,D[f.id].portee?j.portee(q):0,f.ok?'#fff':'#ff8a76');caseSel.visible=true;(caseSel.material as any).color.set(f.ok?'#2E9C93':'#E0523C');caseSel.position.set(X(f.c),ySolC(f.c,f.r)+.05,Z(f.r))}
    else if(pointage.sel){const d=pointage.sel;cercle(d,cote_(d,j),'#fff')}
    else if(pointage.cible){const [c,r,ok]=pointage.cible;caseSel.visible=true;(caseSel.material as any).color.set(ok?'#2E9C93':'#E0523C');caseSel.position.set(X(c),ySolC(c,r)+.06,Z(r))}
    if(pointage.grille)for(const [c,r] of pointage.grille){O.position.set(X(c),ySolC(c,r)+.045,Z(r));O.rotation.set(0,0,0);O.scale.setScalar(1);O.updateMatrix();cases.add(O.matrix)}
    // ennemis
    for(const m of mourants)m.t+=dt;while(mourants.length&&mourants[0].t>.6)mourants.shift();const liste=[...j.ens.map(e=>({e,mort:0})),...mourants.filter(m=>m.t<(E[m.e.id].boss?.6:.3)).map(m=>({e:m.e,mort:m.t/(E[m.e.id].boss?.6:.3)}))];const presents=new Set();
    for(const {e,mort} of liste){presents.add(e.n);const p=lisse(e,k),f=E[e.id];let o=vus.get(e.n);if(!o){o={a:null,enf:0,ph:e.n*.37,x:p[0],z:p[1]};vus.set(e.n,o)}
      const [ax,ay]=carte.pos(e.d+.35,f.air),[bx,by]=carte.pos(Math.max(0,e.d-.2),f.air);const but=-Math.atan2(ay-by,ax-bx);if(o.a===null)o.a=but;let da=((but-o.a+PI)%(PI*2)+PI*2)%(PI*2)-PI;o.a+=da*Math.min(1,dt*8);
      const gel=e.gel>j.tick,m=Math.hypot(p[0]-o.x,p[1]-o.z);o.x=p[0];o.z=p[1];if(!gel&&jeuActif)o.ph+=Math.min(m,.3)*(f.boss?.75:.62)/Math.max(.55,f.vitesse**.5)*1.35;o.enf+=((e.cache?1:0)-o.enf)*Math.min(1,dt*7);
      const age=cl(e.d/.45),s=ss(0,1,age)*(1-mort*.35)*(e.id==='puce'?1.3:f.boss?1.08:1.18),lat=f.air||f.boss?0:((e.n*37%11)/11-.5)*.26;const px=p[0]+sin(o.a)*lat,pz=p[1]+cos(o.a)*lat,hy=f.air?0:ySolR(px,pz);
      O.position.set(px,hy-mort*(f.boss?1.1:.6)+(f.air?-mort*.8:0),pz);O.rotation.set(0,o.a+mort*4,0,'XYZ');O.scale.setScalar(Math.max(.01,s));O.updateMatrix();const tch=(j.tick-e.touche)*DT<.07&&!mort&&!f.boss||f.boss&&(j.tick-e.touche)<1&&sin(t*60)>.6;
      mE[e.nu?'bernardnu':e.id].add(O.matrix.clone(),{t:gel?0:t,ph:o.ph,n:e.n,enf:o.enf},tch?flash:gel?bleu:e.id==='ressac'&&e.colere?rouge.setRGB(1.25,.8,1):undefined);
      const h=(f.air?1.55:f.boss?1.5:e.id==='meduse'||e.id==='couteau'?.85:.68);
      if(!mort&&e.pv<e.max-.01){const w=f.boss?1.5:.56,q=e.pv/e.max;O.quaternion.copy(G.quaternion);O.position.set(px,hy+h,pz);O.scale.set(w+.06,.12,1);O.updateMatrix();barreF.add(O.matrix);v1.set(-(1-q)*w/2,0,0).applyQuaternion(G.quaternion);O.position.add(v1);O.scale.set(w*q,.07,1);O.updateMatrix();barreP.add(O.matrix,C1.set(q>.5?'#69c06f':q>.25?'#F2B632':'#E0523C'))}
      if(!mort&&options.symboles){const sy=f.air?symA:e.cache?symE:!e.nu&&f.armure?symB:null;if(sy){O.quaternion.copy(G.quaternion);O.position.set(px,hy+h+.26,pz);O.scale.setScalar(1.25);O.updateMatrix();sy.add(O.matrix)}}
      if(!mort&&options.contraste){O.position.set(px,hy+.03,pz);O.rotation.set(0,0,0);O.scale.setScalar(f.boss?2.2:1);O.updateMatrix();contours.add(O.matrix)}
      if(e.id==='ressac'&&jeuActif&&Math.random()<dt*20)grain(px,.2,pz,1,'#e8fafe',{h:2,f:2,s:.06});if(!f.air&&f.boss&&jeuActif&&Math.random()<dt*6)grain(px,.05,pz,1,carte.data.sentier,{h:1,s:.05})}
    if(vus.size>400)for(const n of vus.keys())if(!presents.has(n))vus.delete(n);
    vEncre+=((j.encre>j.tick?1:0)-vEncre)*Math.min(1,dt*4);if(vEncre>.02)for(const d of j.defs){O.position.set(X(d.c),ySolC(d.c,d.r)+.05,Z(d.r));O.rotation.set(0,0,0);O.scale.setScalar(vEncre*1.25);O.updateMatrix();ombres.add(O.matrix)}
  }else disque.visible=caseSel.visible=false;
  (post.material as any).uniforms.encre.value=vEncre*(j?1:0);
  for(let i=fx.length-1;i>=0;i--){const g=fx[i];g.t+=dt;if(g.t>=g.d){fx[i]=fx[fx.length-1];fx.pop();continue}const q=g.t/g.d;let s=g.s;if(g.arc){const b=g.arc.b,bx=X(b.x),bz=Z(b.y);g.p.set(g.arc.a.x+(bx-g.arc.a.x)*q,g.arc.a.y+((b.id==='goeland'?1.15:.15)-g.arc.a.y)*q+sin(q*PI)*g.arc.h,g.arc.a.z+(bz-g.arc.a.z)*q)}else{g.v.y-=g.g*dt;g.p.addScaledVector(g.v,dt);if(g.p.y<-.02&&g.v.y<0){g.p.y=-.02;g.v.set(0,0,0)}s*=1-q*q}O.position.copy(g.p);O.rotation.set(g.t*9,g.t*7,0);O.scale.setScalar(s);O.updateMatrix();grains.add(O.matrix,g.c)}
  for(let i=ann.length-1;i>=0;i--){const a=ann[i];a.t+=dt;if(a.t>a.d){ann.splice(i,1);continue}const q=a.t/a.d;O.position.set(a.x,.08,a.z);O.rotation.set(0,0,0);O.scale.set(a.r*(.3+.7*q),1,a.r*(.3+.7*q));O.updateMatrix();anneaux.add(O.matrix,a.c)}
  for(const m of [...Object.values(mE),...Object.values(mD)])m.fin();for(const l of [grains,barreF,barreP,rayons,anneaux,cases,ombres,symA,symE,symB,contours])l.fin();
  const u=(post.material as any).uniforms;u.force.value=options.flou?(vue.mode==='menu'?1.1:.75):0;u.net.value=vue.mode==='menu'?.16:.3;u.gris.value+=((j&&j.phase==='perdu'?1:0)-u.gris.value)*Math.min(1,dt*2);
  renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(postScene,postCam);
}
const HAUT=new T.Vector3(0,1,0);
const hC=new Map<string,number>();const ySolC=(c:number,r:number)=>{const k=c+','+r+(jeu?','+jeu.coups+jeu.buttes.size:'')+carte.data.id;let h=hC.get(k);if(h===undefined){h=hauteur(c,r);hC.set(k,h);if(hC.size>3000)hC.clear()}return h};
// hauteur lue dans le maillage, rapide pour les ennemis
const ySolR=(x:number,z:number)=>{const g=grille,i=Math.round((x-g.x0)/(g.x1-g.x0)*g.nx),j=Math.round((z-g.z0)/(g.z1-g.z0)*g.nz);if(i<0||j<0||i>g.nx||j>g.nz)return 0;return(sol.geometry.attributes.position as any).getY(j*(g.nx+1)+i)};
const lisse=(e:any,k:number):[number,number]=>{const d=(e.pd??e.d)+(e.d-(e.pd??e.d))*k,a=E[e.id].air;if(a){const [x,y]=carte.pos(d,true);return[X(x),Z(y)]}const [x,y]=carte.pos(d-.22),[x2,y2]=carte.pos(d+.22),[x3,y3]=carte.pos(d);return[X((x+x2+x3)/3),Z((y+y2+y3)/3)]};
function cercle(d:any,p:number,c:string){if(!p)return;disque.visible=true;disque.position.set(X(d.c),.1,Z(d.r));disque.scale.set(p,1,p);(disque.material as any).color.set(c)}

// ---------- vignettes 3D pour les boutons et le carnet
export function vignettes(N=144){const s=new T.Scene(),c=new T.PerspectiveCamera(24,1,.1,50),r:Record<string,string>={},l=new T.DirectionalLight('#fff4e0',2.7);l.position.set(-3,6,5);s.add(l,new T.HemisphereLight('#eaf5ff','#e0b98a',1.7));const cible=new T.WebGLRenderTarget(N,N,{samples:4}),buf=new Uint8Array(N*N*4),cv=document.createElement('canvas');cv.width=cv.height=N;const q=cv.getContext('2d')!,im=q.createImageData(N,N);
  const vis=(id:string,pieces:Piece[],ctx:any,ry:number,marge=1)=>{const g=new T.Group();for(const p of pieces){const m=new T.Mesh(p.g,M[p.m||'o']);O.position.set(0,0,0);O.rotation.set(0,0,0,'XYZ');O.scale.set(1,1,1);if(p.a&&p.a(O,ctx)===false)continue;O.updateMatrix();m.matrixAutoUpdate=false;m.matrix.copy(O.matrix);g.add(m)}g.rotation.y=ry;s.add(g);g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g),o=b.getCenter(new T.Vector3()),t=b.getSize(new T.Vector3()).length()/2*marge;c.position.set(o.x,o.y+t*2.3,o.z+t*3.4);c.lookAt(o);c.updateMatrixWorld();renderer.setClearColor(0,0);renderer.setRenderTarget(cible);renderer.clear();renderer.render(s,c);renderer.readRenderTargetPixels(cible,0,0,N,N,buf);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=((N-1-y)*N+x)*4,d=(y*N+x)*4,al=buf[a+3]/255;for(let k=0;k<3;k++){const v=al?buf[a+k]/255/al:0;im.data[d+k]=255*(v<.0031308?v*12.92:1.055*Math.pow(Math.min(1,v),1/2.4)-.055)}im.data[d+3]=buf[a+3]}q.putImageData(im,0,0);r[id]=cv.toDataURL();s.remove(g)};
  const x={t:.6,n:1,ang:.5,act:0,niv:0,spec:0,ph:.2,enf:0,vie:1};for(const k in MODELES_DEFENSES)vis(k,k==='cerf'?MODELES_DEFENSES.cerf.map((p,i)=>p.a&&i>4?{...p,a:(o:any)=>{if(i>6||p.g.attributes.position.count<60)return false;o.position.set(.12,.78,0);o.rotation.set(-.5,.3,.25);o.scale.setScalar(1.25)}}:p):MODELES_DEFENSES[k],{...x,ang:k==='galets'?.5:-1.15},0,k==='cerf'?.92:.86);for(const k in MODELES_ENNEMIS)vis(k,MODELES_ENNEMIS[k],x,k==='crabe'?-PI/2-.3:-.75,.84);vis('chateau',chateau,x,.5,.82);
  renderer.setRenderTarget(null);cible.dispose();return r}
export const mesure=()=>{renderer.info.autoReset=false;const r={...renderer.info.render};renderer.info.reset();return r};
