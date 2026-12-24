// Décor des six cartes et objets de l'atelier autour de la maquette.
import * as T from 'three';
import {P,F,sph,cyl,cone,box,tor,ico} from './modeles';
const PI=Math.PI,sin=Math.sin,cos=Math.cos;
let graine=1;const R=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(graine%10000)/10000*(b-a)};
const ch=(l:any[])=>l[Math.floor(R(0,l.length))];
const at=(g:T.BufferGeometry,x:number,y:number,z:number,ry=0,s=1)=>g.clone().applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new T.Vector3(s,s,s)));
const serviette=(a:string,b:string)=>F(...Array.from({length:7},(_,i)=>P(box(.13,.025,.5,.01),i%2?a:b,(i-3)*.128,.02,0)));
const ballon=()=>P(sph(.17,18,12),(x,y,z)=>['#EE6650','#fff','#F2B632','#fff','#2E9C93','#fff'][Math.floor((Math.atan2(z,x)+PI)/(PI*2)*5.999)],0,.17,0,[.5,0,.4]);
const bouee=()=>P(tor(.2,.075,24),(x,y)=>Math.floor((Math.atan2(y,x)+PI)/(PI/4))%2?'#E0523C':'#fff',0,.07,0,[PI/2,0,0]);
const surf=(c:string)=>F(P(sph(1,16,12),c,0,.62,0,[0,0,0],[.17,.62,.035]),P(box(.03,1.05,.03,.01),'#fff',0,.62,.02));
const perso=(maillot:string,peau:string,pose:number,chap?:string)=>{const g=F(P(cyl(.055,.045,.16,8),maillot,0,.24,0),P(sph(.065,10,8),peau,0,.4,0),P(cyl(.06,.055,.08,8),pose===2?maillot:peau,0,.32,0),[1,-1].map(s=>[P(cyl(.024,.02,.18,6),peau,s*.03,.09,0),P(cyl(.017,.017,.17,6),peau,s*(pose===1&&s>0?.1:.085),pose===1&&s>0?.42:.27,0,[0,0,pose===1&&s>0?-.6:s*.35])]),P(sph(.068,10,6),ch(['#4a2f1c','#c9903d','#222','#8a4a2a']),0,.415,-.012,[-.3,0,0],[1.02,.8,1.02]),chap?[P(cyl(.12,.12,.012,14),chap,0,.455,0),P(cyl(.06,.068,.06,12),chap,0,.48,0)]:[]);
  return pose===3?g.applyMatrix4(new T.Matrix4().makeRotationX(-PI/2).setPosition(0,.09,.22)):g};
