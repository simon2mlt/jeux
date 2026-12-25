// Physique de la glisse, figures, poursuivants, caméra et boucle d'affichage.
{
const M=Monde,k=G.k,mix=G.mix,GR=M.GR,PI=Math.PI,TAU=2*PI;
const J=window.Jeu={etat:'menu',T:0,E:null,P:null,ph:null,st:{fps:60,res:0},auto:null};
const cam={x:0,y:0,z:20,s:1,sec:0};J.cam=cam;
const norme=a=>{a%=TAU;return a>PI?a-TAU:a<-PI?a+TAU:a},borne=(x,a,b)=>x<a?a:x>b?b:x;
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let P,E,tenu=false,tAppui=9,proches=[],lent=1,tLent=0,part=[],pi=0,ois=[],trace=[],meteoN={t:35,type:null,d:0},hist=[];
for(let i=0;i<300;i++)part.push({t:9,d:1});
const grain=(x,y,vx,vy,d,r,c,g=9,o=1,forme=0)=>{const p=part[pi=(pi+1)%300];p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.d=d;p.t=0;p.r=r;p.c=c;p.g=g;p.o=o;p.f=forme;p.a=Math.random()*6};
const gerbe=(x,y,n,v,c,r=.16)=>{for(let i=0;i<n;i++){const a=-PI*(.08+.84*Math.random()),q=v*(.35+.75*Math.random());grain(x+Math.random()-.5,y-.05,P.vx*.45+Math.cos(a)*q,Math.sin(a)*q,.5+Math.random()*.5,r*(.5+Math.random()),c,14)}};
const solC=()=>mix(C.so,[255,255,255],.35),eclats=(x,y,n,c)=>{for(let i=0;i<n;i++)grain(x+(Math.random()-.5)*1.6,y-Math.random()*1.2,P.vx*(.6+Math.random()*.7),-2-Math.random()*8,1.1,.14+Math.random()*.3,c,20,1,1)};
const per=()=>PERSOS[S.perso];
const uV=x=>{if(x<100)return 0;const p=x%6000;return p<100?.5-p/200:p<2900?0:p<3100?(p-2900)/200:p<5900?1:1-(p-5900)/200};
// nouvelle descente ; la graine du jour est la même pour tous
J.neuf=()=>{const jour=S.mode==='jour',m=jour?['M','D','V'][(new Date).getDate()%3]:S.monde,gr=jour?[...jourCle()].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261):Math.random()*4e9>>>0;
  E=J.E={mode:S.mode,m,sc:0,coT:0,pc:0,co:[],sal:null,boost:0,ruban:.05,pour:null,nP:0,aim:0,plu:0,fle:0,reprise:0,tChute:0,mort:null,z:'',debut:0,sansPiece:0,gr,tr:0,cabS:0,bandeau:[],
    q:{dist:0,score:0,pieces:0,animaux:0,saltos:0,doubles:0,triples:0,cables:0,cableM:0,long:0,bout:0,rebonds:0,feux:0,pulv:0,gouffres:0,saltoG:0,paroiS:0,parois:0,lianes:0,ponts:0,ballons:0,tornades:0,jarres:0,boucles:0,arches:0,volM:0,semes:0,combo:0,figs:0,rasants:0,bonus:0,secPiece:0,suiteC:0,glaceM:0,eauM:0,saltoC:0,ballonS:0,vmax:0}};
  P=J.P={x:0,y:0,vx:0,vy:0,v:0,a:0,w:0,et:'sol',rot:0,air:0,c:null,pose:0,sq:0,dbl:0,vol:0,volR:0,volA:0,volN:0,cy:9,buf:9,pg:0};
  M.neuf({R:mulb(gr),U:m==='M'?()=>0:m==='D'?()=>1:uV,x0:x=>m==='V'?Math.floor(x/3000)*3000:0,dif:x=>borne((x-600)/9500,0,1),calme:S.mode==='calme',voyage:m==='V',planche:S.a.planche>0||S.libre,cor:S.a.cor||(S.libre?3:0),radio:S.a.radio>0||S.libre,zone:S.mode==='descente'&&S.boussole&&S.st.boussole>0&&(m==='D')===(['dunes','canyon','cite'].includes(S.boussole))&&m!=='V'?S.boussole:null,semer:()=>E.pour&&E.pour.on&&P.x-E.pour.x0>450});
  P.y=M.h(0);P.a=Math.atan(M.p(0));Perso.poser('assis');const c=Perso.cou(0,P.y,P.a);Perso.ruban0(c[0],c[1]);trace=[];hist=[];ois=[];lent=1;tLent=0;for(const p of part)p.t=9;Ciel.U=m==='D'?1:0;Ciel.cite=0;J.etat='menu';cam.x=0;cam.s=1;poseCam(1)};
J.depart=()=>{if(J.etat!=='menu')return;J.etat='jeu';P.v=5;S.parties++;if(S.mode==='descente'&&S.boussole&&S.st.boussole>0){S.st.boussole--;if(!S.st.boussole)S.boussole=null}garder();gerbe(0,P.y,10,3,solC());Son.depart()};
// --- figures
const NOM=['','Salto','Double salto','Triple salto','Quadruple salto'],PTS=[0,10,60,200,500];
const fig=(n,p)=>{if(E.mode==='calme'){return{n,p}}const f={n,p,t:J.T};E.co.push(f);return f};
const salto=i=>{const p=i<5?PTS[i]:500+400*(i-4),n=NOM[i]||i+' saltos';E.q.saltos++;if(i===2)E.q.doubles++;if(i===3)E.q.triples++;if(E.sal&&E.co.includes(E.sal)){E.sal.n=n;E.sal.p=p;E.sal.t=J.T}else E.sal=fig(n,p);if(P.gV)E.q.saltoG++;if(P.balV){E.q.ballonS++;P.balV=0}P.cabSal=1;Son.salto(i);
  if(P.et==='vol')P.vol=10};
