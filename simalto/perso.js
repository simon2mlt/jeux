// Personnages articulés : poses mélangées en continu, ruban simulé, troupeau et poursuivants.
{
const k=G.k,hex=G.hex,mix=G.mix,T=teinte;
// articulations : [pied G, pied D, genou G, genou D, hanche, épaule, tête, coude arr., main arr., coude av., main av.]
const PO={
glisse:[-34,-17,32,-17,-41,-62,45,-62,-4,-82,20,-150,35,-176,-10,-154,-45,-166,51,-134,76,-115],
elan:[-34,-17,32,-17,-46,-54,50,-54,-10,-70,34,-122,55,-147,4,-134,-34,-148,62,-98,72,-66],
saut:[-34,-17,32,-17,-44,-58,42,-86,-14,-84,-10,-154,8,-182,-32,-150,-68,-150,14,-172,24,-208],
salto:[-34,-17,32,-17,-38,-56,42,-70,-8,-60,26,-104,44,-122,38,-76,20,-52,52,-80,40,-50],
cable:[-34,-17,32,-17,-41,-62,45,-62,-2,-84,12,-154,28,-181,-22,-146,-64,-142,42,-140,78,-154],
paroi:[-34,-17,32,-17,-44,-58,42,-84,-10,-84,-12,-154,4,-182,-34,-150,-72,-156,6,-176,-2,-210],
vol:[-34,-17,32,-17,-42,-58,42,-64,-12,-78,36,-128,62,-150,4,-140,-32,-160,62,-134,92,-142],
bravo:[-34,-17,32,-17,-41,-62,45,-62,-2,-84,8,-156,20,-184,-22,-146,-50,-120,32,-176,38,-216],
chute:[-34,-17,32,-17,-50,-50,52,-56,-2,-70,14,-138,30,-164,-28,-164,-62,-186,48,-160,82,-180],
assis:[-34,-17,32,-17,-44,-50,50,-54,-14,-66,-2,-136,14,-163,-14,-110,10,-84,14,-106,34,-84]};
const Q=['#E8553A','#B5412B','#25344F','#F3C9A2','#FF7B3A','#FFC95A'];
const PERSOS=window.PERSOS=[
{n:'L’équilibré',c:'aucun point faible',niv:1,h:['#E8553A','#B5412B','#25344F','#F3C9A2'],r:'#FF7B3A',f:'#FFD98A',b:'#FFD060',g:1,t:.75,v:1,s:1},
{n:'La voltigeuse',c:'saltos une fois et demie plus rapides',niv:11,h:['#F25F8E','#C04A6E','#5B2C6B','#C78B5E'],r:'#7B52F0',f:'#D9C8FF',b:'#FFFFFF',g:.92,t:.5,v:.93,s:1.02},
{n:'Le costaud',c:'lent au départ, puissant une fois lancé',niv:21,h:['#4E9148','#39692F','#2F382C','#F0C5A0'],r:'#2F7FD6',f:'#A9D6FF',b:'#FFC95A',g:1.3,t:.88,v:1.12,s:.93},
{n:'L’inventrice',c:'propulseur dorsal qui prolonge l’élan',niv:31,h:['#F0A12E','#B87A20','#3B3F58','#8A5A3A'],r:'#D93F3F',f:'#FFB3A6',b:'#7FE8FF',g:1,t:.75,v:1.03,s:1},
{n:'L’animal',c:'double saut',niv:41,h:['#F7EBD8','#E6D3B6','#F7EBD8','#F7EBD8'],r:'#2FAF98',f:'#B9F0E2',b:'#FFFFFF',g:1,t:.72,v:1,s:1.02},
{n:'La légende',c:'réunit les talents des autres',niv:51,h:['#6B3FA0','#4E2C78','#3E2752','#E9C09A'],r:'#FFC93C',f:'#FFF3C4',b:'#FFC93C',g:1.05,t:.55,v:1.1,s:1.05}];
for(const p of PERSOS){p.H=p.h.map(hex);p.R=hex(p.r);p.F=hex(p.f);p.B=hex(p.b)}
const PX=window.Perso={U:.0118,pose:PO.glisse.slice()};
PX.viser=(n,dt,v=9)=>{const p=PX.pose,q=PO[n],a=1-Math.exp(-v*dt);for(let i=0;i<22;i++)p[i]+=(q[i]-p[i])*a};
PX.poser=n=>{PX.pose=PO[n].slice()};
const BX=[-96,-80,-58,-34,0,34,60,82,98],BY=[-27,-14,-6,-3.5,-3,-3.5,-7,-17,-30];
const planche=(c,b)=>{G.ruban(BX,BY,9,11,c);G.disque(-96,-27,5.5,c);G.disque(98,-30,5.5,c);G.rect(-40,-12,80,3.4,b)};
// dessin dans le repère de la planche, à l'échelle U
PX.planchiste=(x,y,a,i,o={})=>{const q=PERSOS[i],p=o.pose||PX.pose,U=(o.U||PX.U),c=q.H.map(z=>T(z,.95)),k0=k(c[0]),k1=k(c[1]),k2=k(c[2]),k3=k(c[3]),kp=k(T([29,35,56],.3)),li=o.lis||0,sq=o.sq||0,g=i===2?1.32:1;
  G.garder();G.dep(x,y);G.tour(a);G.ech(U*(1+sq*.1),U*(1-sq*.12));
  if(li>.02){const kl=k([255,246,226],li*.55);G.trait(p[8],p[9],p[10],p[11]+4,46*g,kl,40*g);G.disque(p[12],p[13],26,kl)}
  if(o.cape){const w=Math.sin(o.T*9)*5,cv=k(T(q.R,.7)),cc=k(T(mix(q.R,[255,255,255],.22),.7));G.poly([p[10]+10,p[11]-6,p[10]-52,p[11]+22+w,p[10]-128,p[11]+62+w*1.6,p[10]-86,p[11]+98,p[10]-18,p[11]+112-w,p[10]+34,p[11]+104,p[10]+44,p[11]+40],cv);G.tri(p[10]-6,p[11]+20,p[10]-104,p[11]+66+w*1.4,p[10]-22,p[11]+92,cc)}
  if(i===4){animalCorps(0,-14,1,0,o.T||0,c[0],T([47,175,152],.6),1);planche(kp,k(T(q.B,.7)));G.rendre();return}
  G.trait(p[10]-4,p[11]+8,p[14],p[15],19*g,k1);G.trait(p[14],p[15],p[16],p[17],18*g,k1,15*g);G.disque(p[16],p[17],10,k3);
  if(i===3){G.garder();G.dep((p[8]+p[10])/2-26,(p[9]+p[11])/2-2);G.tour(Math.atan2(p[10]-p[8],p[9]-p[11]));G.trait(0,-22,0,24,30,k(T([140,152,178],.4)));if(o.gaz)G.tri(-13,42,13,42,-6+Math.sin(o.T*50)*5,84+Math.sin(o.T*37)*12,k([255,176,48]));G.rendre()}
  planche(kp,k(T(q.B,.7)));
  G.trait(p[8]-4,p[9],p[4],p[5],24*g,k2);G.trait(p[4],p[5],p[0],p[1],23*g,k2,20*g);G.trait(p[8]+5,p[9],p[6],p[7],24*g,k2);G.trait(p[6],p[7],p[2],p[3],23*g,k2,20*g);
  G.trait(p[8],p[9],p[10],p[11]+6,43*g,k0,36*g);const dx=p[10]-p[8],dy=p[11]-p[9];G.trait(p[8]+dx*.42+9,p[9]+dy*.42,p[8]+dx*.78+10,p[9]+dy*.78,8,k(mix(c[0],[255,255,255],.3)));
  const hx=p[12],hy=p[13];G.disque(hx,hy,17.5,k3);
  // capuche
  G.poly([hx+17,hy-19,hx+2,hy-28,hx-16,hy-28,hx-30,hy-24,hx-54,hy-19,hx-40,hy-10,hx-34,hy+4,hx-26,hy+22,hx-14,hy+26,hx-10,hy+6,hx-7,hy-7,hx+2,hy-12,hx+12,hy-12],k0);
  G.trait(hx+3,hy-4,hx+15,hy-4,11.5,k([26,31,49]));
  if(i===5)G.poly([hx+2,hy+7,hx+17,hy+8,hx+14,hy+30,hx+6,hy+48,hx-6,hy+24],k(T([246,242,236],.6)));
  if(i===3)G.disque(hx+4,hy-22,12,k(T([143,239,255],.8)));
  G.trait(p[10]+6,p[11]+8,p[18],p[19],18*g,k0);G.trait(p[18],p[19],p[20],p[21],17*g,k0,14*g);G.disque(p[20],p[21],10,k3);
  G.rendre()};
// point d'attache du ruban, en coordonnées du monde
PX.cou=(x,y,a,sy=1)=>{const p=PX.pose,U=PX.U,u=(p[10]-6)*U,v=(p[11]-2)*U*sy,c=Math.cos(a),s=Math.sin(a);return[x+u*c-v*s,y+u*s+v*c]};
const n=22,rx=new Float32Array(n),ry=new Float32Array(n),ox=new Float32Array(n),oy=new Float32Array(n);
PX.ruban0=(x,y)=>{for(let i=0;i<n;i++){rx[i]=ox[i]=x-i*.05;ry[i]=oy[i]=y}};
PX.rubanMaj=(x,y,vx,vy,lg,dt,t)=>{const L=(3.9+lg*5.2)/(n-1),d=Math.min(dt,.03);rx[0]=x;ry[0]=y;for(let i=1;i<n;i++){const u=i/n;let px=rx[i],py=ry[i],Vx=(px-ox[i])*.8,Vy=(py-oy[i])*.8;ox[i]=px;oy[i]=py;rx[i]=px+Vx+(-3-Wx.vent*5)*d*d*20;ry[i]=py+Vy+(2.2+Math.sin(t*7.5-i*.42)*(26+Math.abs(vx)*1.6)*(.25+u))*d*d*8}
  for(let r=0;r<3;r++)for(let i=1;i<n;i++){const dx=rx[i]-rx[i-1],dy=ry[i]-ry[i-1],l=Math.hypot(dx,dy)||1e-5,q=L/l;if(l>L||r===0&&l<L*.8){rx[i]=rx[i-1]+dx*q;ry[i]=ry[i-1]+dy*q}}
  for(let i=1;i<n-1;i++){rx[i]+=((rx[i-1]+rx[i+1])/2-rx[i])*.45;ry[i]+=((ry[i-1]+ry[i+1])/2-ry[i])*.45}};
PX.rubanDessine=(i,plein,T0,o=1)=>{const q=PERSOS[i],c=mix(T(q.R,.85),[255,255,255],plein*(.82+.18*Math.sin(T0*6))),f=mix(T(q.F,.9),[255,255,255],plein);if(plein>.1)G.halo(rx[6],ry[6],2.6,k([255,250,225],.3*plein*o));G.ruban(rx,ry,n,u=>.33*(1-u*.5)*(u>.95?.55:1),k(c,o));G.ruban(rx,ry,n,u=>.05*(1-u*.8),k(f,o),.03)};
// animal du troupeau : repère au sol, unité = pixel de référence
function animalCorps(x,y,s,al2,t,c,sel,surf=0){const K=k(c),K2=k(mix(c,[60,40,70],.16));G.garder();G.dep(x,y);G.ech(s);const m=i=>surf?0:Math.sin(t*11+i*1.9)*al2*16;
  for(const[X,i,q]of[[-34,0,1],[34,1,1],[-18,2,0],[48,3,0]])G.trait(X,-50,X+m(i),-3-Math.max(0,m(i)*.3),13,q?K2:K,10);
  const b=surf?0:Math.sin(t*11)*al2*3;G.dep(0,b);G.trait(-30,-66,38,-66,46,K);G.disque(-52,-82,14,K);G.trait(46,-76,60,-128,28,K,20);G.trait(58,-138,82,-134,24,K,17);G.tri(48,-146,52,-172,60,-146,K);G.tri(60,-147,68,-172,70,-144,K);G.disque(76,-139,2.6,k([40,30,46]));
  if(sel){G.rect(-22,-92,46,50,k(sel));G.rect(-22,-76,46,8,k(mix(sel,[255,255,255],.45)))}G.rendre()}
const LA=['#FBF6EA','#C98E60','#EBD2AA'].map(hex);
Objets.animal=(o,v)=>{if(o.et>1)return;G.garder();G.dep(o.x,o.y);G.tour(o.a||0);G.ech(.0105);animalCorps(0,0,1,o.vx>1?1:.12,v.T+o.ph,T(LA[o.c],.35),null);G.rendre()};
// l'ancien du village : endormi, puis en selle
PX.ancien=(x,y,a,t,et)=>{G.garder();G.dep(x,y);G.tour(a);G.ech(.0122);const vi=k(T([107,63,160],.5)),ch=k(T([128,86,44],.4)),bl=k(T([250,248,240],.5)),pe=k(T([233,192,154],.4)),bo=k(T([120,78,40],.3));let y0=0;
  if(et){animalCorps(0,0,1.05,1,t,T([226,220,206],.35),T([196,54,40],.6));y0=-86+Math.sin(t*11)*3}else{animalCorps(110,0,1.05,.0,0,T([226,220,206],.35),T([196,54,40],.6));y0=0}
  G.poly([-26,y0,-22,y0-52,-6,y0-74,14,y0-70,26,y0-40,28,y0],vi);G.disque(6,y0-86,15,pe);G.poly([4,y0-82,22,y0-84,16,y0-46,6,y0-58],bl);G.tri(-26,y0-90,38,y0-90,6,y0-116,ch);
  if(et){G.trait(16,y0-46,40,y0-36,12,vi);G.trait(18,y0-14,72,y0-112+Math.sin(t*8)*6,6,bo)}else{G.trait(-34,y0-2,-40,y0-120,6,bo);for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;G.disque(30+q*30,y0-110-q*50,4+q*5,k([255,255,255],.6*(1-q)))}}
  G.rendre()};