const PEAUX=['#f0c19c','#d99a6c','#a86b42','#f5d0b0','#7a4a2c'],MAIL=['#E0523C','#2E9C93','#F2B632','#4C8FCB','#7650A6','#fff'];
const quelquun=(pose:number,chap?:string)=>perso(ch(MAIL),ch(PEAUX),pose,chap);
const cabine=(c:string)=>F(...Array.from({length:6},(_,i)=>P(box(.13,.95,.62,.01),i%2?'#fffaf0':c,(i-2.5)*.13,.52,0)),P(box(.62,.04,.95,.01),c,-.24,1.13,0,[0,PI/2*0,.62]),P(box(.62,.04,.95,.01),c,.24,1.13,0,[0,0,-.62]),P(box(.26,.6,.03,.01),'#fffaf0',0,.4,.32),P(sph(.02,6,5),'#F2B632',.08,.42,.345),P(box(.86,.07,.8,.02),'#b98a52',0,.05,.03));
const parasolF=(a:string)=>F(P(cyl(.018,.018,.9,6),'#f4ead2',0,.45,0),...Array.from({length:8},(_,i)=>P(new T.ConeGeometry(.42,.2,3,1,false,i*PI/4,PI/4),i%2?'#fffaf0':a,0,.88,0)));
const transat=(c:string)=>F(P(box(.2,.03,.36,.01),c,0,.13,.06,[.12,0,0]),P(box(.2,.03,.3,.01),c,0,.22,-.2,[1,0,0]),...[1,-1].flatMap(s=>[P(cyl(.014,.014,.46,5),'#a9713f',s*.11,.13,0,[1.2,0,0]),P(cyl(.014,.014,.4,5),'#a9713f',s*.11,.13,.02,[-1.1,0,0])]));
const glaciere=()=>F(P(box(.3,.2,.2,.03),'#4C8FCB',0,.1,0),P(box(.31,.06,.21,.02),'#fff',0,.22,0));
const rocher=(r:number,c:string[])=>{const g=ico(r,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const h=1+.22*sin(p.getX(i)*9+graine)*cos(p.getZ(i)*7+p.getY(i)*5);p.setXYZ(i,p.getX(i)*h,p.getY(i)*h*.85,p.getZ(i)*h)}g.computeVertexNormals();return P(g,(x,y)=>y>r*.45?c[0]:y>-.05?c[1]:c[2])};
const pin=(h:number)=>F(P(cyl(.05,.085,h,8),'#7d5433',0,h/2,0,[0,0,.05]),...[[0,h+.12,.42],[.25,h-.02,.3],[-.24,h+.02,.32],[.05,h+.3,.3]].map(([x,y,r])=>P(ico(r,1),(a,b)=>b>r*.3?'#6fa35c':'#44773f',x,y,R(-.12,.12),[R(0,3),R(0,3),0],[1,.55,1])));
const palmier=()=>F(P(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(),new T.Vector3(.05,.8,0),new T.Vector3(.35,1.5,0)),8,.055,7),'#a87848'),...Array.from({length:7},(_,i)=>{const a=i*PI*2/7,f=new T.QuadraticBezierCurve3(new T.Vector3(),new T.Vector3(cos(a)*.35,.25,sin(a)*.35),new T.Vector3(cos(a)*.72,-.12,sin(a)*.72));return P(new T.TubeGeometry(f,7,.055,5),i%2?'#4f9a56':'#3c8148',.35,1.5,0,[0,0,0],[1,1,1])}),...[0,1,2].map(i=>P(sph(.06,8,6),'#7d5433',.35+cos(i*2)*.08,1.44,sin(i*2)*.08)));
const planche=(l:number,p:number)=>F(...Array.from({length:Math.round(l/.2)},(_,i)=>P(box(.17,.05,p,.012),ch(['#b98a58','#a97a4a','#c79a68','#9d7044']),-l/2+.1+i*.2,0,R(-.02,.02),[0,R(-.03,.03),0])),P(box(l,.06,.07,.01),'#7a5632',0,-.05,p*.36),P(box(l,.06,.07,.01),'#7a5632',0,-.05,-p*.36));
const poteau=(h=.7)=>F(P(cyl(.06,.07,h,9),'#8a6440',0,h/2-.15,0),P(cyl(.066,.066,.07,9),'#f4ead2',0,h-.28,0),P(cyl(.064,.05,.03,9),'#6b4a2c',0,h-.14,0));
const corde=(a:number[],b:number[])=>P(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(...a),new T.Vector3((a[0]+b[0])/2,a[1]-.2,(a[2]+b[2])/2),new T.Vector3(...b)),8,.016,5),'#e8d3a2');
const casier=()=>F(P(box(.34,.04,.24,.01),'#8a6440',0,.02,0),...[-.15,0,.15].map(x=>P(tor(.12,.012,10,PI),'#b98a58',x,.04,0,[0,PI/2,0])),...[-.09,0,.09].map(z=>P(cyl(.007,.007,.32,4),'#d9c49a',0,.04+Math.sqrt(.0144-z*z),z,[0,0,PI/2])));
const barque=(c:string)=>{const g=new T.SphereGeometry(1,20,10,0,PI*2,PI/2,PI/2);const q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i);q.setY(i,Math.max(q.getY(i),-.8)+x*x*.35)}g.computeVertexNormals();
  return F(P(g,(x,y,z)=>y-x*x*.35>-.18?'#fffaf0':c,0,.42,0,[0,0,0],[.82,.4,.42]),P(sph(1,18,8),'#8a6440',0,.35,0,[0,0,0],[.7,.05,.33]),...[-.3,.05,.38].map(x=>P(box(.12,.035,.68-Math.abs(x)*.55,.01),'#c79a68',x,.45,0)),...[1,-1].map(s=>P(cyl(.014,.014,.95,5),'#d9b27c',.1,.5,s*.2,[0,s*.25,PI/2+.05])))};