const encaisser=()=>{const n=E.co.length;E.q.suiteC=Math.max(E.q.suiteC,E.cabS);E.cabS=0;P.cabSal=0;P.balV=0;if(!n){Son.pose(.4);return 0}const t=E.co.reduce((s,f)=>s+f.p,0)*n;E.coT+=t;E.q.combo=Math.max(E.q.combo,t);E.q.figs=Math.max(E.q.figs,n);E.ruban=Math.min(1,E.ruban+.09*n+Math.min(.34,t/2200));E.boost=Math.max(E.boost,Math.min(4,1.5+.5*(n-1))*(S.perso===3||S.perso===5?1.55:1));E.bandeau={n,t,T:J.T};E.co=[];E.sal=null;Son.encaisser(n,t);J.vibrer(n>2?3:2);gerbe(P.x,P.y,6+n*3,4+n,solC(),.2);cam.sec=Math.min(.35,.08*n);return t};
const poseCam=q=>{const W=G.W,h=G.H,vh=Math.max(17.5,24*h/W),sol=M.h(P.x),alt=Math.max(0,sol-P.y-3),vf=borne((P.et==='vol'?P.vv||16:P.v||P.vx)-12,0,16)/16,z=1+.24*vf+Math.min(.75,alt/26),dt=J.dt||.016;cam.z+=((J.etat==='menu'?.86:z)-cam.z)*(1-Math.exp(-dt*(alt>4?2.2:1.3)));if(q)cam.z=J.etat==='menu'?.86:1;const vh2=vh*cam.z,ec=h/vh2,lg=W/ec;cam.e=ec;const fx=W<h?.27:.31;cam.x=P.x+lg*(.5-fx);
  const av=(M.h(P.x+16)-sol)*.3,cy=P.y+borne(av,-3,5)-vh2*(J.etat==='menu'?(W<h?.1:.07):W<h?.12:.1)+Math.min(alt*.42,vh2*.3);if(q)cam.y=cy;else{const d=cy-cam.y;cam.y+=d*(1-Math.exp(-dt*(P.et==='vol'||alt>5?5.5:6.5)))+(J.etat==='jeu'?Math.min(3,Math.abs(P.vyM||0))*Math.sign(P.vyM||0)*dt*.4:0)}};
// --- fin, protections
const relever=(x,y)=>{P.et='sol';P.x=x;P.y=y;P.v=13;P.a=Math.atan(M.p(x));P.rot=0;P.w=0;E.mort=null;E.boost=2.2;E.inv=2.4;lent=1;tLent=0;Son.etouffe(0);const c=Perso.cou(P.x,P.y,P.a);Perso.ruban0(c[0],c[1])};
const chute=c=>{if(P.et==='chute'||J.auto==='dieu'&&c!=='gouffre')return;if(E.inv>0&&c!=='gouffre'){E.boost=Math.max(E.boost,.4);if(P.et!=='sol'&&c==='tete'){P.a=Math.atan(M.p(P.x))}return'ok'}
  E.co=[];E.sal=null;E.cabS=0;P.c=null;E.causes=c;P.v0=Math.max(6,P.vx||P.v);if(c==='gouffre'){P.et='chute';P.trou=1}else{P.et='chute';P.trou=0;P.vx=P.v0*.75;P.vy=-5;P.w=-7;P.y=Math.min(P.y,M.h(P.x)-.1);gerbe(P.x,P.y,26,7,solC(),.26)}E.tChute=0;lent=.32;tLent=.5;cam.sec=.5;Son.chute();J.vibrer(4);E.ruban*=.3;if(E.pour&&c==='pris')E.pour.pris=1};
const finChute=()=>{const c=E.causes,g=c==='gouffre';if(E.mode==='calme'){const x=g?finTrou():P.x;nettoyer(x);relever(x,M.h(x));return}
  if(g&&S.st.piolet>0){S.st.piolet--;garder();const x=finTrou();nettoyer(x);relever(x,M.h(x));dire('Piolet utilisé');return}if(!g&&S.st.casque>0){S.st.casque--;garder();if(E.pour)E.pour=null;nettoyer(P.x);relever(P.x,M.h(P.x));dire('Casque utilisé');return}
  J.etat='fin';E.q.dist=P.xM;Ecrans.fin()};
