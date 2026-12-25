// Musique qui se recompose, ambiance des lieux et effets. Tout est dans la même gamme : jouer ajoute à la musique.
{
const AC=window.AudioContext||window.webkitAudioContext;let ctx=null,bus={},maitre,lpM,hpM,bruit,verb,flux={},voix=0;
const BUF={},att=[];window.SONS=o=>{for(const i in o)att.push([i,o[i]])};
const oct=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
let dc;const dec=ab=>new Promise((ok,no)=>{dc=dc||new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100);const p=dc.decodeAudioData(ab,ok,no);p&&p.catch&&p.catch(no)});
const debut=b=>{const d=b.getChannelData(0);let m=0;for(let i=0;i<Math.min(d.length,44100);i+=3)m=Math.max(m,Math.abs(d[i]));let i=0;while(i<d.length&&Math.abs(d[i])<m*.05)i++;return Math.max(0,i/b.sampleRate-.004)};
const boucler=b=>{const f=b.sampleRate,A=Math.floor(.7*f),B=Math.min(b.length,Math.floor(3.2*f)),X=Math.floor(.6*f);if(B-A<f*1.3)return null;const r=dc.createBuffer(1,B,f),d=r.getChannelData(0),s=b.getChannelData(0);d.set(s.subarray(0,B));for(let i=0;i<X;i++){const q=i/X*Math.PI/2;d[B-X+i]=s[B-X+i]*Math.cos(q)+s[A-X+i]*Math.sin(q)}return{b:r,a:A/f,z:B/f}};
async function charger(src){await new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=no;document.head.append(e)});for(const[ins,o]of att.splice(0)){const T={};await Promise.all(Object.keys(o).map(async n=>{try{const b=await dec(oct(o[n]));T[n]={b,o:debut(b)};if(['cordes','choeur','violoncelle','flute','bambou','anche'].includes(ins))T[n].l=boucler(b)}catch(e){}o[n]=null}));BUF[ins]=T}}
const salle=(c,s,d)=>{const n=c.sampleRate*s|0,b=c.createBuffer(2,n,c.sampleRate);for(let q=0;q<2;q++){const x=b.getChannelData(q);let l=0;for(let i=0;i<n;i++){const t=i/n,a=.2+.75*t;l=l*a+(Math.random()*2-1)*(1-a);x[i]=l*Math.pow(1-t,d)*Math.min(1,i/(c.sampleRate*.02))}}return b};
const gain=(v,vers)=>{const g=ctx.createGain();g.gain.value=v;g.connect(vers);return g};
const filtre=(t,f,q,vers)=>{const x=ctx.createBiquadFilter();x.type=t;x.frequency.value=f;x.Q.value=q;x.connect(vers);return x};
function brancher(c){ctx=c;const co=c.createDynamicsCompressor();co.threshold.value=-12;co.ratio.value=4;co.attack.value=.006;co.release.value=.28;co.connect(c.destination);maitre=gain(2.7,co);
  verb=c.createConvolver();verb.buffer=salle(c,3.4,2.4);const vr=gain(.9,maitre),vh=filtre('highpass',180,.3,vr);verb.connect(vh);
  bus.musique=gain(S.r.musique,maitre);lpM=filtre('lowpass',18000,.4,bus.musique);hpM=filtre('highpass',20,.3,lpM);bus.m=gain(1,hpM);const ev=gain(1,verb);bus.mv=gain(.55,ev);lpM.connect(bus.mv);bus.mv.gain.value=.5*S.r.musique;
  bus.ambiance=gain(S.r.ambiance,maitre);bus.effets=gain(S.r.effets,maitre);bus.ev=gain(.3,verb);bus.effets.connect(bus.ev);bus.av=gain(.22,verb);bus.ambiance.connect(bus.av);
  bruit=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=bruit.getChannelData(0);let b0=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b0=.985*b0+.015*w;d[i]=w*.75+b0*2.2}for(let i=0;i<4000;i++){const q=i/4000;d[i]=d[i]*q+d[d.length-4000+i]*(1-q)}
  const fl=(n,t,f,q,vers)=>{const s=c.createBufferSource();s.buffer=bruit;s.loop=true;s.loopEnd=bruit.duration-4000/c.sampleRate;const g=gain(0,vers),x=filtre(t,f,q,g);s.connect(x);s.start(0,Math.random());flux[n]={g:g.gain,f:x.frequency,q:x.Q}};
  fl('glisse','bandpass',900,.7,bus.effets);fl('grave','lowpass',260,.5,bus.effets);fl('vent','bandpass',420,.8,bus.ambiance);fl('souffle','lowpass',180,.4,bus.ambiance);fl('pluie','highpass',2600,.4,bus.ambiance);fl('eau','bandpass',1100,.9,bus.ambiance);fl('sable','bandpass',2300,.6,bus.ambiance);fl('siffle','bandpass',1500,9,bus.ambiance);
  const o=c.createOscillator();o.type='triangle';const g=gain(0,bus.effets);o.connect(g);o.start();flux.corde={g:g.gain,f:o.frequency}}