const balise=(c:string)=>F(P(cyl(.12,.15,.16,14),c,0,.04,0),P(cone(.1,.26,12),c,0,.24,0),P(sph(.03,8,6),'#ffe9a0',0,.39,0),P(cyl(.105,.11,.05,14),'#fff',0,.13,0));
const phare=()=>F(P(rocher(.55,['#a7a49a','#8d8a82','#6f6d68']),(x,y)=>y>.2?'#aaa79d':'#85827a',0,.1,0,[0,0,0],[1.2,.6,1]),...[0,1,2,3,4].map(i=>P(cyl(.25-i*.025,.275-i*.025,.32,20),i%2?'#fffaf0':'#D9503B',0,.55+i*.32,0)),P(cyl(.23,.2,.05,20),'#33454f',0,2.0,0),P(cyl(.11,.11,.2,14),'#ffe9a0',0,2.12,0),P(cone(.18,.18,20),'#D9503B',0,2.31,0));
const barriere=(n:number)=>F(...Array.from({length:n},(_,i)=>P(cyl(.022,.028,R(.42,.55),6),ch(['#c9a677','#b8925f','#d6b888']),i*.12,.22,R(-.03,.03),[R(-.08,.08),0,R(-.1,.1)])),P(box(n*.12,.02,.015,.004),'#8a6440',(n-1)*.06,.34,.03),P(box(n*.12,.02,.015,.004),'#8a6440',(n-1)*.06,.16,.03));
export const herbe=()=>F(...Array.from({length:9},(_,i)=>{const a=i*.75,h=R(.3,.6);return P(cone(.022,h,4),ch(['#9fae5c','#83994b','#b9bd72']),cos(a)*.07,h/2,sin(a)*.07,[sin(a)*.35,0,-cos(a)*.35])}));
const corail=(c:string)=>{const b=(x:number,y:number,z:number,h:number,rx:number,rz:number)=>[P(cyl(.03,.045,h,7),c,x,y+h/2,z,[rx,0,rz]),P(sph(.042,8,6),'#ffe3da',x-sin(rz)*h*.5,y+h*.98,z+sin(rx)*h*.5)];return F(b(0,0,0,.45,0,0),b(.09,.08,.02,.34,.1,-.55),b(-.1,.06,0,.36,-.1,.6),b(.02,.05,.1,.3,.6,0),b(-.02,.1,-.09,.28,-.6,.1))};
const eponge=(c:string)=>F(...[0,1,2].map(i=>P(cyl(.08+i*.01,.06,.2+i*.09,12,true),c,cos(i*2.1)*.1,.1+i*.045,sin(i*2.1)*.1)),...[0,1,2].map(i=>P(cyl(.06,.05,.02,10),'#5b2f3a',cos(i*2.1)*.1,.15+i*.085,sin(i*2.1)*.1)));
const etoileMer=(c:string)=>F(...Array.from({length:5},(_,i)=>P(cone(.06,.2,5),c,cos(i*PI*.4)*.09,.03,sin(i*PI*.4)*.09,[PI/2,0,-(i*PI*.4)+0,].slice(0,3) as any,[1,1,1])).map((g,i)=>g),P(sph(1,8,5),c,0,.03,0,[0,0,0],[.08,.04,.08]));
const chatSable=()=>F(P(cyl(.12,.16,.16,12),'#e3bb74',0,.08,0),P(cyl(.08,.1,.12,12),'#e9c680',0,.22,0),P(cone(.02,.1,4),'#E0523C',.04,.36,0,[0,0,-PI/2]),P(cyl(.006,.006,.16,4),'#8a5a18',0,.34,0));
const petitSeau=(c:string)=>F(P(cyl(.1,.075,.14,14),c,0,.07,0),P(cyl(.085,.085,.01,12),'#e9c680',0,.138,0),P(tor(.095,.008,12,PI),'#fff',0,.14,0,[.6,0,0]));

