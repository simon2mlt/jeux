// Ciel, reliefs lointains, heures du jour et météo.
{
const H=G.hex,mix=G.mix,k=G.k;
const pal=s=>s.split(' ').map(x=>H('#'+x));
// haut du ciel, milieu, horizon, relief proche, sol, bas du sol, astre
const PAL={M:['33457A 8A5F94 FFE0B2 4A4470 FFF0E8 C79DBE FFE9CC','2F86C2 74BFE0 F0F8F1 35688A FFFFFF AFD3E8 FFFFFF','2A2352 8A3C78 FFB76D 33214E FFCDB3 7A4680 FFD9A0','060C22 14285C 5187B0 0C1833 A9C8E6 2B4478 EAF3FF','141C26 3A4852 8B9EA1 1D2B35 C3D2D6 465862 C8D4DA'].map(pal),
D:['474D90 C2749F FFE9B8 7B4565 FFD09A C4645C FFF0D0','2597B0 7ACFC6 FFF3CD B2673F FFDC96 DE8C44 FFF8DC','33205C 9A3A72 FFC763 491E49 F99754 6A2650 FFE2A0','080927 1C1E58 7A7DB8 13143B 8488C6 2A2864 F1EEFF','6A3820 B0682E F6CA80 6B3520 F0B565 A85E28 F8D896'].map(pal)};
const CLE=[[0,0],[.07,0],[.18,1],[.5,1],[.61,2],[.7,2],[.79,3],[.92,3],[1,0]];
const liss=x=>x<0?0:x>1?1:x*x*(3-2*x);
const C=window.C={};
const Wx=window.Wx={neige:0,brume:0,orage:0,tempete:0,arc:0,filantes:0,aurore:0,lucioles:0,eclair:0,vent:0};
const Ciel=window.Ciel={t:.1,U:0,cite:0,neutre:0};
const lum=[[1.0,.86,.86],[1,1,1],[1,.8,.78],[.46,.54,.78],[.72,.76,.8]],lumD=[[1,.88,.84],[1,1,1],[1,.8,.72],[.5,.5,.8],[.95,.8,.62]];
Ciel.maj=()=>{const t=((Ciel.t%1)+1)%1;let i=0;while(CLE[i+1][0]<t)i++;const q=liss((t-CLE[i][0])/(CLE[i+1][0]-CLE[i][0])),a=CLE[i][1],b=CLE[i+1][1],u=Ciel.U;
  const nu=(a===3?1-q:0)+(b===3?q:0);C.nuit=nu;C.crep=(a===2?1-q:0)+(b===2?q:0);C.jour=(a===1?1-q:0)+(b===1?q:0);C.aube=(a===0?1-q:0)+(b===0?q:0);
  const P=[];for(let j=0;j<7;j++)P.push(mix(mix(PAL.M[a][j],PAL.M[b][j],q),mix(PAL.D[a][j],PAL.D[b][j],q),u));
  let L=mix(mix(lum[a],lum[b],q),mix(lumD[a],lumD[b],q),u);
  const o=Wx.orage*.92,s=Wx.tempete*.95,z=1-nu*.5;
  if(o>0){for(let j=0;j<7;j++)P[j]=mix(P[j],PAL.M[4][j].map(x=>x*z),o);L=mix(L,lum[4].map(x=>x*z),o)}
  if(s>0){for(let j=0;j<7;j++)P[j]=mix(P[j],PAL.D[4][j].map(x=>x*z),s);L=mix(L,lumD[4].map(x=>x*z),s)}
  if(Wx.brume>0){const g=mix(P[2],[205,216,216],.6).map(x=>x*(1-nu*.55)),w=Wx.brume;P[0]=mix(P[0],g,.72*w);P[1]=mix(P[1],g,.85*w);P[2]=mix(P[2],g,.8*w);P[3]=mix(P[3],g,.5*w);P[4]=mix(P[4],g,.35*w);P[5]=mix(P[5],g,.35*w)}
  if(Wx.eclair>0){const e=Wx.eclair*.55,bl=[214,226,246];for(let j=0;j<6;j++)P[j]=mix(P[j],bl,e*(j===3?.35:.8));L=mix(L,[1.15,1.2,1.3],e)}
  [C.ht,C.mi,C.ho,C.re,C.so,C.sb,C.as]=P;C.li=L;C.om=mix(C.re,[8,6,20],.72);C.eau=mix(mix([126,205,224],C.mi,.35),C.ht,nu*.45);C.lis=mix(C.so,[255,255,255],.75)};
// couleur d'un objet sous la lumière du moment ; vif : 1 garde presque toute la couleur
const teinte=window.teinte=(c,vif=0)=>{const l=C.li,f=vif*.75,b=Wx.brume*.38*(1-vif*.8);let r=c[0]*(l[0]+(1-l[0])*f),g=c[1]*(l[1]+(1-l[1])*f),v=c[2]*(l[2]+(1-l[2])*f);if(b){r+=(C.ho[0]-r)*b;g+=(C.ho[1]-g)*b;v+=(C.ho[2]-v)*b}return[Math.min(255,r),Math.min(255,g),Math.min(255,v)]};
// bruit reproductible
const hz=(i,s)=>{let h=(i*374761393+s*668265263)|0;h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;return(h>>>0)/4294967296};window.hz=hz;
const br=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hz(i,s)*(1-u)+hz(i+1,s)*u};window.br=br;
const pics=(x,w,h0,h1,s,p)=>{const i=Math.floor(x/w);let m=0;for(let j=i-1;j<=i+1;j++){const X=(j+.2+.6*hz(j,s))*w,l=w*(.72+.5*hz(j,s+1)),d=Math.abs(x-X)/l;if(d<1){const v=(h0+(h1-h0)*hz(j,s+2))*Math.pow(1-d,p+.5*hz(j,s+3));m+=v*v*v}}return Math.cbrt(m)};
// hauteurs des plans (unités : hauteur d'écran), montagne puis désert
const HM=[x=>.13+pics(x,.62,.2,.42,11,1.05)+.02*br(x*14,5)+.05*br(x*2.1,6),x=>.05+pics(x,.5,.12,.3,21,1.15)+.018*br(x*16,7)+.06*br(x*2.4,8),x=>.02+pics(x,.36,.08,.24,31,1.05)+.014*br(x*18,9),x=>.015+.12*br(x*1.7,41)+.03*br(x*6,42)];
const HD=[x=>.17+.06*br(x*1.3,51),x=>.09+.09*br(x*1.6,52)+.012*br(x*5,53),x=>.03+.13*br(x*1.9,54),x=>.01+.1*br(x*2.2,55)];
const PAR=[.0022,.0052,.0105,.021],PAS=[.02,.02,.018,.018];
const cache=PAR.map(()=>({a:new Float32Array(1024),c:new Int32Array(1024).fill(-1e9),b:new Float32Array(1024)}));
const haut=(n,i)=>{const q=cache[n],j=i&1023;if(q.c[j]!==i){const x=i*PAS[n];q.c[j]=i;q.a[j]=HM[n](x);q.b[j]=HD[n](x)}const u=liss(Ciel.U);return q.a[j]*(1-u)+q.b[j]*u};
const bl=[255,255,255];
Ciel.dessine=(camX,sol,T)=>{ // sol : ordonnée écran de la piste près du joueur
  const W=G.W,h=G.H,u=Math.min(h,W*.95),U=liss(Ciel.U),nu=C.nuit;
  const dec=Math.max(-.6*h,Math.min(1.4*h,sol-h*.64)),A=h*.70;
  const yh=A-.12*u+dec*.1;
  G.rect(0,0,W,yh*.55,k(C.ht),k(C.mi));G.rect(0,yh*.55,W,yh*.45+2,k(C.mi),k(C.ho));G.rect(0,yh,W,h-yh,k(C.ho));
  // étoiles et Voie lactée
  const et=nu*(1-Wx.orage)*(1-Wx.brume)*(1-Wx.tempete);
  if(et>.02){if(U>.05)for(let i=0;i<9;i++)G.halo(W*(.1+i*.105),yh*(.75-i*.075),u*.3,k([150,140,220],.1*et*U));
    for(let i=0;i<150;i++){const x=hz(i,71)*W,y=Math.pow(hz(i,72),1.3)*yh*.9,s=.55+hz(i,73)*.9,q=et*(.35+.65*hz(i,74))*(.7+.3*Math.sin(T*(1+hz(i,75)*2)+i));G.rect(x-s*.6,y-s*.6,s*1.2,s*1.2,k(bl,q))}}
  // soleil, lune
  const t=((Ciel.t%1)+1)%1,ss=(t-.02)/.7,sm=((t<.3?t+1:t)-.73)/.33,cache0=1-Math.max(Wx.orage,Wx.tempete*.55,Wx.brume*.6);
  if(ss>0&&ss<1){const x=W*(.86-.3*ss),y=A-.1*u-u*.52*Math.sin(Math.PI*Math.min(1,.12+ss*.88)),r=u*.05*(1+.35*C.crep),g=.5+.35*C.crep;G.halo(x,y,u*.62,k(C.as,g*.62*(.4+.6*cache0)));G.halo(x,y,u*.2,k(C.as,.5*cache0));G.disque(x,y,r,k(C.as,cache0),r,1)}
  if(sm>0&&sm<1){const x=W*(.84-.2*sm),y=A-.05*u-u*.5*Math.sin(Math.PI*Math.min(1,.1+sm*.9)),r=u*.056,o=cache0*Math.min(1,sm*6,(1-sm)*6);G.halo(x,y,u*.55,k([190,205,240],.42*o));G.disque(x,y,r,k(C.as,o),r,1);for(const[p,q,s]of[[-.35,-.2,.24],[.25,-.35,.15],[.3,.15,.2],[-.15,.4,.17],[0,0,.1]])G.disque(x+p*r,y+q*r,s*r,k(mix(C.as,C.mi,.28),o))}
  // aurore
  if(Wx.aurore*nu>.02){const o=Wx.aurore*nu;for(let q=0;q<3;q++){const cc=q===1?[150,110,240]:[80,235,170],ka=k(cc,0),kb=k(cc,.30*o*(q===1?.75:1)),f=x=>yh*(.38+.12*q)+u*.07*Math.sin(x*3.1+T*.16+q*2)+u*.035*Math.sin(x*7.3-T*.23+q);G.bande();for(let i=0;i<=40;i++){const x=i/40,y=f(x),o2=.45+.55*br(x*7+T*.12+q*9,81);G.col(x*W,y-u*(.2+.12*br(x*5+T*.1,82)),y,ka,k(cc,.32*o*o2))}G.bande();for(let i=0;i<=40;i++){const x=i/40,y=f(x),o2=.45+.55*br(x*7+T*.12+q*9,81);G.col(x*W,y,y+u*.06,k(cc,.32*o*o2),ka)}}}
  // étoiles filantes
  if(Wx.filantes*nu>.02)for(let i=0;i<4;i++){const p=2.2+hz(i,90)*2.6,n=Math.floor(T/p+hz(i,91)),q=(T/p+hz(i,91)-n)*p/.75;if(q<1){const x0=hz(n,92+i)*W*1.1,y0=hz(n,97+i)*yh*.5,l=u*.75,x=x0-q*l,y=y0+q*l*.42,o=Math.sin(q*Math.PI)*Wx.filantes*nu;G.trait(x,y,x+l*.3,y-l*.126,1.7,k(bl,o),.1);G.halo(x,y,6,k(bl,o))}}
  // arc-en-ciel
  if(Wx.arc>.02){const cx=W*.38,cy=A+.12*u,R=u*.62,TT=[[255,90,90],[255,170,80],[255,235,110],[110,220,130],[90,170,255],[160,110,240]];TT.forEach((c,q)=>{const r1=R-q*u*.017,r2=r1-u*.017;for(let i=0;i<30;i++){const a=Math.PI*(1+i/30),b=Math.PI*(1+(i+1)/30),o=.32*Wx.arc*Math.sin((i+.5)/30*Math.PI);G.quad(cx+r1*Math.cos(a),cy+r1*Math.sin(a),cx+r1*Math.cos(b),cy+r1*Math.sin(b),cx+r2*Math.cos(b),cy+r2*Math.sin(b),cx+r2*Math.cos(a),cy+r2*Math.sin(a),k(c,o))}})}
  // nuages en barres
  const kn=k(mix(C.ho,bl,.35),.2+.16*Wx.orage+.1*C.jour),nb=9;for(let i=0;i<nb;i++){const L=W+u*1.2,x=((hz(i,61)*L*3+i*L/nb-camX*.35*(1+hz(i,62))-T*(1.2+2*hz(i,63))*(1+3*Wx.vent))%L+L)%L-u*.6,y=yh*(.12+.66*hz(i,64)),s=u*(.13+.13*hz(i,65)),e=u*.0145;for(let j=0;j<4;j++){const l=s*(1-.2*(3-j)),o=(hz(i*7+j,66)-.5)*s*.3;G.trait(x+o-l*.5,y+j*e*1.12,x+o+l*.5,y+j*e*1.12,e,kn)}}
  if(Wx.eclair>.45&&Ciel.foudre){const F=Ciel.foudre;for(let i=0;i<F.length-1;i++){const[p,q]=F[i],[r,s]=F[i+1];G.fil(p*W,q*yh,r*W,s*yh,7,k([190,205,255],.35));G.fil(p*W,q*yh,r*W,s*yh,2.4,k(bl))}}
  // ballons lointains
  if(U>.3&&Ciel.cite<.5&&nu<.6)for(let i=0;i<3;i++){const L=W*2.4,x=((hz(i,67)*L-camX*1.1+T*3)%L+L)%L-W*.3,y=yh*(.3+.35*hz(i,68))+Math.sin(T*.3+i)*4;Objets.ballon(x,y,u*(.045+.02*i),i,U*(1-Ciel.cite*2))}
  // quatre plans de relief
  const col0=[.1,.3,.52,.82];
  for(let n=0;n<4;n++){const off=camX*PAR[n],y0=A+u*[-.12,-.07,-.02,.05][n]+dec*[.1,.2,.34,.55][n],pas=PAS[n],i0=Math.floor(off/pas)-1,nbc=Math.ceil(W/u/pas)+3;
    const ch=mix(C.ho,C.re,col0[n]),cb=mix(C.ho,C.re,col0[n]*.42),kh=k(ch),kb=k(cb),yb=Math.min(h+4,y0+u*.42);
    if(U>.03&&n<2)relief(n,off,u,W,y0,ch,cb,U);
    G.bande();let py=haut(n,i0-1);
    for(let i=i0;i<=i0+nbc;i++){const v=haut(n,i),x=(i*pas-off)*u,o=Math.max(0,Math.min(1,(py-v)*14))*U*(n?1:.5);py=v;G.col(x,y0-v*u,yb,o>.02?k(mix(ch,C.re,o*.3)):kh,kb)}
    if(yb<h)G.rect(0,yb-1,W,h-yb+1,kb);
    if(n<2&&U<.97){const kn=k(mix(C.ho,n?C.so:bl,n?.42:.5),(1-U)*(n?.62:.72)),k0=kn&0xffffff;G.bande();for(let i=i0;i<=i0+nbc;i++){const v=haut(n,i),x=(i*pas-off)*u,ep=Math.max(0,(v-(n?.2:.3))*(n?.55:.5))+(v>(n?.19:.29)?.012+.035*br(i*.9,83+n):0)*Math.min(1,(v-(n?.18:.28))*18);G.col(x,y0-v*u,y0-(v-ep)*u,kn,kn)}}
    if(n===3)lisiere(off,u,W,y0,ch,U);
    if(n===2&&U<.9)arbres(off,u,W,y0,k(mix(C.ho,C.re,.66),1-U),.035,2,.05);
    // brume entre les plans
    const o=.1+.5*Wx.brume+.28*Wx.tempete;G.rect(0,y0-u*.16,W,u*.3,k(C.ho,0),k(C.ho,o));G.rect(0,y0+u*.14,W,Math.max(0,h-y0-u*.14),k(C.ho,o));
  }
};
const pin=(x,y,s,kk)=>{G.tri(x,y-s,x-s*.13,y-s*.62,x+s*.13,y-s*.62,kk);G.tri(x,y-s*.8,x-s*.18,y-s*.38,x+s*.18,y-s*.38,kk);G.tri(x,y-s*.56,x-s*.23,y-s*.08,x+s*.23,y-s*.08,kk);G.rect(x-s*.03,y-s*.1,s*.06,s*.14,kk)};
function arbres(off,u,W,y0,kk,cel,n,t){const i0=Math.floor(off/cel)-1,i1=Math.ceil((off+W/u)/cel)+1;for(let i=i0;i<=i1;i++){if(br(i*.16,101+n)<.45||hz(i,103)<.25)continue;const X=(i+.8*hz(i,104))*cel;pin((X-off)*u,y0-haut(n,Math.round(X/PAS[n]))*u+3,u*t*(.6+.7*hz(i,105)),kk)}}
function lisiere(off,u,W,y0,ch,U){if(U<.95){arbres(off,u,W,y0,k(ch,1-U),.03,3,.105)}
  if(U>.05){const cel=.11,kk=k(mix(ch,C.re,.4),U),i0=Math.floor(off/cel)-2,i1=Math.ceil((off+W/u)/cel)+2;for(let i=i0;i<=i1;i++){const q=hz(i,111);if(q<.35)continue;const X=(i+.8*hz(i,112))*cel,x=(X-off)*u,y=y0-haut(3,Math.round(X/PAS[3]))*u+3,s=u*(.035+.05*hz(i,113));q<.72?touffe(x,y,s*.8,kk):palme(x,y,s*1.6,kk,hz(i,114)-.5)}}}