const ouvrir=()=>{if(!ctx){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}try{brancher(new AC({latencyHint:'interactive'}))}catch(e){return}}if(ctx.state!=='running'&&ctx.resume)ctx.resume().catch(()=>{})};
const va=(p,v,q)=>{p.setTargetAtTime(v,ctx.currentTime,q)};
const PREC={piano:1.5,cordes:.8,choeur:.75,harpe:1.4,violoncelle:1.15,flute:.8,bambou:.95,anche:.65,pizz:1.5,kalimba:1.4},TENU={cordes:1,choeur:1,violoncelle:1,flute:1,bambou:1,anche:1};
function note(ins,p,t,v,dur=1.5,o={}){const T=BUF[ins];if(!ctx||!T||voix>Son.lim)return;let q=null;for(const x in T)if(q===null||Math.abs(x-p)<Math.abs(q-p))q=+x;const e=T[q];if(!e)return;t=Math.max(t,ctx.currentTime);const s=ctx.createBufferSource(),g=ctx.createGain(),r=Math.pow(2,(p-q)/12),f=Math.pow(v,1.3)*PREC[ins],tenu=TENU[ins],a=o.a!==undefined?o.a:tenu?Math.min(.5,dur*.25):.002,re=o.r||(tenu?.35:ins==='piano'?.5:.4);
  if(tenu&&e.l&&dur*r>2.4){s.buffer=e.l.b;s.loop=true;s.loopStart=e.l.a;s.loopEnd=e.l.z}else s.buffer=e.b;s.playbackRate.value=r;if(o.vib)s.detune&&s.detune.setValueAtTime(0,t);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(f,t+a);g.gain.setValueAtTime(f,Math.max(t+a,t+dur));g.gain.setTargetAtTime(0,Math.max(t+a,t+dur),re);let d=g;if(ctx.createStereoPanner&&o.pan!==undefined){d=ctx.createStereoPanner();d.pan.value=o.pan;g.connect(d)}s.connect(g);d.connect(o.bus||bus.m);s.start(t,e.o);s.stop(t+dur+re*6);voix++;s.onended=()=>{voix--}}