// Rend {fixe, mobiles:[{g,cases,x,z}]} ; coordonnées en cases. hauteur(c,r) donne le sol.
export function decor(id:string,carte:any,H:(c:number,r:number)=>number){
  graine=77;const fixe:T.BufferGeometry[]=[],mob:any[]=[],herbes:number[][]=[];
  const libre=(c:number,r:number)=>{for(let i=0;i<=carte.L*4;i++){const [x,y]=carte.pos(i/4);if(Math.hypot(x-c,y-r)<1.02)return false}return !carte.barques.has(Math.round(c)+','+Math.round(r))};
  const mis=(g:T.BufferGeometry,c:number,r:number,ry=0,s=1,dy=0)=>fixe.push(at(g,c-9.5,H(c,r)+dy,r-5.5,ry,s));
  const pose=(g:T.BufferGeometry,c:number,r:number,ry=0,s=1)=>{c=Math.round(c)+R(-.12,.12);r=Math.round(r)+R(-.12,.12);if(libre(Math.round(c),Math.round(r)))mob.push({g:at(g,0,0,0,ry,s),c:Math.round(c),r:Math.round(r),x:c-9.5,z:r-5.5,y:H(c,r)})};
  const fond=-1.02;
  if(id==='plage'){
    ['#E0523C','#2E9C93','#F2B632','#4C8FCB','#EE8FA8','#2E9C93','#E0523C','#F2B632'].forEach((c,i)=>mis(cabine(c),3.4+i*1.02,fond+.05,0,.92));
    mis(palmier(),.4,fond,0,1.05);mis(palmier(),1.7,fond+.1,2,.85);mis(palmier(),18.9,fond+.1,2.6,1);mis(surf('#F2B632'),12.1,fond+.2,.15,1);mis(surf('#4C8FCB'),12.55,fond+.12,-.1,1);
    mis(quelquun(1,'#f2d79c'),13.1,fond+.35);mis(parasolF('#EE6650'),14.6,fond,0,1.1);mis(transat('#2E9C93'),14.2,fond+.1,.2,1.3);mis(transat('#F2B632'),15.1,fond+.1,-.2,1.3);mis(quelquun(2),16.2,fond+.2,.4);mis(quelquun(0),16.6,fond+.2,-.6,.75);
    pose(serviette('#EE6650','#fffaf0'),17,1,.3);pose(serviette('#2E9C93','#fffaf0'),18,3,1.4);pose(F(serviette('#4C8FCB','#fffaf0'),quelquun(3)),18,5,1.7);pose(ballon(),8,3.6);pose(bouee(),2,4,0,1.1);pose(chatSable(),1,6,0,1.3);pose(F(petitSeau('#E0523C'),at(petitSeau('#F2B632'),.22,0,.1)),10,0);pose(quelquun(0),2,6,.6,.8);pose(glaciere(),19,6,.4);pose(parasolF('#4C8FCB'),1,10,0,1.15);pose(F(serviette('#F2B632','#fffaf0'),quelquun(3,)),2,10,.1);pose(ballon(),8,10,1);
  }else if(id==='crique'){
    const C=['#d9c3a0','#b99d7c','#8d765e'];for(let i=0;i<15;i++){mis(rocher(R(.6,1.0),C),-.6+i*1.42,fond-.05+R(-.1,.15),R(0,6),1,R(-.05,.35))}for(let i=0;i<9;i++)mis(pin(R(.7,1.15)),.2+i*2.3+R(-.3,.3),fond+R(-.1,.15),R(0,6),1,.45);
    for(let i=0;i<5;i++)mis(rocher(R(.35,.6),C),-.85,1+i*1.3,R(0,6));for(let i=0;i<4;i++)mis(rocher(R(.3,.55),C),19.9,6.6+i*1.2,R(0,6));
    pose(pin(.9),1,2,0,.9);pose(rocher(.34,C),2,5,1);pose(pin(.7),18,1,1,.9);pose(rocher(.3,C),13,1,2);pose(rocher(.36,C),17,8,2);pose(serviette('#2E9C93','#fffaf0'),7,6,.4);pose(F(serviette('#EE8FA8','#fffaf0'),quelquun(3)),8,8,1.3);pose(etoileMer('#E0523C'),12,4,0,1.2);pose(quelquun(1),13,6,.3);pose(bouee(),3,3);
  }else if(id==='jetee'){
    mis(phare(),.4,fond+.1,0,.95);for(let i=0;i<8;i++){mis(poteau(.85),3+i*2.2,fond+.15);if(i<7)fixe.push(corde([3+i*2.2-9.5,H(3,fond)+.5,fond+.15-5.5],[5.2+i*2.2-9.5,H(3,fond)+.5,fond+.15-5.5]))}
    for(let i=0;i<6;i++)mis(casier(),4+i*2.3+R(-.3,.3),fond+.1,R(-.4,.4),1.2);
    pose(casier(),2,2,.4,1.2);pose(F(casier(),at(casier(),.05,.17,.03,.3)),10,4,.2,1.2);pose(petitSeau('#4C8FCB'),16,3,0,1.4);pose(quelquun(1,'#2E6fa0'),3,7,.4);pose(bouee(),10,7,0,1.2);pose(F(poteau(.6),at(bouee(),.0,.2,.1,0,.8)),18,2);pose(quelquun(2),15,8,-.4);
  }else if(id==='dunes'){
    mis(barriere(20),4,fond+.2);mis(barriere(18),9.5,fond+.05);mis(barriere(20),14.6,fond+.25);
    for(let i=0;i<70;i++)herbes.push([R(-1,20),R(-1.35,-.75)]);for(let i=0;i<14;i++)herbes.push([R(-1.05,-.75),R(0,8)]);
    for(const [c,r] of [[0,1],[0,5],[5,3],[5,6],[11,8],[11,1],[17,2],[18,6],[4,1],[17,5]])if(libre(c,r))for(let i=0;i<4;i++)herbes.push([c+R(-.25,.25),r+R(-.25,.25),c,r]);
    pose(quelquun(1),7,1,.2);pose(ballon(),16,6);pose(serviette('#E0523C','#fffaf0'),10,6.6,.3);pose(quelquun(0),18,3,-.3);mis(palmier(),19.3,fond+.1,2.4);
  }else if(id==='port'){
    carte.data.barques.forEach(([c,r]:number[],i:number)=>mis(barque(['#E0523C','#2E9C93','#4C8FCB','#F2B632','#7650A6'][i]),c+.5,r+.5,[.25,-.5,.4,-.3,.6][i],1.12));
    mis(phare(),19,fond+.15,0,.85);for(let i=0;i<11;i++)mis(ch([casier(),balise('#E0523C'),balise('#2E9C93'),casier()]),2+i*1.5,fond+.1+R(-.1,.1),R(0,1),1.25);for(let i=0;i<5;i++)mis(poteau(.8),-.7,1.6+i*2);
    pose(casier(),10,1,.3,1.2);pose(balise('#E0523C'),14,8,0,1.2);pose(quelquun(1,'#2E6fa0'),6,2,.3);pose(quelquun(2),17,7,-.3);pose(F(casier(),at(casier(),0,.17,0,.4)),3,9,0,1.2);pose(balise('#F2B632'),1,1,0,1.1);
  }else{
    const C=['#c98d80','#a4685f','#7a4a48'];for(let i=0;i<14;i++){mis(rocher(R(.35,.75),C),-.5+i*1.5,fond+R(-.1,.1),R(0,6));if(i%2)mis(corail(ch(['#F0705E','#F5A623','#E0559A','#8A62C8'])),-.2+i*1.5,fond+.5,R(0,6),1.2)}
    for(let i=0;i<4;i++)mis(rocher(R(.3,.5),C),19.95,.5+i*1.6,R(0,6));
    [[2,2,'#F0705E'],[5,8,'#E0559A'],[13,6,'#F5A623'],[18,5,'#8A62C8'],[1,8,'#F5A623'],[12,1,'#E0559A']].forEach(([c,r,k]:any)=>pose(corail(k),c,r,R(0,6),1.1));pose(eponge('#F2C14E'),7,2,0,1.2);pose(eponge('#c46ad0'),14,9,0,1.2);pose(etoileMer('#F5A623'),4,4,0,1.3);pose(etoileMer('#E0523C'),11,6,1,1.3);pose(rocher(.3,C),17,1);
  }
  // petits riens dans le sable : coquillages, galets, bois flotté, traces de pas
  for(let i=0;i<95;i++){const c=R(-.9,19.9),q=R(-.6,10.2);if(!libre(c,q))continue;const k=R();mis(k<.4?P(sph(1,7,5),ch(['#fff3e6','#F2A08E','#F6C56A','#e8d9c4']),0,.012,0,[0,0,0],[R(.03,.06),.022,R(.025,.045)]):k<.75?P(ico(R(.025,.06)),ch(['#a89a86','#8f8576','#c4b59c']),0,.01,0,[R(0,3),0,0],[1,.6,1]):k<.85?P(cyl(.014,.02,R(.2,.4),5),'#a58763',0,.015,0,[0,0,PI/2]):P(cone(.05,.14,5),'#E98A5B',0,.015,0,[PI/2,0,0],[1,1,.3]),c,q,R(0,6))}
  for(let i=0;i<7;i++){let c=R(1,18),q=R(0,9),a=R(0,6);for(let k=0;k<7;k++){c+=cos(a)*.2;q+=sin(a)*.2;a+=R(-.3,.3);if(c>-.5&&c<19.5&&q>-.5&&q<10&&libre(c,q))mis(P(sph(1,8,4),new T.Color(carte.data.sable).multiplyScalar(.72).getStyle(),0,0,0,[0,0,0],[.055,.012,.026]),c-sin(a)*(k%2?.05:-.05),q+cos(a)*(k%2?.05:-.05),-a)}}
  // pontons des cases insensibles à la marée
  if(carte.pontons.size){const cs=[...carte.pontons].map((k:any)=>k.split(',').map(Number)),a=Math.min(...cs.map(c=>c[0])),b=Math.max(...cs.map(c=>c[0])),r=cs[0][1];fixe.push(at(planche(b-a+1,.96),(a+b)/2-9.5,.03,r-5.5));for(let c=a;c<=b+1;c+=2){fixe.push(at(poteau(.62),c-.5-9.5,-.12,r+.5-5.5));}}
  return{fixe:F(fixe),mob,herbes};
}
// table d'atelier : pots de peinture, pinceau, réglette, cutter
export const atelier=()=>{const pot=(c:string)=>F(P(cyl(.6,.6,.95,28),'#f3efe6',0,.48,0),P(cyl(.61,.61,.5,28),c,0,.48,0),P(tor(.58,.05,28),'#cfd4d4',0,.96,0,[PI/2,0,0]),P(cyl(.55,.55,.02,28),c,0,.93,0));
  const pinceau=(c:string)=>F(P(cyl(.07,.1,3.2,12),c,0,0,0,[0,0,PI/2]),P(cyl(.1,.1,.5,12),'#cfd4d4',1.8,0,0,[0,0,PI/2]),P(cone(.11,.6,12),'#5a4030',2.3,0,0,[0,0,-PI/2]));
  return F(at(pot('#2E9C93'),12.6,0,-3.4),at(pot('#F2B632'),13.9,0,-2.1,1),at(pot('#EE6650'),12.9,0,-.7,2),at(pinceau('#E0523C'),12.9,.1,2.9,1.2),at(pinceau('#4C8FCB'),13.7,.1,3.4,1.42),
   at(F(P(box(1,.08,6.4,.02),'#f5e3b0',0,.04,0),...Array.from({length:30},(_,i)=>P(box(i%5?.22:.42,.01,.03,.003),'#5a4a3a',i%5?-.38:-.28,.085,-3+i*.2))),-12.9,0,.6,.12),at(F(P(cyl(.45,.38,.9,20),'#e9dcc4',0,.45,0),at(pinceau('#7650A6'),0,0,0)).clone(),-40,0,0),at(rocher(.35,['#d9c3a0','#b99d7c','#8d765e']),-12.6,.2,-3.6),at(rocher(.24,['#d9c3a0','#b99d7c','#8d765e']),-13.3,.1,-3.1),at(palmier(),-13.6,.02,-4.4,0,1))};