const finTrou=()=>{let x=P.x;while(M.t(x)===1||M.t(x)===4)x+=1;return x+4};
const nettoyer=x=>{for(const o of M.O)if((o.t==='rocher'||o.t==='feu'||o.t==='jarre')&&o.x>x-3&&o.x<x+38)o.mort=1};
J.reprendre=()=>{let x=E.causes==='gouffre'?finTrou():P.x;E.reprise=1;E.pour=null;nettoyer(x);relever(x,M.h(x));J.etat='jeu';E.fini=0};
const dire=t=>Ecrans.dire(t);
// --- décollages
const quitter=(vx,vy)=>{P.nat=0;P.et='air';P.vx=vx;P.vy=vy;P.air=0;P.cy=0;P.ras=0;P.gV=0;Son.glisse(0)};
const saut=()=>{const p=per(),th=Math.atan(P.et==='cable'?P.pc:M.p(P.x)),j=M.SAUT*p.s*(1+borne((P.v-12)*.012,-.05,.14));const c=Math.cos(th),s=Math.sin(th);if(P.et==='cable'&&P.c){const o=P.c;if(o.x1-P.x<2.2&&o.st!=='toit'||o.st==='toit'&&o.x1-P.x<2.2){fig('Bout de câble',250);E.q.bout++}finCable()}quitter(P.v*c+j*s,P.v*s-j*c);P.nat=0;P.rot=0;P.dbl=1;P.buf=9;P.cy=9;Son.saut();J.vibrer(1);gerbe(P.x,P.y,7,3,solC())};
const finCable=()=>{const o=P.c;if(!o)return;E.q.cableM+=P.cl;P.c=null};
const collisions=dt=>{for(const o of proches){if(o.mort)continue;const dx=P.x-o.x;
  if(o.t==='rocher'||o.t==='jarre'||o.t==='feu'){if(Math.abs(dx)>o.l+.45)continue;const top=M.h(o.x)-o.e;if(P.y<top||P.et==='vol'&&P.y<top+.4)continue;
    const fort=E.boost>.05||E.fle>0||S.perso===2&&P.v>21;if(P.et==='air'&&P.vy>1&&P.py<top+o.e*.7&&!fort&&o.t!=='jarre'){P.vy=-10.6;P.vx=Math.max(P.vx,11)+.8;P.y=top-.05;P.sq=1;fig(o.t==='feu'?'Rebond brûlant':'Rebond',o.t==='feu'?150:80);E.q[o.t==='feu'?'feux':'rebonds']++;Son.rebond(o.t);J.vibrer(3);gerbe(P.x,P.y,8,5,o.t==='feu'?[255,170,60]:solC());continue}
    if(fort||E.inv>0&&!(E.plu>0)){o.mort=1;E.q.pulv++;if(o.t==='jarre'){E.q.jarres++;for(let i=0;i<10;i++)M.P.push({x:o.x+2+i*1.1,y:M.h(o.x)-1.6-Math.sin(i/9*PI)*2,f:0});M.P.sort((a,b)=>a.x-b.x)}else fig('Brisé',50);Son.brise(o.t);J.vibrer(3);cam.sec=.3;eclats(o.x,M.h(o.x),16,o.t==='jarre'?teinte([200,96,54],.5):o.t==='feu'?[255,140,50]:teinte(mix(C.re,[90,120,140],.4)));gerbe(o.x,M.h(o.x),12,6,solC());P.x+=0;continue}
    if(E.plu>0)continue;chute(o.t);return}
  if(o.t==='ballon'){const r=o.r,cy=o.y+r,d=Math.abs(dx);if(d<r*.92&&P.vy>0&&P.et==='air'){const top=cy-Math.sqrt(r*r-dx*dx);if(P.y>=top&&P.py<=top+.5+P.vy*dt*2){P.vy=-17.2;P.vx=Math.max(P.vx,12);P.y=top-.02;o.q=1;P.sq=1.6;P.balV=1;fig('Ballon',60);E.q.ballons++;Son.rebond('ballon');J.vibrer(3)}}}
  else if(o.t==='tornade'){if(Math.abs(dx)<3.4&&!o.v){o.v=1;E.q.tornades++;P.tor=o;if(P.et==='cable')finCable();if(P.et!=='air'&&P.et!=='vol')quitter(Math.min(P.v,13),-6);Son.tornade();J.vibrer(4)}}
  else if(o.t==='arche'){if(!o.v&&dx>0){o.v=1;const y0=M.h(o.x)+.4;if(P.et==='vol'&&P.y<y0-1.5&&P.y>y0-o.e-o.l*.55){fig('Arche',240);E.q.arches++;P.vol=Math.max(P.vol,10-P.volN);Son.objectif()}}}
  else if(o.t==='bonus'){if(!o.pris&&Math.abs(dx)<1.7&&Math.abs(P.y-1-(M.h(o.x)-o.h))<2.6){o.pris=1;prendre(o.k)}}
  else if(o.t==='caisse'){if(o.Y===undefined)o.Y=M.h(o.x)-11;if(o.x-P.x<34&&!o.sol){o.Y+=dt*2.6;const g=M.h(o.x)-.45;if(o.Y>g){o.Y=g;o.sol=1}}if(!o.pris&&Math.abs(dx)<1.6&&Math.abs(P.y-1-o.Y)<2.4){o.pris=1;eclats(o.x,o.Y+.4,8,teinte([160,100,56],.5));if(o.g<.55)prendre(o.g<.28?'aimant':'fleur');else{for(let i=0;i<14;i++)M.P.push({x:o.x+2+i,y:M.h(o.x+2+i)-1.2,f:0});M.P.sort((a,b)=>a.x-b.x);Son.brise('jarre')}}}
  else if(o.t==='dormeur'){if(!o.et&&dx>-1&&E.mode!=='calme'){o.et=1;poursuite('A',o.x)}}
  else if(o.t==='ruine'&&o.guet){if(!o.et&&dx>3&&E.mode!=='calme'){o.et=1;poursuite('L',o.x)}}
}};
const prendre=q=>{E.q.bonus++;Son.bonus();J.vibrer(2);if(q==='aimant')E.aim=6+3*S.a.aimant;else if(q==='plume')E.plu=5+2.5*S.a.plume;else if(q==='fleur')E.fle=5+2.5*S.a.plume;else if(q==='cor'){Son.cor();dire('Le troupeau arrive')}};
const poursuite=(t,x)=>{if(E.pour&&E.pour.on)return;E.nP++;E.pour={t,x:x-2,y:M.h(x),x0:x,on:1,v:9,vm:13.1+Math.min(5,E.nP*.75),d:.7,cri:0,saut:0};Son.reveil(t);dire(t==='A'?'L’ancien est réveillé':'Un lémurien te suit')};
const majPour=dt=>{const q=E.pour;if(!q)return;if(q.pris){q.x+=(P.x-1.6-q.x)*dt*3;q.y=M.h(q.x);return}if(!q.on){q.t2+=dt;if(q.t2>4)E.pour=null;return}q.d-=dt;if(q.d>0)return;const dx=P.x-q.x;let vm=q.vm;if(dx>24)vm+=5;else if(dx>15)vm+=1.6;if(dx<3.2&&P.et!=='sol')vm=Math.min(vm,Math.max(8,P.vx-1));q.v+=(vm-q.v)*dt*1.4;q.x+=q.v*dt;
  const t=M.t(q.x);let h=hist.find(z=>z.x>=q.x);const ca=q.t==='L'&&h&&h.c;if((t===1||t===4&&M.O.some(o=>o.t==='pont'&&o.x0<q.x+1&&o.x1>q.x-1&&o.f.some(f=>f)))&&!ca&&P.x>q.x+2){q.on=0;q.t2=0;E.q.semes++;S.tot.semes++;Son.seme();dire(q.t==='A'?'Ancien semé':'Lémurien semé');return}
  const g=ca?h.y:M.h(q.x);q.y+=(g-q.y)*Math.min(1,dt*(ca?14:30));if(q.t==='L'&&!ca)q.y=Math.min(q.y,g);if(P.x-q.x0>1500){q.on=0;q.t2=0;dire('Il abandonne');return}
  if(P.x-q.x<1.35&&Math.abs(P.y-q.y)<(P.et==='sol'?2:1.3)&&P.et!=='vol'&&P.et!=='chute'&&!(E.boost>0)&&!(E.inv>0)&&!E.fle)chute('pris');else if(q.x>P.x-1.2)q.x=P.x-1.2;
  if(Math.random()<dt*9)grain(q.x-.8,q.y-.1,2,-1.5,.5,.18,solC(),6,.7)};
