// Musique en couches et bruitages, tout est synthétisé : aucun fichier son.
let A:AudioContext|null=null,gM:GainNode,gS:GainNode,sortie:AudioNode,bruit:AudioBuffer;const vol={m:.6,s:.8};
const f=(n:number)=>440*2**((n-69)/12);
export function demarrer(){if(A){if(A.state!=='running')A.resume().catch(()=>{});return}
  try{A=new (window.AudioContext||(window as any).webkitAudioContext)()}catch{return}
  const c=A.createDynamicsCompressor();c.threshold.value=-16;c.connect(A.destination);sortie=c;gM=A.createGain();gS=A.createGain();gM.connect(c);gS.connect(c);volumes(vol.m,vol.s);
  bruit=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;A.resume().catch(()=>{});suivant=A.currentTime+.1;setInterval(horloge,60)}
export function volumes(m:number,s:number){vol.m=m;vol.s=s;if(A){gM.gain.setTargetAtTime(m*.55,A.currentTime,.05);gS.gain.setTargetAtTime(s,A.currentTime,.05)}}
export const veille=(v:boolean)=>{if(A)v?A.suspend().catch(()=>{}):A.resume().catch(()=>{})};
const cordes=new Map<number,AudioBuffer>();
function corde(n:number){let b=cordes.get(n);if(b)return b;const sr=A!.sampleRate,N=Math.round(sr/f(n)),L=Math.round(sr*1.1);b=A!.createBuffer(1,L,sr);const d=b.getChannelData(0);let p=0;for(let i=0;i<N;i++){p=p*.45+(Math.random()*2-1)*.55;d[i]=p}for(let i=N;i<L;i++)d[i]=(d[i-N]+(i>N?d[i-N-1]:0))*.4965;cordes.set(n,b);return b}
function env(t:number,v:number,a:number,d:number,dst:AudioNode){const g=A!.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(dst);return g}
function osc(type:OscillatorType,fr:number,t:number,v:number,d:number,dst:AudioNode,vers=0,a=.004){const o=A!.createOscillator();o.type=type;o.frequency.setValueAtTime(fr,t);if(vers)o.frequency.exponentialRampToValueAtTime(vers,t+d);o.connect(env(t,v,a,d,dst));o.start(t);o.stop(t+a+d+.05)}
function souffle(t:number,v:number,d:number,type:BiquadFilterType,fr:number,dst:AudioNode,vers=0,q=1,a=.003){const s=A!.createBufferSource();s.buffer=bruit;s.loop=true;const b=A!.createBiquadFilter();b.type=type;b.Q.value=q;b.frequency.setValueAtTime(fr,t);if(vers)b.frequency.exponentialRampToValueAtTime(vers,t+d);s.connect(b).connect(env(t,v,a,d,dst));s.start(t,Math.random());s.stop(t+a+d+.05)}
const uke=(n:number,t:number,v:number)=>{const s=A!.createBufferSource();s.buffer=corde(n);const g=A!.createGain();g.gain.value=v;s.connect(g).connect(gM);s.start(t)};
const marimba=(n:number,t:number,v:number)=>{osc('sine',f(n),t,v,.42,gM);osc('sine',f(n)*3.93,t,v*.28,.09,gM);osc('triangle',f(n-12),t,v*.3,.3,gM)};
const basse=(n:number,t:number)=>osc('triangle',f(n),t,.34,.32,gM);
const cuivre=(n:number,t:number,d:number,v:number)=>{for(const k of [0,.06]){const o=A!.createOscillator(),b=A!.createBiquadFilter();o.type='sawtooth';o.frequency.value=f(n+k);b.type='lowpass';b.frequency.setValueAtTime(400,t);b.frequency.linearRampToValueAtTime(1900,t+.07);b.frequency.linearRampToValueAtTime(900,t+d);o.connect(b).connect(env(t,v,.03,d,gM));o.start(t);o.stop(t+d+.1)}};
const shaker=(t:number,v:number)=>souffle(t,v,.045,'highpass',6500,gM),caisse=(t:number,v=.5)=>osc('sine',150,t,v,.16,gM,48),clap=(t:number)=>{souffle(t,.16,.1,'bandpass',1700,gM,0,1.2)},tambour=(t:number,v=.55)=>osc('sine',92,t,v,.36,gM,46);
// thème original, 8 mesures de 8 croches
const TH=[76,0,79,76,0,72,74,0, 74,0,71,74,0,67,69,71, 72,0,76,81,0,79,76,0, 77,0,81,77,76,74,72,0, 76,79,0,76,72,0,74,76, 77,0,81,84,0,81,77,0, 79,77,74,71,0,74,79,0, 76,0,74,0,72,0,0,0];
const AC=[[48,64,67,72],[43,62,67,71],[45,64,69,72],[41,65,69,72],[48,64,67,72],[41,65,69,72],[43,62,67,71],[48,64,67,72]];
const BO=[57,0,57,60,57,0,56,57, 0,57,60,62,63,62,60,0, 57,0,57,60,57,0,56,57, 64,0,63,0,60,0,56,0],BB=[45,45,41,40];
let mode='menu',danger=false,pas=0,suivant=0,finVic=0;
export function ambiance(m:string,d=false){danger=d;if(m===mode)return;mode=m;if(m==='boss'||m==='victoire')pas=0;if(m==='victoire'&&A)finVic=A.currentTime+8.8}
function horloge(){if(!A||A.state!=='running')return;if(suivant<A.currentTime)suivant=A.currentTime+.03;
  while(suivant<A.currentTime+.16){const t=suivant,bpm=mode==='boss'?130:mode==='menu'?90:mode==='victoire'?110:100,m=(pas>>3)%8,c=pas%8,a=AC[m];
    if(vol.m>.01){
      if(mode==='menu'||mode==='victoire'||mode==='vague'){const v=mode==='menu'?.3:.17;if([0,2,3,5,6].includes(c)){const h=c%2===0;[a[1],a[2],a[3],a[1]+12].forEach((n,i)=>uke(n,t+(h?i:3-i)*.011,v*(c===0?1:.7)))}}
      if(mode==='menu'&&c===0&&m%2===0)souffle(t,.07,4.6,'lowpass',420,gM,900,.6,1.8);
      if(mode==='prep'){const n=TH[pas%64];if(n)marimba(n,t,.2)}
      if(mode==='vague'||mode==='victoire'){const n=TH[pas%64];if(n)marimba(n,t,.24);if(c===0||c===3||c===6)basse(a[0]-(c===6?-7:0)*(a[0]<45?1:0),t);shaker(t,c%2?.09:.05);if(c===0||c===5)caisse(t,.4);if(c===4)clap(t);if(mode==='victoire'&&c%4===0)cuivre(a[1+(c>>2)],t,.5,.05)}
      if(mode==='boss'){const n=BO[pas%32];if(n){cuivre(n,t,.2,.11);cuivre(n+12,t,.2,.045)}osc('sawtooth',f(BB[(pas>>3)%4]-12),t,.09,.15,gM);if(c%4===0)caisse(t,.55);if(c===2||c===6)clap(t);tambour(t,c===0||c===3?.4:.0001);shaker(t,.07)}
      if(danger&&mode!=='menu'&&mode!=='boss'&&(c===0||c===1||c===4))tambour(t)}
    pas++;suivant+=30/bpm;if(mode==='victoire'&&t>finVic)mode='menu'}}
