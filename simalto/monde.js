// Terrain sans fin : une suite de morceaux préparés, raccordés sans couture. Unités : mètres, y vers le bas.
{
const N=8192,PX=.5,H=new Float64Array(N),TY=new Uint8Array(N);
const k=G.k,mix=G.mix,hex=G.hex;
const M=window.Monde={GR:21,SAUT:9.45};
let ix=0,y=0,s=0,R,O=[],P=[],libre=0,opt,prochain,der='',vagues=0;
const X=()=>ix*PX;
const pousser=(p,t)=>{y+=p*PX;H[ix&N-1]=y;TY[ix&N-1]=t;ix++};
const seg=(l,p,t=0)=>{const n=Math.max(2,Math.round(l/PX)),a=s;for(let i=1;i<=n;i++){const u=i/n;pousser(a+(p-a)*u*u*(3-2*u),t)}s=p};
const plat=(l,t=0)=>{const n=Math.round(l/PX);for(let i=0;i<n;i++)pousser(s,t)};
const al=(a,b)=>a+(b-a)*R(),ent=(a,b)=>Math.floor(al(a,b+1)),oui=p=>R()<p;
M.h=x=>{const f=x/PX,i=Math.floor(f),u=f-i,a=H[i&N-1],b=H[i+1&N-1];return a+(b-a)*u};
M.t=x=>TY[Math.floor(x/PX+.001)&N-1];
M.p=x=>(M.h(x+.6)-M.h(x-.6))/1.2;
M.bas=x=>M.t(x)===1;
const aj=(t,x,o)=>{const q={t,x,...o};O.push(q);return q};
const piece=(x,y)=>P.push({x,y,f:0});
const ligne=(x,n,d=1.7,h=1.1)=>{for(let i=0;i<n;i++)piece(x+i*d,M.h(x+i*d)-h)};
// arc de pièces : la trajectoire d'un saut fait en x
const arc=(x,v=16,n=8,pas=.11)=>{const th=Math.atan(M.p(x)),vx=v*Math.cos(th)+M.SAUT*Math.sin(th),vy=v*Math.sin(th)-M.SAUT*Math.cos(th),y0=M.h(x)-1;for(let i=1;i<=n;i++){const t=i*pas+.05;piece(x+vx*t,y0+vy*t+M.GR*t*t/2)}};
const U=()=>opt.U(X());
const obst=(x,g=0)=>{if(opt.calme&&oui(.6))return;if(x<libre)return;const u=opt.U(x);let t='rocher';if(!g&&u>.5&&oui(.4))t='jarre';if(g===2)t='feu';aj(t,x,{l:t==='jarre'?.75:t==='feu'?.95:al(.95,1.35),e:t==='jarre'?1.55:t==='feu'?1.05:al(.95,1.25),g:R()});libre=x+30};
const cable=(x0,y0,x1,y1,fl,st,o={})=>aj('cable',x0,{x0,y0,x1,y1,fl,st,f:[],...o});
M.cy=(c,x)=>{const u=(x-c.x0)/(c.x1-c.x0);if(c.pts){const p=c.pts;let i=0;while(i<p.length-4&&p[i+2]<x)i+=2;const w=(x-p[i])/(p[i+2]-p[i]);return p[i+1]+(p[i+3]-p[i+1])*Math.max(0,Math.min(1,w))}return c.y0+(c.y1-c.y0)*u+c.fl*4*u*(1-u)};
const poteau=(x,y)=>aj('poteau',x,{y});
const arbres=(x0,x1,d)=>{const u=opt.U((x0+x1)/2);for(let x=x0+al(0,8);x<x1;x+=al(5,16)/d){if(M.t(x)===1||M.t(x)>2)continue;u<.5?aj('pin',x,{h:al(4.5,10),f:0,g:R()}):oui(.5)?aj('palmier',x,{h:al(4,7.5),g:R()}):oui(.5)?aj('cactus',x,{h:al(1.6,3),g:R()}):aj('touffe',x,{h:al(.8,1.7),g:R()})}};
const portee=(v,p,d)=>{const th=Math.atan(p),vx=v*Math.cos(th)+M.SAUT*Math.sin(th),vy=v*Math.sin(th)-M.SAUT*Math.cos(th);return vx*(-vy+Math.sqrt(vy*vy+2*M.GR*d))/M.GR};
// gouffre : la largeur dépend du saut possible à petite vitesse, sauf s'il y a un câble, un pont ou une paroi
const vide=(l,d)=>{const x0=X(),y0=y,n=Math.round(l/PX);for(let i=0;i<n;i++)pousser(d/l,1);const g=aj('gouffre',x0,{x0,x1:X(),y0,y1:y});s=.12;return g};
const elan=()=>{seg(14,.42);plat(ent(8,16));seg(14,.02);plat(5)};
const panneau=()=>{let x=X()-al(20,34);for(let i=0;i<40&&(M.t(x)===1||M.t(x)>2);i++)x+=1;if(x<X()+6)aj('panneau',x,{})};
const CH={
 depart(){s=.04;plat(20);seg(14,.34);seg(12,.02);seg(12,.36);seg(14,.1);ligne(X()-30,6)},
 collines(){for(let i=ent(2,3);i--;){const a=al(.32,.62),x=X();seg(al(10,16),a);seg(al(9,14),al(-.16,.06));if(oui(.5))arc(X()-2);else if(oui(.55))obst(X()+4);seg(al(8,12),al(.12,.26));if(oui(.3))ligne(x+4,5)}},
 pente(){seg(16,al(.5,.66));plat(al(18,40));const x=X();if(oui(.6))ligne(x-20,8);if(oui(.5))obst(x-4);seg(18,al(.02,.12));arc(X()-1)},
 rochers(){seg(12,.3);const n=ent(2,3+(opt.dif(X())>.4));for(let i=0;i<n;i++){plat(al(24,34));obst(X()-4,1);if(oui(.5))arc(X()-13,15,6)}seg(10,.18);plat(8)},
 glace(){seg(10,.24);const x=X();plat(al(22,40),2);ligne(x+4,9,2.2);seg(12,.34);seg(12,0);arc(X()-1,19,9)},
 guirlande(){seg(12,.34);seg(10,-.04);const x=X(),y0=y;seg(12,al(.4,.52));plat(al(10,22));seg(12,.16);plat(5);const x1=X()-4,a=x+2.5,ya=y0-1.35,yb=Math.max(ya+1,M.h(x1)-al(3,4.6));poteau(a,ya);poteau(x1,yb);cable(a,ya,x1,yb,(x1-a)*.05,'fanion');if(oui(.5))for(let i=2;i<9;i++){const q=a+(x1-a)*i/10;piece(q,M.cy(O[O.length-1],q)-1.1)}libre=X()+14},
 village(){seg(12,.36);seg(12,-.05);const n=ent(2,3)+(opt.dif(X())>.3&&oui(.5)),a=X()+2,ya=y-1.35;poteau(a,ya);let px=a,py=ya;const clo=oui(.35)?ent(0,n-1):-1;
  for(let i=0;i<n;i++){seg(8,i?.2:.5);plat(i?al(8,16):al(6,12));seg(8,.03);const x=X()+1,l=al(8,12),yy=y+.2,hh=i?al(4.2,4.9):Math.min(4.6,yy-py-.4);plat(l+2);const t=yy-hh,e=l*.17,c=aj('chalet',x,{l,yy,hh,cl:clo===i,g:R()});cable(px,py,x-.5,t+1.15,(x-px)*.05,'fanion');cable(x-.5,t+1.15,x+l+.5,t+1.15,0,'toit',{pts:[x-.5,t+1.15,x+e,t,x+l-e,t,x+l+.5,t+1.15],c});if(oui(.7))for(let j=0;j<5;j++)piece(x+e+j*1.3,t-1.1);px=x+l+.5;py=t+1.15}
  seg(8,.22);plat(al(10,18));seg(8,.05);const x1=X()-1,yb=y-1.9;poteau(x1,yb);cable(px,py,x1,yb,(x1-px)*.05,'fanion');libre=X()+16},
 troupeau(){seg(12,.26);plat(12);const x=X(),n=ent(3,5);for(let i=0;i<n;i++)aj('animal',x+i*al(2.6,4.4),{y:0,vx:0,vy:0,c:ent(0,2),ph:R()*6,et:0});plat(20);seg(14,.4);seg(14,.02);plat(10);libre=X()},
 gouffre(){panneau();elan();const d=al(4.5,7.5),L=Math.min(al(15,20+16*opt.dif(X())),portee(12,s,d)*.8),x=X();vide(L,d);arc(x-1.5,16,9);seg(12,.3);plat(16);libre=X()+6},
 gouffreCable(){panneau();elan();const x=X(),y0=y,L=al(26,42);vide(L,al(5,7));const li=U()>.5&&oui(.4);if(li){const a=aj('colonne',x+L*.5,{y:y0+1.6,yb:y0+40});cable(x-2,y0-1.2,x+L*.5-1,y0+1.4,1.2,'liane');cable(x+L*.5+1,y0+1.4,x+L+1.5,y-1.1,1.3,'liane');poteau(x-2,y0-1.2);poteau(x+L+1.5,y-1.1)}else{poteau(x-2.5,y0-1.3);poteau(x+L+3,y-1.7);cable(x-2.5,y0-1.3,x+L+3,y-1.7,L*.05,'fanion')}seg(12,.3);plat(18);libre=X()+6},
 paroi(){panneau();elan();const x=X(),y0=y,dbl=oui(.35),L=dbl?al(40,45):al(26,38),d=al(4,6);vide(L,d);const g=[];if(dbl){g.push([x+2.5,x+L*.42],[x+L*.6,x+L-1])}else g.push([x+2.5,x+L-1.5]);for(const[a,b]of g){aj('paroi',a,{x0:a,x1:b,y0:y0-al(9,12),y1:y0+60,g:R()});for(let i=1;i<6;i++)piece(a+(b-a)*i/6,y0-3.4+Math.pow(i/6-.4,2)*6)}seg(12,.28);plat(18);libre=X()+6},
 pont(){panneau();seg(12,.36);plat(8);seg(12,.06);plat(3);const x=X(),L=al(22,38),y0=y,n=Math.round(L/PX),d=al(1,3);for(let i=1;i<=n;i++){const u=i/n,q=y0+d*u+L*.035*4*u*(1-u);H[ix&N-1]=q;TY[ix&N-1]=4;ix++}y=y0+d;s=.02;aj('pont',x,{x0:x,x1:X(),y0,y1:y,f:[]});for(let i=1;i<8;i++)piece(x+L*i/8,M.h(x+L*i/8)-1.1);plat(4);seg(12,.34);plat(10);libre=X()+4},
 arches(){seg(12,.4);seg(10,0);arc(X()-1);seg(12,.3);for(let i=ent(2,3);i--;){plat(12);aj('arche',X(),{l:al(6,8.5),e:al(7,10),g:R()});plat(12)}seg(12,.1)},
 dunes(){for(let i=2;i--;){seg(al(14,22),al(.5,.72));plat(al(2,8));seg(al(14,20),al(-.3,-.12));if(oui(.65))arc(X()-1,19,10);else if(oui(.4))ligne(X()-14,7);seg(al(10,14),al(.2,.35));if(oui(.45)){plat(12);obst(X()-3)}}},
 ballons(){seg(14,.46);seg(14,-.12);const x=X(),y0=y,n=ent(1,3);arc(x-1,16,5);seg(12,.5);plat(20);seg(12,.24);let px=0,py=0;for(let i=0;i<n;i++){const bx=x+13+i*al(17,21),by=y0+.9+i*1.7;aj('ballon',bx,{y:by,r:al(2.7,3.2),c:ent(0,3),q:0,g:R()*6});if(i&&oui(.7))cable(px+.9,py+8.1,bx-.9,by+8.1,1,'fanion');px=bx;py=by;for(let j=0;j<4;j++)piece(bx+3+j*1.5,by-6.5+Math.abs(j-1.5)*.4);while(X()<bx+16)plat(6)}libre=X()+8},
 tornade(){seg(12,.24);plat(26);const x=X();aj('tornade',x,{g:R(),v:0});for(let i=0;i<14;i++)piece(x+Math.sin(i*.9)*2.2,M.h(x-1)-3-i*1.35);plat(40);seg(12,.34);plat(20);seg(12,.1);libre=X()+10},
 bassin(){seg(12,.4);plat(10);seg(12,0);s=0;const x=X();plat(al(28,46),3);aj('bassin',x,{x0:x,x1:X()});ligne(x+6,9,2.3);seg(8,-.14);arc(X()-1,18,8);seg(12,.34);plat(8)},
 riviere(){seg(12,.2);const x=X();plat(12,3);seg(16,.4,3);plat(al(12,24),3);seg(12,.02,3);aj('riviere',x,{x0:x,x1:X()});ligne(x+8,11,2.3);aj('cascade',X()+al(1,6),{h:al(12,17),g:R()});const x1=X(),L=Math.min(al(15,20),portee(13,.02,6)*.8);if(oui(.6)){aj('chute',x1,{y});vide(L,6);arc(x1-1.5,18,9)}seg(12,.34);plat(14);libre=X()+4},
 lianes(){seg(12,.36);seg(12,-.05);let px=X()+2,py=y-1.35;poteau(px,py);seg(12,.5);for(let i=ent(2,3);i--;){plat(al(14,20));const x=X(),yy=Math.max(py+.6,y-al(3.4,4.6));aj('colonne',x,{y:yy,yb:y+.6});cable(px,py,x,yy,(x-px)*.065,'liane');px=x;py=yy;seg(6,.24)}plat(16);seg(10,.1);if(oui(.5))aj('cascade',X()+6,{h:al(11,16),g:R()});libre=X()+10},
 epave(){seg(12,.4);seg(12,-.04);const x=X()+3,y0=y;seg(12,.42);plat(26);seg(12,.12);plat(8);const l=30,t=y0+.6;aj('epave',x,{l,y:t});cable(x,t+.2,x+l,t+3.4,-.5,'coque');for(let i=0;i<8;i++)piece(x+l+i*1.5,t+2-Math.sin(i/7*3.1)*2.2);libre=X()+12},
 camp(){seg(12,.18);plat(22);const x=X();aj('feu',x,{l:.95,e:1.05,g:R(),camp:1});aj('dormeur',x+5.5,{et:0});arc(x-11,15,6);plat(24);seg(14,.36);plat(20);seg(12,.1);libre=X()},
 guet(){seg(12,.2);plat(20);aj('ruine',X(),{g:R(),guet:1});plat(20);seg(14,.4);plat(16);seg(12,.08);libre=X()},
 cor(){seg(12,.22);plat(18);aj('bonus',X(),{k:'cor',h:1.5});plat(20);for(let i=0;i<9+4*opt.cor;i++)aj("animal",X()+10+i*al(1.4,2.2),{y:0,vx:0,vy:0,c:ent(0,2),ph:R()*6,et:0});plat(36);seg(14,.34);plat(30);seg(12,.14);libre=X()}
};
const POOL={alpages:'collines collines guirlande troupeau pente rochers',foret:'collines pente rochers glace troupeau guirlande',village:'village collines troupeau guirlande village',cretes:'pente glace collines gouffre rochers gouffreCable',ruines:'arches collines guirlande gouffre pente arches',
 dunes:'dunes dunes ballons pente rochers guirlande',canyon:'paroi dunes gouffre tornade pont ballons',cite:'lianes bassin riviere pont dunes lianes gouffreCable'};
for(const a in POOL)POOL[a]=POOL[a].split(' ');
const ZM=['alpages','foret','village','cretes','ruines'],ZD=['dunes','canyon','cite'];
// zone à une distance donnée
M.zone=x=>{const u=opt.U(x),d=Math.max(0,x-opt.x0(x));if(opt.zone&&x<900)return opt.zone;if(u<.5)return ZM[Math.floor(d/750)%5];return d<1250&&opt.voyage?ZD[Math.floor(d/1000)%3]:d<2500&&!opt.voyage?'dunes':ZD[1+Math.floor((d-(opt.voyage?1000:2500))/1000)%2]||'canyon'};
M.neuf=o=>{opt=o;R=o.R;ix=-160;y=-3.2;s=.04;O=M.O=[];P=M.P=[];for(let i=0;i<160;i++)pousser(.04,0);libre=70;der='';prochain={camp:al(2300,2900),cor:al(3600,5200),bonus:al(280,420),epave:al(1500,3000),caisse:al(700,1100)};const x=X();CH.depart();arbres(-70,-9,1);arbres(13,X(),1);M.avancer(220)};
M.avancer=x1=>{let n=0;while(X()<x1&&n++<40){const x0=X(),u=U(),d=opt.dif(x0),z=M.zone(x0);let c;
  if(!opt.calme&&x0>prochain.camp){c=u<.5?'camp':'guet';prochain.camp=x0+al(2300,3000)}
  else if(!opt.calme&&u<.5&&x0>prochain.cor&&opt.cor){c='cor';prochain.cor=x0+al(5000,7500)}
  else if(u>.5&&x0>prochain.epave){c='epave';prochain.epave=x0+al(2600,4500)}
  else{do{c=POOL[z][ent(0,POOL[z].length-1)];if(oui(.05+.22*d)&&x0>1000)c=u<.5?(oui(.6)?'gouffre':'gouffreCable'):['gouffre','pont','paroi','gouffreCable'][ent(0,3)];if(x0<900&&['gouffre','gouffreCable','paroi','pont'].includes(c))c=u<.5?'guirlande':'dunes';if(c==='paroi'&&!opt.planche)c=oui(.5)?'pont':'gouffreCable';if(opt.semer&&opt.semer()&&!/gouffre|pont|paroi/.test(c)&&oui(.45))c='gouffre'}while(c===der&&oui(.8))}
  der=c;CH[c]();arbres(x0,X(),z==='foret'?1.9:z==='village'?.8:z==='cretes'?.35:z==='canyon'?.3:.75);
  if(!opt.calme&&X()>prochain.bonus){prochain.bonus=X()+al(420,900);aj('bonus',X()-3,{k:oui(.5)?'aimant':u<.5?'plume':'fleur',h:1.4})}
  if(!opt.calme&&opt.radio&&u>.5&&X()>prochain.caisse){prochain.caisse=X()+al(700,1300);aj('caisse',X()+20,{y:-9,g:R()})}
 }O.sort((a,b)=>a.x-b.x)};
M.elaguer=x=>{let i=0;while(i<O.length&&O[i].x<x-120)i++;if(i>12)O.splice(0,i);i=0;while(i<P.length&&(P[i].x<x-40||P[i].f>1))i++;if(i>20)P.splice(0,i)};
M.fin=()=>X();M.CH=CH;M.essai={seg,plat,X};

// ---------------------------------------------------------------- dessin
const T=teinte,bl=[255,255,255];
const FAN=['#FFC93C','#2FB59B','#4A90E2','#F27BB5','#FF5A4A'].map(hex);
const OBJ=window.Objets={};
const RX=new Float32Array(260),RY=new Float32Array(260);
// piste : aplat, liseré clair et lignes de relief
M.piste=(x0,x1,yb,ech,T0)=>{const a=Math.floor(x0/PX)-1,b=Math.ceil(x1/PX)+1,kh=k(C.so),kb=k(C.sb),kd=k(mix(C.so,C.sb,.55)),ep=9;
  let deb=a;const morceau=(i0,i1,g,d)=>{if(i1<=i0)return;G.bande();for(let i=i0;i<=i1;i++){const x=i*PX,q=H[i&N-1];G.col(x,q,q+ep,kh,kd)}G.bande();for(let i=i0;i<=i1;i+=2){const x=i*PX,q=H[i&N-1];G.col(x,q+ep-.02,Math.max(yb,q+ep),kd,kb)}if((i1-i0)%2)G.col(i1*PX,H[i1&N-1]+ep-.02,yb,kd,kb);
    const kl=k(mix(C.sb,C.re,.35),.2);for(let l=0;l<4;l++){let n=0;for(let i=i0;i<=i1&&n<258;i+=2){const x=i*PX;RX[n]=x;RY[n]=H[i&N-1]+1.5+l*1.9+l*l*.25+.55*Math.sin(x*.05+l*2.1)+.35*Math.sin(x*.11+l);n++}if(n>1)G.ruban(RX,RY,n,.075,kl)}
    if(g)falaise(i0*PX,H[i0&N-1],yb,1);if(d)falaise(i1*PX,H[i1&N-1],yb,-1);
    const LX=RX.length;for(let i=i0;i<i1;i+=250){let n=0;for(let j=i;j<=Math.min(i1,i+250);j++){RX[n]=j*PX;RY[n]=H[j&N-1]+.05;n++}if(n>1)G.ruban(RX,RY,n,.15,k(C.lis))}};
  let i=a;while(i<=b){while(i<=b&&(TY[i&N-1]===1||TY[i&N-1]===4))i++;const i0=i;while(i<=b&&TY[i&N-1]!==1&&TY[i&N-1]!==4)i++;if(i0<=b)morceau(i0,i-1,i0>a,i<=b)}
  // glace et eau
  for(let i=a;i<b;i++){const t=TY[i&N-1];if(t!==2&&t!==3)continue;let j=i;while(j<b&&TY[j&N-1]===t)j++;if(t===2){let n=0;for(let q=i;q<=j&&n<258;q++){RX[n]=q*PX;RY[n]=H[q&N-1]+.28;n++}G.ruban(RX,RY,n,.55,k(mix(C.eau,bl,.55),.92));for(let q=i+3;q<j-2;q+=7){const x=q*PX;G.fil(x,M.h(x)+.18,x+1.6,M.h(x+1.6)+.4,.07,k(bl,.75))}}
    else{G.bande();const e1=k(mix(C.eau,bl,.25),.95),e2=k(C.eau,.9),pf=2.6;for(let q=i;q<=j;q++){const x=q*PX,bd=Math.min(1,(q-i)/8,(j-q)/8);G.col(x,H[q&N-1]+.06*Math.sin(x*1.7-T0*4),H[q&N-1]+.3+pf*Math.sqrt(Math.max(0,bd)),e1,e2)}for(let q=i+4;q<j-6;q+=5){const x=q*PX+Math.sin(T0*1.3+q)*.8,yy=M.h(x)+.5+hz(q,201)*1.4;G.fil(x,yy,x+1.1+hz(q,202),M.h(x+1.5)-M.h(x)+yy,.07,k(bl,.5))}}
    i=j}};
const falaise=(x,y0,yb,d)=>{const cr=k(mix(C.sb,C.re,.38)),ko=k(mix(C.sb,C.re,.5),.85),k0=k(mix(C.sb,C.re,.5),0);G.quad(x,y0+.1,x,yb,x+d*5.5,yb,x+d*5.5,y0+.1,ko,k0);const n=7,p=3.4;for(let i=0;i<n;i++){const yy=y0+.15+i*p,w=.25+.55*hz(i+Math.round(x*2),203);if(yy>yb)break;G.tri(x+d*.05,yy,x-d*w,yy+p*.55,x+d*.05,yy+p,cr)}};
OBJ.gouffre=(o,v)=>{const ka=k(mix(C.ho,C.re,.6)),kb=k(mix(C.ho,C.re,.95)),yy=Math.max(o.y0,o.y1)+5;let i=0;G.bande();for(let x=o.x0-1;x<=o.x1+1;x+=1){G.col(x,yy+4*br(x*.13,205)+2*br(x*.4,206),v.yb,ka,kb)}if(C.uM>.5)for(let x=o.x0+1;x<o.x1-1;x+=1.9){const s=2+3*hz(Math.round(x),207),q=yy+4*br(x*.13,205)+2*br(x*.4,206)+.6;G.tri(x,q-s,x-s*.24,q,x+s*.24,q,ka);G.tri(x,q-s*.62,x-s*.3,q+.4,x+s*.3,q+.4,ka)}};
// sapin chargé de neige
OBJ.pin=(o,v)=>{const x=o.x,y0=M.h(x)+.35,h=o.h,q=Math.sin(v.T*.9+o.g*9)*.008*(1+3*Wx.vent)+(o.sec||0)*Math.sin(v.T*22)*.02,kt=k(T(mix(C.re,[20,60,84],.25*C.jour))),kn=k(mix(C.so,C.re,.12)),nv=1-(o.f||0)*.75;G.garder();G.dep(x,y0);G.pen(-q);G.rect(-h*.028,-h*.14,h*.056,h*.14,kt);
  const n=5;let yy=-h;for(let i=0;i<n;i++){const l=h*(.075+.047*i),e=h*(.21+.012*i),b=yy+e;G.tri(0,yy,-l*.36,yy+e*.62,l*.36,yy+e*.62,kt);G.quad(-l*.36,yy+e*.62,l*.36,yy+e*.62,l,b,-l,b,kt);G.tri(-l*.5,b-.01,l*.5,b-.01,0,b+h*.02,kt);
    if(nv>.05){G.tri(-l*.02,yy+h*.004,-l*.3*nv-l*.05,yy+e*.62,-l*.02,yy+e*.55,kn);G.quad(-l*.36*nv,yy+e*.62,-l*.02,yy+e*.5,-l*.25,yy+e*.82,-l*.94*nv,b-.02,kn)}yy+=e*.74}
  G.rendre()};
OBJ.palmier=(o,v)=>{palme(o.x,M.h(o.x)+.3,o.h,k(T(mix(C.re,[110,60,40],.3*C.jour))),(o.g-.5)*.5+Math.sin(v.T*.8+o.g*8)*.02*(1+4*Wx.vent))};
OBJ.cactus=(o)=>{const x=o.x,y0=M.h(x)+.2,h=o.h,kk=k(T(mix(C.re,[70,90,60],.45))),w=h*.15;G.trait(x,y0,x,y0-h,w,kk);G.trait(x,y0-h*.42,x-h*.3,y0-h*.42,w*.8,kk);G.trait(x-h*.3,y0-h*.42,x-h*.3,y0-h*.74,w*.8,kk);G.trait(x,y0-h*.35,x+h*.27,y0-h*.35,w*.8,kk);G.trait(x+h*.27,y0-h*.35,x+h*.27,y0-h*.82,w*.8,kk)};
OBJ.touffe=(o,v)=>{const x=o.x,y0=M.h(x)+.15,h=o.h,kk=k(T(mix(C.re,[120,90,40],.3)));for(let j=-4;j<=4;j++)G.tri(x+j*h*.06-.06,y0,x+j*h*.06+.06,y0,x+j*h*.24+Math.sin(v.T*1.4+j+o.g*9)*.04,y0-h*(1-j*j*.035),kk)};
OBJ.rocher=(o)=>{if(o.mort)return;const y0=M.h(o.x)+.28,l=o.l,e=o.e+.28,p=M.p(o.x),d=C.uM>.5,kr=k(T(mix(C.re,d?[52,96,124]:[96,62,92],.3))),kc=k(T(mix(C.re,d?[90,130,158]:[132,88,110],.4)));G.garder();G.dep(o.x,y0);G.poly([-l*1.12,p*-l,-l*.92,-e*.55,-l*.3,-e,l*.42,-e*.9,l*.88,-e*.5,l*1.12,p*l],kr);G.poly([-l*.3,-e,l*.42,-e*.9,l*.88,-e*.5,l*.3,-e*.52],kc);
  if(d)G.poly([-l*.92,-e*.55,-l*.3,-e,l*.42,-e*.9,l*.7,-e*.62,l*.15,-e*.7,-l*.4,-e*.6],k(mix(C.so,bl,.3)));G.rendre()};
OBJ.jarre=(o)=>{if(o.mort)return;const x=o.x,y0=M.h(x)+.05,e=o.e,l=o.l,c=k(T([188,84,46],.4)),q=k(T([255,206,96],.6));G.poly([x-l*.55,y0,x-l*.95,y0-e*.35,x-l*.95,y0-e*.55,x-l*.5,y0-e*.82,x+l*.5,y0-e*.82,x+l*.95,y0-e*.55,x+l*.95,y0-e*.35,x+l*.55,y0],c);G.rect(x-l*.38,y0-e*.93,l*.76,e*.16,c);G.rect(x-l*.52,y0-e,l*1.04,e*.09,k(T([214,108,62],.4)));for(let i=-3;i<=3;i++)G.rect(x+i*l*.25-l*.07,y0-e*.52,l*.14,e*.045,q)};
OBJ.feu=(o,v)=>{if(o.mort)return;const x=o.x,y0=M.h(x),t=v.T,c=k(T([74,44,36],.4));G.halo(x,y0-.8,7.5+.4*Math.sin(t*9),k([255,150,50],.26+.3*C.nuit+.1*C.crep));G.trait(x-.75,y0+.05,x+.7,y0-.22,.3,c);G.trait(x-.7,y0-.22,x+.75,y0+.05,.3,c);
  for(const[w,h,cc,f]of[[.62,1.7,[255,90,31],0],[.42,1.18,[255,165,44],1],[.22,.72,[255,240,160],2]]){const s=Math.sin(t*(8+f*2)+f)*.12,H1=h*(1+.13*Math.sin(t*11+f*2)),kk=k(cc);G.poly([x-w,y0-.2,x-w*.92,y0-H1*.38,x-w*.35+s*.4,y0-H1*.72,x+s,y0-H1,x+w*.45+s*.3,y0-H1*.66,x+w*.95,y0-H1*.34,x+w,y0-.2],kk)}
  for(let i=0;i<7;i++){const q=(t*(.35+.1*(i%3))+i/7)%1;G.disque(x+Math.sin(t*2+i*2)*.5*(1+q),y0-1-q*4.5,.075*(1-q*.6),k([255,205,110],1-q),undefined,16)}};
OBJ.poteau=(o)=>{const c=k(T(mix(C.re,[40,30,60],.35)));G.trait(o.x,M.h(o.x)+.4,o.x,o.y,.17,c);if(M.t(o.x)===1)G.fil(o.x,o.y,o.x,o.y+40,.17,c);G.disque(o.x,o.y-.05,.15,k(T([255,201,60],.7)))};
OBJ.colonne=(o)=>{const c=k(T(mix(C.re,[68,28,70],.3))),c2=k(T(mix(C.re,[130,58,96],.5))),yb=o.yb;G.rect(o.x-.85,o.y+.6,1.7,yb-o.y,c);G.rect(o.x+.35,o.y+.6,.5,yb-o.y,c2);G.rect(o.x-1.5,o.y-.2,3,1,c)};
OBJ.chalet=(o,v)=>{const x=o.x,l=o.l,y0=o.yy,h=o.hh,t=y0-h,mu=k(T(mix(C.re,[74,52,70],.55))),mo=k(T(mix(C.re,[50,34,56],.6))),ne=k(mix(C.so,bl,.35)),bo=k(T([66,30,44],.2));
  const al2=Math.max(0,Math.min(1,(C.nuit+C.crep*.9-.12)*1.6-o.g*.35));
  if(o.cl){const cx=x+l*.72;G.rect(cx-1.1,t-5.2,2.2,6,mu);G.rect(cx-1.1,t-5.2,.8,6,mo);G.tri(cx-1.7,t-5.1,cx+1.7,t-5.1,cx,t-8.4,ne);G.rect(cx-.42,t-4.3,.84,1.3,k(mix([255,214,110],C.re,1-al2*.9)))}
  if(al2>.05)G.halo(x+l*.5,y0-h*.4,l*.85,k([255,176,70],.34*al2));
  G.rect(x+l*.76,t-1.25,.75,1.8,mo);if(v.T)for(let i=0;i<4;i++){const q=(v.T*.16+i/4+o.g)%1;G.disque(x+l*.8+q*3.2*(1+Wx.vent),t-1.5-q*4,.3+q*.8,k(mix(C.ho,bl,.3),.24*(1-q)))}
  G.rect(x+.5,t+1,l-1,h-.9,mu);G.rect(x+.5,t+1,l*.2,h-.9,mo);
  G.poly([x-.55,t+1.25,x+l*.17,t+.05,x+l*.83,t+.05,x+l+.55,t+1.25,x+l+.4,t+1.5,x-.4,t+1.5],bo);G.poly([x-.6,t+1.2,x+l*.17,t-.12,x+l*.83,t-.12,x+l+.6,t+1.2],ne);for(let i=0;i<5;i++)G.disque(x+l*(.08+i*.21),t+1.15,l*.11,ne,.28,4);
  const n=Math.max(2,Math.round(l/3.2));for(let i=0;i<n;i++){const X=x+l*(.27+.58*(i+.5)/n)-.36,Y=t+2.25,kk=k(mix(mix(C.re,[30,24,46],.5),[255,214,110],Math.max(.12,Math.min(1,al2*1.6-i*.2))));G.rect(X,Y,.72,1,kk);G.disque(X+.36,Y,.36,kk);G.rect(X+.32,Y-.34,.08,1.34,mu)}};
OBJ.cable=(o,v)=>{if(o.st==='toit'||o.st==='coque')return;const li=o.st==='liane',n=16,q=v.J&&v.J.c===o?v.J.x:null,ca=o.casse;
  const yy=x=>{let r=M.cy(o,x);if(q!==null){const d=Math.abs(x-q)/((o.x1-o.x0)*.5);if(d<1)r+=.32*(1-d)*(1-d)*(li?2:1)*Math.min(1,(x-o.x0)*.4,(o.x1-x)*.4)}if(ca){const m=ca.x,d=x<m?(x-o.x0)/(m-o.x0):(o.x1-x)/(o.x1-m);r+=Math.max(0,d)*d*Math.min(9,ca.t*ca.t*14)}else r+=Math.sin(v.T*1.3+x*.3)*.035*(1+3*Wx.vent);return r};
  const part=(a,b)=>{let m=0;for(let i=0;i<=n;i++){RX[m]=a+(b-a)*i/n;RY[m]=yy(RX[m]);m++}G.ruban(RX,RY,m,li?.2:.085,k(T(li?[62,142,88]:mix(C.re,[52,34,72],.4),.35)))};if(ca){part(o.x0,ca.x-.1);part(ca.x+.1,o.x1)}else part(o.x0,o.x1);
  const L=o.x1-o.x0,nb=Math.floor(L/(li?1.15:1.5));for(let i=1;i<nb;i++){if(o.f[i])continue;const x=o.x0+L*i/nb,y0=yy(x),w=Math.sin(v.T*3+i*1.3)*.09*(1+3*Wx.vent);if(li)G.disque(x+w,y0+.42,.14,k(T(i%3?[74,172,104]:[255,138,170],.5)),.36);else G.tri(x-.24,y0+.02,x+.24,y0+.02,x+w*1.6,y0+.66,k(T(FAN[i%5],.7)))}};
OBJ.panneau=(o)=>{const x=o.x,y0=M.h(x),n=k([44,36,40]),j=k(T([255,201,60],.9));G.trait(x,y0+.3,x,y0-2.2,.17,k(T([48,40,62],.2)));G.trait(x-.72,y0-2.1,x+.72,y0-2.1,.24,n);G.trait(x-.72,y0-2.1,x,y0-3.35,.24,n);G.trait(x+.72,y0-2.1,x,y0-3.35,.24,n);G.tri(x-.72,y0-2.1,x+.72,y0-2.1,x,y0-3.35,j);G.fil(x,y0-2.92,x,y0-2.5,.13,n);G.disque(x,y0-2.3,.08,n)};
const BAL=[['#E8473F','#FFD05A','#FFF0D0'],['#2A8C9C','#FFDF9C','#E9683E'],['#6B4FA8','#FFC1D8','#FFF0D0'],['#D9742B','#FFE9B8','#9C2F4F']].map(q=>q.map(hex));
OBJ.ballon=(x,y,r,c,o=1,q=0,lu=0)=>{const P=BAL[c%4],l=C.li,t=(p)=>{let z=T(p,.55);if(lu)z=mix(z,[255,214,130],lu*.35);return k(z,o)},sx=1+q*.22,sy=1-q*.3;G.garder();G.dep(x,y);G.ech(r*sx,r*sy);
  const L=[[1,0],[.77,1],[.53,2],[.28,0],[.08,1]];for(const[w,i]of L){const p=[];for(let a=0;a<=12;a++){const u=a/12*Math.PI*.78,yy=-Math.cos(u);p.push(w*Math.sin(u),yy)}const n=p.length/2;const Z=p.slice();for(let a=n-1;a>=0;a--)Z.push(-p[2*a],p[2*a+1]);G.poly(Z,t(P[i]))}
  G.poly([-.63,.76,.63,.76,.36,1.42,-.36,1.42],t(P[1]));G.disque(-.42,-.4,.13,k(bl,.25*o),.34);const f=k(T([84,46,36],.2),o);G.fil(-.24,1.42,-.17,1.82,.035,f);G.fil(.24,1.42,.17,1.82,.035,f);G.rect(-.23,1.8,.46,.34,k(T([128,78,46],.3),o));G.rendre()};
OBJ.ballonG=(o,v)=>{const lu=C.nuit*(.55+.45*Math.sin(v.T*2.2+o.g)),yy=o.y+Math.sin(v.T*.9+o.g)*.14+(o.q>0?o.q*.5:0);if(lu>.05)G.halo(o.x,yy+3,o.r*2.4,k([255,180,80],.3*lu));OBJ.ballon(o.x,yy+o.r,o.r,o.c,1,o.q*Math.cos((1-o.q)*16),lu)};
OBJ.tornade=(o,v)=>{const y0=M.h(o.x)+.4,n=17,c=mix(C.so,C.sb,.45);for(let i=0;i<n;i++){const u=i/(n-1),yy=y0-u*24,w=.7+u*u*5.2+u*1.3,a=v.T*(7-u*2.6)+i*.55,x=o.x+Math.sin(v.T*1.1+u*3)*u*1.6;G.disque(x+Math.cos(a)*w*.13,yy,w,k(mix(c,C.so,(Math.sin(a)+1)*.35),.3),.55+u*.55,2);G.trait(x-w*.7*Math.cos(a),yy+.2,x+w*.45*Math.sin(a+1),yy-.15,.12,k(mix(C.so,bl,.4),.4))}for(let i=0;i<9;i++){const a=v.T*3+i*.7;G.disque(o.x+Math.cos(a)*(1.2+i*.28),y0-.2-(i%3)*.4,.3+.12*(i%3),k(c,.4),undefined,8)}};
OBJ.paroi=(o,v)=>{const{x0:a,x1:b,y0:t}=o,yb=v.yb+2,l=b-a,c=mix(T([188,112,72],.35),C.re,.22),k1=k(c),k2=k(mix(c,C.re,.3)),cl=k(mix(c,[255,232,200],.16),.8);G.poly([a+l*.06,t+2.6,a+l*.35,t+.7,a+l*.64,t+1.4,a+l*.92,t,b,t+3.4,b+.3,yb,a-.8,yb,a-.1,t+5],k1,k2);for(let i=0;i<7;i++){const yy=t+5+i*4.6+hz(i,211)*1.5;let n=0;for(let j=0;j<=14;j++){RX[n]=a+.05+(l-.1)*j/14;RY[n]=yy+.35*Math.sin(j*.7+i*2);n++}G.ruban(RX,RY,n,.55+hz(i,212)*.5,cl)}G.quad(b-l*.14,t+2.4,b,t+3.4,b+.3,yb,b-l*.1,yb,k(C.re,.13));
  if(o.tr&&o.tr.length>3){const n=Math.min(250,o.tr.length/2);for(let i=0;i<n;i++){RX[i]=o.tr[2*i];RY[i]=o.tr[2*i+1]}G.ruban(RX,RY,n,u=>.06+.12*u,k([255,238,204],.85))}};
OBJ.pont=(o,v)=>{const c=k(T([92,58,46],.25)),d=k(T([124,82,60],.25)),L=o.x1-o.x0,n=Math.floor(L/.95),w=Math.sin(v.T*1.1)*.04;let m=0;for(let i=0;i<=16;i++){RX[m]=o.x0+L*i/16;RY[m]=M.h(RX[m])-1.25+w;m++}G.ruban(RX,RY,m,.08,c);for(let i=0;i<=n;i++){const x=o.x0+L*(i+.5)/(n+1),y0=M.h(x)+.12,f=o.f[i];if(i%3===0&&!f)G.fil(x,y0,x,y0-1.35,.06,c);if(f){const t=f.t;if(t<2.2){G.garder();G.dep(x+f.vx*t,y0+t*t*9);G.tour(t*f.r);G.rect(-.42,-.09,.84,.2,d);G.rendre()}}else G.rect(x-.42,y0-.1,.84,.2,i%2?d:c)}for(const x of[o.x0-.2,o.x1+.2])G.trait(x,M.h(x)+.5,x,M.h(x)-1.55,.26,c)};
OBJ.arche=(o,v)=>{const x=o.x,y0=M.h(x)+.4,l=o.l/2,e=o.e,c=k(T(mix(C.re,C.ho,.24+.4*Wx.brume))),c2=k(T(mix(C.re,C.ho,.36+.4*Wx.brume))),ep=1.5;G.rect(x-l-ep,y0-e,ep,e+1,c);G.rect(x+l,y0-e,ep,e+1,c);G.rect(x-l-ep,y0-e,ep*.35,e+1,c2);G.rect(x+l,y0-e,ep*.35,e+1,c2);for(let i=0;i<12;i++){const a=Math.PI*(1+i/12),b=Math.PI*(1+(i+1)/12),f=(A,r)=>[x+r*Math.cos(A),y0-e+r*Math.sin(A)*.92];const[p,q]=f(a,l+ep),[r,s]=f(b,l+ep),[t,u]=f(b,l),[w,z]=f(a,l);G.quad(p,q,r,s,t,u,w,z,i%2?c:c2)}
  if(C.uM>.5)for(let i=2;i<10;i++){const a=Math.PI*(1+i/12),b=Math.PI*(1+(i+1)/12),r1=l+ep+.05,r2=r1-.45*Math.sin((i-1.5)/9*Math.PI);G.quad(x+r1*Math.cos(a),y0-e+r1*Math.sin(a)*.92,x+r1*Math.cos(b),y0-e+r1*Math.sin(b)*.92,x+r2*Math.cos(b),y0-e+r2*Math.sin(b)*.92,x+r2*Math.cos(a),y0-e+r2*Math.sin(a)*.92,k(mix(C.so,bl,.3)))}};
OBJ.cascade=(o,v)=>{const x=o.x+4,y0=M.h(o.x+5)+1,h=o.h,bb=v.yb-y0+h+2,c=k(T(mix(C.re,[66,26,70],.35))),e=mix(C.eau,bl,.15);G.rect(x-1,y0-h,3,bb,c);G.rect(x-3.2,y0-h*.86,3,bb,c);G.rect(x+7,y0-h,6,bb,c);G.rect(x+13,y0-h*.8,4,bb,c);G.rect(x+1,y0-1,7,bb,c);G.rect(x+1.6,y0-h+.1,5.6,h,k(e,.96),k(mix(e,bl,.2),.96));for(let i=0;i<14;i++){const q=(v.T*(.55+.4*hz(i,221))+hz(i,222))%1,X=x+2+4.8*hz(i,223);G.fil(X,y0-h+q*h*.85,X,y0-h+q*h*.85+1.7,.11,k(bl,.6))}for(let i=0;i<9;i++){const q=(v.T*.8+i/9)%1;G.disque(x+1.5+5.6*hz(i,224),y0-.4-q*1.5,.5+q*.9,k(bl,.42*(1-q)))}};
OBJ.chute=(o,v)=>{const c=mix(C.eau,bl,.2);G.bande();for(let i=0;i<=10;i++){const u=i/10;G.col(o.x+u*3.2,o.y+u*u*10-.1,o.y+u*u*10+3+u*22,k(c,.9*(1-u*.75)),k(c,0))}for(let i=0;i<8;i++){const q=(v.T*1.2+i/8)%1;G.trait(o.x+q*3,o.y+q*q*10+.3+hz(i,225),o.x+q*3+.6,o.y+q*q*10+2,.1,k(bl,.6*(1-q)))}};
OBJ.bassin=(o,v)=>{if(C.nuit>.1){const x=(o.x0+o.x1)/2+4,y0=M.h(x);for(let i=0;i<7;i++){const w=2.6*(1-i*.08)*(.7+.3*Math.sin(v.T*2+i));G.fil(x-w/2,y0+.5+i*.33,x+w/2,y0+.5+i*.33,.12,k([240,240,255],.6*C.nuit))}}};
OBJ.epave=(o)=>{const x=o.x,t=o.y,l=o.l,c=k(T(mix(C.re,[92,52,44],.5))),d=k(T(mix(C.re,[62,34,42],.6))),b=k(T(mix(C.re,[140,90,64],.5)));G.poly([x-.6,t,x+l*.5,t+1.1,x+l+.4,t+3.2,x+l*.9,t+9,x+l*.6,t+12,x+l*.12,t+11,x+l*.03,t+6],c,d);G.poly([x-.6,t,x+l*.5,t+1.1,x+l+.4,t+3.2,x+l+.2,t+3.9,x+l*.5,t+1.8,x-.5,t+.7],b);for(let i=0;i<5;i++)G.fil(x+l*(.1+i*.17),t+2.2+i*.4,x+l*(.13+i*.17),t+9+i*.2,.16,d);G.trait(x+l*.42,t+1.4,x+l*.34,t-8,.42,c,.22);G.trait(x+l*.27,t-5.6,x+l*.46,t-6.4,.2,c);G.poly([x+l*.355,t-7,x+l*.47,t-5.6,x+l*.45,t-2.6,x+l*.385,t-1.8],k(T(mix([236,214,180],C.ho,.3),.1),.85))};
OBJ.ruine=(o)=>{const x=o.x,y0=M.h(x)+.4,c=k(T(mix(C.re,[100,50,90],.3))),d=k(T(mix(C.re,[140,80,110],.45)));for(const[a,h]of[[-3,4.6],[-.6,5.4],[2,3.2]]){G.rect(x+a,y0-h,1.05,h+.4,c);G.rect(x+a+.7,y0-h,.35,h+.4,d)}G.rect(x-3.5,y0-5.6,4.4,.8,c)};
OBJ.dormeur=(o,v)=>{if(o.et)return;Perso.ancien(o.x,M.h(o.x),0,v.T,0)};
OBJ.riviere=()=>{};
OBJ.bonus=(o,v)=>{if(o.pris)return;const y0=M.h(o.x)-o.h+Math.sin(v.T*2.4+o.x)*.16;G.halo(o.x,y0,1.9,k([255,240,190],.4));OBJ.icone(o.k,o.x,y0,.62)};
OBJ.caisse=(o,v)=>{if(o.pris)return;const y0=o.Y===undefined?M.h(o.x)-9:o.Y,x=o.x+Math.sin(v.T*1.4+o.g*6)*.5;if(!o.sol){for(let i=0;i<5;i++){const a=Math.PI*(1+i/5),b=Math.PI*(1+(i+1)/5);G.tri(x,y0-2,x+1.7*Math.cos(a),y0-2+1.4*Math.sin(a),x+1.7*Math.cos(b),y0-2+1.4*Math.sin(b),k(T(i%2?[255,240,214]:[232,71,63],.7)))}G.fil(x-1.6,y0-2,x-.4,y0-.5,.05,k(T([90,60,60])));G.fil(x+1.6,y0-2,x+.4,y0-.5,.05,k(T([90,60,60])))}G.rect(x-.55,y0-.6,1.1,1,k(T([160,100,56],.5)));G.rect(x-.55,y0-.2,1.1,.16,k(T([255,201,60],.7)));G.rect(x-.08,y0-.6,.16,1,k(T([255,201,60],.7)))};
OBJ.icone=(n,x,y,r)=>{const K=(c,o=1)=>k(hex(c),o);G.disque(x,y,r*1.12,K('#FFFFFF'));G.disque(x,y,r,K({aimant:'#E8473F',plume:'#4A90E2',fleur:'#F27BB5',cor:'#E9983E'}[n]||'#2FB59B'));const w=K('#FFFFFF');
  if(n==='aimant'){for(let i=0;i<8;i++){const a=Math.PI*i/8,b=Math.PI*(i+1)/8;G.trait(x+r*.38*Math.cos(a),y+r*.38*Math.sin(a),x+r*.38*Math.cos(b),y+r*.38*Math.sin(b),r*.25,w)}G.rect(x-r*.505,y-r*.45,r*.25,r*.45,w);G.rect(x+r*.255,y-r*.45,r*.25,r*.45,w);G.rect(x-r*.505,y-r*.5,r*.25,r*.18,K('#1F2540'));G.rect(x+r*.255,y-r*.5,r*.25,r*.18,K('#1F2540'))}
  else if(n==='plume'){G.poly([x-r*.42,y+r*.42,x-r*.38,y-r*.02,x+r*.08,y-r*.5,x+r*.5,y-r*.52,x+r*.44,y-r*.1,x+r*.02,y+r*.32],w);G.fil(x-r*.55,y+r*.58,x+r*.3,y-r*.32,r*.08,K('#4A90E2'))}
  else if(n==='fleur'){for(let i=0;i<5;i++){const a=i*1.2566-1.57;G.disque(x+r*.36*Math.cos(a),y+r*.36*Math.sin(a),r*.24,w)}G.disque(x,y,r*.2,K('#FFC93C'))}
  else{G.poly([x-r*.55,y+r*.1,x-r*.45,y+r*.28,x+r*.1,y+r*.32,x+r*.5,y+r*.5,x+r*.56,y-r*.4,x+r*.1,y-r*.02],w)}};
M.pieces=(x0,x1,v)=>{const jo=k([255,201,50]),br2=k([200,138,20]),cl=k([255,240,160]);for(const p of P){if(p.x<x0||p.f>1)continue;if(p.x>x1+30)break;if(p.f){const q=p.f;G.disque(p.x,p.y-q*1.2,.42*(1-q)+.1,k([255,240,160],1-q));continue}const w=.12+.3*Math.abs(Math.cos(v.T*2.2+p.x*.18));G.disque(p.x+.05,p.y+.05,w,br2,.42,4);G.disque(p.x,p.y,w,jo,.4,4);G.disque(p.x-w*.18,p.y-.04,w*.42,cl,.22,8)}};
const ARR=['gouffre','cascade','arche','ruine','epave','paroi','pin','palmier','touffe','colonne'];
const dedans=(o,x0,x1)=>{const a=o.x0!==undefined?o.x0:o.x-12,b=o.x1!==undefined?o.x1:o.x+(o.l||0)+16;return b>x0&&a<x1};
M.dessine=(plan,x0,x1,v)=>{C.uM=1-Ciel.U;for(const o of O){if(o.x>x1+20)break;if(!dedans(o,x0,x1))continue;
  const p=o.t==='gouffre'?0:o.t==='paroi'||o.t==='cascade'?1:ARR.includes(o.t)?2:o.t==='chalet'?3:o.t==='animal'?9:5;if(p!==plan)continue;const f=o.t==='ballon'?OBJ.ballonG:OBJ[o.t];f&&f(o,v)}};
}
