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
