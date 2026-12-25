// Moteur de jeu : défilement calé sur l'horloge, tuiles, jugements, rendu canvas.
{
const cv=document.getElementById('scene');
let W=0,H=0,X0=0,D=1;                       // zone de jeu : largeur, hauteur, décalage gauche, densité
const FONDS=[['#8FE3FF','#3AA0FF'],['#2B6BFF','#141A7A'],['#FF5FB0','#5A1FC4'],['#FFCF4A','#E2541B']];
const PEAUX={ebene:['#34344A','#05050A'],marine:['#2d4a9a','#081338'],prune:['#7a2f86','#25072e'],foret:['#1f7a5c','#04271c'],rubis:['#a8324c','#33060f']};
const VIT=[1,1.05,1.1,1.25,1.35,1.45],VITA=[1,1,1,1.08,1.12,1.16];
const J={fini:null};let P=null,raf=0,t0=0;   // P : partie en cours
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,alea=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const lisse=t=>t*t*(3-2*t);
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
let IM={};
const nuance=(x,h,a,b)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(.62,b);q.addColorStop(1,b);return q};
function preparer(force){
  const w=innerWidth,h=innerHeight,cle=[w,h,S.r.peau].join();resolution();if(!force&&IM.cle===cle&&R.pret)return;
  H=h;W=Math.min(w,h*.68);X0=(w-W)/2;const cw=W/4,rh=H/4;D=Math.min(3,Math.max(1.5,devicePixelRatio||1),620/rh);
  const cols=PEAUX[S.r.peau]||PEAUX.ebene,rn=Math.min(11,cw*.11);IM={cw,rh,cle,rn,peau:[R.coul(cols[0]),R.coul(cols[1])]};
  R.planche(zone=>{
    const rond=(n,f)=>zone(n,128,128,1,x=>{const q=x.createRadialGradient(64,64,0,64,64,64);f(q);x.fillStyle=q;x.fillRect(0,0,128,128)});
    const tuile=(n,a,b,extra)=>zone(n,cw+12,rh+16,D,x=>{x.shadowColor='rgba(4,6,40,.38)';x.shadowBlur=7*D;x.shadowOffsetY=3*D;x.fillStyle=nuance(x,rh,a,b);rr(x,7.5,6.5,cw-3,rh-3,rn);x.fill();x.shadowColor='transparent';x.fillStyle='rgba(255,255,255,.22)';rr(x,6+cw*.1,5+rh*.035,cw*.8,Math.max(4,rh*.028),4);x.fill();extra&&extra(x)});
    tuile('noire',cols[0],cols[1]);
    tuile('bleue','#59D6FF','#1668FF',x=>{x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=cw*.05;x.lineCap='round';const a=6+cw*.44,b=5+rh*.6;x.beginPath();x.ellipse(a,b,cw*.12,cw*.095,-.4,0,7);x.fill();x.beginPath();x.moveTo(a+cw*.1,b-2);x.lineTo(a+cw*.1,b-cw*.5);x.quadraticCurveTo(a+cw*.3,b-cw*.38,a+cw*.27,b-cw*.14);x.stroke()});
    tuile('depart','#59D6FF','#1668FF',x=>{x.fillStyle='#fff';x.font=`800 ${cw*.19}px Montserrat,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('DÉPART',6+cw/2,5+rh/2)});
    tuile('faute','#ff5a6c','#c3172c',x=>{x.strokeStyle='#fff';x.lineWidth=cw*.09;x.lineCap='round';const a=6+cw/2,b=5+rh/2,s=cw*.17;x.beginPath();x.moveTo(a-s,b-s);x.lineTo(a+s,b+s);x.moveTo(a+s,b-s);x.lineTo(a-s,b+s);x.stroke()});
    R.lettres();
    zone('coin',64,64,1,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,31.3,0,7);x.fill()});
    zone('disque',64,64,1,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,30.5,0,7);x.fill()});
    zone('bord',8,64,1,x=>{x.fillStyle='#fff';x.fillRect(-2,1.5,14,61)});
    zone('anneau',128,128,1,x=>{x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();x.arc(64,64,56,0,7);x.stroke()});
    rond('halo',q=>{q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.3,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)')});
    rond('bulle',q=>{q.addColorStop(0,'rgba(255,255,255,.5)');q.addColorStop(.75,'rgba(255,255,255,.34)');q.addColorStop(1,'rgba(255,255,255,0)')});
    zone('flamme',64,112,1,x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(3,96);x.bezierCurveTo(2,56,26,56,34,2);x.bezierCurveTo(44,44,62,56,61,96);x.quadraticCurveTo(32,124,3,96);x.fill()});
    const et=(x,c,r,y)=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.47:r;x.lineTo(c+q*Math.cos(a),y+q*Math.sin(a))}x.closePath()},co=(x,c,r,y)=>{x.beginPath();for(const[a,b]of[[-1,.75],[-1,-.45],[-.48,.08],[0,-.85],[.48,.08],[1,-.45],[1,.75]])x.lineTo(c+a*r,y+b*r);x.closePath()};
    for(const[n,f]of[['etoile',et],['couronne',co]]){for(const[k,a,b,s]of[['1','#FFD65A','#FFB81E','#a85f00'],['0','#eef2ff','#dfe6ff','#2c3c9c']])zone(n+k,64,64,1.25,x=>{f(x,32,26,33);const q=x.createLinearGradient(0,6,0,58);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.strokeStyle=s;x.lineWidth=4.6;x.lineJoin='round';x.fill();x.stroke()});
      zone(n+'G',64,64,3.4,x=>{f(x,32,28,33);const q=x.createLinearGradient(0,4,0,60);q.addColorStop(0,'#FFE98F');q.addColorStop(1,'#FFB81E');x.fillStyle=q;x.strokeStyle='#8f4c00';x.lineWidth=2.4;x.lineJoin='round';x.fill();x.stroke()})}
  })}
// définition de l'écran de jeu : elle baisse d'elle-même si le téléphone peine
const NIV=[3,2.5,2,1.5];let niv=0;const resolution=()=>R.taille(innerWidth,innerHeight,Math.min(devicePixelRatio||1,NIV[niv]));R.refaire=()=>preparer(1);
// --- décor
const FC=FONDS.map(f=>f.map(R.coul)),BLANC=[255,255,255],NUIT=[8,12,60];
const BUL=[...Array(32)].map(()=>({x:alea(),y:alea(),r:alea(1.2,4.2),v:alea(.012,.05)})),GRO=[...Array(4)].map(()=>({x:alea(),y:alea(),r:alea(.16,.34),v:alea(.004,.012),p:alea(6.28)}));let tD=0;
function decor(dt,a,b,m,pouls,vite){
  const w=innerWidth,h=innerHeight;tD+=dt;R.rect(0,0,w,h,FC[a][0],1,FC[a][1]);if(m>0)R.rect(0,0,w,h,FC[b][0],m,FC[b][1]);
  for(const o of GRO){o.y-=o.v*dt*(1+vite*2);if(o.y<-o.r)o.y=1+o.r;const r=o.r*h*.5*(1+pouls*.12);R.im('bulle',(o.x+Math.sin(o.p+tD/6)*.04)*w-r,o.y*h-r,r*2,r*2,.42)}
  for(const o of BUL){o.y-=o.v*dt*(1+vite*5);if(o.y<-.02){o.y=1.02;o.x=alea()}const l=o.r*(1-vite*.4),e=vite>.05?o.r*(1+vite*9):o.r;R.im('disque',o.x*w-l,o.y*h-e,l*2,e*2,.55)}}
function menu(dt){if(!R.debut())return;decor(dt,1,1,0,0,0);R.fin()}
// --- partie
function nouvelleCharte(o){return Charte.charter(o.m.id,o.n||0,{v:o.v,rt:o.m.rt,...o.opt})}
function plateau(i,o){return{i,vives:[],pj:0,lap:0,score:0,serie:0,serieMax:0,parfaits:0,tuiles:0,ratio:1,fini:false,mot:null,halos:[],part:[],doigts:new Map(),faute:null,o}}
function lancer(o){
  // o : {m, mode:'classique'|'epreuve'|'duel'|'groupe', opt, mult}
  Son.taire(.25);o.v=o.v||Charte.vitesse(o.m,o.n||0);const ch=nouvelleCharte(o),n=o.mode==='duel'?2:1;
  P={o,m:o.m,ch,mode:o.mode||'classique',etat:'attente',pos:0,vue:0,v0:o.v*(o.mult||1),v:0,vc:1,pal:0,fondA:0,fondB:0,fondM:0,pls:[...Array(n)].map((_,i)=>plateau(i,o)),file:[],fond:window.Fond(o.m),reprises:0,secousse:0,gris:0,flash:0,rayons:0,msg:null,conf:[],vite:0,pouls:0,prochainBat:0,tFaute:0,dep:1+(Math.random()*2|0),t:0,marques:[],audio:null,joues:new Set(),pieces:0,xp:0,gagnes:[]};
  P.v=P.v0;const T=P.ch.rangs,c=P.ch.coupes;P.seuils=[c[0],c[1],T,T+c[0],T+c[1],2*T];
  if(o.m.son)P.audio={b:o.m.son,s:null,off:o.m.deb||0};
  for(const p of P.pls)remplir(p);
  document.body.dataset.jeu='1';J.hud&&J.hud(P);boucle()}
const rangeeDe=(k,g)=>1+k*P.ch.rangs+g.r;   // la rangée 0 porte la tuile Départ
function remplir(p){const G=P.ch.groupes;
  for(;;){const q=G[p.pj],r=1+p.lap*P.ch.rangs+q.r;if(r>P.pos+7)break;const mir=p.lap%2?c=>3-c:c=>c,b={k:q.k,r,L:q.L||1,q,lap:p.lap,id:p.lap*1e5+p.pj,et:0,t:0,n:q.n};
    if(q.k==='d')b.cs=q.cs.map(c=>({c:mir(c),ok:0}));else if(q.k!=='r')b.c=mir(q.c);
    if(q.k==='g')b.c2=mir(q.c2);
    if(q.k==='r'){b.n=q.n+(p.lap>0?2:0);b.n0=b.n}
    if(q.k==='a')b.bl=q.bleues.map((x,i)=>({r:1+p.lap*P.ch.rangs+x.r,c:mir(x.c),notes:x.notes,ok:0,i}));
    p.vives.push(b);if(++p.pj>=G.length){p.pj=0;p.lap++}}}
const bas=b=>b.k==='l'||b.k==='g'||b.k==='a'?b.r+b.L-1:b.k==='r'?b.r+2:b.r;
// --- sons des tuiles
const L0=()=>S.r.cal/1000;
const heure=r=>Son.t+(r-P.pos)/P.v-L0();
function sonner(n,t,b,parfait,col){
  if(P.m.son)return;                      // chanson enregistrée : elle joue déjà
  const cle=(b.lap||0)+':'+n.t+':'+n.p;if(P.mode==='duel'){if(P.joues.has(cle))return;P.joues.add(cle);if(P.joues.size>400)P.joues=new Set([...P.joues].slice(-150))}
  const dur=n.d/24/P.v,groupe=P.mode==='groupe',ins=n.m?(groupe?['piano','harpe','boite','guitare'][col??0]:P.m.ins):P.m.acc;
  const w=Son.note(ins,n.p,t,n.v*(parfait&&n.m?1.06:1),ins==='pizz'?.5:dur,{doux:!n.m});
  if(parfait&&n.m&&n.p<92&&P.pls[0].serie>=8)Son.note('celesta',Math.min(98,n.p+12),t,.1+Math.min(.1,P.pls[0].serie/900),.7,{fond:1});
  return w}
function jouerTuile(b,notes,r,parfait,col){       // tout de suite pour la 1re, calé sur la grille pour la suite
  const R=[];if(!notes.length)return R;const now=Son.t,base=notes[0].t,ecart=Math.max(-.5,Math.min(1,P.pos-r)),dec=notes[0].t/24-(notes[0].r);
  for(const n of notes){const off=n.t/24-notes[0].r-(dec<.55?dec:0);
    if(off<1){R.push(sonner(n,now+Math.max(0,off)*Math.min(1.15,Math.max(.6,1-ecart*.35))/P.v,b,parfait,col))}
    else P.file.push({r:r+n.t/24-notes[0].r,n,b,col})}
  return R}
function pistes(){                                  // notes tenues, dues dans les 100 ms
  const lim=P.pos+P.v*(.1+L0());
  const L=P.file;let j=0;for(let i=0;i<L.length;i++){const f=L[i];if(f.b.lache)continue;if(f.r>lim)L[j++]=f;else sonner(f.n,heure(f.r),f.b,false,f.col)}L.length=j}
// --- toucher
function versJeu(p,x,y){x-=X0;if(P.mode!=='duel')return[x,y];return p.i===1?[W-x,H/2-y]:[x,y-H/2]}   // joueur 2 en haut, tête en bas
const HP=()=>P.mode==='duel'?H/2:H,RH=()=>HP()/4,LG=()=>HP()*.75;
function yDe(r){return LG()-(r-P.vue)*RH()}
function appui(id,x,y,ts){
  if(!P||P.etat==='pause'||P.etat==='compte'||P.etat==='faute'||P.etat==='fin')return;
  if(x<X0-20||x>X0+W+20)return;
  const p=P.mode==='duel'?(y>H/2?P.pls[0]:P.pls[1]):P.pls[0];if(p.fini)return;const[jx,jy]=versJeu(p,x,y),c=clamp(Math.floor(jx/(W/4)),0,3);
  if(P.etat==='attente'){const r=P.vue+(LG()-jy)/RH();if(Math.abs(r)<.85&&(c===P.dep||P.mode==='duel')){demarrer();halo(p,(c+.5)*W/4,jy)}else secouerDepart();return}
  const retard=Math.max(0,Math.min(.05,(performance.now()-(ts||performance.now()))/1000)),pos=P.vue-P.v*retard*.8,rt=pos+(LG()-jy)/RH();
  p.doigts.set(id,{x:jx,y:jy,c,b:null});toucher(p,id,c,rt,pos,jx,jy)}
function secouerDepart(){P.secouD=1}
function toucher(p,id,c,rt,pos,jx,jy){
  const V=p.vives.filter(b=>!b.fini);let bas0=null;
  for(const b of V){const att=b.k==='r'?b.n>0:b.k==='d'?b.cs.some(x=>!x.ok):b.k==='a'?(!b.et||b.bl.some(x=>!x.ok)):!b.et;if(att){bas0=b;break}}
  if(!bas0)return;
  if(bas0.k==='r'&&bas0.r-pos<3.2){rafale(p,bas0,jx,jy);return}
  const pres=(r,L=1)=>rt>r-.5-.28&&rt<r+(L-1)+.5+.22;
  // la tuile sous le doigt, sinon celle attendue si elle est dans la bonne colonne et toute proche
  let cible=null,ecart=9;
  for(const b of V){
    const voir=(r,cc,L,sous)=>{if(cc!==c)return;const d=rt<r-.5?r-.5-rt:rt>r+L-.5?rt-(r+L-.5):0;if(pres(r,L)||(b===bas0&&Math.abs(rt-r)<1.35)){if(d<ecart){ecart=d;cible=[b,sous]}}};
    if(b.k==='s'){if(!b.et)voir(b.r,b.c,1)}
    else if(b.k==='d')b.cs.forEach((x,i)=>{if(!x.ok)voir(b.r,x.c,1,i)});
    else if(b.k==='r'){if(b.n>0&&rt>b.r-.6&&rt<b.r+2.6){cible=[b];ecart=0}}
    else{if(!b.et&&(b.r-pos<2.2||rt<b.r+.75))voir(b.r,b.c,b.k==='g'?1:Math.min(b.L,3));if(b.k==='a')b.bl.forEach((x,i)=>{if(!x.ok)voir(x.r,x.c,1,i+1)})}}
  if(cible){const[b,s]=cible;if(b.k==='r')rafale(p,b,jx,jy);else reussir(p,b,s,id,c,pos,jx,jy);return}
  // appui parasite : tuile déjà jouée ou bande tenue
  for(const b of p.vives){const hit=(r,cc,L=1)=>cc===c&&rt>r-1.1&&rt<r+L+.4;
    if(b.k==='s'&&b.et&&hit(b.r,b.c)||b.k==='d'&&b.cs.some(x=>x.ok&&hit(b.r,x.c))||(b.k==='l'||b.k==='a')&&b.et&&hit(b.r,b.c,b.L)||b.k==='g'&&b.et&&rt>b.r-1&&rt<b.r+b.L+.4||b.k==='a'&&b.bl.some(x=>x.ok&&hit(x.r,x.c))||b.k==='r'&&b.n<=0&&rt<b.r+3.5)return}
  if(rt-pos>3.05&&P.mode!=='duel')return;       // zone du score
  rater(p,{blanc:1,c,r:Math.round(rt),jx,jy})}
function juger(r,pos){const e=Math.abs(pos-r)/P.v;return e<=.075?2:e<=.15?1:0}
function reussir(p,b,s,id,c,pos,jx,jy){
  let j,pts,notes,r=b.r,maint=P.t;
  if(b.k==='d'){const x=b.cs[s];x.ok=1;x.t=maint;j=juger(b.r,pos);b.j=Math.min(b.j??2,j);const reste=b.cs.some(q=>!q.ok);jouerTuile(b,b.prem===undefined?b.q.notes:b.q.autres,b.r,j===2,c);if(b.prem===undefined)b.prem=s;
    halo(p,(c+.5)*W/4,Math.min(jy,yDe(b.r)+RH()*.4));vibrer(reste?1:2);if(reste)return;b.et=1;b.t=maint;pts=4;S.vus.d=(S.vus.d||0)+1;compter(p,b.j,pts,jx,jy,b);return}
  if(b.k==='a'&&s){const x=b.bl[s-1];x.ok=1;x.t=maint;j=juger(x.r,pos);jouerTuile(b,x.notes,x.r,j===2,c);halo(p,(c+.5)*W/4,jy);vibrer(1);compter(p,j,1,jx,jy);return}
  j=juger(r,pos);b.et=1;b.t=maint;b.j=j;notes=b.q.notes;
  if(b.k==='s'){jouerTuile(b,notes,r,j===2,c);halo(p,(c+.5)*W/4,jy);vibrer(1);compter(p,j,1,jx,jy);return}
  b.doigt=id;b.tenue=1;const f=p.doigts.get(id);if(f)f.b=b;b.voix=jouerTuile(b,notes,r,j===2,c);halo(p,(c+.5)*W/4,jy);vibrer(1);S.vus[b.k]=(S.vus[b.k]||0)+1;compter(p,j,1,jx,jy)}
function rafale(p,b,jx,jy){
  if(b.n<=0)return;b.n--;b.et=1;b.coup=P.t;const A=P.ch.accords,x=b.q.r,a=A.find(a=>x>=a.a&&x<a.b)||A[0],i=b.n0-b.n-1;
  if(!P.m.son){if(i<b.q.notes.length)for(const n of b.q.notes.filter(n=>n.t===[...new Set(b.q.notes.map(n=>n.t))][i]))Son.note(P.m.ins,n.p,Son.t,n.v,.6);const v=a.v[i%3]+12*(1+(i/3|0));Son.note(P.m.ins,Math.min(96,v),Son.t,.45+.04*i,.5)}else Son.perc('cc',Son.t,.8);
  halo(p,jx,jy);eclats(p,jx,jy,7,['#fff','#FFD84A','#59D6FF']);vibrer(1);p.score+=mult(p);p.saut=1;S.vus.r=(S.vus.r||0)+1;
  if(b.n<=0){b.t=P.t;vibrer(3);compter(p,2,4,W/2,yDe(b.r+1),b);eclats(p,W/2,yDe(b.r+1),40,['#FFD84A','#fff','#FF4FA8']);if(!P.m.son)a.v.forEach((v,k)=>Son.note('harpe',v+12,Son.t+k*.04,.5,1.2,{fond:1}))}}
const mult=p=>p.serie>=200?3:p.serie>=100?2:p.serie>=50?1.5:1;
function compter(p,j,pts,x,y,b){
  p.tuiles++;p.saut=1;if(j===2){p.parfaits++;p.serie++;p.serieMax=Math.max(p.serieMax,p.serie);p.lueur=1;if([50,100,200].includes(p.serie)){Son.palier(p.serie===50?1:p.serie===100?2:3);vibrer(3);P.msg={t:P.t,s:'Série de '+p.serie+' !',c:'#FFD84A'};P.pouls=1}}
  else p.serie=0;
  p.score+=Math.round((pts+[0,1,2][j])*mult(p));p.mot={j,t:P.t,n:p.serie};eclats(p,x,y,j===2?9:4,j===2?['#FFD84A','#fff','#59D6FF']:['#fff'])}
function levee(id){if(!P)return;for(const p of P.pls){const f=p.doigts.get(id);if(!f)continue;p.doigts.delete(id);const b=f.b;if(b&&b.tenue)relacher(p,b,f)}}
function relacher(p,b,f,force){
  b.tenue=0;const u=avance(b,f);if(u>=.9&&!force){terminer(p,b,f);return}
  b.lache=1;p.serie=0;(b.voix||[]).forEach(w=>Son.etouffer(w,.1))}
const avance=(b,f)=>b.L<=1?1:clamp((P.vue+(LG()-f.y)/RH()*.55-b.r)/(b.L-1));
function terminer(p,b,f){b.tenue=0;b.comp=1;b.tc=P.t;J.longue&&J.longue();const pts=Math.round((b.L+(b.k==='g'?2:0))*mult(p));p.score+=pts;p.saut=1;p.plus={x:f.x,y:Math.max(HP()*.3,f.y-70),t:P.t,s:'+'+(pts+1)};eclats(p,f.x,f.y,14,b.k==='g'?['#FFD02E','#FF4FA8','#fff']:['#59D6FF','#fff','#1668FF']);vibrer(2)}
function bouge(id,x,y){if(!P)return;for(const p of P.pls){const f=p.doigts.get(id);if(f){[f.x,f.y]=versJeu(p,x,y)}}}
const chemin=(b,u)=>{const t=clamp((u-.35)/Math.max(.4,b.L-1-.7));return(lerp(b.c,b.c2,lisse(t))+.5)*W/4};
// --- fautes
function rater(p,f){
  if(p.fini)return;p.faute={...f,t:P.t};p.serie=0;for(const[,d]of p.doigts)d.b=null;
  Son.taire(.1);couperAudio();Son.fausse();vibrer(4);P.secousse=1;P.file=[];
  if(P.mode==='duel'){p.fini=true;p.tFin=P.pos;if(P.pls.every(q=>q.fini)){P.etat='faute';P.tFaute=P.t}else{P.fond.aller(P.pos);reprendreAudio()}return}
  P.etat='faute';P.tFaute=P.t;P.posF=P.pos;P.recul=f.blanc?0:1;
  // rangée où reprendre : la plus basse encore à jouer
  const b=p.vives.find(b=>b.k==='r'?b.n>0:b.k==='d'?b.cs.some(x=>!x.ok):b.k==='a'?!b.et||b.bl.some(x=>!x.ok):!b.et);P.rep=b?b.r:P.pos+1}
function verifier(p){                                // tuile sortie par le bas
  for(const b of p.vives){if(b.fini)continue;const lim=1.5+.15,rate=r=>P.vue-r>lim;let f=null;
    if(b.k==='s'){if(b.et){if(rate(b.r))b.fini=1}else if(rate(b.r))f={b,c:b.c,r:b.r}}
    else if(b.k==='d'){const m=b.cs.find(x=>!x.ok);if(rate(b.r)){if(m)f={b,c:m.c,r:b.r};else b.fini=1}}
    else if(b.k==='r'){if(b.n<=0){if(rate(b.r+3))b.fini=1}else if(P.vue-b.r>1.75)f={b,c:-1,r:b.r}}
    else{if(!b.et&&rate(b.r))f={b,c:b.c,r:b.r};if(b.k==='a')for(const x of b.bl)if(!x.ok&&rate(x.r))f={b,c:x.c,r:x.r,bleue:1};if(!f&&P.vue-(b.r+b.L)>1.6&&(b.k!=='a'||b.bl.every(x=>x.ok)))b.fini=1}
    if(f){rater(p,f);return}}
  if(p.vives.length&&p.vives[0].fini)p.vives=p.vives.filter(b=>!b.fini)}
// --- chanson enregistrée
function couperAudio(){const a=P&&P.audio;if(a&&a.s){try{a.g.gain.setTargetAtTime(0,Son.t,.05);a.s.stop(Son.t+.4)}catch(e){}a.s=null}}
function reprendreAudio(){const a=P.audio;if(!a||!Son.ctx)return;couperAudio();const c=Son.ctx,s=c.createBufferSource(),q=c.createGain();s.buffer=a.b;s.connect(q).connect(c.destination);q.gain.value=S.r.fond*.95;a.s=s;a.g=q;const T=P.ch.rangs,r=P.pos-1,x=((r%T)+T)%T;s.playbackRate.value=P.v/P.m.v;a.lap=Math.floor(r/T);if(r<0){s.start(Son.t+(-r)/P.v-L0(),a.off);a.lap=0}else s.start(Son.t,a.off+x/P.m.v+L0()*P.v/P.m.v)}
function suivreAudio(){const a=P.audio;if(!a||!a.s)return;a.s.playbackRate.value=P.v/P.m.v;const l=Math.floor((P.pos-1)/P.ch.rangs);if(l>a.lap)reprendreAudio()}
// --- déroulement
function demarrer(){P.etat='joue';Son.ouvrir();vibrer(2);P.fond.aller(0);P.tDep=P.t;if(!P.m.son){const a=P.ch.accords[0];a.v.forEach((v,i)=>Son.note('harpe',v+12,Son.t+i*.03,.3,.8,{fond:1}))}reprendreAudio();J.depart&&J.depart()}
function avancer(dt){
  const VT=P.m.son?VITA:VIT,cible=P.v0*(P.pal<6?VT[P.pal]:VT[5]+.05*(P.pal-5)),p0=P.pls[0];let ral=1;const lent=Math.min(.3,1.1/(P.vBase||P.v0));
  for(const p of P.pls)if(!p.fini)for(const b of p.vives)if(b.k==='r'&&b.n>0&&P.pos>b.r-1.3)ral=lent;
  P.vc=lerp(P.vc,ral,1-Math.exp(-dt*(ral<1?14:9)));P.vBase=lerp(P.vBase||cible,cible,1-Math.exp(-dt*3));P.v=P.vBase*P.vc;P.pos+=P.v*dt;
  P.vue=P.pos;
  for(const p of P.pls)if(!p.fini)remplir(p);
  pistes();if(!P.m.son)P.fond.avancer(P.pos-1+P.v*(.12+L0()),r=>heure(r+1),P.v,P.pal,1);suivreAudio();
  for(const p of P.pls){if(p.fini)continue;
    for(const[id,f]of p.doigts){const b=f.b;if(!b||!b.tenue)continue;const u=P.vue+(LG()-f.y)/RH()-b.r;
      if(b.k==='g'&&u>0&&u<b.L-.6&&Math.abs(f.x-chemin(b,u))>W/4*1.05){relacher(p,b,f,1);continue}
      if(P.t-(b.te||0)>.05){b.te=P.t;eclats(p,b.k==='g'?chemin(b,clamp(u,0,b.L-1)):(b.c+.5)*W/4,f.y,1,b.k==='g'?['#FFD02E','#FF4FA8','#fff']:['#bff2ff','#fff','#FFD84A']);if(P.t-(b.tv||0)>.16){b.tv=P.t;vibrer(0)}}
      if(avance(b,f)>=1)terminer(p,b,f)}
    verifier(p);if(P.etat!=='joue')return}
  // étoiles, couronnes, boucle sans fin
  const r=P.pos-1.35,T=P.ch.rangs;let pal=0;for(const s of P.seuils)if(r>=s)pal++;if(pal>=6)pal=6+Math.max(0,Math.floor((r-2*T)/(T/3)));
  if(pal>P.pal){P.pal=pal;monter(pal)}
  const bt=P.m.rt;if(P.pos>=P.prochainBat){P.prochainBat=Math.floor(P.pos/bt)*bt+bt;if(p0.serie>=50)P.pouls=1}}
function monter(n){
  const c=n>3;if(n<=6){Son.etoile(c);P.rayons=1;P.medaille={c,t:P.t,i:n-1};confettis(46);P.gagnes.push(n);J.gagner&&J.gagner(P,n)}else Son.palier(1);
  P.flash=1;vibrer(5);const VT=P.m.son?VITA:VIT;if(n>=6||VT[n]!==VT[n-1]){P.msg={t:P.t+.15,s:n===3?'Deuxième tour !':n===6?'Sans fin !':'Plus vite !',c:'#fff'};P.vite=1}else P.msg={t:P.t+.1,s:n===3?'Deuxième tour !':'Continue !',c:'#fff'}
  const f=n<1?0:n<4?1:n<6?2:3,fd=n===0?0:n<=3?1:n<6?2:3;if(fd!==P.fondB){P.fondA=P.fondB;P.fondB=fd;P.fondM=0}}
function reprendre(){                                 // après une reprise payée
  const p=P.pls[0];P.gris=0;p.faute=null;P.file=[];for(const b of p.vives){if(b.r>=P.rep-.01){b.et=0;b.tenue=0;b.lache=0;b.comp=0;if(b.cs)b.cs.forEach(x=>x.ok=0),b.prem=undefined;if(b.bl)b.bl.forEach(x=>x.ok=0);if(b.k==='r')b.n=b.n0}else b.fini=1}
  // une double ou une accompagnée entamée repart entière
  P.pos=P.vue=P.rep-2.4;p.doigts.clear();compte()}
function compte(){P.etat='compte';P.tc=P.t;P.fond.aller(Math.max(0,P.pos-1));P.nc=0}
function pause(){if(!P||P.etat!=='joue')return false;P.etat='pause';Son.taire(.08);couperAudio();P.file=P.file.filter(()=>false);for(const p of P.pls){for(const[,f]of p.doigts)if(f.b&&f.b.tenue){f.b.tenue=0;f.b.comp=1}p.doigts.clear()}return true}
function quitter(){if(P){Son.taire(.15);couperAudio()}P=null;cancelAnimationFrame(raf);raf=0;delete document.body.dataset.jeu}
// --- effets
function halo(p,x,y){p.halos.push({x,y,t:P.t})}
function eclats(p,x,y,n,cs){if(reduit)n=Math.min(n,3);if(p.part.length>220)return;for(let i=0;i<n;i++){const a=alea(6.28),v=alea(40,230);p.part.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,t:0,d:alea(.35,.8),r:alea(2,4.6),c:cs[Math.random()*cs.length|0],q:Math.random()<.4,a:alea(6)})}}
function confettis(n){if(reduit)n=10;for(let i=0;i<n;i++){const a=alea(6.28),v=alea(90,420);P.conf.push({x:W/2,y:HP()*.38,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,t:0,d:alea(.9,1.7),r:alea(3,7),c:['#FFD84A','#FF4FA8','#59D6FF','#fff','#7A3DFF'][i%5],a:alea(6),w:alea(-9,9)})}}
const VIBA=[4,11,20,[16,30,16],[60,40,90],[30,40,30,40,70]],VIBI=[[0],[0],[0,50],[0,60],[0,70,150],[0,60,120,190]];let tv=0;
function vibrer(n){if(!S.r.vib)return;const t=performance.now();if(navigator.vibrate){if(n===0&&t-tv<90)return;tv=t;try{navigator.vibrate(VIBA[n])}catch(e){}return}
  const h=document.getElementById('hap');if(!('switch'in HTMLInputElement.prototype)||n===0&&t-tv<140)return;tv=t;for(const d of VIBI[n])d?setTimeout(()=>h.click(),d):h.click()}
// --- dessin (chaque appel n'ajoute que quelques rectangles à envoyer)
const K={};for(const[k,v]of Object.entries({or:'#FFD84A',or2:'#FFE27A',ciel:'#59D6FF',bleu:'#1668FF',rouge:'#ff2f45',jaune:'#FFD02E',rose:'#FF4FA8',pale:'#dfe6ff',gris:'#5b6494',eteint:'#2a2d52',feu1:'#ff5414',feu2:'#ff941e',feu3:'#ffdc5a',ombre:'#040a3c',prune:'#3c053c',barre:'#0a145a',lum:'#a0ebff'}))K[k]=R.coul(v);
const LIGNE=['#2a86e0','#1b2a9c','#6a1fae','#a8380f'].map(R.coul),BORD=['#2F8FF0','#141A7A','#4a159c','#8f2c07'],PT=new Float32Array(400);
const milliers=n=>{const s=''+n;return n<1000?s:s.slice(0,-3)+' '+s.slice(-3)};
function tenant(p,b){for(const d of p.doigts.values())if(d.b===b)return d;return null}
function garderVifs(L,dt){let j=0;for(let i=0;i<L.length;i++){const q=L[i];if((q.t+=dt)<q.d)L[j++]=q}L.length=j}
function tuile(n,x,y,rh,s,a=1){R.im(n,x-6,y-rh/2-5*s,IM.cw+12,rh+16*s,a)}
function pale(x,y,rh,t){const cw=IM.cw,e=(P.t-t)/.3,vif=e<1,m=vif?cw*.05*Math.sin(e*Math.PI):0;R.rond(x+2-m,y-rh/2+2-m,cw-4+2*m,rh-4+2*m,9,vif?K.pale:K.gris,vif?lerp(.62,.13,e):.13)}
function dessinerPlateau(p){
  const w=W,cw=w/4,h=HP(),rh=RH(),s=rh/IM.rh,T=P.t,col=LIGNE[P.fondB],ly=LG(),duel=P.mode==='duel';
  R.rect(0,0,w,h*.55,BLANC,.04,BLANC,.42);R.rect(0,h*.55,w,h*.45,BLANC,.42,BLANC,.8);
  for(let i=1;i<4;i++)R.rect(i*cw-.6,0,1.2,h,col,.5);
  p.lueur=Math.max(0,(p.lueur||0)-P.dt*3.2);if(p.lueur>0)R.rect(0,ly-7,w,14,K.or,p.lueur*.55);R.rect(0,ly-1.3,w,2.6,p.lueur>.05?K.or2:col,.55+p.lueur*.45);
  if(P.etat==='attente'||P.pos<2.2){const y=yDe(0),at=P.etat==='attente',al=at?1:clamp(1-(T-P.tDep)*4);
    if(al>0){if(duel)for(let c=0;c<4;c++)tuile('depart',c*cw,y,rh,s,al);
      else{P.secouD=Math.max(0,(P.secouD||0)-P.dt*3);const k=at?1+Math.sin(T*4.5)*.025:1,X=P.dep*cw+Math.sin(T*50)*P.secouD*6;R.im('depart',X+cw/2-(cw/2+6)*k,y-(rh/2+5)*k,(cw+12)*k,(rh+16)*k,al);
        if(at){const b=(T*1.1)%1,r=cw*(.14+.3*b)*1.14;R.im('anneau',(P.dep+.5)*cw-r,y+rh*.26-r,r*2,r*2,1-b)}}}}
  for(let i=0;i<p.vives.length;i++){const b=p.vives[i],y=yDe(b.r);if(y+rh<-rh*17)continue;
    if(b.k==='s'){if(y<-rh)continue;if(b.et)pale(b.c*cw,y,rh,b.t);else tuile('noire',b.c*cw,y,rh,s)}
    else if(b.k==='d'){for(const x of b.cs)if(x.ok)pale(x.c*cw,y,rh,x.t);else tuile('noire',x.c*cw,y,rh,s)}
    else if(b.k==='l'||b.k==='a'){
      const x=b.c*cw,b0=y+rh/2-2,b1=yDe(b.r+b.L-1)-rh/2+2,fin=b.comp,f=b.tenue?tenant(p,b):null,al=b.lache?.32:fin?Math.max(.14,1-(T-b.tc)*4):1,cx=x+cw/2;
      R.rond(x+1.5,b1+4,cw-3,b0-b1,9,K.ombre,.25*al);R.rond(x+1.5,b1,cw-3,b0-b1,9,K.ciel,al,K.bleu);
      for(let q=Math.min(b0-rh*1.12,h);q>Math.max(b1+cw*.42,-10);q-=13)R.rect(cx-1.6,q,3.2,5,BLANC,.85*al);
      R.im('disque',cx-cw*.1,b1+cw*.14,cw*.2,cw*.2,al);
      if(!b.et)tuile('noire',x,y,rh,s);
      else if(!b.lache){const yh=f?clamp(f.y-cw*.35,b1,b0):fin?b1:b0,q=fin?Math.max(0,1-(T-b.tc)*4):1;if(b0-yh>1&&q>0)R.rond(x+1.5,yh,cw-3,b0-yh,9,BLANC,.95*q,K.lum,.45*q);
        if(f){const z=cw*(1.5+.12*Math.sin(T*18)),r=cw*(.34+.02*Math.sin(T*14))*1.14;R.im('halo',cx-z/2,f.y-z/2,z,z,.75);R.im('anneau',cx-r,f.y-r,r*2,r*2,.95)}}
      if(b.k==='a')for(const q of b.bl){const yy=yDe(q.r);if(q.ok)pale(q.c*cw,yy,rh,q.t);else tuile('bleue',q.c*cw,yy,rh,s)}}
    else if(b.k==='g')glissee(p,b,cw,rh,ly);
    else rafaleTuile(b,w,cw,rh)}
  // rappel du geste, les premières fois
  if(P.etat==='joue'&&!duel)for(let i=0;i<p.vives.length;i++){const b=p.vives[i],m=GESTE[b.k];if(!m||b.et||(S.vus[b.k]||0)>2)continue;const y=yDe(b.r);if(y>rh*.7&&y<ly+rh*.5){const t=cw*.15,l=R.large(m,t)+22,x=clamp(b.k==='d'?w/2:(b.c+.5)*cw,l/2+4,w-l/2-4),ty=y+rh*.24;R.rond(x-l/2,ty-15,l,30,15,BLANC);R.texte(m,x,ty,t,{c:'#1b1f5e'});break}}
  if(p.faute&&!P.gris)fauteTuile(p,cw,rh,s);
  // halos, étincelles
  {const L=p.halos;let j=0;for(let i=0;i<L.length;i++){const q=L[i],e=(T-q.t)/.45;if(e>=1)continue;L[j++]=q;const z=cw*(.7+e*1.5),r=cw*(.22+e*.5)*1.14;R.im('halo',q.x-z/2,q.y-z/2,z,z,(1-e)*.8);R.im('anneau',q.x-r,q.y-r,r*2,r*2,(1-e)*.8,K.ciel)}L.length=j}
  garderVifs(p.part,P.dt);for(const q of p.part){q.x+=q.vx*P.dt;q.y+=q.vy*P.dt;q.vy+=420*P.dt;const e=q.t/q.d,c=R.coul(q.c);if(q.q)R.tour('blanc',q.x,q.y,q.r*2,q.r*2,q.a+q.t*6,1-e*e,c);else{const r=q.r*(1-e*.5);R.im('disque',q.x-r,q.y-r,r*2,r*2,1-e*e,c)}}
  if(p.plus&&T-p.plus.t<.7){const e=(T-p.plus.t)/.7;R.texte(p.plus.s,clamp(p.plus.x,40,w-40),p.plus.y-e*34,cw*.3,{b:'#1668FF',a:1-e*e})}
  score(p,w,h,duel,T);
  if(p.fini){R.rect(0,0,w,h,[20,20,58],.6);R.texte('Raté',w/2,h*.45,w*.12,{});R.texte(p.score,w/2,h*.6,w*.09,{c:'#FFD84A'})}}
const GESTE={l:'Garde le doigt',g:'Suis le ruban',a:'Tiens et tape',d:'Deux doigts'};
function glissee(p,b,cw,rh,ly){
  const N=Math.min(90,Math.max(14,b.L*7)),T=P.t,lg=cw*.86,al=b.lache?.3:b.comp?Math.max(.12,1-(T-b.tc)*4):1,x0=chemin(b,0),y0=yDe(b.r),x1=chemin(b,b.L-1),y1=yDe(b.r+b.L-1);
  for(let i=0;i<=N;i++){const u=i/N*(b.L-1);PT[i*2]=chemin(b,u);PT[i*2+1]=yDe(b.r+u)}
  const bout=(x,y,c,a,k=1)=>R.im('disque',x-lg*k*.525,y-lg*k*.525,lg*k*1.05,lg*k*1.05,a,c);
  if(al===1){R.garder();R.bouger(0,4);R.ruban(PT,N+1,lg,K.prune,.24);bout(x0,y0,K.prune,.2);R.rendre()}
  bout(x0,y0,K.jaune,al);bout(x1,y1,K.rose,al);R.ruban(PT,N+1,lg,K.jaune,al,K.rose);
  const f=b.tenue?tenant(p,b):null;if(f){const u=clamp(P.vue+(ly-f.y)/rh-b.r,0,b.L-1),m=Math.max(2,Math.floor(u/(b.L-1)*N)+1),xx=chemin(b,u),yy=yDe(b.r+u);R.ruban(PT,m,lg*.96,BLANC,.6);bout(xx,yy,BLANC,.55,.96);const z=cw*1.6;R.im('halo',xx-z/2,f.y-z/2,z,z)}
  let d=0;for(let i=1;i<=N;i++){const l=Math.hypot(PT[i*2]-PT[i*2-2],PT[i*2+1]-PT[i*2-1]);d+=l;if(d>13){d=0;R.im('disque',PT[i*2]-2.6,PT[i*2+1]-2.6,5.2,5.2,al)}}
  const a=cw*.15;R.tour('blanc',x1-a*.5,y1-a*.6,a*1.5,5,-.78,al);R.tour('blanc',x1+a*.5,y1-a*.6,a*1.5,5,.78,al);if(!b.et){const r=cw*.26;R.im('anneau',x0-r,y0-r,r*2,r*2)}}
function rafaleTuile(b,w,cw,rh){
  const T=P.t,y1=yDe(b.r+1.9)-rh/2,hh=rh*2.9,cp=Math.max(0,1-(T-(b.coup||-9))*9);
  if(b.n<=0){const e=(T-b.t)/.35;if(e<1)R.rond(4-e*16,y1-e*16,w-8+e*32,hh+e*32,18,K.or2,1-e);return}
  const m=cp*w*.015,X=5+m,Y=y1+m,l=w-10-2*m,k=hh-2*m;R.rond(X,Y+5,l,k,16,K.ombre,.3);R.rond(X,Y,l,k,16,IM.peau[0],1,IM.peau[1]);R.rond(X+10,Y+10,l-20,k-20,12,BLANC,.25);R.rond(X+13,Y+13,l-26,k-26,10,IM.peau[0],1,IM.peau[1]);
  const av=1-b.n/b.n0;if(av>0)R.rond(X+13,Y+13+(k-26)*(1-av),l-26,(k-26)*av,10,K.ciel,.42);
  R.texte(b.n,w/2,y1+hh*.45,cw*(.95+cp*.25),{});R.texte('Tape vite',w/2,y1+hh*.84,cw*.19,{a:.78})}
function fauteTuile(p,cw,rh,s){const f=p.faute,e=P.t-f.t;if(f.c<0)R.rond(5,yDe(f.r+1.9)-rh/2,W-10,rh*2.9,16,K.rouge,.35+.35*Math.sin(e*18));else if(f.blanc||Math.sin(e*18)>-.2)tuile('faute',f.c*cw,yDe(f.r),rh,s)}
function score(p,w,h,duel,T){
  const hy=duel?h*.13:hautScore,ts=duel?h*.12:Math.min(62,w*.15);p.saut=Math.max(0,(p.saut||0)-P.dt*7);p.sv=lerp(p.sv||0,p.score,1-Math.exp(-P.dt*18));if(Math.abs(p.sv-p.score)<.6)p.sv=p.score;
  const feu=p.serie>=50,sc=milliers(Math.round(p.sv)),bd=BORD[P.fondB];
  if(feu)flammes(w/2,hy+ts*.34,ts*(.3+sc.length*.29),ts*(p.serie>=200?1.75:p.serie>=100?1.45:1.15),T);
  R.texte(sc,w/2,hy,ts*(1+p.saut*.09),feu?{c:'#FFF3A8',c2:'#FF8A1E',b:'#7a1d05'}:{b:bd});
  if(p.mot&&T-p.mot.t<.75&&P.etat==='joue'){const e=(T-p.mot.t)/.75,k=e<.12?.7+e/.12*.5:e<.25?1.2-(e-.12)/.13*.2:1,a=e>.7?(1-e)/.3:1,j=p.mot.j;R.texte(j===2?'Parfait'+(p.mot.n>1?' ×'+p.mot.n:''):j===1?'Super':'Bien',w/2,hy+ts*.92,ts*.42*k,{c:j===2?'#FFD84A':'#fff',b:j===2?'#5a1d00':bd,a});const m=mult(p);if(m>1)R.texte(m===1.5?'points ×1,5':'points ×'+m,w/2,hy+ts*1.4,ts*.24,{b:'#7a1d05',a})}}
let hautScore=120;const FEU=[[K.feu1,.62],[K.feu2,.8],[K.feu3,.85]];
function flammes(x,y,l,h,t){const n=6;for(let k=0;k<3;k++)for(let i=0;i<n;i++){const p=(i+.5)/n*2-1,m=1-p*p*.62,v=h*m*(1-k*.25)*(.78+.24*Math.sin(t*(8+i*1.3)+i*2.1+k*.8)),d=l/n*(1.75-k*.42),q=Math.sin(t*6+i*1.7)*.09+p*.08,bx=x+p*l*(1-k*.06);R.tour('flamme',bx+q*v*.4,y-v/2+d*.2,d*2.1,v+d*.5,q,FEU[k][1],FEU[k][0])}}
function barre(){                                    // six repères : trois étoiles, trois couronnes
  const y=hautScore-Math.min(62,W*.15)*.98,a=66,b=W-22,T=P.ch.rangs,r=Math.max(0,P.pos-1),f=P.pal>=6?1:clamp(r/(2*T));
  R.rond(a,y-4,b-a,8,4,K.barre,.32);if(f>0)R.rond(a,y-4,Math.max(8,(b-a)*f),8,4,K.or2,1,K.or);
  for(let i=0;i<6;i++){const x=a+(b-a)*P.seuils[i]/(2*T)-(i===5?6:0),ok=P.pal>i,age=ok&&P.medaille&&P.medaille.i===i?clamp((P.t-P.medaille.t-.95)*4):1,k=ok&&age<1?1+Math.sin(age*Math.PI)*.7:1,z=(i<3?14.5:12.5)*k;R.im((i<3?'etoile':'couronne')+(ok&&age>0?1:0),x-z,y-z,z*2,z*2)}}
function dessiner(){
  if(!R.debut())return;const dt=P.dt;P.fondM=Math.min(1,P.fondM+dt*1.1);P.pouls=Math.max(0,P.pouls-dt*2.6);P.vite=Math.max(0,P.vite-dt*.8);
  const sx=P.secousse>0?Math.sin(P.t*70)*P.secousse*9:0;P.secousse=Math.max(0,P.secousse-dt*2.6);
  decor(P.etat==='joue'||P.etat==='attente'?dt:0,P.fondA,P.fondB,P.fondM,P.pouls,reduit?0:P.vite);
  const cg=P.etat==='faute'?1:0;P.gris=lerp(P.gris,cg,1-Math.exp(-dt*8));if(P.gris<.01)P.gris=0;
  R.garder();R.bouger(X0+sx,0);if(X0>1){R.rect(-X0-20,0,X0+20,H,NUIT,.35);R.rect(W,0,X0+20,H,NUIT,.35)}
  if(P.mode==='duel'){R.couper(X0,0,W,H/2);R.garder();R.bouger(W,H/2);R.retourner();dessinerPlateau(P.pls[1]);R.rendre();R.couper(X0,H/2,W,H/2);R.garder();R.bouger(0,H/2);dessinerPlateau(P.pls[0]);R.rendre();R.couper(null);R.rect(0,H/2-2.5,W,5,BLANC)}
  else{if(X0>1)R.couper(X0,0,W,H);dessinerPlateau(P.pls[0]);if(X0>1)R.couper(null);barre()}
  if(P.gris>0){const q=P.gris,b=44;R.rect(0,0,W,H,K.eteint,q*.42);R.quatre([0,0,W,0,W-b,b,b,b],K.rouge,q*.75,0);R.quatre([W,0,W,H,W-b,H-b,W-b,b],K.rouge,q*.75,0);R.quatre([W,H,0,H,b,H-b,W-b,H-b],K.rouge,q*.75,0);R.quatre([0,H,0,0,b,b,b,H-b],K.rouge,q*.75,0);if(P.mode!=='duel'&&P.pls[0].faute)fauteTuile(P.pls[0],W/4,RH(),1)}
  if(P.flash>0){const e=1-P.flash;for(let c=0;c<4;c++)R.rect(c*W/4,lerp(H,-H*.6,clamp(e*1.5-c*.12)),W/4,H*.6,BLANC,P.flash*.5);P.flash=Math.max(0,P.flash-dt*1.7)}
  if(P.medaille&&P.t-P.medaille.t<1.25&&P.mode!=='duel'){const m=P.medaille,e=P.t-m.t,cx=W/2,cy=H*.4,nom=(m.c?'couronne':'etoile')+'G';let k=e<.28?lisse(e/.28)*1.15:1,x=cx,y=cy,z=W*.17;
    if(e<.95){const al=e<.7?1:(.95-e)/.25,A=.34*al*Math.min(1,e*5),l=W*.95;for(let i=0;i<14;i++){const r=e*.5+i*Math.PI/7,c=Math.cos(r),s=Math.sin(r);R.quatre([cx+s*l-c*30,cy-c*l-s*30,cx+s*l+c*30,cy-c*l+s*30,cx+c*8,cy+s*8,cx-c*8,cy-s*8],K.or2,A*.6,A)}const q=z*3.4;R.im('halo',cx-q/2,cy-q/2,q,q,.8*al)}
    else{const f=lisse((e-.95)/.3),a=66,b=W-22;x=lerp(cx,a+(b-a)*P.seuils[m.i]/(2*P.ch.rangs),f);y=lerp(cy,hautScore-Math.min(62,W*.15)*.98,f)-Math.sin(f*Math.PI)*40;z=lerp(z,13,f)}
    z*=k*1.12;R.im(nom,x-z,y-z,z*2,z*2)}
  garderVifs(P.conf,dt);for(const q of P.conf){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.985;q.vy+=380*dt;R.tour('blanc',q.x,q.y,q.r*2,q.r*1.2,q.a+q.t*q.w,1-(q.t/q.d)**3,R.coul(q.c))}
  if(P.msg){const e=P.t-P.msg.t;if(e>1.15)P.msg=null;else if(e>0){const k=e<.15?.6+e/.15*.55:e<.25?1.15-(e-.15)*1.5:1;R.texte(P.msg.s,W/2,P.mode==='duel'?H/2:H*.545,W*.092*k,{c:P.msg.c,b:'#4a159c',a:e>.85?(1.15-e)/.3:1})}}
  if(P.etat==='compte'){const e=P.t-P.tc,n=3-Math.floor(e/.62),f=(e%.62)/.62;if(n>0)R.texte(n,W/2,H*.42,W*.42*(1.25-f*.35),{b:'#1b2a9c',a:1-f*f})}
  R.rendre();R.fin()}
// --- cadence : on avance d'un nombre entier d'images d'écran, en rattrapant l'horloge en douceur.
// Sans cela, une milliseconde d'écart entre deux images se voit comme un tremblement.
const HZ=[1/120,1/90,1/60,1/30],st={n:0,s:0,sauts:0};
function boucle(){cancelAnimationFrame(raf);let av=0,per=1/60,dette=0;const D=[];let lents=0,vus=0;st.n=st.s=st.sauts=0;
  const pas=ts=>{raf=requestAnimationFrame(pas);if(!av){av=ts;return}const d=Math.max(.001,(ts-av)/1000);av=ts;
    if(d>.25){tic(.016);return}
    D.push(d);if(D.length>24)D.shift();if(D.length>8&&++vus%12===0){const m=[...D].sort((a,b)=>a-b)[D.length>>1];per=HZ.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a)}
    let dt=Math.max(1,Math.round(d/per))*per;dette+=d-dt;const c=Math.abs(dette)>.04?dette:clamp(dette*.12,-per*.08,per*.08);dt=Math.max(0,dt+c);dette-=c;
    if(P&&P.etat==='joue'){st.n++;st.s+=d;if(d>per*1.6)st.sauts++;
      lents=d>.0215?lents+1:Math.max(0,lents-.5);if(lents>45&&niv<NIV.length-1&&P.t>1){niv++;lents=0;resolution()}}
    Son.caler&&Son.caler();tic(Math.min(.25,dt))};raf=requestAnimationFrame(pas)}
function tic(dt){
  if(!P)return;P.dt=dt;P.t+=dt;
  if(P.vue===undefined)P.vue=P.pos;
  if(P.etat==='joue'){if(J.auto)automate();avancer(dt)}
  else if(P.etat==='compte'){const e=P.t-P.tc,k=Math.floor(e/.62);if(k>=P.nc&&k<3){P.nc=k+1;Son.note('boite',k===2?84:79,Son.t,.6,.6);vibrer(1)}if(e>=1.86){P.etat='joue';P.vc=1;P.pls.forEach(p=>p.doigts.clear());reprendreAudio()}}
  else if(P.etat==='faute'){const e=P.t-P.tFaute;if(P.recul)P.vue=lerp(P.posF,P.posF-1.05,lisse(clamp((e-.12)/.45)));if(e>1.15&&!P.dit){P.dit=1;J.perdu&&J.perdu(P)}if(e<1)P.dit=0}
  dessiner()}
// joueur automatique (essais) : joue chaque tuile sur la ligne
function automate(){for(const p of P.pls){if(p.fini)continue;const tap=(b,c,r,k)=>{const id='a'+b.id+k;if(P.vue>=r-.02){const y=LG(),x=(c+.5)*W/4;p.doigts.set(id,{x,y,c,b:null});toucher(p,id,c,P.vue,P.vue,x,y);if(!b.tenue||p.doigts.get(id)?.b!==b)p.doigts.delete(id)}};
  for(const b of p.vives){if(b.fini)continue;if(b.k==='s'&&!b.et)tap(b,b.c,b.r,'');if(b.k==='d')b.cs.forEach((x,i)=>{if(!x.ok)tap(b,x.c,b.r,i)});if(b.k==='l'||b.k==='g'||b.k==='a'){if(!b.et)tap(b,b.c,b.r,'');if(b.k==='a')b.bl.forEach((x,i)=>{if(!x.ok)tap(b,x.c,x.r,'b'+i)});if(b.k==='g'&&b.tenue)for(const[,f]of p.doigts)if(f.b===b)f.x=chemin(b,clamp(P.vue+(LG()-f.y)/RH()-b.r,0,b.L-1))}if(b.k==='r'&&b.n>0&&P.vue>b.r-.8&&P.t-(b.coup||0)>.1)rafale(p,b,W/2,LG())}}}
// --- entrées
cv.addEventListener('pointerdown',e=>{e.preventDefault();Son.ouvrir();appui(e.pointerId,e.clientX,e.clientY,e.timeStamp)});
addEventListener('pointermove',e=>bouge(e.pointerId,e.clientX,e.clientY));for(const n of['pointerup','pointercancel'])addEventListener(n,e=>levee(e.pointerId));
for(const n of['touchstart','touchmove','touchend'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('gesturestart',e=>e.preventDefault());
const TOU={d:0,f:1,j:2,k:3};
addEventListener('keydown',e=>{if(e.repeat||!P||/input|select/i.test(e.target.tagName))return;const c=TOU[e.key.toLowerCase()];if(c!==undefined){Son.ouvrir();const p=P.pls[0];
    // au clavier, la ligne visée est celle de la prochaine tuile de la colonne
    if(P.etat==='attente'){demarrer();return}if(P.etat!=='joue')return;let r=P.vue;const b=p.vives.find(b=>b.k==='r'?b.n>0:b.k==='d'?b.cs.some(x=>!x.ok):b.k==='a'?!b.et||b.bl.some(x=>!x.ok):!b.et);if(b){r=b.k==='a'&&b.et?b.bl.find(x=>!x.ok).r:b.r}
    const y=clamp(LG()-(r-P.vue)*RH(),0,HP()-4);p.doigts.set('k'+c,{x:(c+.5)*W/4,y,c,b:null});toucher(p,'k'+c,c,r,P.vue,(c+.5)*W/4,y)}
  else if(e.key==='Escape'||e.key===' '){e.preventDefault();J.pause&&J.pause()}});
addEventListener('keyup',e=>{const c=TOU[e.key.toLowerCase()];if(c!==undefined)levee('k'+c)});
addEventListener('blur',()=>{J.pause&&P&&P.etat==='joue'&&J.pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(P&&P.etat==='joue')J.pause&&J.pause()}});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{mesurer();preparer()},160)});
function mesurer(){const s=document.getElementById('sonde');const h=s?s.offsetHeight:0;hautScore=Math.min(62,innerWidth*.15)*.98+h+34}
Object.assign(J,{lancer,pause0:pause,compte,reprendre,quitter,preparer:f=>{mesurer();preparer(f)},vibrer,decor,menu,tic,st,dessiner,arreter(){cancelAnimationFrame(raf);raf=0}});
Object.defineProperties(J,{P:{get:()=>P},dims:{get:()=>({W,H,X0})}});window.Jeu=J;
}
