// Son : piano et orchestre échantillonnés, réverbération de salle, percussions de synthèse.
{
const AC=window.AudioContext||window.webkitAudioContext;
let ctx=null,PAN,busSub,decal=null,maitre,busNotes,busDoux,busFond,busPerc,reverb,voix=[],bruit;
const BUF={},CLES={};
const vol={notes:.9,fond:.8};
const attente=[];
window.SONS=o=>{for(const i in o)attente.push([i,o[i]])};
const octets=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
const dec=(ab)=>new Promise((ok,non)=>{const c=dec.c||(dec.c=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100));const p=c.decodeAudioData(ab,ok,non);p&&p.catch&&p.catch(non)});
// début réel de chaque échantillon : le MP3 et le marteau laissent un court silence
function debut(b){const d=b.getChannelData(0);let m=0;for(let i=0;i<Math.min(d.length,44100);i+=3)m=Math.max(m,Math.abs(d[i]));let i=0;while(i<d.length&&Math.abs(d[i])<m*.06)i++;return Math.max(0,i/b.sampleRate-.004)}
async function charger(src,suivi){
  await new Promise((ok,non)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=non;document.head.append(e)});
  let faits=0,total=0;const L=attente.splice(0);
  for(const[,o]of L)total+=Object.keys(o).length;
  for(const[ins,o]of L){const T={},N=Object.keys(o).map(Number);
    for(let i=0;i<N.length;i+=6)await Promise.all(N.slice(i,i+6).map(async n=>{try{const b=await dec(octets(o[n]));T[n]={b,o:debut(b)};if(ins==='cordes'||ins==='choeur')T[n].l=boucler(b)}catch(e){}o[n]=null;suivi&&suivi(++faits/total)}));
    const K=Object.keys(T).map(Number);if(K.length){BUF[ins]=T;CLES[ins]=K}}
}
// son tenu : la fin est fondue dans le début, la note peut alors durer sans qu'on la relance
function boucler(b){const f=b.sampleRate,A=Math.floor(.55*f),B=Math.min(b.length,Math.floor(2.55*f)),X=Math.floor(.5*f);if(B-A<f)return null;const r=dec.c.createBuffer(1,B,f),d=r.getChannelData(0);d.set(b.getChannelData(0).subarray(0,B));const s=b.getChannelData(0);for(let i=0;i<X;i++){const k=i/X*Math.PI/2;d[B-X+i]=s[B-X+i]*Math.cos(k)+s[A-X+i]*Math.sin(k)}return{b:r,a:A/f,z:B/f}}
function salle(c,s=1.9){const n=c.sampleRate*s|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let l=0;for(let i=0;i<n;i++){const t=i/n,a=.12+.8*t;l=l*a+(Math.random()*2-1)*(1-a);d[i]=l*Math.pow(1-t,2.8)*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}}return b}
function brancher(c){
  ctx=c;maitre=c.createDynamicsCompressor();maitre.threshold.value=-13;maitre.ratio.value=3.5;maitre.attack.value=.004;maitre.release.value=.22;maitre.knee.value=10;
  const s=c.createGain();s.gain.value=1.05;maitre.connect(s).connect(c.destination);
  reverb=c.createConvolver();reverb.buffer=salle(c);const rg=c.createGain();rg.gain.value=.95;const rh=c.createBiquadFilter();rh.type='highpass';rh.frequency.value=220;reverb.connect(rh).connect(rg).connect(maitre);
  const bus=(g,env,f)=>{const a=c.createGain();a.gain.value=g;let x=a;if(f){const q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=f;q.Q.value=.3;a.connect(q);x=q}x.connect(maitre);const e=c.createGain();e.gain.value=env;x.connect(e).connect(reverb);return a};
  busNotes=bus(vol.notes,.34);busDoux=bus(vol.notes,.4,2600);busFond=bus(vol.fond,.55,5200);busPerc=bus(vol.fond,.12);
  PAN=new Map;for(const b of[busNotes,busDoux,busFond])PAN.set(b,[-.5,-.25,0,.25,.5].map(v=>{if(!c.createStereoPanner)return b;const q=c.createStereoPanner();q.pan.value=v;q.connect(b);return q}));
  busSub=c.createGain();busSub.gain.value=vol.fond;{const w=c.createWaveShaper(),k=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;k[i]=Math.tanh(x*2.6)/1.5}w.curve=k;const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=1500;busSub.connect(w).connect(l).connect(maitre)}
  bruit=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function ouvrir(){
  if(!ctx){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    try{brancher(new AC({latencyHint:'interactive'}))}catch(e){return}}
  if(ctx.state!=='running'&&ctx.resume)ctx.resume().catch(()=>{});
}
const PREC={guitare:2.4,boite:1.25,harpe:1.5,celesta:.8,pizz:1.7,cordes:1,choeur:1,piano:1.5};
// une note : instrument, hauteur, instant, force 0-1, durée en s
function note(ins,p,t,v,dur=1.2,o={}){
  if(!ctx)return null;const T=BUF[ins]||BUF.piano;if(!T)return null;const K=CLES[ins]||CLES.piano;if(!BUF[ins])ins='piano';
  let k=K[0];for(const x of K)if(Math.abs(x-p)<Math.abs(k-p))k=x;
  const e=T[k],now=ctx.currentTime;t=Math.max(t,now);
  const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=e.b;const r=Math.pow(2,(p-k)/12);s.playbackRate.value=r;
  const f=Math.pow(v,1.35)*(PREC[ins]||1)*(ins==='piano'&&p>88?.8:1);
  g.gain.setValueAtTime(f,t);const rel=ins==='piano'?.13:ins==='boite'||ins==='celesta'?.5:.22,fin=t+Math.max(dur,.12);
  g.gain.setTargetAtTime(0,fin,rel);s.connect(g).connect(PAN.get(o.fond?busFond:o.doux?busDoux:busNotes)[p<46?0:p<56?1:p<70?2:p<82?3:4]);
  s.start(t,e.o);s.stop(fin+rel*6);
  const w={s,g,t,fin};voix.push(w);s.onended=()=>{const i=voix.indexOf(w);if(i>=0)voix.splice(i,1)};
  if(voix.length>Son.max){const x=voix.shift();etouffer(x,.04)}
  return w}
