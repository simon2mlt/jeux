// Rendu WebGL : tout le décor est en triangles colorés, envoyés en un ou deux lots par image.
{
const cv=document.getElementById('scene');
const gl=cv.getContext('webgl',{alpha:false,antialias:true,depth:false,stencil:false,powerPreference:'high-performance'});
const MAXV=65000,B=new ArrayBuffer(MAXV*20),F=new Float32Array(B),U=new Uint32Array(B),I=new Uint16Array(MAXV*3);
let nv=0,ni=0,a=1,b=0,c=0,d=1,e=0,f=0,prog,uv,tex,vbo,ibo,pile=[];
const G=window.G={W:1,H:1,lots:0,sommets:0,cv,gl};
const VS='attribute vec2 p;attribute vec2 t;attribute vec4 k;uniform vec2 v;varying vec2 w;varying vec4 q;void main(){w=t;q=vec4(k.rgb*k.a,k.a);gl_Position=vec4(p.x*v.x-1.,1.-p.y*v.y,0.,1.);}';
const FS='precision mediump float;varying vec2 w;varying vec4 q;uniform sampler2D s;void main(){float m=texture2D(s,w).a;float n=fract(sin(dot(mod(gl_FragCoord.xy,97.),vec2(12.9898,78.233)))*437.5453)-.5;gl_FragColor=q*m+n*q.a*m*.0075;}';
function planche(){ // textures douces : halo, silhouettes floues du premier plan
  const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,16,16);
  const im=x.createImageData(256,256);for(let j=0;j<256;j++)for(let i=0;i<256;i++){const r=Math.hypot(i-127.5,j-127.5)/127,o=(j*256+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=r>=1?0:255*Math.pow(1-r,1.9)}x.putImageData(im,20,0);
  const flou=(X,Y,w,h,fl,fn)=>{x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.shadowColor='#fff';x.shadowBlur=fl;x.shadowOffsetX=3000;x.translate(X-3000,Y);x.fillStyle=x.strokeStyle='#fff';fn();x.restore()};
  // sapin
  flou(300,0,300,620,11,()=>{x.beginPath();x.moveTo(150,14);let y=14;for(let k=0;k<6;k++){const l=34+k*19,h=92+k*4;x.quadraticCurveTo(150+l*.35,y+h*.65,150+l,y+h);x.lineTo(150+l*.38,y+h-8);y+=h-8}x.lineTo(168,612);x.lineTo(132,612);y=14+[0,1,2,3,4,5].reduce((s,k)=>s+84+k*4,0);for(let k=5;k>=0;k--){const l=34+k*19,h=92+k*4;x.lineTo(150-l*.38,y);x.lineTo(150-l,y+8);y-=h-8;x.quadraticCurveTo(150-l*.35,y+h*.65,150,y+(k?10:0))}x.fill()});
  // palmier
  flou(610,0,410,620,10,()=>{x.lineWidth=30;x.lineCap='round';x.beginPath();x.moveTo(150,620);x.quadraticCurveTo(175,340,215,130);x.stroke();for(const[q,l,h]of[[-1,165,95],[1,150,95],[-1,140,-5],[1,132,-5],[-1,80,-60],[1,80,-60]]){x.beginPath();x.moveTo(215,130);x.quadraticCurveTo(215+q*l*.5,130-90+h*.2,215+q*l,130+h);x.quadraticCurveTo(215+q*l*.55,130-28+h*.3,215,130);x.fill();x.lineWidth=16;x.stroke()}});
  // roche et touffe
  flou(0,640,420,300,12,()=>{x.beginPath();x.moveTo(0,300);x.lineTo(20,150);x.lineTo(90,60);x.lineTo(210,30);x.lineTo(300,90);x.lineTo(390,220);x.lineTo(410,300);x.fill()});
  flou(440,640,400,300,9,()=>{x.lineWidth=13;x.lineCap='round';for(let i=0;i<13;i++){const q=(i-6)/6;x.beginPath();x.moveTo(200+q*30,300);x.quadraticCurveTo(200+q*80,150,200+q*180,60+q*q*150);x.stroke()}});
  return c}
const uvs={halo:[20,0,256,256],sapin:[300,0,300,620],palmier:[610,0,410,620],roche:[0,640,420,300],touffe:[440,640,400,300]};
function init(){
  const sh=(t,s)=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())console.error(gl.getShaderInfoLog(h));return h};
  prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(prog,0,'p');gl.bindAttribLocation(prog,1,'t');gl.bindAttribLocation(prog,2,'k');gl.linkProgram(prog);gl.useProgram(prog);uv=gl.getUniformLocation(prog,'v');
  vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,B.byteLength,gl.DYNAMIC_DRAW);ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I.byteLength,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(0,2,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,8);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,20,16);
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,planche());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
init();cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',init);
const Z=8/1024;
G.taille=(w,h,r)=>{G.W=w;G.H=h;G.r=r;cv.width=Math.round(w*r);cv.height=Math.round(h*r)};
G.debut=()=>{nv=ni=0;G.lots=G.sommets=0;a=d=1;b=c=e=f=0;pile.length=0;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uv,2/G.W,2/G.H)};
G.envoi=()=>{if(!ni)return;gl.bufferSubData(gl.ARRAY_BUFFER,0,F.subarray(0,nv*5));gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,I.subarray(0,ni));gl.drawElements(gl.TRIANGLES,ni,gl.UNSIGNED_SHORT,0);G.lots++;G.sommets+=nv;nv=ni=0};
const place=n=>{if(nv+n>MAXV)G.envoi()};
// repère courant
G.mat=(A,B2,C,D,E,F2)=>{a=A;b=B2;c=C;d=D;e=E;f=F2};
G.garder=()=>pile.push(a,b,c,d,e,f);G.rendre=()=>{f=pile.pop();e=pile.pop();d=pile.pop();c=pile.pop();b=pile.pop();a=pile.pop()};
G.dep=(x,y)=>{e+=a*x+c*y;f+=b*x+d*y};
G.tour=q=>{const s=Math.sin(q),k=Math.cos(q),A=a*k+c*s,B2=b*k+d*s;c=c*k-a*s;d=d*k-b*s;a=A;b=B2};
G.ech=(x,y=x)=>{a*=x;b*=x;c*=y;d*=y};
G.pen=k=>{c+=a*k;d+=b*k};
const S=(x,y,k)=>{const o=nv*5;F[o]=a*x+c*y+e;F[o+1]=b*x+d*y+f;F[o+2]=F[o+3]=Z;U[o+4]=k;return nv++};
const T=(i,j,k)=>{I[ni++]=i;I[ni++]=j;I[ni++]=k};
G.tri=(x1,y1,x2,y2,x3,y3,k,k2=k,k3=k)=>{place(3);T(S(x1,y1,k),S(x2,y2,k2),S(x3,y3,k3))};
G.quad=(x1,y1,x2,y2,x3,y3,x4,y4,k,k2=k)=>{place(4);const i=S(x1,y1,k);S(x2,y2,k);S(x3,y3,k2);S(x4,y4,k2);T(i,i+1,i+2);T(i,i+2,i+3)};
G.rect=(x,y,w,h,k,k2=k)=>G.quad(x,y,x+w,y,x+w,y+h,x,y+h,k,k2);
G.poly=(p,k,k2)=>{const n=p.length/2;place(n);let i0;if(k2===undefined){i0=S(p[0],p[1],k);for(let i=1;i<n;i++)S(p[2*i],p[2*i+1],k)}else{let y0=1e9,y1=-1e9;for(let i=1;i<p.length;i+=2){y0=Math.min(y0,p[i]);y1=Math.max(y1,p[i])}for(let i=0;i<n;i++){const j=S(p[2*i],p[2*i+1],p[2*i+1]>(y0+y1)/2?k2:k);if(!i)i0=j}}for(let i=2;i<n;i++)T(i0,i0+i-1,i0+i)};
const CO=[],SI=[];for(let i=0;i<=64;i++){CO.push(Math.cos(i/32*Math.PI));SI.push(Math.sin(i/32*Math.PI))}
G.disque=(x,y,r,k,ry=r,p=0)=>{const pas=p||(r*Math.abs(a)+r*Math.abs(b)>9?2:4),n=64/pas;place(n+1);const o=S(x,y,k);for(let i=0;i<n;i++)S(x+r*CO[i*pas],y+ry*SI[i*pas],k);for(let i=1;i<n;i++)T(o,o+i,o+i+1);T(o,o+n,o+1)};
// trait épais à bouts ronds, largeur variable
G.trait=(x1,y1,x2,y2,w1,k,w2=w1)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1e-6,nx=-dy/l,ny=dx/l;place(18);const A=Math.atan2(ny,nx),r1=w1/2,r2=w2/2,i0=S(x1+nx*r1,y1+ny*r1,k);for(let i=1;i<=6;i++){const q=A+i*Math.PI/6;S(x1+Math.cos(q)*r1,y1+Math.sin(q)*r1,k)}for(let i=0;i<=6;i++){const q=A+Math.PI+i*Math.PI/6;S(x2+Math.cos(q)*r2,y2+Math.sin(q)*r2,k)}for(let i=2;i<14;i++)T(i0,i0+i-1,i0+i)};
G.fil=(x1,y1,x2,y2,w,k)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1e-6,nx=-dy/l*w/2,ny=dx/l*w/2;G.quad(x1+nx,y1+ny,x2+nx,y2+ny,x2-nx,y2-ny,x1-nx,y1-ny,k)};
// ruban : liste de points, largeur par point
G.ruban=(X,Y,n,larg,k,dec=0)=>{place(n*2);let i0=-1;for(let i=0;i<n;i++){const p=Math.max(0,i-1),q=Math.min(n-1,i+1),dx=X[q]-X[p],dy=Y[q]-Y[p],l=Math.hypot(dx,dy)||1e-6,w=typeof larg==='number'?larg/2:larg(i/(n-1))/2,nx=-dy/l,ny=dx/l,j=S(X[i]+nx*(w+dec),Y[i]+ny*(w+dec),k);S(X[i]-nx*(w-dec),Y[i]-ny*(w-dec),k);if(i0<0)i0=j;else{T(j-2,j-1,j);T(j-1,j+1,j)}}};
// bande de terrain : colonnes haut et bas
let bi=-1;G.bande=()=>{bi=-1};
G.col=(x,y1,y2,k1,k2)=>{if(nv+2>MAXV){G.envoi();bi=-1}const j=S(x,y1,k1);S(x,y2,k2);if(bi>=0){T(bi,bi+1,j);T(bi+1,j+1,j)}bi=j};
G.image=(nom,x,y,w,h,k,ox=0)=>{const u=uvs[nom];place(4);const i=nv,x0=(u[0]+1)/1024,y0=(u[1]+1)/1024,x1=(u[0]+u[2]-1)/1024,y1=(u[1]+u[3]-1)/1024;for(const[X,Y,s,t]of[[x+ox,y,x0,y0],[x+w+ox,y,x1,y0],[x+w,y+h,x1,y1],[x,y+h,x0,y1]]){const o=nv*5;S(X,Y,k);F[o+2]=s;F[o+3]=t}T(i,i+1,i+2);T(i,i+2,i+3)};
G.halo=(x,y,r,k,ry=r)=>G.image('halo',x-r,y-ry,2*r,2*ry,k);
// couleurs : tableaux [r,v,b] pour les calculs, entiers pour le rendu
G.hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
G.mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t];
G.k=(p,o=1)=>((o*255&255)<<24|(p[2]&255)<<16|(p[1]&255)<<8|p[0]&255)>>>0;
}