// --- vol plané
J.peutVoler=()=>J.etat==='jeu'&&E.ruban>=.995&&(S.a.cape>0||S.libre)&&(P.et==='sol'||P.et==='air'||P.et==='cable');
J.voler=()=>{if(!J.peutVoler())return;if(P.et==='cable')finCable();P.et='vol';P.vv=Math.max(17,P.v||P.vx);P.volA=-.85;P.vol=9+S.a.cape;P.volG=.75;P.volR=0;P.volN=0;P.a=-.75;P.rot=0;P.air=0;P.tor=null;Son.cape();J.vibrer(4);gerbe(P.x,P.y,16,6,solC())};
const finVol=()=>{E.ruban=.35;P.et='air';P.vx=Math.max(10,P.vv*Math.cos(P.volA));P.vy=P.vv*Math.sin(P.volA);P.a=norme(P.volA);P.rot=0;Son.capeFin()};
// --- un pas de physique
const pas=dt=>{const p=per();P.py=P.y;P.px=P.x;P.air+=dt;P.cy+=dt;P.buf+=dt;const E2=E.boost>0;
  if(P.et==='sol'){const sl=M.p(P.x),th=Math.atan(sl),t=M.t(P.x);let cible=(12+10*E.ruban)*p.v;if(E2)cible+=6;if(t===2)cible+=5;if(t===3)cible+=sl>.12?8:-1.5;const lourd=p.g>1.2?(P.v>16?1.25:.7):1;P.v+=((cible-P.v)*(P.v<cible?(E2?1.7:.62)*lourd:.42)+7.5*Math.sin(th))*dt;P.v=borne(P.v,7.5,31);
    const nx=P.x+P.v*Math.cos(th)*dt,nt=M.t(nx);if(nt===1){P.x=nx;P.y+=P.v*Math.sin(th)*dt;quitter(P.v*Math.cos(th),P.v*Math.sin(th)-1);P.rot=0;P.g0=1;return}
    const th2=Math.atan(M.p(nx+.4)),cb=(th2-th)/(P.v*dt+.4)*P.v*P.v;if(cb>GR*Math.cos(th)*1.75&&P.v>13){P.x=nx;P.y+=P.v*Math.sin(th)*dt-.01;quitter(P.v*Math.cos(th),P.v*Math.sin(th));P.rot=0;P.nat=1;return}
    P.x=nx;P.y=M.h(nx);P.vx=P.v*Math.cos(th);P.vy=P.v*Math.sin(th);P.a+=norme(th-P.a)*Math.min(1,dt*20);P.w=0;if(t===2)E.q.glaceM+=P.v*dt;if(t===3)E.q.eauM+=P.v*dt;
    if(t===4)casserPont();E.pg+=0;if(P.buf<.14){saut();return}}
  else if(P.et==='air'){if(P.tor){const o=P.tor,h=M.h(o.x)-P.y;P.vy+=(-15-P.vy)*dt*3;P.vx+=((o.x+1.4-P.x)*2.4+3.2-P.vx)*dt*4;if(h>21||P.x>o.x+7){P.tor=null;P.vx=Math.max(P.vx,13);P.balV=0;Son.capeFin()}}else P.vy=Math.min(27,P.vy+GR*dt);
    if(!P.tor)P.vx+=(Math.max(11,P.vx)-P.vx)*dt*.8;
    P.x+=P.vx*dt;P.y+=P.vy*dt;P.v=Math.hypot(P.vx,P.vy);const gz=M.t(P.x)===1;if(gz)P.gV=1;
    if(tenu){const w=proches.find(o=>o.t==='paroi'&&P.x>o.x0+.3&&P.x<o.x1-.5&&P.y>o.y0+3.5&&P.y<o.y1);if(w&&(S.a.planche||S.libre)){P.et='paroi';P.c=w;w.tr=[];P.w=0;E.q.parois++;P.v=Math.max(13,P.vx);P.vy=Math.min(P.vy,2);P.rot=0;Son.glisse(5);J.vibrer(2);return}}
    // rotation
    const w=TAU/p.t;let cib=0;const vise=Math.atan(M.t(P.x+P.vx*.3)===1?.12:M.p(P.x+P.vx*.3)),d=norme(P.a-vise);
    if(tenu&&(tAppui>.09||P.dbl===2)){cib=-w;P.w+=(cib-P.w)*Math.min(1,dt*22);P.fl=1}else{const pres=(M.h(P.x+P.vx*.15)-P.y)<3.2&&P.vy>0;if(Math.abs(d)<2.1)cib=borne(-d*4.6,pres?-7:-5.2,pres?5.5:P.fl&&d<-.9?.4:2.6);else cib=-3;P.w+=(cib-P.w)*Math.min(1,dt*10)}
    P.a+=P.w*dt;P.rot-=P.w*dt;const nb=Math.floor((P.rot+.42)/TAU);if(nb>(P.nb||0)){P.nb=nb;salto(nb)}if(P.rot<.5&&nb<=0)P.nb=0;
    // tête près du sol
    if(!gz){const tx=P.x+2*Math.sin(P.a),ty=P.y-2*Math.cos(P.a),ht=M.h(tx)-ty;if(Math.cos(P.a)<-.25&&M.t(tx)!==1){if(ht<-.45){if(chute('tete')!=='ok')return}else if(ht<.75&&!P.ras){P.ras=1;P.rasT=1}}}
    if(P.rasT&&Math.cos(P.a)>.2){P.rasT=0;if(P.nb>0){fig('Rasant',300);E.q.rasants++;lent=.45;tLent=.16}}
    // câbles
    for(const c of proches){if(c.t!=='cable'||c.casse||P.x<c.x0||P.x>c.x1)continue;const y1=M.cy(c,P.x),y0=M.cy(c,Math.max(c.x0,P.px)),pc=(M.cy(c,Math.min(c.x1,P.x+.4))-M.cy(c,Math.max(c.x0,P.x-.4)))/.8;if(P.y>=y1&&P.py<=y0+.12&&P.vy>pc*P.vx-1){const di=norme(P.a-Math.atan(pc));if(Math.abs(di)<1.35){surCable(c,pc);return}}}
    if(!gz&&P.y>=M.h(P.x)){const h=M.h(P.x);if(P.y-h>1.6){P.x=P.px;chute('gouffre');P.vx=0;return}atterrir()}
    else if(gz){const g=proches.find(o=>o.t==='gouffre'&&P.x>=o.x0&&P.x<=o.x1);if(g&&P.y>Math.max(g.y0,g.y1)+11)chute('gouffre')}}
  else if(P.et==='cable'){const o=P.c,pc=(M.cy(o,Math.min(o.x1,P.x+.5))-M.cy(o,Math.max(o.x0,P.x-.5)))/(Math.min(o.x1,P.x+.5)-Math.max(o.x0,P.x-.5)),th=Math.atan(pc);P.pc=pc;P.v+=((13+9*E.ruban+(E2?5:0)-P.v)*.4+10*Math.sin(th))*dt;P.v=borne(P.v,9.5,29);const l=P.v*dt;P.x+=l*Math.cos(th);P.vx=P.v*Math.cos(th);P.vy=P.v*Math.sin(th);P.cl+=l;P.cT+=dt;P.y=M.cy(o,Math.min(P.x,o.x1));P.a+=norme(th-P.a)*Math.min(1,dt*18);P.w=0;
    const nv=10+Math.floor(P.cl/2)*5;if(P.cf&&P.cf.p!==nv)P.cf.p=nv;if(P.cl>=60&&!P.lg){P.lg=1;fig('Très longue glisse',300);E.q.long++;Son.objectif()}E.q.longM=Math.max(E.q.longM||0,P.cl);
    if(o.st==='fanion'||o.st==='liane'){const nb=Math.floor((o.x1-o.x0)/(o.st==='liane'?1.15:1.5)),i=Math.floor((P.x-o.x0)/(o.x1-o.x0)*nb);if(i>0&&i<nb&&!o.f[i]){o.f[i]=1;Son.fanion(P.cl);J.vibrer(0);grain(P.x,P.y+.4,P.vx*.35,-3,1.6,.26,teinte(o.st==='liane'?[74,172,104]:[[255,201,60],[47,181,155],[74,144,226],[242,123,181],[255,90,74]][i%5],.7),5,1,2)}}
    if(o.st==='liane'&&P.cT>1.2){o.casse={x:P.x,t:0};Son.brise('liane');J.vibrer(3);finCable();quitter(P.vx,P.vy+1);P.rot=0;P.nb=0;return}
    if(P.buf<.14){saut();return}
    if(P.x>=o.x1-.02){const s=proches.find(c=>c!==o&&c.t==='cable'&&Math.abs(c.x0-o.x1)<1.2&&Math.abs(M.cy(c,c.x0)-M.cy(o,o.x1))<1.2);if(s){P.c=s;P.x=Math.max(P.x,s.x0+.01);E.q.cables++;P.cT=0;if(s.st==='toit')Son.glisse(6);else Son.glisse(4)}else{finCable();quitter(P.vx,P.vy-1.5);P.rot=0;P.nb=0}}}
  else if(P.et==='paroi'){const o=P.c;P.v+=(17+5*E.ruban-P.v)*dt*.8;P.vy+=(3.1-P.vy)*dt*1.5;P.vx=P.v;P.x+=P.vx*dt;P.y+=P.vy*dt;P.a+=norme(Math.atan2(P.vy,P.vx)-P.a)*Math.min(1,dt*10);const L=o.tr;if(!L.length||P.x-L[L.length-2]>.5)L.push(P.x,P.y+.02);if(Math.random()<.35)grain(P.x-.8,P.y,3,1+Math.random()*2,.8,.13,teinte([214,150,104],.5),14);
    if(!tenu||P.x>o.x1-.6){const v=!tenu;P.c=null;quitter(P.vx,v?-9.2:P.vy-5);P.rot=0;P.nb=0;P.dbl=1;if(v){fig('Saut de paroi',20);E.q.paroiS++;Son.saut();J.vibrer(1)}}}
  else if(P.et==='vol'){P.vol-=dt;const haut=M.h(P.x)-P.y;let r;if(tenu)r=-2.75*(haut>30&&Math.cos(P.volA)>0&&Math.sin(P.volA)<.1?.0:1);else if((P.volG-=dt)>0)r=0;else{const d=norme(P.volA-.3);r=borne(-d*2.6,-2.6,2.1)}P.volA+=r*dt;P.volR-=r*dt;if(!tenu&&Math.abs(norme(P.volA))<1)P.volR=Math.max(0,P.volR-dt*4);if(P.volR>TAU*.97){P.volR-=TAU;fig('Boucle',40);E.q.boucles++;P.volN++;P.vol=Math.max(P.vol,10-P.volN*1.5);Son.boucle();J.vibrer(2)}
    const a=P.volA;P.vv+=(GR*.62*Math.sin(a)+(19-P.vv)*.35)*dt;P.vv=borne(P.vv,12,32);P.vx=P.vv*Math.cos(a);P.vy=P.vv*Math.sin(a);if(haut>34&&P.vy<0)P.vy*=Math.max(0,1-(haut-34)/8);P.x+=P.vx*dt;P.y+=P.vy*dt;P.a=a;E.q.volM+=Math.max(0,P.vx*dt);P.v=P.vv;E.ruban=Math.max(.35,borne(P.vol/10,0,1));
    if(M.t(P.x)===1&&P.y>M.h(P.x)-1&&P.vy>0){P.volA=norme(P.volA);P.volA-=dt*6}else if(P.y>=M.h(P.x)-.02){P.volR=0;E.ruban=.35;P.vx=Math.max(12,P.vx);Son.capeFin();P.a=norme(P.volA);if(Math.cos(P.a)<.2){chute('tete');return}atterrir(1);return}if(P.vol<=0)finVol()}
  else if(P.et==='chute'){E.tChute+=dt/Math.max(.3,lent)*lent;if(P.trou){P.vy+=GR*dt;P.vx*=1-dt*2;P.x+=P.vx*dt;P.y+=P.vy*dt;P.a-=dt*3}else{P.vy+=GR*dt;P.vx*=1-dt*1.5;P.x+=P.vx*dt;P.y+=P.vy*dt;const h=M.h(P.x);if(M.t(P.x)===1)P.vx*=.8;if(P.y>=h){P.y=h;if(P.vy>2){P.vy*=-.32;gerbe(P.x,P.y,8,4,solC())}else P.vy=0;P.vx*=1-dt*2.4;P.w*=1-dt*3}P.a+=P.w*dt}}
};
const surCable=(o,pc)=>{const th=Math.atan(pc);P.et='cable';P.c=o;P.v=Math.max(11,P.vx*Math.cos(th)+Math.max(0,P.vy*Math.sin(th)));P.cl=0;P.cT=0;P.lg=0;P.pc=pc;P.y=M.cy(o,P.x);const n=P.a-th;P.a=th+norme(n);P.nb=0;P.rot=0;if(P.cabSal)E.q.saltoC++;P.cabSal=0;P.balV=0;P.gVc=P.gV;P.cf=fig(o.st==='toit'?'Toit':o.st==='liane'?'Liane':o.st==='coque'?'Épave':'Câble',10);E.sal=null;E.q.cables++;E.cabS++;if(o.st==='liane')E.q.lianes++;Son.glisse(o.st==='toit'?6:4);Son.cable();J.vibrer(2);P.sq=.7;P.buf=tenu&&tAppui<.12?tAppui:9};
const atterrir=doux=>{const x=P.x,sl=M.p(x),th=Math.atan(sl),d=norme(P.a-th);if(!doux&&Math.abs(d)>.93){if(E.plu>0||E.fle>0){P.a=th}else if(chute('tete')!=='ok'){P.y=M.h(x);return}}
  // un tour presque fini compte quand il est posé proprement
  if(!doux){const n=Math.round((P.rot+.0)/TAU);if(n>(P.nb||0)&&P.rot>4.9)salto(n)}
  if(P.gV){E.q.gouffres++;fig('Gouffre',50);P.gV=0;Son.gouffre()}const vn=Math.abs(P.vy*Math.cos(th)-P.vx*Math.sin(th));P.et='sol';P.y=M.h(x);P.v=borne(P.vx*Math.cos(th)+P.vy*Math.sin(th)*(sl>0?.6:1),9,29);P.a=th+d;P.rot=0;P.nb=0;P.fl=0;P.tor=null;P.dbl=0;P.sq=Math.min(1.5,vn*.11);gerbe(x,P.y,Math.min(16,3+vn|0),2+vn*.3,solC());J.vibrer(1);encaisser();Son.glisse(1);if(tenu&&tAppui<.12){P.buf=tAppui}};