function etouffer(w,c=.08){if(!w||!ctx)return;const t=ctx.currentTime;try{w.g.gain.cancelScheduledValues(t);w.g.gain.setTargetAtTime(0,t,c);w.s.stop(t+c*7)}catch(e){}}
// nappe : une seule source en boucle par voix, avec montée et descente douces
let nappes=[];
function nappe(ins,p,t,dur,v){
  const T=BUF[ins];if(!ctx||!T)return;let k=CLES[ins][0];for(const x of CLES[ins])if(Math.abs(x-p)<Math.abs(k-p))k=x;
  const e=T[k],l=e.l||{b:e.b,a:0,z:0},r=Math.pow(2,(p-k)/12),G=ctx.createGain(),s=ctx.createBufferSource(),m=Math.min(.45,dur*.35);
  t=Math.max(t,ctx.currentTime);G.gain.setValueAtTime(0,t);G.gain.linearRampToValueAtTime(v,t+m);G.gain.setValueAtTime(v,t+Math.max(m,dur-.1));G.gain.linearRampToValueAtTime(0,t+dur+.45);
  s.buffer=l.b;s.playbackRate.value=r;if(l.z){s.loop=true;s.loopStart=l.a;s.loopEnd=l.z}s.connect(G).connect(PAN.get(busFond)[[1,3,2,0,4][p%5]]);s.start(t,e.o+.02);s.stop(t+dur+.5);
  const now=ctx.currentTime;if(nappes.length>24)nappes=nappes.filter(x=>x.fin>now);nappes.push({G,L:[s],fin:t+dur+1})}
function taire(c=.12){if(!ctx)return;const t=ctx.currentTime;for(const w of voix.slice())etouffer(w,c);
  for(const n of nappes){try{n.G.gain.cancelScheduledValues(t);n.G.gain.setTargetAtTime(0,t,c);n.L.forEach(s=>{try{s.stop(t+c*7)}catch(e){}})}catch(e){}}nappes=[]}
