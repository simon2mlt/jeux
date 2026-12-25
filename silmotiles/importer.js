// « Ma musique » : un MIDI devient une partition pour le piano du jeu ; un MP3 est analysé et les tuiles sont calées dessus.
{
const PERSO=window.PERSO=[];
// --- rangement sur l'appareil
let bd;const base=()=>bd||(bd=new Promise((ok,non)=>{const q=indexedDB.open('silmotiles',1);q.onupgradeneeded=()=>q.result.createObjectStore('m',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>non(q.error)}));
const op=(mode,f)=>base().then(b=>new Promise((ok,non)=>{const t=b.transaction('m',mode),r=f(t.objectStore('m'));t.oncomplete=()=>ok(r.result);t.onerror=()=>non(t.error)}));
const COUL=[['#36d6ff','#6a2be0'],['#ff9ec4','#c2306f'],['#ffd15c','#c4472d'],['#8ff0d8','#2a7fd0'],['#c58bff','#3a1480'],['#ffb86b','#5a2350']];
function inscrire(x){const h=Math.abs(Charte.graine(x.id)),m={id:x.id,t:x.t,a:x.audio?'Ma musique':'Ma musique, au piano',D:x.D,v:x.v,rt:x.rt||2,rm:x.rm||8,ins:'piano',acc:'piano',nap:x.audio?0:.8,f:COUL[h%6],perso:1,audio:!!x.audio,deb:x.deb||0,tamb:x.tamb};
  const N=x.N.map(n=>({t:n[0],p:n[1],d:n[2],v:n[3],m:n[4]}));PARTITIONS[x.id]={r:x.r,c:x.c,t:x.audio?0:.15,N,A:x.A};const i=PERSO.findIndex(p=>p.id===x.id);if(i>=0)PERSO[i]=m;else PERSO.push(m);return m}
const lister=()=>op('readonly',s=>s.getAll()).then(L=>{for(const x of L||[])try{inscrire(x)}catch(e){}}).catch(()=>{});
const oublier=id=>{const i=PERSO.findIndex(p=>p.id===id);if(i>=0)PERSO.splice(i,1);delete PARTITIONS[id];return op('readwrite',s=>s.delete(id)).catch(()=>{})};
async function preparerAudio(m){if(!m.audio||m.son)return;const x=await op('readonly',s=>s.get(m.id));m.son=await decoder(await x.audio.arrayBuffer(),x.duree)}
// --- lecture d'un MIDI
function midi(ab){
  const v=new DataView(ab);let p=0;const u8=()=>v.getUint8(p++),u16=()=>(p+=2,v.getUint16(p-2)),u32=()=>(p+=4,v.getUint32(p-4)),vl=()=>{let x=0,b;do{b=u8();x=x<<7|b&127}while(b&128);return x};
  if(u32()!==0x4d546864)throw Error('format');u32();u16();const n=u16(),T=u16();if(T&0x8000)throw Error('format');const pistes=[],tempos=[];let mes=4;
  for(let k=0;k<n&&p<v.byteLength;k++){const id=u32(),l=u32(),fin=p+l;if(id!==0x4d54726b){p=fin;continue}let t=0,st=0,nom='';const on={},N=[];
    while(p<fin){t+=vl();let b=u8();if(b<128){p--;b=st}else if(b<240)st=b;const h=b&240,c=b&15;
      if(b===255){const ty=u8(),z=vl();if(ty===81)tempos.push([t/T,6e7/((u8()<<16)|(u8()<<8)|u8())]);else if(ty===88){const a=u8(),e=2**u8();mes=a*4/e;p+=z-2}else if(ty===3){for(let i=0;i<z;i++)nom+=String.fromCharCode(u8())}else p+=z}
      else if(b===240||b===247)p+=vl();
      else if(h===144||h===128){const a=u8(),f=u8(),q=c*128+a;if(h===144&&f){(on[q]=on[q]||[]).push([t,f])}else if(on[q]&&on[q].length){const[d,g]=on[q].shift();N.push({t:d/T,p:a,d:Math.max(.05,(t-d)/T),v:g/127,c,k})}}
      else if(h===192||h===208)u8();else p+=2}
    p=fin;if(N.length)pistes.push({nom,N})}
  return{pistes,bpm:tempos.length?tempos.sort((a,b)=>a[0]-b[0])[Math.min(tempos.length-1,tempos.findIndex(x=>x[0]>4)<0?tempos.length-1:0)][1]:120,mes}}
const GAB={'':[0,4,7],m:[0,3,7],s:[0,4,7,10],n:[0,3,7,10]};
function accords(N,L,u,q){const A=[];let pre=[58,62,67];for(let a=0;a<L-1e-6;a+=u){const b=Math.min(L,a+u),w=Array(12).fill(0);let bas=null;for(const n of N){const o=Math.min(b,n.t+n.d)-Math.max(a,n.t);if(o>.02){w[n.p%12]+=o*(n.p<60?1.3:1);if(bas===null||n.p<bas)bas=n.p}}
    const tot=w.reduce((x,y)=>x+y,0);if(!tot){if(A.length)A[A.length-1].b=b/q;continue}let best=[-9];for(let r=0;r<12;r++)for(const k in GAB){const s=GAB[k].reduce((x,i)=>x+w[(r+i)%12],0)/tot-(GAB[k].length-3)*.07+(bas%12===r?.12:0);if(s>best[0])best=[s,r,k]}
    const pc=GAB[best[2]].slice(0,3).map(i=>(best[1]+i)%12),v=pc.map((c,i)=>{let x=pre[i]-6;while(x%12!==c)x++;return Math.max(55,Math.min(76,x))}).sort((x,y)=>x-y);pre=v;A.push({a:a/q,b:b/q,v,r:bas%12})}
  if(!A.length)A.push({a:0,b:L/q,v:[60,64,67],r:0});A[0].a=0;return A}
function depuisMidi(ab,nom){
  const M=midi(ab),bat=[],P=[];for(const x of M.pistes){const a=x.N.filter(n=>n.c!==9);bat.push(...x.N.filter(n=>n.c===9));if(a.length)P.push({nom:x.nom,N:a})}
  if(!P.length)throw Error('vide');
  // une piste par canal si tout est dans la même
  if(P.length===1){const C={};for(const n of P[0].N)(C[n.c]=C[n.c]||[]).push(n);if(Object.keys(C).length>1){P.length=0;for(const c in C)P.push({nom:'',N:C[c]})}}
  const note=x=>{const n=x.N.length,moy=x.N.reduce((s,a)=>s+a.p,0)/n,ts=new Set(x.N.map(a=>a.t.toFixed(2))).size;return(/melod|vocal|voice|voix|chant|lead|sing|right|droite/i.test(x.nom)?3:0)+(moy>58&&moy<88?1.2:0)+ts/n+Math.min(1,n/150)};
  const chef=P.length>1?P.reduce((a,b)=>note(b)>note(a)?b:a):P[0],peu=P.length<=2;
  let deb=Math.min(...chef.N.map(n=>n.t));deb=Math.floor(deb/M.mes)*M.mes;const bpm=Math.max(40,Math.min(260,M.bpm));
  let q=.5;for(const x of[.25,.5,1,2])if(bpm/60/x<=6.4){q=x;break}
  const ioi=[...new Set(chef.N.map(n=>+n.t.toFixed(2)))].sort((a,b)=>a-b).map((t,i,a)=>i?t-a[i-1]:1).filter(x=>x>.05).sort((a,b)=>a-b),med=ioi[ioi.length/2|0]||.5;while(q<med*.75&&bpm/60/(q*2)>=2.8)q*=2;
  const v=bpm/60/q,fin=Math.max(...P.flatMap(x=>x.N.map(n=>n.t+n.d)));let L=Math.min(fin-deb,100*bpm/60);L=Math.max(M.mes*4,Math.ceil(L/M.mes-.05)*M.mes);
  const tous=P.flatMap(x=>x.N.map(n=>({...n,m:x===chef||peu?1:0}))).filter(n=>n.t>=deb-.01&&n.t<deb+L-.02).map(n=>({...n,t:Math.max(0,n.t-deb),d:Math.min(n.d,8)})).sort((a,b)=>a.t-b.t||b.p-a.p);
  const N=[];let tenu=[];for(let i=0;i<tous.length;){const t=tous[i].t,G=[];while(i<tous.length&&tous[i].t-t<.03)G.push(tous[i++]);const chf=G.filter(n=>n.m),top=chf.length?Math.max(...chf.map(n=>n.p)):-1;tenu=tenu.filter(x=>x[0]>t+.05);const ok=top>=0&&(!tenu.length||top>=Math.max(...tenu.map(x=>x[1])));
    for(const n of G){while(n.p<28)n.p+=12;while(n.p>100)n.p-=12;const me=ok&&n.p===top&&n.m;N.push([Math.round(t/q*24),n.p,Math.max(4,Math.round(n.d/q*24)),me?.72+.25*n.v:.3+.22*n.v,me?1:0]);if(me)tenu.push([t+n.d*.9,n.p])}}
  const r=Math.round(L/q),bar=M.mes/q,c1=Math.max(bar,Math.round(r/3/bar)*bar),c2=Math.max(c1+bar,Math.round(r*2/3/bar)*bar);let tamb;
  if(bat.length){tamb={};for(const n of bat){const t=n.t-deb;if(t<0||t>=L)continue;const x=t/q,k=n.p<=36?'gc':n.p===38||n.p===40||n.p===39?'cc':[42,44,46].includes(n.p)?'ch':[49,57,51,59].includes(n.p)?'cymbale':n.p<50?'timbale':'ch',i=Math.floor(x*2+.01);(tamb[i]=tamb[i]||[]).push([k,.35+.5*n.v,x])}}
  return{t:nom,v,rt:Math.max(1,Math.round(1/q)),rm:Math.max(1,Math.round(bar)),D:v<3.4?0:v<4.4?1:v<5.5?2:3,r,c:[c1,c2,r].map(Math.round),N,A:accords(tous,L,M.mes>=4?M.mes/2:M.mes,q),tamb}}
// --- analyse d'un enregistrement
async function decoder(ab,max=115){
  const C=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new C(1,1,32000),b=await new Promise((ok,non)=>{const p=c.decodeAudioData(ab,ok,non);p&&p.catch&&p.catch(non)});
  const n=Math.min(b.length,Math.floor(max*b.sampleRate)),ch=Math.min(2,b.numberOfChannels),o=new C(ch,Math.max(1,n),b.sampleRate).createBuffer(ch,n,b.sampleRate);for(let k=0;k<ch;k++)o.getChannelData(k).set(b.getChannelData(k).subarray(0,n));return o}
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let r=1,q=0;for(let k=0;k<l/2;k++){const x=i+k,y=x+l/2,tr=re[y]*r-im[y]*q,ti=re[y]*q+im[y]*r;re[y]=re[x]-tr;im[y]=im[x]-ti;re[x]+=tr;im[x]+=ti;const z=r*wr-q*wi;q=r*wi+q*wr;r=z}}}}
async function analyser(b,suivi){
  const sr0=b.sampleRate,k=Math.round(sr0/10667),sr=sr0/k,n=Math.floor(b.length/k),x=new Float32Array(n);for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++){let s=0;for(let j=0;j<k;j++)s+=d[i*k+j];x[i]+=s/k}}
  const F=1024,h=128,m=Math.max(0,Math.floor((n-F)/h)),fen=new Float32Array(F).map((_,i)=>.5-.5*Math.cos(2*Math.PI*i/F)),nov=new Float32Array(m),haut=new Float32Array(m);let pre=new Float32Array(F/2);const re=new Float32Array(F),im=new Float32Array(F);
  for(let i=0;i<m;i++){for(let j=0;j<F;j++){re[j]=x[i*h+j]*fen[j];im[j]=0}fft(re,im);const cur=new Float32Array(F/2);let s=0,bm=0,bv=0;for(let j=2;j<F/2;j++){cur[j]=Math.log1p(60*Math.hypot(re[j],im[j])/F*8);const d=cur[j]-pre[j];if(d>0)s+=d;const f=j*sr/F;if(f>220&&f<1800&&cur[j]>bv){bv=cur[j];bm=j}}nov[i]=s;haut[i]=bm?Math.round(69+12*Math.log2(bm*sr/F/440)):60;pre=cur;if(i%900===0){suivi&&suivi(i/m);await new Promise(r=>setTimeout(r))}}
  const fs=sr/h,w=Math.round(fs*.35),net=new Float32Array(m);let s=0;for(let i=0;i<m+w;i++){if(i<m)s+=nov[i];if(i-2*w-1>=0)s-=nov[i-2*w-1];const j=i-w;if(j>=0&&j<m)net[j]=Math.max(0,nov[j]-s/(2*w+1))}
  const at=t=>{const i=t*fs,a=Math.floor(i);return a<0||a+1>=m?0:net[a]+(net[a+1]-net[a])*(i-a)};
  // tempo : peigne régulier qui tombe le mieux sur les attaques
  const duree=m/fs,ac=[];for(let bpm=70;bpm<=180;bpm+=1){const l=60/bpm*fs;let q=0;for(let i=0;i+l*2<m;i+=2){const e=i+l,a=Math.floor(e);q+=net[i]*(net[a]+(net[a+1]-net[a])*(e-a))}ac.push([q*Math.exp(-.5*(Math.log2(bpm/118)/.55)**2),bpm])}
  ac.sort((a,b)=>b[0]-a[0]);let best=[-1];for(const[,c]of ac.slice(0,3))for(let bpm=c*.985;bpm<=c*1.015;bpm+=c*.0004){const T=60/bpm;for(let ph=0;ph<T;ph+=T/24){let q=0,z=0;for(let t=ph;t<duree;t+=T){q+=at(t)+at(t+.01)*.6+at(t-.01)*.6;z++}q/=z;q*=Math.exp(-.5*(Math.log2(bpm/118)/.8)**2);if(q>best[0])best=[q,bpm,ph]}}
  const[,bpm,ph]=best,T=60/bpm;let q=.5;if(bpm/60/q<3)q=.25;const pas=T*q;let deb=ph+F/2/sr;while(deb-pas>=0)deb-=pas;
  let r=Math.floor((Math.min(duree,b.duration)-deb)/pas/8)*8;const f=[];for(let i=0;i<r;i++){const t=deb-F/2/sr+i*pas;let z=0,p=0;for(let d=-.045;d<=.046;d+=.0075){const y=at(t+d);if(y>z){z=y;p=t+d}}f.push([z,haut[Math.min(m-1,Math.max(0,Math.round((p+.03)*fs)))]])}
  return{bpm,v:1/pas,deb,r,f,rt:Math.round(1/q)}}