const touffe=(x,y,s,kk)=>{for(let j=-3;j<=3;j++)G.tri(x+j*s*.08-s*.05,y,x+j*s*.08+s*.05,y,x+j*s*.24,y-s*(1-j*j*.07),kk)};
const palme=window.palme=(x,y,s,kk,p=0)=>{const X=x+p*s*.5,Y=y-s;G.trait(x,y,x+p*s*.18,y-s*.5,s*.09,kk,s*.07);G.trait(x+p*s*.18,y-s*.5,X,Y,s*.07,kk,s*.05);for(const[a,b]of[[-.5,.18],[-.42,-.08],[-.2,-.22],[.5,.18],[.42,-.08],[.2,-.22]]){const mx=X+a*s*.55,my=Y+b*s*.3-s*.13;G.tri(X,Y,mx,my-s*.05,mx,my+s*.06,kk);G.tri(mx,my-s*.05,mx,my+s*.06,X+a*s,Y+b*s,kk)}};
// mesas, temples et dômes du désert
function relief(n,off,u,W,y0,ch,cb,U){const cel=n?.52:.44,i0=Math.floor(off/cel)-1,i1=Math.ceil((off+W/u)/cel)+1,c1=mix(ch,C.ho,.12),kh=k(c1),kb=k(mix(cb,ch,.45)),ko=k(mix(c1,C.re,.13)),kob=k(mix(mix(cb,ch,.45),C.re,.1)),ci=Ciel.cite;
  for(let i=i0;i<=i1;i++){if(hz(i,121+n)<.24)continue;const X=(i+.6*hz(i,122+n))*cel,x=(X-off)*u,s=(n?.17:.24)*(.65+.6*hz(i,123+n))*u*U,b=y0-haut(n,Math.round(X/PAS[n]))*u+u*.05,g=hz(i,124+n);
    if(ci<.99){const w=s*(.42+.5*g),H1=s*1.15*(1-ci),t=b-H1;if(g>.45){const w2=w*.55,x2=x-w*.95,t2=b-H1*.72;G.poly([x2-w2*.4,t2,x2+w2*.5,t2+H1*.02,x2+w2*.72,b,x2-w2*.62,b],kh,kb)}
      G.poly([x-w*.42,t+H1*.03,x+w*.4,t,x+w*.46,t+H1*.2,x+w*.6,t+H1*.26,x+w*.74,b,x-w*.66,b,x-w*.52,t+H1*.36],kh,kb);G.poly([x+w*.12,t+H1*.01,x+w*.4,t,x+w*.46,t+H1*.2,x+w*.6,t+H1*.26,x+w*.74,b,x+w*.26,b],ko,kob)}
    if(ci>.01){const H1=s*1.25*ci,w=s*.62;if(g<.4){for(let j=0;j<6;j++){const q=w*(1-j*.165);G.rect(x-q,b-H1*(j+1)/7,q*2,H1/7+1,j%2?kh:k(mix(c1,C.re,.05)))}G.rect(x-w*.07,b-H1*1.12,w*.14,H1*.28,kh)}
      else if(g<.72){const P=[x-w*.62,b];for(let j=0;j<=12;j++){const q=Math.PI*(1-j/12);P.push(x+w*.56*Math.cos(q),b-H1*.45-H1*.42*Math.sin(q))}P.push(x+w*.62,b);G.poly(P,kh,kb);G.rect(x-w*.05,b-H1*1.08,w*.1,H1*.26,kh)}
      else{for(let j=0;j<4;j++)G.rect(x-w*.8+j*w*.5,b-H1*(.62-.14*(j===3)),w*.17,H1*.7,j%2?ko:kh);G.rect(x-w*.95,b-H1*.7,w*1.5,H1*.1,kh);G.rect(x-w*.6,b-H1*.84,w*.8,H1*.14,ko)}}}}