const casserPont=()=>{const o=proches.find(q=>q.t==='pont'&&P.x>=q.x0&&P.x<=q.x1);if(!o)return;if(!o.v){o.v=1;E.q.ponts++}const n=Math.floor((o.x1-o.x0)/.95),i=Math.floor((P.x-1.6-o.x0)/(o.x1-o.x0)*(n+1));if(i>=0&&i<=n&&!o.f[i]){o.f[i]={t:0,vx:(Math.random()-.5)*2,r:(Math.random()-.5)*7};Son.planche()}};
J.appui=()=>{if(J.etat==='menu'){J.depart();return}if(J.etat!=='jeu')return;tenu=true;tAppui=0;if(P.et==='sol'||P.et==='cable'){saut();tAppui=0}else if(P.et==='air'){const bas=P.nat&&!P.fl&&M.t(P.x)!==1&&M.h(P.x)-P.y<1.2;if(P.cy<.13&&!P.fl||bas){P.et='sol';P.v=Math.max(P.v,10);const g=M.t(P.x)===1;if(g){const vx=P.vx;quitter(vx,-M.SAUT);P.dbl=1;P.rot=0;P.cy=9;Son.saut()}else saut()}else{if((S.perso===4||S.perso===5)&&P.dbl===1){P.dbl=0;P.vy=Math.min(P.vy,0)-8.2;Son.saut();gerbe(P.x,P.y,8,3,[255,255,255]);tAppui=0}else{P.dbl=P.dbl===1?2:P.dbl;P.buf=0}}}};
J.lache=()=>{tenu=false;if(P&&P.dbl===2)P.dbl=0};
// --- monde vivant
const vie=dt=>{const T=J.T;for(const o of proches){if(o.t==='animal'){if(o.et>1)continue;if(!o.y)o.y=M.h(o.x);const d=o.x-P.x;if(!o.et&&d<17)o.et=1;if(o.et===1){const v=d<6?11.2:9.4;o.vx+=(v-o.vx)*dt*2;o.x+=o.vx*dt;const h=M.h(o.x);if(o.s){o.vs+=GR*dt;o.y+=o.vs*dt;if(o.y>=h&&M.t(o.x)!==1){o.y=h;o.s=0}if(o.y>h+25)o.et=3}else{o.y=h;if(M.t(o.x+2)===1||Math.random()<dt*.5){o.s=1;o.vs=M.t(o.x+2)===1?-9:-4.5}}o.a=o.s?o.vs*.03:Math.atan(M.p(o.x));if(o.x<P.x-30)o.et=3;
      if(Math.abs(P.x-o.x)<1.7&&Math.abs(P.y-o.y)<2.6&&E.mode!=='calme'){o.et=2;E.q.animaux++;S.tot.animaux++;Son.animal();J.vibrer(1);for(let i=0;i<9;i++)grain(o.x,o.y-1.2,P.vx*.7+(Math.random()-.5)*5,-2-Math.random()*4,.8,.18,[255,246,220],5)}}else o.y=M.h(o.x)}
    else if(o.t==='pin'){if(!o.f&&o.g<.55&&Math.abs(o.x-P.x)<1.4&&P.y<M.h(o.x)-1.6){o.f=1;o.sec=1;Son.neige();for(let i=0;i<14;i++)grain(o.x+(Math.random()-.5)*2,M.h(o.x)-o.h*(.3+.5*Math.random()),1.5,1,1.3,.13,[255,255,255],7,.9)}if(o.sec>0)o.sec=Math.max(0,o.sec-dt*1.6)}
    else if(o.t==='cable'&&o.casse)o.casse.t+=dt;else if(o.t==='pont'){for(const f of o.f)if(f)f.t+=dt}else if(o.t==='ballon'&&o.q>0)o.q=Math.max(0,o.q-dt*1.1);
    if((o.t==='pin'||o.t==='palmier'||o.t==='colonne')&&!o.oi&&o.x-P.x<9){o.oi=1;if(hz(Math.round(o.x*7),301)<.09)envol(o.x,M.h(o.x)-(o.h||6)*.8)}}
  for(const b of ois){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(-.6-b.vy)*dt*.8;b.vx+=(17+b.g*5-b.vx)*dt*.6}if(ois.length&&ois[0].t>9)ois.shift();
  for(const p of part){if(p.t>=p.d)continue;p.t+=dt;p.vy+=p.g*dt;if(p.f===2){p.vx*=1-dt*1.5;p.x+=Math.sin(p.t*8+p.a)*dt*1.5}p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.f&&p.y>M.h(p.x)+.05&&M.t(p.x)!==1){p.y=M.h(p.x);p.vx*=.5;p.vy=0}}
  if(P.et==='sol'&&P.v>8){const n=dt*P.v*(1.1+(E.boost>0?1.5:0)),t=M.t(P.x),c=t===3?mix(C.eau,[255,255,255],.6):solC();for(let q=n;q>Math.random();q--)grain(P.x-1-Math.random()*.4,P.y-.05,P.vx*.42,-1-Math.random()*P.v*(t===3?.24:.14),.35+Math.random()*.4,.09+Math.random()*.13,c,12,.9)}
  if(E.boost>0&&(S.perso===3||S.perso===5)&&Math.random()<.5)grain(P.x-1.2,P.y-1,P.vx*.3,1,.4,.2,[255,180,60],0,.8);
  // pièces
  for(const c of M.P){if(c.x>P.x+16)break;if(c.f){c.f+=dt*3.2;continue}const dx=c.x-P.x,dy=c.y-(P.y-1);const d=dx*dx+dy*dy;if(E.aim>0&&d<120){const q=dt*22/Math.sqrt(d+.5);c.x-=dx*q;c.y-=dy*q}if(d<2.5&&E.mode!=='calme'){c.f=.01;E.q.pieces++;E.pc++;Son.piece(T-E.tP<.45?++E.nS:(E.nS=0));E.tP=T;J.vibrer(0)}}};