// --- bruitages de synthèse
const souffle=(t,d,f,q,v,ty='bandpass',f2,vers)=>{if(!ctx)return;const s=ctx.createBufferSource(),g=ctx.createGain(),x=ctx.createBiquadFilter();t=Math.max(t,ctx.currentTime);s.buffer=bruit;x.type=ty;x.frequency.setValueAtTime(f,t);if(f2)x.frequency.exponentialRampToValueAtTime(f2,t+d);x.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d*.2));g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(x).connect(g).connect(vers||bus.effets);s.start(t,Math.random()*2);s.stop(t+d+.05)};
const ton=(t,f,f2,d,v,ty='sine',vers,a=.004)=>{if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();t=Math.max(t,ctx.currentTime);o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g).connect(vers||bus.effets);o.start(t);o.stop(t+d+.03)};
// --- harmonie : ré majeur en montagne, ré dorien dans le désert
const GA=[[0,2,4,5,7,9,11],[0,2,3,5,7,9,10]],PEN=[[0,2,4,7,9],[0,3,5,7,10]];
const PR=[[ [[0,0,4,7,14],[-3,0,4,9,11],[-7,0,4,5,9],[-5,2,7,9,14]], [[-7,0,4,9,11],[0,2,4,7,12],[-10,2,5,9,12],[-3,0,4,9,14]], [[-3,0,4,9,14],[-7,-3,0,4,9],[0,0,4,7,14],[4,-1,4,7,11]], [[0,0,2,7,11],[4,-1,2,7,11],[-7,0,4,9,12],[-7,0,3,5,8]] ],
[ [[0,0,3,7,14],[-2,2,5,10,14],[-7,0,5,9,14],[0,0,3,7,10]], [[-4,0,3,8,12],[-2,2,5,10,12],[0,0,3,7,14],[-5,2,5,7,10]], [[0,0,3,7,10],[-5,-2,2,7,10],[-7,0,3,5,9],[-2,-2,2,5,12]] ]];
const TH=[{m:5,b:[[[0,-3],[1,0],[1.5,1],[2.5,2],[4,1]],[[0,0],[1.5,-2],[2.5,-3]],[[0,-3],[1,0],[1.5,1],[2.5,4],[4,2]],[[0,1],[2,0]]]},
{m:7,b:[[[0,4],[1.5,2],[3,1],[4,2],[5.5,0]],[[0,1],[2,-1],[3.5,0]],[[0,4],[1.5,5],[3,4],[4,2],[5.5,1]],[[0,0]]]},
{m:5,b:[[[0,2],[2,1],[3,-1]],[[0,0],[3,-3]],[[0,2],[2,4],[3,1]],[[0,0]]]},
{m:7,b:[[[0,0],[1,1],[2,2],[4,4],[5.5,2]],[[0,3],[2,2],[4,0]],[[0,-1],[1,0],[2,1],[4,2]],[[0,-3],[3,0]]]},
{m:5,b:[[[0,4],[.5,5],[1,4],[2.5,2]],[[0,1],[3,2]],[[0,4],[.5,5],[1,7],[2.5,4]],[[0,2],[2.5,1]]]}];
const al=Math.random,ch=l=>l[al()*l.length|0];
let sec=null,tM=0,mo=0,acc=[0,0,4,7,14],etat={},nbS=0;
const RE=62,deg=(d,g)=>{const n=GA[g],o=Math.floor(d/7);return RE+n[((d%7)+7)%7]+12*o};
const ajuste=(d,g,a)=>{const pc=a.slice(1).map(x=>((x%12)+12)%12),z=x=>pc.includes(((deg(x,g)-RE)%12+12)%12);return z(d)?d:z(d-1)?d-1:z(d+1)?d+1:d};
const nouvelle=()=>{const g=mo;nbS++;const e=etat,cal=e.calme,men=e.menu,th=ch(TH),nuit=C.nuit>.5;const si=!(sec&&sec.si)&&(nbS%5===0||al()<(nuit?.25:.1));sec={g,m:th.m,pr:ch(PR[g]),th,i:0,n:cal?4:th.m===7?4:al()<.5?4:6,si:si&&!men,oct:nuit?-1:al()<.25?1:0,tr:ch([0,0,0,2,-2]),dr:al()<.35?.3:0,ord:al()<.25?[2,1,0,3]:[0,1,2,3],co:al()<(cal?.45:.62),ins:null,ac:ch(['arp','blocs','arp','vide'])};
  sec.ins=men?'violoncelle':g?ch(nuit?['bambou','anche']:['anche','bambou','kalimba']):nuit?ch(['violoncelle','harpe']):C.aube>.4?ch(['harpe','flute']):ch(['flute','flute','harpe','violoncelle'])};
