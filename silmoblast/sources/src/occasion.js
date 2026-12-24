// « Grille à vider » : prépare une grille que trois pièces peuvent vider entièrement.
// On garde quelques lignes et colonnes, les rares blocs en dehors sont retirés (ote), puis on pave exactement les cases manquantes.
function sb_occasion(b0,rnd,max,maxOte){
  const cand=[],pop=n=>{let c=0;for(;n;n&=n-1)c++;return c};
  for(let R=0;R<256;R++){const r=pop(R);if(r>4)continue;for(let C=0;C<256;C++){const nb=r+pop(C);if(nb<2||nb>4)continue;
    const m=[],ote=[];for(let i=0;i<64;i++){const d=(R>>(i>>3)&1)||(C>>(i&7)&1);if(b0[i]){if(!d)ote.push(i)}else if(d)m.push(i)}
    if(ote.length>maxOte||m.length<7||m.length>max)continue;cand.push({m,ote,o:ote.length*2.2+m.length*.45+rnd()*5})}}
  cand.sort((x,y)=>x.o-y.o);
  let essais=0,bon=null;
  for(const {m,ote} of cand.slice(0,45)){const M=new Set(m),b=b0.slice();ote.forEach(q=>b[q]=0);let local=0;
    const paver=(reste,pose)=>{if(bon||++local>260)return;essais++;if(!reste.size){verifier(pose);return}if(pose.length===3)return;
      const premier=Math.min(...reste),ordre=dt.map((d,f)=>[f,-d.n+rnd()*2]).sort((x,y)=>x[1]-y[1]);
      for(const[f]of ordre){const d=dt[f];if(d.n>reste.size||(d.n===1&&reste.size>1&&pose.length===2)||/^Diag/.test(d.nom))continue;
        const[ax,ay]=d.c[0],x=(premier&7)-ax,y=(premier>>3)-ay;if(x<0||y<0||x+d.l>8||y+d.h>8)continue;
        const c=d.c.map(([u,v])=>(y+v)*8+x+u);if(c.some(q=>!reste.has(q)))continue;
        const r=new Set(reste);c.forEach(q=>r.delete(q));paver(r,[...pose,{f,x,y}]);if(bon)return}};
    const verifier=pose=>{if(pose.length<3)return;const O=pose.length===2?[[0,1],[1,0]]:[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];let ok=0,ex=null;
      for(const o of O){let g=b,v=true;for(const i of o){const p=pose[i];if(!Io(g,p.f,p.x,p.y)){v=false;break}g=s1(g,p.f,p.x,p.y).b}if(v&&!g.some(Boolean)){ok++;ex=ex||o.map(i=>pose[i])}}
      if(ok>1)bon={pieces:ex,ordres:ok/O.length,ote}};
    paver(M,[]);if(bon||essais>5000)break}
  return bon}
// reste-t-il un moyen de tout vider avec les pièces du bac ?
function sb_possible(b,l){let t=0;const go=(b,l)=>{if(!b.some(Boolean))return true;if(!l.length||++t>9000)return false;for(let i=0;i<l.length;i++){const d=dt[l[i]];for(let y=0;y<=8-d.h;y++)for(let x=0;x<=8-d.l;x++)if(Io(b,l[i],x,y)&&go(s1(b,l[i],x,y).b,l.filter((_,k)=>k!==i)))return true}return false};return go(b,l)||t>9000}
// bandeau « grille à vider »
function sb_badge(on){let e=Me("#aVider");if(!on||!Q){if(e){e.classList.add("fin");setTimeout(()=>e.remove(),300)}return}
  if(e)return;const g=Math.min(1500,500+250*Q.vides);Me("#hud").insertAdjacentHTML("beforeend",`<div id="aVider" style="top:${qt(0,4.35)[1]}px"><span>Vide la grille : +${at(g)}</span></div>`)}
// l'occasion arrive : les blocs isolés éclatent, puis l'annonce
function sb_annonce(q,ote){sb_finVague();(ote||[]).forEach((o,i)=>{Ho(o.q,o.k,.05+i*.05,0);Lc(i,1,.08+i*.05,8)});
  setTimeout(()=>{if(Q!==q||!q.offre)return;sb_Cri("Vide la grille !",qt(0,1.2)[1],"#ffb800","#fffbd0");crier("videgrille");hf();Di(0,0,.4);sn("l2");
    Gt.forEach(g=>{if(g.p)for(let j=0;j<10;j++)hi(g.x+(Math.random()-.5)*1.6,g.y+(Math.random()-.5),.8,2,{f:3,vy:3,s:.13,d:.9})});sb_badge(true)},350+(ote?ote.length*50:0))}
// grille vide : le plateau se remplit d'un arc-en-ciel de nouveaux blocs, puis tout explose
function sb_fete(q,pts){sb_finVague(true);zt=true;sb_badge(false);const ds=f=>()=>{if(Q===q)f()},T=(f,ms)=>setTimeout(ds(f),ms),an=i=>Math.floor(Math.hypot(i%8-3.5,(i>>3)-3.5)),doux=Ht.reduits;
  T(()=>{Ge.blocs=q.blocs;Gs(0,.16);ui(0,0,1.7);Di(0,0,.55);Vs(.3);Dc();sn("fete");sb_envol(9);crier("perfect");sb_Cri("Grille vide !",qt(0,1.7)[1],"#ffb800","#fffbd0");
    qs(`<div class="gros-gain" style="top:${qt(0,-.6)[1]}px">+${at(pts)}</div>`,2300);Feu.coup(6)},520);
  if(!doux){for(let r=0;r<5;r++)T(()=>{const l=[];for(let i=0;i<64;i++)if(an(i)===r)l.push(i);l.forEach((c,j)=>Ec([c],1+(r+(j&1))%7,-1,2.6,1));Lc(r*2,r+2,0,8)},760+r*95);
    T(()=>{Vh(.05);cf(.4)},1350);
    for(let r=0;r<5;r++)T(()=>{for(let i=0;i<64;i++)if(an(i)===r&&gn[i].k)Ho(i,gn[i].k,0,0);Di(0,0,.2+r*.08);r===0&&(tf(4,6),ui(0,0,2),Vs(.4))},1750+r*75);
    T(()=>{for(let j=0;j<150;j++)hi((Math.random()-.5)*8,6+Math.random()*2,.5,1+j%7,{f:2.5,vy:1,s:.17,d:2.4,g:6})},1900)}
  T(()=>{gn.forEach((c,i)=>{c.k=q.b[i];c.g=q.gem[i]});zt=false;Uc();qs('<div class="lieu">La grille repart<b>Nouveaux blocs !</b></div>',2300)},doux?1300:2350)}