const envol=(x,y)=>{const ci=Ciel.U>.5,n=3+Math.random()*4|0,L=ci?[[62,199,180],[255,90,120],[255,201,60]]:[mix(C.re,[20,20,40],.4)];for(let i=0;i<n;i++)ois.push({x:x+i*.7,y:y-i%2*.6,vx:8+Math.random()*6,vy:-6-Math.random()*4,t:0,g:Math.random(),c:L[i%L.length]});Son.oiseaux()};
// météo : chaque épisode s'annonce, puis se retire
const CIBLE={};const ALL=['neige','brume','orage','tempete','arc','filantes','aurore','lucioles'];
const meteo=dt=>{if(J.ph&&J.ph.meteo)return;const n=meteoN;n.t-=dt;if(n.t<=0){if(n.type){const o=n.type==='orage'&&C.nuit<.3;n.type=null;n.t=o?26:35+Math.random()*50;for(const a of ALL)CIBLE[a]=0;if(o)CIBLE.arc=1}else{CIBLE.arc=0;const u=Ciel.U,nu=C.nuit>.5;const L=u<.5?(nu?['aurore','aurore','neige','filantes','brume']:['neige','neige','brume','orage','neige']):(nu?['filantes','lucioles','lucioles','filantes','orage']:['tempete','tempete','orage','brume']);n.type=L[Math.random()*L.length|0];n.t=30+Math.random()*60;CIBLE[n.type]=.75+.25*Math.random()}}
  for(const a of ALL){const c=CIBLE[a]||0;Wx[a]+=borne(c-Wx[a],-dt/7,dt/8)}const vt=Math.max(Wx.orage*.8,Wx.tempete,Wx.neige*.25,.08);Wx.vent+=(vt-Wx.vent)*dt*.4;
  if(Wx.eclair>0){Wx.eclair=Math.max(0,Wx.eclair-dt*2.6);if(Wx.eclair>.3&&Wx.eclair<.5&&!meteoN.re&&Math.random()<.3){Wx.eclair=.9;meteoN.re=1}}if(Wx.orage>.6&&Math.random()<dt*.13){meteoN.re=0;Ciel.eclairer();Son.tonnerre(.5+Math.random()*1.6)}};