function mesure(t){const bat=60/(etat.menu?62:etat.calme?52:74+4*(etat.elan||0)),s=sec,L=s.m*bat,a=acc=s.pr[s.i%s.pr.length],g=s.g,og=Wx.orage>.5,cal=etat.calme;const fin=s.i===s.n-1;
  // fond : nappe de cordes et basse
  const vn=(etat.menu?.2:.35)*(og?1.25:1);a.slice(1).forEach((x,i)=>note('cordes',RE-12+x+(x<0?12:0),t+i*.05,vn*(i===3?.75:1),L*.96,{a:L*.34,r:.9,pan:[-.4,.3,-.15,.45][i]}));note('violoncelle',RE-24+a[0]+(a[0]<-5?12:0),t,.28,L*.9,{a:.8,r:.8,pan:-.1});
  const jouer=(ins,d,b,v,du,o={})=>note(ins,deg(d,g)+(o.o||0),t+b*bat+(al()-.5)*.018,v*(.9+.2*al()),du,o);
  const bar=s.th.b[s.ord[s.i%4]];
  if(etat.menu){if(s.i%2===0||al()<.6)bar.forEach(([b,d],i)=>jouer('violoncelle',ajuste(d+s.tr,g,b?[0,...a.slice(1),14]:a),b,.5,((bar[i+1]?bar[i+1][0]:s.m)-b)*bat*.96,{o:-12,a:.09,r:.3,pan:.1}))}
  else{const jp=!s.si&&!og&&etat.t0>5;
    if(jp){bar.forEach(([b,d],i)=>{if(i&&al()<s.dr)return;const D=(b%1===0&&b<2?ajuste(d+s.tr,g,a):d+s.tr);jouer('piano',D,b,(i?.52:.6)*(C.nuit>.5?.92:1),2.6,{o:12*s.oct,r:.9,pan:.12});if(al()<.12)jouer('piano',D+4,b+.5,.22,1.6,{o:12*s.oct,r:.7,pan:.35})});
      if(s.ac==='arp'){const n=s.m*2;for(let i=0;i<n;i++){if(al()<.28)continue;const x=a[1+[0,2,1,3,2][i%5]%4];note('piano',RE-12+x,t+i*bat/2+(al()-.5)*.012,.2+.05*(i%5===0),1.3,{r:.5,pan:-.25})}}else if(s.ac==='blocs')for(const b of[0,s.m===5?3:4])a.slice(1,4).forEach((x,i)=>note('piano',RE-12+x,t+b*bat+i*.03,.2,2.4,{r:.8,pan:-.2}))}
    else if(og&&al()<.4)note('piano',RE-12+a[1],t+bat,.26,3,{r:1.2});
    if(s.co&&!og&&etat.t0>9){if(s.ins==='harpe'||s.ins==='kalimba'){const n=4+al()*4|0,b0=al()<.5?0:s.m-n/2;for(let i=0;i<n;i++)note(s.ins,RE+[0,4,7,12,16,19,24][Math.min(6,i)]*0+a[1+i%4]+12*(i/4|0)+(s.ins==='kalimba'?12:0),t+(b0+i*.5)*bat,.34-.02*i,1.8,{pan:-.4+i*.11})}
      else if(s.i%2===(s.si?0:1)){const q=s.th.b[s.i%2?3:1];q.forEach(([b,d],i)=>jouer(s.ins,ajuste(d+(s.ins==='violoncelle'?0:2),g,a),b+.02,s.ins==='flute'?.42:.46,((q[i+1]?q[i+1][0]:s.m)-b)*bat*.9,{o:s.ins==='violoncelle'?-12:s.ins==='flute'?12:0,a:.12,r:.3,pan:-.35}))}}
    // élan : cordes pincées et percussions feutrées
    if(etat.elan>.35&&!cal){const v=.16+.2*etat.elan;for(let b=0;b<s.m;b+=.5){if(b%1&&al()<.45)continue;note('pizz',RE-12+a[1+(b*2)%4],t+b*bat,v*(b===0?1.2:.85),.5,{pan:.3})}for(const b of s.m===5?[0,3]:[0,2,4]){ton(t+b*bat,92,48,.42,.16*etat.elan,'sine',bus.m);souffle(t+b*bat,.09,500,.5,.05*etat.elan,'lowpass',0,bus.m)}}
    if(etat.pour&&!cal)for(let b=0;b<s.m;b++){ton(t+b*bat,58,40,.3,.24,'sine',bus.m);ton(t+(b+.22)*bat,52,38,.25,.13,'sine',bus.m)}
    if(etat.envol>.3){[a[1],a[2],a[4]].forEach((x,i)=>note('choeur',RE+x,t+i*.06,.2*etat.envol,L*.94,{a:.7,r:.8,pan:i*.35-.35}));note('cordes',RE+12+a[3],t,.2*etat.envol,L*.9,{a:.9,r:.8,pan:.2})}}
  s.i++;if(s.i>=s.n)nouvelle();return L}