// premier plan flou, très sombre
Ciel.devant=(camX,ys,T)=>{const W=G.W,h=G.H,u=Math.min(h,W*.72),U=Ciel.U,cel=1.55,f=.062,off=camX*f,kk=k(C.om,.96),i0=Math.floor(off/cel)-1,i1=Math.ceil((off+W/u)/cel)+1;
  for(let i=i0;i<=i1;i++){const q=hz(i,131);if(q<.3)continue;const x=((i+.7*hz(i,132))*cel-off)*u,s=u*(.5+.32*hz(i,133)),des=hz(i,134)<U,pl=Math.sin(T*.8+i)*u*.006*(1+2*Wx.vent);
    if(des)q<.6?G.image('palmier',x-s*.33,h-s*.78,s*.66,s,kk,pl*2):q<.8?G.image('touffe',x-s*.3,h-s*.3,s*.6,s*.45,kk,pl):G.image('roche',x-s*.4,h-s*.26,s*.8,s*.5,kk);
    else q<.82?G.image('sapin',x-s*.25,h-s*.74,s*.5,s,kk,pl):G.image('roche',x-s*.4,h-s*.24,s*.8,s*.5,kk)}
  meteo(camX,T,u);
  // vignettage
  const kv=k([4,6,24],.26),k0=k([4,6,24],0);G.rect(0,h*.72,W,h*.28,k0,kv);
  {const l=W*(W<h?.07:.18);for(const[x1,x2]of[[0,l],[W,W-l]])G.vign(x1,x2,h,kv,k0)}};
