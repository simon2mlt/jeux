// Affichage par la puce graphique (WebGL). Tout est dessiné d'avance dans une seule planche,
// puis chaque image ne fait qu'envoyer des rectangles : presque rien à calculer pour le téléphone.
{
const cv=document.getElementById('scene');let gl=null,prog,buf,tex,W=0,H=0,D=1,RES=1,ok=false;
const MAX=4000,ab=new ArrayBuffer(MAX*4*20),F=new Float32Array(ab),U=new Uint32Array(ab);let n=0;
const Z={},P=2048;                                       // Z : zones de la planche
// matrice courante (translation, échelle, demi-tour)
let ax=1,ay=1,tx=0,ty=0;const pile=[];
const CH={};const coul=h=>{let c=CH[h];if(c)return c;if(h[0]==='#'){const s=h.length===4?h.slice(1).replace(/./g,'$&$&'):h.slice(1);c=[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]}else c=[255,255,255];return CH[h]=c};
const pk=(c,a)=>{if(a<0)a=0;else if(a>1)a=1;return((a*255+.5)<<24|(c[2]*a+.5)<<16|(c[1]*a+.5)<<8|(c[0]*a+.5))>>>0};
const mel=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
function init(){
  gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p,q;attribute vec4 c;uniform vec2 r;varying vec2 u;varying vec4 k;void main(){u=q;k=c;gl_Position=vec4(p.x*r.x-1.,1.-p.y*r.y,0.,1.);}'));
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying highp vec2 u;varying vec4 k;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u)*k;}'));gl.linkProgram(prog);gl.useProgram(prog);
  buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,ab.byteLength,gl.DYNAMIC_DRAW);
  const ix=new Uint16Array(MAX*6);for(let i=0;i<MAX;i++)ix.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  const a=(s,k,t,z,o)=>{const l=gl.getAttribLocation(prog,s);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,t,z,20,o)};a('p',2,gl.FLOAT,false,0);a('q',2,gl.FLOAT,false,8);a('c',4,gl.UNSIGNED_BYTE,true,16);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return true}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});cv.addEventListener('webglcontextrestored',()=>{if(init()&&R.refaire)R.refaire()});
// --- planche
let pl,px,cx,cy,ch;function planche(faire){
  if(!gl&&!init())return false;pl=document.createElement('canvas');pl.width=pl.height=P;px=pl.getContext('2d');cx=2;cy=2;ch=0;
  zone('blanc',8,8,1,x=>{x.fillStyle='#fff';x.fillRect(-1,-1,10,10)},3);faire(zone);
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pl);pl.width=pl.height=1;pl=px=null;ok=true;return true}
// w,h en unités de dessin, e : pixels par unité, b : bord rentré (pour les aplats)
function zone(nom,w,h,e,f,b=0){const a=Math.ceil(w*e),c=Math.ceil(h*e);if(cx+a+4>P){cx=2;cy+=ch+4;ch=0}if(cy+c+4>P){console.warn('planche pleine',nom);Z[nom]=Z.blanc;return}
  px.save();px.beginPath();px.rect(cx-1,cy-1,a+2,c+2);px.clip();px.translate(cx,cy);px.scale(e,e);f(px);px.restore();Z[nom]={u:(cx+b)/P,v:(cy+b)/P,U:(cx+a-b)/P,V:(cy+c-b)/P,w,h};cx+=a+4;ch=Math.max(ch,c)}
// --- envoi
function vider(){if(!n)return;gl.bufferSubData(gl.ARRAY_BUFFER,0,n===MAX?ab:new Uint8Array(ab,0,n*80));gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0);n=0}
function som(i,x,y,u,v,c){F[i]=x*ax+tx;F[i+1]=y*ay+ty;F[i+2]=u;F[i+3]=v;U[i+4]=c}
function quad(x0,y0,x1,y1,x2,y2,x3,y3,u,v,uu,vv,c0,c1,c2,c3){if(n>=MAX)vider();const i=n++*20;som(i,x0,y0,u,v,c0);som(i+5,x1,y1,uu,v,c1);som(i+10,x2,y2,uu,vv,c2);som(i+15,x3,y3,u,vv,c3)}
const BL=[255,255,255];
function im(nom,x,y,w,h,a=1,c=BL){const z=Z[nom],k=pk(c,a);quad(x,y,x+w,y,x+w,y+h,x,y+h,z.u,z.v,z.U,z.V,k,k,k,k)}
function tour(nom,x,y,w,h,r,a=1,c=BL){const z=Z[nom],k=pk(c,a),C=Math.cos(r),S=Math.sin(r),A=w/2*C,B=w/2*S,E=-h/2*S,G=h/2*C;quad(x-A-E,y-B-G,x+A-E,y+B-G,x+A+E,y+B+G,x-A+E,y-B+G,z.u,z.v,z.U,z.V,k,k,k,k)}
function rect(x,y,w,h,c,a=1,c2=c,a2=a){const z=Z.blanc,k=pk(c,a),q=pk(c2,a2);quad(x,y,x+w,y,x+w,y+h,x,y+h,z.u,z.v,z.U,z.V,k,k,q,q)}
const quatre=(p,c,a,a2=a)=>{const z=Z.blanc,k=pk(c,a),q=pk(c,a2);quad(p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7],z.u,z.v,z.U,z.V,k,k,q,q)};
// rectangle à coins ronds de n'importe quelle taille, avec dégradé vertical
function rond(x,y,w,h,r,c,a=1,c2=c,a2=a){const z=Z.coin;r=Math.min(r,w/2,h/2);const um=(z.u+z.U)/2,vm=(z.v+z.V)/2,t=r/h,k0=pk(c,a),k3=pk(c2,a2),k1=pk(mel(c,c2,t),a+(a2-a)*t),k2=pk(mel(c,c2,1-t),a+(a2-a)*(1-t));
  const L=(y0,y1,v0,v1,p,q)=>{quad(x,y0,x+r,y0,x+r,y1,x,y1,z.u,v0,um,v1,p,p,q,q);if(w>2*r)quad(x+r,y0,x+w-r,y0,x+w-r,y1,x+r,y1,um,v0,um,v1,p,p,q,q);quad(x+w-r,y0,x+w,y0,x+w,y1,x+w-r,y1,um,v0,z.U,v1,p,p,q,q)};
  L(y,y+r,z.v,vm,k0,k1);if(h>2*r)L(y+r,y+h-r,vm,vm,k1,k2);L(y+h-r,y+h,vm,z.V,k2,k3)}
