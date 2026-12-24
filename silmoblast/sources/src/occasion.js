// « Grille à vider » : cherche trois pièces qui permettent de vider entièrement la grille.
// On choisit des lignes et colonnes qui couvrent tous les blocs, puis on pave exactement les cases manquantes.
function sb_occasion(b,rnd,max){
  const plein=[];for(let i=0;i<64;i++)if(b[i])plein.push(i);if(!plein.length)return null;
  const vus=new Set,cand=[];
  for(let R=0;R<256;R++){let C=0;for(const q of plein)if(!(R>>(q>>3)&1))C|=1<<(q&7);
    let nb=0;for(let k=0;k<8;k++)nb+=(R>>k&1)+(C>>k&1);if(!nb||nb>5)continue;
    const m=[];for(let i=0;i<64;i++)if(!b[i]&&((R>>(i>>3)&1)||(C>>(i&7)&1)))m.push(i);
    if(m.length<4||m.length>max)continue;const cle=m.join();if(vus.has(cle))continue;vus.add(cle);cand.push({m,nb})}
  // d'abord les plus simples, avec un peu de hasard pour varier
  cand.forEach(c=>c.o=c.m.length+rnd()*4);cand.sort((x,y)=>x.o-y.o);
  let essais=0,bon=null;
  for(const {m} of cand.slice(0,40)){const M=new Set(m);
    const paver=(reste,pose)=>{if(bon||++essais>6000)return;if(!reste.size){verifier(pose);return}if(pose.length===3)return;
      const premier=Math.min(...reste),ordre=dt.map((d,f)=>[f,-d.n+rnd()*2]).sort((x,y)=>x[1]-y[1]);
      for(const[f]of ordre){const d=dt[f];if(d.n>reste.size||(d.n===1&&reste.size>1&&pose.length===2)||/^Diag/.test(d.nom))continue;
        const[ax,ay]=d.c[0],x=(premier&7)-ax,y=(premier>>3)-ay;if(x<0||y<0||x+d.l>8||y+d.h>8)continue;
        const c=d.c.map(([u,v])=>(y+v)*8+x+u);if(c.some(q=>!reste.has(q)))continue;
        const r=new Set(reste);c.forEach(q=>r.delete(q));paver(r,[...pose,{f,x,y}]);if(bon)return}};
    const verifier=pose=>{if(pose.length<2)return;const O=pose.length===2?[[0,1],[1,0]]:[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];let ok=0,ex=null;
      for(const o of O){let g=b,v=true;for(const i of o){const p=pose[i];if(!Io(g,p.f,p.x,p.y)){v=false;break}g=s1(g,p.f,p.x,p.y).b}if(v&&!g.some(Boolean)){ok++;ex=ex||o.map(i=>pose[i])}}
      if(ok)bon={pieces:ex,ordres:ok/O.length}};
    paver(M,[]);if(bon||essais>6000)break}
  return bon}