G.vign=(x1,x2,h,ka,kb)=>{G.tri(x1,0,x2,0,x2,h,ka,kb,kb);G.tri(x1,0,x2,h,x1,h,ka,kb,ka)};
function meteo(camX,T,u){const W=G.W,h=G.H,v=Ciel.vx||0;
  if(Wx.neige>.02){for(let p=0;p<3;p++){const n=Math.round([44,34,18][p]*Wx.neige),z=[.8,1.3,2.3][p]*(u/400),f=[2.2,5,11][p];for(let i=0;i<n;i++){const s=i+p*100,x=((hz(s,141)*W*1.3-camX*f+Math.sin(T*.7+i)*14-T*12*(1+4*Wx.vent))%(W*1.2)+W*1.2)%(W*1.2)-W*.1,y=(hz(s,142)*h*1.2+T*[22,36,62][p]*(1+hz(s,143)*.6))%(h*1.1)-h*.05;G.disque(x,y,z*(.7+.6*hz(s,144)),k(bl,[.5,.7,.85][p]),undefined,8)}}}
  if(Wx.orage>.02){const n=Math.round(110*Wx.orage),kk=k(mix(C.ho,bl,.4),.34);for(let i=0;i<n;i++){const vi=900+500*hz(i,151),x=((hz(i,152)*W*1.4-camX*9-T*vi*.28)%(W*1.3)+W*1.3)%(W*1.3)-W*.1,y=(hz(i,153)*h*1.3+T*vi)%(h*1.25)-h*.12,l=u*(.045+.05*hz(i,154));G.fil(x,y,x-l*.3,y+l,1.1,kk)}}
  if(Wx.tempete>.02){const o=Wx.tempete;G.rect(0,0,W,h,k(C.mi,.24*o),k(C.ho,.2*o));const kk=k(mix(C.ho,bl,.25),.3*o);for(let i=0;i<70*o;i++){const vi=700+900*hz(i,161),x=W*1.2-((hz(i,162)*W*1.5+camX*10+T*vi)%(W*1.5)),y=hz(i,163)*h+Math.sin(T*2+i)*8,l=u*(.08+.25*hz(i,164));G.fil(x,y,x+l,y-l*.03,1+hz(i,165)*1.6,kk)}}
  if(Wx.lucioles>.02)for(let i=0;i<46;i++){const x=((hz(i,171)*W*1.4-camX*(5+7*hz(i,172))+Math.sin(T*.5+i*2)*26)%(W*1.2)+W*1.2)%(W*1.2)-W*.1,y=h*(.42+.5*hz(i,173))+Math.sin(T*.8+i)*14,o=Wx.lucioles*Math.max(0,Math.sin(T*1.7+i*1.9));if(o>.05){G.halo(x,y,u*.03,k([255,225,110],.55*o));G.disque(x,y,u*.004,k([255,250,200],o),undefined,8)}}
}
Ciel.eclairer=()=>{let x=.25+Math.random()*.5,y=0;const F=[[x,0]];while(y<1.02){y+=.07+Math.random()*.08;x+=(Math.random()-.5)*.055;F.push([x,y])}Ciel.foudre=F;Wx.eclair=1};
}
