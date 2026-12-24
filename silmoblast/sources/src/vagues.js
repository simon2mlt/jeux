// « Vagues » : les cases vides se remplissent d'un coup de blocs arc-en-ciel, puis tout se vide. La vraie grille ne bouge pas,
// et on peut reprendre une pièce sans attendre : la vague s'arrête aussitôt.
var sb_V=null,sb_vN=0,sb_vD=null,
sb_ORD={anneau:i=>Math.hypot(i%8-3.5,(i>>3)-3.5)/4.95,coins:i=>1-Math.hypot(i%8-3.5,(i>>3)-3.5)/4.95,diagonale:i=>(i%8+(i>>3))/14,montee:i=>(7-(i>>3)+(i%8)/9)/8,
rideau:i=>(Math.abs(i%8-3.5)*1.6+(i>>3)*.25)/7.4,serpent:i=>{let y=i>>3,x=i%8;return(y*8+(y&1?7-x:x))/63},spirale:i=>{let x=i%8,y=i>>3,c=Math.min(x,y,7-x,7-y),n=7-2*c,d=0;for(let k=0;k<c;k++)d+=4*(7-2*k);x-=c;y-=c;return(d+(y===0?x:x===n?n+y:y===n?3*n-x:4*n-y))/64},
damier:i=>((i%8+(i>>3))&1)*.55+Math.hypot(i%8-3.5,(i>>3)-3.5)/11};
function sb_finVague(net){let v=sb_V;if(!v)return;sb_V=null;v.t.forEach(clearTimeout);v.l.forEach(i=>{if(gn[i].k&&gn[i].ombre===v){net?(gn[i].k=0):Ho(i,gn[i].k,0,0)}gn[i].ombre=null})}
function sb_vague(q,force=1){if(Ht.reduits||sb_V||Q!==q||q.fini||zt||document.hidden)return;
  let noms=Object.keys(sb_ORD).filter(k=>k!==sb_vD),nom=sb_vD=noms[sb_h(noms.length)],f=sb_ORD[nom],l=[];for(let i=0;i<64;i++)if(!q.b[i]&&!gn[i].k)l.push(i);if(l.length<12)return;
  let v=sb_V={l,t:[]},T=(g,ms)=>v.t.push(setTimeout(()=>{sb_V===v&&Q===q&&g()},ms)),D=force>1?620:480,plein=D+230,c0=sb_h(7);
  sb_vN=q.posees;sb_envol(5);sb_s("montee",.5,.75/((D+120)/1e3)*.8);sn("vague");
  gn.forEach((c,i)=>{if(q.b[i]&&c.k)c.vire=-f(i)*.8});
  l.forEach(i=>T(()=>{if(q.b[i]||gn[i].k)return;Ec([i],1+(Math.floor(f(i)*6.99)+c0)%7,-1,2.2,1);gn[i].ombre=v},f(i)*D));
  for(let k=0;k<8;k++)T(()=>Qn(jn(k+1),Ee?Ee.currentTime:0,.1+k*.008),k*D/8);
  T(()=>{Vh(.035);ui(0,0,.7)},D+90);
  T(()=>{sb_impact(1+force,1);ui(0,0,1.1+force*.4);Di(0,0,.3+force*.1);Vs(.18+force*.08);Gs(0,.06*force);Feu.coup(2+force);sn(force>1?"l3":"l2")},plein);
  l.forEach((i,j)=>T(()=>{if(gn[i].ombre===v){Ho(i,gn[i].k,0,0);j%6===0&&sb_s("casse"+sb_h(4),.2,.8+f(i)*.8)}gn[i].ombre=null},plein+f(i)*340));
  T(()=>{sb_V=null},plein+420)}
// petit frisson : les blocs présents se retournent en partant de la ligne effacée
function sb_frisson(x,y){if(Ht.reduits)return;gn.forEach((c,i)=>{if(c.k&&!c.ombre)c.vire=-Math.hypot(Wt(i)-x,Xt(i)-y)*.1});Di(x,y,.2)}
// bouquet : des gerbes de couleurs au-dessus du plateau
function sb_bouquet(q,n){for(let k=0;k<n;k++)setTimeout(()=>{if(Q!==q)return;let x=(Math.random()-.5)*7,y=(Math.random()-.2)*5,c=1+sb_h(7);ui(x,y,.35);for(let j=0;j<16;j++)hi(x,y,1,j%4?c:1+sb_h(7),{f:6,s:.17,d:1.1,g:9});sb_s("casse"+sb_h(4),.22,1.2+Math.random()*.5)},k*130)}
// après chaque coup gagnant, on choisit la bonne dose
function sb_spectacle(q,o,a,c,ms){let d=q.posees-sb_vN,palier=um.includes(o.combo);if(q.posees<sb_vN)d=99,sb_vN=0;
  if(o.vide||q.offre||q.fini||o.bloque||o.neuf&&q.bloque())return;
  let v=o.n>2||palier&&d>=4||o.n>1&&o.combo>3&&d>=6||d>=12&&o.combo>1;
  setTimeout(()=>{if(Q!==q||zt)return;v?sb_vague(q,o.n>2||o.combo>=8?2:1):o.combo>1&&sb_frisson(a,c);!v&&o.combo>3&&sb_bouquet(q,Math.min(4,o.combo-2))},ms)}