// percussions
function souffle(t,d,f,q,v,type='bandpass'){const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=bruit;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(b).connect(g).connect(busPerc);s.start(t,Math.random()*.6);s.stop(t+d+.02)}
function grave(t,f0,f1,d,v){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.4);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(busPerc);o.start(t);o.stop(t+d+.02)}
const PERC={
  gc:(t,v=1)=>{grave(t,125,44,.3,.55*v);souffle(t,.012,1800,.6,.1*v)},
  cc:(t,v=1)=>{souffle(t,.15,1900,.7,.26*v);grave(t,220,150,.09,.12*v)},
  ch:(t,v=1)=>souffle(t,.045,8800,.9,.11*v,'highpass'),
  balai:(t,v=1)=>souffle(t,.12,4200,.5,.08*v),
  grelots:(t,v=1)=>{for(const[f,d]of[[5200,0],[6900,.011],[8300,.02]])souffle(t+d,.13,f,9,.4*v)},
  timbale:(t,v=1,p=38)=>{const f=440*2**((p-69)/12);grave(t,f*1.25,f,.7,.42*v)},
  cymbale:(t,v=1)=>{souffle(t,1.3,6200,.35,.12*v,'highpass')},
  triangle:(t,v=1)=>{for(const f of[4180,6270]){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(.025*v,t);g.gain.exponentialRampToValueAtTime(.0003,t+.8);o.connect(g).connect(busPerc);o.start(t);o.stop(t+.85)}}
};
Object.assign(PERC,{
  k8:(t,v)=>{grave(t,165,43,.34,.72*v);souffle(t,.009,2600,.6,.14*v)},
  // basse 808 : sinus saturé, pour rester audible sur un haut-parleur de téléphone
  b8:(t,v,p,d=1,s=0)=>{const f=440*2**((p-69)/12),e=t+d;for(const[m,k]of[[1,1],[2,.3]]){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(f*m*1.5,t);o.frequency.exponentialRampToValueAtTime(f*m,t+.03);if(s){o.frequency.setValueAtTime(f*m,t+d*.45);o.frequency.exponentialRampToValueAtTime(f*m*2**(s/12),t+d*.45+.13)}
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.62*v*k,t+.006);g.gain.setTargetAtTime(.3*v*k,t+.05,d*.5);g.gain.setTargetAtTime(0,e,.05);o.connect(g).connect(busSub);o.start(t);o.stop(e+.35)}},
  cl:(t,v)=>{for(const[x,k]of[[0,.5],[.011,.6],[.023,1]])souffle(t+x,k===1?.17:.02,1500,.8,.5*v*k);souffle(t+.023,.1,3600,.7,.18*v)},
  sn:(t,v)=>{souffle(t,.16,2400,.6,.36*v);grave(t,240,165,.1,.22*v)},
  hh:(t,v)=>souffle(t,.038,9200,.8,.17*v,'highpass'),
  ho:(t,v)=>souffle(t,.24,8200,.7,.15*v,'highpass')});
const perc=(n,t,v,p,d,s)=>{if(ctx&&PERC[n])PERC[n](Math.max(t,ctx.currentTime),v,p,d,s)};
// l'horloge du son avance par à-coups sur iPhone : on la lisse pour que les notes tombent régulièrement
const T0=()=>{if(!ctx)return 0;if(decal===null||ctx.state!=='running')return ctx.currentTime;return performance.now()/1000+decal};
function caler(){if(!ctx||ctx.state!=='running'){decal=null;return}const d=ctx.currentTime-performance.now()/1000;decal=decal===null||Math.abs(d-decal)>.05?d:decal+(d-decal)*.04}
window.Son={max:44,charger,caler,ouvrir,note,nappe,taire,etouffer,perc,brancher,vol,pret:i=>!!BUF[i],get t(){return T0()},get ctx(){return ctx},
  regler(n,f){vol.notes=n;vol.fond=f;if(!ctx)return;const t=ctx.currentTime;for(const b of[busNotes,busDoux])b.gain.setTargetAtTime(n,t,.05);for(const b of[busFond,busPerc,busSub])b.gain.setTargetAtTime(f,t,.05)},
  fausse(){if(!ctx)return;const t=ctx.currentTime;note('piano',33,t,.95,.9);note('piano',34,t,.9,.9);note('piano',39,t+.01,.7,.8);PERC.gc(t,.8)},
  etoile(c){if(!ctx)return;const t=ctx.currentTime,B=c?[67,71,74,79,83]:[64,67,72,76];B.forEach((p,i)=>note('celesta',p+12,t+i*.055,.42,1.4,{fond:1}));PERC.cymbale(t+.02,.8)},
  palier(n){if(!ctx)return;const t=ctx.currentTime;[0,4,7,12].slice(0,2+n).forEach((d,i)=>note('harpe',72+d,t+i*.05,.5,1,{fond:1}))},
  clic(i=0){if(!ctx)return;note('piano',[72,74,76,79,81,84][i%6],ctx.currentTime,.4,.35)},
  piece(){if(!ctx)return;const t=ctx.currentTime;note('celesta',88,t,.4,.5,{fond:1});note('celesta',93,t+.07,.45,.9,{fond:1})},
  glisse(){if(!ctx)return;const t=ctx.currentTime;[60,64,67,72,76,79,84].forEach((p,i)=>note('harpe',p,t+i*.035,.3,.8,{fond:1}))}
};
}