J.meteo=t=>{for(const a of ALL){CIBLE[a]=0;Wx[a]=a===t?1:0}if(t)CIBLE[t]=1;meteoN.t=60;meteoN.type=t||null;Wx.vent=t==='tempete'?1:t==='orage'?.8:.1};
// --- mise à jour d'une image
const maj=dt=>{J.dt=dt;J.T+=dt;const jeu=J.etat==='jeu';if(tLent>0){tLent-=dt;if(tLent<=0)lent=1}J.lent=J.lent===undefined?1:J.lent+(lent-J.lent)*Math.min(1,dt*14);let d=dt*J.lent;tAppui+=dt;
  proches=M.O.filter(o=>o.x>P.x-62&&o.x<P.x+46);
  if(jeu){const x0=P.x,y0=P.y;const n=Math.max(1,Math.ceil(d/.0085));if(J.auto&&J.auto!=='dieu')J.pilote(d);for(let i=0;i<n;i++){pas(d/n);if(P.et!=='chute')collisions(d/n)}P.vyM=(P.vyM||0)+(((P.y-y0)/d)-(P.vyM||0))*Math.min(1,d*3);
    if(P.et==='air'||P.et==='paroi'||P.et==='cable'){if(P.et!=='air'||P.vy<0)E.pt=0}
    E.boost=Math.max(0,E.boost-d);E.inv=Math.max(0,(E.inv||0)-d);E.aim=Math.max(0,E.aim-d);E.plu=Math.max(0,E.plu-d);E.fle=Math.max(0,E.fle-d);if(P.et==='sol')E.ruban=Math.max(0,E.ruban-d*(E.ruban>=.995?.0:.034));if(E.ruban>=.995){E.pl=(E.pl||0)+d;if(E.pl>9&&P.et==='sol'){E.ruban=.98;E.pl=0}}else E.pl=0;if(E.boost>0&&E.fle)E.boost=E.boost;
    P.xM=Math.max(P.xM||0,P.x);E.q.dist=P.xM;E.q.vmax=Math.max(E.q.vmax,P.v);if(!E.q.pieces)E.q.secPiece=P.xM;E.q.score=Math.round(P.xM+E.coT+E.q.animaux*50);
    hist.push({x:P.x,y:P.y,c:P.et==='cable'});if(hist.length>260)hist.shift();majPour(d);M.avancer(P.x+230);if(Math.random()<.02)M.elaguer(P.x);const z=M.zone(P.x);if(z!==E.z){E.z=z;Son.zone(z)}
    const cu=E.m==='V'?uV(P.x):E.m==='D'?1:0;Ciel.U=cu;Ciel.cite+=((z==='cite'?1:0)-Ciel.cite)*dt*.12;if(P.et==='sol'&&M.t(P.x)===0){trace.push(P.x,P.y);if(trace.length>160)trace.splice(0,2)}else if(trace.length&&trace[trace.length-1]!==null)trace.push(null,null);
    if(P.et==='chute'&&E.tChute>(P.trou?.55:.95)&&!E.fini){E.fini=1;finChute();if(J.etat==='jeu')E.fini=0}
    Objectifs.suivre();Ecrans.jeu()}
  if(J.etat==='menu'){P.y=M.h(0)}
  if(J.etat!=='pause'&&J.etat!=='photo'){vie(d);Ciel.t+=dt/240;meteo(dt);
    // poses
    let po='glisse',vi=9;if(J.etat==='menu')po='assis';else if(P.et==='chute')po='chute';else if(P.et==='cable')po='cable';else if(P.et==='paroi')po='paroi';else if(P.et==='vol')po='vol';else if(P.et==='air'){po=Math.abs(P.w)>3?'salto':P.air<.12?'saut':P.vy>4&&M.h(P.x)-P.y<2.5?'glisse':'saut';vi=Math.abs(P.w)>3?11:9}else if(E.boost>0||P.v>21)po='elan';if(P.et==='sol'&&E.bandeau.n>2&&J.T-E.bandeau.T<.9)po='bravo';Perso.viser(po,dt*Math.max(.4,J.lent),vi);P.sq+=(0-P.sq)*Math.min(1,dt*9);
    const c=Perso.cou(P.x,P.y,P.a,1-P.sq*.1);Perso.rubanMaj(c[0],c[1],P.vx,P.vy,J.etat==='menu'?.25:E.ruban,d,J.T);poseCam()}
  cam.sec=Math.max(0,cam.sec-dt*1.4);Ciel.maj();Son.maj(P,E,dt)};
