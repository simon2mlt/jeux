// Vibrations. Android : motifs. iPhone : jusqu'à iOS 26.4, l'interrupteur caché ; ensuite Apple n'accepte plus que le vrai doigt,
// alors l'interrupteur que l'on tient en déplaçant une pièce est basculé sous le doigt à chaque case accrochée.
var sb_vS={prise:[0],pose:[0,60],l1:[0,45,90,170],l2:[0,40,80,120,160,240,320],l3:[0,38,76,114,152,190,228,266,340,420,520],vague:[0,90,170,240,300,350,395,435],monde:[0,60,120,180,300,360,420,560],refus:[0,80],fin:[0,110,220,420],
fete:[0,38,76,114,152,190,228,266,304,420,480,540,600,660,1200,1238,1276,1314,1352,1390,1428,1466,1504,1580,1680,1800]},sb_vA={prise:12,tic:7,pose:[26,20,14],l1:[40,25,55],l2:[50,25,60,25,90],l3:[60,20,60,20,80,20,160],vague:[10,60,14,50,18,40,24,30,30,20,36],monde:[40,40,60,40,160],refus:[14,40,14],fin:[120,60,200],
fete:[60,20,60,20,60,20,140,120,20,40,30,40,40,40,60,300,60,20,60,20,60,20,60,20,260]},sb_vT=[],sb_vP=0,sb_vF=0,sb_vi=null,sb_sw="switch"in HTMLInputElement.prototype;
function sn(n){if(!X.r.vibre)return;if(navigator.vibrate){let f=(n==="tic"||n==="prise")?0:n==="pose"?1:n==="fete"?4:n==="l3"?3:2,t=performance.now();if(t<sb_vF&&f<sb_vP)return;sb_vP=f;sb_vF=t+[].concat(sb_vA[n]).reduce((a,b)=>a+b,0);try{navigator.vibrate(sb_vA[n])}catch{}return}
  let s=sb_vS[n];if(!s||!sb_sw)return;if(s.length>3){sb_vT.forEach(clearTimeout);sb_vT=[]}for(let t of s)sb_vT.push(setTimeout(()=>Me("#hap").click(),t));sb_vT.length>80&&sb_vT.splice(0,40)}
function sb_tenir(i,y,o="#prises"){sb_vi=null;if(!sb_sw||!X.r.vibre)return;let e=Me(o).children[i];e.style.transform="";let b=e.getBoundingClientRect();sb_vi={e,b,on:e.checked,n:0,y}}
function sb_suivre(y){let v=sb_vi;if(!v)return;if(v.n>0){v.n--;v.on=!v.on}if(!v.bouge&&Math.abs(y-v.y)<4&&!v.n)return;v.bouge=!0;v.e.style.transform=`translateY(${y-v.b.top-v.b.height*(v.on?.93:.07)}px)`}
function sb_cran(n){if(sb_vi)sb_vi.n=Math.min(4,sb_vi.n+n)}
function sb_lacher(){let v=sb_vi;sb_vi=null;v&&setTimeout(()=>{v.e.style.transform=""},60)}