PX.lemurien=(x,y,a,t,air)=>{G.garder();G.dep(x,y);G.tour(a);G.ech(.0125);const c=k(T([92,66,84],.35)),d=k(T([240,226,214],.4)),n2=k(T([44,32,48],.3)),m=Math.sin(t*15)*22;
  let px=-34,py=-46;for(let i=0;i<9;i++){const u=i/8,X=-34-u*52-Math.sin(u*3)*14,Y=-46-u*70+Math.sin(t*6-u*3)*10*u;G.trait(px,py,X,Y,13,i%2?d:n2);px=X;py=Y}
  G.trait(-26,-40,-30+(air?-20:m),-4,12,c,8);G.trait(22,-40,26+(air?26:-m),-4,12,c,8);G.trait(-22,-40,-12-(air?26:m),-4,12,n2,8);G.trait(-26,-46,26,-50,34,c);G.trait(24,-54,40,-70,20,c);G.disque(44,-78,18,d);G.tri(30,-88,32,-108,44,-92,c);G.tri(46,-92,58,-108,58,-88,c);G.disque(50,-80,6,k([255,190,60]));G.disque(51,-80,3,n2);G.tri(56,-78,70,-72,56,-68,n2);G.rendre()};
// image fixe d'un planchiste pour les menus
PX.vignette=(i,w=300,h=300)=>{const sv=[G.W,G.H,G.r],li=C.li,ho=Wx.brume;C.li=[1,1,1];Wx.brume=0;G.taille(w,h,1);G.debut();G.gl.clearColor(0,0,0,1);const im=[];
  for(const f of[[255,255,255],[0,0,0]]){G.debut();G.rect(0,0,w,h,k(f));const p=PX.pose;PX.pose=PO.glisse.slice();G.mat(1.12,0,0,1.12,w*.55,h*.88);const q=PERSOS[i];for(let j=0;j<n;j++){const u=j/(n-1);ox[j]=rx[j];oy[j]=ry[j];rx[j]=8-u*132;ry[j]=-150+Math.sin(u*5.2+.3)*20*Math.min(1,u*3)+(i===4?52:0)}G.ruban(rx,ry,n,u=>20*(1-u*.35),k(q.R));PX.planchiste(0,0,0,i,{U:1,T:0});PX.pose=p;G.envoi();const b=new Uint8Array(w*h*4);G.gl.readPixels(0,0,w,h,G.gl.RGBA,G.gl.UNSIGNED_BYTE,b);im.push(b)}
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),D=x.createImageData(w,h);for(let y=0;y<h;y++)for(let X=0;X<w;X++){const a=((h-1-y)*w+X)*4,b=(y*w+X)*4,al=255-(im[0][a]-im[1][a]+im[0][a+1]-im[1][a+1]+im[0][a+2]-im[1][a+2])/3;D.data[b+3]=al;if(al>2)for(let j=0;j<3;j++)D.data[b+j]=Math.min(255,im[1][a+j]*255/al)}x.putImageData(D,0,0);C.li=li;Wx.brume=ho;G.taille(...sv);return c.toDataURL()};
}