// --- ambiance : petits événements selon le lieu, l'heure et le temps
let tA=0,tG=0;const am=()=>bus.ambiance;
const pepi=(f,v)=>{const t=ctx.currentTime,n=2+al()*4|0;for(let i=0;i<n;i++)ton(t+i*(.09+al()*.05),f*(1+al()*.3),f*(.8+al()*.5),.07+al()*.05,v,'sine',am(),.012)};
const EV={cloche:()=>{const t=ctx.currentTime;for(const[m,v]of[[1,.05],[2.01,.03],[2.76,.022],[5.4,.008]])ton(t,293*m,0,3.4,v,'sine',am())},clochettes:()=>{const t=ctx.currentTime;for(let i=0;i<4;i++)ton(t+al()*.9,1500+al()*900,0,.4,.014,'triangle',am())},oiseau:()=>pepi(2600+al()*1200,.018),rapace:()=>{const t=ctx.currentTime;ton(t,1900,1150,.75,.022,'sawtooth',am(),.06);ton(t+.95,1700,1050,.6,.009,'sawtooth',am(),.06)},hibou:()=>{const t=ctx.currentTime;ton(t,410,380,.3,.05,'sine',am(),.05);ton(t+.45,400,350,.55,.055,'sine',am(),.06)},grillon:()=>{const t=ctx.currentTime,f=4100+al()*500;for(let i=0;i<9;i++)ton(t+i*.055,f,0,.035,.011,'sine',am(),.006)},insecte:()=>{const t=ctx.currentTime;ton(t,3300,3500,1.4,.008,'sawtooth',am(),.4)},goutte:()=>ton(ctx.currentTime,900+al()*700,1700,.09,.04,'sine',am()),neige:()=>souffle(ctx.currentTime,.7,700,.5,.07,'lowpass',240,am()),fanions:()=>{for(let i=0;i<4;i++)souffle(ctx.currentTime+i*.08+al()*.05,.05,1500,1.2,.05,'bandpass',0,am())},cailloux:()=>{for(let i=0;i<5;i++)ton(ctx.currentTime+i*.1+al()*.08,700+al()*900,0,.04,.03,'triangle',am())},bruleur:()=>souffle(ctx.currentTime,1.5,520,.4,.13,'lowpass',220,am()),bois:()=>ton(ctx.currentTime,190,120,.16,.05,'triangle',am()),rire:()=>pepi(1100,.014)};
const LIEU={alpages:['clochettes','clochettes','oiseau'],foret:['neige','oiseau','neige'],village:['cloche','fanions','bois'],cretes:['neige'],ruines:['neige','rapace'],dunes:['bruleur','insecte'],canyon:['rapace','cailloux','cailloux'],cite:['goutte','goutte','oiseau','insecte','rire']};
const pent=n=>{const p=PEN[mo];return RE+12+p[n%5]+12*Math.floor(n/5)};
let gl=0,vs=1;
const Son=window.Son={lim:46,get flux(){return flux},prets(){return Object.keys(BUF).length},ouvrir,charger,note,brancher,get t(){return ctx?ctx.currentTime:0},get ctx(){return ctx},get acc(){return acc},
volumes(){if(!ctx)return;va(bus.musique.gain,S.r.musique,.05);va(bus.mv.gain,.5*S.r.musique,.05);va(bus.ambiance.gain,S.r.ambiance,.05);va(bus.effets.gain,S.r.effets,.05)},
dormir(){if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})},reveiller(){if(ctx)ctx.resume().catch(()=>{})},
programmer(t){while(tM<t){if(!sec)nouvelle();tM+=mesure(tM)}},init(t,e){tM=t;etat=e;sec=null},
maj(P,E,dt){if(!ctx||ctx.state!=='running'||!E)return;const t=ctx.currentTime,je=Jeu.etat,vol=P.et==='vol',sol=Math.max(0,Monde.h(P.x)-P.y);mo=Ciel.U>.5?1:0;
  const me=je==='menu';if(etat.menu!==me||etat.calme!==(E.mode==='calme')){etat={menu:me,calme:E.mode==='calme',t0:0,elan:0,envol:0};sec=null;tM=Math.max(t+.15,Math.min(tM,t+1.2))}
  etat.t0+=dt;etat.elan+=((je==='jeu'&&(E.ruban>.55||E.pour&&E.pour.on)?1:0)-etat.elan)*dt*.25;etat.envol+=((vol||P.tor||sol>9?1:0)-etat.envol)*dt*.9;etat.pour=je==='jeu'&&E.pour&&E.pour.on&&E.pour.d<0;
  if(BUF.piano&&BUF.cordes){if(tM<t)tM=t+.1;if(tM<t+.4){if(!sec)nouvelle();tM+=mesure(tM)}}
  const pa=je==='pause'||je==='photo',v=Math.min(1.4,(P.v||0)/20),so=P.et==='sol'&&je==='jeu',ty=so?Monde.t(P.x):0;
  // glisse
  let g=0,f=700,gr=0;if(so){g=.05+.13*v;f=620+1500*v;gr=.09*v;if(ty===2){g*=.75;f=3200+1500*v}else if(ty===3){f=1300+500*Math.sin(t*23);g*=1.25}else if(ty===4){f=420;g*=1.2;gr*=1.6}else if(mo){f*=1.55;g*=.8}}else if(P.et==='paroi'&&je==='jeu'){g=.17;f=430;gr=.26}else if(P.et==='cable'&&je==='jeu'){g=P.c&&P.c.st==='toit'?.12:.035;f=P.c&&P.c.st==='toit'?700:2600}
  va(flux.glisse.g,g,so?.03:.016);va(flux.glisse.f,f,.04);va(flux.grave.g,gr,.03);
  const cor=P.et==='cable'&&je==='jeu'&&P.c.st!=='toit';va(flux.corde.g,cor?.045:0,.02);if(cor)va(flux.corde.f,440*Math.pow(2,(pent(0)-69+Math.min(24,P.cl*.4))/12),.05);
  // vent, pluie, sable, eau
  const z=E.z,hw=z==='cretes'?.05:z==='canyon'?.035:0,w=.018+.03*Wx.vent+hw+Math.min(.13,sol*.008)+(vol?.05:0)+.02*v,lf=1+.35*Math.sin(t*.5)+.2*Math.sin(t*1.3),mu=pa?.35:1-(.45*Wx.neige);
  va(flux.vent.g,w*lf*mu*1.6,.12);va(flux.vent.f,300+500*Math.min(1,sol/14)+240*v+140*Math.sin(t*.37),.15);va(flux.souffle.g,(.05+.06*mo+.24*Wx.tempete)*mu,.2);va(flux.siffle.g,(z==='canyon'?.05:z==='cretes'?.03:0)*Math.max(0,Math.sin(t*.4))*mu,.3);va(flux.siffle.f,900+350*Math.sin(t*.7),.2);
  va(flux.pluie.g,Wx.orage*.085*mu,.2);va(flux.sable.g,(Wx.tempete*.1+Wx.neige*.004)*mu,.2);const ea=(ty===3||z==='cite')?.05+.02*Math.sin(t*7):0;va(flux.eau.g,ea*mu,.2);
  va(hpM.frequency,vol||sol>12?150:20,.4);
  tA-=dt;if(tA<0&&!pa){tA=2.2+al()*5;const L=(LIEU[z]||LIEU[mo?'dunes':'alpages']).slice();if(C.nuit>.5)L.push('grillon','grillon',mo?'grillon':'hibou');const e=ch(L);if(!(C.nuit>.5&&(e==='oiseau'||e==='rapace'))&&Wx.orage<.5)EV[e]()}
  if(E.pour&&E.pour.on&&E.pour.d<0&&je==='jeu'){tG-=dt;const d=Math.max(0,1-(P.x-E.pour.x)/26);if(tG<0){tG=E.pour.t==='A'?.13+(vs=1-vs)*.09:.9+al()*1.2;if(E.pour.t==='A')ton(t,150+al()*30,70,.09,.05+.3*d*d,'triangle');else for(let i=0;i<3;i++)ton(t+i*.13,900+al()*300,1500,.09,.02+.07*d,'square')}}
  const fe=Monde.O.find(o=>o.t==='feu'&&Math.abs(o.x-P.x)<22);if(fe&&al()<dt*16)souffle(t,.03,1800+al()*2500,2,.05,'bandpass',0,am())},
