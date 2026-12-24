// Bruitages enregistrés : décodés au premier toucher, sinon le synthé d'origine prend le relais.
var sb_F={},sb_nR={},sb_elan=0;
function sb_chargerSons(){for(let k in SONS)Ee.decodeAudioData(sb_octets(SONS[k]),d=>{let x=d.getChannelData(0),i=0,m=0;for(let j=0;j<x.length;j+=7)m=Math.max(m,Math.abs(x[j]));for(;i<x.length&&Math.abs(x[i])<m*.02;)i++;sb_F[k]={d,o:Math.max(0,i/d.sampleRate-.002)}},()=>{})}
function sb_s(k,v=1,r=1,t=0){let s=sb_F[k];if(!s||!Mt())return!1;let q=Ee.createBufferSource(),g=Ee.createGain();q.buffer=s.d;q.playbackRate.value=r;g.gain.value=v;q.connect(g).connect(Xo);q.start(Ee.currentTime+t,s.o);return!0}
// note accordée à l'univers, à la date e
function sb_note(n,e,v){let k=_t.timbre;for(;n>97;)n-=12;let b=n<66?60:n<78?72:84,s=sb_F["n_"+k+"_"+b];if(!s)return!1;let q=Ee.createBufferSource(),g=Ee.createGain();q.buffer=s.d;q.playbackRate.value=2**((n-b)/12);g.gain.value=Math.min(.8,v*2.3);q.connect(g).connect(Xo);q.start(Math.max(e,Ee.currentTime),s.o);return!0}
var sb_ton=()=>{let k=_t.base%12;return 2**((k>6?k-12:k)/12)},sb_h=n=>Math.floor(Math.random()*n);
function sb_pose(n){if(!sb_s("pose"+sb_h(3),.62+n*.05,1.16-n*.035+Math.random()*.05))return!1;Qn(jn(Math.min(n,5)-1),Ee.currentTime+.01,.075);return!0}
function sb_impact(n,e){let gros=n>1||e>5;if(!sb_s(gros?"impact":"ligne",gros?.72+n*.07:.75,gros?1.08-n*.05:1.02))return!1;
  n>1&&(sb_s("gronde",.4+n*.12,1.05),_t.accords[0].forEach((i,s)=>Qn(_t.base+12+i,Ee.currentTime+.05+s*.035,.13+n*.02)));e>3&&sb_s("glisse",Math.min(.55,.2+e*.035),sb_ton(),.12);return!0}
// la musique s'envole quelques secondes sur un grand moment
function sb_envol(s=6){if(!Ee)return;sb_elan=Ee.currentTime+s;sb_couche();setTimeout(sb_couche,s*1e3+80)}