// ruban : suite de points, bords adoucis
function ruban(pt,m,lg,c,a,c2=c,frac=1){const z=Z.bord,um=(z.v+z.V)/2;let px0,py0,nx0,ny0,k0;for(let i=0;i<m;i++){const x=pt[i*2],y=pt[i*2+1],i0=i?i-1:0,i1=i<m-1?i+1:i;let dx=pt[i1*2]-pt[i0*2],dy=pt[i1*2+1]-pt[i0*2+1];const l=Math.hypot(dx,dy)||1,nx=-dy/l*lg/2,ny=dx/l*lg/2,k=pk(mel(c,c2,i/(m-1)*frac),a);
    if(i)quad(px0-nx0,py0-ny0,px0+nx0,py0+ny0,x+nx,y+ny,x-nx,y-ny,z.u,um,z.U,um,k0,k0,k,k);px0=x;py0=y;nx0=nx;ny0=ny;k0=k}}
// --- texte : chaque lettre a son contour et son plein, teintés à la volée
const G={},gros='0123456789',petit='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZéèêàùçÉ+×!,.:’%';
function lettres(e){for(const[s,t]of[[gros,150],[petit,78]]){px.font=`900 ${t}px Montserrat,system-ui,sans-serif`;const b=t*.24,hh=t*1.36;for(const c of s){px.font=`900 ${t}px Montserrat,system-ui,sans-serif`;const w=px.measureText(c).width;G[c]=w/t;for(const k of['p','c'])zone(k+c,w+2*b,hh,1,x=>{x.font=`900 ${t}px Montserrat,system-ui,sans-serif`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';x.fillStyle=x.strokeStyle='#fff';if(k==='c'){x.lineWidth=t*.24;x.strokeText(c,b,hh*.52);}x.fillText(c,b,hh*.52)})}}}
const large=(s,t)=>{let w=0;for(let i=0;i<s.length;i++)w+=(G[s[i]]??.27)*t;return w};
function texte(s,x,y,t,o){s=''+s;const a=o.a??1,w=large(s,t),x0=x-w/2,b=t*.24,hh=t*1.36,c=coul(o.c||'#fff'),c2=o.c2?coul(o.c2):c;
  for(let p=o.b?0:1;p<2;p++){let q=x0;for(let i=0;i<s.length;i++){const l=s[i],g=G[l];if(g===undefined){q+=t*.27;continue}const z=Z[(p?'p':'c')+l],k=pk(p?c:coul(o.b),a),m=pk(p?c2:coul(o.b),a);quad(q-b,y-hh/2,q+g*t+b,y-hh/2,q+g*t+b,y+hh/2,q-b,y+hh/2,z.u,z.v,z.U,z.V,k,k,m,m);q+=g*t}}}
// --- cadre
function taille(w,h,res){W=w;H=h;RES=res;const a=Math.round(w*res),b=Math.round(h*res);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}cv.style.width=w+'px';cv.style.height=h+'px'}
function debut(){if(!ok)return false;n=0;ax=ay=1;tx=ty=0;pile.length=0;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(gl.getUniformLocation?debut.u||(debut.u=gl.getUniformLocation(prog,'r')):0,2/W,2/H);return true}
const R={init,planche,zone:(...a)=>zone(...a),lettres,im,tour,rect,quatre,rond,ruban,texte,large,coul,taille,debut,fin:vider,Z,get res(){return RES},get pret(){return ok},
  garder(){pile.push(ax,ay,tx,ty)},rendre(){ty=pile.pop();tx=pile.pop();ay=pile.pop();ax=pile.pop()},bouger(x,y){tx+=x*ax;ty+=y*ay},retourner(){ax=-ax;ay=-ay},echelle(k){ax*=k;ay*=k},
  couper(x,y,w,h){vider();if(x===null)gl.disable(gl.SCISSOR_TEST);else{gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.round(x*RES),Math.round((H-y-h)*RES),Math.round(w*RES),Math.round(h*RES))}}};
cv.addEventListener('webglcontextrestored',()=>{debut.u=null},true);
window.R=R;
}