function depuisAnalyse(a,nom,D){
  const v=a.v,part=[.42,.56,.72,.86][D],N=[],loc=16;let vide=0;for(let i=0;i<a.r;i++){const z=a.f.slice(Math.max(0,i-loc),i+loc+1).map(x=>x[0]).sort((x,y)=>y-x),s=z[Math.min(z.length-1,Math.floor(z.length*part))],fort=i%a.rt===0;if(a.f[i][0]>1e-3&&a.f[i][0]*(fort?1.3:1)>=s||vide>=7){N.push([i*24,Math.max(45,Math.min(96,a.f[i][1])),24,.7,1]);vide=0}else vide++}
  const c1=Math.round(a.r/24)*8,c2=Math.round(a.r/12)*8;return{t:nom,v,D,rt:a.rt,rm:a.rt*4,deb:a.deb,r:a.r,c:[c1,Math.max(c1+8,c2),a.r],N,A:[{a:0,b:a.r,v:[60,64,67],r:0}]}}
const propre=n=>n.replace(/\.[a-z0-9]{2,5}$/i,'').replace(/[_]+/g,' ').trim().slice(0,48)||'Mon morceau';
async function ajouter(fichier,suivi){
  const ab=await fichier.arrayBuffer(),nom=propre(fichier.name),id='moi'+Date.now().toString(36);let x;
  const est=new Uint8Array(ab.slice(0,4)).join()==='77,84,104,100';
  if(est){x={id,...depuisMidi(ab,nom)}}
  else{const blob=new Blob([ab.slice(0)],{type:fichier.type}),b=await decoder(ab);if(b.duration<15)throw Error('court');const a=await analyser(b,suivi);if(a.r<48)throw Error('court');x={id,...depuisAnalyse(a,nom,1),audio:blob,ana:a,duree:115};const m=inscrire(x);m.son=b;await op('readwrite',s=>s.put(x)).catch(()=>{x.nonGarde=1});return{m,x}}
  await op('readwrite',s=>s.put(x)).catch(()=>{x.nonGarde=1});return{m:inscrire(x),x}}
async function regler(id,ch){let x=await op('readonly',s=>s.get(id)).catch(()=>null);if(!x)return;if(ch.t)x.t=ch.t;if(ch.D!==undefined){if(x.ana){const y=depuisAnalyse(x.ana,x.t,ch.D);x={...x,...y}}else x.D=ch.D}const an=PERSO.find(p=>p.id===id),m=inscrire(x);if(an&&an.son)m.son=an.son;await op('readwrite',s=>s.put(x)).catch(()=>{});return m}
window.Import={ajouter,lister,oublier,regler,preparerAudio,_:{midi,depuisMidi,analyser,depuisAnalyse,decoder}};
}