// ---------- bruitages : 8 à la fois, 3 par type
const actifs:{k:string,fin:number}[]=[];
export function son(k:string){if(!A||A.state!=='running'||vol.s<.01)return;const t=A.currentTime;for(let i=actifs.length-1;i>=0;i--)if(actifs[i].fin<t)actifs.splice(i,1);const D:any={pelle:.08,galets:.12,cerf:.1,mort:.09,vie:.4,maree:2.5,moulinet:.12},d=D[k]||.15;if(actifs.length>=8||actifs.filter(a=>a.k===k).length>=3||actifs.some(a=>a.k===k&&a.fin-d>t-.03))return;actifs.push({k,fin:t+d});const p=.94+Math.random()*.12;
  if(k==='pelle')osc('triangle',330*p,t,.13,.08,gS,720*p);else if(k==='galets'){osc('sine',210*p,t,.22,.1,gS,90);souffle(t,.14,.06,'bandpass',900,gS)}else if(k==='cerf'){souffle(t,.2,.1,'bandpass',1500*p,gS,500,2)}else if(k==='moulinet')souffle(t,.09,.12,'bandpass',900*p,gS,2100,3);
  else if(k==='mort')souffle(t,.14,.09,'lowpass',1700*p,gS,350);else if(k==='vie'){souffle(t,.45,.4,'lowpass',900,gS,120);osc('sine',130,t,.4,.3,gS,45)}else if(k==='maree')souffle(t,.4,1.7,'lowpass',250,gS,1500,.7,.8);
  else if(k==='pose'){osc('sine',240,t,.25,.09,gS,120);souffle(t+.02,.12,.08,'lowpass',1200,gS)}else if(k==='mieux')[72,76,79].forEach((n,i)=>osc('triangle',f(n),t+i*.06,.13,.16,gS));else if(k==='vente')[79,74].forEach((n,i)=>osc('triangle',f(n),t+i*.07,.12,.12,gS));else if(k==='prime')[76,81,84].forEach((n,i)=>osc('sine',f(n),t+i*.05,.12,.2,gS));
  else if(k==='creuse'){souffle(t,.35,.16,'bandpass',700,gS,300);souffle(t+.14,.25,.16,'bandpass',1100,gS,400)}else if(k==='boss')[45,45,52].forEach((n,i)=>osc('sawtooth',f(n),t+i*.18,.16,.3,gS));else if(k==='clic')osc('sine',620,t,.09,.05,gS,480);else if(k==='non')osc('square',150,t,.05,.1,gS,110);else if(k==='coquille')osc('triangle',900,t,.14,.1,gS,300);else if(k==='encre')souffle(t,.3,.5,'lowpass',500,gS,90);else if(k==='perdu')[60,56,53,48].forEach((n,i)=>osc('triangle',f(n),t+i*.22,.18,.4,gS))}
let gres:{s:AudioBufferSourceNode,g:GainNode}|null=null;
export function gresillement(n:number){if(!A)return;if(!gres){const s=A.createBufferSource();s.buffer=bruit;s.loop=true;const b=A.createBiquadFilter();b.type='bandpass';b.frequency.value=4300;b.Q.value=5;const g=A.createGain();g.gain.value=0;s.connect(b).connect(g).connect(gS);s.start();gres={s,g}}gres.g.gain.setTargetAtTime(n?Math.min(.12,.05+n*.012):0,A.currentTime,.06)}
