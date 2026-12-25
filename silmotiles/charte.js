// Transforme une partition en tuiles. Aucun affichage ici : la même graine donne toujours le même parcours.
{
const lire=id=>{const P=PARTITIONS[id];if(P.N)return P;const n=s=>parseInt(s,36);let t=0;
  P.N=P.n.split(' ').map(x=>{const a=x.split(',').map(n);t+=a[0];return{t,p:a[1],d:a[2],v:a[3]/50,m:a[4]}});
  P.A=P.a.split(' ').map(x=>{const a=x.split(',').map(n);return{a:a[0]/24,b:a[1]/24,v:a.slice(2,5),r:a[5]}});return P};
const hasard=g=>()=>{g|=0;g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const graine=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h};
// D : 0 facile, 1 normal, 2 difficile, 3 expert ; opt : {doubles, glisse, graine}
function charter(id,D,opt={}){
  const P=lire(id),R=hasard(graine(id+(opt.graine||''))),fin=P.r,rg=[];for(let i=0;i<fin;i++)rg.push({m:[],a:[]});
  for(const n of P.N){const r=Math.min(fin-1,Math.floor((n.t+1.5)/24));n.r=r;(n.m?rg[r].m:rg[r].a).push(n)}
  const bloc=[];for(let i=0;i<=fin/12;i++)bloc.push(R()<P.t);
  const ev=[];for(let r=0;r<fin;r++)if(rg[r].m.length||bloc[r/12|0]&&rg[r].a.length)ev.push(r);
  if(ev[0]!==0&&rg[0].a.length)ev.unshift(0);
  const tout=(a,b)=>{const L=[];for(let r=a;r<b;r++)L.push(...rg[r].m,...rg[r].a);return L.sort((x,y)=>x.t-y.t)};
  const haut=r=>{const L=rg[r].m.length?rg[r].m:rg[r].a;return Math.max(...L.map(n=>n.p))};
  const groupes=[];let col=1+(R()*2|0),cd={g:0,a:0,d:0},libre=[0,1,2,3],pPrec=60;
  const choisir=(p,excl)=>{let C=[0,1,2,3].filter(c=>!excl.includes(c)),sens=Math.sign(p-pPrec),best=C[0],b=-9;for(const c of C){const s=R()*1.5+(Math.sign(c-col)===sens&&sens?.75:0)-(Math.abs(c-col)>2?.25:0);if(s>b){b=s;best=c}}pPrec=p;return best};
  let excl=[];const partie=r=>r<P.c[0]?0:r<P.c[1]?1:2;
  const pose=(g,cols)=>{groupes.push(g);excl=cols;if(cols.length)col=cols[cols.length-1]};
  for(let i=0;i<ev.length;i++){
    const r=ev[i],n=i+1<ev.length?ev[i+1]:fin,g=n-r,k=partie(r),bout=P.c[k],p=haut(r),debut=r<10;
    // rafale : clôt une partie en Expert
    if(D>=3&&r>=bout-6&&r<=bout-3&&!opt.doubles){let j=i;while(j<ev.length&&ev[j]<bout)j++;pose({k:'r',r,L:3,fin:bout,n:8,notes:tout(r,bout)},[]);excl=[];i=j-1;continue}
    // glissée : quatre notes qui montent ou descendent d'affilée
    if((D>=2||opt.glisse)&&!debut&&r>=cd.g&&i+4<ev.length&&ev[i+3]===r+3&&r+4<=bout){const h=[0,1,2,3].map(x=>haut(r+x)),up=h.every((x,j)=>!j||x>h[j-1]),dn=h.every((x,j)=>!j||x<h[j-1]);
      if((up||dn)&&R()<(opt.glisse?.95:k?.5:.25)){let a=up?R()*2|0:2+(R()*2|0);if(excl.includes(a))a=up?1-a:5-a;const b=up?Math.min(3,a+1+(R()*2|0)):Math.max(0,a-1-(R()*2|0));
        pose({k:'g',r,L:4,c:a,c2:b,notes:tout(r,ev[i+4]??fin)},[b]);pPrec=h[3];cd.g=r+(opt.glisse?5:14);i+=3;continue}}
    // accompagnée : une main tient, l'autre tape
    if(D>=2&&g>=3&&r>=cd.a&&!debut){const B=[];for(let q=r+1;q<n;q++)if(rg[q].a.length)B.push(q);
      if(B.length>=2&&R()<.6){const c=choisir(p,excl);let c2=c;const bl=B.slice(0,8).map(q=>{let o;do o=R()*4|0;while(o===c||o===c2);c2=o;return{r:q,c:o,notes:tout(q,q+1)}});const set=new Set(B.slice(0,8));
        pose({k:'a',r,L:Math.min(g,16),c,notes:tout(r,n).filter(x=>!set.has(x.r)),bleues:bl},[c,c2]);cd.a=n+10;continue}}
    // double
    const pd=opt.doubles?.85:D===0?0:D===1?[0,.05,.16][k]:D===2?[.05,.14,.24][k]:[.08,.2,.32][k];
    if(!debut&&g<=3&&r>=cd.d&&R()<pd){const pa=excl.includes(0)||excl.includes(2)?[1,3]:excl.length?[0,2]:R()<.5?[0,2]:[1,3];
      const N=tout(r,n),t0=N.filter(x=>x.r===r),M=t0.filter(x=>x.m),A=t0.filter(x=>!x.m),S=N.filter(x=>x.r!==r);
      pose({k:'d',r,cs:pa,notes:[...(M.length?M:t0),...S],autres:M.length&&A.length?A:[{...(M[0]||t0[0]),p:(M[0]||t0[0]).p+(p<76?12:-12),v:.45,m:0}]},pa);pPrec=p;cd.d=r+(opt.doubles?1:D>=3?1:D===2?3:5);continue}
    // longue ou glissée longue
    const long=g>=3||g===2&&!debut&&R()<[.22,.5,.42][k];
    if(long){const L=Math.min(g,16),c=choisir(p,excl);
      if((D>=2||opt.glisse)&&L>=3&&L<=8&&r>=cd.g&&!debut&&R()<(opt.glisse?.9:.28)){let b;do b=R()*4|0;while(b===c||Math.abs(b-c)>2);pose({k:'g',r,L:Math.max(3,L),c,c2:b,notes:tout(r,n)},[b]);cd.g=r+(opt.glisse?4:14)}
      else pose({k:'l',r,L,c,notes:tout(r,n)},[c]);continue}
    const c=choisir(p,excl);pose({k:'s',r,c,notes:tout(r,n)},[c]);
  }
  return{id,rangs:fin,coupes:P.c,groupes,accords:P.A,avant:ev[0]>0?tout(0,ev[0]):[]}}
const cote=(g)=>g.k==='s'?1:g.k==='d'?4:g.k==='r'?g.n:g.k==='a'?g.L+1+g.bleues.length:g.L+1;
if(typeof window!=='undefined')window.Charte={charter,lire,hasard,graine,cote};
}
