// Compteur de Silmoblast : chiffres dessinés, couleurs qui changent, flammes selon le multiplicateur.
var Feu=(()=>{
  const TAU=Math.PI*2,ENCRE='#2a1430';
  // [haut du chiffre, bas du chiffre, épaisseur]
  const CALME=[['#ffffff','#ffd84a','#9a5a00'],['#f0fff8','#35dca8','#00705c'],['#f2fcff','#45bdff','#0b4f9c'],['#fbf4ff','#b184ff','#4a1fa0'],['#fff4fa','#ff74b8','#8f1458'],['#fffaf0','#ffa23d','#994000']];
  const CHAUD=[null,['#fffbd0','#ffbe0a','#a05200'],['#fff36b','#ff7600','#9c2f00'],['#ffe04a','#ff2424','#86001c'],['#ffd0f4','#ff1a9c','#76005c'],['#f1d2ff','#7d2cf5','#300c88'],['#e8ffff','#1597ff','#08288e']];
  const FLAMME=[null,null,['#ff5200','#ffa200','#fff3a6'],['#ee1717','#ff8400','#ffec66'],['#c20c7a','#ff47ac','#ffdcf4'],['#5518d4','#a154ff','#f0dcff'],['#0746dc','#18bcff','#eaffff']];
  let c,g,L=0,H=0,D=1,cx=0,cy=0,petit=1,em=64;
  let but=0,chiffres=[],chaleur=0,vive=0,fievre=0,elan=0,t=0,battre=0,secousse=0,teinte=0,parts=[],repos=0,mille=0,eclat=-9,reduits=false,surNiveau=null;
  const cache=new Map();
  function sprite(n,k,s){const cle=n+k+Math.round(em);let o=cache.get(cle);if(o)return o;if(cache.size>260)cache.clear();
    o=document.createElement('canvas');const w=em*1.5,h=em*1.6;o.width=w*D;o.height=h*D;const q=o.getContext('2d');q.scale(D,D);q.font=`900 ${em}px Unbounded,system-ui`;q.textAlign='center';q.textBaseline='alphabetic';q.lineJoin='round';const x=w/2,y=h*.7,e=em*.085;
    q.strokeStyle=ENCRE;q.lineWidth=em*.2;for(let i=e;i>=0;i-=1.5)q.strokeText(n,x,y+i);
    q.fillStyle=s[2];q.strokeStyle=s[2];q.lineWidth=em*.03;for(let i=e;i>0;i-=1){q.fillText(n,x,y+i);q.strokeText(n,x,y+i)}
    const d=q.createLinearGradient(0,y-em*.74,0,y);d.addColorStop(.08,s[0]);d.addColorStop(.85,s[1]);q.fillStyle=d;q.fillText(n,x,y);
    // reflet sur le haut du chiffre
    const m=document.createElement('canvas');m.width=o.width;m.height=o.height;const r=m.getContext('2d');r.scale(D,D);r.font=q.font;r.textAlign='center';r.fillStyle='#fff';r.fillText(n,x,y);r.globalCompositeOperation='destination-out';r.fillText(n,x,y+em*.055);r.globalCompositeOperation='destination-in';r.fillRect(0,0,w,y-em*.3);q.globalAlpha=.85;q.setTransform(1,0,0,1,0,0);q.drawImage(m,0,0);
    cache.set(cle,o);return o}
  const style=i=>{if(fievre){const h=(Math.floor((teinte*220+i*34)/30)*30)%360;return['f'+h,[`hsl(${h+30} 100% 86%)`,`hsl(${h} 100% 58%)`,`hsl(${h} 90% 26%)`]]}
    if(chaleur)return['c'+chaleur,CHAUD[chaleur]];const k=Math.floor(but/100)%6;return['z'+k,CALME[k]]};
  const taille=n=>(n<4?72:n<5?68:n<6?57:n<7?48:41)*petit;
  function score(v,sec){v=Math.round(v);const av=but;but=v;const s=String(v),e=taille(s.length);if(e!==em){em=e;cache.clear()}
    while(chiffres.length<s.length)chiffres.unshift({p:0,b:0,v:0,k:null,s:null,q:0,y:0,a:0});while(chiffres.length>s.length)chiffres.shift();
    chiffres.forEach((d,i)=>{const n=+s[i];if(sec){d.p=d.b=n}else if(n!==((d.b%10)+10)%10){while(d.b%10!==n)d.b++;d.v+=2;d.y=Math.max(d.y,.55)}});
    if(!sec&&v>av){battre=Math.min(1,battre+.35);if(Math.floor(v/1000)>Math.floor(av/1000)){mille=1;elan=1;if(!reduits)for(let i=0;i<26;i++)etincelle(5+Math.random()*3)}}repos=0}
  function combo(m,fv){const n=fv?Math.max(5,m>=15?6:5):m>=15?6:m>=10?5:m>=8?4:m>=5?3:m>=3?2:m>=2?1:0,av=chaleur;fievre=fv?1:0;if(n===av)return;chaleur=n;repos=0;
    if(n>av){elan=1;eclat=t;secousse=n>1?1:.4;if(n>1&&!reduits)for(let i=0;i<8+n*6;i++)etincelle(3+n)}
    else if(av>1&&n<2){if(!reduits)for(let i=0;i<16;i++)parts.push({f:1,x:(Math.random()-.5)*largeur(),y:-em*.3,vx:(Math.random()-.5)*20,vy:-30-Math.random()*40,r:7+Math.random()*10,a:0,d:.9+Math.random()*.6})}
    surNiveau&&surNiveau(n,av)}
  function coup(n){elan=Math.min(1.4,elan+.35+n*.2);battre=1;eclat=t;secousse=Math.min(1,.25+n*.2);if(!reduits&&chaleur>1)for(let i=0;i<n*5+chaleur*2;i++)etincelle(2+n)}
  const largeur=()=>chiffres.length*em*.93;
  function etincelle(f){parts.push({f:0,x:(Math.random()-.5)*largeur(),y:-em*.2-Math.random()*em*.4,vx:(Math.random()-.5)*f*48,vy:-40-Math.random()*f*34,r:1.6+Math.random()*2.6,a:0,d:.5+Math.random()*.7})}
  function place(l,x,y,p,dpr){if(!c){c=document.createElement('canvas');c.id='feu';c.setAttribute('aria-hidden','true');document.querySelector('#hud').prepend(c);g=c.getContext('2d')}
    L=l;petit=p;cx=x;cy=y-9*p;H=Math.round(y+66*p);D=Math.min(2.5,dpr);c.width=L*D;c.height=H*D;c.style.height=H+'px';cache.clear();em=taille(chiffres.length);repos=0}
  // une langue de feu : goutte dont la pointe ondule
  function langue(x,y,w,h,p){g.moveTo(x-w,y);g.bezierCurveTo(x-w*1.25,y-h*.42,x-w*.25+p*.4,y-h*.55,x+p,y-h);g.bezierCurveTo(x+w*.45+p*.5,y-h*.6,x+w*1.25,y-h*.38,x+w,y);g.quadraticCurveTo(x,y+w*.9,x-w,y)}
  function flammes(devant){const k=vive;if(k<.05)return;const lg=largeur()+em*.35,n=Math.max(4,Math.round(lg/(em*.4))),pal=fievre?[`hsl(${teinte*220%360} 95% 48%)`,`hsl(${(teinte*220+40)%360} 100% 60%)`,'#fffbe0']:FLAMME[Math.max(2,chaleur)];
    const ht=em*(.75+.13*Math.min(6,chaleur))*Math.min(1,k)*(1+elan*.45);
    for(let e=0;e<3;e++){g.beginPath();for(let i=0;i<=n;i++){const u=i/n*2-1,x=u*lg/2,s=i*2.399,f=.62+.24*Math.sin(t*7.3+s*3)+.2*Math.sin(t*12.1+s*5.3),bord=1-.42*u*u;
        const w=em*[.3,.21,.115][e]*(1.05-.2*u*u),h=ht*f*bord*[1,.72,.42][e]+em*(devant?0:.5);langue(x,em*(devant?.27:.13),w,devant?ht*.3*f*[1,.66,.36][e]:h+em*.12,Math.sin(t*5.2+s*2)*em*.17*(1-e*.25))}
      g.fillStyle=pal[e];g.globalAlpha=devant?.92:1;g.fill()}g.globalAlpha=1}
  function tick(dt){if(!c||!L||document.querySelector('#hud').classList.contains('off'))return;t+=dt;teinte+=dt;
    const feu=chaleur>1?1:0;vive+=(feu-vive)*Math.min(1,dt*(feu?5:7));elan*=Math.exp(-dt*2.6);battre*=Math.exp(-dt*7);secousse*=Math.exp(-dt*5);mille*=Math.exp(-dt*1.1);
    if(feu&&!reduits&&Math.random()<dt*(chaleur*5+elan*20))etincelle(1.2);
    let bouge=vive>.02||parts.length||battre>.01||elan>.02||fievre;
    chiffres.forEach((d,i)=>{const f=(d.b-d.p)*190-d.v*17;d.v+=f*dt;d.p+=d.v*dt;if(Math.abs(d.b-d.p)<.003&&Math.abs(d.v)<.05){d.p=d.b;d.v=0;if(d.b>=10){d.b%=10;d.p=d.b}}else bouge=true;d.y*=Math.exp(-dt*8);
      const[k,s]=style(i);if(d.k===null){d.k=k;d.s=s}else if(k!==d.k&&!fievre){d.q+=dt;if(d.q>i*.055){d.k=k;d.s=s;d.q=0;d.a=1}bouge=true}else if(k!==d.k){d.k=k;d.s=s}d.a*=Math.exp(-dt*6);if(d.a>.01||d.y>.01)bouge=true});
    const bril=(t%5.5)<.9;if(bouge||bril)repos=0;else if(++repos>3)return;
    g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,L,H);const tr=reduits?0:secousse*3+(chaleur>3?.7:0);g.translate(cx+Math.sin(t*61)*tr,cy+Math.cos(t*53)*tr);
    const pouls=chaleur>1&&!reduits?Math.sin(t*(5+chaleur))*.012*chaleur:0,z=1+battre*.11+pouls+Math.min(.1,chaleur*.016);g.scale(z,z);g.translate(0,em*.36/z);
    // halo
    if(chaleur){const p=fievre?`hsl(${teinte*220%360} 100% 60%)`:CHAUD[chaleur][1],r=largeur()*.62+em*.5;g.save();g.scale(1,.55);const q=g.createRadialGradient(0,-em*.6,0,0,-em*.6,r);q.addColorStop(0,p);q.addColorStop(1,'transparent');g.globalAlpha=.42+.2*elan;g.fillStyle=q;g.fillRect(-r,-em*.6-r,r*2,r*2);g.restore()}
    if(!reduits||feu)flammes(false);
    const n=chiffres.length,pas=em*.93,sw=em*1.5,sh=em*1.6;
    chiffres.forEach((d,i)=>{const x=(i-(n-1)/2)*pas,fl=Math.floor(d.p),fr=d.p-fl,on=reduits?0:Math.sin(t*(chaleur>1?7:0)-i*.8)*(chaleur>1?em*.012*chaleur:0),y=-d.y*em*.16+on,ec=1+d.a*.22,rot=d.a*.16*(i%2?1:-1);
      g.save();g.translate(x,y-em*.36);g.rotate(rot);g.scale(ec,ec*(1+d.y*.08));
      for(const[v,o]of fr<.004?[[fl,0]]:[[fl,-fr],[fl+1,1-fr]]){const a=1-Math.abs(o)*1.7;if(a<=0)continue;g.globalAlpha=Math.min(1,a*1.6);g.drawImage(sprite(((v%10)+10)%10+'',d.k,d.s),-sw/2,em*.36-sh*.7+o*em*.72,sw,sh)}
      g.restore()});g.globalAlpha=1;
    // reflet qui balaie les chiffres
    const b=Math.min((t-eclat)/.5,(t%5.5)/.9);const bb=(t-eclat)<.5?(t-eclat)/.5:(t%5.5)/.9;if(bb<1&&!reduits){g.save();g.globalCompositeOperation='source-atop';if(vive<.1){const X=(bb*1.4-.7)*(largeur()+em);g.transform(1,0,-.35,1,0,0);const q=g.createLinearGradient(X-em*.4,0,X+em*.4,0);q.addColorStop(0,'#fff0');q.addColorStop(.5,'#ffffffb0');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(X-em*.4,-em*.85,em*.8,em*1.1)}g.restore()}
    if(vive>.05&&chaleur>2&&!reduits)flammes(true);
    // braises et fumée
    parts=parts.filter(p=>(p.a+=dt)<p.d);const pal=FLAMME[Math.max(2,chaleur)];for(const p of parts){const k=p.a/p.d;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.f){g.globalAlpha=.5*(1-k);g.fillStyle='#4b3a55';g.beginPath();g.arc(p.x,p.y,p.r*(1+k),0,TAU);g.fill()}else{p.vy+=60*dt;p.vx+=Math.sin(t*9+p.r*9)*60*dt;g.globalAlpha=1-k*k;g.fillStyle=fievre?`hsl(${(p.r*200+teinte*100)%360} 100% 65%)`:pal[p.r>3?1:p.r>2.3?2:0];g.beginPath();g.arc(p.x,p.y,p.r*(1.15-k),0,TAU);g.fill()}}g.globalAlpha=1}
  return{score,combo,coup,place,tick,get chaleur(){return chaleur},set reduits(v){reduits=v},set surNiveau(f){surNiveau=f}}
})();
(()=>{var Dm=Object.defineProperty;var Gf=(n,e)=>{for(var t in e)Dm(n,t,{get:e[t],enumerable:!0})};var Yh={};Gf(Yh,{X:()=>Wt,Y:()=>Xt,aberrer:()=>Hh,arcVers:()=>zh,bac:()=>Gt,barre:()=>Wr,cases:()=>gn,casser:()=>Ho,changerMonde:()=>kh,choc:()=>ui,eclair:()=>Gs,eclat:()=>hi,ecran:()=>qt,effondrer:()=>Ac,energie:()=>Go,geler:()=>Gh,habiller:()=>Tc,image:()=>Cc,init:()=>Fh,mesure:()=>b1,monde3:()=>Hr,monteeEnergie:()=>Nh,montrerBac:()=>ss,onde:()=>Di,opt:()=>Ht,photo:()=>Rc,poser:()=>Ec,ralentir:()=>Bh,relever:()=>Xh,renderer:()=>vt,secouer:()=>Vs,taille:()=>Oh,tenue:()=>tt,versScore:()=>Wh,vignettes:()=>qh,vue:()=>Ge,zoomer:()=>Vh});// « Grille à vider » : prépare une grille que trois pièces peuvent vider entièrement.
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
function sb_annonce(q,ote){(ote||[]).forEach((o,i)=>{Ho(o.q,o.k,.05+i*.05,0);Lc(i,1,.08+i*.05,8)});
  setTimeout(()=>{if(Q!==q||!q.offre)return;sb_Cri("Vide la grille !",qt(0,1.2)[1],"#ffb800","#fffbd0");crier("videgrille");hf();Di(0,0,.4);sn("l2");
    Gt.forEach(g=>{if(g.p)for(let j=0;j<10;j++)hi(g.x+(Math.random()-.5)*1.6,g.y+(Math.random()-.5),.8,2,{f:3,vy:3,s:.13,d:.9})});sb_badge(true)},350+(ote?ote.length*50:0))}
// grille vide : le plateau se remplit d'un arc-en-ciel de nouveaux blocs, puis tout explose
function sb_fete(q,pts){zt=true;sb_badge(false);const ds=f=>()=>{if(Q===q)f()},T=(f,ms)=>setTimeout(ds(f),ms),an=i=>Math.floor(Math.hypot(i%8-3.5,(i>>3)-3.5)),doux=Ht.reduits;
  T(()=>{Ge.blocs=q.blocs;Gs(0,.16);ui(0,0,1.7);Di(0,0,.55);Vs(.3);Dc();sn("l3");crier("perfect");sb_Cri("Grille vide !",qt(0,1.7)[1],"#ffb800","#fffbd0");
    qs(`<div class="gros-gain" style="top:${qt(0,-.6)[1]}px">+${at(pts)}</div>`,2300);Feu.coup(6)},520);
  if(!doux){for(let r=0;r<5;r++)T(()=>{const l=[];for(let i=0;i<64;i++)if(an(i)===r)l.push(i);l.forEach((c,j)=>Ec([c],1+(r+(j&1))%7,-1,2.6,1));Lc(r*2,r+2,0,8)},760+r*95);
    T(()=>{Vh(.05);cf(.4)},1350);
    for(let r=0;r<5;r++)T(()=>{for(let i=0;i<64;i++)if(an(i)===r&&gn[i].k)Ho(i,gn[i].k,0,0);Di(0,0,.2+r*.08);r===0&&(tf(4,6),ui(0,0,2),Vs(.4),sn("l3"))},1750+r*75);
    T(()=>{for(let j=0;j<150;j++)hi((Math.random()-.5)*8,6+Math.random()*2,.5,1+j%7,{f:2.5,vy:1,s:.17,d:2.4,g:6})},1900)}
  T(()=>{gn.forEach((c,i)=>{c.k=q.b[i];c.g=q.gem[i]});zt=false;Uc();qs('<div class="lieu">La grille repart<b>Nouveaux blocs !</b></div>',2300)},doux?1300:2350)}
var Um=0,Hf=1,Nm=2;var jd=1,eh=2,bi=3,ri=0,Kt=1,Cn=2,Xi=0,fr=1,Ua=2,Wf=3,Xf=4,Fm=5,Ss=100,Om=101,Bm=102,zm=103,km=104,Vm=200,Gm=201,Hm=202,Wm=203,Cl=204,Rl=205,Xm=206,qm=207,Ym=208,$m=209,Zm=210,Jm=211,Km=212,jm=213,Qm=214,Il=0,Pl=1,Ll=2,gr=3,Dl=4,Ul=5,Nl=6,Fl=7,Qd=0,e0=1,t0=2,qi=0,n0=1,i0=2,s0=3,r0=4,o0=5,a0=6,c0=7;var ep=300,xr=301,vr=302,Ol=303,Bl=304,sc=306,zl=1e3,Es=1001,kl=1002,yn=1003,l0=1004;var ia=1005;var ii=1006,$c=1007;var As=1008;var Ti=1009,tp=1010,np=1011,mo=1012,th=1013,Cs=1014,si=1015,Zi=1016,nh=1017,ih=1018,_r=1020,ip=35902,sp=1021,rp=1022,qn=1023,op=1024,ap=1025,dr=1026,yr=1027,sh=1028,rh=1029,cp=1030,oh=1031;var ah=1033,Ra=33776,Ia=33777,Pa=33778,La=33779,Vl=35840,Gl=35841,Hl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,$l=37808,Zl=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,ou=37820,au=37821,Da=36492,cu=36494,lu=36495,lp=36283,uu=36284,hu=36285,fu=36286;var Na=2300,du=2301,Zc=2302,qf=2400,Yf=2401,$f=2402;var u0=3200,h0=3201;var up=0,f0=1,Wi="",An="srgb",Ji="srgb-linear",rc="linear",pt="srgb";var Zs=7680;var Zf=519,d0=512,p0=513,m0=514,hp=515,g0=516,x0=517,v0=518,_0=519,Jf=35044,fp=35048;var Kf="300 es",Mi=2e3,Fa=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,pu=180/Math.PI;function Cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function y0(n,e){return(n%e+e)%e}function Kc(n,e,t){return(1-t)*n+t*e}function to(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],E=s[1],S=s[4],_=s[7],T=s[2],M=s[5],A=s[8];return r[0]=o*v+a*E+c*T,r[3]=o*m+a*S+c*M,r[6]=o*p+a*_+c*A,r[1]=l*v+u*E+h*T,r[4]=l*m+u*S+h*M,r[7]=l*p+u*_+h*A,r[2]=f*v+d*E+g*T,r[5]=f*m+d*S+g*M,r[8]=f*p+d*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jc.makeScale(e,t)),this}rotate(e){return this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Ye;function dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b0(){let n=Oa("canvas");return n.style.display="block",n}var jf={};function co(n){n in jf||(jf[n]=!0,console.warn(n))}function M0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function S0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function w0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var it={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=wi(n.r),n.g=wi(n.g),n.b=wi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=pr(n.r),n.g=pr(n.g),n.b=pr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?rc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qf=[.64,.33,.3,.6,.15,.06],ed=[.2126,.7152,.0722],td=[.3127,.329],nd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Ji]:{primaries:Qf,whitePoint:td,transfer:rc,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:Qf,whitePoint:td,transfer:pt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:ed,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});var Js,mu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Js===void 0&&(Js=Oa("canvas")),Js.width=e.width,Js.height=e.height;let i=Js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T0=0,Ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E0=0,bn=class n extends Yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Es,s=Es,r=ii,o=As,a=qn,c=Ti,l=n.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Cr(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zl:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zl:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ep;bn.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,T=(p+1)/2,M=(u+f)/4,A=(h+v)/4,R=(g+m)/4;return S>_&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=A/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=R/r),this.set(i,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-v)/E,this.z=(f-u)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends Yi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},za=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xu=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*v,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),M=Math.atan2(T,p*E);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}let _=a*E;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new L,sd=new oi,Yn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ra.subVectors(this.max,no),Ks.subVectors(e.a,no),js.subVectors(e.b,no),Qs.subVectors(e.c,no),Bi.subVectors(js,Ks),zi.subVectors(Qs,js),gs.subVectors(Ks,Qs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-gs.z,gs.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,gs.z,0,-gs.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-gs.y,gs.x,0];return!tl(t,Ks,js,Qs,ra)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,Ks,js,Qs,ra))?!1:(oa.crossVectors(Bi,zi),t=[oa.x,oa.y,oa.z],tl(t,Ks,js,Qs,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new L,new L,new L,new L,new L,new L,new L,new L],Gn=new L,sa=new Yn,Ks=new L,js=new L,Qs=new L,Bi=new L,zi=new L,gs=new L,no=new L,ra=new L,oa=new L,xs=new L;function tl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xs.fromArray(n,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),u=i.dot(xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var A0=new Yn,io=new L,nl=new L,Rs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):A0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(nl)),this.expandByPoint(io.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new L,il=new L,aa=new L,ki=new L,sl=new L,ca=new L,rl=new L,ka=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){il.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(il);let r=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=ki.dot(this.direction),c=-ki.dot(aa),l=ki.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(il).addScaledVector(aa,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){sl.subVectors(t,e),ca.subVectors(i,e),rl.crossVectors(sl,ca);let o=this.direction.dot(rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let c=a*this.direction.dot(ca.crossVectors(ki,ca));if(c<0)return null;let l=a*this.direction.dot(sl.cross(ki));if(l<0||c+l>o)return null;let u=-a*ki.dot(rl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,v,m)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,R0)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Vi.crossVectors(i,vn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Vi.crossVectors(i,vn)),Vi.normalize(),la.crossVectors(vn,Vi),s[0]=Vi.x,s[4]=la.x,s[8]=vn.x,s[1]=Vi.y,s[5]=la.y,s[9]=vn.y,s[2]=Vi.z,s[6]=la.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],E=i[3],S=i[7],_=i[11],T=i[15],M=s[0],A=s[4],R=s[8],y=s[12],x=s[1],I=s[5],O=s[9],F=s[13],z=s[2],Y=s[6],G=s[10],J=s[14],H=s[3],ce=s[7],le=s[11],de=s[15];return r[0]=o*M+a*x+c*z+l*H,r[4]=o*A+a*I+c*Y+l*ce,r[8]=o*R+a*O+c*G+l*le,r[12]=o*y+a*F+c*J+l*de,r[1]=u*M+h*x+f*z+d*H,r[5]=u*A+h*I+f*Y+d*ce,r[9]=u*R+h*O+f*G+d*le,r[13]=u*y+h*F+f*J+d*de,r[2]=g*M+v*x+m*z+p*H,r[6]=g*A+v*I+m*Y+p*ce,r[10]=g*R+v*O+m*G+p*le,r[14]=g*y+v*F+m*J+p*de,r[3]=E*M+S*x+_*z+T*H,r[7]=E*A+S*I+_*Y+T*ce,r[11]=E*R+S*O+_*G+T*le,r[15]=E*y+S*F+_*J+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],E=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,S=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,T=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,M=t*E+i*S+s*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=E*A,e[1]=(v*f*r-h*m*r-v*s*d+i*m*d+h*s*p-i*f*p)*A,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*A,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=S*A,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=_*A,e[9]=(g*h*r-u*v*r-g*i*d+t*v*d+u*i*p-t*h*p)*A,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*A,e[12]=T*A,e[13]=(u*v*s-g*h*s+g*i*f-t*v*f-u*i*m+t*h*m)*A,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,E=c*l,S=c*u,_=c*h,T=i.x,M=i.y,A=i.z;return s[0]=(1-(v+p))*T,s[1]=(d+_)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+E)*M,s[7]=0,s[8]=(g+S)*A,s[9]=(m-E)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let l=1/r,u=1/o,h=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Mi){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(a===Mi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Mi){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*l,d=(i+s)*u,g,v;if(a===Mi)g=(o+r)*h,v=-2*h;else if(a===Fa)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},er=new L,Hn=new mt,C0=new L(0,0,0),R0=new L(1,1,1),Vi=new L,la=new L,vn=new L,rd=new mt,od=new oi,Rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,ad=new L,tr=new oi,vi=new mt,ua=new L,so=new L,P0=new L,L0=new oi,cd=new L(1,0,0),ld=new L(0,1,0),ud=new L(0,0,1),hd={type:"added"},D0={type:"removed"},nr={type:"childadded",child:null},ol={type:"childremoved",child:null},Vt=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Rn,i=new oi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ye}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ua.copy(e):ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(so,ua,this.up):vi.lookAt(ua,so,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(vi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new L(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new L,_i=new L,al=new L,yi=new L,ir=new L,sr=new L,fd=new L,cl=new L,ll=new L,ul=new L,hl=new At,fl=new At,dl=new At,ws=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),_i.subVectors(i,t),al.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(_i),c=Wn.dot(al),l=_i.dot(_i),u=_i.dot(al),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return hl.setScalar(0),fl.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,i),dl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(fl,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),_i.subVectors(e,t),Wn.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,i),sr.subVectors(r,i),cl.subVectors(e,i);let c=ir.dot(cl),l=sr.dot(cl);if(c<=0&&l<=0)return t.copy(i);ll.subVectors(e,s);let u=ir.dot(ll),h=sr.dot(ll);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ir,o);ul.subVectors(e,r);let d=ir.dot(ul),g=sr.dot(ul);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(sr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return fd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(fd,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function pl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=y0(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=pl(o,r,e+1/3),this.g=pl(o,r,e),this.b=pl(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return it.fromWorkingColorSpace(Zt.copy(this),e),Math.round(kt(Zt.r*255,0,255))*65536+Math.round(kt(Zt.g*255,0,255))*256+Math.round(kt(Zt.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=An){it.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ha);let i=Kc(Gi.h,ha.h,t),s=Kc(Gi.s,ha.s,t),r=Kc(Gi.l,ha.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Fe;Fe.NAMES=pp;var U0=0,Is=class extends Yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Cr(),this.name="",this.blending=fr,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Rl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cl&&(i.blendSrc=this.blendSrc),this.blendDst!==Rl&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},In=class extends Is{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new L,fa=new ue,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=to(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=to(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=to(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=to(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=to(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jf&&(e.usage=this.usage),e}};var Va=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ga=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},N0=0,En=new mt,ml=new Vt,rr=new L,_n=new Yn,ro=new Yn,Ot=new L,jt=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?Ga:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(_n.min,ro.min),_n.expandByPoint(Ot),Ot.addVectors(_n.max,ro.max),_n.expandByPoint(Ot)):(_n.expandByPoint(ro.min),_n.expandByPoint(ro.max))}_n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ot.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(e,l),Ot.add(rr)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,f=new ue,d=new ue,g=new ue,v=new L,m=new L;function p(R,y,x){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(v),a[y].add(v),a[x].add(v),c[R].add(m),c[y].add(m),c[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,y=E.length;R<y;++R){let x=E[R],I=x.start,O=x.count;for(let F=I,z=I+O;F<z;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new L,_=new L,T=new L,M=new L;function A(R){T.fromBufferAttribute(s,R),M.copy(T);let y=a[R];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(M,y);let I=_.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,y=E.length;R<y;++R){let x=E[R],I=x.start,O=x.count;for(let F=I,z=I+O;F<z;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Lt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new mt,vs=new ka,da=new Rs,pd=new L,pa=new L,ma=new L,ga=new L,gl=new L,xa=new L,md=new L,va=new L,Rt=class extends Vt{constructor(e=new jt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gl.fromBufferAttribute(h,e),o?xa.addScaledVector(gl,u):xa.addScaledVector(gl.sub(t),u))}t.add(xa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(da.containsPoint(vs.origin)===!1&&(vs.intersectSphere(da,pd)===null||vs.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(dd.copy(r).invert(),vs.copy(e.ray).applyMatrix4(dd),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=E,T=S;_<T;_+=3){let M=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=_a(this,p,e,i,l,u,h,M,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let E=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=_a(this,o,e,i,l,u,h,E,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=E,T=S;_<T;_+=3){let M=_,A=_+1,R=_+2;s=_a(this,p,e,i,l,u,h,M,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let E=m,S=m+1,_=m+2;s=_a(this,o,e,i,l,u,h,E,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function F0(n,e,t,i,s,r,o,a){let c;if(e.side===Kt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ri,a),c===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:n}}function _a(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,pa),n.getVertexPosition(c,ma),n.getVertexPosition(l,ga);let u=F0(n,e,t,i,pa,ma,ga,md);if(u){let h=new L;ws.getBarycoord(md,pa,ma,ga,h),s&&(u.uv=ws.getInterpolatedAttribute(s,a,c,l,h,new ue)),r&&(u.uv1=ws.getInterpolatedAttribute(r,a,c,l,h,new ue)),o&&(u.normal=ws.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};ws.getNormal(pa,ma,ga,f.normal),u.face=f,u.barycoord=h}return u}var fn=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function g(v,m,p,E,S,_,T,M,A,R,y){let x=_/A,I=T/R,O=_/2,F=T/2,z=M/2,Y=A+1,G=R+1,J=0,H=0,ce=new L;for(let le=0;le<G;le++){let de=le*I-F;for(let Ne=0;Ne<Y;Ne++){let je=Ne*x-O;ce[v]=je*E,ce[m]=de*S,ce[p]=z,l.push(ce.x,ce.y,ce.z),ce[v]=0,ce[m]=0,ce[p]=M>0?1:-1,u.push(ce.x,ce.y,ce.z),h.push(Ne/A),h.push(1-le/R),J+=1}}for(let le=0;le<R;le++)for(let de=0;de<A;de++){let Ne=f+de+Y*le,je=f+de+Y*(le+1),$=f+(de+1)+Y*(le+1),se=f+(de+1)+Y*le;c.push(Ne,je,se),c.push(je,$,se),H+=6}a.addGroup(d,H,y),d+=H,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=br(n[t]);for(let s in i)e[s]=i[s]}return e}function O0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var B0={clone:br,merge:rn},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Is{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ha=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new L,gd=new ue,xd=new ue,Jt=class extends Ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pu*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,vu=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new Jt(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new Jt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Jt(or,ar,e,t);a.layers=this.layers,this.add(a);let c=new Jt(or,ar,e,t);c.layers=this.layers,this.add(c);let l=new Jt(or,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends bn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:xr,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_u=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Rt(s,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=ii),new vu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},xl=new L,V0=new L,G0=new Ye,Xn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xl.subVectors(i,t).cross(V0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||G0.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Rs,ya=new L,xo=class{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],E=s[13],S=s[14],_=s[15];if(i[0].setComponents(c-r,f-l,m-d,_-p).normalize(),i[1].setComponents(c+r,f+l,m+d,_+p).normalize(),i[2].setComponents(c+o,f+u,m+g,_+E).normalize(),i[3].setComponents(c-o,f-u,m-g,_-E).normalize(),i[4].setComponents(c-a,f-h,m-v,_-S).normalize(),t===Mi)i[5].setComponents(c+a,f+h,m+v,_+S).normalize();else if(t===Fa)i[5].setComponents(a,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function H0(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ai=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let E=p*f-o;for(let S=0;S<l;S++){let _=S*h-r;g.push(_,-E,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let S=E+l*p,_=E+l*(p+1),T=E+1+l*(p+1),M=E+1+l*p;d.push(S,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ig=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Fg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ov=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:W0,alphahash_pars_fragment:X0,alphamap_fragment:q0,alphamap_pars_fragment:Y0,alphatest_fragment:$0,alphatest_pars_fragment:Z0,aomap_fragment:J0,aomap_pars_fragment:K0,batching_pars_vertex:j0,batching_vertex:Q0,begin_vertex:eg,beginnormal_vertex:tg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:sg,clipping_planes_fragment:rg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:ag,clipping_planes_vertex:cg,color_fragment:lg,color_pars_fragment:ug,color_pars_vertex:hg,color_vertex:fg,common:dg,cube_uv_reflection_fragment:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:vg,emissivemap_pars_fragment:_g,colorspace_fragment:yg,colorspace_pars_fragment:bg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:wg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Fg,envmap_vertex:Eg,fog_vertex:Ag,fog_pars_vertex:Cg,fog_fragment:Rg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Ng,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Hg,lights_fragment_maps:Wg,lights_fragment_end:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Zg,map_fragment:Jg,map_pars_fragment:Kg,map_particle_fragment:jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:ex,metalnessmap_pars_fragment:tx,morphinstance_vertex:nx,morphcolor_vertex:ix,morphnormal_vertex:sx,morphtarget_pars_vertex:rx,morphtarget_vertex:ox,normal_fragment_begin:ax,normal_fragment_maps:cx,normal_pars_fragment:lx,normal_pars_vertex:ux,normal_vertex:hx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:gx,opaque_fragment:xx,packing:vx,premultiplied_alpha_fragment:_x,project_vertex:yx,dithering_fragment:bx,dithering_pars_fragment:Mx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Ax,shadowmask_pars_fragment:Cx,skinbase_vertex:Rx,skinning_pars_vertex:Ix,skinning_vertex:Px,skinnormal_vertex:Lx,specularmap_fragment:Dx,specularmap_pars_fragment:Ux,tonemapping_fragment:Nx,tonemapping_pars_fragment:Fx,transmission_fragment:Ox,transmission_pars_fragment:Bx,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Hx,background_frag:Wx,backgroundCube_vert:Xx,backgroundCube_frag:qx,cube_vert:Yx,cube_frag:$x,depth_vert:Zx,depth_frag:Jx,distanceRGBA_vert:Kx,distanceRGBA_frag:jx,equirect_vert:Qx,equirect_frag:ev,linedashed_vert:tv,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:ov,meshmatcap_vert:av,meshmatcap_frag:cv,meshnormal_vert:lv,meshnormal_frag:uv,meshphong_vert:hv,meshphong_frag:fv,meshphysical_vert:dv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:xv,points_frag:vv,shadow_vert:_v,shadow_frag:yv,sprite_vert:bv,sprite_frag:Mv},fe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ni={basic:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:rn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:rn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:rn([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:rn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:rn([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:rn([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:rn([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:rn([fe.lights,fe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ni.physical={uniforms:rn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ba={r:0,b:0,g:0},ys=new Rn,Sv=new mt;function wv(n,e,t,i,s,r,o){let a=new Fe(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1,_=g(E);_===null?p(a,c):_&&_.isColor&&(p(_,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){let _=g(S);_&&(_.isCubeTexture||_.mapping===sc)?(u===void 0&&(u=new Rt(new fn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:br(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ys.copy(S.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(ys)),u.material.toneMapped=it.getTransfer(_.colorSpace)!==pt,(h!==_||f!==_.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Rt(new ai(2,2),new Qt({name:"BackgroundMaterial",uniforms:br(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,S){E.getRGB(ba,mp(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:v,addToRenderList:m}}function Tv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(x,I,O,F,z){let Y=!1,G=h(F,O,I);r!==G&&(r=G,l(r.object)),Y=d(x,F,O,z),Y&&g(x,F,O,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(x,I,O,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,I,O){let F=O.wireframe===!0,z=i[x.id];z===void 0&&(z={},i[x.id]=z);let Y=z[I.id];Y===void 0&&(Y={},z[I.id]=Y);let G=Y[F];return G===void 0&&(G=f(c()),Y[F]=G),G}function f(x){let I=[],O=[],F=[];for(let z=0;z<t;z++)I[z]=0,O[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:F,object:x,attributes:{},index:null}}function d(x,I,O,F){let z=r.attributes,Y=I.attributes,G=0,J=O.getAttributes();for(let H in J)if(J[H].location>=0){let le=z[H],de=Y[H];if(de===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(de=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(de=x.instanceColor)),le===void 0||le.attribute!==de||de&&le.data!==de.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(x,I,O,F){let z={},Y=I.attributes,G=0,J=O.getAttributes();for(let H in J)if(J[H].location>=0){let le=Y[H];le===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(le=x.instanceColor));let de={};de.attribute=le,le&&le.data&&(de.data=le.data),z[H]=de,G++}r.attributes=z,r.attributesNum=G,r.index=F}function v(){let x=r.newAttributes;for(let I=0,O=x.length;I<O;I++)x[I]=0}function m(x){p(x,0)}function p(x,I){let O=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;O[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),z[x]!==I&&(n.vertexAttribDivisor(x,I),z[x]=I)}function E(){let x=r.newAttributes,I=r.enabledAttributes;for(let O=0,F=I.length;O<F;O++)I[O]!==x[O]&&(n.disableVertexAttribArray(O),I[O]=0)}function S(x,I,O,F,z,Y,G){G===!0?n.vertexAttribIPointer(x,I,O,z,Y):n.vertexAttribPointer(x,I,O,F,z,Y)}function _(x,I,O,F){v();let z=F.attributes,Y=O.getAttributes(),G=I.defaultAttributeValues;for(let J in Y){let H=Y[J];if(H.location>=0){let ce=z[J];if(ce===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor)),ce!==void 0){let le=ce.normalized,de=ce.itemSize,Ne=e.get(ce);if(Ne===void 0)continue;let je=Ne.buffer,$=Ne.type,se=Ne.bytesPerElement,Se=$===n.INT||$===n.UNSIGNED_INT||ce.gpuType===th;if(ce.isInterleavedBufferAttribute){let oe=ce.data,Ue=oe.stride,ke=ce.offset;if(oe.isInstancedInterleavedBuffer){for(let Ve=0;Ve<H.locationSize;Ve++)p(H.location+Ve,oe.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ve=0;Ve<H.locationSize;Ve++)m(H.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Ve=0;Ve<H.locationSize;Ve++)S(H.location+Ve,de/H.locationSize,$,le,Ue*se,(ke+de/H.locationSize*Ve)*se,Se)}else{if(ce.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)p(H.location+oe,ce.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let oe=0;oe<H.locationSize;oe++)m(H.location+oe);n.bindBuffer(n.ARRAY_BUFFER,je);for(let oe=0;oe<H.locationSize;oe++)S(H.location+oe,de/H.locationSize,$,le,de*se,de/H.locationSize*oe*se,Se)}}else if(G!==void 0){let le=G[J];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(H.location,le);break;case 3:n.vertexAttrib3fv(H.location,le);break;case 4:n.vertexAttrib4fv(H.location,le);break;default:n.vertexAttrib1fv(H.location,le)}}}}E()}function T(){R();for(let x in i){let I=i[x];for(let O in I){let F=I[O];for(let z in F)u(F[z].object),delete F[z];delete I[O]}delete i[x]}}function M(x){if(i[x.id]===void 0)return;let I=i[x.id];for(let O in I){let F=I[O];for(let z in F)u(F[z].object),delete F[z];delete I[O]}delete i[x.id]}function A(x){for(let I in i){let O=i[I];if(O[x.id]===void 0)continue;let F=O[x.id];for(let z in F)u(F[z].object),delete F[z];delete O[x.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function Ev(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Av(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==si&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function Cv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Xn,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let E=r?0:i,S=E*4,_=p.clippingState||null;c.value=_,_=u(g,f,S,d);for(let T=0;T!==S;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(E,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Rv(n){let e=new WeakMap;function t(o,a){return a===Ol?o.mapping=xr:a===Bl&&(o.mapping=vr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===Bl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _u(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Mr=class extends Ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ur=4,vd=[.125,.215,.35,.446,.526,.582],Ts=20,vl=new Mr,_d=new Fe,_l=null,yl=0,bl=0,Ml=!1,Ms=(1+Math.sqrt(5))/2,cr=1/Ms,yd=[new L(-Ms,cr,0),new L(Ms,cr,0),new L(-cr,0,Ms),new L(cr,0,Ms),new L(0,Ms,-cr),new L(0,Ms,cr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Sr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){_l=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l,yl,bl),this._renderer.xr.enabled=Ml,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Zi,format:qn,colorSpace:Ji,depthBuffer:!1},s=bd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(r)),this._blurMaterial=Pv(r,e,t)}return s}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,vl)}_sceneToCubeUV(e,t,i,s){let a=new Jt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(_d),u.toneMapping=qi,u.autoClear=!1;let d=new In({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new Rt(new fn,d),v=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(_d),v=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let S=this._cubeSize;Ma(s,E*S,p>2?S:0,S,S),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===xr||e.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ma(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Rt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ts;m>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);let p=[],E=0;for(let A=0;A<Ts;++A){let R=A/v,y=Math.exp(-R*R/2);p.push(y),A===0?E+=y:A<m&&(E+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let _=this._sizeLods[s],T=3*_*(s>S-ur?s-S+ur:0),M=4*(this._cubeSize-_);Ma(t,T,M,3*_,2*_),c.setRenderTarget(t),c.render(h,vl)}};function Iv(n){let e=[],t=[],i=[],s=n,r=n-ur+1+vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ur?c=vd[o-n+ur-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,E=new Float32Array(v*g*d),S=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,R=M>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];E.set(y,v*g*M),S.set(f,m*g*M);let x=[M,M,M,M,M,M];_.set(x,p*g*M)}let T=new jt;T.setAttribute("position",new Lt(E,v)),T.setAttribute("uv",new Lt(S,m)),T.setAttribute("faceIndex",new Lt(_,p)),e.push(T),s>ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bd(n,e,t){let i=new on(n,e,t);return i.texture.mapping=sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Pv(n,e,t){let i=new Float32Array(Ts),s=new L(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Md(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Sd(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===Bl,u=c===xr||c===vr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Sr(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Sr(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Dv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Uv(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let E=d.array;v=d.version;for(let S=0,_=E.length;S<_;S+=3){let T=E[S+0],M=E[S+1],A=E[S+2];f.push(T,M,M,A,A,T)}}else if(g!==void 0){let E=g.array;v=g.version;for(let S=0,_=E.length/3-1;S<_;S+=3){let T=S+0,M=S+1,A=S+2;f.push(T,M,M,A,A,T)}}else return;let m=new(dp(f)?Ga:Va)(f,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Nv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*v[E];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Fv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ov(n,e,t){let i=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*T*4*h),A=new za(M,_,T,h);A.type=si,A.needsUpdate=!0;let R=S*4;for(let x=0;x<h;x++){let I=m[x],O=p[x],F=E[x],z=_*T*4*x;for(let Y=0;Y<I.count;Y++){let G=Y*R;d===!0&&(s.fromBufferAttribute(I,Y),M[z+G+0]=s.x,M[z+G+1]=s.y,M[z+G+2]=s.z,M[z+G+3]=0),g===!0&&(s.fromBufferAttribute(O,Y),M[z+G+4]=s.x,M[z+G+5]=s.y,M[z+G+6]=s.z,M[z+G+7]=0),v===!0&&(s.fromBufferAttribute(F,Y),M[z+G+8]=s.x,M[z+G+9]=s.y,M[z+G+10]=s.z,M[z+G+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new ue(_,T)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xa=class extends bn{constructor(e,t,i,s,r,o,a,c,l,u=dr){if(u!==dr&&u!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===dr&&(i=Cs),i===void 0&&u===yr&&(i=_r),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xp=new bn,wd=new Xa(1,1),vp=new za,_p=new xu,yp=new Wa,Td=[],Ed=[],Ad=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function Rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oc(n,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function Hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Rd.set(i),n.uniformMatrix2fv(this.addr,!1,Rd),Nt(t,i)}}function Wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Cd.set(i),n.uniformMatrix3fv(this.addr,!1,Cd),Nt(t,i)}}function Xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Ad.set(i),n.uniformMatrix4fv(this.addr,!1,Ad),Nt(t,i)}}function qv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function Jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function e_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wd.compareFunction=hp,r=wd):r=xp,t.setTexture2D(e||r,s)}function t_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_p,s)}function n_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yp,s)}function i_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vp,s)}function s_(n){switch(n){case 5126:return zv;case 35664:return kv;case 35665:return Vv;case 35666:return Gv;case 35674:return Hv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Kv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(n,e){n.uniform1fv(this.addr,e)}function o_(n,e){let t=Rr(e,this.size,2);n.uniform2fv(this.addr,t)}function a_(n,e){let t=Rr(e,this.size,3);n.uniform3fv(this.addr,t)}function c_(n,e){let t=Rr(e,this.size,4);n.uniform4fv(this.addr,t)}function l_(n,e){let t=Rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function u_(n,e){let t=Rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function h_(n,e){let t=Rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f_(n,e){n.uniform1iv(this.addr,e)}function d_(n,e){n.uniform2iv(this.addr,e)}function p_(n,e){n.uniform3iv(this.addr,e)}function m_(n,e){n.uniform4iv(this.addr,e)}function g_(n,e){n.uniform1uiv(this.addr,e)}function x_(n,e){n.uniform2uiv(this.addr,e)}function v_(n,e){n.uniform3uiv(this.addr,e)}function __(n,e){n.uniform4uiv(this.addr,e)}function y_(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xp,r[o])}function b_(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_p,r[o])}function M_(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yp,r[o])}function S_(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vp,r[o])}function w_(n){switch(n){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w_(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function T_(n,e,t){let i=n.name,s=i.length;for(Sl.lastIndex=0;;){let r=Sl.exec(i),o=Sl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Id(t,l===void 0?new yu(a,n,e):new bu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Mu(a),Id(t,h)),t=h}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);T_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Pd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var E_=37297,A_=0;function C_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ld=new Ye;function R_(n){it._getMatrix(Ld,it.workingColorSpace,n);let e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case rc:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+C_(n.getShaderSource(e),o)}else return s}function I_(n,e){let t=R_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function P_(n,e){let t;switch(e){case n0:t="Linear";break;case i0:t="Reinhard";break;case s0:t="Cineon";break;case r0:t="ACESFilmic";break;case a0:t="AgX";break;case c0:t="Neutral";break;case o0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sa=new L;function L_(){it.getLuminanceCoefficients(Sa);let n=Sa.x.toFixed(4),e=Sa.y.toFixed(4),t=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function U_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function N_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function lo(n){return n!==""}function Ud(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(F_,B_)}var O_=new Map;function B_(n,e){let t=Je[e];if(t===void 0){let i=O_.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Su(t)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(n){return n.replace(z_,k_)}function k_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function G_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xr:case vr:e="ENVMAP_TYPE_CUBE";break;case sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vr&&(e="ENVMAP_MODE_REFRACTION"),e}function W_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qd:e="ENVMAP_BLENDING_MULTIPLY";break;case e0:e="ENVMAP_BLENDING_MIX";break;case t0:e="ENVMAP_BLENDING_ADD";break}return e}function X_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function q_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=V_(t),l=G_(t),u=H_(t),h=W_(t),f=X_(t),d=D_(t),g=U_(r),v=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lo).join(`
`),p.length>0&&(p+=`
`)):(m=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Je.tonemapping_pars_fragment:"",t.toneMapping!==qi?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),L_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=Su(o),o=Ud(o,t),o=Nd(o,t),a=Su(a),a=Ud(a,t),a=Nd(a,t),o=Fd(o),a=Fd(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+m+o,_=E+p+a,T=Pd(s,s.VERTEX_SHADER,S),M=Pd(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(M).trim(),Y=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,M);else{let J=Dd(s,T,"vertex"),H=Dd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+J+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||z==="")&&(G=!1);G&&(I.diagnostics={runnable:Y,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(M),R=new mr(s,v),y=N_(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,E_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=M,this}var Y_=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tu(e),t.set(e,i)),i}},Tu=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};function $_(n,e,t,i,s,r,o){let a=new go,c=new wu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,x,I,O,F){let z=O.fog,Y=F.geometry,G=y.isMeshStandardMaterial?O.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),H=J&&J.mapping===sc?J.image.height:null,ce=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=le!==void 0?le.length:0,Ne=0;Y.morphAttributes.position!==void 0&&(Ne=1),Y.morphAttributes.normal!==void 0&&(Ne=2),Y.morphAttributes.color!==void 0&&(Ne=3);let je,$,se,Se;if(ce){let ft=ni[ce];je=ft.vertexShader,$=ft.fragmentShader}else je=y.vertexShader,$=y.fragmentShader,c.update(y),se=c.getVertexShaderID(y),Se=c.getFragmentShaderID(y);let oe=n.getRenderTarget(),Ue=n.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,Ve=F.isBatchedMesh===!0,nt=!!y.map,j=!!y.matcap,re=!!J,P=!!y.aoMap,Pe=!!y.lightMap,ne=!!y.bumpMap,be=!!y.normalMap,he=!!y.displacementMap,Be=!!y.emissiveMap,_e=!!y.metalnessMap,C=!!y.roughnessMap,b=y.anisotropy>0,B=y.clearcoat>0,q=y.dispersion>0,ee=y.iridescence>0,Z=y.sheen>0,Ae=y.transmission>0,pe=b&&!!y.anisotropyMap,ye=B&&!!y.clearcoatMap,Qe=B&&!!y.clearcoatNormalMap,ie=B&&!!y.clearcoatRoughnessMap,we=ee&&!!y.iridescenceMap,ze=ee&&!!y.iridescenceThicknessMap,He=Z&&!!y.sheenColorMap,Te=Z&&!!y.sheenRoughnessMap,et=!!y.specularMap,Ze=!!y.specularColorMap,yt=!!y.specularIntensityMap,D=Ae&&!!y.transmissionMap,me=Ae&&!!y.thicknessMap,W=!!y.gradientMap,K=!!y.alphaMap,ve=y.alphaTest>0,ge=!!y.alphaHash,Xe=!!y.extensions,It=qi;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(It=n.toneMapping);let Yt={shaderID:ce,shaderType:y.type,shaderName:y.name,vertexShader:je,fragmentShader:$,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ve,batchingColor:Ve&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ji,alphaToCoverage:!!y.alphaToCoverage,map:nt,matcap:j,envMap:re,envMapMode:re&&J.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:Pe,bumpMap:ne,normalMap:be,displacementMap:f&&he,emissiveMap:Be,normalMapObjectSpace:be&&y.normalMapType===f0,normalMapTangentSpace:be&&y.normalMapType===up,metalnessMap:_e,roughnessMap:C,anisotropy:b,anisotropyMap:pe,clearcoat:B,clearcoatMap:ye,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ie,dispersion:q,iridescence:ee,iridescenceMap:we,iridescenceThicknessMap:ze,sheen:Z,sheenColorMap:He,sheenRoughnessMap:Te,specularMap:et,specularColorMap:Ze,specularIntensityMap:yt,transmission:Ae,transmissionMap:D,thicknessMap:me,gradientMap:W,opaque:y.transparent===!1&&y.blending===fr&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:ve,alphaHash:ge,combine:y.combine,mapUv:nt&&v(y.map.channel),aoMapUv:P&&v(y.aoMap.channel),lightMapUv:Pe&&v(y.lightMap.channel),bumpMapUv:ne&&v(y.bumpMap.channel),normalMapUv:be&&v(y.normalMap.channel),displacementMapUv:he&&v(y.displacementMap.channel),emissiveMapUv:Be&&v(y.emissiveMap.channel),metalnessMapUv:_e&&v(y.metalnessMap.channel),roughnessMapUv:C&&v(y.roughnessMap.channel),anisotropyMapUv:pe&&v(y.anisotropyMap.channel),clearcoatMapUv:ye&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(y.sheenRoughnessMap.channel),specularMapUv:et&&v(y.specularMap.channel),specularColorMapUv:Ze&&v(y.specularColorMap.channel),specularIntensityMapUv:yt&&v(y.specularIntensityMap.channel),transmissionMapUv:D&&v(y.transmissionMap.channel),thicknessMapUv:me&&v(y.thicknessMap.channel),alphaMapUv:K&&v(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(be||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(nt||K),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ue,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ne,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:nt&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Cn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function p(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)x.push(I),x.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(E(x,y),S(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function E(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function S(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let x=g[y.type],I;if(x){let O=ni[x];I=B0.clone(O.uniforms)}else I=y.uniforms;return I}function T(y,x){let I;for(let O=0,F=u.length;O<F;O++){let z=u[O];if(z.cacheKey===x){I=z,++I.usedTimes;break}}return I===void 0&&(I=new q_(n,x,y,r),u.push(I)),I}function M(y){if(--y.usedTimes===0){let x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:R}}function Z_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function J_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,v,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||J_),i.length>1&&i.sort(f||Bd),s.length>1&&s.sort(f||Bd)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function K_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new zd,n.set(i,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Fe};break;case"SpotLight":t={position:new L,direction:new L,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Q_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ey=0;function ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ny(n){let e=new j_,t=Q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new mt,o=new mt;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,E=0,S=0,_=0,T=0,M=0,A=0;l.sort(ty);for(let y=0,x=l.length;y<x;y++){let I=l[y],O=I.color,F=I.intensity,z=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=O.r*F,h+=O.g*F,f+=O.b*F;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],F);A++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,H=t.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=I.shadow.matrix,E++}i.directional[d]=G,d++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(O).multiplyScalar(F),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[v]=G;let J=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,J.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[v]=J.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=Y,_++}v++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(O).multiplyScalar(F),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let J=I.shadow,H=t.get(I);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(F),G.groundColor.copy(I.groundColor).multiplyScalar(F),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,i.version=ey++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let S=l[p];if(S.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(S.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function kd(n){let e=new ny(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function iy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kd(n),e.set(s,[a])):r>=o.length?(a=new kd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Eu=class extends Is{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Au=class extends Is{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function oy(n,e,t){let i=new xo,s=new ue,r=new ue,o=new At,a=new Eu({depthPacking:h0}),c=new Au,l={},u=t.maxTextureSize,h={[ri]:Kt,[Kt]:ri,[Cn]:Cn},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let p=this.type;this.render=function(M,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let y=n.getRenderTarget(),x=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Xi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==bi&&this.type===bi,z=p===bi&&this.type!==bi;for(let Y=0,G=M.length;Y<G;Y++){let J=M[Y],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ce=H.getFrameExtents();if(s.multiply(ce),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,H.mapSize.y=r.y)),H.map===null||F===!0||z===!0){let de=this.type!==bi?{minFilter:yn,magFilter:yn}:{};H.map!==null&&H.map.dispose(),H.map=new on(s.x,s.y,de),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let le=H.getViewportCount();for(let de=0;de<le;de++){let Ne=H.getViewport(de);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),O.viewport(o),H.updateMatrices(J,de),i=H.getFrustum(),_(A,R,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===bi&&E(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,I)};function E(M,A){let R=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new on(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,R,d,v,null)}function S(M,A,R,y){let x=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)x=I;else if(x=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=x.uuid,F=A.uuid,z=l[O];z===void 0&&(z={},l[O]=z);let Y=z[F];Y===void 0&&(Y=x.clone(),z[F]=Y,A.addEventListener("dispose",T)),x=Y}if(x.visible=A.visible,x.wireframe=A.wireframe,y===bi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=n.properties.get(x);O.light=R}return x}function _(M,A,R,y,x){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===bi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let F=e.update(M),z=M.material;if(Array.isArray(z)){let Y=F.groups;for(let G=0,J=Y.length;G<J;G++){let H=Y[G],ce=z[H.materialIndex];if(ce&&ce.visible){let le=S(M,ce,y,x);M.onBeforeShadow(n,M,A,R,F,le,H),n.renderBufferDirect(R,null,F,le,M,H),M.onAfterShadow(n,M,A,R,F,le,H)}}}else if(z.visible){let Y=S(M,z,y,x);M.onBeforeShadow(n,M,A,R,F,Y,null),n.renderBufferDirect(R,null,F,Y,M,null),M.onAfterShadow(n,M,A,R,F,Y,null)}}let O=M.children;for(let F=0,z=O.length;F<z;F++)_(O[F],A,R,y,x)}function T(M){M.target.removeEventListener("dispose",T);for(let R in l){let y=l[R],x=M.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}var ay={[Il]:Pl,[Ll]:Nl,[Dl]:Fl,[gr]:Ul,[Pl]:Il,[Nl]:Ll,[Fl]:Dl,[Ul]:gr};function cy(n,e){function t(){let D=!1,me=new At,W=null,K=new At(0,0,0,0);return{setMask:function(ve){W!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),W=ve)},setLocked:function(ve){D=ve},setClear:function(ve,ge,Xe,It,Yt){Yt===!0&&(ve*=It,ge*=It,Xe*=It),me.set(ve,ge,Xe,It),K.equals(me)===!1&&(n.clearColor(ve,ge,Xe,It),K.copy(me))},reset:function(){D=!1,W=null,K.set(-1,0,0,0)}}}function i(){let D=!1,me=!1,W=null,K=null,ve=null;return{setReversed:function(ge){if(me!==ge){let Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let It=ve;ve=null,this.setClear(It)}me=ge},getReversed:function(){return me},setTest:function(ge){ge?oe(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(ge){W!==ge&&!D&&(n.depthMask(ge),W=ge)},setFunc:function(ge){if(me&&(ge=ay[ge]),K!==ge){switch(ge){case Il:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case Dl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ge}},setLocked:function(ge){D=ge},setClear:function(ge){ve!==ge&&(me&&(ge=1-ge),n.clearDepth(ge),ve=ge)},reset:function(){D=!1,W=null,K=null,ve=null,me=!1}}}function s(){let D=!1,me=null,W=null,K=null,ve=null,ge=null,Xe=null,It=null,Yt=null;return{setTest:function(ft){D||(ft?oe(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(ft){me!==ft&&!D&&(n.stencilMask(ft),me=ft)},setFunc:function(ft,kn,pi){(W!==ft||K!==kn||ve!==pi)&&(n.stencilFunc(ft,kn,pi),W=ft,K=kn,ve=pi)},setOp:function(ft,kn,pi){(ge!==ft||Xe!==kn||It!==pi)&&(n.stencilOp(ft,kn,pi),ge=ft,Xe=kn,It=pi)},setLocked:function(ft){D=ft},setClear:function(ft){Yt!==ft&&(n.clearStencil(ft),Yt=ft)},reset:function(){D=!1,me=null,W=null,K=null,ve=null,ge=null,Xe=null,It=null,Yt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,E=null,S=null,_=null,T=null,M=null,A=new Fe(0,0,0),R=0,y=!1,x=null,I=null,O=null,F=null,z=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=J>=2);let ce=null,le={},de=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),je=new At().fromArray(de),$=new At().fromArray(Ne);function se(D,me,W,K){let ve=new Uint8Array(4),ge=n.createTexture();n.bindTexture(D,ge),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<W;Xe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(me+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ge}let Se={};Se[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(gr),ne(!1),be(Hf),oe(n.CULL_FACE),P(Xi);function oe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ue(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ke(D,me){return h[D]!==me?(n.bindFramebuffer(D,me),h[D]=me,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=me),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ve(D,me){let W=d,K=!1;if(D){W=f.get(me),W===void 0&&(W=[],f.set(me,W));let ve=D.textures;if(W.length!==ve.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Xe=ve.length;ge<Xe;ge++)W[ge]=n.COLOR_ATTACHMENT0+ge;W.length=ve.length,K=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,K=!0);K&&n.drawBuffers(W)}function nt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let j={[Ss]:n.FUNC_ADD,[Om]:n.FUNC_SUBTRACT,[Bm]:n.FUNC_REVERSE_SUBTRACT};j[zm]=n.MIN,j[km]=n.MAX;let re={[Vm]:n.ZERO,[Gm]:n.ONE,[Hm]:n.SRC_COLOR,[Cl]:n.SRC_ALPHA,[Zm]:n.SRC_ALPHA_SATURATE,[Ym]:n.DST_COLOR,[Xm]:n.DST_ALPHA,[Wm]:n.ONE_MINUS_SRC_COLOR,[Rl]:n.ONE_MINUS_SRC_ALPHA,[$m]:n.ONE_MINUS_DST_COLOR,[qm]:n.ONE_MINUS_DST_ALPHA,[Jm]:n.CONSTANT_COLOR,[Km]:n.ONE_MINUS_CONSTANT_COLOR,[jm]:n.CONSTANT_ALPHA,[Qm]:n.ONE_MINUS_CONSTANT_ALPHA};function P(D,me,W,K,ve,ge,Xe,It,Yt,ft){if(D===Xi){v===!0&&(Ue(n.BLEND),v=!1);return}if(v===!1&&(oe(n.BLEND),v=!0),D!==Fm){if(D!==m||ft!==y){if((p!==Ss||_!==Ss)&&(n.blendEquation(n.FUNC_ADD),p=Ss,_=Ss),ft)switch(D){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ua:n.blendFunc(n.ONE,n.ONE);break;case Wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ua:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,S=null,T=null,M=null,A.set(0,0,0),R=0,m=D,y=ft}return}ve=ve||me,ge=ge||W,Xe=Xe||K,(me!==p||ve!==_)&&(n.blendEquationSeparate(j[me],j[ve]),p=me,_=ve),(W!==E||K!==S||ge!==T||Xe!==M)&&(n.blendFuncSeparate(re[W],re[K],re[ge],re[Xe]),E=W,S=K,T=ge,M=Xe),(It.equals(A)===!1||Yt!==R)&&(n.blendColor(It.r,It.g,It.b,Yt),A.copy(It),R=Yt),m=D,y=!1}function Pe(D,me){D.side===Cn?Ue(n.CULL_FACE):oe(n.CULL_FACE);let W=D.side===Kt;me&&(W=!W),ne(W),D.blending===fr&&D.transparent===!1?P(Xi):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(D){x!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),x=D)}function be(D){D!==Um?(oe(n.CULL_FACE),D!==I&&(D===Hf?n.cullFace(n.BACK):D===Nm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),I=D}function he(D){D!==O&&(G&&n.lineWidth(D),O=D)}function Be(D,me,W){D?(oe(n.POLYGON_OFFSET_FILL),(F!==me||z!==W)&&(n.polygonOffset(me,W),F=me,z=W)):Ue(n.POLYGON_OFFSET_FILL)}function _e(D){D?oe(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function C(D){D===void 0&&(D=n.TEXTURE0+Y-1),ce!==D&&(n.activeTexture(D),ce=D)}function b(D,me,W){W===void 0&&(ce===null?W=n.TEXTURE0+Y-1:W=ce);let K=le[W];K===void 0&&(K={type:void 0,texture:void 0},le[W]=K),(K.type!==D||K.texture!==me)&&(ce!==W&&(n.activeTexture(W),ce=W),n.bindTexture(D,me||Se[D]),K.type=D,K.texture=me)}function B(){let D=le[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(D){je.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function Te(D){$.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function et(D,me){let W=l.get(me);W===void 0&&(W=new WeakMap,l.set(me,W));let K=W.get(D);K===void 0&&(K=n.getUniformBlockIndex(me,D.name),W.set(D,K))}function Ze(D,me){let K=l.get(me).get(D);c.get(me)!==K&&(n.uniformBlockBinding(me,K,D.__bindingPointIndex),c.set(me,K))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,le={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,E=null,S=null,_=null,T=null,M=null,A=new Fe(0,0,0),R=0,y=!1,x=null,I=null,O=null,F=null,z=null,je.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ue,bindFramebuffer:ke,drawBuffers:Ve,useProgram:nt,setBlending:P,setMaterial:Pe,setFlipSided:ne,setCullFace:be,setLineWidth:he,setPolygonOffset:Be,setScissorTest:_e,activeTexture:C,bindTexture:b,unbindTexture:B,compressedTexImage2D:q,compressedTexImage3D:ee,texImage2D:we,texImage3D:ze,updateUBOMapping:et,uniformBlockBinding:Ze,texStorage2D:Qe,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Ae,compressedTexSubImage2D:pe,compressedTexSubImage3D:ye,scissor:He,viewport:Te,reset:yt}}function Vd(n,e,t,i){let s=ly(i);switch(t){case sp:return n*e;case op:return n*e;case ap:return n*e*2;case sh:return n*e/s.components*s.byteLength;case rh:return n*e/s.components*s.byteLength;case cp:return n*e*2/s.components*s.byteLength;case oh:return n*e*2/s.components*s.byteLength;case rp:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case ah:return n*e*4/s.components*s.byteLength;case Ra:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Wl:return Math.max(n,16)*Math.max(e,8)/4;case Vl:case Hl:return Math.max(n,8)*Math.max(e,8)/2;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case cu:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lp:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hu:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ly(n){switch(n){case Ti:case tp:return{byteLength:1,components:1};case mo:case np:case Zi:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Cs:case th:case si:return{byteLength:4,components:1};case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function uy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Oa("canvas")}function v(C,b,B){let q=1,ee=_e(C);if((ee.width>B||ee.height>B)&&(q=B/Math.max(ee.width,ee.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(q*ee.width),Ae=Math.floor(q*ee.height);h===void 0&&(h=g(Z,Ae));let pe=b?g(Z,Ae):h;return pe.width=Z,pe.height=Ae,pe.getContext("2d").drawImage(C,0,0,Z,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Ae+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,b,B,q,ee=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),b===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),b===n.RGBA){let Ae=ee?rc:it.getTransfer(q);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=Ae===pt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,b){let B;return C?b===null||b===Cs||b===_r?B=n.DEPTH24_STENCIL8:b===si?B=n.DEPTH32F_STENCIL8:b===mo&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cs||b===_r?B=n.DEPTH_COMPONENT24:b===si?B=n.DEPTH_COMPONENT32F:b===mo&&(B=n.DEPTH_COMPONENT16),B}function T(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==ii?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function M(C){let b=C.target;b.removeEventListener("dispose",M),R(b),b.isVideoTexture&&u.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),x(b)}function R(C){let b=i.get(C);if(b.__webglInit===void 0)return;let B=C.source,q=f.get(B);if(q){let ee=q[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(C),Object.keys(q).length===0&&f.delete(B)}i.remove(C)}function y(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let B=C.source,q=f.get(B);delete q[b.__cacheKey],o.memory.textures--}function x(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let ee=0;ee<b.__webglFramebuffer[q].length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[q][ee]);else n.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)n.deleteFramebuffer(b.__webglFramebuffer[q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=C.textures;for(let q=0,ee=B.length;q<ee;q++){let Z=i.get(B[q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(B[q])}i.remove(C)}let I=0;function O(){I=0}function F(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){let B=i.get(C);if(C.isVideoTexture&&he(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,C,b);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function G(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){$(B,C,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function J(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){$(B,C,b);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function H(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){se(B,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let ce={[zl]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},le={[yn]:n.NEAREST,[l0]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[$c]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},de={[d0]:n.NEVER,[_0]:n.ALWAYS,[p0]:n.LESS,[hp]:n.LEQUAL,[m0]:n.EQUAL,[v0]:n.GEQUAL,[g0]:n.GREATER,[x0]:n.NOTEQUAL};function Ne(C,b){if(b.type===si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ii||b.magFilter===$c||b.magFilter===ia||b.magFilter===As||b.minFilter===ii||b.minFilter===$c||b.minFilter===ia||b.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ce[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ce[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ce[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yn||b.minFilter!==ia&&b.minFilter!==As||b.type===si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function je(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",M));let q=b.source,ee=f.get(q);ee===void 0&&(ee={},f.set(q,ee));let Z=z(b);if(Z!==C.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ee[Z].usedTimes++;let Ae=ee[C.__cacheKey];Ae!==void 0&&(ee[C.__cacheKey].usedTimes--,Ae.usedTimes===0&&y(b)),C.__cacheKey=Z,C.__webglTexture=ee[Z].texture}return B}function $(C,b,B){let q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=n.TEXTURE_3D);let ee=je(C,b),Z=b.source;t.bindTexture(q,C.__webglTexture,n.TEXTURE0+B);let Ae=i.get(Z);if(Z.version!==Ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let pe=it.getPrimaries(it.workingColorSpace),ye=b.colorSpace===Wi?null:it.getPrimaries(b.colorSpace),Qe=b.colorSpace===Wi||pe===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ie=v(b.image,!1,s.maxTextureSize);ie=Be(b,ie);let we=r.convert(b.format,b.colorSpace),ze=r.convert(b.type),He=S(b.internalFormat,we,ze,b.colorSpace,b.isVideoTexture);Ne(q,b);let Te,et=b.mipmaps,Ze=b.isVideoTexture!==!0,yt=Ae.__version===void 0||ee===!0,D=Z.dataReady,me=T(b,ie);if(b.isDepthTexture)He=_(b.format===yr,b.type),yt&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,He,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,He,ie.width,ie.height,0,we,ze,null));else if(b.isDataTexture)if(et.length>0){Ze&&yt&&t.texStorage2D(n.TEXTURE_2D,me,He,et[0].width,et[0].height);for(let W=0,K=et.length;W<K;W++)Te=et[W],Ze?D&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,Te.width,Te.height,we,ze,Te.data):t.texImage2D(n.TEXTURE_2D,W,He,Te.width,Te.height,0,we,ze,Te.data);b.generateMipmaps=!1}else Ze?(yt&&t.texStorage2D(n.TEXTURE_2D,me,He,ie.width,ie.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,we,ze,ie.data)):t.texImage2D(n.TEXTURE_2D,0,He,ie.width,ie.height,0,we,ze,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ze&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,He,et[0].width,et[0].height,ie.depth);for(let W=0,K=et.length;W<K;W++)if(Te=et[W],b.format!==qn)if(we!==null)if(Ze){if(D)if(b.layerUpdates.size>0){let ve=Vd(Te.width,Te.height,b.format,b.type);for(let ge of b.layerUpdates){let Xe=Te.data.subarray(ge*ve/Te.data.BYTES_PER_ELEMENT,(ge+1)*ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ge,Te.width,Te.height,1,we,Xe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Te.width,Te.height,ie.depth,we,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,He,Te.width,Te.height,ie.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Te.width,Te.height,ie.depth,we,ze,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,He,Te.width,Te.height,ie.depth,0,we,ze,Te.data)}else{Ze&&yt&&t.texStorage2D(n.TEXTURE_2D,me,He,et[0].width,et[0].height);for(let W=0,K=et.length;W<K;W++)Te=et[W],b.format!==qn?we!==null?Ze?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,W,He,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?D&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,Te.width,Te.height,we,ze,Te.data):t.texImage2D(n.TEXTURE_2D,W,He,Te.width,Te.height,0,we,ze,Te.data)}else if(b.isDataArrayTexture)if(Ze){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,He,ie.width,ie.height,ie.depth),D)if(b.layerUpdates.size>0){let W=Vd(ie.width,ie.height,b.format,b.type);for(let K of b.layerUpdates){let ve=ie.data.subarray(K*W/ie.data.BYTES_PER_ELEMENT,(K+1)*W/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,we,ze,ve)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,we,ze,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,ie.width,ie.height,ie.depth,0,we,ze,ie.data);else if(b.isData3DTexture)Ze?(yt&&t.texStorage3D(n.TEXTURE_3D,me,He,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,we,ze,ie.data)):t.texImage3D(n.TEXTURE_3D,0,He,ie.width,ie.height,ie.depth,0,we,ze,ie.data);else if(b.isFramebufferTexture){if(yt)if(Ze)t.texStorage2D(n.TEXTURE_2D,me,He,ie.width,ie.height);else{let W=ie.width,K=ie.height;for(let ve=0;ve<me;ve++)t.texImage2D(n.TEXTURE_2D,ve,He,W,K,0,we,ze,null),W>>=1,K>>=1}}else if(et.length>0){if(Ze&&yt){let W=_e(et[0]);t.texStorage2D(n.TEXTURE_2D,me,He,W.width,W.height)}for(let W=0,K=et.length;W<K;W++)Te=et[W],Ze?D&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,we,ze,Te):t.texImage2D(n.TEXTURE_2D,W,He,we,ze,Te);b.generateMipmaps=!1}else if(Ze){if(yt){let W=_e(ie);t.texStorage2D(n.TEXTURE_2D,me,He,W.width,W.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,ze,ie)}else t.texImage2D(n.TEXTURE_2D,0,He,we,ze,ie);m(b)&&p(q),Ae.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function se(C,b,B){if(b.image.length!==6)return;let q=je(C,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let Z=i.get(ee);if(ee.version!==Z.__version||q===!0){t.activeTexture(n.TEXTURE0+B);let Ae=it.getPrimaries(it.workingColorSpace),pe=b.colorSpace===Wi?null:it.getPrimaries(b.colorSpace),ye=b.colorSpace===Wi||Ae===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,we=[];for(let K=0;K<6;K++)!Qe&&!ie?we[K]=v(b.image[K],!0,s.maxCubemapSize):we[K]=ie?b.image[K].image:b.image[K],we[K]=Be(b,we[K]);let ze=we[0],He=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),et=S(b.internalFormat,He,Te,b.colorSpace),Ze=b.isVideoTexture!==!0,yt=Z.__version===void 0||q===!0,D=ee.dataReady,me=T(b,ze);Ne(n.TEXTURE_CUBE_MAP,b);let W;if(Qe){Ze&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,et,ze.width,ze.height);for(let K=0;K<6;K++){W=we[K].mipmaps;for(let ve=0;ve<W.length;ve++){let ge=W[ve];b.format!==qn?He!==null?Ze?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,ge.width,ge.height,He,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,et,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,ge.width,ge.height,He,Te,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,et,ge.width,ge.height,0,He,Te,ge.data)}}}else{if(W=b.mipmaps,Ze&&yt){W.length>0&&me++;let K=_e(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,et,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Ze?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we[K].width,we[K].height,He,Te,we[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,et,we[K].width,we[K].height,0,He,Te,we[K].data);for(let ve=0;ve<W.length;ve++){let Xe=W[ve].image[K].image;Ze?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,Xe.width,Xe.height,He,Te,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,et,Xe.width,Xe.height,0,He,Te,Xe.data)}}else{Ze?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,He,Te,we[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,et,He,Te,we[K]);for(let ve=0;ve<W.length;ve++){let ge=W[ve];Ze?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,He,Te,ge.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,et,He,Te,ge.image[K])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Z.__version=ee.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Se(C,b,B,q,ee,Z){let Ae=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),ye=S(B.internalFormat,Ae,pe,B.colorSpace),Qe=i.get(b),ie=i.get(B);if(ie.__renderTarget=b,!Qe.__hasExternalTextures){let we=Math.max(1,b.width>>Z),ze=Math.max(1,b.height>>Z);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,ye,we,ze,b.depth,0,Ae,pe,null):t.texImage2D(ee,Z,ye,we,ze,0,Ae,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),be(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ee,ie.__webglTexture,0,ne(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ee,ie.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let q=b.depthTexture,ee=q&&q.isDepthTexture?q.type:null,Z=_(b.stencilBuffer,ee),Ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ne(b);be(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Z,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,C)}else{let q=b.textures;for(let ee=0;ee<q.length;ee++){let Z=q[ee],Ae=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),ye=S(Z.internalFormat,Ae,pe,Z.colorSpace),Qe=ne(b);B&&be(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ye,b.width,b.height):be(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ye,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ye,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let ee=q.__webglTexture,Z=ne(b);if(b.depthTexture.format===dr)be(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(b.depthTexture.format===yr)be(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ke(C){let b=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",ee)};q.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=q}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ue(b.__webglFramebuffer,C)}else if(B){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=n.createRenderbuffer(),oe(b.__webglDepthbuffer[q],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),oe(b.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(C,b,B){let q=i.get(C);b!==void 0&&Se(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ke(C)}function nt(C){let b=C.texture,B=i.get(C),q=i.get(b);C.addEventListener("dispose",A);let ee=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=b.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let ye=0;ye<b.mipmaps.length;ye++)B.__webglFramebuffer[pe][ye]=n.createFramebuffer()}else B.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)B.__webglFramebuffer[pe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let pe=0,ye=ee.length;pe<ye;pe++){let Qe=i.get(ee[pe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let ye=ee[pe];B.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let Qe=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),we=S(ye.internalFormat,Qe,ie,ye.colorSpace,C.isXRRenderTarget===!0),ze=ne(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,we,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Se(B.__webglFramebuffer[pe][ye],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else Se(B.__webglFramebuffer[pe],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let pe=0,ye=ee.length;pe<ye;pe++){let Qe=ee[pe],ie=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Ne(n.TEXTURE_2D,Qe),Se(B.__webglFramebuffer,C,Qe,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,q.__webglTexture),Ne(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Se(B.__webglFramebuffer[ye],C,b,n.COLOR_ATTACHMENT0,pe,ye);else Se(B.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,pe,0);m(b)&&p(pe),t.unbindTexture()}C.depthBuffer&&ke(C)}function j(C){let b=C.textures;for(let B=0,q=b.length;B<q;B++){let ee=b[B];if(m(ee)){let Z=E(C),Ae=i.get(ee).__webglTexture;t.bindTexture(Z,Ae),p(Z),t.unbindTexture()}}}let re=[],P=[];function Pe(C){if(C.samples>0){if(be(C)===!1){let b=C.textures,B=C.width,q=C.height,ee=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(C),pe=b.length>1;if(pe)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let Qe=i.get(b[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,B,q,0,0,B,q,ee,n.NEAREST),c===!0&&(re.length=0,P.length=0,re.push(n.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(re.push(Z),P.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let Qe=i.get(b[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function be(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Be(C,b){let B=C.colorSpace,q=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Ji&&B!==Wi&&(it.getTransfer(B)===pt?(q!==qn||ee!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function _e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Ve,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=be}function hy(n,e){function t(i,s=Wi){let r,o=it.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ip)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tp)return n.BYTE;if(i===np)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===th)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===sp)return n.ALPHA;if(i===rp)return n.RGB;if(i===qn)return n.RGBA;if(i===op)return n.LUMINANCE;if(i===ap)return n.LUMINANCE_ALPHA;if(i===dr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===sh)return n.RED;if(i===rh)return n.RED_INTEGER;if(i===cp)return n.RG;if(i===oh)return n.RG_INTEGER;if(i===ah)return n.RGBA_INTEGER;if(i===Ra||i===Ia||i===Pa||i===La)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Gl||i===Hl||i===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$l||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===su)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ru)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===au)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===cu||i===lu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Da)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lp||i===uu||i===hu||i===fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cu=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Si=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Yi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,v=new Ru,m=t.getContextAttributes(),p=null,E=null,S=[],_=[],T=new ue,M=null,A=new Jt;A.viewport=new At;let R=new Jt;R.viewport=new At;let y=[A,R],x=new Cu,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=S[$];return se===void 0&&(se=new uo,S[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=S[$];return se===void 0&&(se=new uo,S[$]=se),se.getGripSpace()},this.getHand=function($){let se=S[$];return se===void 0&&(se=new uo,S[$]=se),se.getHandSpace()};function F($){let se=_.indexOf($.inputSource);if(se===-1)return;let Se=S[se];Se!==void 0&&(Se.update($.inputSource,$.frame,l||o),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<S.length;$++){let se=_[$];se!==null&&(_[$]=null,S[$].disconnect(se))}I=null,O=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,E=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new on(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,Se=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?yr:dr,Se=m.stencil?_r:Cs);let Ue={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new on(f.textureWidth,f.textureHeight,{format:qn,type:Ti,depthTexture:new Xa(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y($){for(let se=0;se<$.removed.length;se++){let Se=$.removed[se],oe=_.indexOf(Se);oe>=0&&(_[oe]=null,S[oe].disconnect(Se))}for(let se=0;se<$.added.length;se++){let Se=$.added[se],oe=_.indexOf(Se);if(oe===-1){for(let ke=0;ke<S.length;ke++)if(ke>=_.length){_.push(Se),oe=ke;break}else if(_[ke]===null){_[ke]=Se,oe=ke;break}if(oe===-1)break}let Ue=S[oe];Ue&&Ue.connect(Se)}}let G=new L,J=new L;function H($,se,Se){G.setFromMatrixPosition(se.matrixWorld),J.setFromMatrixPosition(Se.matrixWorld);let oe=G.distanceTo(J),Ue=se.projectionMatrix.elements,ke=Se.projectionMatrix.elements,Ve=Ue[14]/(Ue[10]-1),nt=Ue[14]/(Ue[10]+1),j=(Ue[9]+1)/Ue[5],re=(Ue[9]-1)/Ue[5],P=(Ue[8]-1)/Ue[0],Pe=(ke[8]+1)/ke[0],ne=Ve*P,be=Ve*Pe,he=oe/(-P+Pe),Be=he*-P;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Be),$.translateZ(he),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ue[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let _e=Ve+he,C=nt+he,b=ne-Be,B=be+(oe-Be),q=j*nt/C*_e,ee=re*nt/C*_e;$.projectionMatrix.makePerspective(b,B,q,ee,_e,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ce($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Se=$.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),x.near=R.near=A.near=se,x.far=R.far=A.far=Se,(I!==x.near||O!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,O=x.far),A.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,x.layers.mask=A.layers.mask|R.layers.mask;let oe=$.parent,Ue=x.cameras;ce(x,oe);for(let ke=0;ke<Ue.length;ke++)ce(Ue[ke],oe);Ue.length===2?H(x,A,R):x.projectionMatrix.copy(A.projectionMatrix),le($,x,oe)};function le($,se,Se){Se===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pu*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let de=null;function Ne($,se){if(u=se.getViewerPose(l||o),g=se,u!==null){let Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let oe=!1;Se.length!==x.cameras.length&&(x.cameras.length=0,oe=!0);for(let ke=0;ke<Se.length;ke++){let Ve=Se[ke],nt=null;if(d!==null)nt=d.getViewport(Ve);else{let re=h.getViewSubImage(f,Ve);nt=re.viewport,ke===0&&(e.setRenderTargetTextures(E,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(E))}let j=y[ke];j===void 0&&(j=new Jt,j.layers.enable(ke),j.viewport=new At,y[ke]=j),j.matrix.fromArray(Ve.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ve.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(nt.x,nt.y,nt.width,nt.height),ke===0&&(x.matrix.copy(j.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),oe===!0&&x.cameras.push(j)}let Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let ke=h.getDepthInformation(Se[0]);ke&&ke.isValid&&ke.texture&&v.init(e,ke,s.renderState)}}for(let Se=0;Se<S.length;Se++){let oe=_[Se],Ue=S[Se];oe!==null&&Ue!==void 0&&Ue.update(oe,se,l||o)}de&&de($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let je=new gp;je.setAnimationLoop(Ne),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}},bs=new Rn,my=new mt;function gy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,mp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,_=E.envMapRotation;S&&(m.envMap.value=S,bs.copy(_),bs.x*=-1,bs.y*=-1,bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(bs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let _=S.program;i.uniformBlockBinding(E,_)}function l(E,S){let _=s[E.id];_===void 0&&(g(E),_=u(E),s[E.id]=_,E.addEventListener("dispose",m));let T=S.program;i.updateUBOMapping(E,T);let M=e.render.frame;r[E.id]!==M&&(f(E),r[E.id]=M)}function u(E){let S=h();E.__bindingPointIndex=S;let _=n.createBuffer(),T=E.__size,M=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=s[E.id],_=E.uniforms,T=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,A=_.length;M<A;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let y=0,x=R.length;y<x;y++){let I=R[y];if(d(I,M,y,T)===!0){let O=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],z=0;for(let Y=0;Y<F.length;Y++){let G=F[Y],J=v(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,O+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,S,_,T){let M=E.value,A=S+"_"+_;if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:T[A]=M.clone(),!0;{let R=T[A];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[A]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(E){let S=E.uniforms,_=0,T=16;for(let A=0,R=S.length;A<R;A++){let y=Array.isArray(S[A])?S[A]:[S[A]];for(let x=0,I=y.length;x<I;x++){let O=y[x],F=Array.isArray(O.value)?O.value:[O.value];for(let z=0,Y=F.length;z<Y;z++){let G=F[z],J=v(G),H=_%T,ce=H%J.boundary,le=H+ce;_+=ce,le!==0&&T-le<J.storage&&(_+=T-le),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=J.storage}}}let M=_%T;return M>0&&(_+=T-M),E.__size=_,E.__cache={},this}function v(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var qa=class{constructor(e={}){let{canvas:t=b0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=qi,this.toneMappingExposure=1;let _=this,T=!1,M=0,A=0,R=null,y=-1,x=null,I=new At,O=new At,F=null,z=new Fe(0),Y=0,G=t.width,J=t.height,H=1,ce=null,le=null,de=new At(0,0,G,J),Ne=new At(0,0,G,J),je=!1,$=new xo,se=!1,Se=!1,oe=new mt,Ue=new mt,ke=new L,Ve=new At,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function re(){return R===null?H:1}let P=i;function Pe(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let U="webgl2";if(P=Pe(U,w),P===null)throw Pe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ne,be,he,Be,_e,C,b,B,q,ee,Z,Ae,pe,ye,Qe,ie,we,ze,He,Te,et,Ze,yt,D;function me(){ne=new Dv(P),ne.init(),Ze=new hy(P,ne),be=new Av(P,ne,e,Ze),he=new cy(P,ne),be.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),Be=new Fv(P),_e=new Z_,C=new uy(P,ne,he,_e,be,Ze,Be),b=new Rv(_),B=new Lv(_),q=new H0(P),yt=new Tv(P,q),ee=new Uv(P,q,Be,yt),Z=new Bv(P,ee,q,Be),He=new Ov(P,be,C),ie=new Cv(_e),Ae=new $_(_,b,B,ne,be,yt,ie),pe=new gy(_,_e),ye=new K_,Qe=new iy(ne),ze=new wv(_,b,B,he,Z,d,c),we=new oy(_,Z,be),D=new xy(P,Be,be,he),Te=new Ev(P,ne,Be),et=new Nv(P,ne,Be),Be.programs=Ae.programs,_.capabilities=be,_.extensions=ne,_.properties=_e,_.renderLists=ye,_.shadowMap=we,_.state=he,_.info=Be}me();let W=new Iu(_,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(G,J,!1))},this.getSize=function(w){return w.set(G,J)},this.setSize=function(w,U,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,J=U,t.width=Math.floor(w*H),t.height=Math.floor(U*H),k===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(G*H,J*H).floor()},this.setDrawingBufferSize=function(w,U,k){G=w,J=U,H=k,t.width=Math.floor(w*k),t.height=Math.floor(U*k),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(de)},this.setViewport=function(w,U,k,V){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,U,k,V),he.viewport(I.copy(de).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ne)},this.setScissor=function(w,U,k,V){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,U,k,V),he.scissor(O.copy(Ne).multiplyScalar(H).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){he.setScissorTest(je=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(w=!0,U=!0,k=!0){let V=0;if(w){let N=!1;if(R!==null){let ae=R.texture.format;N=ae===ah||ae===oh||ae===rh}if(N){let ae=R.texture.type,xe=ae===Ti||ae===Cs||ae===mo||ae===_r||ae===nh||ae===ih,Ce=ze.getClearColor(),Re=ze.getClearAlpha(),We=Ce.r,qe=Ce.g,Ie=Ce.b;xe?(g[0]=We,g[1]=qe,g[2]=Ie,g[3]=Re,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=We,v[1]=qe,v[2]=Ie,v[3]=Re,P.clearBufferiv(P.COLOR,0,v))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT),k&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ye.dispose(),Qe.dispose(),_e.dispose(),b.dispose(),B.dispose(),Z.dispose(),yt.dispose(),D.dispose(),Ae.dispose(),W.dispose(),W.removeEventListener("sessionstart",Uf),W.removeEventListener("sessionend",Nf),ms.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Be.autoReset,U=we.enabled,k=we.autoUpdate,V=we.needsUpdate,N=we.type;me(),Be.autoReset=w,we.enabled=U,we.autoUpdate=k,we.needsUpdate=V,we.type=N}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let U=w.target;U.removeEventListener("dispose",Xe),It(U)}function It(w){Yt(w),_e.remove(w)}function Yt(w){let U=_e.get(w).programs;U!==void 0&&(U.forEach(function(k){Ae.releaseProgram(k)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,k,V,N,ae){U===null&&(U=nt);let xe=N.isMesh&&N.matrixWorld.determinant()<0,Ce=Im(w,U,k,V,N);he.setMaterial(V,xe);let Re=k.index,We=1;if(V.wireframe===!0){if(Re=ee.getWireframeAttribute(k),Re===void 0)return;We=2}let qe=k.drawRange,Ie=k.attributes.position,rt=qe.start*We,bt=(qe.start+qe.count)*We;ae!==null&&(rt=Math.max(rt,ae.start*We),bt=Math.min(bt,(ae.start+ae.count)*We)),Re!==null?(rt=Math.max(rt,0),bt=Math.min(bt,Re.count)):Ie!=null&&(rt=Math.max(rt,0),bt=Math.min(bt,Ie.count));let St=bt-rt;if(St<0||St===1/0)return;yt.setup(N,V,Ce,k,Re);let un,ct=Te;if(Re!==null&&(un=q.get(Re),ct=et,ct.setIndex(un)),N.isMesh)V.wireframe===!0?(he.setLineWidth(V.wireframeLinewidth*re()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(N.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),he.setLineWidth(Le*re()),N.isLineSegments?ct.setMode(P.LINES):N.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else N.isPoints?ct.setMode(P.POINTS):N.isSprite&&ct.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ct.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ct.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Le=N._multiDrawStarts,mi=N._multiDrawCounts,lt=N._multiDrawCount,Vn=Re?q.get(Re).bytesPerElement:1,$s=_e.get(V).currentProgram.getUniforms();for(let xn=0;xn<lt;xn++)$s.setValue(P,"_gl_DrawID",xn),ct.render(Le[xn]/Vn,mi[xn])}else if(N.isInstancedMesh)ct.renderInstances(rt,St,N.count);else if(k.isInstancedBufferGeometry){let Le=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,mi=Math.min(k.instanceCount,Le);ct.renderInstances(rt,St,mi)}else ct.render(rt,St)};function ft(w,U,k){w.transparent===!0&&w.side===Cn&&w.forceSinglePass===!1?(w.side=Kt,w.needsUpdate=!0,na(w,U,k),w.side=ri,w.needsUpdate=!0,na(w,U,k),w.side=Cn):na(w,U,k)}this.compile=function(w,U,k=null){k===null&&(k=w),p=Qe.get(k),p.init(U),S.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==k&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ae=N.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Ce=ae[xe];ft(Ce,k,N),V.add(Ce)}else ft(ae,k,N),V.add(ae)}),S.pop(),p=null,V},this.compileAsync=function(w,U,k=null){let V=this.compile(w,U,k);return new Promise(N=>{function ae(){if(V.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&V.delete(xe)}),V.size===0){N(w);return}setTimeout(ae,10)}ne.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let kn=null;function pi(w){kn&&kn(w)}function Uf(){ms.stop()}function Nf(){ms.start()}let ms=new gp;ms.setAnimationLoop(pi),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(w){kn=w,W.setAnimationLoop(w),w===null?ms.stop():ms.start()},W.addEventListener("sessionstart",Uf),W.addEventListener("sessionend",Nf),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,R),p=Qe.get(w,S.length),p.init(U),S.push(p),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Ue),Se=this.localClippingEnabled,se=ie.init(this.clippingPlanes,Se),m=ye.get(w,E.length),m.init(),E.push(m),W.enabled===!0&&W.isPresenting===!0){let ae=_.xr.getDepthSensingMesh();ae!==null&&Yc(ae,U,-1/0,_.sortObjects)}Yc(w,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ce,le),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&ze.addToRenderList(m,w),this.info.render.frame++,se===!0&&ie.beginShadows();let k=p.state.shadowsArray;we.render(k,w,U),se===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ae=U.cameras;if(N.length>0)for(let xe=0,Ce=ae.length;xe<Ce;xe++){let Re=ae[xe];Of(V,N,w,Re)}j&&ze.render(w);for(let xe=0,Ce=ae.length;xe<Ce;xe++){let Re=ae[xe];Ff(m,w,Re,Re.viewport)}}else N.length>0&&Of(V,N,w,U),j&&ze.render(w),Ff(m,w,U);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,U),yt.resetDefaultState(),y=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],se===!0&&ie.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Yc(w,U,k,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){V&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ue);let xe=Z.update(w),Ce=w.material;Ce.visible&&m.push(w,xe,Ce,k,Ve.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let xe=Z.update(w),Ce=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ve.copy(xe.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ce)){let Re=xe.groups;for(let We=0,qe=Re.length;We<qe;We++){let Ie=Re[We],rt=Ce[Ie.materialIndex];rt&&rt.visible&&m.push(w,xe,rt,k,Ve.z,Ie)}}else Ce.visible&&m.push(w,xe,Ce,k,Ve.z,null)}}let ae=w.children;for(let xe=0,Ce=ae.length;xe<Ce;xe++)Yc(ae[xe],U,k,V)}function Ff(w,U,k,V){let N=w.opaque,ae=w.transmissive,xe=w.transparent;p.setupLightsView(k),se===!0&&ie.setGlobalState(_.clippingPlanes,k),V&&he.viewport(I.copy(V)),N.length>0&&ta(N,U,k),ae.length>0&&ta(ae,U,k),xe.length>0&&ta(xe,U,k),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Of(w,U,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new on(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Zi:Ti,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ae=p.state.transmissionRenderTarget[V.id],xe=V.viewport||I;ae.setSize(xe.z,xe.w);let Ce=_.getRenderTarget();_.setRenderTarget(ae),_.getClearColor(z),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),j&&ze.render(k);let Re=_.toneMapping;_.toneMapping=qi;let We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),se===!0&&ie.setGlobalState(_.clippingPlanes,V),ta(w,k,V),C.updateMultisampleRenderTarget(ae),C.updateRenderTargetMipmap(ae),ne.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ie=0,rt=U.length;Ie<rt;Ie++){let bt=U[Ie],St=bt.object,un=bt.geometry,ct=bt.material,Le=bt.group;if(ct.side===Cn&&St.layers.test(V.layers)){let mi=ct.side;ct.side=Kt,ct.needsUpdate=!0,Bf(St,k,V,un,ct,Le),ct.side=mi,ct.needsUpdate=!0,qe=!0}}qe===!0&&(C.updateMultisampleRenderTarget(ae),C.updateRenderTargetMipmap(ae))}_.setRenderTarget(Ce),_.setClearColor(z,Y),We!==void 0&&(V.viewport=We),_.toneMapping=Re}function ta(w,U,k){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ae=w.length;N<ae;N++){let xe=w[N],Ce=xe.object,Re=xe.geometry,We=V===null?xe.material:V,qe=xe.group;Ce.layers.test(k.layers)&&Bf(Ce,U,k,Re,We,qe)}}function Bf(w,U,k,V,N,ae){w.onBeforeRender(_,U,k,V,N,ae),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,U,k,V,w,ae),N.transparent===!0&&N.side===Cn&&N.forceSinglePass===!1?(N.side=Kt,N.needsUpdate=!0,_.renderBufferDirect(k,U,V,N,w,ae),N.side=ri,N.needsUpdate=!0,_.renderBufferDirect(k,U,V,N,w,ae),N.side=Cn):_.renderBufferDirect(k,U,V,N,w,ae),w.onAfterRender(_,U,k,V,N,ae)}function na(w,U,k){U.isScene!==!0&&(U=nt);let V=_e.get(w),N=p.state.lights,ae=p.state.shadowsArray,xe=N.state.version,Ce=Ae.getParameters(w,N.state,ae,U,k),Re=Ae.getProgramCacheKey(Ce),We=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",Xe),We=new Map,V.programs=We);let qe=We.get(Re);if(qe!==void 0){if(V.currentProgram===qe&&V.lightsStateVersion===xe)return kf(w,Ce),qe}else Ce.uniforms=Ae.getUniforms(w),w.onBeforeCompile(Ce,_),qe=Ae.acquireProgram(Ce,Re),We.set(Re,qe),V.uniforms=Ce.uniforms;let Ie=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),kf(w,Ce),V.needsLights=Lm(w),V.lightsStateVersion=xe,V.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=qe,V.uniformsList=null,qe}function zf(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=mr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function kf(w,U){let k=_e.get(w);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Im(w,U,k,V,N){U.isScene!==!0&&(U=nt),C.resetTextureUnits();let ae=U.fog,xe=V.isMeshStandardMaterial?U.environment:null,Ce=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ji,Re=(V.isMeshStandardMaterial?B:b).get(V.envMap||xe),We=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,qe=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!k.morphAttributes.position,rt=!!k.morphAttributes.normal,bt=!!k.morphAttributes.color,St=qi;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=_.toneMapping);let un=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ct=un!==void 0?un.length:0,Le=_e.get(V),mi=p.state.lights;if(se===!0&&(Se===!0||w!==x)){let Tn=w===x&&V.id===y;ie.setState(V,w,Tn)}let lt=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==mi.state.version||Le.outputColorSpace!==Ce||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==Re||V.fog===!0&&Le.fog!==ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==We||Le.vertexTangents!==qe||Le.morphTargets!==Ie||Le.morphNormals!==rt||Le.morphColors!==bt||Le.toneMapping!==St||Le.morphTargetsCount!==ct)&&(lt=!0):(lt=!0,Le.__version=V.version);let Vn=Le.currentProgram;lt===!0&&(Vn=na(V,U,N));let $s=!1,xn=!1,Qr=!1,wt=Vn.getUniforms(),ti=Le.uniforms;if(he.useProgram(Vn.program)&&($s=!0,xn=!0,Qr=!0),V.id!==y&&(y=V.id,xn=!0),$s||x!==w){he.buffers.depth.getReversed()?(oe.copy(w.projectionMatrix),S0(oe),w0(oe),wt.setValue(P,"projectionMatrix",oe)):wt.setValue(P,"projectionMatrix",w.projectionMatrix),wt.setValue(P,"viewMatrix",w.matrixWorldInverse);let Fi=wt.map.cameraPosition;Fi!==void 0&&Fi.setValue(P,ke.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&wt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&wt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,xn=!0,Qr=!0)}if(N.isSkinnedMesh){wt.setOptional(P,N,"bindMatrix"),wt.setOptional(P,N,"bindMatrixInverse");let Tn=N.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),wt.setValue(P,"boneTexture",Tn.boneTexture,C))}N.isBatchedMesh&&(wt.setOptional(P,N,"batchingTexture"),wt.setValue(P,"batchingTexture",N._matricesTexture,C),wt.setOptional(P,N,"batchingIdTexture"),wt.setValue(P,"batchingIdTexture",N._indirectTexture,C),wt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&wt.setValue(P,"batchingColorTexture",N._colorsTexture,C));let eo=k.morphAttributes;if((eo.position!==void 0||eo.normal!==void 0||eo.color!==void 0)&&He.update(N,k,Vn),(xn||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,wt.setValue(P,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ti.envMap.value=Re,ti.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(ti.envMapIntensity.value=U.environmentIntensity),xn&&(wt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&Pm(ti,Qr),ae&&V.fog===!0&&pe.refreshFogUniforms(ti,ae),pe.refreshMaterialUniforms(ti,V,H,J,p.state.transmissionRenderTarget[w.id]),mr.upload(P,zf(Le),ti,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(mr.upload(P,zf(Le),ti,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&wt.setValue(P,"center",N.center),wt.setValue(P,"modelViewMatrix",N.modelViewMatrix),wt.setValue(P,"normalMatrix",N.normalMatrix),wt.setValue(P,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Tn=V.uniformsGroups;for(let Fi=0,Oi=Tn.length;Fi<Oi;Fi++){let Vf=Tn[Fi];D.update(Vf,Vn),D.bind(Vf,Vn)}}return Vn}function Pm(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Lm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,k){_e.get(w.texture).__webglTexture=U,_e.get(w.depthTexture).__webglTexture=k;let V=_e.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let k=_e.get(w);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,k=0){R=w,M=U,A=k;let V=!0,N=null,ae=!1,xe=!1;if(w){let Re=_e.get(w);if(Re.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Re.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Re.__hasExternalTextures)C.rebindTextures(w,_e.get(w.texture).__webglTexture,_e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ie=w.depthTexture;if(Re.__boundDepthTexture!==Ie){if(Ie!==null&&_e.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(xe=!0);let qe=_e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?N=qe[U][k]:N=qe[U],ae=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?N=_e.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?N=qe[k]:N=qe,I.copy(w.viewport),O.copy(w.scissor),F=w.scissorTest}else I.copy(de).multiplyScalar(H).floor(),O.copy(Ne).multiplyScalar(H).floor(),F=je;if(he.bindFramebuffer(P.FRAMEBUFFER,N)&&V&&he.drawBuffers(w,N),he.viewport(I),he.scissor(O),he.setScissorTest(F),ae){let Re=_e.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Re.__webglTexture,k)}else if(xe){let Re=_e.get(w.texture),We=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.__webglTexture,k||0,We)}y=-1},this.readRenderTargetPixels=function(w,U,k,V,N,ae,xe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Ce=Ce[xe]),Ce){he.bindFramebuffer(P.FRAMEBUFFER,Ce);try{let Re=w.texture,We=Re.format,qe=Re.type;if(!be.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&k>=0&&k<=w.height-N&&P.readPixels(U,k,V,N,Ze.convert(We),Ze.convert(qe),ae)}finally{let Re=R!==null?_e.get(R).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,U,k,V,N,ae,xe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Ce=Ce[xe]),Ce){let Re=w.texture,We=Re.format,qe=Re.type;if(!be.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-V&&k>=0&&k<=w.height-N){he.bindFramebuffer(P.FRAMEBUFFER,Ce);let Ie=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ie),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),P.readPixels(U,k,V,N,Ze.convert(We),Ze.convert(qe),0);let rt=R!==null?_e.get(R).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,rt);let bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await M0(P,bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ie),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(Ie),P.deleteSync(bt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,k=0){w.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-k),N=Math.floor(w.image.width*V),ae=Math.floor(w.image.height*V),xe=U!==null?U.x:0,Ce=U!==null?U.y:0;C.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,xe,Ce,N,ae),he.unbindTexture()},this.copyTextureToTexture=function(w,U,k=null,V=null,N=0){w.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let ae,xe,Ce,Re,We,qe,Ie,rt,bt,St=w.isCompressedTexture?w.mipmaps[N]:w.image;k!==null?(ae=k.max.x-k.min.x,xe=k.max.y-k.min.y,Ce=k.isBox3?k.max.z-k.min.z:1,Re=k.min.x,We=k.min.y,qe=k.isBox3?k.min.z:0):(ae=St.width,xe=St.height,Ce=St.depth||1,Re=0,We=0,qe=0),V!==null?(Ie=V.x,rt=V.y,bt=V.z):(Ie=0,rt=0,bt=0);let un=Ze.convert(U.format),ct=Ze.convert(U.type),Le;U.isData3DTexture?(C.setTexture3D(U,0),Le=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Le=P.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let mi=P.getParameter(P.UNPACK_ROW_LENGTH),lt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Vn=P.getParameter(P.UNPACK_SKIP_PIXELS),$s=P.getParameter(P.UNPACK_SKIP_ROWS),xn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,St.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,St.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Re),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);let Qr=w.isDataArrayTexture||w.isData3DTexture,wt=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ti=_e.get(w),eo=_e.get(U),Tn=_e.get(ti.__renderTarget),Fi=_e.get(eo.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,Tn.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<Ce;Oi++)Qr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(w).__webglTexture,N,qe+Oi),w.isDepthTexture?(wt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,N,bt+Oi),P.blitFramebuffer(Re,We,ae,xe,Ie,rt,ae,xe,P.DEPTH_BUFFER_BIT,P.NEAREST)):wt?P.copyTexSubImage3D(Le,N,Ie,rt,bt+Oi,Re,We,ae,xe):P.copyTexSubImage2D(Le,N,Ie,rt,bt+Oi,Re,We,ae,xe);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else wt?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Le,N,Ie,rt,bt,ae,xe,Ce,un,ct,St.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,N,Ie,rt,bt,ae,xe,Ce,un,St.data):P.texSubImage3D(Le,N,Ie,rt,bt,ae,xe,Ce,un,ct,St):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,N,Ie,rt,ae,xe,un,ct,St.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,N,Ie,rt,St.width,St.height,un,St.data):P.texSubImage2D(P.TEXTURE_2D,N,Ie,rt,ae,xe,un,ct,St);P.pixelStorei(P.UNPACK_ROW_LENGTH,mi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vn),P.pixelStorei(P.UNPACK_SKIP_ROWS,$s),P.pixelStorei(P.UNPACK_SKIP_IMAGES,xn),N===0&&U.generateMipmaps&&P.generateMipmap(Le),he.unbindTexture()},this.copyTextureToTexture3D=function(w,U,k=null,V=null,N=0){return w.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,k,V,N)},this.initRenderTarget=function(w){_e.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){M=0,A=0,R=null,he.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var $i=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pu=class extends bn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=yn,u=yn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new mt,Gd=new mt,wa=[],Hd=new Yn,vy=new mt,oo=new Rt,ao=new Rs,Ya=class extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),Hd.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),ao.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Gd.multiplyMatrices(i,lr),oo.matrixWorld=Gd,oo.raycast(e,wa);for(let o=0,a=wa.length;o<a;o++){let c=wa[o];c.instanceId=r,c.object=this,t.push(c)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(s*this.count),s,this.count,sh,si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,c=new mt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(kt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_o=class extends Pn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lu=class extends _o{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ta=new L,wl=new lh,Tl=new lh,El=new lh,Du=class extends Pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),l=Ta);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),wl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Tl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),El.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Tl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),El.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(wl.calc(c),Tl.calc(c),El.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function _y(n,e){let t=1-n;return t*t*e}function yy(n,e){return 2*(1-n)*n*e}function by(n,e){return n*n*e}function ho(n,e,t,i){return _y(n,e)+yy(n,t)+by(n,i)}function My(n,e){let t=1-n;return t*t*t*e}function Sy(n,e){let t=1-n;return 3*t*t*n*e}function wy(n,e){return 3*(1-n)*n*n*e}function Ty(n,e){return n*n*n*e}function fo(n,e,t,i,s){return My(n,e)+Sy(n,t)+wy(n,i)+Ty(n,s)}var $a=class extends Pn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uu=class extends Pn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fo(e,s.x,r.x,o.x,a.x),fo(e,s.y,r.y,o.y,a.y),fo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Pn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nu=class extends Pn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Pn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends Pn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y),ho(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Wd(a,c.x,l.x,u.x,h.x),Wd(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ou=Object.freeze({__proto__:null,ArcCurve:Lu,CatmullRomCurve3:Du,CubicBezierCurve:$a,CubicBezierCurve3:Uu,EllipseCurve:_o,LineCurve:Za,LineCurve3:Nu,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Fu,SplineCurve:Ka}),Bu=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ou[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ou[s.type]().fromJSON(s))}return this}},wr=class extends Bu{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Za(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ja(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new $a(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ka(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new _o(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ps=class n extends jt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,v=[],m=i/2,p=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function E(){let _=new L,T=new L,M=0,A=(t-e)/i;for(let R=0;R<=r;R++){let y=[],x=R/r,I=x*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,z=F*c+a,Y=Math.sin(z),G=Math.cos(z);T.x=I*Y,T.y=-x*i+m,T.z=I*G,h.push(T.x,T.y,T.z),_.set(Y,A,G).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-x),y.push(g++)}v.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let x=v[y][R],I=v[y+1][R],O=v[y+1][R+1],F=v[y][R+1];(e>0||y!==0)&&(u.push(x,I,F),M+=3),(t>0||y!==r-1)&&(u.push(I,O,F),M+=3)}l.addGroup(p,M,0),p+=M}function S(_){let T=g,M=new ue,A=new L,R=0,y=_===!0?e:t,x=_===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let z=O/s*c+a,Y=Math.cos(z),G=Math.sin(z);A.x=y*G,A.y=m*x,A.z=y*Y,h.push(A.x,A.y,A.z),f.push(0,x,0),M.x=Y*.5+.5,M.y=G*.5*x+.5,d.push(M.x,M.y),g++}for(let O=0;O<s;O++){let F=T+O,z=I+O;_===!0?u.push(z,z+1,F):u.push(z+1,z,F),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ja=class n extends Ps{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class n extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let S=new L,_=new L,T=new L;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],_),d(t[M+2],T),c(S,_,T,E)}function c(E,S,_,T){let M=T+1,A=[];for(let R=0;R<=M;R++){A[R]=[];let y=E.clone().lerp(_,R/M),x=S.clone().lerp(_,R/M),I=M-R;for(let O=0;O<=I;O++)O===0&&R===M?A[R][O]=y:A[R][O]=y.clone().lerp(x,O/I)}for(let R=0;R<M;R++)for(let y=0;y<2*(M-R)-1;y++){let x=Math.floor(y/2);y%2===0?(f(A[R][x+1]),f(A[R+1][x]),f(A[R][x])):(f(A[R][x+1]),f(A[R+1][x+1]),f(A[R+1][x]))}}function l(E){let S=new L;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(E),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){let E=new L;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let _=m(E)/2/Math.PI+.5,T=p(E)/Math.PI+.5;o.push(_,1-T)}g(),h()}function h(){for(let E=0;E<o.length;E+=6){let S=o[E+0],_=o[E+2],T=o[E+4],M=Math.max(S,_,T),A=Math.min(S,_,T);M>.9&&A<.1&&(S<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),T<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,S){let _=E*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function g(){let E=new L,S=new L,_=new L,T=new L,M=new ue,A=new ue,R=new ue;for(let y=0,x=0;y<r.length;y+=9,x+=6){E.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),M.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),R.set(o[x+4],o[x+5]),T.copy(E).add(S).add(_).divideScalar(3);let I=m(T);v(M,x+0,E,I),v(A,x+2,S,I),v(R,x+4,_,I)}}function v(E,S,_,T){T<0&&E.x===1&&(o[S]=E.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ci=class extends wr{constructor(e){super(e),this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wr().fromJSON(s))}return this}},Ey={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=bp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,f,d;if(i&&(r=Py(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return yo(r,o,t,a,c,d,0),o}};function bp(n,e,t,i,s){let r,o;if(s===Gy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Xd(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Xd(r,n[r],n[r+1],o);return o&&ac(o,o.next)&&(Mo(o),o=o.next),o}function Ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ac(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function yo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Fy(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Cy(n,i,s,r):Ay(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Mo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Ry(Ls(n),e,t),yo(n,e,t,i,s,r,2)):o===2&&Iy(n,e,t,i,s,r):yo(Ls(n),e,t,i,s,r,1);break}}}function Ay(n){let e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&hr(s,a,r,c,o,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ct(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=zu(d,g,e,t,i),E=zu(v,m,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=p&&_&&_.z<=E;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&hr(a,u,c,h,l,f,S.x,S.y)&&Ct(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&hr(a,u,c,h,l,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&hr(a,u,c,h,l,f,S.x,S.y)&&Ct(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=E;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&hr(a,u,c,h,l,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ry(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ac(s,r)&&Mp(s,i,i.next,r)&&bo(s,r)&&bo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Mo(i),Mo(i.next),i=n=r),i=i.next}while(i!==n);return Ls(i)}function Iy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zy(o,a)){let c=Sp(o,a);o=Ls(o,o.next),c=Ls(c,c.next),yo(o,e,t,i,s,r,0),yo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Py(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=bp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(By(l));for(s.sort(Ly),r=0;r<s.length;r++)t=Dy(s[r],t);return t}function Ly(n,e){return n.x-e.x}function Dy(n,e){let t=Uy(n,e);if(!t)return e;let i=Sp(t,n);return Ls(i,i.next),Ls(t,t.next)}function Uy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&hr(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),bo(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Ny(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function Ny(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function Fy(n,e,t,i){let s=n;do s.z===0&&(s.z=zu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Oy(s)}function Oy(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function zu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function By(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function hr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function zy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ky(n,e)&&(bo(n,e)&&bo(e,n)&&Vy(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||ac(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ac(n,e){return n.x===e.x&&n.y===e.y}function Mp(n,e,t,i){let s=Aa(Ct(n,e,t)),r=Aa(Ct(n,e,i)),o=Aa(Ct(t,i,n)),a=Aa(Ct(t,i,e));return!!(s!==r&&o!==a||s===0&&Ea(n,t,e)||r===0&&Ea(n,i,e)||o===0&&Ea(t,n,i)||a===0&&Ea(t,e,i))}function Ea(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Aa(n){return n>0?1:n<0?-1:0}function ky(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function bo(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function Vy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sp(n,e){let t=new ku(n.i,n.x,n.y),i=new ku(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Xd(n,e,t,i){let s=new ku(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var po=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];qd(e),Yd(i,e);let o=e.length;t.forEach(qd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Yd(i,t[c]);let a=Ey.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function qd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Yd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Tr=class n extends jt{constructor(e=new ci([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Hy,S,_=!1,T,M,A,R;p&&(S=p.getSpacedPoints(u),_=!0,f=!1,T=p.computeFrenetFrames(u,!1),M=new L,A=new L,R=new L),f||(m=0,d=0,g=0,v=0);let y=a.extractPoints(l),x=y.shape,I=y.holes;if(!po.isClockWise(x)){x=x.reverse();for(let j=0,re=I.length;j<re;j++){let P=I[j];po.isClockWise(P)&&(I[j]=P.reverse())}}let F=po.triangulateShape(x,I),z=x;for(let j=0,re=I.length;j<re;j++){let P=I[j];x=x.concat(P)}function Y(j,re,P){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(re,P)}let G=x.length,J=F.length;function H(j,re,P){let Pe,ne,be,he=j.x-re.x,Be=j.y-re.y,_e=P.x-j.x,C=P.y-j.y,b=he*he+Be*Be,B=he*C-Be*_e;if(Math.abs(B)>Number.EPSILON){let q=Math.sqrt(b),ee=Math.sqrt(_e*_e+C*C),Z=re.x-Be/q,Ae=re.y+he/q,pe=P.x-C/ee,ye=P.y+_e/ee,Qe=((pe-Z)*C-(ye-Ae)*_e)/(he*C-Be*_e);Pe=Z+he*Qe-j.x,ne=Ae+Be*Qe-j.y;let ie=Pe*Pe+ne*ne;if(ie<=2)return new ue(Pe,ne);be=Math.sqrt(ie/2)}else{let q=!1;he>Number.EPSILON?_e>Number.EPSILON&&(q=!0):he<-Number.EPSILON?_e<-Number.EPSILON&&(q=!0):Math.sign(Be)===Math.sign(C)&&(q=!0),q?(Pe=-Be,ne=he,be=Math.sqrt(b)):(Pe=he,ne=Be,be=Math.sqrt(b/2))}return new ue(Pe/be,ne/be)}let ce=[];for(let j=0,re=z.length,P=re-1,Pe=j+1;j<re;j++,P++,Pe++)P===re&&(P=0),Pe===re&&(Pe=0),ce[j]=H(z[j],z[P],z[Pe]);let le=[],de,Ne=ce.concat();for(let j=0,re=I.length;j<re;j++){let P=I[j];de=[];for(let Pe=0,ne=P.length,be=ne-1,he=Pe+1;Pe<ne;Pe++,be++,he++)be===ne&&(be=0),he===ne&&(he=0),de[Pe]=H(P[Pe],P[be],P[he]);le.push(de),Ne=Ne.concat(de)}for(let j=0;j<m;j++){let re=j/m,P=d*Math.cos(re*Math.PI/2),Pe=g*Math.sin(re*Math.PI/2)+v;for(let ne=0,be=z.length;ne<be;ne++){let he=Y(z[ne],ce[ne],Pe);oe(he.x,he.y,-P)}for(let ne=0,be=I.length;ne<be;ne++){let he=I[ne];de=le[ne];for(let Be=0,_e=he.length;Be<_e;Be++){let C=Y(he[Be],de[Be],Pe);oe(C.x,C.y,-P)}}}let je=g+v;for(let j=0;j<G;j++){let re=f?Y(x[j],Ne[j],je):x[j];_?(A.copy(T.normals[0]).multiplyScalar(re.x),M.copy(T.binormals[0]).multiplyScalar(re.y),R.copy(S[0]).add(A).add(M),oe(R.x,R.y,R.z)):oe(re.x,re.y,0)}for(let j=1;j<=u;j++)for(let re=0;re<G;re++){let P=f?Y(x[re],Ne[re],je):x[re];_?(A.copy(T.normals[j]).multiplyScalar(P.x),M.copy(T.binormals[j]).multiplyScalar(P.y),R.copy(S[j]).add(A).add(M),oe(R.x,R.y,R.z)):oe(P.x,P.y,h/u*j)}for(let j=m-1;j>=0;j--){let re=j/m,P=d*Math.cos(re*Math.PI/2),Pe=g*Math.sin(re*Math.PI/2)+v;for(let ne=0,be=z.length;ne<be;ne++){let he=Y(z[ne],ce[ne],Pe);oe(he.x,he.y,h+P)}for(let ne=0,be=I.length;ne<be;ne++){let he=I[ne];de=le[ne];for(let Be=0,_e=he.length;Be<_e;Be++){let C=Y(he[Be],de[Be],Pe);_?oe(C.x,C.y+S[u-1].y,S[u-1].x+P):oe(C.x,C.y,h+P)}}}$(),se();function $(){let j=s.length/3;if(f){let re=0,P=G*re;for(let Pe=0;Pe<J;Pe++){let ne=F[Pe];Ue(ne[2]+P,ne[1]+P,ne[0]+P)}re=u+m*2,P=G*re;for(let Pe=0;Pe<J;Pe++){let ne=F[Pe];Ue(ne[0]+P,ne[1]+P,ne[2]+P)}}else{for(let re=0;re<J;re++){let P=F[re];Ue(P[2],P[1],P[0])}for(let re=0;re<J;re++){let P=F[re];Ue(P[0]+G*u,P[1]+G*u,P[2]+G*u)}}i.addGroup(j,s.length/3-j,0)}function se(){let j=s.length/3,re=0;Se(z,re),re+=z.length;for(let P=0,Pe=I.length;P<Pe;P++){let ne=I[P];Se(ne,re),re+=ne.length}i.addGroup(j,s.length/3-j,1)}function Se(j,re){let P=j.length;for(;--P>=0;){let Pe=P,ne=P-1;ne<0&&(ne=j.length-1);for(let be=0,he=u+m*2;be<he;be++){let Be=G*be,_e=G*(be+1),C=re+Pe+Be,b=re+ne+Be,B=re+ne+_e,q=re+Pe+_e;ke(C,b,B,q)}}}function oe(j,re,P){c.push(j),c.push(re),c.push(P)}function Ue(j,re,P){Ve(j),Ve(re),Ve(P);let Pe=s.length/3,ne=E.generateTopUV(i,s,Pe-3,Pe-2,Pe-1);nt(ne[0]),nt(ne[1]),nt(ne[2])}function ke(j,re,P,Pe){Ve(j),Ve(re),Ve(Pe),Ve(re),Ve(P),Ve(Pe);let ne=s.length/3,be=E.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);nt(be[0]),nt(be[1]),nt(be[3]),nt(be[1]),nt(be[2]),nt(be[3])}function Ve(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function nt(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Wy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ou[s.type]().fromJSON(s)),new n(i,e.options)}},Hy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-h),new ue(f,1-g),new ue(v,1-p)]:[new ue(a,1-c),new ue(u,1-h),new ue(d,1-g),new ue(m,1-p)]}};function Wy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ei=class n extends Qa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ec=class n extends Qa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ln=class n extends jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let E=[],S=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let M=T/t;h.x=-e*Math.cos(s+M*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(s+M*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(M+_,1-S),E.push(l++)}u.push(E)}for(let p=0;p<i;p++)for(let E=0;E<t;E++){let S=u[p][E+1],_=u[p][E],T=u[p+1][E],M=u[p+1][E+1];(p!==0||o>0)&&d.push(S,_,M),(p!==i-1||c<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var So=class n extends jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(v,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Er=class extends Is{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=up,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ai=class extends Er{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ca(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ar=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vu=class extends Ar{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yf:r=e,a=2*t-i;break;case $f:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Yf:o=e,c=2*i-t;break;case $f:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,E=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+E*o[l+T]+S*o[c+T]+_*o[h+T];return r}},Gu=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Hu=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case du:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return du;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Xy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=du;var Ds=class extends $n{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Na;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Wu=class extends $n{};Wu.prototype.ValueTypeName="color";var Xu=class extends $n{};Xu.prototype.ValueTypeName="number";var qu=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)oi.slerpFlat(r,0,o,l-a,o,l,c);return r}},tc=class extends $n{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends $n{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Na;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends $n{};Yu.prototype.ValueTypeName="vector";var $u=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},qy=new $u,Zu=class{constructor(e){this.manager=e!==void 0?e:qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zu.DEFAULT_MATERIAL_NAME="__DEFAULT";var nc=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wo=class extends nc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Al=new mt,$d=new L,Zd=new L,Ju=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ku=class extends Ju{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var uh="\\[\\]\\.:\\/",Yy=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",$y="[^"+uh.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",hh),Jy=/(WCOD+)?/.source.replace("WCOD",$y),Ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Qy=new RegExp("^"+Zy+Jy+Ky+jy+"$"),e1=["material","materials","bones","map"],ju=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yy,"")}static parseTrackName(e){let t=Qy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ju;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $1=new Float32Array(1);var Jd=new mt,ic=class{constructor(e,t,i=0,s=1/0){this.ray=new ka(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jd),this}intersectObject(e,t=!0,i=[]){return Qu(e,this,i,t),i.sort(Kd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qu(e[s],this,i,t);return i.sort(Kd),i}};function Kd(n,e){return n.distance-e.distance}function Qu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Qu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Eo(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new jt,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Tp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let g=Tp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Tp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Lt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Ao=[0,2,4,7,9],Ep=[0,3,5,7,10],fh=[0,2,4,6,7,9,11],xt=[{nom:"For\xEAt",seuil:0,pal:["#e8542f","#ffc02e","#7cc92f","#3f9be0","#d98a4a","#c4549e","#f4e2b0"],plateau:"#2c2013",puits:"#40301d",cadre:"#a8703c",ciel:["#fffbe0","#a9d468","#2c4a1c"],lampe:"#fff0c4",force:2.8,fond:"#2f6b34",accent:"#3f8f2e",mat:{roughness:.62,clearcoat:.35,clearcoatRoughness:.4},gamme:Ao,base:55,accords:[[0,4,7,14],[9,12,16,19],[5,9,12,16],[7,11,14,16]],bpm:88,timbre:"bois"},{nom:"Oc\xE9an",seuil:400,pal:["#ff6b57","#ffd23f","#19e0cf","#3b78ff","#ff8fb3","#8dff9b","#b48bff"],plateau:"#04304f",puits:"#07456a",cadre:"#ffe0b8",ciel:["#eaffff","#38c8e0","#064a7a"],lampe:"#eafffb",force:2.5,fond:"#0f86b0",accent:"#008fa8",mat:{roughness:.04,clearcoat:1,clearcoatRoughness:0,iridescence:.5,iridescenceIOR:1.4},gamme:Ao,base:62,accords:[[0,4,7,14],[5,9,12,16],[9,12,16,21],[5,7,12,16]],bpm:80,timbre:"verre"},{nom:"Montagne",seuil:1200,pal:["#e8503c","#ffb52e","#3fb8a0","#3f7bea","#f08fb0","#86a8c8","#8a6ad8"],plateau:"#22344e",puits:"#304766",cadre:"#f2f8ff",ciel:["#ffffff","#a8d4ff","#4a6a94"],lampe:"#fff8ec",force:2.7,fond:"#4f94dc",accent:"#2f6fd0",mat:{roughness:.35,clearcoat:.6,clearcoatRoughness:.2,flatShading:!0},gamme:fh,base:64,accords:[[0,4,7,11],[4,7,11,14],[9,12,16,19],[2,6,9,14]],bpm:84,timbre:"glace"},{nom:"Cascade",seuil:2800,pal:["#ff4f6d","#ffd12a","#12d68e","#18b7e8","#ff8f2e","#b566f0","#d6f25a"],plateau:"#06302c",puits:"#0b443d",cadre:"#7fd8a8",ciel:["#e8fff2","#3fbf8a","#04352e"],lampe:"#f0ffe0",force:2.5,fond:"#0b5a4a",accent:"#00906a",mat:{roughness:.14,clearcoat:1,clearcoatRoughness:.05},gamme:Ao,base:57,accords:[[0,4,7,9],[2,5,9,12],[7,11,14,17],[5,9,12,14]],bpm:100,timbre:"flute"},{nom:"D\xE9sert de nuit",seuil:5500,pal:["#f0583a","#ffb834","#1fb0a4","#5a78f0","#ff94a4","#a0c850","#c060c8"],plateau:"#1c1440",puits:"#2b2058",cadre:"#e0a468",ciel:["#ffe8c8","#7a68c8","#1a1444"],lampe:"#ffe6c8",force:2.7,fond:"#2a2468",accent:"#d8683a",mat:{roughness:.5,clearcoat:.7,clearcoatRoughness:.25},gamme:Ep,base:57,accords:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,20]],bpm:92,timbre:"corde"},{nom:"Volcan",seuil:1e4,pal:["#ff5a1f","#ffc21f","#ff2f5e","#35e0c0","#ff8fd0","#9be22d","#5fb6ff"],plateau:"#1d0a12",puits:"#33101a",cadre:"#ff9b5a",ciel:["#ffe0b0","#c03a24","#1a0a14"],lampe:"#ffd0a0",force:2.6,fond:"#7a1a18",accent:"#ff5a1f",mat:{roughness:.45,clearcoat:.5,clearcoatRoughness:.3},gamme:Ep,base:55,accords:[[0,3,7,12],[8,12,15,20],[5,8,12,17],[7,10,14,19]],bpm:104,timbre:"grave"},{nom:"Ciel",seuil:18e3,pal:["#ff7f98","#ffc94a","#5fd6b8","#5f9cff","#ffa068","#b08cff","#f59ae0"],plateau:"#4468b8",puits:"#5a80cc",cadre:"#ffffff",ciel:["#ffffff","#d8ecff","#ffc8d8"],lampe:"#fff6ea",force:2.7,fond:"#6cb4ff",accent:"#e8557f",mat:{roughness:.55,clearcoat:.3,clearcoatRoughness:.5},gamme:fh,base:60,accords:[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,18]],bpm:86,timbre:"bonbon"},{nom:"Espace",seuil:28e3,pal:["#ff5ea8","#ffc861","#5cf0e0","#8f7bff","#ff8a66","#66b0ff","#d6ff7a"],plateau:"#120b33",puits:"#20144e",cadre:"#e3d2ff",ciel:["#ffffff","#9a6bff","#0a0828"],lampe:"#fff4ff",force:2.7,fond:"#24105c",accent:"#a05cff",mat:{roughness:.18,metalness:.55,clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.8,iridescenceThicknessRange:[200,700]},gamme:fh,base:59,accords:[[0,4,7,11],[2,6,9,14],[9,12,16,19],[7,11,14,18]],bpm:88,timbre:"verre"},{nom:"Confiserie",seuil:-1,pal:["#ff3f7f","#ffb400","#12c9a5","#8a4dff","#ff6a2b","#1fa8ff","#ff6fd0"],plateau:"#5c1a52",puits:"#74286a",cadre:"#ffd3e6",ciel:["#ffffff","#ff9ec7","#7a2f86"],lampe:"#fff1e0",force:2.6,fond:"#ff9dbb",accent:"#ff3f7f",mat:{roughness:.16,clearcoat:1,clearcoatRoughness:.04},gamme:Ao,base:60,accords:[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],bpm:92,timbre:"bonbon"},{nom:"Fanfare",seuil:-1,pal:["#ff2e63","#ffd500","#00b8ff","#00c46a","#ff7a00","#7a3cff","#ff64c8"],plateau:"#1c1650",puits:"#2b2370",cadre:"#ffffff",ciel:["#ffffff","#ffcf3a","#c02a8a"],lampe:"#ffffff",force:2.8,fond:"#ffc400",accent:"#7a3cff",mat:{roughness:.28,clearcoat:1,clearcoatRoughness:.1},gamme:Ao,base:60,accords:[[0,4,7,12],[7,11,14,19],[9,12,16,21],[5,9,12,17]],bpm:112,timbre:"cuivre"}],en=8,Co=n=>n<en?xt[n].seuil:28e3+(n-en+1)*12e3,cc=n=>{let e=0;for(;n>=Co(e+1);)e++;return e};var t1=n=>n.map(([e,t])=>[-t,e]),n1=n=>n.map(([e,t])=>[-e,t]),Rp=n=>{let e=Math.min(...n.map(i=>i[0])),t=Math.min(...n.map(i=>i[1]));return n.map(i=>[i[0]-e,i[1]-t]).sort((i,s)=>i[1]-s[1]||i[0]-s[0])},lc=n=>Array.from({length:n},(e,t)=>[t,0]),dh=(n,e)=>Array.from({length:n*e},(t,i)=>[i%n,Math.floor(i/n)]),i1=[["Case seule",[[0,0]],.5],["Barre de 2",lc(2),.8],["Barre de 3",lc(3),1.3],["Barre de 4",lc(4),1.2],["Barre de 5",lc(5),.8],["Carr\xE9 2 \xD7 2",dh(2,2),2.2],["Carr\xE9 3 \xD7 3",dh(3,3),1.5],["Rectangle 2 \xD7 3",dh(3,2),1.5],["Petit coin",[[0,0],[0,1],[1,1]],.6],["L et J",[[0,0],[0,1],[0,2],[1,2]],.65],["Grand coin",[[0,0],[0,1],[0,2],[1,2],[2,2]],.6],["T",[[0,0],[1,0],[2,0],[1,1]],.6],["S et Z",[[1,0],[2,0],[0,1],[1,1]],.5],["Diagonale de 2",[[0,0],[1,1]],.35],["Diagonale de 3",[[0,0],[1,1],[2,2]],.3]],dt=[],Ip=[];for(let[n,e,t]of i1){let i=new Set;for(let s of[e,n1(e)]){let r=s;for(let o=0;o<4;o++){let a=Rp(r),c=JSON.stringify(a);i.has(c)||(i.add(c),dt.push({c:a,l:Math.max(...a.map(l=>l[0]))+1,h:Math.max(...a.map(l=>l[1]))+1,n:a.length,nom:n}),Ip.push(t)),r=t1(r)}}}var dn={rotation:20,marteau:30,echange:40};function Ap(n){let e=dt[n.f],t=e.c.map(([r,o])=>[e.h-1-o,r]),i=JSON.stringify(Rp(t)),s=dt.findIndex(r=>JSON.stringify(r.c)===i);return{...n,f:s,g:n.g<0?-1:dt[s].c.findIndex(r=>r[0]===t[n.g][0]&&r[1]===t[n.g][1])}}var hc=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Io=(n,e,t,i)=>{let s=dt[e];if(t<0||i<0||t+s.l>8||i+s.h>8)return!1;for(let[r,o]of s.c)if(n[(i+o)*8+t+r])return!1;return!0},Ir=(n,e)=>{let t=dt[e];for(let i=0;i<=8-t.h;i++)for(let s=0;s<=8-t.l;s++)if(Io(n,e,s,i))return!0;return!1};function Ro(n){let e=[],t=[];for(let i=0;i<8;i++){let s=!0,r=!0;for(let o=0;o<8;o++)n[i*8+o]||(s=!1),n[o*8+i]||(r=!1);s&&e.push(i),r&&t.push(i)}return{L:e,C:t}}var fc=(n,e)=>{let t=new Set;for(let i of n)for(let s=0;s<8;s++)t.add(i*8+s);for(let i of e)for(let s=0;s<8;s++)t.add(s*8+i);return t},s1=(n,e,t,i,s=1)=>{let r=n.slice();for(let[c,l]of dt[e].c)r[(i+l)*8+t+c]=s;let{L:o,C:a}=Ro(r);for(let c of fc(o,a))r[c]=0;return{b:r,n:o.length+a.length,L:o,C:a}},r1=(n,e)=>n<1?0:n===1?10*e:10*e*n*(n-1);function o1(n){let e=0;for(let t=0;t<8;t++)for(let i=0;i<8;i++){let s=t*8+i,r=!!n[s];r&&(e-=1.1);let o=i<7?!!n[s+1]:!0,a=t<7?!!n[s+8]:!0;if(r!==o&&(e-=.55),r!==a&&(e-=.55),!r){let c=(i<1||n[s-1]?1:0)+(i>6||n[s+1]?1:0)+(t<1||n[s-8]?1:0)+(t>6||n[s+8]?1:0);c===4?e-=5:c===3&&(e-=1.6)}}return Ir(n,a1)&&(e+=5),e}var a1=dt.findIndex(n=>n.n===9);function uc(n,e){let t=null,i=dt[e];for(let s=0;s<=8-i.h;s++)for(let r=0;r<=8-i.l;r++)if(Io(n,e,r,s)){let o=s1(n,e,r,s),a=o1(o.b)+o.n*7;(!t||a>t.v)&&(t={x:r,y:s,v:a,n:o.n,b:o.b})}return t}var Po=24,c1=new Set(["S et Z","T","Grand coin","Diagonale de 2","Diagonale de 3"]),Cp=dt.map((n,e)=>n.nom==="Case seule"||n.nom==="Barre de 2"?e:-1).filter(n=>n>=0),li=class n{b=Array(64).fill(0);gem=Array(64).fill(0);bac=[null,null,null];score=0;combo=0;rates=0;serie=0;fini=!1;gagne=!1;mode;niveau=1;graine;rnd;tirages=0;posees=0;lignes=0;coups=0;comboMax=0;meilleurCoup=0;vides=0;duree=0;gemmes=0;but=0;record;k=0;jauge=0;fievre=!1;courbe=[];pouvoirs=0;speciaux=0;suites=0;aide=0;offre=0;dern=0;attente=7;offres=0;offresOk=0;blocs=0;ote=null;constructor(e,t=0,i=1,s=Math.random()*2**31|0){this.mode=e,this.record=t,this.niveau=i,this.graine=s;let r=hc(s);this.rnd=()=>(this.tirages++,r()),(e==="defi"||e==="aventure")&&this.decor(),e==="aventure"&&(this.but=Math.min(30,4+i*2)),this.distribuer()}decor(){let e=this.mode==="defi"?8:Math.min(13,5+Math.floor(this.niveau/2)),t=Math.floor(this.rnd()*3),i=0;for(let o=0;o<e;o++){let a=Math.floor(this.rnd()*4),c=Math.floor(this.rnd()*8),l=1+Math.floor(this.rnd()*7);for(let[u,h]of[[a,c],t===0?[7-a,c]:t===1?[7-a,7-c]:[c,a]]){let f=h*8+u;this.b[f]=l,this.mode==="aventure"&&!this.gem[f]&&i<3+this.niveau&&this.rnd()<.5&&(this.gem[f]=1,i++)}}let{L:s,C:r}=Ro(this.b);for(let o of s)this.b[o*8+3]=this.gem[o*8+3]=0;for(let o of r)this.b[24+o]=this.gem[24+o]=0}tirer(e=1,t=!1){let i=0,s=Ip.map((o,a)=>t&&c1.has(dt[a].nom)?0:o*(dt[a].n>=5?e:dt[a].n<=2?2-e:1));for(let o of s)i+=o;let r=this.rnd()*i;for(let o=0;o<s.length;o++)if((r-=s[o])<=0)return o;return 0}couleur(){let e;do e=1+Math.floor(this.rnd()*7);while(e===this.k);return this.k=e,e}distribuer(){this.serie++;let e=[];this.offre=0;let oc=this.occasion();if(oc)e=oc;else if(this.mode==="defi")e=[0,1,2].map(()=>this.tirer());else{let t=this.b.filter(Boolean).length/64,i=this.score/Math.max(1500,this.record),s=this.aide>0||this.serie%6>=4,r=s?1:this.mode==="aventure"?.6:Math.max(.3,.78-.42*Math.min(1.3,i))+(t>.5?.2:0);if(this.aide>0&&this.aide--,this.rnd()<r){let o=this.b;for(let a=0;a<3;a++){let c=null,l=0;for(let u=0;u<9;u++){let h=this.tirer(t>.45?.7:1.1,s),f=uc(o,h);if(!f)continue;let d=f.v+f.n*(s?16:6)+dt[h].n*1.2+this.rnd()*5;(!c||d>c.w)&&(c={...f,w:d},l=h)}if(!c){l=0;for(let u=0;u<dt.length;u++)if(Ir(o,u)){l=u;break}c=uc(o,l)||{b:o}}e.push(l),o=c.b}e.sort(()=>this.rnd()-.5)}else for(let o=0;o<6&&(e=[0,1,2].map(()=>this.tirer(1.35)),!e.some(a=>Ir(this.b,a)));o++);!e.some(o=>Ir(this.b,o))&&this.serie<4&&(e[0]=0)}this.bac=e.map(t=>({f:t,k:this.couleur(),g:!this.offre&&this.rnd()<(this.mode==="aventure"?.4:this.mode==="magie"&&this.serie>1?.3:0)?Math.floor(this.rnd()*dt[t].n):-1})).map(t=>t.g<0||this.mode==="aventure"?t:{...t,t:(i=>i<.42?2:i<.68?3:4)(this.rnd())})}occasion(){if(this.mode!=="classique"&&this.mode!=="magie"||this.aide>0||this.serie-this.dern<this.attente)return null;let q=this.b.filter(Boolean).length;if(q<8||q>42)return null;
let s=sb_occasion(this.b,this.rnd,25,q>>1<11?q>>1:11);if(!s)return null;
if(s.ote.length)this.ote=s.ote.map(q=>({q,k:this.b[q],g:this.gem[q]}));for(let q of s.ote)this.b[q]=this.gem[q]=0;for(let i=0;i<64;i++)this.gem[i]===4&&(this.gem[i]=0);
this.offre=1;this.offres++;this.dern=this.serie;this.attente=9+Math.floor(this.rnd()*6);return s.pieces.map(p=>p.f).sort(()=>this.rnd()-.5)}peut(e){let t=this.bac[e];return!!t&&Ir(this.b,t.f)}bloque(){return!this.bac.some((e,t)=>this.peut(t))}secours(){return this.mode!=="magie"?!1:this.jauge>=dn.marteau||this.jauge>=dn.rotation&&this.bac.some(e=>{let t=e;for(let i=0;t&&i<3;i++)if(t=Ap(t),Ir(this.b,t.f))return!0;return!1})}reagir(e){let t=new Map,i=e.map(h=>[h,0]),s=[],r=[],o=[];for(;i.length;){let[h,f]=i.shift();if(t.has(h)||!this.b[h])continue;if(this.gem[h]===4){this.gem[h]=0,s.push(h),t.set(h,-1);continue}t.set(h,f);let d=h%8,g=h>>3;if(this.gem[h]===2){r.push({q:h,e:f});for(let v=-1;v<2;v++)for(let m=-1;m<2;m++)d+v>=0&&d+v<8&&g+m>=0&&g+m<8&&i.push([(g+m)*8+d+v,f+1])}else if(this.gem[h]===3){let v=this.b.map((m,p)=>m===this.b[h]&&p!==h?p:-1).filter(m=>m>=0);o.push({q:h,e:f,l:v});for(let m of v)i.push([m,f+1])}}let a=[],c=[],l=[],u=0;for(let[h,f]of t)f>=0&&(a.push(h),c.push(this.b[h]),l.push(f),this.gem[h]===1&&u++);for(let h of a)this.b[h]=0,this.gem[h]=0;return this.gemmes+=u,this.speciaux+=r.length+o.length+s.length,{eff:a,cols:c,etages:l,fele:s,bombes:r,arcs:o,gm:u}}charger(e){this.jauge=Math.min(100,this.jauge+e)}marteau(e){if(this.jauge<dn.marteau||!this.b[e])return null;this.jauge-=dn.marteau,this.pouvoirs++,this.gem[e]===4&&(this.gem[e]=0);let t=this.reagir([e]);return this.score+=t.eff.length*2,t}rotation(e){let t=this.bac[e];if(this.jauge<dn.rotation||!t)return!1;let i=Ap(t);return i.f===t.f?!1:(this.jauge-=dn.rotation,this.pouvoirs++,this.bac[e]=i,!0)}echange(){return this.jauge<dn.echange?!1:(this.jauge-=dn.echange,this.pouvoirs++,this.distribuer(),!0)}poser(e,t,i){let s=this.bac[e];this.ote=null;if(!s||this.fini||!Io(this.b,s.f,t,i))return null;let r=dt[s.f],o=r.c.map(([p,E])=>(i+E)*8+t+p);o.forEach((p,E)=>{this.b[p]=s.k,E===s.g&&(this.gem[p]=s.t||1)}),this.bac[e]=null,this.posees++;let{L:a,C:c}=Ro(this.b),l=[...fc(a,c)],u=a.length+c.length,h=r.n,f=0,d=!1,g=!1,v={eff:[],cols:[],etages:[],fele:[],bombes:[],arcs:[],gm:0};u?(this.combo++,this.rates=0,this.coups++,this.lignes+=u,f=r1(u,this.combo),v=this.reagir(l),f+=2*v.etages.filter(p=>p>0).length*this.combo,this.fievre&&(f*=2),this.mode==="magie"&&this.charger(9*u+3*Math.min(8,this.combo-1)),this.comboMax=Math.max(this.comboMax,this.combo-1),this.serie>3&&!this.b.some(Boolean)&&(d=!0,this.vides++,this.offre&&(this.offresOk++,this.offre=0),this.blocs=(this.blocs+1+Math.floor(this.rnd()*8))%9+1)):this.combo&&++this.rates>=3&&(this.combo=0,this.rates=0,g=!0),h+=f+(d?Math.min(1500,250+250*this.vides):0),this.score+=h,this.courbe.push(this.score),this.meilleurCoup=Math.max(this.meilleurCoup,h),this.mode==="aventure"&&this.gemmes>=this.but?this.fini=this.gagne=!0:this.mode==="defi"&&this.posees>=Po&&(this.fini=this.gagne=!0);let m=!1;return!this.fini&&this.bac.every(p=>!p)&&(this.distribuer(),m=!0),{cases:o,...v,n:u,L:a,C:c,pts:h,pl:f,vide:d,perdu:g,neuf:m,ote:this.ote,offre:m&&this.offre,combo:this.combo,bloque:!this.fini&&this.bloque()&&!this.secours(),coince:!this.fini&&this.bloque()}}prix(){return this.suites+1}continuer(){if(this.fini||this.mode==="defi")return!1;this.suites++,this.aide=2;let e=this.b;return this.bac=[0,1,2].map(()=>{let t=null,i=Cp[0];for(let s of Cp){let r=uc(e,s);r&&(!t||r.v+r.n*20+dt[s].n*2>t.w)&&(t={...r,w:r.v+r.n*20+dt[s].n*2},i=s)}return t&&(e=t.b),{f:i,k:this.couleur(),g:-1}}),!0}etat(){let{rnd:e,...t}=this;return JSON.parse(JSON.stringify(t))}static depuis(e){let t=Object.create(n.prototype);Object.assign(t,{jauge:0,fievre:!1,courbe:[],pouvoirs:0,speciaux:0,suites:0,aide:0,offre:0,dern:e.serie||0,attente:4,offres:0,offresOk:0,blocs:0,ote:null},e,{fievre:!1});let i=hc(e.graine);for(let s=0;s<e.tirages;s++)i();return t.rnd=()=>(t.tirages++,i()),t}};function ph(n){let e=null;return n.bac.forEach((t,i)=>{if(!t)return;let s=uc(n.b,t.f);s&&(!e||s.v+s.n*8>e.w)&&(e={i,...s,w:s.v+s.n*8})}),e}var ot=Math.PI,Dn=Math.sin,Ri=Math.cos,l1=new Fe,te=(n,e,t=0,i=0,s=0,r=[0,0,0],o=1)=>{n=n.index?n.toNonIndexed():n.clone();for(let u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);let a=n.attributes.position,c=new Float32Array(a.count*3);for(let u=0;u<a.count;u++)l1.set(typeof e=="string"?e:e(a.getX(u),a.getY(u),a.getZ(u))).toArray(c,u*3);n.setAttribute("color",new Lt(c,3));let l=typeof o=="number"?[o,o,o]:o;return n.applyMatrix4(new mt().compose(new L(t,i,s),new oi().setFromEuler(new Rn(r[0],r[1],r[2])),new L(l[0],l[1],l[2])))},ut=(...n)=>Eo(n.flat(9)),Ke=(n=1,e=16,t=12)=>new Ln(n,e,t),Pt=(n,e,t,i=14)=>new Ps(n,e,t,i),tn=(n,e,t=14)=>new ja(n,e,t),Ci=(n,e,t=26)=>new So(n,e,10,t),Lp=(n,e,t)=>Math.floor(((Math.atan2(e,n)+ot)/(ot*2)+Math.hypot(n,e)*.35)*t)%2,mh=(n,e,t)=>te(Ke(.5,10,8),i=>Math.abs(i)<.06?"#ffffff":n,0,e/2,0,[0,0,0],[t,e,.12]),u1=(n,e=!0)=>[te(Pt(.07,.1,.4,7),"#6a4428",0,.15,0),Array.from({length:n},(t,i)=>te(tn(.46-i*.09,.5,9),(s,r)=>e&&r>.02?"#ffffff":i%2?"#2f8a64":"#26765a",0,.5+i*.27,0))],gh=(n="#ffffff")=>[[0,0,.42],[.42,-.06,.32],[-.42,-.08,.3],[.16,.2,.32],[-.2,.16,.28],[.7,-.14,.2],[-.68,-.15,.2]].map(([e,t,i])=>te(Ke(i,12,9),n,e,t,0,[0,0,0],[1,.85,.8])),h1=()=>[te(Pt(.2,.23,1.1),"#3f9a5f",0,.55,0),te(Ke(.2,12,8),"#3f9a5f",0,1.1,0),[1,-1].map(n=>[te(Pt(.1,.1,.34),"#3f9a5f",n*.3,.5+n*.1,0,[0,0,ot/2]),te(Pt(.1,.1,.4),"#48aa6a",n*.44,.68+n*.1,0),te(Ke(.1,10,7),"#48aa6a",n*.44,.88+n*.1,0)]),te(Ke(.1,8,6),"#ff6f9f",0,1.3,0)],Pp=(n,e,t,i)=>[te(Pt(t*.32,t*.42,e,9),"#fff2dc",n,e/2,0),te(new Ln(t,14,8,0,ot*2,0,ot*.5),i,n,e*.92,0,[0,0,0],[1,.85,1]),[0,1.3,2.6,3.9,5.1].map((s,r)=>te(Ke(t*.15,6,5),"#ffffff",n+Ri(s)*t*.62,e*.92+t*.6,Dn(s)*t*.62))],Dp=[[ut(mh("#e8892f",1,.55),te(Pt(.02,.02,.3,5),"#7a4a20",0,-.12,0)),ut(te(Ke(.1,8,6),"#3a2a20",0,0,0,[0,0,0],[.7,3,.7]),[1,-1].map(n=>[te(Ke(.4,12,8),(e,t)=>Math.hypot(e,t)>.31?"#3a2440":"#ffb52e",n*.36,.2,0,[0,n*.5,n*.5],[1,.8,.1]),te(Ke(.28,10,7),(e,t)=>Math.hypot(e,t)>.2?"#3a2440":"#ff7a3f",n*.28,-.24,0,[0,n*.5,-n*.5],[1,.8,.1])]))],[ut(te(Ke(),(n,e)=>n>.55?"#ffd23f":Math.floor(n*4+9)%2?"#ff7a4f":"#ffe9d0",0,0,0,[0,0,0],[.6,.42,.2]),te(tn(.36,.5,3),"#ff7a4f",-.72,0,0,[0,0,-ot/2],[1,1,.3]),te(tn(.22,.4,3),"#ffd23f",0,.44,0,[0,0,.4],[1,1,.3]),te(Ke(.09),"#ffffff",.36,.1,.16),te(Ke(.05),"#12304a",.4,.1,.22)),ut(te(new Ln(.5,18,10,0,ot*2,0,ot*.55),"#c9a8ff"),te(Ci(.47,.06),"#ff9fd6",0,-.05,0,[ot/2,0,0]),[-.3,-.1,.1,.3].map((n,e)=>te(Pt(.045,.02,.8,6),"#ffc3ea",n,-.5-.08*(e%2),0,[0,0,(e%2?1:-1)*.12])),te(Ke(.05),"#3a2468",.14,.12,.46),te(Ke(.05),"#3a2468",-.14,.12,.46))],[ut(Array.from({length:6},(n,e)=>[te(Pt(.05,.05,.75,6),"#ffffff",Ri(e*ot/3)*.37,Dn(e*ot/3)*.37,0,[0,0,e*ot/3-ot/2]),[-1,1].map(t=>te(Pt(.035,.035,.28,5),"#cfeeff",Ri(e*ot/3)*.5+Ri(e*ot/3+t*.9)*.12,Dn(e*ot/3)*.5+Dn(e*ot/3+t*.9)*.12,0,[0,0,e*ot/3+t*.9-ot/2]))]),te(Ke(.12),"#8fd8ff")),ut(te(Ke(.3,12,9),"#5a4030",0,0,0,[0,0,0],[.62,.62,1.5]),te(Ke(.17,10,8),"#ffffff",0,.08,.5),te(tn(.07,.18,6),"#ffb52e",0,.05,.7,[ot/2,0,0]),[1,-1].map(n=>te(Ke(.5,12,7),e=>Math.abs(e)>.3?"#2c1e18":"#6b4c38",n*.55,.14,0,[0,0,n*.28],[1.25,.09,.42])))],[ut(te(Ke(.3,14,10),"#ff3f4f",0,0,0,[0,0,0],[.8,1.25,.8]),te(Ke(.21,12,9),"#ff3f4f",0,.45,.06),te(tn(.1,.24,8),"#ffd12a",0,.42,.32,[1.9,0,0]),[1,-1].map(n=>[te(Ke(.4,12,8),(e,t)=>t<-.12?"#18b7e8":t<.06?"#ffd12a":"#ff3f4f",n*.42,.08,-.05,[0,0,n*.45],[1.15,.55,.12]),te(Ke(.035,6,5),"#101820",n*.13,.5,.21)]),te(Ke(.3,8,6),"#18b7e8",0,-.6,-.05,[0,0,0],[.32,1.3,.15])),ut([-.9,-.45,0,.45,.9].map((n,e)=>te(mh(e%2?"#1fae5f":"#17934f",1.05-Math.abs(n)*.25,.34),(t,i)=>Math.abs(t)<.03?"#8df0a0":e%2?"#1fae5f":"#17934f",0,-.4,0,[0,0,n])))],[ut(te(Ci(.17,.03,16),"#ffcf6a",0,.72,0),te(tn(.3,.26,6),"#c8622e",0,.48,0),te(Pt(.24,.3,.6,6),(n,e)=>Math.abs(e)<.2?"#ffdf80":"#c8622e",0,.05,0),te(tn(.3,.2,6),"#c8622e",0,-.34,0,[ot,0,0])),ut(te(Ke(.62),(n,e)=>["#e2412e","#ffc861","#0f8f8c","#ffc861"][Math.floor((Math.atan2(n,.001+Math.sqrt(Math.max(0,.385-n*n-e*e)))+ot)*3)%4],0,.25,0,[0,0,0],[1,1.12,1]),te(tn(.36,.4,16),"#b83a2a",0,-.5,0,[ot,0,0]),te(new fn(.3,.2,.3),"#8a5a30",0,-.95,0),[1,-1].map(n=>te(Pt(.012,.012,.36,4),"#5a3a20",n*.12,-.74,0)))],[ut(te(new Ei(.55,1),(n,e,t)=>Dn(n*9+e*7)*Dn(t*8-e*5)>.25?"#ff8a1f":"#4a1c22")),ut(te(new Ei(.4,0),"#3a141c"),te(new Ei(.32,1),"#ffb02f",.02,.05,.1),te(tn(.24,.8,8),"#ff6a1f",-.42,.42,0,[0,0,.8]),te(tn(.14,.6,8),"#ffd23f",-.36,.36,.08,[0,0,.8]))],[ut(te(new Ln(.62,14,8,0,ot*2,ot*.5,ot*.5),(n,e)=>e<-.25?"#8a6a58":"#a8806a",0,.02,0,[0,0,0],[1,1.15,1]),te(Pt(.64,.6,.14,16),"#7fd66a",0,.05,0),te(Pt(.05,.07,.4,7),"#8a5a34",.12,.3,0),te(Ke(.26,12,9),"#4fbf5f",.12,.62,0),te(Ke(.17,10,8),"#6fd676",-.08,.52,.08),te(new fn(.22,.18,.2),"#fff4e4",-.3,.2,.12),te(tn(.2,.16,4),"#ff6f7f",-.3,.37,.12,[0,ot/4,0])),ut(gh())],[ut(te(Ke(.5,22,16),(n,e)=>["#ffb06a","#ff8a66","#ffd0a0","#e06a78"][Math.floor((e+.5)*7+Dn(n*6)*.3)&3]),te(Ci(.8,.07,40),"#ffe3b8",0,0,0,[1.25,.35,0],[1,1,.35]),te(Ci(.95,.045,40),"#c89bff",0,0,0,[1.25,.35,0],[1,1,.35])),ut(te(Ke(.42,20,14),(n,e,t)=>Dn(n*11+t*6)*Ri(e*10)>.3?"#3f7bff":"#5cf0e0"),te(Ke(.1),"#ffffff",.7,.3,0))],[ut(te(new Ps(.62,.62,.2,32,1).rotateX(ot/2),(n,e)=>Lp(n,e,10)?"#ff4f8f":"#fff4ee"),te(Ci(.6,.1),"#ffd1e2"),te(Pt(.05,.05,1.5,8),"#ffffff",0,-1.3,0)),ut(te(Ci(.5,.24),"#f0b070"),te(Ci(.5,.235),"#ff6fb0",0,0,.06),Array.from({length:12},(n,e)=>te(Pt(.025,.025,.13,5),["#ffffff","#ffd23f","#5fd8ff"][e%3],Ri(e*2.4)*(.42+.13*(e%3)),Dn(e*2.4)*(.42+.13*(e%3)),.29,[0,0,e*1.7])))],[ut(te(Ke(.55),"#ff2e63",0,0,0,[0,0,0],[1,1.18,1]),te(tn(.1,.14,8),"#ff2e63",0,-.7,0),te(Ke(.13),"#ffb3c8",-.2,.3,.42,[0,0,.5],[.6,1,.3]),te(Pt(.012,.012,1.1,4),"#ffffff",0,-1.25,0)),ut(te(Ke(.5),"#00b8ff",0,0,0,[0,0,0],[1,1.18,1]),te(tn(.1,.14,8),"#00b8ff",0,-.64,0),te(Ke(.12),"#c8f1ff",-.18,.27,.38,[0,0,.5],[.6,1,.3]),te(Pt(.012,.012,1.1,4),"#ffffff",0,-1.18,0))]],Up=[ut(Pp(0,.55,.36,"#e8402f"),Pp(.5,.3,.22,"#ff8f3f"),[-.55,-.4,-.28,.3,.78].map((n,e)=>te(tn(.05,.6+.12*(e%3),4),e%2?"#7cc92f":"#4f9f2c",n,.3,.1,[0,0,(e-2)*-.14]))),ut([[0,1.05,0,.1],[-.3,.75,.5,.08],[.32,.82,-.45,.09],[-.12,.6,.9,.06],[.14,.6,-.9,.06]].map(([n,e,t,i],s)=>[te(Pt(i*.7,i,e,8),s%2?"#ff8f7a":"#ff5f7f",n*.6,e/2,0,[0,0,t]),te(Ke(i*1.25,8,6),"#ffd0c0",n*.6-Dn(t)*e*.5,e/2+Ri(t)*e*.5,0)]),[.62,.78,-.7].map((n,e)=>te(tn(.07,1.1-.2*e,5),"#2fd08a",n,.5,-.1,[0,0,(e-1)*.18]))),ut(u1(4),te(Ke(.5,12,7),"#ffffff",0,0,0,[0,0,0],[1.2,.26,.7])),ut([-1.15,-.7,-.25,.25,.7,1.15].map((n,e)=>te(mh(e%2?"#17a060":"#0f8450",1.35-Math.abs(n)*.25,.42),(t,i)=>Math.abs(t)<.035?"#9df5ac":e%2?"#17a060":"#0f8450",0,0,e%2?.08:0,[.25,0,n])),te(Ke(.14,8,6),"#ff4f8d",.1,.5,.25),te(Ke(.1,8,6),"#ffd12a",.1,.5,.36)),ut(h1(),te(Ke(.3,8,6),"#8a5a58",.5,.05,.1,[0,0,.3],[1.2,.7,1])),ut([[0,1,.24],[.38,.7,.2],[-.38,.62,.2],[.7,.36,.18],[-.68,.32,.18]].map(([n,e,t])=>[te(Pt(t,t,e,6),"#33161e",n,e/2,0),te(Pt(t*.72,t*.72,.05,6),"#ff8a1f",n,e+.01,0)])),ut(gh("#ffffff"),gh("#ffe2ec").map(n=>n.scale(.8,.8,.8).translate(.6,-.15,.2))),ut([[0,.95,.17,0],[.3,.65,.13,-.35],[-.3,.7,.14,.32],[.5,.4,.1,-.6]].map(([n,e,t,i],s)=>[te(Pt(t,t*1.1,e,6),["#a07bff","#5cd8f0","#ff7ab8","#8f7bff"][s],n*.8,e/2,0,[0,0,i]),te(tn(t,t*1.8,6),"#ffffff",n*.8-Dn(i)*(e/2+t*.9),e/2+Ri(i)*(e/2+t*.9),0,[0,0,i])]),te(Ke(.55,10,6),"#4a3a78",0,-.05,0,[0,0,0],[1.3,.4,.8])),ut([[0,1,"#ff4f8f"],[.5,.68,"#1fc8b0"]].map(([n,e,t])=>[te(Pt(.04,.04,e,6),"#ffffff",n,e/2,0),te(new Ps(.3,.3,.12,24,1).rotateX(ot/2),(i,s)=>Lp(i*1.8,s*1.8,8)?t:"#fff4ee",n,e+.18,0)])),ut([[0,0,.7,"#7a3cff","#ffd500"],[.12,.62,.48,"#ff2e63","#ffffff"]].map(([n,e,t,i,s])=>[te(new fn(t,t*.86,t),i,n,e+t*.43,0),te(new fn(t*.2,t*.88,t*1.02),s,n,e+t*.43,0),te(Ci(t*.16,t*.05,12),s,n+t*.14,e+t*.98,0),te(Ci(t*.16,t*.05,12),s,n-t*.14,e+t*.98,0)]))],Pr=[{nom:"Du monde",prix:0},{nom:"Gel\xE9e",prix:2},{nom:"Billes",prix:5},{nom:"Beignets",prix:9},{nom:"M\xE9tal",prix:14},{nom:"\xC9toiles",prix:20}],Lr=[{nom:"\xC9clats",prix:0},{nom:"Bulles",prix:1},{nom:"Confettis",prix:4},{nom:"\xC9toiles",prix:7},{nom:"C\u0153urs",prix:11},{nom:"Pixels",prix:17}],Np=(n,e=.18,t=.06)=>{let i=new ci;return n(i),new Tr(i,{depth:e,bevelEnabled:!0,bevelSize:t,bevelThickness:t,bevelSegments:2,curveSegments:8}).translate(0,0,-e/2)},dc=(n,e,t=.18,i=.06)=>Np(s=>{for(let r=0;r<10;r++){let o=r*ot/5+ot/2,a=r%2?e:n;s[r?"lineTo":"moveTo"](Ri(o)*a,Dn(o)*a)}},t,i),Fp=()=>[new Ln(.42,12,9),new fn(.85,.5,.05),dc(.55,.26),Np(n=>{n.moveTo(0,-.5),n.bezierCurveTo(-.75,0,-.5,.55,-.1,.45),n.bezierCurveTo(-.03,.42,0,.36,0,.3),n.bezierCurveTo(0,.36,.03,.42,.1,.45),n.bezierCurveTo(.5,.55,.75,0,0,-.5)}),new fn(.62,.62,.62)],Op=[{g:17,f:1,d:1,s:1},{g:-3.5,f:.55,d:1.7,s:1.15},{g:5,f:1.1,d:1.8,s:1},{g:11,f:1,d:1.3,s:1.2},{g:5,f:.7,d:1.5,s:1.25},{g:20,f:1.2,d:1.1,s:.85}],f1=new Ln(.47,22,16).translate(0,0,.47),Bp=(n,e)=>[n(),f1,new So(.3,.185,14,30).translate(0,0,.2),n(),d1(e(),dc(.3,.14,.08,.04).translate(0,0,.44))],d1=(...n)=>Eo(n.map(e=>{e=e.index?e.toNonIndexed():e;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e})),p1={S:["111","100","111","001","111"],I:["1","1","1","1","1"],L:["100","100","100","100","111"],M:["10001","11011","10101","10001","10001"],O:["111","101","101","101","111"],B:["110","101","110","101","110"],A:["111","101","111","101","101"],T:["111","010","010","010","010"]},pc=[];{let n=0;[..."SILMOBLAST"].forEach((e,t)=>{if(t===5)n=0;let i=p1[e];i.forEach((s,r)=>[...s].forEach((o,a)=>{o==="1"&&pc.push({x:n+a-9,y:(t<5?5.2:-1.2)-r,l:t})})),n+=i[0].length+1})}var Nn=Math.PI,$e=Math.sin,Ur=Math.cos,vc=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),mc=n=>(n=vc(n),n*n*(3-2*n)),_c=xt.length-1,Ht={reduits:!1,matiere:0,eclat:0},vt,Fs=new $i,Mn=new Jt(30,.5,1,200),Yp=new $i,$p=new $i,zp=new Mr(-1,1,1,-1,0,1),Os=new Si;Fs.add(Os);var Zn=new To("#fff",2.6),Mh=new wo("#fff","#888",.55),Oe=new Vt,Qi=new Fe,kp=new Fe,pn=new L,m1=new L,zs=new Fe(1,1,1),Bt=class{constructor(e,t,i,s=!0,r=Os){this.max=i;this.m=new Ya(e,t,i),this.m.instanceMatrix.setUsage(fp),this.m.setColorAt(0,zs),this.m.castShadow=s,this.m.receiveShadow=s,this.m.frustumCulled=!1,r.add(this.m)}max;m;n=0;add(e){this.n>=this.max||(Oe.updateMatrix(),this.m.setMatrixAt(this.n,Oe.matrix),this.m.setColorAt(this.n++,e))}fin(){this.m.count=this.n,this.m.visible=this.n>0,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0,this.n=0}},mn=(n,e)=>{let t=new ci,i=n/2;return t.moveTo(-i+e,-i),t.lineTo(i-e,-i),t.quadraticCurveTo(i,-i,i,-i+e),t.lineTo(i,i-e),t.quadraticCurveTo(i,i,i-e,i),t.lineTo(-i+e,i),t.quadraticCurveTo(-i,i,-i,i-e),t.lineTo(-i,-i+e),t.quadraticCurveTo(-i,-i,-i+e,-i),t},Ft=(n,e,t,i=3,s=0,r=6)=>{let o=new Tr(n,{depth:Math.max(.001,e-t*2),bevelEnabled:t>0,bevelSize:t,bevelThickness:t,bevelOffset:-t,bevelSegments:i,curveSegments:r});return o.translate(0,0,t+s),o},Un=(n,e)=>{let t=n.attributes.position,i=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let r=e(t.getX(s),t.getY(s),t.getZ(s));i[s*3]=i[s*3+1]=i[s*3+2]=r}return n.setAttribute("color",new Lt(i,3)),n.deleteAttribute("uv"),n},Ns=(...n)=>Eo(n),ns=(n,e,t)=>{let s=new fn(2,2,2,10,10,10),r=s.attributes.position;for(let l=0;l<r.count;l++){pn.set(r.getX(l),r.getY(l),r.getZ(l));let u=Math.pow(Math.pow(Math.abs(pn.x),t)+Math.pow(Math.abs(pn.y),t)+Math.pow(Math.abs(pn.z),t),1/t);pn.multiplyScalar(1/u),r.setXYZ(l,pn.x*n/2,pn.y*n/2,(pn.z+1)*e/2)}s.computeVertexNormals();let o=s.attributes.normal,a=new Map,c=l=>[r.getX(l),r.getY(l),r.getZ(l)].map(u=>Math.round(u*500)).join();for(let l=0;l<r.count;l++){let u=c(l),h=a.get(u)||new L;h.add(m1.set(o.getX(l),o.getY(l),o.getZ(l))),a.set(u,h)}for(let l=0;l<r.count;l++){let u=a.get(c(l)).clone().normalize();o.setXYZ(l,u.x,u.y,u.z)}return s.toNonIndexed()},Zp=(n,e,t,i)=>{let s=n/2,r=e/2,o=.16,a=(h,f,d)=>[[h-f,-h],[h,-h+f],[h,h-f],[h-f,h],[-h+f,h],[-h,h-f],[-h,-h+f],[-h+f,-h]].map(g=>[g[0],g[1],d]),c=[a(s,o,0),a(s,o,t),a(r,o*.7,i)],l=[];for(let h=0;h<2;h++)for(let f=0;f<8;f++){let d=(f+1)%8,g=c[h][f],v=c[h][d],m=c[h+1][f],p=c[h+1][d];l.push(...g,...v,...p,...g,...p,...m)}for(let h=1;h<7;h++)l.push(...c[2][0],...c[2][h],...c[2][h+1]);let u=new jt;return u.setAttribute("position",new gt(l,3)),u.setAttribute("uv",new gt(new Float32Array(l.length/3*2),2)),u.computeVertexNormals(),u},Vp=n=>{let e=new ci;return e.moveTo(0,-n),e.lineTo(n,0),e.lineTo(0,n),e.lineTo(-n,0),e.lineTo(0,-n),e},xh=n=>{let e=new ci;return e.absarc(0,0,n,0,Nn*2),e},g1=()=>[Un(Ns(Ft(mn(.95,.24),.44,.08,3),...[.36,.25,.13].map((n,e)=>Ft(xh(n),.07,.025,2,.4+e*.035,20))),(n,e,t)=>{let i=Math.hypot(n,e);return t<.42?.5+t*.45:i>.36?.8:i>.3?1.5:i>.25?.85:i>.18?1.6:i>.13?.9:1.75}),Un(Ns(ns(.96,.5,7),Ft(xh(.24),.12,.05,3,.44,14)),(n,e,t)=>t>.5?1.5:.75+t*.5),Un(Zp(.95,.5,.24,.56),(n,e,t)=>t>.5?2.1:.62+t*.7),Un(Ns(Ft(mn(.95,.2),.42,.1,3),...[0,1,2].map(n=>{let e=new ci;e.moveTo(0,-.02),e.quadraticCurveTo(.17,.14,0,.36),e.quadraticCurveTo(-.17,.14,0,-.02);let t=Ft(e,.12,.03,2,.38,6);return t.rotateZ(n*Nn*2/3),t})),(n,e,t)=>t>.44?1.8:.62+t*.6),Un(Ns(Ft(mn(.95,.12),.42,.06),Ft(Vp(.3),.1,.04,2,.38,2),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([n,e])=>{let t=Ft(xh(.065),.06,.02,2,.4,10);return t.translate(n*.32,e*.32,0),t})),(n,e,t)=>t>.43?Math.abs(n)+Math.abs(e)<.33?1.75:2.1:.85),Un(Ns(Ft(mn(.95,.2),.36,.09,3),Ft(Vp(.23),.2,.06,3,.28,2)),(n,e,t)=>t>.34&&Math.abs(n)+Math.abs(e)<.3?3:.5),Un(Ns(ns(.94,.5,4),...[[-.22,.2,.27],[.23,.17,.25],[-.2,-.22,.25],[.21,-.21,.28],[0,0,.3]].map(([n,e,t])=>{let i=new Ln(t,12,8).toNonIndexed();return i.deleteAttribute("uv"),i.translate(n,e,.42),i.setAttribute("uv",new Lt(new Float32Array(i.attributes.position.count*2),2)),i})),(n,e,t)=>.7+t*.65),Un(ns(.96,.7,3.2),()=>1),Un(ns(.965,.66,5),(n,e,t)=>.55+t*.8),Un(Ns(Ft(mn(.95,.06),.2,.03,1),Ft(mn(.7,.05),.2,.03,1,.17),Ft(mn(.42,.04),.2,.03,1,.34)),(n,e,t)=>t>.35?1.5:t>.19?1.05:.75)];function x1(){let n=new Sr(vt);return xt.map(e=>{let t=new $i,i=new Ln(20,24,16),s=i.attributes.position,r=new Float32Array(s.count*3),o=e.ciel.map(l=>new Fe(l));for(let l=0;l<s.count;l++){let u=s.getY(l)/20;(u>0?Qi.copy(o[1]).lerp(o[0],u):Qi.copy(o[1]).lerp(o[2],-u)).toArray(r,l*3)}i.setAttribute("color",new Lt(r,3)),t.add(new Rt(i,new In({vertexColors:!0,side:Kt})));let a=(l,u,h,f,d,g)=>{let v=new Rt(new ai(f,d),new In({color:new Fe(e.lampe).multiplyScalar(g),side:Cn}));v.position.set(l,u,h),v.lookAt(0,0,0),t.add(v)};return a(-7,9,8,7,3.5,9),a(8,6,9,2.2,6,5),a(0,-9,7,9,1.2,2.5),n.fromScene(t,.03).texture})}var Fn=new Qt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:0},a:{value:0},b:{value:0},m:{value:1},asp:{value:.5},en:{value:0},cx:{value:new ue(.5,.5)},teinte:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
precision highp float;varying vec2 u;uniform float t,m,asp,en,teinte;uniform int a,b;uniform vec2 cx;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*n2(p);p=p*2.03+vec2(7.1,3.7);k*=.5;}return v;}
vec3 pal(float x,vec3 c0,vec3 c1,vec3 c2,vec3 c3){x=fract(x)*4.;vec3 r=mix(c0,c1,smoothstep(.42,.58,x));r=mix(r,c2,smoothstep(1.42,1.58,x));r=mix(r,c3,smoothstep(2.42,2.58,x));return mix(r,c0,smoothstep(3.42,3.58,x));}
vec3 bonbon(vec2 p){vec2 q=p*1.1;float w=fb(q*1.3+vec2(t*.05,-t*.08));q+=vec2(w*1.1,sin(q.x*2.+t*.2)*.16);float s=q.y*.85+q.x*.35-t*.05;vec3 c=pal(s,vec3(1.,.36,.55),vec3(1.,.62,.52),vec3(1.,.85,.68),vec3(.99,.5,.74));float e=abs(fract(s*4.+.0)-.5);c+=.16*smoothstep(.42,.5,e);float d=length(fract(p*3.+vec2(t*.05,t*.12))-.5);float r=h1(floor(p*3.+vec2(t*.05,t*.12)));c=mix(c,vec3(1.,.97,.93),smoothstep(.05+.05*r,.04+.05*r,d)*step(.6,r)*.75);return c*.92;}
float tri(float x){return abs(fract(x)-.5)*2.;}
float crete(float x,float s,float k){return .5*sin(x*s)+.3*sin(x*s*2.3+k)+.2*sin(x*s*.6+k*2.);}
float grains(vec2 p,float z,vec2 v,float seuil,float r){vec2 q=p*z+v;float rr=h1(floor(q)+z);return step(seuil,rr)*smoothstep(r,r*.15,length(fract(q)-.5-vec2((rr-.5)*.4,0.)));}
float sapins(vec2 p,float n,float h,float k){float x=p.x*n+k,i=floor(x),r=h1(vec2(i,k)),y=p.y/(h*(.7+.6*r));float f=abs(fract(x)-.5+(r-.5)*.3);float w=(1.-y)*.42*(.62+.38*fract(1.-y*4.));return step(0.,1.-y)*smoothstep(w,w-.05,f);}
vec3 foret(vec2 p){float y=p.y;vec3 c=mix(vec3(.14,.4,.2),vec3(.8,.93,.5),smoothstep(.1,1.7,y));c+=vec3(.5,.4,.1)*exp(-length(p-vec2(asp*1.55,1.75))*2.2);
  for(int i=0;i<4;i++){float f=float(i),x=p.x*(6.2-f*1.25)+f*3.7+t*(.012+f*.012),id=floor(x),r=h1(vec2(id,f));float w=.09+.09*r+.05*smoothstep(.5,.0,y);float d=abs(fract(x)-.5+(r-.5)*.35+sin(y*3.+r*9.)*.03);float e=smoothstep(w,w-.025,d);vec3 k=mix(vec3(.52,.72,.36),vec3(.2,.13,.07),f/3.);k*=.82+.3*n2(vec2(x*16.,y*5.+r*9.));k+=vec3(.25,.24,.06)*smoothstep(w,.0,d)*(1.-f*.2)*.5;c=mix(c,k,e*step(.18,r));c=mix(c,vec3(.62,.82,.42),.13*(1.-f/4.));}
  float an=atan(p.x-asp*1.6,2.5-y);float ra=n2(vec2(an*13.+t*.06,t*.12))*n2(vec2(an*29.-t*.05,3.));c+=vec3(1.,.88,.42)*smoothstep(.2,.65,ra)*.5*smoothstep(.1,1.3,y);
  for(int i=0;i<2;i++){float f=float(i);float o=1.86-f*-.1+.16*fb(vec2(p.x*4.+t*.03,f*7.))*2.-.24-.28*pow(abs(p.x/asp-1.),2.);float ed=fb(p*9.+vec2(sin(t*.6+p.y*3.)*.12,f*5.))*.2;c=mix(c,mix(vec3(.2,.48,.14),vec3(.08,.28,.1),f)*(.7+.8*fb(p*16.)),smoothstep(o-.02,o+.02,y+ed));}
  for(int i=0;i<3;i++){float f=float(i),o=.5-f*.17+.05*crete(p.x+f,4.+f,f*2.)+.05*n2(vec2(p.x*34.,f));vec3 k=mix(vec3(.42,.68,.24),vec3(.09,.27,.1),f/2.)*(.75+.5*fb(p*12.+f));c=mix(c,k,smoothstep(o+.01,o-.01,y));}
  for(int n=0;n<3;n++){float f=float(n);c+=vec3(1.,.92,.5)*grains(p,5.+f*3.,vec2(sin(t*.3+y*3.+f)*.5,-t*.12*(f+1.)),.8,.09)*(.45+.4*sin(t*2.+f*2.));}return c;}
vec3 ocean(vec2 p){float y=p.y;vec3 c=mix(vec3(.01,.13,.36),vec3(.07,.72,.85),smoothstep(.1,2.05,y));vec2 q=vec2(p.x*3.2,(2.2-y)*5.);float k=0.;vec2 i=q;for(int n=0;n<3;n++){float tt=t*.6*(1.-(3.5/float(n+1)));i=q+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));k+=1./length(vec2(q.x/(sin(i.x+tt)/.035),q.y/(cos(i.y+tt)/.035)));}k=pow(abs(1.17-pow(k/3.,1.4)),7.);c+=vec3(.6,.95,.9)*min(k,1.)*.5*smoothstep(1.35,2.,y);k=0.;
  float an=atan(p.x-asp*.7,2.7-y),r=n2(vec2(an*11.+t*.1,t*.15));c+=vec3(.35,.8,.75)*smoothstep(.45,.95,r)*.5*smoothstep(.1,1.9,y);
  float wx=p.x+asp-mod(t*.05,asp*4.);vec2 w=vec2(wx-asp*.2,y-1.68-.04*sin(t*.4));float co=length(w*vec2(1.,2.7+w.x*1.6));float ba=smoothstep(.27,.262,co);vec2 e=w+vec2(.3,-.02-.03*sin(t*1.4));ba=max(ba,smoothstep(.012,.0,abs(abs(e.y)-.055+e.x*.2)-.03+abs(e.x)*.22)*step(abs(e.x),.1));c=mix(c,vec3(.04,.36,.58)+.1*smoothstep(-.1,.1,w.y),ba*.75);
  for(int n=0;n<3;n++){float f=float(n),o=.42-f*.14+.07*crete(p.x*1.4+f*2.,4.+f,f*3.);vec3 s=mix(vec3(.1,.42,.6),vec3(.9,.72,.46)*.62,f/2.);float x=p.x*(13.-f*2.)+f*5.,id=floor(x),rr=h1(vec2(id,f+3.)),h=o+(.2+.45*rr)*(.7+f*.15),sw=sin(t*1.1+y*6.+id)*.22*smoothstep(o,h,y);float al=smoothstep(.2,.1,abs(fract(x)-.5-sw)+.16*smoothstep(o,h,y))*step(y,h)*step(.35,rr);c=mix(c,mix(vec3(.06,.45,.5),rr>.75?vec3(.75,.2,.42):vec3(.08,.5,.32),f/2.),al);s*=.85+.25*sin((p.x*2.+y*9.)*14.+crete(p.x,9.,f)*3.)*.4;c=mix(c,s,smoothstep(o+.008,o-.008,y));}
  for(int n=0;n<3;n++){float z=3.+float(n)*2.2;vec2 g=p*z+vec2(sin(t*.7+float(n))*.2,-t*(.35+.15*float(n)));float rr=h1(floor(g)+float(n)*9.);vec2 f=fract(g)-.5-vec2((rr-.5)*.5,0.);float d=length(f),R=.06+.1*fract(rr*7.);c+=(smoothstep(R,R-.02,d)*(.12+smoothstep(R*.6,R,d)*.6)+smoothstep(.03,.0,length(f-vec2(-R,R)*.4)))*step(.74,rr)*.5;}return c;}
vec3 montagne(vec2 p){float y=p.y;vec3 c=mix(vec3(.72,.87,1.),vec3(.13,.4,.84),smoothstep(.9,2.05,y));float nu=fb(vec2(p.x*1.6+t*.035,y*3.4));c=mix(c,vec3(1.),smoothstep(.5,.78,nu)*.6*smoothstep(2.1,1.6,y));
  for(int i=0;i<3;i++){float f=float(i),x=p.x*(.82+f*.45)+.76+f*.31+t*.004*(f+1.);float a=tri(x),b=tri(x*2.7+.3+f),d=tri(x*7.1+f);float o=1.02-f*.3+a*(.74-f*.16)+b*.15+d*.035;float cote=step(fract(x),.5)*.6+step(fract(x*2.7+.3+f),.5)*.4;vec3 r=mix(vec3(.44,.54,.72),vec3(.2,.29,.45),f/2.)*(.78+.42*cote);float lim=o-.2-.13*tri(p.x*9.+f)-.16*n2(p*vec2(16.,7.));vec3 ng=mix(vec3(.66,.79,.97),vec3(1.),cote);r=mix(r,ng,smoothstep(lim-.012,lim+.012,y)*(1.-f*.14));r=mix(r,vec3(.78,.89,1.),smoothstep(.0,.75,o-y)*.45*(1.-f*.3));c=mix(c,r,smoothstep(o+.004,o-.004,y));}
  for(int i=0;i<3;i++){float f=float(i),b=.4-f*.17+.04*crete(p.x,3.+f,f);float s=sapins(vec2(p.x+f*.13,y-b),9.-f*2.,.26+f*.07,f*3.);vec3 k=mix(vec3(.36,.56,.68),vec3(.07,.24,.27),f/2.);c=mix(c,k,s*step(b,y));c=mix(c,mix(vec3(.86,.94,1.),vec3(.95,.98,1.),f/2.)-.09*n2(p*vec2(9.,30.)),smoothstep(b+.006,b-.006,y));}
  for(int n=0;n<3;n++){float z=5.+float(n)*4.;vec2 q=p*z+vec2(sin(t*.4+y*2.)*.5+t*.35,t*(.9-.15*float(n)));float rr=h1(floor(q)+float(n)*3.);c=mix(c,vec3(1.),step(.75,rr)*smoothstep(.13,.02,length(fract(q)-.5-vec2(rr-.85,0.)))*.85);}return c;}
vec3 cascade(vec2 p){float y=p.y,x=p.x-asp;vec3 c=mix(vec3(.04,.3,.24),vec3(.62,.93,.66),smoothstep(.5,2.1,y)*exp(-x*x*3.));float r=fb(vec2(p.x*7.,y*2.6));float w=.24+.05*sin(y*4.)+.05*n2(vec2(y*5.,1.))+.1*smoothstep(1.,.3,y);vec3 roc=mix(vec3(.05,.2,.18),vec3(.24,.42,.3),r)*(.7+.5*n2(vec2(p.x*14.,y*24.)));roc=mix(roc,vec3(.2,.55,.2),smoothstep(.5,.7,fb(p*5.+4.))*.7);c=mix(c,roc,smoothstep(w-.02,w+.03,abs(x))*smoothstep(2.05,1.9,y+.25*n2(vec2(p.x*6.,2.))-abs(x)*.5));
  float s=n2(vec2(p.x*24.+n2(vec2(p.x*9.,y*2.+t))*2.,y*2.4+t*2.8)),s2=n2(vec2(p.x*60.,y*4.+t*4.2));vec3 eau=mix(vec3(.16,.7,.78),vec3(.94,1.,1.),smoothstep(.3,.85,s*.65+s2*.45));c=mix(c,eau,smoothstep(w+.015,w-.02,abs(x))*smoothstep(2.02,1.94,y));
  float d=.5-y;if(d>0.){float o=sin(length(vec2(x*2.2,d*6.-.1))*26.-t*4.5)*exp(-d*2.4);vec3 b=mix(vec3(.12,.66,.68),vec3(.0,.24,.3),smoothstep(0.,.5,d));b+=.16*o+.18*smoothstep(.6,.9,n2(vec2(p.x*7.,d*42.+t*.7)));c=b;}
  float br=fb(vec2(p.x*3.+t*.1,y*3.-t*.25));c=mix(c,vec3(.93,1.,.99),smoothstep(.34,.0,abs(y-.52))*smoothstep(.25,.75,br)*exp(-x*x*4.)*.95);
  for(int i=0;i<2;i++){float f=float(i);float e=abs(x)/asp+.42*fb(vec2(p.x*5.+f*4.+sin(t*.5+y*2.)*.05,y*4.+f*9.))-.1*f+.22*smoothstep(1.6,2.,y);vec3 v=mix(vec3(.12,.5,.24),vec3(.02,.2,.13),f)*(.65+.85*tri(p.x*9.+y*(x>0.?13.:-13.)+f));c=mix(c,v,smoothstep(1.02,1.06,e));}
  float arc=length(p-vec2(asp*1.2,.35));float h=(arc-.98)/.1;if(h>0.&&h<1.)c+=.2*(.5+.5*cos(6.283*(h*.8+vec3(0.,.33,.67))))*sin(h*3.14)*smoothstep(1.,1.3,y);
  for(int n=0;n<3;n++){float f=float(n);c+=vec3(.9,1.,.6)*grains(p,6.+f*3.,vec2(sin(t*.4+y*3.+f),-t*.15*(f+1.)),.86,.09)*(.5+.5*sin(t*3.+f*2.));}return c;}
vec3 desert(vec2 p){float y=p.y;vec3 c=mix(vec3(.62,.24,.46),vec3(.04,.05,.22),smoothstep(.75,1.75,y));float vl=fb(vec2(p.x*2.2+y*1.3,y*2.6-p.x)*1.2);c+=vec3(.3,.22,.5)*smoothstep(.42,.85,vl)*exp(-pow((y-1.35-p.x*.55)*3.,2.))*1.3;for(int n=0;n<2;n++){float z=22.+float(n)*16.;vec2 g=p*z;float r=h1(floor(g));c+=step(.94,r)*smoothstep(.36,.0,length(fract(g)-.5))*(.45+.55*sin(t*1.6+r*90.))*smoothstep(.9,1.3,y);}
  vec2 l=p-vec2(asp*1.62,1.44);float d=length(l);c+=vec3(1.,.8,.55)*.35*exp(-d*3.6);vec3 lu=vec3(1.,.94,.8)-.13*smoothstep(.45,.65,fb(l*15.+5.));c=mix(c,lu,smoothstep(.172,.166,d));
  for(int n=0;n<2;n++){float f=float(n),T=t*.24+f*.5,s=floor(T),u_=fract(T);vec2 a=vec2(h1(vec2(s,f))*asp*2.,1.75+.25*h1(vec2(s,f+2.))),dir=normalize(vec2(h1(vec2(s,9.))>.5?-1.:1.,-.42));vec2 q=p-a-dir*u_*2.2;float al=dot(q,-dir);float pe=abs(dot(q,vec2(-dir.y,dir.x)));c+=vec3(1.,.95,.85)*smoothstep(.007,.0,pe)*smoothstep(.36,.0,al)*step(0.,al)*step(u_,.5);}
  for(int i=0;i<5;i++){float f=float(i),o=1.02-f*.21+crete(p.x+t*(.008+f*.01),2.2+f*.35,f*3.)*(.06+f*.014);vec3 k=mix(vec3(.6,.27,.44),vec3(.16,.09,.3),f/4.);float br=smoothstep(.0,.2,o-y);k+=vec3(.5,.3,.2)*(1.-br)*(.8-f*.1);k*=.94+.07*sin((y-o)*95.+crete(p.x,9.,f)*4.);c=mix(c,k,smoothstep(o+.004,o-.004,y));}
  return c;}
vec3 volcan(vec2 p){vec2 q=p*2.1+vec2(sin(t*.1)*.2,t*.13);q+=.22*vec2(fb(q*2.),fb(q*2.+9.));vec2 i=floor(q),f=fract(q);float d1=9.,d2=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float r=h1(i+g);vec2 o=g+.5+.38*vec2(sin(t*.3+r*40.),cos(t*.25+r*70.))-f;float d=dot(o,o);if(d<d1){d2=d1;d1=d;id=r;}else if(d<d2)d2=d;}float e=sqrt(d2)-sqrt(d1);float ch=exp(-e*9.);vec3 c=mix(vec3(.13,.035,.07),vec3(.27,.07,.09),id)*(.65+.7*fb(q*6.));c+=vec3(1.,.27,.03)*ch*.72+vec3(1.,.75,.2)*pow(ch,6.)*.7;c+=vec3(.9,.18,.05)*.24*(1.-p.y*.5)*(1.+.3*sin(t*.8));
  for(int n=0;n<3;n++){float z=6.+float(n)*4.;vec2 g=p*z+vec2(sin(t+p.y*3.+float(n))*.4,-t*(1.+.3*float(n)));float rr=h1(floor(g));c+=vec3(1.,.55,.12)*step(.86,rr)*smoothstep(.1,.0,length(fract(g)-.5))*(.6+.4*sin(t*7.+rr*50.));}return c;}
vec3 eruption(vec2 p){float y=p.y,x=p.x-asp;vec3 c=mix(vec3(.72,.2,.09),vec3(.1,.03,.09),smoothstep(.9,2.05,y));float fu=fb(vec2(p.x*2.6-t*.04,y*2.4-t*.16));c=mix(c,vec3(.17,.08,.12),smoothstep(.42,.7,fu)*.85);c+=vec3(1.,.36,.06)*exp(-length(vec2(x*1.6,y-1.9))*3.4)*(1.+.2*sin(t*5.));
  float ga=fract(t*.5);for(int n=0;n<16;n++){float f=float(n),r=h1(vec2(f,3.)),u_=fract(t*(.35+.2*r)+r*7.);vec2 a=vec2((r-.5)*.95*u_,1.82+u_*(.95+.4*fract(r*9.))-u_*u_*1.25);c+=vec3(1.,.5,.1)*smoothstep(.03,.0,length(vec2(x,y)-a))*1.5*(1.-u_*.6);}
  float o=1.84+.02*sin(x*60.);float w=.085+(o-y)*(.6+.5*(o-y));float m=smoothstep(w+.008,w-.008,abs(x))*step(y,o);float ro=fb(p*7.);vec3 k=mix(vec3(.12,.04,.07),vec3(.32,.12,.13),ro)*(x>0.?.72:1.15);for(int n=0;n<3;n++){float f=float(n)-1.;float l=abs(x-f*(o-y)*.6-.03*sin(y*13.+f*2.));k+=vec3(1.,.34,.04)*smoothstep(.034,.004,l)*(.75+.45*n2(vec2(f*4.,y*9.+t*1.6)))*1.2;}k+=vec3(1.,.4,.08)*smoothstep(.09,.0,o-y)*.8;c=mix(c,k,m);
  float h=.72+.05*crete(p.x,5.,1.);float s=smoothstep(h+.03,h-.03,y);if(s>0.)c=mix(c,volcan(p),s);for(int n=0;n<3;n++){float f=float(n);c+=vec3(1.,.55,.14)*grains(p,6.+f*4.,vec2(sin(t+y*3.+f)*.4,-t*(1.+.3*f)),.88,.1);}return c;}
vec3 cieux(vec2 p){float y=p.y;vec3 c=mix(vec3(.98,.6,.62),vec3(.26,.58,.98),smoothstep(.2,1.75,y));vec2 s=p-vec2(asp*.35,1.93);c+=vec3(1.,.85,.5)*.5*exp(-length(s)*3.);float an=atan(s.y,s.x);c+=vec3(1.,.95,.75)*.12*smoothstep(.45,.55,fract(an*2.5+t*.02))*exp(-length(s)*1.1);
  float h=(length(p-vec2(asp*1.25,.75))-.9)/.16;if(h>0.&&h<1.)c=mix(c,.62+.4*cos(6.283*(h*.82+vec3(.02,.35,.68))),.62*sin(h*3.14));
  for(int i=0;i<5;i++){float f=float(i);vec2 q=vec2(p.x*(2.2-f*.22)+t*(.018+f*.014)+f*5.,(y-1.62+f*.4)*(3.2-f*.25));float b=fb(q*1.25+f*3.),m=b+.42-abs(q.y)*(q.y>0.?.62:.5);m+=.12*step(3.,f);float e=smoothstep(.6,.7,m);float lu=smoothstep(-.12,.16,b-fb(q*1.25+f*3.+vec2(-.16,.24))+q.y*.12);c=mix(c,mix(mix(vec3(.62,.62,.9),vec3(.95,.62,.74),smoothstep(1.2,.2,y)),vec3(1.,.98,.96),lu),e*.94);}return c;}
vec3 fanfare(vec2 p){vec2 q=p-vec2(asp,1.12);float an=atan(q.y,q.x)/6.28318,d=length(q);float r=fract(an*14.+t*.045);vec3 c=mix(vec3(1.,.74,.06),vec3(1.,.42,.16),smoothstep(.485,.515,r)-smoothstep(.985,1.,r));c=mix(c,vec3(1.,.24,.45),smoothstep(.9,1.9,d)*.85);float w=fract(d*1.15-t*.13);vec2 g=mat2(.866,-.5,.5,.866)*p*13.+vec2(t*.3,0.);float s=length(fract(g)-.5);c=mix(c,vec3(.98,.16,.52),smoothstep(.02,-.02,s-.42*smoothstep(.5,1.5,d+.12*sin(t*.7)))*.6);c+=.1*smoothstep(.06,0.,abs(w-.5));
  for(int n=0;n<2;n++){float z=4.+float(n)*3.;vec2 k=p*z+vec2(sin(t*.5+p.y*2.)*.4,t*(.8+.3*float(n)));vec2 id=floor(k);float rr=h1(id+float(n)*5.);float ro=t*(1.+rr*2.)+rr*9.;vec2 f=fract(k)-.5;f=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*f;f.y/=max(.15,abs(sin(ro*1.7)));float co=step(max(abs(f.x)-.03,abs(f.y)-.0),.09);vec3 cc=rr<.8?vec3(0.,.72,1.):rr<.9?vec3(.48,.24,1.):vec3(1.);c=mix(c,cc,co*step(.72,rr));}return c*.94;}
vec3 galaxie(vec2 p){vec2 q=p-vec2(asp,1.1);float d=length(q),an=atan(q.y,q.x);float sp=an+2.6/(d+.35)-t*.06;vec2 w=vec2(cos(sp),sin(sp))*d*1.6;float f=fb(w*1.6+3.),g=fb(w*2.6-t*.04+f*2.);vec3 c=vec3(.05,.02,.16);c+=vec3(.62,.12,.75)*smoothstep(.3,.9,g)*1.1;c+=vec3(.1,.4,.95)*smoothstep(.42,.9,f)*.95;c+=vec3(1.,.45,.5)*pow(g*f,2.)*3.4;c+=vec3(1.,.75,.9)*exp(-d*3.4)*.55;
  for(int n=0;n<4;n++){float z=fract(t*(.035+en*.05)+float(n)*.25);vec2 k=q*(9.*(1.-z)+1.)+float(n)*17.;float rr=h1(floor(k));c+=step(.93,rr)*smoothstep(.11,0.,length(fract(k)-.5))*z*1.3*mix(vec3(1.),vec3(.7,.85,1.),rr*3.-2.);}return c;}
vec3 espace(vec2 p){vec3 c=galaxie(p);vec2 q=p-vec2(asp*.55,-.62);float d=length(q);float R=1.08;c+=vec3(.25,.6,1.)*exp(-max(d-R,0.)*11.)*.75;if(d<R){float z=sqrt(R*R-d*d);vec3 n=vec3(q,z)/R;vec2 s=vec2(atan(n.x,n.z)+t*.03,n.y*2.4);float f=fb(s*2.6),g=fb(s*5.+f*2.+t*.02);vec3 k=mix(vec3(.06,.26,.62),vec3(.15,.62,.55),smoothstep(.45,.52,f));k=mix(k,vec3(.75,.62,.4),smoothstep(.58,.66,f));k=mix(k,vec3(1.),smoothstep(.5,.75,g)*.75);k*=.1+1.15*max(0.,dot(n,normalize(vec3(.65,.7,.45))));k+=vec3(.3,.65,1.)*pow(1.-n.z,3.)*.75;c=k;}
  vec2 r=p-vec2(asp*1.6,1.42);float a=length(r);if(a<.13){float z=sqrt(.0169-a*a);c=mix(vec3(.95,.55,.4),vec3(.7,.3,.42),smoothstep(-.3,.3,sin(r.y*60.+sin(r.x*30.))))*(.2+max(0.,dot(vec3(r,z)/.13,normalize(vec3(.65,.7,.45)))));}return c;}
vec3 lieu(int i,vec2 p){if(i==0)return foret(p);if(i==1)return ocean(p);if(i==2)return montagne(p);if(i==3)return cascade(p);if(i==4)return desert(p);if(i==5)return eruption(p);if(i==6)return cieux(p);if(i==7)return espace(p);if(i==8)return bonbon(p);return fanfare(p);}
vec3 tourne(vec3 c,float a){vec3 k=vec3(.57735);return c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));}
void main(){vec2 p=vec2(u.x*asp*2.,u.y*2.);vec3 c;if(m>=1.)c=lieu(b,p);else{float d=length((u-cx)*vec2(asp,1.))*1.05+.05*sin(atan(u.y-cx.y,(u.x-cx.x)*asp)*7.+t*3.);float k=m*1.25;c=d<k?lieu(b,p):lieu(a,p);c+=vec3(1.)*exp(-abs(d-k)*26.)*1.4;}c=pow(max(c,0.),vec3(2.2));if(teinte!=0.)c=max(tourne(c,teinte),0.);c*=1.+en*.18;gl_FragColor=vec4(c,1.);}`}),Lh="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Jp=new Qt({depthTest:!1,uniforms:{s:{value:null},px:{value:new ue}},vertexShader:Lh,fragmentShader:"varying vec2 u;uniform sampler2D s;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)*px;c+=min(texture2D(s,u+o).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.35,2.8,l),1.);}"}),gc=new Qt({depthTest:!1,uniforms:{s:{value:null},d:{value:new ue}},vertexShader:Lh,fragmentShader:"varying vec2 u;uniform sampler2D s;uniform vec2 d;void main(){vec3 c=texture2D(s,u).rgb*.2;c+=(texture2D(s,u+d*1.4).rgb+texture2D(s,u-d*1.4).rgb)*.22;c+=(texture2D(s,u+d*3.3).rgb+texture2D(s,u-d*3.3).rgb)*.13;c+=(texture2D(s,u+d*5.2).rgb+texture2D(s,u-d*5.2).rgb)*.05;gl_FragColor=vec4(c,1.);}"}),Jn=new Qt({depthTest:!1,uniforms:{s:{value:null},g:{value:null},asp:{value:.5},o:{value:[0,1,2,3].map(()=>new At(0,0,9,0))},ab:{value:0},gris:{value:0},flash:{value:new Fe(0,0,0)}},vertexShader:Lh,fragmentShader:`varying vec2 u;uniform sampler2D s,g;uniform float asp,ab,gris;uniform vec4 o[4];uniform vec3 flash;
vec3 neutre(vec3 c){float x=min(c.r,min(c.g,c.b));float f=x<.08?x-6.25*x*x:.04;c-=f;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}
void main(){vec2 v=u;for(int i=0;i<4;i++){vec2 d=(u-o[i].xy)*vec2(asp,1.);float l=length(d),k=(l-o[i].z)*16.;v-=normalize(d+1e-5)*vec2(1./asp,1.)*k*exp(-k*k)*o[i].w*1.5;}
vec2 e=(v-.5)*ab;vec3 c=ab>.0005?vec3(texture2D(s,v+e).r,texture2D(s,v).g,texture2D(s,v-e).b):texture2D(s,v).rgb;c+=texture2D(g,v).rgb*.6+flash;c=neutre(c);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,mix(1.1,.12,gris))*(1.-gris*.25);vec2 q=u-.5;c*=1.-dot(q,q)*.32;gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)),1.);}`}),Mc,Uo,Ki,Sc,Kp=new Rt(new ai(2,2),Jn);$p.add(Kp);var is=[],Sh,wc,No=[],Fo,Dh,Oo,Bo,wh,Th=[],Eh=[],Ah,Ch,zo,Do,zr,Rh,Bs=[],vh=[],ko=[],xc,gn=Array.from({length:64},()=>({k:0,w:0,g:0,ne:-9,z0:0,vire:9,vw:0})),Gt=[0,1,2].map(n=>({p:null,x:0,y:0,z:0,s:.55,ne:0,r:0,a:0})),tt={i:-1,x:0,y:0,ok:!1,cx:0,cy:0,aura:new Set},_h=20,Uh=0,Tt=0,jp=0,ji=1,v1=0,es=0,Nh=0,Dr=0,ks=0,Vr=0,Ih=0,Ph=0,Pi=[],Li=[],yc=[],kr=[],Kn=[],Or=[],Wt=n=>n%8-3.5,Xt=n=>3.5-Math.floor(n/8);function Fh(n){vt=new qa({canvas:n,antialias:!1,powerPreference:"high-performance"}),vt.outputColorSpace=Ji,vt.setPixelRatio(1),vt.autoClear=!1,vt.shadowMap.enabled=!0,vt.shadowMap.type=eh,Zn.position.set(-6,9,14),Zn.castShadow=!0,Zn.shadow.mapSize.set(1024,1024),Object.assign(Zn.shadow.camera,{left:-7,right:7,top:8,bottom:-10,near:1,far:40}),Zn.shadow.bias=-.001,Zn.shadow.normalBias=.03,Zn.shadow.radius=4,Fs.add(Zn,Zn.target,Mh),Bs=x1(),ko=xt.map(c=>c.pal.map(l=>new Fe(l)));let e=g1();vh=xt.map((c,l)=>new Ai({vertexColors:!0,envMap:Bs[l],envMapIntensity:l===7?1.1:.5,...c.mat})),vh.forEach(qp),is=e.map((c,l)=>new Bt(c,vh[l],190));let t=c=>{let l=new Ai({vertexColors:!0,envMap:Bs[0],envMapIntensity:.55,...c});return qp(l),Qp.push(l),l},i=Bp(()=>ns(.965,.66,4.2),()=>Ft(mn(.95,.2),.42,.09,3)).map(c=>{let l=c.index?c.toNonIndexed():c;return Un(l,(u,h,f)=>.6+f*.75)});[t({roughness:.05,clearcoat:1,transparent:!0,opacity:.74,emissive:"#ffffff",emissiveIntensity:.03}),t({roughness:.08,clearcoat:1}),t({roughness:.3,clearcoat:1}),t({roughness:.16,metalness:1,envMapIntensity:1.7}),t({roughness:.25,clearcoat:1})].forEach((c,l)=>is.push(new Bt(i[l],c,190)));let s=c=>new Ai({envMap:Bs[0],...c});Fo=new Bt(ns(.62,.6,2.2),s({color:"#2a2440",roughness:.12,clearcoat:1}),70),Dh=new Bt(new Ei(.1,1),new In,70,!1),Bo=new Bt(dc(.36,.17,.1,.06),s({roughness:.12,clearcoat:1}),70),Oo=new Bt(ns(1.02,.84,6),s({color:"#bfeeff",roughness:.02,clearcoat:1,transparent:!0,opacity:.5,envMapIntensity:1.5}),70,!1),wh=new Bt(Un(ns(.97,.9,5),(c,l,u)=>.55+u*.55),t({roughness:.14,clearcoat:1}),130,!0,Fs),Th=Dp.map((c,l)=>c.map(u=>new Bt(u,t({roughness:.22,clearcoat:.8,flatShading:l===5}),9,!1,Fs))),Eh=Up.map((c,l)=>new Bt(c,t({roughness:.4,clearcoat:.5,flatShading:l===5||l===7}),9,!1,Fs)),Ah=new Bt(Ft(mn(2.75,.5),.1,.04,2),new In({color:"#000",transparent:!0,opacity:.36,depthWrite:!1}),4,!1),wc=new Bt(Ft(mn(.94,.16),.12,.05,2),new Er({roughness:.7}),64),wc.m.castShadow=!1,Sh=new Bt(Ft(mn(.9,.18),.3,.07,2),new In({transparent:!0,opacity:.42,depthWrite:!1}),12,!1),No=[Zp(1,.45,.4,.9),...Fp()].map((c,l)=>new Bt(c,new Ai({roughness:.2,clearcoat:1,flatShading:l===0||l===5,transparent:l===1,opacity:l===1?.8:1,side:l===2?Cn:ri}),900)),Ch=new Bt(new Ei(1,1),new In,400,!1),zo=new Bt(new ec(.25,0),new Ai({roughness:.05,flatShading:!0,clearcoat:1,emissive:"#ffffff",emissiveIntensity:.25}),90),Do=new Bt(new ai(1,1),new In({transparent:!0,opacity:.8,blending:Ua,depthWrite:!1}),20,!1);let r=mn(8.75,.55);r.holes.push(new wr(mn(8.16,.32).getPoints(6))),zr=new Rt(Ft(r,.62,.1,4,-.12),new Ai({roughness:.25,clearcoat:1})),Rh=new Rt(Ft(mn(8.4,.4),.2,0,1,-.24),new Er({roughness:.85}));for(let c of[zr,Rh])c.receiveShadow=!0,Os.add(c);zr.castShadow=!0;let o={type:Zi,depthBuffer:!1};Mc=new on(4,4,o),Ki=new on(4,4,o),Sc=new on(4,4,o),Uo=new on(4,4,{type:Zi,samples:4}),Yp.add(new Rt(new ai(2,2),Fn));let a=new Qt({depthTest:!1,depthWrite:!1,uniforms:{s:{value:Mc.texture}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D s;void main(){gl_FragColor=vec4(texture2D(s,u).rgb,1.);}"});xc=new Rt(new ai(2,2),a),xc.frustumCulled=!1,xc.renderOrder=-10,Fs.add(xc),Tc(0)}var Gr=1,Vo=1,Ii=40,bc=50;var Ge={accueil:1,cible:1,by:0,ty:-7,hy:0,hs:.7,ly:5,ls:.4,lp:-9,vise:!1,fievre:0,fc:0,ne:void 0},Qp=[],Nr=0,em=0,tm=0,Fr=0,Gp=.15,Lo=0;function Oh(n,e,t,i=0){Lo=i,Gr=n,Vo=e,vt.setSize(n*t,e*t,!1);let s=Math.round(n*t),r=Math.round(e*t);Uo.setSize(s,r),Mc.setSize(s>>1,r>>1),Ki.setSize(s>>2,r>>2),Sc.setSize(s>>2,r>>2);let o=n/e;Mn.aspect=o,Mn.updateProjectionMatrix(),Fn.uniforms.asp.value=o,Jn.uniforms.asp.value=o,Jp.uniforms.px.value.set(1.5/s,1.5/r),Ii=Math.min(n/9.15,e/(16.4+Lo));let a=e/Ii-16.4-Lo,c=3.95+a*.36;return bc=e/Ii/2/Math.tan(Mn.fov*Nn/360),Ge.by=e/Ii/2-c-4.35,Ge.ty=Ge.by-4.4-Lo-(e/Ii-c-8.75-Lo)*.46,Gt.forEach((l,u)=>{l.x=(u-1)*2.95,l.y=Ge.ty-Ge.by}),{U:Ii,haut:c*Ii,bacY:e/2-Ge.ty*Ii}}var Hp=new ic,Wp=new Xn(new L(0,0,1),0),Xp=new ue;function Hr(n,e,t=0){return Xp.set(n/Gr*2-1,1-e/Vo*2),Hp.setFromCamera(Xp,Mn),Wp.constant=-t,Hp.ray.intersectPlane(Wp,pn),[pn.x,pn.y-Ge.by]}function qt(n,e,t=.5){return pn.set(n,e+Ge.by,t).project(Mn),[(pn.x+1)/2*Gr,(1-pn.y)/2*Vo]}function qp(n){n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.4)*1.15;
#include <opaque_fragment>`)}}var Bh=(n,e,t)=>{Nr=n,em=e,tm=t},zh=(n,e,t,i)=>kr.push({v:[Wt(n),Xt(n),Wt(e),Xt(e)],k:t,t:-i}),ts=n=>ko[sb_bl(Tt)][(n-1)%7];function Tc(n){Uh=0,Tt=jp=n,ji=1,Fn.uniforms.a.value=Fn.uniforms.b.value=n;for(let e of gn)e.w=e.vw=n;nm(1)}function kh(n,e=0){Fn.uniforms.a.value=Tt,Fn.uniforms.b.value=n,Uh=e,jp=n,Tt=n,ji=0;let[t,i]=qt(0,0);Fn.uniforms.cx.value.set(t/Gr,1-i/Vo),gn.forEach((s,r)=>{s.vw=n,s.vire=-(Math.hypot(Wt(r),Xt(r))*.09+.12)}),ui(0,0,1.4),ks=.5,Vr=.09;for(let s=0;s<70;s++)hi(0,0,.4,1+s%7,{f:9,s:.16,d:1.5})}function nm(n){let e=xt[Tt];zr.material.color.lerp(Qi.set(e.cadre),n),Rh.material.color.lerp(Qi.set(e.plateau),n),zr.material.envMap=(No.forEach(t=>t.m.material.envMap=Bs[Tt]),Qp.forEach(t=>t.envMap=Bs[Tt]),Fo.m.material).envMap=Bo.m.material.envMap=Oo.m.material.envMap=zo.m.material.envMap=Bs[Tt],Zn.color.lerp(Qi.set(e.lampe),n),Zn.intensity=e.force*.8,Mh.color.lerp(Qi.set(e.ciel[0]),n),Mh.groundColor.lerp(Qi.set(e.ciel[1]),n)}var Go=n=>{Nh=n},Di=(n,e,t)=>{Pi.push({x:n,y:e,a:t,t:0}),Pi.length>8&&Pi.shift()};function ui(n,e,t){let[i,s]=qt(n,e,.3);Li.push({x:i/Gr,y:1-s/Vo,t:0,f:t}),Li.length>4&&Li.shift()}var Vs=n=>{ks=Math.max(ks,n)},Vh=n=>{Vr=Math.max(Vr,n)},Gh=n=>{Ph=n},Hh=n=>{Ih=n},Gs=(n,e)=>Jn.uniforms.flash.value.copy(n?ts(n):zs).multiplyScalar(e);function hi(n,e,t,i,s={}){if(Ht.reduits&&Math.random()<.6)return;Kn.length>880&&Kn.shift();let r=Op[Ht.eclat],o=Math.random()*Nn*2,a=(s.f??4)*(.35+Math.random()*.8)*r.f;Kn.push({p:new L(n+(Math.random()-.5)*.5,e+(Math.random()-.5)*.5,t),v:new L(Ur(o)*a+(s.vx||0),$e(o)*a*.9+2.4+(s.vy||0),2+Math.random()*(s.h??7)),r:new L(Math.random()*12-6,Math.random()*12-6,Math.random()*12-6),t:0,d:(s.d??.95)*(.7+Math.random()*.6)*r.d,s:(s.s??.3)*(.55+Math.random()*.8)*r.s,c:ts(i).clone().multiplyScalar(s.l??1.15),g:Ht.eclat?r.g:s.g??17})}function Wh(n,e,t,i,s,r,o){let[a,c]=Hr(i,s,2),l=new L(n,e,.6),u=new L(a,c,2),h=l.clone().lerp(u,.35);h.x+=(Math.random()-.5)*6,h.y+=(Math.random()-.7)*3,h.z=3+Math.random()*2,Or.push({a:l,b:u,m:h,t:-r,d:.48+Math.random()*.16,s:.13,c:ts(t).clone().multiplyScalar(3),f:o})}function Ec(n,e,t,i=1.1,s=1){n.forEach((r,o)=>{let a=gn[r];a.k=e,a.g=o===t?s:0,a.w=a.vw=Tt,a.vire=9,a.ne=es+o*.022,a.z0=i})}function Ho(n,e,t,i=0){let s=gn[n];yc.push({q:n,k:e,t:-t,w:s.w,g:i}),s.k=0,s.g=0}var Wr=(n,e,t,i)=>kr.push({l:n,i:e,k:t,t:-i});function ss(n,e=!0){n.forEach((t,i)=>{Gt[i].p=t,e&&t&&(Gt[i].ne=es+i*.09,Gt[i].s=0)})}var Br=-1,Ac=()=>{Br=es;for(let n of gn)n.z0=Math.random()},Xh=()=>{Br=-1,Jn.uniforms.gris.value=0},nn=new Fe,_1=new Fe(7,7,7),y1=n=>Ht.matiere?is[_c+Ht.matiere]:is[sb_bl(n)],sb_bl=n=>Ge.blocs?(n+Ge.blocs)%xt.length:n;function yh(n,e,t,i,s,r,o){if(Oe.rotation.set(0,0,0),Oe.scale.setScalar(s),n===1)Oe.position.set(e,t,i+(.95+.06*$e(r*3+o))*s),Oe.rotation.set(.3,r*2+o,0),zo.add(nn.setRGB(1,.86,.25).multiplyScalar(1.3+.4*$e(r*4+o)));else if(n===2){let a=1+.06*$e(r*7+o);Oe.position.set(e,t,i+.42*s),Oe.scale.setScalar(s*a),Fo.add(zs),Oe.position.set(e+.2*s,t+.26*s,i+1.02*s),Oe.scale.setScalar(s*(1+.5*Math.random())),Dh.add(nn.setRGB(6,2.6+2*Math.random(),.6))}else n===3?(Oe.position.set(e,t,i+(.8+.05*$e(r*3+o))*s),Oe.rotation.set(0,$e(r*1.6+o)*.6,$e(r*1.1+o)*.25),Bo.add(nn.setHSL((r*.35+o*.03)%1,1,.6).multiplyScalar(1.7))):n===4&&(Oe.position.set(e,t,i-.02),Oo.add(zs))}function bh(n,e,t,i,s,r,o=0,a=0,c=0,l=1,u=0,h=r){Oe.position.set(t,i,s),Oe.rotation.set(o,a,c),Oe.scale.set(r,r,h),nn.copy(ko[sb_bl(n)][(e-1)%7]).multiplyScalar(l),u&&nn.lerp(_1,u),y1(n).add(nn)}function Cc(n,e){let t=n;Ph>0?(Ph-=n,t=n*.06):Nr>0&&(Nr-=n,t=n*.22),Fr+=((Nr>0?1:0)-Fr)*Math.min(1,n*(Nr>0?5:9)),Ge.fievre+=(Ge.fc-Ge.fievre)*Math.min(1,n*3);let i=Ge.fievre;es+=t,v1=t;let s=xt[Tt],r=Ht.reduits;Dr+=(Nh-Dr)*Math.min(1,t*3),ks*=Math.exp(-n*7),Vr*=Math.exp(-n*8),Ih*=Math.exp(-n*5),Jn.uniforms.flash.value.multiplyScalar(Math.exp(-n*11)),Ge.accueil+=(Ge.cible-Ge.accueil)*Math.min(1,n*4.5),Math.abs(Ge.cible-Ge.accueil)<.001&&(Ge.accueil=Ge.cible);let a=Ge.accueil;ji<1?(ji=Math.min(1,ji+n*.85),Fn.uniforms.m.value=mc(ji)):Fn.uniforms.m.value=1,nm(Math.min(1,n*5));let c=r?0:(Math.random()-.5)*ks*.5,l=r?0:(Math.random()-.5)*ks*.5,u=bc*(1-(r?0:Vr))*(1-(r?0:.3*Fr)),h=r?0:em*Fr*.75,f=r?0:(tm+Ge.by)*Fr*.75;Mn.position.set(h+c+$e(e*.35)*.35,f-$e(Gp)*u+l+Ur(e*.3)*.25,Ur(Gp)*u),Mn.lookAt(h+c,f+l,0),Mn.updateMatrixWorld(),Os.position.set(0,Ge.by*(1-a)+(Ge.hy+$e(e*.9)*.12)*a,-1.5*a),Os.rotation.set(-.78*a+$e(e*.5)*.06*a,$e(e*.42)*.28*a,(.2+$e(e*.31)*.12)*a),Os.scale.setScalar(1+(Ge.hs-1)*a),Os.updateMatrixWorld();for(let T of Pi)T.t+=t;for(;Pi.length&&Pi[0].t>1.6;)Pi.shift();let d=(T,M)=>{let A=0;for(let R of Pi){let y=Math.hypot(T-R.x,M-R.y),x=R.t*9-y;x>0&&(A+=R.a*$e(x*2.4)*Math.exp(-x*.75-R.t*1.1))}return r?A*.3:A},g=kp.set(s.puits),v=Qi.set(s.accent),m=e*.55%7*4-12;for(let T=0;T<64;T++){let M=Wt(T),A=Xt(T),R=d(M,A);Oe.position.set(M,A,-.06+R*.5),Oe.rotation.set(0,0,0),Oe.scale.set(1,1,1),nn.copy(g).multiplyScalar(((T+(T>>3))%2?.93:1.07)+Math.max(0,R)*1.6),tt.aura.has(T)&&nn.lerp(ts(tt.k),.55+.2*$e(e*9)),wc.add(nn)}for(let T=0;T<64;T++){let M=gn[T];if(!M.k)continue;let A=Wt(T),R=Xt(T),y=es-M.ne,x=d(A,R),I=1,O=1,F=0,z=0,Y=1,G=0;if(y<0)x+=M.z0,I=1.02;else if(y<.5&&M.ne>0){let le=y/.09;if(le<1)x+=M.z0*(1-le*le);else{let de=(y-.09)/.41,Ne=Math.exp(-de*5)*Ur(de*17);O=1-.42*Ne,I=1+.09*Ne,G=.16*Math.exp(-de*9)}}if(M.vire<1&&(M.vire+=t*2,M.vire>0)){let le=mc(M.vire);M.vire>.5&&(M.w=M.vw),F=le*Nn*2,x+=$e(le*Nn)*1.3,I*=1-.15*$e(le*Nn),G=Math.max(G,.35*$e(le*Nn))}let J=Math.abs(A+R-m);J<1&&(Y+=(1-J)*.35),tt.aura.has(T)&&(nn.copy(ts(tt.k)),x+=.1+.05*$e(e*11+A+R),Y=1.35+.25*$e(e*10)),Ge.vise&&(x+=.12+.08*$e(e*9+T),Y*=1.1+.25*$e(e*9+T));let H=0,ce=0;if(Br>=0){let le=es-Br-(7-Math.floor(T/8))*.05-.02*(T%8);if(le>1.1){let de=le-1.1;if(ce=-de*de*13,x+=de*3.2,F=de*(2+M.z0*3),z=de*(M.z0-.5)*7,ce<-22)continue}}bh(M.w,tt.aura.has(T)?tt.k:M.k,A+H,R+ce,x+.05,I,F,0,z,Y,G,O),M.g&&yh(M.g,A,R+ce,x+.05,I,e,T)}for(let T=yc.length-1;T>=0;T--){let M=yc[T];M.t+=t;let A=Wt(M.q),R=Xt(M.q),y=M.t/.11;if(y<1){let x=vc(y);bh(M.w,M.k,A,R,.05+x*.55+d(A,R),1+x*.16,0,0,x*.12,1+x,x*.55),M.g&&yh(M.g,A,R,.05+x,1+x*.4,e,M.q)}else{yc.splice(T,1);for(let x=0;x<(r?3:8);x++)hi(A,R,.4,M.k,{});M.fin&&M.fin()}}if(Gt.forEach((T,M)=>{let A=T.p;if(!A)return;let R=dt[A.f],y=tt.i===M;if(es-T.ne<0)return;let I=y?1:Math.min(.6,2.5/Math.max(R.l,R.h,3));T.a*=Math.exp(-n*11);let O=Ur(T.a),F=$e(T.a);T.s+=(I-T.s)*Math.min(1,n*(y?20:13));let z=y?tt.x:T.x,Y=y?tt.y:T.y,G=y?1.15:.2;T.q||(T.q=[T.x,T.y-3,0]);let J=T.q,H=Math.min(1,n*(y?34:13)),ce=z-J[0];J[0]+=(z-J[0])*H,J[1]+=(Y-J[1])*H,J[2]+=(G-J[2])*H;let le=vc(ce*.5,-.28,.28),de=T.r;if(R.c.forEach(([Ne,je],$)=>{let se=(Ne-(R.l-1)/2)*T.s,Se=-(je-(R.h-1)/2)*T.s,oe=se*O-Se*F,Ue=se*F+Se*O,ke=y?0:$e(e*1.8+M*1.3)*.07;bh(Tt,A.k,J[0]+oe,J[1]+Ue,J[2]+ke-oe*le*.35,T.s*(y?1.02:.98),0,le,T.a,de?.35:y?1.12:1,0,T.s),$===A.g&&yh(A.t||1,J[0]+oe,J[1]+Ue,J[2]+ke,T.s,e,M)}),y&&!r&&Math.random()<n*26){let[Ne,je]=R.c[Math.floor(Math.random()*R.n)];Or.push({a:new L(J[0]+Ne-(R.l-1)/2,J[1]-je+(R.h-1)/2,.9),b:new L(J[0]+Ne-(R.l-1)/2+(Math.random()-.5)*2,J[1]-je-1-Math.random()*2,.2),m:new L(J[0]+(Math.random()-.5)*3,J[1]-je,1),t:0,d:.6,s:.055,c:ts(A.k).clone().multiplyScalar(2.6)})}}),a<.6)for(let T=0;T<3;T++)Oe.position.set(Gt[T].x,Gt[T].y,-.35),Oe.rotation.set(0,0,0),Oe.scale.setScalar(1),Ah.add(zs);if(tt.i>=0&&tt.ok&&Gt[tt.i].p){let T=Gt[tt.i].p,M=dt[T.f];for(let[A,R]of M.c)Oe.position.set(tt.cx+A-3.5,3.5-tt.cy-R,.07),Oe.rotation.set(0,0,0),Oe.scale.setScalar(1),Sh.add(nn.copy(ts(T.k)).multiplyScalar(1.25+.2*$e(e*8)))}for(let T=kr.length-1;T>=0;T--){let M=kr[T];if(M.t+=t,M.t<0)continue;let A=M.t/.42;if(A>1){kr.splice(T,1);continue}let R=(1-A)*(1-A);if(M.v){let[x,I,O,F]=M.v,z=Math.hypot(O-x,F-I);Oe.position.set((x+O)/2,(I+F)/2,1.1),Oe.rotation.set(0,0,Math.atan2(F-I,O-x)),Oe.scale.set(z,.3*R+.02,1),Do.add(nn.setHSL((A+M.i0*.1||A)%1,1,.6).multiplyScalar(4*R));continue}let y=9.5*Math.min(1,A*3.2);Oe.rotation.set(0,0,M.l?0:Nn/2),Oe.position.set(M.l?0:M.i-3.5,M.l?3.5-M.i:0,1),Oe.scale.set(y,.95*R+.05,1),Do.add(nn.copy(ts(M.k)).multiplyScalar(2.2*R)),Oe.position.z=1.05,Oe.scale.set(y,.22*R,1),Do.add(nn.setRGB(5,5,5).multiplyScalar(R))}for(let T=Kn.length-1;T>=0;T--){let M=Kn[T];M.t+=t;let A=M.t/M.d;if(A>1){Kn[T]=Kn[Kn.length-1],Kn.pop();continue}M.v.y-=M.g*t,M.p.addScaledVector(M.v,t),Oe.position.copy(M.p),Oe.rotation.set(M.r.x*M.t,M.r.y*M.t,M.r.z*M.t),Oe.scale.setScalar(M.s*(1-A*A*A)),No[Ht.eclat].add(M.c)}for(let T=Or.length-1;T>=0;T--){let M=Or[T];if(M.t+=n,M.t<0)continue;let A=M.t/M.d;if(A>=1){Or.splice(T,1),M.f?.();continue}for(let R=0;R<4;R++){let y=vc(A*A*(1.4-.4*A)-R*.035),x=1-y;Oe.position.set(x*x*M.a.x+2*x*y*M.m.x+y*y*M.b.x,x*x*M.a.y+2*x*y*M.m.y+y*y*M.b.y,x*x*M.a.z+2*x*y*M.m.z+y*y*M.b.z),Oe.rotation.set(0,0,0),Oe.scale.setScalar(M.s*(1-R*.22)),Ch.add(M.c)}}let p=Th[Tt];if(!r)for(let T=0;T<14;T++){let M=-3.5-T*37%7*1.15,A=(bc-M)*Math.tan(Mn.fov*Nn/360)+1.6,R=A*Mn.aspect,y=Tt===0||Tt===2||Tt===5?-1:1,x=.35+T*13%5*.09,I=(T*.618+e*x*.05*(1+i*3))%1,O=(T%2?1:-1)*(R+.2)*(.62+.42*(T*.381%1))+$e(e*.4+T*2)*.35,F=(I*2-1)*A*y;Oe.position.set(O,F,M),Oe.rotation.set($e(e*.5+T)*.35,$e(e*.45+T*1.7)*.8,$e(e*.6+T*2.1)*.3+(Tt===5||Tt===7?e*.2*(T%2?1:-1):0)),Tt===1&&T%2===0&&Oe.rotation.set(0,$e(e*.4+T*2)*.5+(T%4?Nn:0),$e(e*2+T)*.12),Oe.scale.setScalar((.75+T*29%6*.12)*mc(ji*1.4)),p[T%2].add(zs)}{let M=(bc- -1.8)*Math.tan(Mn.fov*Nn/360),A=M*Mn.aspect;for(let R=0;R<8;R++){let y=R/7*2-1,x=Math.abs(y),I=mc(ji*1.6-R*.07);I<=0||(Oe.position.set(y*(A+.1)+$e(R*5)*.2,-M*1.03-(1-x)*.55-(Tt===6?-.15:0),-1.8-R*3%4*.5),Oe.rotation.set(-.12,$e(R*7)*.5,$e(e*(Tt===1?1.1:.7)+R*1.9)*(Tt===5||Tt===7?0:Tt===1?.09:.035)-y*.1),Oe.scale.setScalar((.95+x*.85+R*5%3*.12)*I),Eh[Tt].add(zs))}}for(let T of Th)for(let M of T)M.fin();for(let T of Eh)T.fin();let E=a>.02?a:0;if(E){let T=e-Ge.lp,M=pc.length;pc.forEach((A,R)=>{let y=R*73%M/M,x=Ge.ne===void 0?1:Math.min(1,Math.max(0,(e-Ge.ne-A.x*.022-.2-y*.25)/.5)),I=1-(1-x)*(1-x)*(1-x),O=T<2.6?Math.exp(-T*2.1)*Math.abs($e(T*3.4))*1.6:0,F=R*2.4,z=Ge.ls*E,Y=$e(e*2+A.x*.45)*.16;Oe.position.set(A.x*z+Ur(F)*O*2.2*(1+y),Ge.ly+(A.y+Y+(1-I)*9)*z+$e(F)*O*2*(1+y)+(1-E)*6,1.2+O*3*y),Oe.rotation.set($e(e*1.3+A.l)*.12+O*3*y,$e(e*.9+A.l)*.22+O*4,O*2*(y-.5)),Oe.scale.setScalar(z*(x>0?1:.001));let G=Math.abs(A.x+A.y*.5-(e*.5%3*14-14));nn.copy(ko[Tt][A.l%7]).multiplyScalar(1.05+(G<1.6?(1.6-G)*.5:0)),wh.add(nn)})}wh.fin();for(let T of[...is,Sh,wc,...No,Fo,Dh,Oo,Bo,Ah,Ch,zo,Do])T.fin();let S=zr.material;for(S.emissive.set(s.accent),S.emissiveIntensity=Dr*(.9+.5*$e(e*6))+.04,i>.02&&S.emissive.lerp(kp.setHSL(e*.9%1,1,.5),i),Jn.uniforms.gris.value+=((Br>=0&&es-Br<9?.75:0)-Jn.uniforms.gris.value)*Math.min(1,n*3),Li.forEach(T=>T.t+=n);Li.length&&Li[0].t>1;)Li.shift();for(let T=0;T<4;T++){let M=Li[T],A=Jn.uniforms.o.value[T];M&&!r?A.set(M.x,M.y,M.t*1.15,.03*M.f*(1-M.t)**2):A.set(0,0,9,0)}Jn.uniforms.ab.value=r?0:Ih*.02+Dr*.0025+i*.004,_h+=n*(1+i*3.2+Dr*.35)*(Nr>0?.3:1),Fn.uniforms.t.value=_h,Fn.uniforms.en.value=Dr+i*.5,Fn.uniforms.teinte.value=Uh*1.15+i*$e(_h*.22)*2.6,vt.shadowMap.autoUpdate=!0,vt.setRenderTarget(Mc),vt.render(Yp,zp),vt.setRenderTarget(Uo),vt.clear(),vt.render(Fs,Mn);let _=(T,M,A)=>{T.uniforms.s.value=M,Kp.material=T,vt.setRenderTarget(A),vt.render($p,zp)};_(Jp,Uo.texture,Ki);for(let T of[1,2.2])gc.uniforms.d.value.set(T/Ki.width,0),_(gc,Ki.texture,Sc),gc.uniforms.d.value.set(0,T/Ki.height),_(gc,Sc.texture,Ki);Jn.uniforms.g.value=Ki.texture,_(Jn,Uo.texture,null)}function qh(n){let e=new $i,t=new Jt(26,1,.1,60),i=176,s=new To("#fff",2.6);s.position.set(-4,7,8),e.add(s,new wo("#fff","#b9a",1));let r=new on(i,i,{samples:4}),o=new Uint8Array(i*i*4),a=document.createElement("canvas");a.width=a.height=i;let c=a.getContext("2d"),l=c.createImageData(i,i),u=n.map(h=>{let f=new Si;for(let[m,p,E,S]of h.b){let _=h.m?_c+h.m:_c-1,T=is[_].m.material.clone();T.onBeforeCompile=is[_].m.material.onBeforeCompile,T.color.copy(ko[_c-1][(m-1)%7]);let M=is[_].m.geometry;h.e!==void 0&&(M=No[h.e].m.geometry,T.vertexColors=!1);let A=new Rt(M,T);if(A.position.set(p,E,0),h.e!==void 0&&(A.rotation.set(p*2,E*2,p+E),A.scale.setScalar(.75)),f.add(A),S){let R=[,zo,Fo,Bo,Oo][S],y=new Rt(R.m.geometry,R.m.material.clone());S===1&&y.material.color.set("#ffc52f"),S===3&&y.material.color.set("#ffe14a"),y.position.set(p,E,S===1?.95:S===3?.8:S===2?.42:-.02),f.add(y)}}e.add(f);let d=new Yn().setFromObject(f),g=d.getCenter(new L),v=d.getSize(new L).length()*.5;t.position.set(g.x-v*.5,g.y-v*1.5,g.z+v*3.7),t.up.set(0,1,0),t.lookAt(g),vt.setClearColor(0,0),vt.setRenderTarget(r),vt.clear(),vt.render(e,t),vt.readRenderTargetPixels(r,0,0,i,i,o);for(let m=0;m<i;m++)for(let p=0;p<i;p++){let E=((i-1-m)*i+p)*4,S=(m*i+p)*4,_=o[E+3]/255;for(let T=0;T<3;T++){let M=_?Math.min(1,o[E+T]/255/_):0;l.data[S+T]=255*(M<.0031308?M*12.92:1.055*Math.pow(M,1/2.4)-.055)}l.data[S+3]=o[E+3]}return c.putImageData(l,0,0),e.remove(f),a.toDataURL()});return vt.setRenderTarget(null),r.dispose(),u}function Rc(n){let e=[Kn.splice(0),Or.splice(0),kr.splice(0),Li.splice(0)];Pi.length=0,Vr=Fr=ks=0,Cc(0,n),Kn.push(...e[0]);let t=vt.domElement,i=t.width/Gr,[s,r]=qt(0,0,.3),o=4.75*Ii*i,a=document.createElement("canvas");return a.width=a.height=760,a.getContext("2d").drawImage(t,s*i-o,r*i-o,o*2,o*2,0,0,760,760),a}var b1=()=>{vt.info.autoReset=!1;let n={...vt.info.render};return vt.info.reset(),n};var xf={};Gf(xf,{arcenciel:()=>lf,bombe:()=>Nc,cle:()=>Fc,clic:()=>pf,comboPerdu:()=>af,compteur:()=>nf,demarrer:()=>qr,eclat:()=>Lc,energie:()=>$o,etoile:()=>df,fievre:()=>Yo,fin:()=>of,gemme:()=>sf,glace:()=>uf,impact:()=>tf,monde:()=>rf,montee:()=>cf,palier:()=>mf,poser:()=>ef,pouvoir:()=>hf,record:()=>Uc,refus:()=>rs,regler:()=>jh,saisir:()=>Qh,survol:()=>Pc,tic:()=>gf,tourne:()=>ff,veille:()=>Kh,vide:()=>Dc,volumes:()=>qo});var Ee=null,Xo,On,Wo,Zh,_t=xt[0],sm=0,Ic={s:.9,m:.5},an=n=>440*2**((n-69)/12);function qr(){if(Ee){Ee.state!=="running"&&Ee.resume().catch(()=>{});return}try{Ee=new(window.AudioContext||window.webkitAudioContext)}catch{return}let n=Ee.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(Ee.destination),Xo=Ee.createGain(),On=Ee.createGain(),Xo.connect(n),On.connect(n),Wo=Ee.createConvolver();let e=Ee.sampleRate*1.9,t=Ee.createBuffer(2,e,Ee.sampleRate);for(let r=0;r<2;r++){let o=t.getChannelData(r);for(let a=0;a<e;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/e,3.2)}Wo.buffer=t;let i=Ee.createGain();i.gain.value=.32,Wo.connect(i).connect(n),Zh=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate);let s=Zh.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;qo(Ic.s,Ic.m),Ee.resume().catch(()=>{}),Xr=Ee.currentTime+.1,chargerVoix(),jouerMus(),setInterval(S1,60)}function qo(n,e){Ic={s:n,m:e},Ee&&(Xo.gain.setTargetAtTime(n,Ee.currentTime,.03),On.gain.setTargetAtTime(e*.6,Ee.currentTime,.1));jouerMus()}var Kh=n=>{Ee&&(n?Ee.suspend().catch(()=>{}):Ee.resume().catch(()=>{}))},Jh=!1,Yo=n=>{if(Jh=n,sb_couche(),n&&Mt()){let e=Ee.currentTime;st(e,.5,.9,"bandpass",400,{vers:5200,q:.8,a:.5,r:.6});for(let t=0;t<10;t++)Qn(jn(t+4),e+.35+t*.04,.2)}},jh=n=>{_t=xt[n]},$o=n=>{sm=n;sb_couche()},Mt=()=>!!Ee&&Ee.state==="running";function De(n,e,t,i,s,r={}){let o=Ee.createOscillator(),a=Ee.createGain(),c=r.a??.002;if(o.type=n,o.frequency.setValueAtTime(e,t),r.vers&&o.frequency.exponentialRampToValueAtTime(r.vers,t+s),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(i,t+c),a.gain.exponentialRampToValueAtTime(1e-4,t+c+s),o.connect(a).connect(r.dst||Xo),r.r){let l=Ee.createGain();l.gain.value=r.r,a.connect(l).connect(Wo)}o.start(t),o.stop(t+c+s+.05)}function st(n,e,t,i,s,r={}){let o=Ee.createBufferSource(),a=Ee.createBiquadFilter(),c=Ee.createGain();if(o.buffer=Zh,o.loop=!0,a.type=i,a.Q.value=r.q??1,a.frequency.setValueAtTime(s,n),r.vers&&a.frequency.exponentialRampToValueAtTime(r.vers,n+t),c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(e,n+(r.a??.002)),c.gain.exponentialRampToValueAtTime(1e-4,n+(r.a??.002)+t),o.connect(a).connect(c).connect(r.dst||Xo),r.r){let l=Ee.createGain();l.gain.value=r.r,c.connect(l).connect(Wo)}o.start(n,Math.random()*.9),o.stop(n+t+(r.a??0)+.1)}var jn=n=>(n=Math.min(n,_t.gamme.length*3+2),_t.base+12*Math.floor(n/_t.gamme.length)+_t.gamme[(n%_t.gamme.length+_t.gamme.length)%_t.gamme.length]);function Qn(n,e,t,i){let s=an(n),r=_t.timbre,o={r:.5,dst:i};r==="bonbon"?(De("sine",s,e,t,.34,o),De("triangle",s*2,e,t*.35,.14,{dst:i}),De("sine",s*4.02,e,t*.16,.05,{dst:i})):r==="verre"?(De("sine",s,e,t,.7,o),De("sine",s*2.76,e,t*.3,.3,o),De("sine",s*5.4,e,t*.12,.12,{dst:i})):r==="bois"?(De("sine",s,e,t*1.1,.26,o),De("sine",s*3.93,e,t*.4,.06,{dst:i}),st(e,t*.3,.02,"bandpass",s*3,{q:3,dst:i})):r==="glace"?(De("sine",s*2,e,t*.75,.85,o),De("sine",s*4.2,e,t*.3,.4,o),De("triangle",s,e,t*.3,.25,{dst:i})):r==="grave"?(De("triangle",s,e,t,.32,o),De("sawtooth",s,e,t*.16,.14,{dst:i}),De("sine",s/2,e,t*.5,.3,{dst:i})):r==="flute"?(De("sine",s,e,t*.95,.42,{...o,a:.018}),De("triangle",s*2,e,t*.22,.2,{dst:i,a:.012}),st(e,t*.14,.07,"bandpass",s*2,{q:5,dst:i})):r==="corde"?(De("triangle",s,e,t*1.05,.5,o),De("sawtooth",s*2.003,e,t*.14,.12,{dst:i}),De("sine",s*3.01,e,t*.18,.16,{dst:i}),st(e,t*.25,.012,"highpass",3e3,{dst:i})):(De("square",s,e,t*.3,.2,o),De("triangle",s*2,e,t*.5,.18,{dst:i}),De("sawtooth",s,e,t*.18,.16,{dst:i}))}var Qh=()=>{if(!Mt())return;let n=Ee.currentTime;De("sine",340,n,.22,.07,{vers:760}),st(n,.05,.03,"highpass",4e3)},im=0,Pc=()=>{if(!Mt())return;let n=Ee.currentTime;n-im<.035||(im=n,De("sine",1250,n,.045,.022,{vers:900}))},ef=n=>{if(!Mt())return;let e=Ee.currentTime;De("sine",175,e,.75,.14,{vers:58}),st(e,.4,.035,"bandpass",1500,{q:.8}),De("triangle",an(jn(0)),e+.004,.14,.13,{r:.25});for(let t=1;t<Math.min(n,5);t++)De("sine",210+t*22,e+t*.022,.16,.06,{vers:90}),st(e+t*.022,.1,.02,"bandpass",2100+t*200)},rs=()=>{if(!Mt())return;let n=Ee.currentTime;De("sine",300,n,.16,.12,{vers:160}),De("sine",240,n+.07,.12,.12,{vers:120})},Lc=(n,e,t,i)=>{if(!Mt())return;let s=Ee.currentTime+t,r=Math.max(.1,.3-i*.005);Qn(jn(Math.min(e,9)-1+n),s,r),st(s,.12,.07,"highpass",3200+Math.min(n,24)*160,{vers:7500,r:.2})},tf=(n,e)=>{if(!Mt())return;let t=Ee.currentTime;De("sine",130+n*8,t,.85,.38+n*.05,{vers:34}),st(t,.4+.06*n,.3+n*.06,"lowpass",2600,{vers:160,r:.4}),st(t+.02,.16,.5+n*.08,"highpass",5200,{r:.5}),n>1&&_t.accords[0].forEach((i,s)=>Qn(_t.base+12+i,t+.05+s*.035,.16+n*.02)),e>3&&De("sawtooth",an(_t.base-24),t,.12,.4,{vers:an(_t.base-12)})},nf=n=>{Mt()&&De("sine",1500+Math.min(n,24)*55,Ee.currentTime,.035,.028)},sf=n=>{if(!Mt())return;let e=Ee.currentTime+.15+n*.07;[88,95,100].forEach((t,i)=>De("sine",an(t),e+i*.04,.12,.35,{r:.6}))},Dc=()=>{if(!Mt())return;let n=Ee.currentTime+.25;for(let e=0;e<15;e++)Qn(jn(e+2),n+e*.045,.2);_t.accords[0].forEach(e=>De("triangle",an(_t.base+e),n+.7,.14,1.8,{a:.02,r:.8}))},rf=()=>{if(!Mt())return;let n=Ee.currentTime;st(n,.5,1.1,"bandpass",260,{vers:4200,q:.7,a:.35,r:.6}),De("sine",46,n+.3,.8,.9,{vers:30}),_t.accords[0].concat(_t.accords[0].map(e=>e+12)).forEach((e,t)=>Qn(_t.base+e,n+.42+t*.05,.2))},Uc=()=>{if(!Mt())return;let n=Ee.currentTime;[0,2,4,7,9,12].forEach((e,t)=>{Qn(jn(e),n+t*.09,.26),De("triangle",an(jn(e)-12),n+t*.09,.12,.4,{r:.6})})},of=()=>{if(!Mt())return;let n=Ee.currentTime;[7,5,4,2,0].forEach((e,t)=>Qn(jn(e-3),n+t*.16,.2)),De("sine",110,n+.7,.4,.9,{vers:38}),st(n+.9,.3,.8,"lowpass",900,{vers:90})},af=()=>{if(!Mt())return;let n=Ee.currentTime;De("triangle",420,n,.1,.3,{vers:140})},cf=n=>{if(!Mt())return;let e=Ee.currentTime;st(e,.4,.08,"bandpass",300,{vers:5e3,q:1.2,a:n,r:.4}),De("sawtooth",an(_t.base-12),e,.09,n,{vers:an(_t.base+12),a:n*.8}),De("sine",60,e,.4,n,{vers:120,a:n*.7})},Nc=(n=0)=>{if(!Mt())return;let e=Ee.currentTime+n;De("sine",160,e,.95,.6,{vers:28}),st(e,.7,.5,"lowpass",3e3,{vers:110,r:.6}),De("square",90,e,.14,.18,{vers:30})},lf=(n=0)=>{if(!Mt())return;let e=Ee.currentTime+n;for(let t=0;t<12;t++)Qn(jn(t*2),e+t*.03,.17)},uf=(n=0)=>{if(!Mt())return;let e=Ee.currentTime+n;[2600,3400,4300,5200].forEach((t,i)=>De("sine",t,e+i*.014,.12,.12,{r:.5})),st(e,.3,.09,"highpass",4500,{r:.4})},hf=()=>{if(!Mt())return;let n=Ee.currentTime;[0,2,4].forEach((e,t)=>Qn(jn(e+3),n+t*.05,.22)),st(n,.15,.3,"bandpass",900,{vers:4e3,a:.05,r:.4})},ff=()=>{if(!Mt())return;let n=Ee.currentTime;st(n,.3,.13,"bandpass",700,{vers:2600,q:2,a:.03}),De("triangle",500,n,.18,.1,{vers:900})},df=()=>{if(!Mt())return;let n=Ee.currentTime;[84,88,91,96].forEach((e,t)=>De("triangle",an(e),n+t*.07,.17,.45,{r:.7}))},pf=()=>{if(!Mt())return;let n=Ee.currentTime;De("sine",520,n,.16,.05,{vers:880}),st(n,.05,.015,"highpass",3500)};function M1(n,e){let t=xt.indexOf(_t),i=Math.random,s={dst:On},r=(o,a)=>{for(let c=0;c<o;c++)De("sine",a*(1+i()*.12),n+i()*.3+c*(.09+i()*.05),.045,.06,{...s,vers:a*(1.25+i()*.4),r:.8})};if(t===0)i()<.7&&r(2+Math.floor(i()*4),2400+i()*1400),st(n,.035,e,"lowpass",900,{...s,a:e*.4});else if(t===1){st(n,.11,e,"lowpass",280,{...s,vers:620,a:e*.5});for(let o=0;o<4;o++)De("sine",300+i()*300,n+i()*e,.05,.07,{...s,vers:900+i()*500,r:.4})}else if(t===2)st(n,.055,e,"bandpass",420,{...s,vers:900,q:3,a:e*.5});else if(t===3)st(n,.085,e*1.1,"highpass",1400,{...s,a:e*.15}),st(n,.1,e*1.1,"lowpass",500,{...s,a:e*.15}),i()<.4&&r(3,1500+i()*500);else if(t===4){for(let o=0;o<3;o++){let a=n+o*e/3+i()*.1;for(let c=0;c<4;c++)De("sine",4300,a+c*.045,.014,.025,s)}st(n,.03,e,"bandpass",500,{...s,vers:260,q:2,a:e*.5})}else t===5?(st(n,.22,e,"lowpass",110,{...s,a:e*.3}),i()<.5&&st(n+i()*e,.1,.4,"lowpass",700,{...s,vers:90,r:.4})):t===6?(st(n,.04,e,"bandpass",750,{...s,vers:1300,q:1.5,a:e*.5}),i()<.6&&[0,2,4].forEach((o,a)=>De("sine",an(jn(o+10)),n+a*.13+i()*.08,.03,.8,{...s,r:.9}))):t===7&&De("sine",55,n,.1,e,{...s,vers:62,a:e*.4,r:.5})}var mf=n=>{if(!Mt())return;let e=Ee.currentTime+.16;for(let t=0;t<Math.min(9,n+1);t++)Qn(jn(t+2),e+t*.035,.2);st(e,.24,.3,"bandpass",900,{vers:6e3,q:1,a:.06,r:.5})},Fc=()=>{if(!Mt())return;let n=Ee.currentTime;st(n,.2,.03,"highpass",3e3),st(n+.09,.24,.04,"bandpass",1800,{q:4}),[79,84,88,91].forEach((e,t)=>De("triangle",an(e),n+.16+t*.06,.17,.5,{r:.7}))},gf=()=>{Mt()&&De("triangle",880,Ee.currentTime,.14,.07)},$h=0,Xr=0;function S1(){if(!Mt()||Ic.m<.01)return;let n=Ee.currentTime,e=Jh?1:sm;for(Xr<n&&(Xr=n+.03);Xr<n+.16;){if($h%16===0)M1(Xr,480/_t.bpm);$h++;Xr+=30/_t.bpm}for(;!1;){let t=Xr,i=$h%16,s=_t.accords[($h>>4)%4],r=30/_t.bpm/(Jh?1.22:1);if(i===0){M1(t,r*16);let a=Ee.createBiquadFilter();a.type="lowpass",a.frequency.value=520+e*1500,a.connect(On);let c=r*16;for(let l of s)for(let u of[-5,5]){let h=Ee.createOscillator(),f=Ee.createGain();h.type="sawtooth",h.frequency.value=an(_t.base-12+l),h.detune.value=u,f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(.034,t+c*.3),f.gain.linearRampToValueAtTime(1e-4,t+c*1.12),h.connect(f).connect(a),h.start(t),h.stop(t+c*1.15)}De("sine",an(_t.base-24+s[0]),t,.2,c*.8,{a:.05,dst:On})}let o=[0,2,1,3,2,1,3,2][i%8];(i%2===0||e>.35)&&(i%4===3&&e<.6||Qn(_t.base+12+s[o%s.length],t,.045+e*.05,On)),e>.1&&(i%8===0&&De("sine",120,t,.34*Math.min(1,e*2.5),.18,{vers:42,dst:On}),i%2===1&&st(t,.05,.03,"highpass",7500,{dst:On})),e>.3&&(i%8===4&&st(t,.17,.11,"bandpass",1900,{q:.8,r:.15,dst:On}),[0,3,6,8,11,14].includes(i)&&De("triangle",an(_t.base-24+s[0]),t,.24,.17,{dst:On})),e>.65&&i%4===2&&st(t,.09,.07,"highpass",6e3,{dst:On}),$h++,Xr+=r}}var sb_MN=["foret","ocean","montagne","cascade","desert","volcan","ciel","espace","confiserie","fanfare"],sb_MB={},sb_mA=null,sb_mV=null,sb_mL=new Set;
window.MUSIQUE=(k,L,b)=>{sb_MB[k]={L,b};jouerMus()};
function musique(i){sb_mV=sb_MN[i]||sb_MN[0];jouerMus()}
function sb_octets(b){let s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}
function jouerMus(){let k=sb_mV;if(!k||Ic.m<.01||sb_mA&&sb_mA.k===k)return;let d=sb_MB[k];if(!d){if(!sb_mL.has(k)){sb_mL.add(k);let e=document.createElement("script");e.src="musique/"+k+".js";e.onerror=()=>{sb_mL.delete(k);e.remove()};e.onload=()=>e.remove();document.head.append(e)}return}
if(!Ee||d.dec)return;d.dec=!0;Promise.all(d.b.map(b=>new Promise((o,n)=>Ee.decodeAudioData(sb_octets(b),o,n)))).then(B=>{d.dec=!1;if(sb_mV!==k)return jouerMus();if(sb_mA&&sb_mA.k===k)return;let t=Ee.currentTime+.08,v=sb_mA;if(v){v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(v.g.gain.value,t);v.g.gain.linearRampToValueAtTime(0,t+1.6);v.s.forEach(x=>x.stop(t+1.7))}
let g=Ee.createGain(),r=Ee.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.15,t+(v?1.8:1.2));g.connect(On);r.gain.value=0;r.connect(g);let s=B.map((b,i)=>{let x=Ee.createBufferSource();x.buffer=b;x.loop=!0;x.loopStart=.25;x.loopEnd=.25+d.L;x.connect(i?r:g);x.start(t,.25);return x});sb_mA={k,g,r,s};sb_couche()}).catch(()=>{d.dec=!1})}
function sb_couche(){if(sb_mA){let e=Jh?1:sm;sb_mA.r.gain.setTargetAtTime(e<.1?0:.55+e*.75,Ee.currentTime,e<.1?.9:.35)}}
var VOIX={amazing:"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",combo:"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0PbWv4so2JpvmobkViatpN1iYH3QdBKENhyjL/NEmxAsDZzf2riVbFh4NEjxHwUMjQkSeDT2ni0NFpHdTEFNRTMuMTAwVVVVVVUK64/mRH+ZkeRkZgayMiP//MiMv/985P886uOSsUy+YK0So9EoOQeEwcywrUIz0Qg5B0UEs8fo2kTt0+dpGtXJkNi+QwQsMR1t1lp0lSpF//N0xO4kO2HYphpRiO5el++1c3NszBA3T5mzMEF6f31syzBDlVxJHoaRPJB+ojdtXOtW22ZaBgyO3KiL7GChQSgdMNZMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//N0xOohg21wFAsFlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",enchainement:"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",enfeu:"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",enorme:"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qidh4/oydjadtW0/ft5m9slqjvPuocp8LZmZmyJzMyWN9Nt5XLMkXjAIdJuBEKLVtvZMEYaBFYwcy68VCEABWmVFUiMIVI0GCmVOPLn6uW6PUSpriiKVYmhyMpLoizUrZxdicQlOWNrNQetJqbS0dSpEiOYqwViZRDZJjixOUbcMoXIkYZi0SOzBU6iWiOnzh8+KbXZ5okze//N0xPsngxo49MsMWFqg/7nwo5aW0ijyKuzFsjHq/DUtnZJb5NYdvlv88wlTezcqu/Z+1a+5L9J6nIKhyIrf//7+o5TddbjZUpj+/fva+A92CSBU+hm0pkc/Dk3jlellzOrQVbFHffW07F5OYY5azOKnG2t/RRMKMWU7ep7sfRpNUjmKQOg2HPQ10iBRA4gcaB7hhPMXbZwXaBqADhRQGEuZoGLDGjfV//N0xPgnYyosNMJMvQyG5gmZfNHETmxwQL7cPDZvgS1Ye9JZ61fQobduuu5OJ286waDKUY/Pp85z1yzEId75tJExtL8lMbtGQmXqJKV+wKVLnD4jVN3DEzLkMHBaBHcNTJk5yzhGxYNhMGtJkrASCyHRCxohIlJ7kBEBNqR90fQOgQstAOKvSSCUaml0wbU1miLuUMSOSsIDvlkCMgRz+kGO5yiSPLeB//N0xPUku/ooDMGG3PGAsJkCkyZHoqW5ycGhtQcmlBqKGHa9GkDjfhJ6IRHZPCGxm4R5ZJLxT56wxdpmcvY8zp6gRFwF7K8qIQl3+JVMQU1FMy4xMDBVeADdASSSQqKSdx8+ajWtPVdynz6ReP62KdVNnl/h2xLmzKNbj1Ww2xbogqAMlhsNuCll4cl3fOyboiSWMjTooOBMKcgzxTLkObVulqBX15UZ//N0xP0oc2IYAMMMSJV/Y5nZ9E7ijh1VWuWqrx75EeKvzyaQaKtX8pLI0LMjDCvpsd///13VtMM+FFhOOeLtUTh5T4SABpIg+JDSIRGzKrPjGNTiipFJXOzmbFnLdNb1qGjccxHmma/NmUsLKX5e2PUXk9jZBYci3Om0YXFhMkiXWxpE4FnWYsqTUI3AqRSaF3Jzz5I8lPlRpiYTNeTrp/smoLgkkcKA//N0xOwh+8IYDmGG3fOcFGnaajJQuGA/RWJNbaGJcVgo44mhaBBHYtZJAsoqMLHSqmmybQ0w4aMidq+G/X8OTZWH6JQoUt2EfiT/pwKxCAKkRVAJhScbZqw1JtQoJxIZ1htSY1hrf7DWE1mryn0idakpONLjc3KfJKtE60afZhKcrTS0CRqBIsaAhQ8JFEwkGPVOUXCRsU2zVy1ETYWjV59p43NypeHa//N0xP8pO83wDEmRPeFkTjEiJSaNOzaicegkRKhKf+/ptllonXndtkq0SRV5uU+JHHqJF5T5LbLbLa3xvno10RpJLIVRTW/mrE2NWYVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//N0xPUmY7G0pEjMXVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",incredible:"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IHElupm+etQg/CkHNRNROLQMOJGxs5kzT72/ff5nHLZicUblSxZx6MH/bK3hB1DNNMIUptiA6DUfQmLZwykWmQ8EkcdeQsLCs5fongu4Rj5E+hIUbMUweuhUJl2PfE+tvCtTpYkzJ6h+y/DRqFYTWGZa7mus08VRDBo6iQmGBhQpGuQyRGEs2WVIjmDquwo5SRiAV8c28VaU//N0xGkms05dTmDNsKStSyAhTw/z6Mepnls0NsMBGFSHCbVYedxMolzhfbmogkDox+pZJxc7BqWYIi0XR7JFy1M75rJdALAaRxnyqGqIWE5jOaFOkUMY1ap1emT4QgTY+ThOdZIhcdZBFURkCgagJwNDyNrBCtEVIcEIEsiESoQw4CgGHgFOERZsBiZEE2C6Up+S50lyE0SPB5APKgMHInEiuEuSwUCq//N0xGkj+h5AAHpNFC+RlqqXxHPeYd8OOrkVAIWgUNOEQaPWgEglFRGeRcwOuMyUq5p71ACzRBnnsnaURSZa0Ck1lxP452hZXSlNGLDQ0nIrpwiMEQCmAZL7GKI5ou9EvSujr+mJjVpmM5EpekBgEbJ4qicCTQniTELkiBLw1GjJx166CLmNqRLN8zGuRmmq/ONcpOqtlmZ/+XkTB2WmhEqgGthuCrgE//N0xHQf8hIwBHsM7vFwlUlNNwHLN///psQ1YLceRumSijSZWKHEQ5yYWwSY4fXUGZ81oa7L6jS/Ks5Qzn6oVEoiEybKyEhJYSkiTQy1JERAkTbG0JKhZ+yRZKuRIpSkhJWfL+8iKTxEiauGsZmZmOGsNYa1WbOrqWqlsxT/2bjMbBmFdJVJVEtuQqSIXCsWgov5orfivhfibf/+Wgyxy9Smy6hj84ar//N0xI8g4ooMAHpHFdhcsZnUMbWtiVcPdSSB8Db14JRuasYLXDjjZIPNGoIJlEoUWKBYwTiGCIfUcKlEpUitQLCxxN7ObDQcy6w0oPutfq14aVr1mmsmia55iaZrpri5ay75bV8xsXLQPE9m5radyouxhAlqMIw13D1pjk6b1Uk2wcKK+V/56hYoNNCf8l//aVDI1a2VHQ1n9hky2OhkyhgVR0Mj/JlZ//N0xKYhU2HYAhoXPUMFBhHQ/IdWfoVEOR2coYGqKioqKpHb///uqot2f//9OximUEDUjlMUwU0MSiBqxKqtVv////qhqkqq1UxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//N0xLsXAxmgVgDE3aqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",legendaire:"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",perfect:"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",silmoblast:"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0Rl+Lr0TiUvEE8Jy06fg7aWy38dU+ruMwR5kMV6X6zUB//N0xNsds6otdkBGovWZijdXWrZl2cXflYVq13Getn9bZ3pajrZl3F1qwPbK105RMPoj4BI+sxbvfV1platSk2lrfLNEI+ofdc9XQ7LK11poy+ZxdJ48AklriRo1dppMQU1FMy4xMDCqqqqqqqo5Udv/8qLyhgoUEch0VFVPZQwUGEdLLHcv+5tZ/qzWP///mrA7H+WGdmR2f/+TNZfihgVSyygo5f9k//N0xP8tY5nIAHpYXL/9n//ZP/2dmf/ZJCRQEfFw7Xks+b/8drzZo0UcfDtJwGBGXnaaNKKv9no0ooM+qqm300RP/lNMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//N0xNUcO614AhDNPVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",strike:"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",super:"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",unstoppable:"SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAALQAAHkgACwsRERYWHBwiIiInJy0tMjI4OD09PUNDSEhOTlRUVFlZX19kZGpqb29vdXV6eoCAhYWFi4uRkZaWnJyhoaGnp6yssrK3t7e9vcLCyMjOztPT09nZ3t7k5Onp6e/v9PT6+v//AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQDVAAAAAAAAB5Iv9Wx2QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//N0xAAe+eJUA0xgABdt/SCADQsFcAAAhYbJZPP/WGZmf+wsWcdiQTHGzszX2MAbiOrYMCYYOksCAHDxszMz+xgDcS32DhY5q8wPHNXv3ml73/b3+i9/86b3nb3+cpSZmnTt7ze95ylKasWULg+UB9+Dl4gOAgch/4Y4jP//g/yhzUD//3lz/DC67cExh/UQX7kLd1ShrwgUXwRjT4JBkptyvyIPQ4HI//N0xB8oqmbAAZh4ALi6zIySPC7qwpx+owt4scFRvYzIQBNFI1OI5SGF9TCHWlft8ejK2KiA3p1KHK7OQt9L7pv6un05K6hLDIiqsiplReqapn71fWaQ77tnck+74xvOon///+r/ev6fO3ka0e995t76jWATKPxRqKhVw0uSBoKDBrnf/NCM5XMo1Ka5R9pcvYAMAEknXGXJYyEp0lZNE2XE50MrFXRj//N0xBcn1A7Rd89YAbEzUhvoSu8bFVFzayWcKyW04doPJuJikQRkXZsw0NjjyePRWegrOOROHWG5GL3mBe98P91XN6VndtG1ta77mWufTOI5797Wv9kxvi/r93XfxXPUU+J2VN02qfc1O+Y+I+Ov+Pt89T1UR8xLuZfO2574v/6+ef+/f1rrOltxMveyHMtZzM9OpbaVgAAQCbidg6hcF/0gGWM8kQ9e//N0xBIhXAbSFsJEfV61IkHRRaE8XZcVgZRKI61bbxNc8oxPrDYOAWIRSRbHMiiWJsdESiTCjIYzKRlFMd3OYzdXVXdWNM6kLsfrdLbOVKOZDJ+qKW9jKymnE7HWZC0V9SJR9/7f0Xrvd7PR1zPrT0/+25sy7FWgllmSQwaTFG4qgCtbTI+lWcIAh7FxkY8A4cS9FBMNaW8TdnLzZNCZQqLpXmtQzStT//N0xCcnE/60rMMGvTdSjaBG8nHUlj8B8YEs0UQHkVLmB6bGKZxcfoECaIgkorlgqDNnW8XM31zrk4VQ0MKg2GdCORqtmTf3jbZEj1y/tI9cyP73yTiyEg+cc7vE4UM+/llJzucIe3EF+VuZ5GxH5Wf//l/+/nnF2Ii/3S7qGgmyqeqAbsP81kHKxuuEEgabQUOyRFQhILa6gBlTqSdR12BKSkA6dMlA//N0xCUn2zasotMGvcmzkzZcOYFhwIPHqVULAKhIOCEAxts4oqdRFUvsqDGMsqGcH5cxpOVLlj0fe7vWf+sTurIYK1Wall8U96vZ1yMljnS4Tl8tI0TJM5z/MGZF1aduWbGWacVT7Vf6Vlzctir+dIZjswAzuYiUfAPvlTnh3vnD/4wAWv8DVQq/k0zoPAZGSMgs4vB9RnHfspff/tbLEkNrGNH0KFx3//N0xCAofBrUDEjTHTRikz29Yeh9cz5/5eczPRErvlYXFfPy6wxwj/ib9DmnmiYRAxe599o91AxSiC0dYRo2F24XJAxOa72IThOpqChBlz800dMdIUChkEAMEiRAhmFw2ZhIUCgWIwTFYYChISJyh5sSFBJA8vMgf0aNdGj2aBh2oFUZRnIRnnkgm2HpB8gGoCI1mhADI1Kkji6to9asyO76m+rsfnKc//N0xBkntBbg7DjTidK2W7bI7+7q9iCIDpGho2T6P6toku8J33TpZmaIR6my/WklFJtAXTe4qih5zJ0d1CpunBSdre/M79IUx6MVpmUjTMDCahkwsR5IijIlUZfjXQPn/UyrLo9S0bl0S6uBknSFaGewMsyD7mGVEbD1GTiJjVN1Db2v12pOmgQsSS2MHp0Eojgi1N+iFQeQcvGegbJwNAGWARwgkfzS//N0xBUiIxLqcGGGNQN+GgVoHjZM3LgPDAp+83g7aqYUoedJUVCplNhIlTUHPf76XcuEaCz+CyREmaYU3IdDwZ06kc3ChkURoDiBzGUKbMlDWBxR4EQV0MtiOMRHFFMlQmRHmwlTZkCrjYSYoPOi+o77Lj29fzzP78+uK3Zdbu1aKPe90eIBmdRroY6HAsEAIsbjIC1UftR0GR3w8QQMxjF6g4RgLssG//N0xCcgipLmUmDM3afEFmCkh/fUr5GMSKFJjP5mdmZkv4/aqbvKSVPgq8q+ztvmr2uXGs5098zM7Y1bvZma4Y46t2kprRZ2WE/AbVMpEbfzkLN+XvlL/78l27/2CviikWr5Jrjcb31VYkepp3U6iQj7ptuLjbbTr6yuyAAjhlQ4gFJPWCU5AIE48pniYs04WHi2Nk3XLHEJcscbvnL7r32LmZwSz4mh//N0xD8hyQLzHE5YMIJBP67VJmMTiAaeYoTkx4nHzjnjz95doRVXJFATmGAQs1yCCEL1PAqkHW5Bq0Pz6SbrFLFRzDp2eODjCrzeip49Di4+fgi11KqAATJwAEAIOVFEqkN05lci+MUmyfFKLcQlHtYrxcWFsjkiGbFVs9badEiApira02SMGyAjaU166cCIiylJs1C0oz+Tcmhr7jNbmNuwhgpJO/ym//N0xFIhUore7HpE9HMGH8rZjK3KY1F1y0m6rNRWUpVYu9Mwp0PDSER4ta1SJHWb9xJrdurAp6VBY8mBg+PaqmqABADCHqfTjFDWCMtx3x6luHVeRCDa3ttcwcPMoZMGBW0mRyQlVwDoHl0BCejAyTHkoIJbO1MWUQpxYULxi2lt/XOqYnagYTkFwCdUgkxwbHNjTDzKgHSkgKNIqSKmlwq8eHBgKESG//N0xGcg6VrZZBvSFMepLlBZqAYK1BGpCxcw1p5XikjhfQ40ZXgR76TNgEhcXUrghkJJtp0HufkiJRJ4QzAQ5YjNpD5a0a1QsZVTLJAJm9mbEWzT1Ow6bYdQsvDrzN4bZl1a1xMWjk9dkdvV826qjia34WqpVTACpEweUaCaRKHSZUitzAWJMFnrqxRegNHFVnc4MhdGzm3XomyLFjSiQChS3CClcY8e//N0xH4gcWrUrHsNKKCd1aWEIAQtJTDE3F7TqlZhX8NaRJ4czHxdjhZwHyVUktiUKlHBSWuPgKZrRbaT7UswroT9lbtX239X2/j+tWhZVzi9VcCbHmGhiVUcGPnElX53zpD/nL6PX9Az/vJm3/ozV7aW9kd5hGcpsKgZbE+93rwNfhjOyOa+SFff6s91bn/1/df7e5mWv5/FwABCjZDVyh6bGexqR+iF//N0xJch4VrR7HsMubKyA5H02PRxq675dtsrMdp/rrCILmyQFAKNx2kkpG3o4aUBwZSxZKdute/LAQYK0Ts5d/y8zEoyLiAO5nc/fRFKrMNQGQyPJmQgtJ5ECkJIxaassQpKBMuVS3PLMPLnWOaqZSHJUCpFEs5gCSkUOrlhY1S5Q5T0LYAAACalxZPVoclRGXg5Cla4pEY7UiSKGI0ICyvSSenokwHR//N0xKohsZ7R7HmLLFjsuA2HEkFQkGSOrSPc1AlfZ2rWNUnLENCly6nMz9rktwIYHg3mVP76sUqpV9ilYVaUrZS6IqIa9updWvtqnd/yzGObVl62eysn2lLQ1DPKqOVt/5WQpHsIpC5QVNjeaUfFxvvAQbcmRLDwdA9JpkXZLhihSKD6MZD4xIoN2zdlwfRNPBoJiULkAU7iuLjjioyG7IXIDjyNXQsx//N0xL4hw6LN9mGLEaS2MPH5hVBmYjzWq9D1JWLkbGHO72Ru7HnpI0NR20dWOqao+ITtVojXp7bUe6LMVVtNZnVts92n/2T5p1LJZLJRfV1vTT/dtjpQXLqeUk8cJimpzAEIAFTry6AONSpDx0R1RxFipxxU+nHyFsV2w0thWpPobIj5PBbyKRoGQvRdi6kEOCAN0ezGdZPW0gxWrkVZRlxcCzWlQ4Lg//N0xNIiw6bFT0xQADAEPL+LWer1jLbEVyHIY4GyLXAgD8IgNhhIUTOKwtipZtvYDPHaL2V6DHKvF/eJ5ERa0te1n1WB0yVvDt9oUXltMhsY3zOzPa2YawcQNaham0yQ3b+NE8SsVTyzISnqLpdvrpQ/XFwcaQqSSRdZzWDbEPEfFIlf7/cDVMt0Js3DjOojC1OasnmvB3jePX2q/3bEWmN5r6+PemqZ//N0xOI/hDKszZh4AfDk08rHf41TX1vriEz372FIxL+1a3TMz3EGJWUFp2VumpaC7DhjAJVhfE1PMs0BaqwT1dcxDrmrdgGMvM19tmfsHYA4DoL4K4SUJOSQ/BZUYQ8xXiNTKJYXFwuj4x0s60kG54qIbckE4zq42C/nseDcqHrC98kajm2l2fJYtFtDjgR9YkWz6XFr4tifDbGbFq7NAj6zvPtmure///N0xH8uCqqwBdh4Adf61jVd43vf///+vv/6r///uuKf/Gt2hUj4H2tb9+xx1vCgqLn//ReLeyOx3L8Huef+dOvk2i++i6pv/6SnJDN4+wMwWSF3DJSFiUTMVblJQ8/zDrFA979EkQgEmIxHICOCGtMYDU+Xlwf0yw+s6iUJWVtzRlxY4mwxgPimJNQJD+RTpo7TP6ntMbqgci6YHpKWHT279+3KblHU//N0xGEozBK0BMMG3DcBF5398sRf6fyLtvl+XLUzcvzYbVpVIBDH5kGbFRl4RFc0p+ZSsW2+R/8roZbTPO/6eXn0NeHKcuVzSmVNWuCPg9UlOSmnBA5tCmoEcvZlGDIAUFSdZw3YLAjIENYNzaXEY80m0Uz1aMAkMQbkARhFEsAHAbA3Bj6AetLaPNLjtMTSwpXprqHi5xmiAWVTkOjlk/tmd0obDSMq//N0xFgqS6KkBssE3SCWD0mozTrS9bN3p7BTGEhiqBOKdOj2mfVqI67t36UTKjpLdlzoq7syEdTMcuifs73p7F1K5WqxSXZDXQykKlaG4DrqlVnBr0mEirA4PUndrSpAkm7qUBYNFgwiRcFHZsDXoHTFkNDP8sUWdjOKfQCEjQEiSNBcBAbXGLf22E07qwcUanV9NNnsxxaSQx02c+713tM4iUX/lxHq//N0xEki8+a4FsmE3dofxgdwZ4sWinQ6ck6P9l0ZXIz3I33WmjHc6EV2L5Ep6EVanQ6T22TJRlPI2yv+f9vk2j2Ox0Z1PSx0EFLYKnd/x/YAZBkCpJZ7EFCICgaHMQvVI8y7WCKYS13lNJcmmxJWCy6jzQDMRB2YevqjQmKj8uL6wrXFxdomTnjyxUTXoCqPTBfSnI5WW2Pi6yemXOrCXVhikSVqERF0//N0xFg4TDbBnsMS/CjJo7jsepFR4684uhWSvWjwg2UGbgdJSmbLitZlp5byNtEmlq6SHMQP1yKaFRsiXZWtzfxWUIuWiyaw0rAmO4tcsg+vjoNIF00tMrPabZlJVLSNvpPMymzKWqrZHyjPPuZK8jCUfuf+68UHISQMiInBkRIyUiPkTZkVTFJyZ5V2s1NlR8l8Wni11RwHJd/AJsmSZilKMOJDQXBJ//N0xBEik57MNnmKvY7iQ5QxS0ciQRWgNADHYQT5KZVLRKsban1jo7Hs8n/vx6k1FMpALw1LxUaxOSIYQCSKRi/W4fMMFgKNUhhcreWjFp2ui1PJoir+jyqfXqdjyFkFpyossxnkudl33b9ERCMySM6DJStPXdXqrifOZndrdERJ0GE1W/aVkEG9G25LM1E5VpOE4/pBR6nI0cRhIU/Zos+YEY8KB6KZ//N0xCEis7LhlnmE3xKPsUAsCigs+XUFHzTq/2fM5W/v69a8ok+1X2/0spSY0Eo2njPm/flYGcCZZTs3KIVS19Uy0RVc/f3psxqTSpQhrjgjRkNV5WZi0SzFY6GbN6e1u87rvo61vBFDgxYVAVUCWiuhtrDf/5XQEa6XjkroWFMqAeLJ6bIcdQ9OiewTD5v7dhGZd58knyPeXiW1yjL1i4fN358SLvYa//N0xDEh067hlmGE/9rNu0lXfvO+c/ouifUTvzf//9Ot8jj56FU0PfVLdJZnoxLnIEBIxiO9rf+k8h3chAI4zjnFEZ3V+8Zp2kfRPR3sl0vK3W7W3sqCVOCciO4RHmc/NBf1lQGC03sdPu19uDBn/amXNS7QvL2oqDUnfaA5MUvyaDZQ5E/N0nIDws7EkMtHCiTmmNm4zPFNrb1m+to6IKmDEoXUuq6E//N0xEQhw6bATsGE+ECEkjTWa9p/390V/R1TaSx8+aUpNSgjOrNRqWy6SetHvoJOCUxyTKfdWpetaP/30Ivb1SrNN+KiyBcBU2shc0ZGxW8By1LyqseAEhWspaVS+wVSUMU7ReFqN1suZPxCGMnYp7cO9kQ2VKTa9N37XaFbuKn/1DKNl6h4Kx3oOs/Km/upedPTNubr7vesuqMkj2ddu97/zJQ5gRj2//N0xFggG560RsGE+LJdEXM1GnPrmXucstU331k//rvCnOAuMdxLma1CqbToogBmD7e/t3VKA2JSV49C5BILjoxsukwOq+puA7rNlDWYoAUgaWxafavKInjhxixJTogRFzGK8FNjbt77u/p2oxrOXEHygKC6a0p3bzUSQgY0iimraUoWh3Wh2osoSm1///86ucGZOnl0jSH5QuNtm3k+wJxO9SwUCwCH//N0xHIhYrKwTsGG9Dm/Xj506fqV7wbRUKMic/FUMpm6CADLzvsiEnKoEwi3KdAWMo6JNCBM+RAZmnOoLH4i2VGgzPygeNLDwmI1aR1GNwpLW52nGXv3d6qk9rX00UZMNzZLCMxDs16SUJ3eSrcnRhHGMq4f2t8VMCUbgSz4w7DwVMspTHzsxvcbQogilNPtfW46xyUnjHZLEgmdcWCLal7d9QklTjOV//N0xIcgWaKkJsMSpMqBygjBGPsBcxWxLh0kEY8l7Q23ibf0RqHqRha3F6bYZaOKTxrWfb6z42WfTIOUoheVMoRShCzTCknHtuWk0hIsqYddTjTfVjHxcY0zMlBMYOd9pcFQ08DB0DLkljdIcSh8cyDRo0Sad+VQQnxqRlkr4qVy7K0nnsiqBkabmwT7jaOo40JMBlDOL2DGFIG7h2ftH2rkFd/urrsa//N0xKAfqbakDsPMiLLcs6FrOcOnRgmFOk0c3JmzU/Bx0HpyX/IVkamrqZM/7Ujq9Jfaf0v//vb9VCPh1Wb1yK9XO04KQgal91IKiolWpITc+kcOEQqk8fN3du854BF3Uqokq4zLoJ6qCu05D6AJahiP670d1FLTkQM+rRVSjiHogmsRyxVgt9FviJZ89B46tTJKdJshSdpPr9jdIu6BBK0Ku6kzTkaT//N0xLwdYnqoTnsGdJXmL0OBoFGE7SiFsS1KF7iJdgsEQkucNrbKNQ8rBYa5oUwLvvZCItW5wdqqZ7gMRUFgyt1xpamrTEFNRTMuMTAwElrSm6SQsAaEFFCIkd6lGkPAu4AlDdU43DSVcZaYVYq2hqjKy8kaR9FU0OJLTeOqmHJze28+W01SM4ce5EhhqBQvCMVLbOHE3yiZaqGlT125KJKVS4Wlhd2z//N0xOEfgXKUBsMMpJjMQmsJgCGMSjZUvL+dVvv51DqMx5H2/9UqsOef30WTjAzGVY7fw5wr//XZf48oNm5X2tXmXeUSQSTU2MRR9EkOQyRdqfZNsdFDMgd5EueICPRKoz8Vc23E5BeocaeZk1eXRt3Kab7LckZLpJExJMc5K7pIijG5CStqeKARfk+EMae2/vuanmsNt4xUsdn2TkoPn49W2a7t87+8//N0xPUkKz6QTnmHLWYzaHytsZ770/pTlI6CKqtoLTp/c2JLnuw+q+ed54cpiwdEpBVSGxxcls50/y0mWrpaQJvEF8cl3Iq7/pVMQU1FBJm22LzEjRQg8UqOT/T0HZKBlUSsa5oHdiKQJnBXZqnh3OUvQGSEloVH2kRR0+JpLPOsLRQvVZWTWafIZsywTRnMvofwnVNNPf51P+rV0DFQzKCxmowKDa5p//N0xP8oE+KAVsGHOVRoQqnVP//+WM2qGHc6LrKDE6p9LiQTMsymWtve1GrQyOQRjT48slhydsCaxSYb07EuDbmgBKoOZdkBFnCsYqCdQBBCopa0xSAM1K0hnNW27PymKOOtJjokoiKOLyqAPxLWGQ7IBsU1xAbOpOmVDpojViVh/sRTcBsPx5CdOKzGxy+XkTx0Wiyzzmnkx1YetV1lqBctwlXO1pZM//N0xPUkCvJwBsJG9HtVEDiCcKJSMNaIypeZLGHOi0gKyGBAmdYp/5PvvSro2dzJ8XtaALyVwSBY+BCcwOGxKTcwqgq49X/y4vewjQb4KZeH6Uoux1pYmglSSLUJxgIeuWA/legDrVrW5RGJVIYaTjMozhpHnZrRzy/XI0yd48KAkfF2Ij5MdWPTYNW9I2hHisElyKcLmey08rGysE8aXZbcctGdvzvN//N0xP8oquZcAssG3MWj3q5HJWXnLJMvIbNvbyV0eI6ZtF8qG4ZsUN+3pyqYI1GhkNlTREeGr4UqQqXP0g4qWcgjf60maklWEZgjpXhM3ReC81AUb35dSH2soiJUu6u1l0an60HQ8y6Tw6hsu5TJMKmVGxFK1rLEVYX+WnqRO+tUMSmTkouAxAFIhhUEwFgHA1CI8PgR5AHoKh3HEuvHBeEoSiQYlcmk//N0xPcms1JcBHpHNJTkrVmvu9HGhur41piOIQni7xyJFA1kiUJYZQoeRyXyzWtX6MzZJIklldKu+FmabN/1/OV/DkQmezeKp0Wb+cNmSKLkiVy2HkUbyiR3rmoIreqewEvsv/YqTEFNRTMuMTAwqqqqqqqqRgBbjfqlVjxMXICYKmk6YGFCULNARLaxJFKwALIXcrMYuiXnlUDOeRMvKNmeTwbSlNbk//N0xPctCxo8AMMNMGch5xs6XJA0eRxI0FD6jzGGVKcGgMPYDvYFGnQ0PJPi56xNrFDXOdWVcdXLMRI//8nfbVsN36IB9F2YCiJMBMJIXIeT1YQgvTOT0/tlKpWRi8JlUSvXYmRCxZQyQbooAAgBi2nMaryWdCUORquXpkvmpyvMUbhmtgVr0uGSpK6eHx8qMtWmKRfWjay7bTz9ePkztVR8rq6MHWMD//N0xM4acYZY1kmGfJ0COlMGpXXaAQ7TZyuJIgysh/CLMji/ObeduJvO2c/5DlOHsp9hnv1IfnDFEPjFOt1LjpVw5YSeHYlh36oAtR4AoWu11drYFBmdM5dV0oHfm00l+FAh1PUxaqdLxBPSUdgJAKYCM2w8deCwGh5EUxYe1gSl5NgqyYrnkoTMbgKDDhQ7NIlBUXDkTiW4CkW0SAUeiRBkyIKE1hKH//N0xP8oM0IoBHsHFpk3PVrRSw642X5uPkmzWtpFVNuzjy/01ZHPVUl5b1M+WameHyZrWLwSgodBQGSIbEQVM0grbIxVg1bvmlD/XYAAUEoXgyOokoPUPZqw9pHm7t1O3NiLbB727WPOpXDpmHW1tcVw1GtQiJRvFUn5OEHoSxtzyUiZZWkueJsRgGbWuVIpp4JETi4sJ7UcsjDqx8/dkt80WpKWuvXb//N0xPknKsIQBMMMtvntVPjo6bubPeWfcruj//9x23vXwBCwy1baPYk8LzEiJVtp2nJTRuetrW2crWzW15ZbFLZJ0arXKXkz8abf6qqqqgIGjpZZHIyYKGBg0PrBQQMGllihgoMI6OR//9iyWWeoYMDCOm5DBA2486uOSsQS6kbgZOiSKgtE0kHbELSUJgnCcUPqYemKGo9cKUUNR6uvie6tWmYn4mJm//N0xPcnW93YJlpNab//4mPUokkY6TElDRqPExLEkjJiWJEIJQlDgXMHmiwciQY6TClDSEv2mBoyH/4VhgkNP8WF2frFOqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//N0xPQkk4l0ABsRhKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",videgrille:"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"},sonsV={},finV=0;
function chargerVoix(){for(let k in VOIX){let b=atob(VOIX[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);try{Ee.decodeAudioData(u.buffer,d=>{sonsV[k]=d},()=>{})}catch{}}}
function crier(k,d=0,haut=1){if(!Mt()||!X.r.voix||!sonsV[k])return;let t=Ee.currentTime+d;if(finV>t+.55)return;t=Math.max(t,finV);let q=Ee.createBufferSource(),g=Ee.createGain();q.buffer=sonsV[k];q.playbackRate.value=haut;g.gain.value=1.05;q.connect(g).connect(Xo);q.start(t);finV=t+Math.min(.8,q.buffer.duration*.8);let m=Ic.m*.6;On.gain.setTargetAtTime(m*.35,t,.03);On.gain.setTargetAtTime(m,t+.75,.2)}
function crepite(n){if(!Mt())return;let e=Ee.currentTime;st(e,.03+n*.012,.012+Math.random()*.02,"bandpass",900+Math.random()*3200,{q:2.5})}
function embrase(n){if(!Mt())return;let e=Ee.currentTime;st(e,.34+n*.04,.55,"bandpass",240,{vers:2200+n*500,q:.8,a:.09,r:.45});st(e+.08,.3,.7,"lowpass",1400,{vers:180,a:.05});De("sine",70+n*8,e,.5,.4,{vers:34});for(let i=0;i<4+n;i++)Qn(jn(n+i*2),e+.1+i*.04,.13)}
function eteint(){if(!Mt())return;let e=Ee.currentTime;st(e,.24,.7,"highpass",5200,{vers:1800,a:.02,r:.3});De("sine",300,e,.12,.4,{vers:70})}
Feu.surNiveau=(n,av)=>{if(n>av&&n>1)embrase(n);else if(av>1&&n<2)eteint()};
var rm=[{id:"lignes",t:n=>`Efface ${n} lignes`,n:[25,40]},{id:"pieces",t:n=>`Pose ${n} pi\xE8ces`,n:[60,90]},{id:"double",t:n=>`Efface 2 lignes d\u2019un coup, ${n} fois`,n:[4,6]}],om=[{id:"triple",t:n=>n>1?`Efface 3 lignes d\u2019un coup, ${n} fois`:"Efface 3 lignes d\u2019un coup",n:[1,2]},{id:"combo",t:n=>`Atteins le multiplicateur \xD7${n+1}`,n:[5,7]},{id:"score",t:n=>`Marque ${n.toLocaleString("fr-FR")} points en une partie`,n:[900,1500]},{id:"defi",t:()=>"Va au bout du d\xE9fi du jour",n:[1]},{id:"niveau",t:()=>"R\xE9ussis un niveau d\u2019aventure",n:[1]}],am=[{id:"pouvoirs",t:n=>`Utilise ${n} pouvoirs en Magie`,n:[4,6]},{id:"speciaux",t:n=>`D\xE9clenche ${n} blocs sp\xE9ciaux`,n:[6,10]},{id:"fievre",t:()=>"D\xE9clenche une Fi\xE8vre en Magie",n:[1]}],w1=[...rm,...om,...am],vf=n=>w1.find(e=>e.id===n.id).t(n.n);function cm(n){let e=hc(n*7+3);for(let t=0;t<5;t++)e();return[rm,om,am].map(t=>{let i=t[Math.floor(e()*t.length)];return{id:i.id,n:i.n[Math.floor(e()*i.n.length)],p:0}})}var lm=["combo","score"];var Me=n=>document.querySelector(n),T1=Me("#app"),xm="silmo-1",X={v:2,cles:3,cadeau:0,parties:[],tot:{},rec:{},niveau:1,defi:{},chaleur:Array(64).fill(0),mondeMax:0,vu:!1,magieVue:!1,enCours:null,etoiles:0,mis:null,courbes:{},mode:"classique",matiere:0,eclat:0,r:{sons:.9,musique:.5,voix:!0,vibre:!0,reduits:!1,style:-1}};try{let n=JSON.parse(localStorage.getItem(xm)||"null");if(n){if(Object.assign(X,n,{r:{...X.r,...n.r}}),!n.v){let e=X.r.style;X.r.style=e<0?-1:[8,1,4,2,5,9,7][e],X.r.style<en&&X.r.style>X.mondeMax&&(X.r.style=-1)}X.v=2}}catch{}var sb_co=null,sb_bdd=()=>sb_co||(sb_co=new Promise((o,n)=>{let q=indexedDB.open("silmoblast",1);q.onupgradeneeded=()=>q.result.createObjectStore("s");q.onsuccess=()=>{sb_db=q.result;o(q.result)};q.onerror=n})),sb_db=null,
sb_put=d=>{d.transaction("s","readwrite").objectStore("s").put(JSON.stringify(X),"x")},sb_double=()=>{try{if(sb_db)return sb_put(sb_db)}catch{sb_co=sb_db=null}sb_bdd().then(d=>d.transaction("s","readwrite").objectStore("s").put(JSON.stringify(X),"x")).catch(()=>{})},sb_minD=0,tard=!1,sb_joue=n=>!!n&&(n.vu||n.parties?.length||n.enCours),
appliquer=n=>{Object.assign(X,n,{r:{...X.r,...n.r}})},
restaurer=()=>sb_joue(X)?(sb_double(),Promise.resolve()):Promise.race([sb_bdd().then(d=>new Promise(o=>{let q=d.transaction("s").objectStore("s").get("x");q.onsuccess=()=>o(q.result);q.onerror=()=>o()})).then(t=>{let n=t&&JSON.parse(t);if(!tard&&sb_joue(n)){appliquer(n);Sn()}}).catch(()=>{}),new Promise(o=>setTimeout(()=>{tard=!0;o()},2500))]);
navigator.storage?.persist?.().catch(()=>{});
var Sn=()=>{try{localStorage.setItem(xm,JSON.stringify(X))}catch{}clearTimeout(sb_minD);sb_minD=setTimeout(sb_double,400)},at=n=>Math.round(n).toLocaleString("fr-FR"),wn=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()},vm='<input type="checkbox" switch tabindex="-1" aria-hidden="true">',ht=(n,e,t,i="")=>`<label class="b ${e}" role="button" tabindex="0" data-a="${n}" ${i}>${vm}${t}</label>`,Cf='<svg class="cle" viewBox="0 0 24 24"><path fill="#ffc22e" stroke="#b86a00" stroke-width="1.4" stroke-linejoin="round" d="M8 2.500a6 6 0 0 1 5.700 7.900l7.800 7.800v3.300h-4v-2.500h-2.500v-2.500L12.500 14A6 6 0 1 1 8 2.500zM7 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',_f={rec:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M6 3h12v3h3v3a4 4 0 0 1-4 4 5 5 0 0 1-3.5 2.8V18H17v3H7v-3h3.500v-2.200A5 5 0 0 1 7 13a4 4 0 0 1-4-4V6h3z"/></svg>',stats:'<svg viewBox="0 0 24 24" fill="#fff"><rect x="3" y="12" width="4.500" height="9" rx="1.500"/><rect x="9.750" y="4" width="4.500" height="17" rx="1.500"/><rect x="16.500" y="8" width="4.500" height="13" rx="1.500"/></svg>',menu:'<svg viewBox="0 0 24 24" fill="#fff"><rect x="5" y="4" width="5" height="16" rx="2"/><rect x="14" y="4" width="5" height="16" rx="2"/></svg>'};T1.insertAdjacentHTML("beforeend",`<div id="hud" class="off"><div id="haut"><div id="rec">${_f.rec}<div><span></span><em></em></div></div>${ht("stats","rond",_f.stats,'aria-label="Statistiques"')}${ht("pause","rond",_f.menu,'aria-label="Pause"')}</div><div id="centre"><div id="score"></div><div id="prog"><span></span><div><u></u></div><span></span></div></div><div id="combo"><big>\xD71</big><p><i></i><i></i><i></i></p></div><div id="pouv" hidden><div id="jauge"><u></u></div>${ht("po:marteau","pv",'<svg viewBox="0 0 24 24"><path d="M4 4h12l4 4v3H9V9H4z" fill="#fff"/><rect x="10.500" y="11" width="4" height="11" rx="1.500" fill="#ffd9a0"/></svg><b>'+dn.marteau+"</b>",'aria-label="Marteau : casse une case"')}${ht("po:rotation","pv",'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M19 12a7 7 0 1 1-2.500-5.400M17 2v5h-5"/></svg><b>'+dn.rotation+"</b>",'aria-label="Rotation : tourne une pi\xE8ce"')}${ht("po:echange","pv",'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg><b>'+dn.echange+"</b>",'aria-label="\xC9change : trois nouvelles pi\xE8ces"')}</div><div id="prises">${'<input type="checkbox" switch aria-label="Pi\xE8ce">'.repeat(3)}</div></div><div id="vol"></div><div id="ecrans"></div><label id="hap"><input type="checkbox" switch tabindex="-1" aria-hidden="true"></label>`);var E1={prise:8,tic:4,pose:14,l1:[18,30,24],l2:[24,28,30,28,40],l3:[30,25,40,25,60,25,80],monde:[20,40,30,40,40,40,90],refus:[10,40,10],fin:[80,60,140]},sn=n=>{if(X.r.vibre){if(navigator.vibrate)try{navigator.vibrate(E1[n])}catch{}else if(n!=="tic"){let e=n==="l3"||n==="monde"?3:n==="l2"?2:1;for(let t=0;t<e;t++)setTimeout(()=>Me("#hap").click(),t*70)}}},_m=0,kc=0;function hs(n,e=!1){_m=n;let t=String(Math.round(n)),i=Me("#score");for(;i.children.length<t.length;)i.insertAdjacentHTML("afterbegin","<i><b>"+[0,1,2,3,4,5,6,7,8,9].map(s=>`<span>${s}</span>`).join("")+"</b></i>");for(;i.children.length>t.length;)i.firstChild.remove();[...t].forEach((s,r)=>{let o=i.children[r].firstChild;o.style.transitionDuration=e?"0s":"",o.style.transform=`translateY(${-1.1*+s}em)`}),Feu.score(n,e),i.style.fontSize=(t.length<5?64:t.length<6?54:t.length<7?46:40)*(us<700?.82:1)+"px",i.setAttribute("aria-label",t)}var Vc=(n,e)=>{n.classList.remove(e),n.offsetWidth,n.classList.add(e)},Q=null,Hs=null,zt=!1,fs=0,Xs=1,us=1,os={},ln=0,fi=0,Ni=!1,yf=0,Gc=!1,ei=0,Oc=0,ds="",Jr=null,Bc=0,Zo=0,Xc=n=>X.r.style>=0?X.r.style:n%en;function Qo(n,e=!0){let t=Xc(n);jh(t),(Q||!sb_mV)&&musique(t),document.documentElement.style.setProperty("--acc",xt[t].accent),document.documentElement.style.setProperty("--fond",xt[t].plateau),document.documentElement.style.setProperty("--nuit",xt[t].plateau),document.documentElement.style.setProperty("--puits",xt[t].puits),document.documentElement.style.setProperty("--cadre",xt[t].cadre),Me("meta[name=theme-color]")?.setAttribute("content",xt[t].fond),e?kh(t,X.r.style>=0?0:Math.floor(n/en)):Tc(t)}function Ys(){if(!Q)return;let n=X.rec[Q.mode]||0;A1();let e=Me("#pouv");e.hidden=Q.mode!=="magie",e.hidden||(Me("#jauge u").style.width=Q.jauge+"%",e.querySelectorAll(".pv").forEach(l=>{let u=l.dataset.a.slice(3);l.classList.toggle("pret",Q.jauge>=dn[u]),l.classList.toggle("actif",ds===u)})),Me("#rec span").textContent=Q.mode==="classique"||Q.mode==="magie"?at(Math.max(n,Q.score)):Q.mode==="defi"?"Aujourd\u2019hui "+at(Math.max(X.defi[wn()]||0,Q.score)):"Niveau "+Q.niveau;let t=Me("#prog"),i="",s="",r=0;if(Q.mode==="classique"||Q.mode==="magie"){let l=cc(Q.score);r=(Q.score-Co(l))/(Co(l+1)-Co(l)),i=xt[l%en].nom,s=xt[(l+1)%en].nom}else Q.mode==="defi"?(r=Q.posees/Po,s=Po-Q.posees+" pi\xE8ces"):(r=Q.gemmes/Q.but,s=Math.min(Q.gemmes,Q.but)+" / "+Q.but+" gemmes");ei<=0&&(t.children[0].textContent=i,t.children[2].textContent=s,t.classList.remove("fv"),Me("#prog u").style.width=Math.min(100,r*100)+"%");let o=Me("#combo"),a=Q.combo>=2;o.classList.toggle("on",a),a&&(Me("#combo big").textContent="\xD7"+Q.combo),o.dataset.n=Q.combo>=15?5:Q.combo>=10?4:Q.combo>=8?3:Q.combo>=5?2:Q.combo>=3?1:0,[...Me("#combo p").children].forEach((l,u)=>l.classList.toggle("o",u<3-Q.rates));Feu.combo(Q.combo,ei>0);let c=Math.min(1,Math.max(0,Q.combo-1)/7);Go(c),$o(c)}function A1(){let n=Me("#rec em"),e=X.courbes[Q.mode],t=Q.posees;if(!e||!t||Q.mode==="defi"||Q.mode==="aventure"){n.textContent="";return}if(t>e.length){n.textContent="in\xE9dit",n.className="av";return}let i=Q.score-e[t-1];n.textContent=(i>=0?"+":"\u2212")+at(Math.abs(i)),n.className=i>=0?"av":"re"}function Rf(){return(!X.mis||X.mis.j!==wn())&&(X.mis={j:wn(),l:cm(wn())}),X.mis.l}function Bn(n,e=1){if(!ln){for(let t of Rf())if(t.id===n&&t.p<t.n&&(t.p=lm.includes(n)?Math.max(t.p,Math.min(t.n,e)):Math.min(t.n,t.p+e),t.p>=t.n)){let i=X.etoiles;X.etoiles++,X.cles++,Sn();let s=[...Pr.map(r=>["Blocs ",r]),...Lr.map(r=>["Explosion ",r])].find(([,r])=>r.prix===i+1);setTimeout(()=>{df(),qs(`<div class="gain"><i>\u2605</i><span>Mission r\xE9ussie<b>${vf(t)}</b>${s?`<small>D\xE9bloqu\xE9 : ${s[1].nom}</small>`:""}<small>+1 \xE9toile, +1 cl\xE9</small></span></div>`,3400)},1500)}}}function Sf(n,e=0){X.cles++,Sn(),setTimeout(()=>{Fc(),sn("pose"),qs(`<div class="gain">${Cf}<span>+1 cl\xE9<b>${n}</b></span></div>`,3400);let t=Me("#cles b");t&&(t.textContent=X.cles)},e)}function ea(n){Q&&(ei=n?10:0,Q.fievre=n&&Q.mode==="magie",Ge.fc=n?1:0,Yo(n),Feu.combo(Q.combo,n),n?(Bn(Q.mode==="magie"?"fievre":""),Yr("Fi\xE8vre !",qt(0,3)[1],"#ffd23f"),sn("l3"),ui(0,0,1.6),Me("#prog").classList.add("fv"),Me("#prog").children[0].textContent="Fi\xE8vre",Me("#prog").children[2].textContent=Q.mode==="magie"?"points \xD72":""):Ys())}var jo=()=>Gt.forEach((n,e)=>n.r=Q&&Q.bac[e]&&!Q.peut(e)?1:0);function If(n,e=!0){Xh(),gn.forEach((t,i)=>{t.k=n.b[i],t.g=n.gem[i],t.vire=9,t.ne=-9}),e&&(ss(n.bac),jo())}function ps(){Q&&!ln&&!Q.fini&&(Q.duree+=(performance.now()-fi)/1e3,fi=performance.now(),X.enCours=Q.etat(),Sn())}function Ui(n){Hs=null,Q=n,ei=0,Oc=0,ds="",Ge.vise=!1,Ge.fc=0,Yo(!1),Jr=null,ln||(X.mode=n.mode),Ni=Gc=!1,zt=!1,fi=performance.now(),Me("#ecrans").innerHTML="",Me("#hud").classList.remove("off"),Ge.cible=0,Ge.blocs=n.blocs||0,sb_badge(!1),jr(),fs=n.mode==="classique"||n.mode==="magie"?cc(n.score):n.mode==="defi"?wn()%en:(n.niveau-1)%en,Qo(fs,!1),If(n),hs(n.score,!0),kc=n.score,Ys(),ln||(ps(),n.bloque()&&!n.secours()&&(zt=!0,setTimeout(Df,700)),n.offre&&setTimeout(()=>{Q===n&&n.offre&&sb_possible(n.b,n.bac.filter(Boolean).map(q=>q.f))&&sb_badge(!0)},500),n.mode==="magie"&&!X.magieVue&&I1())}var $r=n=>new li(n,X.rec[n]||0,n==="aventure"?X.niveau:1,n==="defi"?wn():void 0),wf=Me("#vol"),qs=(n,e)=>{wf.insertAdjacentHTML("beforeend",n);let t=wf.lastElementChild;return setTimeout(()=>t.remove(),e),t},Yr=(n,e,t)=>{let i=Math.min(52,(Xs-30)/n.length*1.22);qs(`<div class="mot" style="top:${e}px;font-size:${i}px;--c:${t}">${[...n].map((s,r)=>`<span style="--i:${r}">${s===" "?"&nbsp;":s}</span>`).join("")}</div>`,1800)},um=[3,5,8,10,15],C1=["","","Super !","Strike !","Amazing !","\xC9norme !","Silmoblast !"],sb_cC=["","","super","strike","amazing","enorme","silmoblast"],
sb_cT=["","","#ffb800","#ff4a1c","#ff1a9c","#7d2cf5","#1597ff"],sb_cH=["","","#fff8c0","#ffe04a","#ffd0f4","#f1d2ff","#e8ffff"],
sb_mP=["Encha\xEEnement !","En feu !","Incredible !","Unstoppable !","L\xE9gendaire !"],sb_mC=["enchainement","enfeu","incredible","unstoppable","legendaire"],sb_mT=["#ff7600","#ff2424","#ff1a9c","#7d2cf5","#1597ff"],sb_mH=["#fff36b","#ffe04a","#ffd0f4","#f1d2ff","#e8ffff"],
sb_Cri=(n,e,c,h)=>{let i=Math.min(58,(Xs-44)/n.length*1.24);qs(`<div class="cri" style="top:${e}px;font-size:${i}px;--c:${c};--h:${h}">${[...n].map((s,r)=>s===" "?" ":`<span data-l="${s}" style="--i:${r}"><b>${s}</b></span>`).join("")}</div>`,1500)};function ym(n,e,t){let i=Q,s=i.bac[n],r=dt[s.f],o=i.poser(n,e,t),a=e+(r.l-1)/2-3.5,c=3.5-t-(r.h-1)/2;if(!ln)for(let u of o.cases)X.chaleur[u]++;Ec(o.cases,s.k,s.g,1.1,s.t||1),Gt[n].p=null,Gt[n].q=null,ef(r.n),setTimeout(()=>Di(a,c,.1+r.n*.022),85),Vs(.04+r.n*.008),sn("pose");let l=kc;if(kc=i.score,o.n){let u=Ht.reduits?0:o.n>3?.75:o.n>2?.45:0,h=.13+u*.22,f=.13+u;u&&(Bh(f,a,c),cf(u));let d=o.eff.map((x,I)=>({c:x,k:o.cols[I],e:o.etages[I],d:Math.hypot(Wt(x)-a,Xt(x)-c)+o.etages[I]*7})).sort((x,I)=>x.d-I.d),g=Math.max(.018,.038-o.n*.004),v=new Map;d.forEach((x,I)=>{let O=I*g+x.e*.1;v.set(x.c,O),Ho(x.c,x.k,h+O,gn[x.c].g),Lc(I,o.combo,f+.1+O,o.eff.length)}),bm(o,v,h,f,i),o.L.forEach(x=>Wr(!0,x,s.k,h-.02)),o.C.forEach(x=>Wr(!1,x,s.k,h-.02)),setTimeout(()=>{tf(o.n,o.combo),Feu.coup(o.n),ui(a,c,.6+o.n*.35),Di(a,c,.22+o.n*.08),Vs(.1+o.n*.11+Math.min(.25,o.combo*.02)),Vh(.012+o.n*.014),Gs(s.k,.05+o.n*.05),o.n>1&&(Gh(.05+o.n*.03),Hh(o.n*.35)),sn(o.n>2?"l3":o.n>1?"l2":"l1")},f*1e3);let[m,p]=P1(),E=Math.min(d.length,Ht.reduits?5:16),S=o.pts-r.n;hs(l+r.n);let _=0,T=i.score;for(let x=0;x<E;x++){let I=d[Math.floor(x*d.length/E)];Wh(Wt(I.c),Xt(I.c),I.k,m,p,f+.12+x*.035,()=>{_++,Q===i&&hs(_===E?T:l+r.n+S*_/E),Vc(Me("#score"),"pop"),nf(_)})}let[M,A]=qt(a,c),R=qs(`<div class="pts" style="left:${Math.max(70,Math.min(Xs-70,M))}px;top:${A}px;font-size:${Math.min(56,28+o.n*6+o.combo)}px">+${at(o.pts)}${o.combo>1?`<small>${at(o.pl/o.combo/(i.fievre?2:1))} \xD7 ${o.combo}${i.fievre?" \xD7 2":""}</small>`:""}</div>`,1200);R.style.animationDelay=f+.03+"s";let y=qt(0,2.1)[1];if(o.n>1&&setTimeout(()=>{let z=Math.min(6,o.n);sb_Cri(C1[z],y,sb_cT[z],sb_cH[z]),crier(sb_cC[z],0,1+Math.min(.12,(o.combo-1)*.012))},100+f*1e3),um.includes(o.combo)&&setTimeout(()=>{if(Q===i){mf(o.combo);let z=um.indexOf(o.combo);sb_Cri(sb_mP[z],qt(0,o.n>1?-.6:1.6)[1],sb_mT[z],sb_mH[z]),crier(sb_mC[z]),ui(0,0,.8),Gs(0,.12);for(let x=0;x<44;x++)hi((Math.random()-.5)*8,4.4,.5,1+x%7,{f:3,vy:2,s:.18,d:1.3})}},320+f*1e3),o.combo>1&&Vc(Me("#combo"),"saut"),o.gm)for(let x=0;x<Math.min(6,o.gm);x++)sf(x);o.vide&&sb_fete(i,o.pts)}else hs(i.score),o.perdu&&af();if(!ln&&(o.offre?setTimeout(()=>{Q===i&&sb_annonce(i,o.ote)},o.vide?2700:o.n?520:260):(!i.offre||!sb_possible(i.b,i.bac.filter(Boolean).map(q=>q.f)))&&sb_badge(!1)),Ys(),o.neuf?setTimeout(()=>{Q===i&&(ss(i.bac),jo())},o.n?430:240):jo(),!ln){if(Bn("pieces"),o.n){Bn("lignes",o.n),o.n>1&&Bn("double"),o.n>2&&Bn("triple"),Bn("combo",o.combo-1);let h=o.bombes.length+o.arcs.length+o.fele.length;h&&Bn("speciaux",h)}Bn("score",i.score),i.mode!=="defi"&&Math.floor(i.score/2e3)>Math.floor((i.score-o.pts)/2e3)&&Sf(at(Math.floor(i.score/2e3)*2e3)+" points",1300);let u=o.combo-1;u<1&&(Oc=0),o.n&&u>=7+Oc&&ei<=0&&(Oc=u-2,setTimeout(()=>Q===i&&!i.fini&&ea(!0),700))}if(ln)return U1(o.n);if(i.mode==="classique"||i.mode==="magie"){!Gc&&X.rec[i.mode]&&i.score>X.rec[i.mode]&&(Gc=!0,Sf("Record battu",2600),setTimeout(()=>{Uc(),Yr("Record battu",qt(0,-1)[1],"#ffd23f");for(let h=0;h<120;h++)hi((Math.random()-.5)*8,6,.5,1+h%7,{f:2,vy:1,s:.18,d:2.2,g:6})},900));let u=cc(i.score);u>fs&&(fs=u,X.mondeMax=Math.max(X.mondeMax,Math.min(6,u)),setTimeout(()=>{Q===i&&X.r.style<0&&(Qo(u),rf(),sn("monde"),qs(`<div class="lieu">Nouveau monde<b>${xt[u%en].nom}</b></div>`,2400))},o.n?1e3:300))}i.fini?(zt=!0,setTimeout(()=>Cm(!0),1100)):o.bloque?(zt=!0,setTimeout(Df,o.n?1100:650)):(ps(),o.coince&&setTimeout(()=>Q===i&&qc("Bloqu\xE9 ? Utilise un pouvoir"),700))}function bm(n,e,t,i,s){for(let r of n.bombes){let o=e.get(r.q)||0;Nc(i+o),setTimeout(()=>{ui(Wt(r.q),Xt(r.q),1.5),Di(Wt(r.q),Xt(r.q),.5),Vs(.4),Gs(0,.18);for(let a=0;a<22;a++)hi(Wt(r.q),Xt(r.q),.5,a%2?5:2,{f:9,s:.24});sn("l2")},(i+o)*1e3)}for(let r of n.arcs){let o=e.get(r.q)||0;lf(i+o),r.l.forEach((a,c)=>zh(r.q,a,1,t+o+c*.012))}n.fele.forEach((r,o)=>{uf(i+.05+o*.05),setTimeout(()=>{if(Q===s){gn[r].g=0,Di(Wt(r),Xt(r),.2);for(let a=0;a<9;a++)hi(Wt(r),Xt(r),.7,6,{f:4,s:.16,l:2})}},i*1e3+o*50)})}var qc=n=>(Me("#astuce")?.remove(),qs(`<div id="astuce" style="top:${qt(0,-4.6)[1]-54}px"><span>${n}</span></div>`,4200));function Zr(n){ds=n,Ge.vise=n==="marteau",Ys(),n?qc(n==="marteau"?"Touche le bloc \xE0 casser":"Touche la pi\xE8ce \xE0 tourner"):Me("#astuce")?.remove()}function Pf(){let n=Q;Bn("pouvoirs"),jo(),Ys(),n.bloque()&&!n.secours()?(zt=!0,setTimeout(Df,900)):ps()}function R1(n){if(!(!Q||zt||cn)){if(ds===n)return Zr("");if(Q.jauge<dn[n]){rs(),Vc(Me("#jauge"),"non"),qc("Efface des lignes pour remplir la jauge");return}n==="echange"?(Zr(""),Q.echange(),hf(),ss(Q.bac),Pf()):Zr(n)}}function Mm(n){let e=Q,t=e.marteau(n);if(!t){rs();return}Zr("");let i=new Map;Nc(),ui(Wt(n),Xt(n),.9),Vs(.3),Di(Wt(n),Xt(n),.35),sn("l2"),t.eff.forEach((s,r)=>{i.set(s,t.etages[r]*.1+r*.02),Ho(s,t.cols[r],i.get(s),gn[s].g),Lc(r,1,.05+i.get(s),t.eff.length)}),bm(t,i,0,0,e),kc=e.score,hs(e.score),Pf()}Me("canvas").addEventListener("pointerdown",n=>{if(Q&&ds==="marteau"&&!zt){let[e,t]=Hr(n.clientX,n.clientY,.4),i=Math.round(e+3.5),s=Math.round(3.5-t);i>=0&&s>=0&&i<8&&s<8&&Mm(s*8+i)}else!Q&&Me("#menu")&&(qr(),n.clientY<us*.3&&(Ge.lp=performance.now()/1e3))});function I1(){X.magieVue=!0,Sn(),di(`<div class="panneau"><h2>Mode Magie</h2><div class="regle"><img src="${Ws.bombe}" alt=""><p><b>Bombe</b>Souffle les cases autour d\u2019elle.</p></div><div class="regle"><img src="${Ws.arc}" alt=""><p><b>Arc-en-ciel</b>Efface tous les blocs de sa couleur.</p></div><div class="regle"><img src="${Ws.glace}" alt=""><p><b>Glace</b>Se casse en deux fois.</p></div><p style="margin-top:8px">Tes lignes remplissent la jauge des pouvoirs : marteau, rotation d\u2019une pi\xE8ce, ou \xE9change des trois. \xC0 \xD78, la Fi\xE8vre double tes points pendant dix secondes.</p><div class="fp">${ht("fermer","prim","C\u2019est parti")}</div></div>`),cs=()=>{zn.innerHTML="",fi=performance.now()}}var P1=()=>{let n=Me("#score").getBoundingClientRect();return[n.left+n.width/2,n.top+n.height/2]},cn=null,Tf="",Sm=Me("#prises");function wm(n){if(!cn||n.pointerId!==cn.id||!Q)return;let e=dt[cn.p.f],t=n.clientY;cn.doigt&&(t=cn.y0+(t-cn.y0)*1.18);let[i,s]=Hr(n.clientX,t,1.15);tt.x=i,tt.y=s+(cn.doigt?1.55+e.h/2:0);let[r,o]=qt(tt.x,tt.y,1.15),[a,c]=Hr(r,o,.3),l=a+3.5-(e.l-1)/2,u=3.5-c-(e.h-1)/2,h=null;if(l>-1.2&&u>-1.2&&l<8.7-e.l+.5&&u<8.7-e.h+.5)for(let d=-1;d<2;d++)for(let g=-1;g<2;g++){let v=Math.round(l)+d,m=Math.round(u)+g,p=Math.hypot(v-l,m-u);p<.95&&Io(Q.b,cn.p.f,v,m)&&(!h||p<h.q)&&(h={x:v,y:m,q:p})}let f=h?h.x+","+h.y:"";if(tt.ok=!!h,h&&(tt.cx=h.x,tt.cy=h.y),f!==Tf&&(Tf=f,tt.aura=new Set,h)){Pc(),sn("tic");let d=Q.b.slice();for(let[m,p]of e.c)d[(h.y+p)*8+h.x+m]=1;let{L:g,C:v}=Ro(d);tt.aura=fc(g,v)}}Sm.addEventListener("pointerdown",n=>{if(qr(),!Q||zt||cn||Me("#ecrans").children.length)return;let e=Math.min(2,Math.floor(n.clientX/Xs*3)),t=Q.bac[e];if(t){if(ds==="rotation"){Q.rotation(e)?(Gt[e].p=Q.bac[e],Gt[e].a=Math.PI/2,ff(),sn("pose"),Zr(""),Pf()):(rs(),qc("Cette pi\xE8ce est la m\xEAme dans tous les sens"));return}ds&&Zr(""),cn={id:n.pointerId,i:e,p:t,doigt:n.pointerType!=="mouse",y0:n.clientY},tt.i=e,tt.k=t.k,Tf="",Qh(),sn("prise"),wm(n),Me("#main")?.remove()}});addEventListener("pointermove",wm);var Tm=n=>{if(!cn||n.pointerId!==cn.id)return;let e=cn;cn=null;let t=tt.ok&&n.type==="pointerup",i=tt.cx,s=tt.cy;tt.i=-1,tt.ok=!1,tt.aura=new Set,t&&Q&&!(ln&&!D1(i,s))?ym(e.i,i,s):(rs(),ln&&Em())};addEventListener("pointerup",Tm);addEventListener("pointercancel",Tm);var L1='<svg id="main" viewBox="0 0 48 48"><path d="M18 5a4 4 0 0 1 8 0v14l2-.500a4 4 0 0 1 5 1 4 4 0 0 1 5 2 4 4 0 0 1 5 4v7c0 8-5 13-13 13h-3c-5 0-8-2-11-6L7 28c-2-3 1-7 5-5l6 5z" fill="#fff" stroke="#2a1430" stroke-width="2.500" stroke-linejoin="round"/></svg>',Kr=[0,0],D1=(n,e)=>n===Kr[0]&&e===Kr[1];function Hc(n){ln=n;X.vu=!0;Sn();let e=new li("classique",0);e.b.fill(0);let t=i=>dt.findIndex(s=>s.n===i&&s.h===1);if(n===1){for(let i=0;i<5;i++)e.b[32+i]=1+i%4;e.bac=[null,{f:t(3),k:2,g:-1},null],Kr=[5,4]}else{for(let i=0;i<8;i++)i!==3&&(e.b[24+i]=6,e.b[i*8+3]=4);e.bac=[null,{f:t(1),k:1,g:-1},null],Kr=[3,3]}e.score=n===1?0:13,Ui(e),Em()}function Em(){Me("#main")?.remove(),Me("#aide")?.remove();let n=Gt[1],[e,t]=qt(n.x,n.y),i=dt[Q.bac[1].f],[s,r]=qt(Kr[0]+(i.l-1)/2-3.5,3.5-Kr[1]-2.2);wf.insertAdjacentHTML("beforeend",L1+`<div id="aide" style="top:${qt(0,-5.1)[1]-10}px">${ln===1?"Glisse la barre pour finir la ligne":"Ligne et colonne d\u2019un coup"}</div>`);let o=Me("#main");o.style.cssText=`left:${e}px;top:${t}px;--dx:${s-e}px;--dy:${r-t}px`}function U1(n){Me("#main")?.remove(),Me("#aide")?.remove(),zt=!0,ln===1?setTimeout(()=>Hc(2),1500):setTimeout(()=>{ln=0,X.vu=!0,Sn(),Ui($r("classique")),qs('<div class="lieu">Trois pi\xE8ces \xE0 la fois<b>\xC0 toi !</b></div>',2400)},1700)}var zn=Me("#ecrans"),di=n=>{zn.innerHTML=n,zn.firstElementChild?.classList.add("la")},Ws={};function N1(){let n=[["classique",{b:[[1,0,1],[1,0,0],[1,1,0],[2,2,0],[2,2,1],[6,1,1]]}],["magie",{b:[[4,0,0],[7,1,0,2],[3,0,1,3],[6,1,1]]}],["defi",{b:[[5,0,2],[5,1,1],[5,2,2],[2,1,2],[2,0,0],[2,2,0]]}],["aventure",{b:[[3,0,0,1],[1,1,0],[4,1,1,1],[3,2,1]]}],["bombe",{b:[[2,0,0,2]]}],["arc",{b:[[7,0,0,3]]}],["glace",{b:[[6,0,0,4]]}],...Pr.map((e,t)=>["m"+t,{m:t,b:[[1,0,0],[2,1,0],[3,0,1],[4,1,1]]}]),...Lr.map((e,t)=>["e"+t,{e:t,b:[[1,-.6,.1],[2,.5,.7],[3,.6,-.6],[6,-.3,-.9],[4,-.35,1.05]]}])];qh(n.map(e=>e[1])).forEach((e,t)=>Ws[n[t][0]]=e)}var ls=[["classique","Classique","Sans fin, bats ton record","#ff3f7f"],["magie","Magie","Pouvoirs, bombes et Fi\xE8vre","#7a3cff"],["defi","D\xE9fi du jour",Po+" pi\xE8ces, les m\xEAmes pour tous","#ff7a00"],["aventure","Aventure","Ramasse toutes les gemmes","#009a8e"]],F1=n=>n==="defi"?X.defi[wn()]?"Aujourd\u2019hui : "+at(X.defi[wn()]):"Pas encore jou\xE9":n==="aventure"?"Niveau "+X.niveau:X.rec[n]?"Record : "+at(X.rec[n]):"Premi\xE8re partie",Am=n=>X.enCours&&X.enCours.mode===n&&!(n==="defi"&&X.enCours.graine!==wn()),hm=n=>{Am(n)?Ui(li.depuis(X.enCours)):n==="classique"&&!sb_joue(X)?Hc(1):Ui($r(n))};function fm(){if(!Me("#go"))return;let n=X.mode,e=Am(n);Me("#go").innerHTML=(e?"Continuer":"Jouer")+`<small>${ls.find(t=>t[0]===n)[1]}${e?", "+at(X.enCours.score)+" points":""}</small>`,Me("#neuve").style.visibility=e?"visible":"hidden",[...Me("#pts").children].forEach((t,i)=>t.className=ls[i][0]===n?"o":""),[...Me("#modes").children].forEach((t,i)=>t.classList.toggle("ici",ls[i][0]===n))}function as(){ps(),Q=null,ln=0,zt=!1,ei=0,ds="",Ge.vise=!1,Ge.fc=0,Yo(!1),Me("#main")?.remove(),Me("#aide")?.remove(),Me("#astuce")?.remove(),Me("#hud").classList.add("off"),Ge.cible=1,Ge.blocs=0,sb_badge(!1),Go(.12),$o(0);let n=new li("magie",0);Hs=n,Zo=X.r.style>=0?X.r.style:X.mondeMax%en,Bc=0,Ge.ne=performance.now()/1e3,Qo(Zo,!1),If(n,!1),ss([null,null,null]);let e=Rf().filter(o=>o.p>=o.n).length;di(`<div class="ecran" id="menu"><h1><span>Silmoblast</span></h1><div id="cles" aria-label="${X.cles} cl\xE9s">${Cf}<b>${X.cles}</b></div><div id="vide"></div><div id="modes">${ls.map(([o,a,c,l],u)=>`<label class="b mode" role="button" tabindex="0" data-a="carte:${u}" style="--m:${l}">${vm}<img src="${Ws[o]}" alt=""><span><b>${a}</b>${c}<em>${F1(o)}</em></span></label>`).join("")}</div><div id="pts">${ls.map(()=>"<i></i>").join("")}</div>${ht("jouer","gros",'<span id="go"></span>')}${ht("neuve","petit","Nouvelle partie",'id="neuve"')}<nav>${[["missions","Missions",e+" / 3",'<path d="m12 2 3 6.500 7 .800-5.200 4.700 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.800z"/>'],["collection","Collection","\u2605 "+X.etoiles,'<rect x="3" y="3" width="8" height="8" rx="2.500"/><rect x="13" y="3" width="8" height="8" rx="2.500"/><rect x="3" y="13" width="8" height="8" rx="2.500"/><circle cx="17" cy="17" r="4.300"/>'],["stats","Stats","",'<rect x="3" y="12" width="4.500" height="9" rx="1.500"/><rect x="9.750" y="4" width="4.500" height="17" rx="1.500"/><rect x="16.500" y="8" width="4.500" height="13" rx="1.500"/>'],["reglages","R\xE9glages","",'<rect x="3" y="5" width="18" height="3" rx="1.500"/><circle cx="9" cy="6.500" r="3.300"/><rect x="3" y="16" width="18" height="3" rx="1.500"/><circle cx="15" cy="17.500" r="3.300"/>']].map(([o,a,c,l])=>ht(o,"nav",`<svg viewBox="0 0 24 24" fill="#fff">${l}</svg><span>${a}</span>${c?`<i>${c}</i>`:""}`)).join("")}</nav></div>`),X.cadeau!==wn()&&(X.cadeau=wn(),X.parties.length?Sf("Cadeau du jour",900):Sn());let t=Me("#modes"),i=Math.max(0,ls.findIndex(o=>o[0]===X.mode));fm(),jr();let s=t.children[i];t.scrollLeft=s.offsetLeft-(t.clientWidth-s.offsetWidth)/2;let r=0;t.addEventListener("scroll",()=>{r||(r=requestAnimationFrame(()=>{r=0;let o=t.scrollLeft+t.clientWidth/2,a=0,c=1e9;[...t.children].forEach((l,u)=>{let h=Math.abs(l.offsetLeft+l.offsetWidth/2-o);h<c&&(c=h,a=u)}),X.mode!==ls[a][0]&&(X.mode=ls[a][0],Pc(),fm())}))})}function O1(){let n=Me("#vide"),e=Me("#menu h1");if(!n||!e)return;let t=n.getBoundingClientRect(),i=e.getBoundingClientRect(),s=os.U,r=Me("#cles");r&&(r.style.top=i.bottom-2+"px"),Ge.ls=Math.min(Xs*.72/19,i.height*.84/11.4)/s,Ge.ly=(us/2-(i.top+i.height*.54))/s,Ge.hy=(us/2-(t.top+t.height*.5))/s,Ge.hs=Math.max(.2,Math.min(.8,t.height/s/7.2,Xs/s/11))}var Lf=n=>`<div class="tete"><h2>${n}</h2>${ht("fermer","x","\u2715",'aria-label="Fermer"')}</div>`;function B1(){let n=Rf(),e=[...Pr.map((t,i)=>({...t,i:"m"+i})),...Lr.map((t,i)=>({...t,i:"e"+i}))].filter(t=>t.prix>X.etoiles).sort((t,i)=>t.prix-i.prix)[0];di(`<div class="panneau">${Lf("Missions du jour")}${n.map(t=>`<div class="mis ${t.p>=t.n?"ok":""}"><i>\u2605</i><div>${vf(t)}<p><u style="width:${t.p/t.n*100}%"></u></p></div><b>${at(t.p)} / ${at(t.n)}</b></div>`).join("")}<div class="regle" style="margin-top:16px">${e?`<img src="${Ws[e.i]}" alt=""><p><b>${e.nom}</b>Encore ${e.prix-X.etoiles} \xE9toile${e.prix-X.etoiles>1?"s":""} pour d\xE9bloquer.</p>`:"<p><b>Collection compl\xE8te</b>Tu as tout d\xE9bloqu\xE9.</p>"}</div><p class="note">Trois nouvelles missions chaque jour. Chacune rapporte une \xE9toile et une cl\xE9. Les cl\xE9s te permettent de continuer une partie perdue : tu en as ${X.cles}.</p><div class="fp">${ht("collection","","Collection")}${ht("fermer","prim","Fermer")}</div></div>`)}function dm(){let n=(t,i,s,r)=>`<div class="coll">${t.map((o,a)=>{let c=X.etoiles>=o.prix;return ht(i+":"+a,(s===a?"on ":"")+(c?"":"clos"),`<img src="${Ws[r+a]}" alt=""><span>${c?o.nom:"\u2605 "+o.prix}</span>`,`aria-label="${o.nom}${c?"":", "+o.prix+" \xE9toiles"}"`)}).join("")}</div>`,e=Me(".panneau")?.scrollTop||0;di(`<div class="panneau">${Lf("Collection")}<p>Tu as ${X.etoiles} \xE9toile${X.etoiles>1?"s":""}. Chaque mission en rapporte une.</p><h3>Blocs</h3>${n(Pr,"mat",X.matiere,"m")}<h3>Explosions</h3>${n(Lr,"ecl",X.eclat,"e")}</div>`),Me(".panneau").scrollTop=e}var zc=null;async function z1(){let n=Q,e=document.createElement("canvas");e.width=1080,e.height=1920;let t=e.getContext("2d"),i=xt[Xc(fs)],s=t.createLinearGradient(0,0,500,1920);s.addColorStop(0,i.fond),s.addColorStop(1,i.accent),t.fillStyle=s,t.fillRect(0,0,1080,1920),i.pal.concat(i.pal).forEach((l,u)=>{t.save(),t.translate(u*383%1080,(u*557+90)%1920),t.rotate(u),t.globalAlpha=.55,t.fillStyle=l;let h=70+u*47%110;t.beginPath(),t.roundRect(-h/2,-h/2,h,h,h*.24),t.fill(),t.restore()});let r=(l,u,h,f="#fff")=>{t.font=h,t.fillStyle=f,t.textAlign="center",t.shadowColor="#0006",t.shadowBlur=26,t.shadowOffsetY=6,t.fillText(l,540,u),t.shadowBlur=0,t.shadowOffsetY=0};r("Silmoblast",210,"900 92px Unbounded"),r({classique:"Classique",magie:"Mode Magie",defi:"D\xE9fi du jour",aventure:"Aventure, niveau "+n.niveau}[n.mode],290,"700 44px Outfit");let o=at(n.score),a=230;do a-=6,t.font=`900 ${a}px Unbounded`;while(t.measureText(o).width>960);r(o,540,t.font),r(Gc||n.score>=(X.rec[n.mode]||0)?"Mon nouveau record":"points",620,"700 52px Outfit"),t.save(),t.translate(540,1130),t.rotate(-.05),t.shadowColor="#0008",t.shadowBlur=70,t.shadowOffsetY=30,t.beginPath(),t.roundRect(-400,-400,800,800,80),t.fillStyle=i.plateau,t.fill(),t.shadowBlur=0,t.shadowOffsetY=0,t.clip(),t.drawImage(Jr,-400,-400,800,800),t.restore(),[["Multiplicateur","\xD7"+(n.comboMax+1)],["Lignes",at(n.lignes)],["Meilleur coup",at(n.meilleurCoup)]].forEach(([l,u],h)=>{t.textAlign="center",t.fillStyle="#fff",t.shadowColor="#0006",t.shadowBlur=18,t.font="900 78px Unbounded",t.fillText(u,195+h*345,1710),t.font="700 38px Outfit",t.fillText(l,195+h*345,1770),t.shadowBlur=0}),zc=await new Promise(l=>e.toBlob(l,"image/jpeg",.92));let c=e.toDataURL("image/jpeg",.85);di(`<div class="panneau" style="text-align:center">${Lf("Ton image")}<img id="carteS" src="${c}" alt="Carte de score : ${o} points"><p class="note">Format story. Sur iPhone, un appui long sur l\u2019image permet aussi de l\u2019enregistrer.</p><div class="fp">${ht("save","prim","Partager ou enregistrer")}</div></div>`),cs=()=>{Q=null,as()}}async function k1(){let n="silmo-"+(Q?.score||0)+".jpg",e=new File([zc],n,{type:"image/jpeg"});try{let t=await Promise.race([window.claude?.use?.("downloads")??null,new Promise(s=>setTimeout(()=>s(null),2500))]);if(t){await t.save({filename:n,data:zc});return}if(navigator.canShare?.({files:[e]})){await navigator.share({files:[e]});return}let i=document.createElement("a");i.href=URL.createObjectURL(zc),i.download=n,i.click()}catch{}}var Jo=0;function Df(){if(!Q||Ni)return;ei>0&&ea(!1),Jr=Rc(performance.now()/1e3);let n=Q,e=n.prix();if(n.mode==="defi"||X.cles<e)return Ef();zt=!0,sn("refus"),rs();let t=[[1],[1,1],[1]].map((o,a)=>`<span style="--k:${xt[Xc(fs)].pal[a*2]}">${o.map(()=>"<i></i>").join("")}</span>`).join("");di(`<div class="panneau perdu"><h2>Plus de place</h2><div id="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle class="tour" cx="50" cy="50" r="44"/></svg><b>5</b></div><div class="micro">${t}</div><p>Continue avec trois micro-blocs.</p>${ht("continuer","prim ouvre",`${Cf}<span>Continuer<small>${e} cl\xE9${e>1?"s":""} sur ${X.cles}</small></span>`)}${ht("finir","passe","Passer")}</div>`),clearInterval(Jo);let i=5,s=performance.now(),r=5;Jo=setInterval(()=>{let o=performance.now(),a=(o-s)/1e3;if(s=o,document.hidden||a>1)return;i-=a;let c=Math.ceil(i),l=Me("#comp");l&&(l.querySelector(".tour").style.strokeDashoffset=276.5*(1-Math.max(0,i)/5),c!==r&&c>0&&(r=c,l.querySelector("b").textContent=c,Vc(l,"bat"),gf(),sn("tic"))),i<=0&&(clearInterval(Jo),Ef())},50)}function V1(){let n=Q;if(!n||Ni)return;let e=n.prix();if(!(X.cles<e)){clearInterval(Jo),X.cles-=e,n.continuer(),zn.innerHTML="",Jr=null,fi=performance.now(),Sn(),Fc(),sn("l2"),ui(0,0,1.2),Di(0,0,.5),Vs(.25),Gs(0,.2),Yr("C\u2019est reparti",qt(0,.4)[1],"#ffd23f");for(let t=0;t<60;t++)hi((Math.random()-.5)*8,-4.6,.5,1+t%7,{f:3,vy:8,s:.18,d:1.4});setTimeout(()=>{Q===n&&(ss(n.bac),jo(),zt=!1,Ys(),ps())},420)}}function Ef(){sb_badge(!1);clearInterval(Jo),zn.innerHTML="",zt=!0,of(),sn("fin"),ss([null,null,null]),Ac(),Go(0),$o(0),Me("#combo").classList.remove("on"),Feu.combo(0),setTimeout(()=>Cm(!1),2100)}function Cm(n){if(!Q||Ni)return;ei>0&&ea(!1),Jr||(Jr=Rc(performance.now()/1e3)),Ni=!0;let e=Q;hs(e.score),e.duree+=(performance.now()-fi)/1e3,X.enCours=null;let t=X.parties.filter(c=>c.m===e.mode),i=X.rec[e.mode]||0,s=e.score>i,r=t.length?Math.round(t.filter(c=>c.s<e.score).length/t.length*100):0,o=X.tot[e.mode]=X.tot[e.mode]||{n:0,s:0,l:0,p:0,d:0,c:0,v:0,g:0,mc:0,mb:0};o.n++,o.s+=e.score,o.l+=e.lignes,o.p+=e.posees,o.d+=e.duree,o.c+=e.coups,o.v+=e.vides,o.g+=e.gemmes,o.mc=Math.max(o.mc,e.comboMax),o.mb=Math.max(o.mb,e.meilleurCoup),X.parties.push({m:e.mode,s:e.score,t:Date.now()}),X.parties.length>600&&X.parties.shift(),s&&(X.rec[e.mode]=e.score,X.courbes[e.mode]=e.courbe),e.mode==="defi"&&n&&Bn("defi"),e.mode==="aventure"&&n&&Bn("niveau"),e.mode==="defi"&&(X.defi[wn()]=Math.max(X.defi[wn()]||0,e.score)),e.mode==="aventure"&&n&&(X.niveau=Math.max(X.niveau,e.niveau+1)),Sn(),s&&i?Uc():n&&Dc();let a=o.s/o.n;di(`<div class="panneau"><h2>${e.mode==="aventure"?n?"Niveau "+e.niveau+" r\xE9ussi":"Niveau "+e.niveau+" rat\xE9":e.mode==="defi"?n?"D\xE9fi termin\xE9":"Bloqu\xE9 au d\xE9fi":s&&i?"Nouveau record":"Partie finie"}</h2><div class="finS">${at(e.score)}</div><p>${t.length>2&&r>=20?`Mieux que ${r} % de tes parties. `:""}Ta moyenne : ${at(a)}.${s?"":" Record : "+at(i)+"."}</p><div class="chif"><div>Lignes<b>${at(e.lignes)}</b></div><div>Pi\xE8ces<b>${at(e.posees)}</b></div><div>Multi max<b>\xD7${e.comboMax+1}</b></div><div>Meilleur coup<b>${at(e.meilleurCoup)}</b></div></div>${ht("partager","part","Cr\xE9er l\u2019image de mon score")}<div class="fp">${ht("accueil","","Accueil")}${ht("stats","","Stats")}${ht(e.mode==="aventure"&&n?"aventure":e.mode,"prim",e.mode==="aventure"&&n?"Suivant":"Rejouer")}</div></div>`)}var pm=n=>n<3600?Math.round(n/60)+" min":Math.floor(n/3600)+" h "+String(Math.round(n%3600/60)).padStart(2,"0"),cs=()=>{};function mm(n="classique"){let e=X.tot[n],t=X.parties.filter(f=>f.m===n).map(f=>f.s),i=t.slice(-20),s=Math.max(1,...i),r=e?e.s/e.n:0,o=t.slice(-10),a=o.length?o.reduce((f,d)=>f+d,0)/o.length:0,c=X.chaleur,l=Math.max(1,...c),u=t.slice().sort((f,d)=>f-d),h=u[u.length>>1]||0;di(`<div class="panneau"><div class="tete"><h2>Tes stats</h2>${ht("fermer","x","\u2715",'aria-label="Fermer"')}</div><div class="seg">${[["classique","Classique"],["magie","Magie"],["defi","D\xE9fi"],["aventure","Aventure"]].map(([f,d])=>ht("st:"+f,f===n?"on":"",d)).join("")}</div>${e?`<div class="moyenne"><div>Moyenne<b>${at(r)}</b></div><div>Record<b>${at(X.rec[n]||0)}</b></div></div><div id="courbe">${i.map((f,d)=>`<i class="${f>=r?"top":""}" style="height:${f/s*100}%;animation-delay:${d*22}ms"></i>`).join("")}<u style="bottom:${Math.min(98,r/s*100)}%"><span>moyenne</span></u></div><p style="font-size:14px">${i.length>1?`Tes ${i.length} derni\xE8res parties`:"Ta derni\xE8re partie"}${t.length>10?`. Sur les 10 derni\xE8res : ${at(a)} de moyenne, ${a>=r?"+":"\u2212"}${Math.abs(Math.round((a/r-1)*100))} %`:""}</p>
  <div class="chif"><div>Parties<b>${at(e.n)}</b></div><div>Temps de jeu<b>${pm(e.d)}</b></div><div>Score m\xE9dian<b>${at(h)}</b></div><div>Total de points<b>${at(e.s)}</b></div><div>Lignes par partie<b>${(e.l/e.n).toFixed(1).replace(".",",")}</b></div><div>Pi\xE8ces par partie<b>${at(e.p/e.n)}</b></div><div>Points par pi\xE8ce<b>${(e.s/Math.max(1,e.p)).toFixed(1).replace(".",",")}</b></div><div>Pi\xE8ces qui effacent<b>${Math.round(e.c/Math.max(1,e.p)*100)} %</b></div><div>Multi max<b>\xD7${e.mc+1}</b></div><div>Meilleur coup<b>${at(e.mb)}</b></div><div>Plateaux vid\xE9s<b>${at(e.v)}</b></div><div>${n==="aventure"?`Gemmes<b>${at(e.g)}</b>`:`Dur\xE9e moyenne<b>${pm(e.d/e.n)}</b>`}</div></div>
  <div class="duo"><div class="carte8">${c.map(f=>`<i style="opacity:${(.08+.92*f/l).toFixed(2)}"></i>`).join("")}</div><p>L\xE0 o\xF9 tu poses le plus, tous modes confondus. Les coins p\xE2les sont tes zones oubli\xE9es.</p></div>`:"<p>Finis une partie dans ce mode et tes chiffres s\u2019affichent ici.</p>"}</div>`)}var G1=[["voix","Voix","Super, Strike, Amazing\u2026 quand tu encha\xEEnes"],["vibre","Vibrations","Sur iPhone, surtout quand tu touches une pi\xE8ce ou un bouton"],["reduits","Effets r\xE9duits","Moins d\u2019\xE9clats, pas de secousses"]];var sb_ic=(k,d)=>`<b class="ic" style="--k:${k}"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg></b>`,sb_IC={sons:sb_ic("#ff7a12",'<path d="M4 9.500h3.500L13 5v14l-5.500-4.500H4z"/><path fill="none" d="M17 9a4.500 4.500 0 0 1 0 6"/>'),musique:sb_ic("#f02f78",'<circle cx="7" cy="17.500" r="2.600"/><circle cx="17" cy="15.500" r="2.600"/><path fill="none" d="M9.600 17.500V6l10-2v11.500"/>'),voix:sb_ic("#7a3cf0",'<path d="M4 4.500h16v11h-9L6.500 20v-4.500H4z"/>'),vibre:sb_ic("#0fae9f",'<rect x="8" y="4" width="8" height="16" rx="1.500"/><path fill="none" d="M4 9v6M20 9v6"/>'),reduits:sb_ic("#2f74e0",'<path d="m12 3 2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z"/>'),style:sb_ic("#35b344",'<path stroke="none" d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>')};
function bf(){let n=X.r;di(`<div class="panneau"><div class="tete"><h2>R\xE9glages</h2>${ht("fermer","x","\u2715",'aria-label="Fermer"')}</div><div class="ligneR">${sb_IC.sons}<span>Bruitages</span><input style="--v:${n.sons}" aria-label="Bruitages" type="range" min="0" max="1" step=".05" value="${n.sons}" data-v="sons"></div><div class="ligneR">${sb_IC.musique}<span>Musique</span><input style="--v:${n.musique}" aria-label="Musique" type="range" min="0" max="1" step=".05" value="${n.musique}" data-v="musique"></div>${G1.map(([e,t,i])=>`<div class="ligneR">${sb_IC[e]}<span>${t}<small>${i}</small></span>${ht("op:"+e,"int "+(n[e]?"on":""),"",`role="switch" aria-label="${t}"`)}</div>`).join("")}<div class="ligneR">${sb_IC.style}<span>Style<small>Auto change de monde avec ton score. Un monde atteint peut \xEAtre gard\xE9.</small></span></div><div class="styles">${[-1,...xt.keys()].map(e=>ht("sty:"+e,(n.style===e?"on ":"")+(e<en&&e>X.mondeMax?"clos":""),`<p>${(e<0?[0,1,4,6].map(t=>xt[t].fond):xt[e].pal.slice(0,4)).map(t=>`<i style="background:${t}"></i>`).join("")}</p>${e<0?"Auto":e<en&&e>X.mondeMax?at(xt[e].seuil):xt[e].nom}`)).join("")}</div><div class="fp">${ht("tuto","","Revoir le tutoriel")}${ht("sauve","","Ma progression")}</div><p class="note" style="text-align:center">Version 307277</p></div>`),zn.querySelectorAll("input[data-v]").forEach(e=>e.oninput=()=>{n[e.dataset.v]=+e.value,e.style.setProperty("--v",e.value),qo(n.sons,n.musique),Sn()})}var H1=()=>{ps(),di(`<div class="panneau" style="text-align:center"><h2>Pause</h2><div class="fp">${ht("reglages","","R\xE9glages")}${ht("accueil","","Accueil")}</div><div class="fp">${ln?"":ht("recommencer","","Recommencer")}${ht("fermer","prim","Reprendre")}</div></div>`)};var sb_recu=null;
function sauvegarde(e){let dire=t=>{let q=Me("#etatS");if(q)q.textContent=t},T=()=>Me("#codeS");
if(e==="sauve"){sb_recu=null;di(`<div class="panneau">${Lf("Ma progression")}<p>Elle se garde toute seule sur cet appareil. Le code sert à la transférer, ou à la mettre de côté avant de supprimer l’icône.</p><textarea id="codeS" rows="3" spellcheck="false" autocapitalize="off" aria-label="Code de progression" placeholder="Colle un code ici pour le récupérer"></textarea><p id="etatS" role="status"></p><div class="fp">${ht("copieS","","Copier mon code")}${ht("colleS","prim","Récupérer")}</div></div>`)}
else if(e==="copieS"){let c="SB1."+btoa(unescape(encodeURIComponent(JSON.stringify({...X,parties:X.parties.slice(-200)}))));T().value=c;T().select();(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>dire("Code copié. Colle-le dans Notes pour le garder."),()=>dire("Sélectionne le code et copie-le."))}
else if(e==="colleS"){let lire=c=>{try{c=c.trim();if(!c.startsWith("SB1."))throw 0;let n=JSON.parse(decodeURIComponent(escape(atob(c.slice(4)))));if(!Array.isArray(n.parties)||typeof n.rec!=="object"||!n.rec)throw 0;sb_recu=n;let q=Me(".panneau .fp");q.innerHTML=ht("sauve","","Annuler")+ht("remplaceS","prim","Remplacer");dire(`Ce code : record ${at(n.rec.classique||0)}, ${n.parties.length} parties. Ici : record ${at(X.rec.classique||0)}, ${X.parties.length} parties. Remplacer ?`)}catch{dire("Ce code n’est pas valable.")}};
if(T().value.trim())lire(T().value);else if(navigator.clipboard?.readText)navigator.clipboard.readText().then(c=>{T().value=c;lire(c)},()=>dire("Colle d’abord ton code dans la case."));else dire("Colle d’abord ton code dans la case.")}
else if(sb_recu){X.enCours=null;appliquer(sb_recu);sb_recu=null;Q=null;Sn();sb_double();qo(X.r.sons,X.r.musique);Ht.reduits=X.r.reduits;Ht.matiere=X.matiere||0;Ht.eclat=X.eclat||0;as();df()}}
function Wc(n){qr(),pf(),sn("prise");let[e,t]=n.split(":");if(e==="sauve"||e==="copieS"||e==="colleS"||e==="remplaceS")return sauvegarde(e);if(e==="jouer")hm(X.mode);else if(e==="neuve"){let i=X.mode;X.enCours=null,hm(i)}else if(e==="carte")Me("#modes").children[+t]?.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});else if(e==="po")R1(t);else if(e==="missions")cs=as,B1();else if(e==="collection")cs=as,dm();else if(e==="mat"||e==="ecl"){let i=e==="mat"?Pr:Lr;if(X.etoiles<i[+t].prix){rs();return}e==="mat"?X.matiere=+t:X.eclat=+t,Ht.matiere=X.matiere,Ht.eclat=X.eclat,Sn(),dm()}else if(e==="partager")z1();else if(e==="save")k1();else if(e==="classique")joue(X)?Ui($r("classique")):Hc(1);else if(e==="defi"||e==="aventure"||e==="magie")Ui($r(e));else if(e==="suite")Ui(li.depuis(X.enCours));else if(e==="accueil")Ni&&(Q=null),as();else if(e==="recommencer")Ui($r(Q.mode));else if(e==="pause")zt||(cs=()=>{zn.innerHTML="",fi=performance.now()},H1());else if(e==="stats"){let i=!!Q&&!Ni;if(i&&zt)return;i&&ps(),cs=i?()=>{zn.innerHTML="",fi=performance.now()}:Ni&&Q?()=>{Q=null,as()}:as,mm(Q?Q.mode:"classique")}else if(e==="st")mm(t);else if(e==="reglages")cs=Q?()=>{zn.innerHTML="",fi=performance.now()}:as,bf();else if(e==="fermer")cs();else if(e==="op")X.r[t]=!X.r[t],Ht.reduits=X.r.reduits,Sn(),bf();else if(e==="sty"){if(+t<en&&+t>X.mondeMax)return;X.r.style=+t,Sn(),Qo(Q?fs:X.mondeMax),musique(Xc(Q?fs:X.mondeMax)),bf()}else e==="tuto"?Hc(1):e==="finir"?Ef():e==="continuer"&&V1()}addEventListener("click",n=>{let e=n.target.closest?.(".b");!e||n.target.tagName==="INPUT"||Wc(e.dataset.a)});addEventListener("keydown",n=>{let e=n.target.closest?.(".b");e&&(n.key==="Enter"||n.key===" ")?(n.preventDefault(),Wc(e.dataset.a)):n.key==="Escape"&&(zn.children.length&&Q&&!Ni&&!zt?zn.innerHTML="":Q&&!zt&&Wc("pause"))});document.addEventListener("contextmenu",n=>n.target.tagName!=="TEXTAREA"&&n.preventDefault());document.addEventListener("gesturestart",n=>n.preventDefault());addEventListener("pagehide",()=>{ps();sb_double()});document.addEventListener("visibilitychange",()=>{Kh(document.hidden),document.hidden?ps():fi=performance.now()});var Ko=1;addEventListener("scroll",()=>{(scrollX||scrollY)&&scrollTo(0,0)},{passive:!0});function sb_haut(){let h=innerHeight,q=screen.height;if((navigator.standalone||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches)&&innerWidth<innerHeight&&q>h&&q-h<140)h=q;let z=document.documentElement.style;z.setProperty("--H",h+"px");z.setProperty("--D",h-innerHeight+"px");return h}function jr(){Xs=innerWidth,us=sb_haut(),os=Oh(Xs,us,Ko,Q&&Q.mode==="magie"?1.45:0),O1();let n=parseFloat(getComputedStyle(Me("#haut")).top)-10,e=os.haut,t=n+58,i=Me("#centre"),s=us<700?.82:1,r=(64*1.1+22)*s;i.style.top=Math.max(t-6,t+(e-t-r)/2-4)+"px",Me("#combo").style.top=n+10+"px";let o=Q&&Q.mode==="magie";Sm.style.height=us-os.haut-os.U*(o?10.45:8.9)+"px",Me("#pouv").style.top=os.haut+os.U*8.98+"px",Me("#pouv").style.height=os.U*1.3+"px",i.style.height="",Feu.place(Xs,Xs/2,parseFloat(i.style.top)+64*1.1*s*.56,s,devicePixelRatio||1),Q&&hs(_m,!0)}var Af=0,Mf=0,gm=0;function Rm(n){requestAnimationFrame(Rm);let e=n-Af;Af=n;let t=Math.min(.05,e/1e3);Feu.reduits=Ht.reduits;Feu.tick(t);if(Feu.chaleur>1&&Q&&!zt&&Math.random()<t*(2+Feu.chaleur*2.2))crepite(Feu.chaleur);if(Hs&&n>yf){yf=n+950;let i=Hs,s=ph(i);if(!s||i.score>900){Ac();let r=Hs=new li("magie",0);yf=n+2300,setTimeout(()=>{Hs===r&&If(r,!1)},2200)}else{let r=i.bac[s.i],o=dt[r.f],a=i.poser(s.i,s.x,s.y),c=s.x+(o.l-1)/2-3.5,l=3.5-s.y-(o.h-1)/2;Ec(a.cases,r.k,r.g,3.5,r.t||1),Di(c,l,.14),a.n&&(a.eff.forEach((u,h)=>Ho(u,a.cols[h],.2+h*.03,gn[u].g)),a.fele.forEach(u=>gn[u].g=0),a.L.forEach(u=>Wr(!0,u,r.k,.15)),a.C.forEach(u=>Wr(!1,u,r.k,.15)))}}if(Q&&ei>0&&!zt&&!document.hidden&&!zn.children.length&&(ei-=t,Me("#prog u").style.width=Math.max(0,ei*10)+"%",ei<=0&&ea(!1)),Hs&&X.r.style<0&&n>Bc&&(Bc&&(Zo=(Zo+1)%en,Qo(Zo)),Bc=n+9e3),Cc(t,n/1e3),e<200&&!document.hidden&&(Mf+=e,++gm===80)){let i=Mf/80;Mf=gm=0,i>21&&Ko>.9&&(Ko=Math.max(.9,Ko*.82),jr())}}async function sb_maj(){if(Q&&!Ni||!/github\.io$|localhost/.test(location.hostname))return;try{let v=(await(await fetch("version.json",{cache:"no-store"})).json()).v;if(v&&v!=="307277"&&sessionStorage.getItem("sbv")!==v&&!(Q&&!Ni)){sessionStorage.setItem("sbv",v);Sn();location.reload()}}catch{}}async function W1(){try{await Promise.race([Promise.all(["900 40px Unbounded","700 20px Unbounded","500 20px Outfit","700 20px Outfit"].map(n=>document.fonts.load(n))),new Promise(n=>setTimeout(n,1500))]),Ko=Math.min(2.2,devicePixelRatio||1),Ht.reduits=X.r.reduits||matchMedia("(prefers-reduced-motion:reduce)").matches,qo(X.r.sons,X.r.musique),await restaurer(),Fh(Me("canvas")),jr(),Ge.accueil=1,Ht.matiere=X.matiere,Ht.eclat=X.eclat,N1(),as(),addEventListener("resize",jr),addEventListener("pointerdown",qr,!0),requestAnimationFrame(n=>{Af=n,Rm(n);let e=Me("#charge");e.style.opacity=0,setTimeout(()=>e.remove(),500)}),"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}),sb_maj(),document.addEventListener("visibilitychange",()=>{document.hidden||sb_maj()})}catch(n){throw Me("#charge").textContent="Ton navigateur n\u2019arrive pas \xE0 afficher la 3D. Essaie Safari \xE0 jour.",n}}new URLSearchParams(location.search).has("test")&&(window.T={V:Yh,A:xf,S:X,Partie:li,jouer:Ui,agir:Wc,FORMES:dt,coupRobot:ph,nouvelle:$r,get p(){return Q},fievre:ea,avancer:Bn,frapper:Mm,hud:Ys,poser:ym,rouler:hs,taille:jr,garder:Sn});W1();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
