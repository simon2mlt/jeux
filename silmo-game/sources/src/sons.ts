// Sons et musique synthétisés : chaque effacement joue dans la tonalité du monde en cours.
import {MONDES} from './mondes';
let A:AudioContext|null=null,gS:GainNode,gM:GainNode,rev:ConvolverNode,br:AudioBuffer,m=MONDES[0],en=0,vol={s:.9,m:.5};
const f=(n:number)=>440*2**((n-69)/12);
export function demarrer(){if(A){if(A.state!=='running')A.resume().catch(()=>{});return}try{A=new (window.AudioContext||(window as any).webkitAudioContext)()}catch{return}
  const c=A.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.connect(A.destination);gS=A.createGain();gM=A.createGain();gS.connect(c);gM.connect(c);rev=A.createConvolver();const L=A.sampleRate*1.9,b=A.createBuffer(2,L,A.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}rev.buffer=b;const w=A.createGain();w.gain.value=.32;rev.connect(w).connect(c);
  br=A.createBuffer(1,A.sampleRate,A.sampleRate);const d=br.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;volumes(vol.s,vol.m);A.resume().catch(()=>{});suiv=A.currentTime+.1;setInterval(horloge,60)}
export function volumes(s:number,mu:number){vol={s,m:mu};if(A){gS.gain.setTargetAtTime(s,A.currentTime,.03);gM.gain.setTargetAtTime(mu*.6,A.currentTime,.1)}}
export const veille=(v:boolean)=>{if(A)v?A.suspend().catch(()=>{}):A.resume().catch(()=>{})};
export const regler=(i:number)=>{m=MONDES[i]};export const energie=(v:number)=>{en=v};
const ok=()=>!!A&&A.state==='running';
function o(ty:OscillatorType,fr:number,t:number,v:number,d:number,x:{vers?:number,a?:number,r?:number,dst?:AudioNode}={}){const q=A!.createOscillator(),g=A!.createGain(),a=x.a??.002;q.type=ty;q.frequency.setValueAtTime(fr,t);if(x.vers)q.frequency.exponentialRampToValueAtTime(x.vers,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);q.connect(g).connect(x.dst||gS);if(x.r){const s=A!.createGain();s.gain.value=x.r;g.connect(s).connect(rev)}q.start(t);q.stop(t+a+d+.05)}
function b(t:number,v:number,d:number,ty:BiquadFilterType,fr:number,x:{vers?:number,q?:number,a?:number,r?:number,dst?:AudioNode}={}){const s=A!.createBufferSource(),l=A!.createBiquadFilter(),g=A!.createGain();s.buffer=br;s.loop=true;l.type=ty;l.Q.value=x.q??1;l.frequency.setValueAtTime(fr,t);if(x.vers)l.frequency.exponentialRampToValueAtTime(x.vers,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(x.a??.002));g.gain.exponentialRampToValueAtTime(.0001,t+(x.a??.002)+d);s.connect(l).connect(g).connect(x.dst||gS);if(x.r){const q=A!.createGain();q.gain.value=x.r;g.connect(q).connect(rev)}s.start(t,Math.random()*.9);s.stop(t+d+(x.a??0)+.1)}
const degre=(d:number)=>m.base+12*Math.floor(d/m.gamme.length)+m.gamme[((d%m.gamme.length)+m.gamme.length)%m.gamme.length];
// une note de matière : bonbon, verre, bois, glace, grave, cuivre
function note(n:number,t:number,v:number,dst?:AudioNode){const F=f(n),k=m.timbre,x={r:.5,dst};if(k==='bonbon'){o('sine',F,t,v,.34,x);o('triangle',F*2,t,v*.35,.14,{dst});o('sine',F*4.02,t,v*.16,.05,{dst})}else if(k==='verre'){o('sine',F,t,v,.7,x);o('sine',F*2.76,t,v*.3,.3,x);o('sine',F*5.4,t,v*.12,.12,{dst})}else if(k==='bois'){o('sine',F,t,v*1.1,.26,x);o('sine',F*3.93,t,v*.4,.06,{dst});b(t,v*.3,.02,'bandpass',F*3,{q:3,dst})}else if(k==='glace'){o('sine',F*2,t,v*.75,.85,x);o('sine',F*4.2,t,v*.3,.4,x);o('triangle',F,t,v*.3,.25,{dst})}else if(k==='grave'){o('triangle',F,t,v,.32,x);o('sawtooth',F,t,v*.16,.14,{dst});o('sine',F/2,t,v*.5,.3,{dst})}else{o('square',F,t,v*.3,.2,x);o('triangle',F*2,t,v*.5,.18,{dst});o('sawtooth',F,t,v*.18,.16,{dst})}}
export const saisir=()=>{if(!ok())return;const t=A!.currentTime;o('sine',340,t,.22,.07,{vers:760});b(t,.05,.03,'highpass',4000)};
let dS=0;export const survol=()=>{if(!ok())return;const t=A!.currentTime;if(t-dS<.035)return;dS=t;o('sine',1250,t,.045,.022,{vers:900})};
export const poser=(n:number)=>{if(!ok())return;const t=A!.currentTime;o('sine',175,t,.75,.14,{vers:58});b(t,.4,.035,'bandpass',1500,{q:.8});o('triangle',f(degre(0)),t+.004,.14,.13,{r:.25});for(let i=1;i<Math.min(n,5);i++){o('sine',210+i*22,t+i*.022,.16,.06,{vers:90});b(t+i*.022,.1,.02,'bandpass',2100+i*200)}};
export const refus=()=>{if(!ok())return;const t=A!.currentTime;o('sine',300,t,.16,.12,{vers:160});o('sine',240,t+.07,.12,.12,{vers:120})};
export const eclat=(j:number,combo:number,d:number,tot:number)=>{if(!ok())return;const t=A!.currentTime+d,v=Math.max(.1,.3-tot*.005);note(degre(Math.min(combo,9)-1+j),t,v);b(t,.12,.07,'highpass',3200+j*160,{vers:7500,r:.2})};
export const impact=(n:number,combo:number)=>{if(!ok())return;const t=A!.currentTime;o('sine',130+n*8,t,.85,.38+n*.05,{vers:34});b(t,.4+.06*n,.3+n*.06,'lowpass',2600,{vers:160,r:.4});b(t+.02,.16,.5+n*.08,'highpass',5200,{r:.5});if(n>1)m.accords[0].forEach((q,i)=>note(m.base+12+q,t+.05+i*.035,.16+n*.02));if(combo>3)o('sawtooth',f(m.base-24),t,.12,.4,{vers:f(m.base-12)})};
export const compteur=(i:number)=>{if(!ok())return;o('sine',1500+Math.min(i,24)*55,A!.currentTime,.035,.028)};
export const gemme=(i:number)=>{if(!ok())return;const t=A!.currentTime+.15+i*.07;[88,95,100].forEach((n,k)=>o('sine',f(n),t+k*.04,.12,.35,{r:.6}))};
export const vide=()=>{if(!ok())return;const t=A!.currentTime+.25;for(let i=0;i<15;i++)note(degre(i+2),t+i*.045,.2);m.accords[0].forEach(q=>o('triangle',f(m.base+q),t+.7,.14,1.8,{a:.02,r:.8}))};
export const monde=()=>{if(!ok())return;const t=A!.currentTime;b(t,.5,1.1,'bandpass',260,{vers:4200,q:.7,a:.35,r:.6});o('sine',46,t+.3,.8,.9,{vers:30});m.accords[0].concat(m.accords[0].map(x=>x+12)).forEach((q,i)=>note(m.base+q,t+.42+i*.05,.2))};
export const record=()=>{if(!ok())return;const t=A!.currentTime;[0,2,4,7,9,12].forEach((q,i)=>{note(degre(q),t+i*.09,.26);o('triangle',f(degre(q)-12),t+i*.09,.12,.4,{r:.6})})};
export const fin=()=>{if(!ok())return;const t=A!.currentTime;[7,5,4,2,0].forEach((q,i)=>note(degre(q-3),t+i*.16,.2));o('sine',110,t+.7,.4,.9,{vers:38});b(t+.9,.3,.8,'lowpass',900,{vers:90})};
export const comboPerdu=()=>{if(!ok())return;const t=A!.currentTime;o('triangle',420,t,.1,.3,{vers:140})};
export const clic=()=>{if(!ok())return;const t=A!.currentTime;o('sine',520,t,.16,.05,{vers:880});b(t,.05,.015,'highpass',3500)};
export const tic=()=>{if(!ok())return;o('triangle',880,A!.currentTime,.14,.07)};
// ---------- musique : nappe toujours là, le rythme s'ajoute quand le combo monte
let pas=0,suiv=0;
function horloge(){if(!ok()||vol.m<.01)return;const T=A!.currentTime;if(suiv<T)suiv=T+.03;while(suiv<T+.16){const t=suiv,s=pas%16,ac=m.accords[(pas>>4)%4],dur=30/m.bpm;
  if(s===0){const l=A!.createBiquadFilter();l.type='lowpass';l.frequency.value=520+en*1500;l.connect(gM);const q=dur*16;for(const n of ac)for(const de of [-5,5]){const x=A!.createOscillator(),g=A!.createGain();x.type='sawtooth';x.frequency.value=f(m.base-12+n);x.detune.value=de;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.034,t+q*.3);g.gain.linearRampToValueAtTime(.0001,t+q*1.12);x.connect(g).connect(l);x.start(t);x.stop(t+q*1.15)}o('sine',f(m.base-24+ac[0]),t,.2,q*.8,{a:.05,dst:gM})}
  const ar=[0,2,1,3,2,1,3,2][s%8];if(s%2===0||en>.35)if(!(s%4===3&&en<.6))note(m.base+12+ac[ar%ac.length],t,.045+en*.05,gM);
  if(en>.1){if(s%8===0)o('sine',120,t,.34*Math.min(1,en*2.5),.18,{vers:42,dst:gM});if(s%2===1)b(t,.05,.03,'highpass',7500,{dst:gM})}
  if(en>.3){if(s%8===4)b(t,.17,.11,'bandpass',1900,{q:.8,r:.15,dst:gM});if([0,3,6,8,11,14].includes(s))o('triangle',f(m.base-24+ac[0]),t,.24,.17,{dst:gM})}
  if(en>.65&&s%4===2)b(t,.09,.07,'highpass',6000,{dst:gM});pas++;suiv+=dur}}