glisse(n){gl=n},
clic(n=0){if(ctx)note('harpe',pent(n),ctx.currentTime,.4,.8,{bus:bus.effets})},
depart(){ouvrir();if(ctx)souffle(ctx.currentTime,.7,400,.5,.2,'bandpass',1600)},
saut(){const t=Son.t;souffle(t,.2,900,.6,.17,'bandpass',2400)},
salto(n){const t=Son.t;souffle(t,.22,1300,1.2,.14,'bandpass',500);note('harpe',pent(2+n*2),t,.3,1.2,{bus:bus.effets})},
pose(v){const t=Son.t;ton(t,120,52,.16,.34*v+.1);souffle(t,.18,700,.5,.2,'lowpass',250)},
encaisser(n,p){const t=Son.t;ton(t,130,46,.24,.42);souffle(t,.35,1100,.4,.24,'lowpass',240);const a=acc.slice(1);a.slice(0,Math.min(4,1+n)).forEach((x,i)=>note('harpe',RE+12+x,t+i*.045,.42,2,{bus:bus.effets,pan:i*.2-.3}));if(n>3)a.forEach((x,i)=>note('choeur',RE+x,t+.05,.22,1.4,{bus:bus.effets,a:.15}));if(p>2000)note('piano',RE+24+a[0],t+.24,.5,2,{bus:bus.effets})},
rebond(k2){const t=Son.t;if(k2==='ballon'){ton(t,140,300,.5,.42,'sine');ton(t+.05,210,170,.6,.16,'triangle')}else{ton(t,440*Math.pow(2,(pent(0)-24-69)/12),0,.4,.42,'triangle');ton(t,440*Math.pow(2,(pent(2)-12-69)/12),0,.22,.2,'triangle');souffle(t,.06,2000,1,.22);if(k2==='feu')souffle(t,.4,900,.5,.2,'bandpass',2600)}},
brise(k2){const t=Son.t;souffle(t,.28,k2==='liane'?1500:2600,.7,.4,'bandpass',600);for(let i=0;i<6;i++)ton(t+.03+al()*.22,k2==='jarre'?900+al()*1400:300+al()*600,0,.07,.09,'triangle')},
cable(){const t=Son.t;note('pizz',RE+acc[1],t,.6,.5,{bus:bus.effets});souffle(t,.05,3000,2,.12)},
fanion(l){const t=Son.t;souffle(t,.04,2200,1.4,.13);note('kalimba',pent(Math.min(11,l/4|0)),t,.26,.5,{bus:bus.effets})},
piece(n){note('kalimba',pent(5+Math.min(n,12)),Son.t,.36,.7,{bus:bus.effets});ton(Son.t,440*Math.pow(2,(pent(10+Math.min(n,9))-69)/12),0,.12,.03)},
planche(){ton(Son.t,240+al()*120,130,.09,.1,'triangle')},neige(){souffle(Son.t,.5,1200,.4,.14,'lowpass',300)},
animal(){const t=Son.t;ton(t,520,820,.13,.09,'triangle',null,.02);ton(t+.12,760,600,.14,.07,'triangle',null,.02);ton(t+.02,2300,0,.4,.025)},
oiseaux(){if(ctx)for(let i=0;i<5;i++)souffle(ctx.currentTime+i*.07,.06,900,.8,.07,'bandpass',0,am())},
bonus(){const t=Son.t;[0,2,4,7].forEach((x,i)=>note('harpe',pent(3+x),t+i*.06,.42,1.4,{bus:bus.effets}))},objectif(){const t=Son.t;[5,7,9].forEach((x,i)=>note('harpe',pent(x),t+i*.13,.6,2.2,{bus:bus.effets}));Jeu.vibrer(2)},
gouffre(){const t=Son.t;acc.slice(1).forEach((x,i)=>note('piano',RE+x,t+i*.012,.42,2.4,{bus:bus.effets}));Jeu.vibrer(3)},
cor(){const t=Son.t;for(const[p,d,l]of[[RE-12,0,.9],[RE-5,.8,1.8]]){note('anche',p,t+d,.8,l,{bus:bus.effets,a:.06});note('violoncelle',p-12,t+d,.6,l,{bus:bus.effets,a:.08})}},
reveil(k2){const t=Son.t;if(k2==='A')for(let i=0;i<4;i++)ton(t+i*.19,175-i*12,120,.17,.17,'sawtooth',null,.03);else for(let i=0;i<4;i++)ton(t+i*.13,800,1700,.11,.08,'square')},
seme(){const t=Son.t;[7,5,8].forEach((x,i)=>note('flute',pent(x),t+i*.16,.5,.4,{bus:bus.effets,a:.03}))},
tornade(){const t=Son.t;souffle(t,2.6,130,.7,.55,'bandpass',900);ton(t,70,240,2.2,.14,'sine',null,.5)},
cape(){const t=Son.t;souffle(t,.12,700,.6,.45,'lowpass',300);souffle(t+.1,1.2,500,.5,.2,'bandpass',1500);acc.slice(1).forEach((x,i)=>note('harpe',RE+12+x,t+i*.05,.5,2,{bus:bus.effets}))},capeFin(){souffle(Son.t,.4,900,.6,.16,'bandpass',300)},
boucle(){const t=Son.t;if(!ctx)return;for(let i=0;i<6;i++){const g=ctx.createStereoPanner?ctx.createStereoPanner():gain(1,bus.effets);if(g.pan){g.pan.value=Math.sin(i/5*6.28)*.9;g.connect(bus.effets)}souffle(t+i*.07,.2,700+i*160,.8,.13,'bandpass',0,g)}note('harpe',pent(9),t+.3,.5,1.6,{bus:bus.effets})},
chute(){const t=Son.t;ton(t,140,38,.5,.55);souffle(t,.9,800,.4,.45,'lowpass',160);Son.etouffe(1)},
etouffe(q){if(ctx)va(lpM.frequency,q?330:18000,q?.28:.35)},tonnerre(d){if(!ctx)return;const t=ctx.currentTime+d;souffle(t,3.4,260,.3,.52,'lowpass',60,am());souffle(t,.5,900,.3,.24/(1+d),'lowpass',200,am())},zone(){}};
}