// --- dessin
const vue={};
const dessin=()=>{const W=G.W,h=G.H;let e=cam.e,cx=cam.x,cy=cam.y;const ph=J.ph;if(ph){e*=ph.z;cx+=ph.x;cy+=ph.y}const se=cam.sec*cam.sec*1.6;cx+=Math.sin(J.T*61)*se*.3;cy+=Math.cos(J.T*53)*se*.4;
  const ox=W/2-cx*e,oy=h/2-cy*e;vue.T=J.T;vue.J=P.et==='cable'?P:null;vue.yb=(h-oy)/e+.5;const x0=(0-ox)/e,x1=(W-ox)/e;Ciel.vx=P.vx;
  G.debut();Ciel.dessine(cx,M.h(P.x)*e+oy,J.T);G.mat(e,0,0,e,ox,oy);C.uM=1-Ciel.U;
  M.dessine(1,x0,x1,vue);M.dessine(0,x0,x1,vue);M.dessine(2,x0,x1,vue);M.dessine(3,x0,x1,vue);M.piste(x0,x1,vue.yb,e,J.T);
  // trace de la planche
  {let n=0;const X=vue.X||(vue.X=new Float32Array(90)),Y=vue.Y||(vue.Y=new Float32Array(90)),kt=k(mix(C.sb,C.re,.2),.5);const fin=()=>{if(n>2)G.ruban(X,Y,n,u=>.05+.13*u,kt);n=0};for(let i=0;i<trace.length;i+=2){if(trace[i]===null){fin();continue}X[n]=trace[i];Y[n]=trace[i+1]+.2;n++}fin()}
  M.dessine(5,x0,x1,vue);M.pieces(x0,x1,vue);M.dessine(9,x0,x1,vue);
  for(const b of ois){const q=Math.sin(b.t*(13+b.g*3))*.55,kk=k(b.c,Math.min(1,9-b.t));G.tri(b.x,b.y,b.x-.75,b.y-.15-q,b.x-.1,b.y+.17,kk);G.tri(b.x,b.y,b.x+.75,b.y-.2-q,b.x+.1,b.y+.17,kk)}
  const q=E.pour;if(q&&(q.d<=0||q.t==='A')){if(q.t==='A')Perso.ancien(q.x,q.y,Math.atan(M.p(q.x)),J.T,1);else Perso.lemurien(q.x,q.y,Math.atan(M.p(q.x))*.6,J.T,0)}
  if(J.etat!=='photo'||1){const sol=M.h(P.x);if(P.et!=='sol'&&M.t(P.x)!==1){const o=borne(1-(sol-P.y)/11,0,1);if(o>0){const a=Math.atan(M.p(P.x));G.garder();G.dep(P.x,sol+.12);G.tour(a);G.disque(0,0,1.15,k(C.re,.32*o),.13);G.rendre()}}
    if(E.aim>0)G.halo(P.x,P.y-1,4.2+.3*Math.sin(J.T*7),k([255,120,110],.2*Math.min(1,E.aim)));if(E.fle>0)G.halo(P.x,P.y-1,3,k([255,150,210],.55*Math.min(1,E.fle)));if(E.plu>0)G.halo(P.x,P.y-1,3,k([130,190,255],.5*Math.min(1,E.plu)));if(E.inv>0)G.halo(P.x,P.y-1,2.6,k([255,255,255],.35*Math.min(1,E.inv)));
    if(E.boost>0&&J.etat==='jeu')for(let i=0;i<7;i++){const u=(J.T*3+hz(i,401))%1;G.trait(P.x-2-u*9,P.y-.3-hz(i,402)*2.3,P.x-3.6-u*9,P.y-.3-hz(i,402)*2.3+(P.vy/P.vx||0)*-1.6,.06,k([255,255,255],.5*(1-u)))}
    const lis=borne(C.nuit*.9+Wx.orage*.8+Wx.tempete*.8+Wx.brume*.6,0,1);Perso.rubanDessine(S.perso,E.ruban>=.995||P.et==='vol'?1:0,J.T);Perso.planchiste(P.x,P.y,P.a,S.perso,{T:J.T,sq:P.sq,cape:P.et==='vol',gaz:E.boost>0,lis})}
  for(const p of part){if(p.t>=p.d||p.x<x0-1||p.x>x1+1)continue;const u=1-p.t/p.d,kk=k(p.c,p.o*Math.min(1,u*1.8));if(p.f===1){const a=p.a+p.t*7,r=p.r*1.3;G.tri(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,p.x+Math.cos(a+2.2)*r,p.y+Math.sin(a+2.2)*r,p.x+Math.cos(a+4)*r,p.y+Math.sin(a+4)*r,kk)}else if(p.f===2){const a=Math.sin(p.t*7+p.a);G.tri(p.x-.24,p.y,p.x+.24*a,p.y-.05,p.x,p.y+.5,kk)}else G.disque(p.x,p.y,p.r*(.5+.5*u),kk,undefined,8)}
  G.mat(1,0,0,1,0,0);Ciel.devant(cx,vue.yb,J.T);G.envoi()};
J.dessin=dessin;J.maj=maj;
// --- pilote d'essai : joue tout seul pour vérifier que tout est franchissable
J.pilote=()=>{if(P.et==='sol'){const v=Math.max(P.v,9),pr=proches.find(o=>!o.mort&&(o.t==='rocher'||o.t==='feu'||o.t==='jarre')&&o.x>P.x&&o.x-P.x<v*.36+o.l);const t1=M.t(P.x+v*.09),t0=M.t(P.x);if(pr&&E.boost<=.3&&E.fle<=0||t1===1&&t0!==1)J.appui()}else if(P.et==='air'){const h=M.h(P.x+P.vx*.3)-P.y,mu=proches.some(o=>o.t==='paroi'&&P.x>o.x0-1&&P.x<o.x1-3&&P.y>o.y0+4);if(mu){if(!tenu)J.appui()}else if(J.auto==='salto'&&h>4.6&&P.rot<.3&&!tenu&&P.vy<6){J.appui()}else if(tenu&&tAppui>.06&&(J.auto!=='salto'||P.rot>4.4||h<2))J.lache()}else if(P.et==='paroi'){if(P.x>P.c.x1-2.2)J.lache()}else if(tenu)J.lache()};
// --- résolution et boucle
const NIV=[2.5,2,1.6,1.25];let nr=0,der=0,cpt=0,som=0,mau=0,raf=0;
J.taille=()=>{const W=innerWidth,h=innerHeight;G.taille(W,h,Math.min(devicePixelRatio||1,NIV[nr]));J.st.res=G.r;if(P)poseCam(1)};
const boucle=t=>{raf=requestAnimationFrame(boucle);let dt=(t-der)/1000;if(der&&dt<.0045)return;der=t;if(!(dt>0)||dt>.25)dt=1/60;cpt++;som+=dt;if(cpt===45){const m=som/45;J.st.fps=Math.round(1/m);if(m>.0205&&document.visibilityState==='visible'){if(++mau>1&&nr<NIV.length-1&&m<.045){nr++;mau=0;J.taille()}}else mau=0;cpt=0;som=0}
  // pas de temps lissé : évite les micro-saccades quand l'horloge du navigateur tremble
  for(const f of[1/120,1/60,1/30])if(Math.abs(dt-f)<.0022)dt=f;dt=Math.min(dt,.05);if(J.etat!=='pause'&&J.etat!=='photo')maj(dt);else{J.dt=dt;J.T+=J.etat==='photo'?0:0;Ciel.maj();Son.maj(P,E,dt)}dessin()};
J.lancer=()=>{J.taille();J.neuf();Ciel.t=S.t;Ciel.maj();raf=requestAnimationFrame(boucle)};J.arreter=()=>cancelAnimationFrame(raf);
J.pause=()=>{if(J.etat==='jeu'){J.etat='pause';tenu=false;return true}};J.suite=()=>{J.etat='jeu';der=0};
// --- vibrations : l'interrupteur système d'iOS, seul accès possible depuis une page web
const VIB=[[0],[0],[0,45],[0,40,90],[0,45,95,150,230]];let tv=0;J.vibrer=n=>{if(!S.r.vib)return;const t=performance.now();if(navigator.vibrate){if(n||t-tv>70){tv=t;navigator.vibrate([5,9,14,24,60][n])}return}const h=document.getElementById('hap');if(!('switch'in HTMLInputElement.prototype)||n===0&&t-tv<130)return;tv=t;for(const d of VIB[n])d?setTimeout(()=>h.click(),d):h.click()};
addEventListener('resize',()=>{clearTimeout(J.tr);J.tr=setTimeout(J.taille,60)});
}
