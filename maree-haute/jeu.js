(()=>{var wm=Object.defineProperty;var Bc=(n,e)=>{for(var t in e)wm(n,t,{get:e[t],enumerable:!0})};var Hh={};Bc(Hh,{cam:()=>It,caseSous:()=>Pa,chargerCarte:()=>bc,ecran:()=>wc,evenement:()=>Mc,grain:()=>tn,hauteur:()=>zs,image:()=>Vh,init:()=>Oh,mesure:()=>j1,options:()=>In,pointage:()=>At,redessiner:()=>kh,redimensionner:()=>Sc,renderer:()=>Gt,vignettes:()=>Gh,vue:()=>nt});var Tm=0,Tf=1,Em=2;var Ud=1,Gu=2,Ci=3,Ki=0,xn=1,zn=2,Zi=0,lr=1,yo=2,Ef=3,Af=4,Am=5,ys=100,Cm=101,Rm=102,Im=103,Pm=104,Lm=200,Dm=201,Um=202,Nm=203,vl=204,_l=205,Fm=206,Bm=207,Om=208,zm=209,km=210,Vm=211,Gm=212,Hm=213,Wm=214,yl=0,bl=1,Ml=2,dr=3,Sl=4,wl=5,Tl=6,El=7,Nd=0,Xm=1,qm=2,Ji=0,Ym=1,$m=2,Zm=3,Jm=4,Km=5,Qm=6,jm=7;var Fd=300,pr=301,mr=302,Al=303,Cl=304,Yo=306,Rl=1e3,Ss=1001,Il=1002,En=1003,e0=1004;var Ga=1005;var fi=1006,Oc=1007;var ws=1008;var Li=1009,Bd=1010,Od=1011,ra=1012,Hu=1013,Ts=1014,di=1015,Ls=1016,Wu=1017,Xu=1018,gr=1020,zd=35902,kd=1021,Vd=1022,ii=1023,Gd=1024,Hd=1025,ur=1026,xr=1027,qu=1028,Yu=1029,Wd=1030,$u=1031;var Zu=1033,mo=33776,go=33777,xo=33778,vo=33779,Pl=35840,Ll=35841,Dl=35842,Ul=35843,Nl=36196,Fl=37492,Bl=37496,Ol=37808,zl=37809,kl=37810,Vl=37811,Gl=37812,Hl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,$l=37818,Zl=37819,Jl=37820,Kl=37821,_o=36492,Ql=36494,jl=36495,Xd=36283,eu=36284,tu=36285,nu=36286;var bo=2300,iu=2301,zc=2302,Cf=2400,Rf=2401,If=2402;var t0=3200,n0=3201;var qd=0,i0=1,$i="",gn="srgb",ss="srgb-linear",$o="linear",vt="srgb";var qs=7680;var Pf=519,s0=512,r0=513,a0=514,Yd=515,o0=516,c0=517,l0=518,u0=519,Lf=35044,$d=35048;var Df="300 es",Ri=2e3,Mo=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,su=180/Math.PI;function wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function on(n,e,t){return Math.max(e,Math.min(t,n))}function h0(n,e){return(n%e+e)%e}function Vc(n,e,t){return(1-t)*n+t*e}function qr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ce=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],w=s[1],y=s[4],v=s[7],D=s[2],E=s[5],A=s[8];return r[0]=a*x+o*w+c*D,r[3]=a*m+o*y+c*E,r[6]=a*p+o*v+c*A,r[1]=l*x+u*w+h*D,r[4]=l*m+u*y+h*E,r[7]=l*p+u*v+h*A,r[2]=f*x+d*w+g*D,r[5]=f*m+d*y+g*E,r[8]=f*p+d*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new Je;function Zd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function f0(){let n=So("canvas");return n.style.display="block",n}var Uf={};function jr(n){n in Uf||(Uf[n]=!0,console.warn(n))}function d0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function p0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(n.r=Pi(n.r),n.g=Pi(n.g),n.b=Pi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(n.r=hr(n.r),n.g=hr(n.g),n.b=hr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?$o:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nf=[.64,.33,.3,.6,.15,.06],Ff=[.2126,.7152,.0722],Bf=[.3127,.329],Of=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[ss]:{primaries:Nf,whitePoint:Bf,transfer:$o,toXYZ:Of,fromXYZ:zf,luminanceCoefficients:Ff,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:Nf,whitePoint:Bf,transfer:vt,toXYZ:Of,fromXYZ:zf,luminanceCoefficients:Ff,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}});var Ys,ru=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ys===void 0&&(Ys=So("canvas")),Ys.width=e.width,Ys.height=e.height;let i=Ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ru.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,vn=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=fi,a=ws,o=ii,c=Li,l=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=wr(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rl:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case Il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rl:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case Il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Fd;vn.DEFAULT_ANISOTROPY=1;var Lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,D=(p+1)/2,E=(u+f)/4,A=(h+x)/4,L=(g+m)/4;return y>v&&y>D?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=L/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=A/r,s=L/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-x)/w,this.z=(f-u)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},au=class extends Qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends au{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},To=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ou=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-o,p=c*f+l*d+u*g+h*x,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let D=Math.sqrt(y),E=Math.atan2(D,p*w);m=Math.sin(m*E)/D,o=Math.sin(o*E)/D}let v=o*w;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+x*v,m===1-o){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-o*d,e[t+2]=l*g+u*d+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new I,kf=new Vn,si=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Wa.subVectors(this.max,Yr),$s.subVectors(e.a,Yr),Zs.subVectors(e.b,Yr),Js.subVectors(e.c,Yr),Gi.subVectors(Zs,$s),Hi.subVectors(Js,Zs),ds.subVectors($s,Js);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-ds.z,ds.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,ds.z,0,-ds.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-ds.y,ds.x,0];return!Xc(t,$s,Zs,Js,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,$s,Zs,Js,Wa))?!1:(Xa.crossVectors(Gi,Hi),t=[Xa.x,Xa.y,Xa.z],Xc(t,$s,Zs,Js,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,Ha=new si,$s=new I,Zs=new I,Js=new I,Gi=new I,Hi=new I,ds=new I,Yr=new I,Wa=new I,Xa=new I,ps=new I;function Xc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ps.fromArray(n,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var v0=new si,$r=new I,qc=new I,Es=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):v0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(qc)),this.expandByPoint($r.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new I,Yc=new I,qa=new I,Wi=new I,$c=new I,Ya=new I,Zc=new I,Eo=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Wi.dot(this.direction),c=-Wi.dot(qa),l=Wi.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yc).addScaledVector(qa,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){$c.subVectors(t,e),Ya.subVectors(i,e),Zc.crossVectors($c,Ya);let a=this.direction.dot(Zc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);let c=o*this.direction.dot(Ya.crossVectors(Wi,Ya));if(c<0)return null;let l=o*this.direction.dot($c.cross(Wi));if(l<0||c+l>a)return null;let u=-o*Wi.dot(Zc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,s,r,a,o,c,l,u,h,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,d,g,x,m)}set(e,t,i,s,r,a,o,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,y0)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Xi.crossVectors(i,wn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Xi.crossVectors(i,wn)),Xi.normalize(),$a.crossVectors(wn,Xi),s[0]=Xi.x,s[4]=$a.x,s[8]=wn.x,s[1]=Xi.y,s[5]=$a.y,s[9]=wn.y,s[2]=Xi.z,s[6]=$a.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],w=i[3],y=i[7],v=i[11],D=i[15],E=s[0],A=s[4],L=s[8],S=s[12],_=s[1],P=s[5],k=s[9],O=s[13],B=s[2],X=s[6],V=s[10],ee=s[14],W=s[3],he=s[7],ye=s[11],Ce=s[15];return r[0]=a*E+o*_+c*B+l*W,r[4]=a*A+o*P+c*X+l*he,r[8]=a*L+o*k+c*V+l*ye,r[12]=a*S+o*O+c*ee+l*Ce,r[1]=u*E+h*_+f*B+d*W,r[5]=u*A+h*P+f*X+d*he,r[9]=u*L+h*k+f*V+d*ye,r[13]=u*S+h*O+f*ee+d*Ce,r[2]=g*E+x*_+m*B+p*W,r[6]=g*A+x*P+m*X+p*he,r[10]=g*L+x*k+m*V+p*ye,r[14]=g*S+x*O+m*ee+p*Ce,r[3]=w*E+y*_+v*B+D*W,r[7]=w*A+y*P+v*X+D*he,r[11]=w*L+y*k+v*V+D*ye,r[15]=w*S+y*O+v*ee+D*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*o*f+i*l*f+s*o*d-i*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+m*(+t*l*h-t*o*d-r*a*h+i*a*d+r*o*u-i*l*u)+p*(-s*o*u-t*c*h+t*o*f+s*a*h-i*a*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=h*m*l-x*f*l+x*c*d-o*m*d-h*c*p+o*f*p,y=g*f*l-u*m*l-g*c*d+a*m*d+u*c*p-a*f*p,v=u*x*l-g*h*l+g*o*d-a*x*d-u*o*p+a*h*p,D=g*h*c-u*x*c-g*o*f+a*x*f+u*o*m-a*h*m,E=t*w+i*y+s*v+r*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=w*A,e[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*p-i*f*p)*A,e[2]=(o*m*r-x*c*r+x*s*l-i*m*l-o*s*p+i*c*p)*A,e[3]=(h*c*r-o*f*r-h*s*l+i*f*l+o*s*d-i*c*d)*A,e[4]=y*A,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*A,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*A,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*d+t*c*d)*A,e[8]=v*A,e[9]=(g*h*r-u*x*r-g*i*d+t*x*d+u*i*p-t*h*p)*A,e[10]=(a*x*r-g*o*r+g*i*l-t*x*l-a*i*p+t*o*p)*A,e[11]=(u*o*r-a*h*r-u*i*l+t*h*l+a*i*d-t*o*d)*A,e[12]=D*A,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*A,e[14]=(g*o*s-a*x*s-g*i*c+t*x*c+a*i*m-t*o*m)*A,e[15]=(a*h*s-u*o*s+u*i*c-t*h*c-a*i*f+t*o*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,x=a*u,m=a*h,p=o*h,w=c*l,y=c*u,v=c*h,D=i.x,E=i.y,A=i.z;return s[0]=(1-(x+p))*D,s[1]=(d+v)*D,s[2]=(g-y)*D,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+y)*A,s[9]=(m-w)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),o=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,u=1/a,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ri){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(o===Ri)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Mo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ri){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*l,d=(i+s)*u,g,x;if(o===Ri)g=(a+r)*h,x=-2*h;else if(o===Mo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ks=new I,ei=new je,_0=new I(0,0,0),y0=new I(1,1,1),Xi=new I,$a=new I,wn=new I,Vf=new je,Gf=new Vn,_n=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b0=0,Hf=new I,Qs=new Vn,Ti=new je,Za=new I,Zr=new I,M0=new I,S0=new Vn,Wf=new I(1,0,0),Xf=new I(0,1,0),qf=new I(0,0,1),Yf={type:"added"},w0={type:"removed"},js={type:"childadded",child:null},Jc={type:"childremoved",child:null},Qt=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new _n,i=new Vn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Je}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Hf.copy(e).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Za.copy(e):Za.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Zr,Za,this.up):Ti.lookAt(Za,Zr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w0),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new I,Ei=new I,Kc=new I,Ai=new I,er=new I,tr=new I,$f=new I,Qc=new I,jc=new I,el=new I,tl=new Lt,nl=new Lt,il=new Lt,bs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ti.subVectors(s,t),Ei.subVectors(i,t),Kc.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Ei),c=ti.dot(Kc),l=Ei.dot(Ei),u=Ei.dot(Kc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,i),il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(nl,r.y),a.addScaledVector(il,r.z),a}static isFrontFacing(e,t,i,s){return ti.subVectors(i,t),Ei.subVectors(e,t),ti.cross(Ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,i),tr.subVectors(r,i),Qc.subVectors(e,i);let c=er.dot(Qc),l=tr.dot(Qc);if(c<=0&&l<=0)return t.copy(i);jc.subVectors(e,s);let u=er.dot(jc),h=tr.dot(jc);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(er,a);el.subVectors(e,r);let d=er.dot(el),g=tr.dot(el);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(tr,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return $f.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector($f,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(i).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=h0(e,1),t=on(t,0,1),i=on(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return ot.fromWorkingColorSpace(an.copy(this),e),Math.round(on(an.r*255,0,255))*65536+Math.round(on(an.g*255,0,255))*256+Math.round(on(an.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=gn){ot.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Ja);let i=Vc(qi.h,Ja.h,t),s=Vc(qi.s,Ja.s,t),r=Vc(qi.l,Ja.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Te;Te.NAMES=Jd;var T0=0,As=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=wr(),this.name="",this.blending=lr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=_l,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vr=class extends As{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new I,Ka=new ce,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lf&&(e.usage=this.usage),e}};var Ao=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Co=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},E0=0,On=new je,rl=new Qt,nr=new I,Tn=new si,Jr=new si,Kt=new I,Ot=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?Co:Ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Tn.min,Jr.min),Tn.expandByPoint(Kt),Kt.addVectors(Tn.max,Jr.max),Tn.expandByPoint(Kt)):(Tn.expandByPoint(Jr.min),Tn.expandByPoint(Jr.max))}Tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Kt.fromBufferAttribute(o,l),c&&(nr.fromBufferAttribute(e,l),Kt.add(nr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new I,c[L]=new I;let l=new I,u=new I,h=new I,f=new ce,d=new ce,g=new ce,x=new I,m=new I;function p(L,S,_){l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,_),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[L].add(x),o[S].add(x),o[_].add(x),c[L].add(m),c[S].add(m),c[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,S=w.length;L<S;++L){let _=w[L],P=_.start,k=_.count;for(let O=P,B=P+k;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new I,v=new I,D=new I,E=new I;function A(L){D.fromBufferAttribute(s,L),E.copy(D);let S=o[L];y.copy(S),y.sub(D.multiplyScalar(D.dot(S))).normalize(),v.crossVectors(E,S);let P=v.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,S=w.length;L<S;++L){let _=w[L],P=_.start,k=_.count;for(let O=P,B=P+k;O<B;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Dt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new je,ms=new Eo,Qa=new Es,Jf=new I,ja=new I,eo=new I,to=new I,al=new I,no=new I,Kf=new I,io=new I,mt=class extends Qt{constructor(e=new Ot,t=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(al.fromBufferAttribute(h,e),a?no.addScaledVector(al,u):no.addScaledVector(al.sub(t),u))}t.add(no)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Qa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Qa,Jf)===null||ms.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Zf.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Zf),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],w=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,D=y;v<D;v+=3){let E=o.getX(v),A=o.getX(v+1),L=o.getX(v+2);s=so(this,p,e,i,l,u,h,E,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=so(this,a,e,i,l,u,h,w,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],w=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,D=y;v<D;v+=3){let E=v,A=v+1,L=v+2;s=so(this,p,e,i,l,u,h,E,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=m,y=m+1,v=m+2;s=so(this,a,e,i,l,u,h,w,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function A0(n,e,t,i,s,r,a,o){let c;if(e.side===xn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ki,o),c===null)return null;io.copy(o),io.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(io);return l<t.near||l>t.far?null:{distance:l,point:io.clone(),object:n}}function so(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ja),n.getVertexPosition(c,eo),n.getVertexPosition(l,to);let u=A0(n,e,t,i,ja,eo,to,Kf);if(u){let h=new I;bs.getBarycoord(Kf,ja,eo,to,h),s&&(u.uv=bs.getInterpolatedAttribute(s,o,c,l,h,new ce)),r&&(u.uv1=bs.getInterpolatedAttribute(r,o,c,l,h,new ce)),a&&(u.normal=bs.getInterpolatedAttribute(a,o,c,l,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};bs.getNormal(ja,eo,to,f.normal),u.face=f,u.barycoord=h}return u}var pi=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(x,m,p,w,y,v,D,E,A,L,S){let _=v/A,P=D/L,k=v/2,O=D/2,B=E/2,X=A+1,V=L+1,ee=0,W=0,he=new I;for(let ye=0;ye<V;ye++){let Ce=ye*P-O;for(let Ye=0;Ye<X;Ye++){let ht=Ye*_-k;he[x]=ht*w,he[m]=Ce*y,he[p]=B,l.push(he.x,he.y,he.z),he[x]=0,he[m]=0,he[p]=E>0?1:-1,u.push(he.x,he.y,he.z),h.push(Ye/A),h.push(1-ye/L),ee+=1}}for(let ye=0;ye<L;ye++)for(let Ce=0;Ce<A;Ce++){let Ye=f+Ce+X*ye,ht=f+Ce+X*(ye+1),Z=f+(Ce+1)+X*(ye+1),re=f+(Ce+1)+X*ye;c.push(Ye,ht,re),c.push(ht,Z,re),W+=6}o.addGroup(d,W,S),d+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function un(n){let e={};for(let t=0;t<n.length;t++){let i=_r(n[t]);for(let s in i)e[s]=i[s]}return e}function C0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var R0={clone:_r,merge:un},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends As{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ro=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new I,Qf=new ce,jf=new ce,cn=class extends Ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=su*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return su*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Qf,jf),t.subVectors(jf,Qf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,cu=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new cn(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new cn(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new cn(ir,sr,e,t);o.layers=this.layers,this.add(o);let c=new cn(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new cn(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Io=class extends vn{constructor(e,t,i,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:pr,super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lu=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Zi});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===ws&&(t.minFilter=fi),new cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ol=new I,L0=new I,D0=new Je,ni=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ol.subVectors(i,t).cross(L0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||D0.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Es,ro=new I,oa=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],w=s[13],y=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,m-d,v-p).normalize(),i[1].setComponents(c+r,f+l,m+d,v+p).normalize(),i[2].setComponents(c+a,f+u,m+g,v+w).normalize(),i[3].setComponents(c-a,f-u,m-g,v-w).normalize(),i[4].setComponents(c-o,f-h,m-x,v-y).normalize(),t===Ri)i[5].setComponents(c+o,f+h,m+x,v+y).normalize();else if(t===Mo)i[5].setComponents(o,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function U0(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var hn=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let w=p*f-a;for(let y=0;y<l;y++){let v=y*h-r;g.push(v,-w,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let y=w+l*p,v=w+l*(p+1),D=w+1+l*(p+1),E=w+1+l*p;d.push(y,v,E),d.push(v,D,E)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`struct PhysicalMaterial {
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
}`,Ug=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,tv=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,cv=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:N0,alphahash_pars_fragment:F0,alphamap_fragment:B0,alphamap_pars_fragment:O0,alphatest_fragment:z0,alphatest_pars_fragment:k0,aomap_fragment:V0,aomap_pars_fragment:G0,batching_pars_vertex:H0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:$0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:j0,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:cg,emissivemap_fragment:lg,emissivemap_pars_fragment:ug,colorspace_fragment:hg,colorspace_pars_fragment:fg,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:xg,fog_vertex:vg,fog_pars_vertex:_g,fog_fragment:yg,fog_pars_fragment:bg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Eg,lights_toon_fragment:Cg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ug,lights_fragment_maps:Ng,lights_fragment_end:Fg,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:kg,map_fragment:Vg,map_pars_fragment:Gg,map_particle_fragment:Hg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:$g,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:Qg,normal_fragment_maps:jg,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:cx,packing:lx,premultiplied_alpha_fragment:ux,project_vertex:hx,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:vx,shadowmask_pars_fragment:_x,skinbase_vertex:yx,skinning_pars_vertex:bx,skinning_vertex:Mx,skinnormal_vertex:Sx,specularmap_fragment:wx,specularmap_pars_fragment:Tx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Ax,transmission_fragment:Cx,transmission_pars_fragment:Rx,uv_pars_fragment:Ix,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Ux,background_frag:Nx,backgroundCube_vert:Fx,backgroundCube_frag:Bx,cube_vert:Ox,cube_frag:zx,depth_vert:kx,depth_frag:Vx,distanceRGBA_vert:Gx,distanceRGBA_frag:Hx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:$x,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:Kx,meshmatcap_vert:Qx,meshmatcap_frag:jx,meshnormal_vert:ev,meshnormal_frag:tv,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:cv,points_frag:lv,shadow_vert:uv,shadow_frag:hv,sprite_vert:fv,sprite_frag:dv},fe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},hi={basic:{uniforms:un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:un([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:un([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:un([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:un([fe.points,fe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:un([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:un([fe.common,fe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:un([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:un([fe.sprite,fe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:un([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:un([fe.lights,fe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};hi.physical={uniforms:un([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ao={r:0,b:0,g:0},xs=new _n,pv=new je;function mv(n,e,t,i,s,r,a){let o=new Te(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function x(w){let y=!1,v=g(w);v===null?p(o,c):v&&v.isColor&&(p(v,1),y=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===Yo)?(u===void 0&&(u=new mt(new pi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:_r(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xs.copy(y.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(xs)),u.material.toneMapped=ot.getTransfer(v.colorSpace)!==vt,(h!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new mt(new hn(2,2),new An({name:"BackgroundMaterial",uniforms:_r(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(ao,Kd(n)),i.buffers.color.setClear(ao.r,ao.g,ao.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:x,addToRenderList:m}}function gv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(_,P,k,O,B){let X=!1,V=h(O,k,P);r!==V&&(r=V,l(r.object)),X=d(_,O,k,B),X&&g(_,O,k,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(_,P,k,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,P,k){let O=k.wireframe===!0,B=i[_.id];B===void 0&&(B={},i[_.id]=B);let X=B[P.id];X===void 0&&(X={},B[P.id]=X);let V=X[O];return V===void 0&&(V=f(c()),X[O]=V),V}function f(_){let P=[],k=[],O=[];for(let B=0;B<t;B++)P[B]=0,k[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:O,object:_,attributes:{},index:null}}function d(_,P,k,O){let B=r.attributes,X=P.attributes,V=0,ee=k.getAttributes();for(let W in ee)if(ee[W].location>=0){let ye=B[W],Ce=X[W];if(Ce===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Ce=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Ce=_.instanceColor)),ye===void 0||ye.attribute!==Ce||Ce&&ye.data!==Ce.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(_,P,k,O){let B={},X=P.attributes,V=0,ee=k.getAttributes();for(let W in ee)if(ee[W].location>=0){let ye=X[W];ye===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor));let Ce={};Ce.attribute=ye,ye&&ye.data&&(Ce.data=ye.data),B[W]=Ce,V++}r.attributes=B,r.attributesNum=V,r.index=O}function x(){let _=r.newAttributes;for(let P=0,k=_.length;P<k;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){let k=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;k[_]=1,O[_]===0&&(n.enableVertexAttribArray(_),O[_]=1),B[_]!==P&&(n.vertexAttribDivisor(_,P),B[_]=P)}function w(){let _=r.newAttributes,P=r.enabledAttributes;for(let k=0,O=P.length;k<O;k++)P[k]!==_[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function y(_,P,k,O,B,X,V){V===!0?n.vertexAttribIPointer(_,P,k,B,X):n.vertexAttribPointer(_,P,k,O,B,X)}function v(_,P,k,O){x();let B=O.attributes,X=k.getAttributes(),V=P.defaultAttributeValues;for(let ee in X){let W=X[ee];if(W.location>=0){let he=B[ee];if(he===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(he=_.instanceColor)),he!==void 0){let ye=he.normalized,Ce=he.itemSize,Ye=e.get(he);if(Ye===void 0)continue;let ht=Ye.buffer,Z=Ye.type,re=Ye.bytesPerElement,Re=Z===n.INT||Z===n.UNSIGNED_INT||he.gpuType===Hu;if(he.isInterleavedBufferAttribute){let oe=he.data,Oe=oe.stride,We=he.offset;if(oe.isInstancedInterleavedBuffer){for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve,oe.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Ve=0;Ve<W.locationSize;Ve++)y(W.location+Ve,Ce/W.locationSize,Z,ye,Oe*re,(We+Ce/W.locationSize*Ve)*re,Re)}else{if(he.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)p(W.location+oe,he.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let oe=0;oe<W.locationSize;oe++)y(W.location+oe,Ce/W.locationSize,Z,ye,Ce*re,Ce/W.locationSize*oe*re,Re)}}else if(V!==void 0){let ye=V[ee];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(W.location,ye);break;case 3:n.vertexAttrib3fv(W.location,ye);break;case 4:n.vertexAttrib4fv(W.location,ye);break;default:n.vertexAttrib1fv(W.location,ye)}}}}w()}function D(){L();for(let _ in i){let P=i[_];for(let k in P){let O=P[k];for(let B in O)u(O[B].object),delete O[B];delete P[k]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let P=i[_.id];for(let k in P){let O=P[k];for(let B in O)u(O[B].object),delete O[B];delete P[k]}delete i[_.id]}function A(_){for(let P in i){let k=i[P];if(k[_.id]===void 0)continue;let O=k[_.id];for(let B in O)u(O[B].object),delete O[B];delete k[_.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function xv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ii&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let L=A===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Li&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==di&&!L)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:D,maxSamples:E}}function _v(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ni,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:i,y=w*4,v=p.clippingState||null;c.value=v,v=u(g,f,y,d);for(let D=0;D!==y;++D)v[D]=t[D];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)a.copy(h[y]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function yv(n){let e=new WeakMap;function t(a,o){return o===Al?a.mapping=pr:o===Cl&&(a.mapping=mr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Al||o===Cl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new lu(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var yr=class extends Ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},or=4,ed=[.125,.215,.35,.446,.526,.582],Ms=20,cl=new yr,td=new Te,ll=null,ul=0,hl=0,fl=!1,_s=(1+Math.sqrt(5))/2,rr=1/_s,nd=[new I(-_s,rr,0),new I(_s,rr,0),new I(-rr,0,_s),new I(rr,0,_s),new I(0,_s,-rr),new I(0,_s,rr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ll=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ll,ul,hl),this._renderer.xr.enabled=fl,e.scissorTest=!1,oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ll=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Ls,format:ii,colorSpace:ss,depthBuffer:!1},s=id(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=Mv(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,i,s){let o=new cn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(td),u.toneMapping=Ji,u.autoClear=!1;let d=new vr({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new mt(new pi,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(td),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):w===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let y=this._cubeSize;oo(s,w*y,p>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;oo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,cl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nd[(s-r-1)%nd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new mt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let p=[],w=0;for(let A=0;A<Ms;++A){let L=A/x,S=Math.exp(-L*L/2);p.push(S),A===0?w+=S:A<m&&(w+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let v=this._sizeLods[s],D=3*v*(s>y-or?s-y+or:0),E=4*(this._cubeSize-v);oo(t,D,E,3*v,2*v),c.setRenderTarget(t),c.render(h,cl)}};function bv(n){let e=[],t=[],i=[],s=n,r=n-or+1+ed.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-or?c=ed[a-n+or-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,L=E>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(S,x*g*E),y.set(f,m*g*E);let _=[E,E,E,E,E,E];v.set(_,p*g*E)}let D=new Ot;D.setAttribute("position",new Dt(w,x)),D.setAttribute("uv",new Dt(y,m)),D.setAttribute("faceIndex",new Dt(v,p)),e.push(D),s>or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function id(n,e,t){let i=new kn(n,e,t);return i.texture.mapping=Yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mv(n,e,t){let i=new Float32Array(Ms),s=new I(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function sd(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function rd(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ju(){return`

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
	`}function Sv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Al||c===Cl,u=c===pr||c===mr;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Po(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Po(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function wv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let y=0,v=w.length;y<v;y+=3){let D=w[y+0],E=w[y+1],A=w[y+2];f.push(D,E,E,A,A,D)}}else if(g!==void 0){let w=g.array;x=g.version;for(let y=0,v=w.length/3-1;y<v;y+=3){let D=y+0,E=y+1,A=y+2;f.push(D,E,E,A,A,D)}}else return;let m=new(Zd(f)?Co:Ao)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Ev(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*x[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Av(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cv(n,e,t){let i=new WeakMap,s=new Lt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,D=1;v>e.maxTextureSize&&(D=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*D*4*h),A=new To(E,v,D,h);A.type=di,A.needsUpdate=!0;let L=y*4;for(let _=0;_<h;_++){let P=m[_],k=p[_],O=w[_],B=v*D*4*_;for(let X=0;X<P.count;X++){let V=X*L;d===!0&&(s.fromBufferAttribute(P,X),E[B+V+0]=s.x,E[B+V+1]=s.y,E[B+V+2]=s.z,E[B+V+3]=0),g===!0&&(s.fromBufferAttribute(k,X),E[B+V+4]=s.x,E[B+V+5]=s.y,E[B+V+6]=s.z,E[B+V+7]=0),x===!0&&(s.fromBufferAttribute(O,X),E[B+V+8]=s.x,E[B+V+9]=s.y,E[B+V+10]=s.z,E[B+V+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new ce(v,D)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Rv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Lo=class extends vn{constructor(e,t,i,s,r,a,o,c,l,u=ur){if(u!==ur&&u!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ur&&(i=Ts),i===void 0&&u===xr&&(i=gr),super(null,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:En,this.minFilter=c!==void 0?c:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jd=new vn,ad=new Lo(1,1),ep=new To,tp=new ou,np=new Io,od=[],cd=[],ld=new Float32Array(16),ud=new Float32Array(9),hd=new Float32Array(4);function Tr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zo(n,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;hd.set(i),n.uniformMatrix2fv(this.addr,!1,hd),Xt(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;ud.set(i),n.uniformMatrix3fv(this.addr,!1,ud),Xt(t,i)}}function Fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;ld.set(i),n.uniformMatrix4fv(this.addr,!1,ld),Xt(t,i)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ad.compareFunction=Yd,r=ad):r=jd,t.setTexture2D(e||r,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tp,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||np,s)}function $v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ep,s)}function Zv(n){switch(n){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Vv;case 36294:return Gv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return $v}}function Jv(n,e){n.uniform1fv(this.addr,e)}function Kv(n,e){let t=Tr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qv(n,e){let t=Tr(e,this.size,3);n.uniform3fv(this.addr,t)}function jv(n,e){let t=Tr(e,this.size,4);n.uniform4fv(this.addr,t)}function e_(n,e){let t=Tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function t_(n,e){let t=Tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function n_(n,e){let t=Tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function i_(n,e){n.uniform1iv(this.addr,e)}function s_(n,e){n.uniform2iv(this.addr,e)}function r_(n,e){n.uniform3iv(this.addr,e)}function a_(n,e){n.uniform4iv(this.addr,e)}function o_(n,e){n.uniform1uiv(this.addr,e)}function c_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function u_(n,e){n.uniform4uiv(this.addr,e)}function h_(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||jd,r[a])}function f_(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tp,r[a])}function d_(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||np,r[a])}function p_(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ep,r[a])}function m_(n){switch(n){case 5126:return Jv;case 35664:return Kv;case 35665:return Qv;case 35666:return jv;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},dl=/(\w+)(\])?(\[|\.)?/g;function fd(n,e){n.seq.push(e),n.map[e.id]=e}function g_(n,e,t){let i=n.name,s=i.length;for(dl.lastIndex=0;;){let r=dl.exec(i),a=dl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fd(t,l===void 0?new uu(o,n,e):new hu(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new fu(o),fd(t,h)),t=h}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);g_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x_=37297,v_=0;function __(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pd=new Je;function y_(n){ot._getMatrix(pd,ot.workingColorSpace,n);let e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case $o:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function md(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+__(n.getShaderSource(e),a)}else return s}function b_(n,e){let t=y_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M_(n,e){let t;switch(e){case Ym:t="Linear";break;case $m:t="Reinhard";break;case Zm:t="Cineon";break;case Jm:t="ACESFilmic";break;case Qm:t="AgX";break;case jm:t="Neutral";break;case Km:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new I;function S_(){ot.getLuminanceCoefficients(co);let n=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function T_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ea(n){return n!==""}function gd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(A_,R_)}var C_=new Map;function R_(n,e){let t=Qe[e];if(t===void 0){let i=C_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(I_,P_)}function P_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function L_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function D_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case Yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===mr&&(e="ENVMAP_MODE_REFRACTION"),e}function N_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nd:e="ENVMAP_BLENDING_MULTIPLY";break;case Xm:e="ENVMAP_BLENDING_MIX";break;case qm:e="ENVMAP_BLENDING_ADD";break}return e}function F_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function B_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=L_(t),l=D_(t),u=U_(t),h=N_(t),f=F_(t),d=w_(t),g=T_(r),x=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ji?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=du(a),a=gd(a,t),a=xd(a,t),o=du(o),o=gd(o,t),o=xd(o,t),a=vd(a),o=vd(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=w+m+a,v=w+p+o,D=dd(s,s.VERTEX_SHADER,y),E=dd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(D).trim(),B=s.getShaderInfoLog(E).trim(),X=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,D,E);else{let ee=md(s,D,"vertex"),W=md(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ee+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||B==="")&&(V=!1);V&&(P.diagnostics={runnable:X,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(D),s.deleteShader(E),L=new fr(s,x),S=E_(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,x_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=E,this}var O_=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mu(e),t.set(e,i)),i}},mu=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function z_(n,e,t,i,s,r,a){let o=new aa,c=new pu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,P,k,O){let B=k.fog,X=O.geometry,V=S.isMeshStandardMaterial?k.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),W=ee&&ee.mapping===Yo?ee.image.height:null,he=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=ye!==void 0?ye.length:0,Ye=0;X.morphAttributes.position!==void 0&&(Ye=1),X.morphAttributes.normal!==void 0&&(Ye=2),X.morphAttributes.color!==void 0&&(Ye=3);let ht,Z,re,Re;if(he){let pt=hi[he];ht=pt.vertexShader,Z=pt.fragmentShader}else ht=S.vertexShader,Z=S.fragmentShader,c.update(S),re=c.getVertexShaderID(S),Re=c.getFragmentShaderID(S);let oe=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),We=O.isInstancedMesh===!0,Ve=O.isBatchedMesh===!0,at=!!S.map,K=!!S.matcap,se=!!ee,R=!!S.aoMap,Ue=!!S.lightMap,ne=!!S.bumpMap,we=!!S.normalMap,le=!!S.displacementMap,ze=!!S.emissiveMap,be=!!S.metalnessMap,T=!!S.roughnessMap,b=S.anisotropy>0,z=S.clearcoat>0,Y=S.dispersion>0,Q=S.iridescence>0,$=S.sheen>0,Ie=S.transmission>0,pe=b&&!!S.anisotropyMap,Me=z&&!!S.clearcoatMap,it=z&&!!S.clearcoatNormalMap,ie=z&&!!S.clearcoatRoughnessMap,Ee=Q&&!!S.iridescenceMap,ke=Q&&!!S.iridescenceThicknessMap,Ge=$&&!!S.sheenColorMap,Ae=$&&!!S.sheenRoughnessMap,rt=!!S.specularMap,Ke=!!S.specularColorMap,yt=!!S.specularIntensityMap,U=Ie&&!!S.transmissionMap,me=Ie&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,_e=S.alphaTest>0,xe=!!S.alphaHash,$e=!!S.extensions,Pt=Ji;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let sn={shaderID:he,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Z,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:Re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ve,batchingColor:Ve&&O._colorsTexture!==null,instancing:We,instancingColor:We&&O.instanceColor!==null,instancingMorph:We&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ss,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:K,envMap:se,envMapMode:se&&ee.mapping,envMapCubeUVHeight:W,aoMap:R,lightMap:Ue,bumpMap:ne,normalMap:we,displacementMap:f&&le,emissiveMap:ze,normalMapObjectSpace:we&&S.normalMapType===i0,normalMapTangentSpace:we&&S.normalMapType===qd,metalnessMap:be,roughnessMap:T,anisotropy:b,anisotropyMap:pe,clearcoat:z,clearcoatMap:Me,clearcoatNormalMap:it,clearcoatRoughnessMap:ie,dispersion:Y,iridescence:Q,iridescenceMap:Ee,iridescenceThicknessMap:ke,sheen:$,sheenColorMap:Ge,sheenRoughnessMap:Ae,specularMap:rt,specularColorMap:Ke,specularIntensityMap:yt,transmission:Ie,transmissionMap:U,thicknessMap:me,gradientMap:q,opaque:S.transparent===!1&&S.blending===lr&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:_e,alphaHash:xe,combine:S.combine,mapUv:at&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:Ue&&x(S.lightMap.channel),bumpMapUv:ne&&x(S.bumpMap.channel),normalMapUv:we&&x(S.normalMap.channel),displacementMapUv:le&&x(S.displacementMap.channel),emissiveMapUv:ze&&x(S.emissiveMap.channel),metalnessMapUv:be&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:pe&&x(S.anisotropyMap.channel),clearcoatMapUv:Me&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(S.sheenRoughnessMap.channel),specularMapUv:rt&&x(S.specularMap.channel),specularColorMapUv:Ke&&x(S.specularColorMap.channel),specularIntensityMapUv:yt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:me&&x(S.thicknessMap.channel),alphaMapUv:J&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(we||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(at||J),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Oe,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Ye,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:ze&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===zn,flipSided:S.side===xn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$e&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&S.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return sn.vertexUv1s=l.has(1),sn.vertexUv2s=l.has(2),sn.vertexUv3s=l.has(3),l.clear(),sn}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(_,S),y(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function w(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let _=g[S.type],P;if(_){let k=hi[_];P=R0.clone(k.uniforms)}else P=S.uniforms;return P}function D(S,_){let P;for(let k=0,O=u.length;k<O;k++){let B=u[k];if(B.cacheKey===_){P=B,++P.usedTimes;break}}return P===void 0&&(P=new B_(n,_,S,r),u.push(P)),P}function E(S){if(--S.usedTimes===0){let _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:L}}function k_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,f,d,g,x,m){let p=a(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=a(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||V_),i.length>1&&i.sort(f||yd),s.length>1&&s.sort(f||yd)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function G_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new bd,n.set(i,[a])):s>=r.length?(a=new bd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function H_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var X_=0;function q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n){let e=new H_,t=W_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new je,a=new je;function o(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,w=0,y=0,v=0,D=0,E=0,A=0;l.sort(q_);for(let S=0,_=l.length;S<_;S++){let P=l[S],k=P.color,O=P.intensity,B=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=k.r*O,h+=k.g*O,f+=k.b*O;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],O);A++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=P.shadow.matrix,w++}i.directional[d]=V,d++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(k).multiplyScalar(O),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[x]=V;let ee=P.shadow;if(P.map&&(i.spotLightMap[D]=P.map,D++,ee.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=ee.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=X,v++}x++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(k).multiplyScalar(O),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=V,m++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=V,g++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(O),V.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==D||L.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+D-E,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=D,L.numLightProbes=A,i.version=X_++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Md(n){let e=new Y_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function $_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Md(n),e.set(s,[o])):r>=a.length?(o=new Md(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var gu=class extends As{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends As{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function K_(n,e,t){let i=new oa,s=new ce,r=new ce,a=new Lt,o=new gu({depthPacking:n0}),c=new xu,l={},u=t.maxTextureSize,h={[Ki]:xn,[xn]:Ki,[zn]:zn},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let p=this.type;this.render=function(E,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),_=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Zi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=p!==Ci&&this.type===Ci,B=p===Ci&&this.type!==Ci;for(let X=0,V=E.length;X<V;X++){let ee=E[X],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();if(s.multiply(he),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,W.mapSize.y=r.y)),W.map===null||O===!0||B===!0){let Ce=this.type!==Ci?{minFilter:En,magFilter:En}:{};W.map!==null&&W.map.dispose(),W.map=new kn(s.x,s.y,Ce),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ye=W.getViewportCount();for(let Ce=0;Ce<ye;Ce++){let Ye=W.getViewport(Ce);a.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),k.viewport(a),W.updateMatrices(ee,Ce),i=W.getFrustum(),v(A,L,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Ci&&w(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,_,P)};function w(E,A){let L=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,L,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,L,d,x,null)}function y(E,A,L,S){let _=null,P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)_=P;else if(_=L.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=_.uuid,O=A.uuid,B=l[k];B===void 0&&(B={},l[k]=B);let X=B[O];X===void 0&&(X=_.clone(),B[O]=X,A.addEventListener("dispose",D)),_=X}if(_.visible=A.visible,_.wireframe=A.wireframe,S===Ci?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=n.properties.get(_);k.light=L}return _}function v(E,A,L,S,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let O=e.update(E),B=E.material;if(Array.isArray(B)){let X=O.groups;for(let V=0,ee=X.length;V<ee;V++){let W=X[V],he=B[W.materialIndex];if(he&&he.visible){let ye=y(E,he,S,_);E.onBeforeShadow(n,E,A,L,O,ye,W),n.renderBufferDirect(L,null,O,ye,E,W),E.onAfterShadow(n,E,A,L,O,ye,W)}}}else if(B.visible){let X=y(E,B,S,_);E.onBeforeShadow(n,E,A,L,O,X,null),n.renderBufferDirect(L,null,O,X,E,null),E.onAfterShadow(n,E,A,L,O,X,null)}}let k=E.children;for(let O=0,B=k.length;O<B;O++)v(k[O],A,L,S,_)}function D(E){E.target.removeEventListener("dispose",D);for(let L in l){let S=l[L],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var Q_={[yl]:bl,[Ml]:Tl,[Sl]:El,[dr]:wl,[bl]:yl,[Tl]:Ml,[El]:Sl,[wl]:dr};function j_(n,e){function t(){let U=!1,me=new Lt,q=null,J=new Lt(0,0,0,0);return{setMask:function(_e){q!==_e&&!U&&(n.colorMask(_e,_e,_e,_e),q=_e)},setLocked:function(_e){U=_e},setClear:function(_e,xe,$e,Pt,sn){sn===!0&&(_e*=Pt,xe*=Pt,$e*=Pt),me.set(_e,xe,$e,Pt),J.equals(me)===!1&&(n.clearColor(_e,xe,$e,Pt),J.copy(me))},reset:function(){U=!1,q=null,J.set(-1,0,0,0)}}}function i(){let U=!1,me=!1,q=null,J=null,_e=null;return{setReversed:function(xe){if(me!==xe){let $e=e.get("EXT_clip_control");me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let Pt=_e;_e=null,this.setClear(Pt)}me=xe},getReversed:function(){return me},setTest:function(xe){xe?oe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(xe){q!==xe&&!U&&(n.depthMask(xe),q=xe)},setFunc:function(xe){if(me&&(xe=Q_[xe]),J!==xe){switch(xe){case yl:n.depthFunc(n.NEVER);break;case bl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Tl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=xe}},setLocked:function(xe){U=xe},setClear:function(xe){_e!==xe&&(me&&(xe=1-xe),n.clearDepth(xe),_e=xe)},reset:function(){U=!1,q=null,J=null,_e=null,me=!1}}}function s(){let U=!1,me=null,q=null,J=null,_e=null,xe=null,$e=null,Pt=null,sn=null;return{setTest:function(pt){U||(pt?oe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(pt){me!==pt&&!U&&(n.stencilMask(pt),me=pt)},setFunc:function(pt,Kn,bi){(q!==pt||J!==Kn||_e!==bi)&&(n.stencilFunc(pt,Kn,bi),q=pt,J=Kn,_e=bi)},setOp:function(pt,Kn,bi){(xe!==pt||$e!==Kn||Pt!==bi)&&(n.stencilOp(pt,Kn,bi),xe=pt,$e=Kn,Pt=bi)},setLocked:function(pt){U=pt},setClear:function(pt){sn!==pt&&(n.clearStencil(pt),sn=pt)},reset:function(){U=!1,me=null,q=null,J=null,_e=null,xe=null,$e=null,Pt=null,sn=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,y=null,v=null,D=null,E=null,A=new Te(0,0,0),L=0,S=!1,_=null,P=null,k=null,O=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=ee>=2);let he=null,ye={},Ce=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),ht=new Lt().fromArray(Ce),Z=new Lt().fromArray(Ye);function re(U,me,q,J){let _e=new Uint8Array(4),xe=n.createTexture();n.bindTexture(U,xe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<q;$e++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(me+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return xe}let Re={};Re[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(dr),ne(!1),we(Tf),oe(n.CULL_FACE),R(Zi);function oe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Oe(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function We(U,me){return h[U]!==me?(n.bindFramebuffer(U,me),h[U]=me,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=me),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ve(U,me){let q=d,J=!1;if(U){q=f.get(me),q===void 0&&(q=[],f.set(me,q));let _e=U.textures;if(q.length!==_e.length||q[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,$e=_e.length;xe<$e;xe++)q[xe]=n.COLOR_ATTACHMENT0+xe;q.length=_e.length,J=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,J=!0);J&&n.drawBuffers(q)}function at(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let K={[ys]:n.FUNC_ADD,[Cm]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};K[Im]=n.MIN,K[Pm]=n.MAX;let se={[Lm]:n.ZERO,[Dm]:n.ONE,[Um]:n.SRC_COLOR,[vl]:n.SRC_ALPHA,[km]:n.SRC_ALPHA_SATURATE,[Om]:n.DST_COLOR,[Fm]:n.DST_ALPHA,[Nm]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[zm]:n.ONE_MINUS_DST_COLOR,[Bm]:n.ONE_MINUS_DST_ALPHA,[Vm]:n.CONSTANT_COLOR,[Gm]:n.ONE_MINUS_CONSTANT_COLOR,[Hm]:n.CONSTANT_ALPHA,[Wm]:n.ONE_MINUS_CONSTANT_ALPHA};function R(U,me,q,J,_e,xe,$e,Pt,sn,pt){if(U===Zi){x===!0&&(Oe(n.BLEND),x=!1);return}if(x===!1&&(oe(n.BLEND),x=!0),U!==Am){if(U!==m||pt!==S){if((p!==ys||v!==ys)&&(n.blendEquation(n.FUNC_ADD),p=ys,v=ys),pt)switch(U){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFunc(n.ONE,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,y=null,D=null,E=null,A.set(0,0,0),L=0,m=U,S=pt}return}_e=_e||me,xe=xe||q,$e=$e||J,(me!==p||_e!==v)&&(n.blendEquationSeparate(K[me],K[_e]),p=me,v=_e),(q!==w||J!==y||xe!==D||$e!==E)&&(n.blendFuncSeparate(se[q],se[J],se[xe],se[$e]),w=q,y=J,D=xe,E=$e),(Pt.equals(A)===!1||sn!==L)&&(n.blendColor(Pt.r,Pt.g,Pt.b,sn),A.copy(Pt),L=sn),m=U,S=!1}function Ue(U,me){U.side===zn?Oe(n.CULL_FACE):oe(n.CULL_FACE);let q=U.side===xn;me&&(q=!q),ne(q),U.blending===lr&&U.transparent===!1?R(Zi):R(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function we(U){U!==Tm?(oe(n.CULL_FACE),U!==P&&(U===Tf?n.cullFace(n.BACK):U===Em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),P=U}function le(U){U!==k&&(V&&n.lineWidth(U),k=U)}function ze(U,me,q){U?(oe(n.POLYGON_OFFSET_FILL),(O!==me||B!==q)&&(n.polygonOffset(me,q),O=me,B=q)):Oe(n.POLYGON_OFFSET_FILL)}function be(U){U?oe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function T(U){U===void 0&&(U=n.TEXTURE0+X-1),he!==U&&(n.activeTexture(U),he=U)}function b(U,me,q){q===void 0&&(he===null?q=n.TEXTURE0+X-1:q=he);let J=ye[q];J===void 0&&(J={type:void 0,texture:void 0},ye[q]=J),(J.type!==U||J.texture!==me)&&(he!==q&&(n.activeTexture(q),he=q),n.bindTexture(U,me||Re[U]),J.type=U,J.texture=me)}function z(){let U=ye[he];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(U){ht.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function Ae(U){Z.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function rt(U,me){let q=l.get(me);q===void 0&&(q=new WeakMap,l.set(me,q));let J=q.get(U);J===void 0&&(J=n.getUniformBlockIndex(me,U.name),q.set(U,J))}function Ke(U,me){let J=l.get(me).get(U);c.get(me)!==J&&(n.uniformBlockBinding(me,J,U.__bindingPointIndex),c.set(me,J))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,ye={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,y=null,v=null,D=null,E=null,A=new Te(0,0,0),L=0,S=!1,_=null,P=null,k=null,O=null,B=null,ht.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Oe,bindFramebuffer:We,drawBuffers:Ve,useProgram:at,setBlending:R,setMaterial:Ue,setFlipSided:ne,setCullFace:we,setLineWidth:le,setPolygonOffset:ze,setScissorTest:be,activeTexture:T,bindTexture:b,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Ee,texImage3D:ke,updateUBOMapping:rt,uniformBlockBinding:Ke,texStorage2D:it,texStorage3D:ie,texSubImage2D:$,texSubImage3D:Ie,compressedTexSubImage2D:pe,compressedTexSubImage3D:Me,scissor:Ge,viewport:Ae,reset:yt}}function Sd(n,e,t,i){let s=ey(i);switch(t){case kd:return n*e;case Gd:return n*e;case Hd:return n*e*2;case qu:return n*e/s.components*s.byteLength;case Yu:return n*e/s.components*s.byteLength;case Wd:return n*e*2/s.components*s.byteLength;case $u:return n*e*2/s.components*s.byteLength;case Vd:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Zu:return n*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Pl:case Dl:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _o:case Ql:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xd:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ey(n){switch(n){case Li:case Bd:return{byteLength:1,components:1};case ra:case Od:case Ls:return{byteLength:2,components:1};case Wu:case Xu:return{byteLength:2,components:4};case Ts:case Hu:case di:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ty(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return d?new OffscreenCanvas(T,b):So("canvas")}function x(T,b,z){let Y=1,Q=be(T);if((Q.width>z||Q.height>z)&&(Y=z/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(Y*Q.width),Ie=Math.floor(Y*Q.height);h===void 0&&(h=g($,Ie));let pe=b?g($,Ie):h;return pe.width=$,pe.height=Ie,pe.getContext("2d").drawImage(T,0,0,$,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Ie+")."),pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,b,z,Y,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=b;if(b===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),b===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),b===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),b===n.RGBA){let Ie=Q?$o:ot.getTransfer(Y);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=Ie===vt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(T,b){let z;return T?b===null||b===Ts||b===gr?z=n.DEPTH24_STENCIL8:b===di?z=n.DEPTH32F_STENCIL8:b===ra&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ts||b===gr?z=n.DEPTH_COMPONENT24:b===di?z=n.DEPTH_COMPONENT32F:b===ra&&(z=n.DEPTH_COMPONENT16),z}function D(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==En&&T.minFilter!==fi?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){let b=T.target;b.removeEventListener("dispose",E),L(b),b.isVideoTexture&&u.delete(b)}function A(T){let b=T.target;b.removeEventListener("dispose",A),_(b)}function L(T){let b=i.get(T);if(b.__webglInit===void 0)return;let z=T.source,Y=f.get(z);if(Y){let Q=Y[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys(Y).length===0&&f.delete(z)}i.remove(T)}function S(T){let b=i.get(T);n.deleteTexture(b.__webglTexture);let z=T.source,Y=f.get(z);delete Y[b.__cacheKey],a.memory.textures--}function _(T){let b=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let Q=0;Q<b.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=T.textures;for(let Y=0,Q=z.length;Y<Q;Y++){let $=i.get(z[Y]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(z[Y])}i.remove(T)}let P=0;function k(){P=0}function O(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function B(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function X(T,b){let z=i.get(T);if(T.isVideoTexture&&le(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,T,b);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function V(T,b){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Z(z,T,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function ee(T,b){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Z(z,T,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function W(T,b){let z=i.get(T);if(T.version>0&&z.__version!==T.version){re(z,T,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let he={[Rl]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},ye={[En]:n.NEAREST,[e0]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},Ce={[s0]:n.NEVER,[u0]:n.ALWAYS,[r0]:n.LESS,[Yd]:n.LEQUAL,[a0]:n.EQUAL,[l0]:n.GEQUAL,[o0]:n.GREATER,[c0]:n.NOTEQUAL};function Ye(T,b){if(b.type===di&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fi||b.magFilter===Oc||b.magFilter===Ga||b.magFilter===ws||b.minFilter===fi||b.minFilter===Oc||b.minFilter===Ga||b.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,he[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,he[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,he[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ye[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ye[b.minFilter]),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Ga&&b.minFilter!==ws||b.type===di&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ht(T,b){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",E));let Y=b.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let $=B(b);if($!==T.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[$].usedTimes++;let Ie=Q[T.__cacheKey];Ie!==void 0&&(Q[T.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(b)),T.__cacheKey=$,T.__webglTexture=Q[$].texture}return z}function Z(T,b,z){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=ht(T,b),$=b.source;t.bindTexture(Y,T.__webglTexture,n.TEXTURE0+z);let Ie=i.get($);if($.version!==Ie.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let pe=ot.getPrimaries(ot.workingColorSpace),Me=b.colorSpace===$i?null:ot.getPrimaries(b.colorSpace),it=b.colorSpace===$i||pe===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ie=x(b.image,!1,s.maxTextureSize);ie=ze(b,ie);let Ee=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),Ge=y(b.internalFormat,Ee,ke,b.colorSpace,b.isVideoTexture);Ye(Y,b);let Ae,rt=b.mipmaps,Ke=b.isVideoTexture!==!0,yt=Ie.__version===void 0||Q===!0,U=$.dataReady,me=D(b,ie);if(b.isDepthTexture)Ge=v(b.format===xr,b.type),yt&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,Ge,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,Ee,ke,null));else if(b.isDataTexture)if(rt.length>0){Ke&&yt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,rt[0].width,rt[0].height);for(let q=0,J=rt.length;q<J;q++)Ae=rt[q],Ke?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Ee,ke,Ae.data):t.texImage2D(n.TEXTURE_2D,q,Ge,Ae.width,Ae.height,0,Ee,ke,Ae.data);b.generateMipmaps=!1}else Ke?(yt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,ie.width,ie.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,Ee,ke,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,Ee,ke,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ke&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,rt[0].width,rt[0].height,ie.depth);for(let q=0,J=rt.length;q<J;q++)if(Ae=rt[q],b.format!==ii)if(Ee!==null)if(Ke){if(U)if(b.layerUpdates.size>0){let _e=Sd(Ae.width,Ae.height,b.format,b.type);for(let xe of b.layerUpdates){let $e=Ae.data.subarray(xe*_e/Ae.data.BYTES_PER_ELEMENT,(xe+1)*_e/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,xe,Ae.width,Ae.height,1,Ee,$e)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,ie.depth,Ee,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Ge,Ae.width,Ae.height,ie.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Ae.width,Ae.height,ie.depth,Ee,ke,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,Ge,Ae.width,Ae.height,ie.depth,0,Ee,ke,Ae.data)}else{Ke&&yt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,rt[0].width,rt[0].height);for(let q=0,J=rt.length;q<J;q++)Ae=rt[q],b.format!==ii?Ee!==null?Ke?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Ee,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,q,Ge,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ae.width,Ae.height,Ee,ke,Ae.data):t.texImage2D(n.TEXTURE_2D,q,Ge,Ae.width,Ae.height,0,Ee,ke,Ae.data)}else if(b.isDataArrayTexture)if(Ke){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,ie.width,ie.height,ie.depth),U)if(b.layerUpdates.size>0){let q=Sd(ie.width,ie.height,b.format,b.type);for(let J of b.layerUpdates){let _e=ie.data.subarray(J*q/ie.data.BYTES_PER_ELEMENT,(J+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,Ee,ke,_e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ee,ke,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,ie.width,ie.height,ie.depth,0,Ee,ke,ie.data);else if(b.isData3DTexture)Ke?(yt&&t.texStorage3D(n.TEXTURE_3D,me,Ge,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ee,ke,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,ie.width,ie.height,ie.depth,0,Ee,ke,ie.data);else if(b.isFramebufferTexture){if(yt)if(Ke)t.texStorage2D(n.TEXTURE_2D,me,Ge,ie.width,ie.height);else{let q=ie.width,J=ie.height;for(let _e=0;_e<me;_e++)t.texImage2D(n.TEXTURE_2D,_e,Ge,q,J,0,Ee,ke,null),q>>=1,J>>=1}}else if(rt.length>0){if(Ke&&yt){let q=be(rt[0]);t.texStorage2D(n.TEXTURE_2D,me,Ge,q.width,q.height)}for(let q=0,J=rt.length;q<J;q++)Ae=rt[q],Ke?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,Ee,ke,Ae):t.texImage2D(n.TEXTURE_2D,q,Ge,Ee,ke,Ae);b.generateMipmaps=!1}else if(Ke){if(yt){let q=be(ie);t.texStorage2D(n.TEXTURE_2D,me,Ge,q.width,q.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,ke,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Ee,ke,ie);m(b)&&p(Y),Ie.__version=$.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function re(T,b,z){if(b.image.length!==6)return;let Y=ht(T,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);let $=i.get(Q);if(Q.version!==$.__version||Y===!0){t.activeTexture(n.TEXTURE0+z);let Ie=ot.getPrimaries(ot.workingColorSpace),pe=b.colorSpace===$i?null:ot.getPrimaries(b.colorSpace),Me=b.colorSpace===$i||Ie===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let it=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let J=0;J<6;J++)!it&&!ie?Ee[J]=x(b.image[J],!0,s.maxCubemapSize):Ee[J]=ie?b.image[J].image:b.image[J],Ee[J]=ze(b,Ee[J]);let ke=Ee[0],Ge=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),rt=y(b.internalFormat,Ge,Ae,b.colorSpace),Ke=b.isVideoTexture!==!0,yt=$.__version===void 0||Y===!0,U=Q.dataReady,me=D(b,ke);Ye(n.TEXTURE_CUBE_MAP,b);let q;if(it){Ke&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,rt,ke.width,ke.height);for(let J=0;J<6;J++){q=Ee[J].mipmaps;for(let _e=0;_e<q.length;_e++){let xe=q[_e];b.format!==ii?Ge!==null?Ke?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,xe.width,xe.height,Ge,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,rt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,0,0,xe.width,xe.height,Ge,Ae,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e,rt,xe.width,xe.height,0,Ge,Ae,xe.data)}}}else{if(q=b.mipmaps,Ke&&yt){q.length>0&&me++;let J=be(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,rt,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ee[J].width,Ee[J].height,Ge,Ae,Ee[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,rt,Ee[J].width,Ee[J].height,0,Ge,Ae,Ee[J].data);for(let _e=0;_e<q.length;_e++){let $e=q[_e].image[J].image;Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,$e.width,$e.height,Ge,Ae,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,rt,$e.width,$e.height,0,Ge,Ae,$e.data)}}else{Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ge,Ae,Ee[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,rt,Ge,Ae,Ee[J]);for(let _e=0;_e<q.length;_e++){let xe=q[_e];Ke?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,0,0,Ge,Ae,xe.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_e+1,rt,Ge,Ae,xe.image[J])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),$.__version=Q.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Re(T,b,z,Y,Q,$){let Ie=r.convert(z.format,z.colorSpace),pe=r.convert(z.type),Me=y(z.internalFormat,Ie,pe,z.colorSpace),it=i.get(b),ie=i.get(z);if(ie.__renderTarget=b,!it.__hasExternalTextures){let Ee=Math.max(1,b.width>>$),ke=Math.max(1,b.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,Me,Ee,ke,b.depth,0,Ie,pe,null):t.texImage2D(Q,$,Me,Ee,ke,0,Ie,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),we(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,ie.__webglTexture,0,ne(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,ie.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(T,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer){let Y=b.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,$=v(b.stencilBuffer,Q),Ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ne(b);we(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,$,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,T)}else{let Y=b.textures;for(let Q=0;Q<Y.length;Q++){let $=Y[Q],Ie=r.convert($.format,$.colorSpace),pe=r.convert($.type),Me=y($.internalFormat,Ie,pe,$.colorSpace),it=ne(b);z&&we(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Me,b.width,b.height):we(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,Me,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Me,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let Q=Y.__webglTexture,$=ne(b);if(b.depthTexture.format===ur)we(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===xr)we(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function We(T){let b=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let Y=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Y}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Oe(b.__webglFramebuffer,T)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),oe(b.__webglDepthbuffer[Y],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),oe(b.__webglDepthbuffer,T,!1);else{let Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(T,b,z){let Y=i.get(T);b!==void 0&&Re(Y.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&We(T)}function at(T){let b=T.texture,z=i.get(T),Y=i.get(b);T.addEventListener("dispose",A);let Q=T.textures,$=T.isWebGLCubeRenderTarget===!0,Ie=Q.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let Me=0;Me<b.mipmaps.length;Me++)z.__webglFramebuffer[pe][Me]=n.createFramebuffer()}else z.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)z.__webglFramebuffer[pe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let pe=0,Me=Q.length;pe<Me;pe++){let it=i.get(Q[pe]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&we(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<Q.length;pe++){let Me=Q[pe];z.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);let it=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),Ee=y(Me.internalFormat,it,ie,Me.colorSpace,T.isXRRenderTarget===!0),ke=ne(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)Re(z.__webglFramebuffer[pe][Me],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else Re(z.__webglFramebuffer[pe],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let pe=0,Me=Q.length;pe<Me;pe++){let it=Q[pe],ie=i.get(it);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Ye(n.TEXTURE_2D,it),Re(z.__webglFramebuffer,T,it,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(it)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Y.__webglTexture),Ye(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)Re(z.__webglFramebuffer[Me],T,b,n.COLOR_ATTACHMENT0,pe,Me);else Re(z.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,pe,0);m(b)&&p(pe),t.unbindTexture()}T.depthBuffer&&We(T)}function K(T){let b=T.textures;for(let z=0,Y=b.length;z<Y;z++){let Q=b[z];if(m(Q)){let $=w(T),Ie=i.get(Q).__webglTexture;t.bindTexture($,Ie),p($),t.unbindTexture()}}}let se=[],R=[];function Ue(T){if(T.samples>0){if(we(T)===!1){let b=T.textures,z=T.width,Y=T.height,Q=n.COLOR_BUFFER_BIT,$=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(T),pe=b.length>1;if(pe)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let it=i.get(b[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,z,Y,0,0,z,Y,Q,n.NEAREST),c===!0&&(se.length=0,R.length=0,se.push(n.COLOR_ATTACHMENT0+Me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(se.push($),R.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let it=i.get(b[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,it,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ne(T){return Math.min(s.maxSamples,T.samples)}function we(T){let b=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(T){let b=a.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function ze(T,b){let z=T.colorSpace,Y=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ss&&z!==$i&&(ot.getTransfer(z)===vt?(Y!==ii||Q!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Ve,this.setupRenderTarget=at,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=we}function ny(n,e){function t(i,s=$i){let r,a=ot.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Wu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bd)return n.BYTE;if(i===Od)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===Hu)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Ls)return n.HALF_FLOAT;if(i===kd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===ii)return n.RGBA;if(i===Gd)return n.LUMINANCE;if(i===Hd)return n.LUMINANCE_ALPHA;if(i===ur)return n.DEPTH_COMPONENT;if(i===xr)return n.DEPTH_STENCIL;if(i===qu)return n.RED;if(i===Yu)return n.RED_INTEGER;if(i===Wd)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===Zu)return n.RGBA_INTEGER;if(i===mo||i===go||i===xo||i===vo)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Ll||i===Dl||i===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Fl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===zl||i===kl||i===Vl||i===Gl||i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Zl||i===Jl||i===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_o||i===Ql||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_o)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xd||i===eu||i===tu||i===nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vu=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ii=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},iy={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iy)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new An({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=new _u,m=t.getContextAttributes(),p=null,w=null,y=[],v=[],D=new ce,E=null,A=new cn;A.viewport=new Lt;let L=new cn;L.viewport=new Lt;let S=[A,L],_=new vu,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=y[Z];return re===void 0&&(re=new ta,y[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=y[Z];return re===void 0&&(re=new ta,y[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=y[Z];return re===void 0&&(re=new ta,y[Z]=re),re.getHandSpace()};function O(Z){let re=v.indexOf(Z.inputSource);if(re===-1)return;let Re=y[re];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,l||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<y.length;Z++){let re=v[Z];re!==null&&(v[Z]=null,y[Z].disconnect(re))}P=null,k=null,x.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,w=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new kn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,Re=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?xr:ur,Re=m.stencil?gr:Ts);let Oe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new kn(f.textureWidth,f.textureHeight,{format:ii,type:Li,depthTexture:new Lo(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Z){for(let re=0;re<Z.removed.length;re++){let Re=Z.removed[re],oe=v.indexOf(Re);oe>=0&&(v[oe]=null,y[oe].disconnect(Re))}for(let re=0;re<Z.added.length;re++){let Re=Z.added[re],oe=v.indexOf(Re);if(oe===-1){for(let We=0;We<y.length;We++)if(We>=v.length){v.push(Re),oe=We;break}else if(v[We]===null){v[We]=Re,oe=We;break}if(oe===-1)break}let Oe=y[oe];Oe&&Oe.connect(Re)}}let V=new I,ee=new I;function W(Z,re,Re){V.setFromMatrixPosition(re.matrixWorld),ee.setFromMatrixPosition(Re.matrixWorld);let oe=V.distanceTo(ee),Oe=re.projectionMatrix.elements,We=Re.projectionMatrix.elements,Ve=Oe[14]/(Oe[10]-1),at=Oe[14]/(Oe[10]+1),K=(Oe[9]+1)/Oe[5],se=(Oe[9]-1)/Oe[5],R=(Oe[8]-1)/Oe[0],Ue=(We[8]+1)/We[0],ne=Ve*R,we=Ve*Ue,le=oe/(-R+Ue),ze=le*-R;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ze),Z.translateZ(le),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Oe[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let be=Ve+le,T=at+le,b=ne-ze,z=we+(oe-ze),Y=K*at/T*be,Q=se*at/T*be;Z.projectionMatrix.makePerspective(b,z,Y,Q,be,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function he(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let re=Z.near,Re=Z.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),_.near=L.near=A.near=re,_.far=L.far=A.far=Re,(P!==_.near||k!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,k=_.far),A.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,_.layers.mask=A.layers.mask|L.layers.mask;let oe=Z.parent,Oe=_.cameras;he(_,oe);for(let We=0;We<Oe.length;We++)he(Oe[We],oe);Oe.length===2?W(_,A,L):_.projectionMatrix.copy(A.projectionMatrix),ye(Z,_,oe)};function ye(Z,re,Re){Re===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=su*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Ce=null;function Ye(Z,re){if(u=re.getViewerPose(l||a),g=re,u!==null){let Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let oe=!1;Re.length!==_.cameras.length&&(_.cameras.length=0,oe=!0);for(let We=0;We<Re.length;We++){let Ve=Re[We],at=null;if(d!==null)at=d.getViewport(Ve);else{let se=h.getViewSubImage(f,Ve);at=se.viewport,We===0&&(e.setRenderTargetTextures(w,se.colorTexture,f.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(w))}let K=S[We];K===void 0&&(K=new cn,K.layers.enable(We),K.viewport=new Lt,S[We]=K),K.matrix.fromArray(Ve.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ve.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(at.x,at.y,at.width,at.height),We===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),oe===!0&&_.cameras.push(K)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let We=h.getDepthInformation(Re[0]);We&&We.isValid&&We.texture&&x.init(e,We,s.renderState)}}for(let Re=0;Re<y.length;Re++){let oe=v[Re],Oe=y[Re];oe!==null&&Oe!==void 0&&Oe.update(oe,re,l||a)}Ce&&Ce(Z,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let ht=new Qd;ht.setAnimationLoop(Ye),this.setAnimationLoop=function(Z){Ce=Z},this.dispose=function(){}}},vs=new _n,ay=new je;function oy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Kd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,w,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),y=w.envMap,v=w.envMapRotation;y&&(m.envMap.value=y,vs.copy(v),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cy(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let v=y.program;i.uniformBlockBinding(w,v)}function l(w,y){let v=s[w.id];v===void 0&&(g(w),v=u(w),s[w.id]=v,w.addEventListener("dispose",m));let D=y.program;i.updateUBOMapping(w,D);let E=e.render.frame;r[w.id]!==E&&(f(w),r[w.id]=E)}function u(w){let y=h();w.__bindingPointIndex=y;let v=n.createBuffer(),D=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let y=s[w.id],v=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,_=L.length;S<_;S++){let P=L[S];if(d(P,E,S,D)===!0){let k=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],B=0;for(let X=0;X<O.length;X++){let V=O[X],ee=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,k+B,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,y,v,D){let E=w.value,A=y+"_"+v;if(D[A]===void 0)return typeof E=="number"||typeof E=="boolean"?D[A]=E:D[A]=E.clone(),!0;{let L=D[A];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return D[A]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(w){let y=w.uniforms,v=0,D=16;for(let A=0,L=y.length;A<L;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,P=S.length;_<P;_++){let k=S[_],O=Array.isArray(k.value)?k.value:[k.value];for(let B=0,X=O.length;B<X;B++){let V=O[B],ee=x(V),W=v%D,he=W%ee.boundary,ye=W+he;v+=he,ye!==0&&D-ye<ee.storage&&(v+=D-ye),k.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=ee.storage}}}let E=v%D;return E>0&&(v+=D-E),w.__size=v,w.__cache={},this}function x(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){let y=w.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Do=class{constructor(e={}){let{canvas:t=f0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=Ji,this.toneMappingExposure=1;let v=this,D=!1,E=0,A=0,L=null,S=-1,_=null,P=new Lt,k=new Lt,O=null,B=new Te(0),X=0,V=t.width,ee=t.height,W=1,he=null,ye=null,Ce=new Lt(0,0,V,ee),Ye=new Lt(0,0,V,ee),ht=!1,Z=new oa,re=!1,Re=!1,oe=new je,Oe=new je,We=new I,Ve=new Lt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function se(){return L===null?W:1}let R=i;function Ue(M,N){return t.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",xe,!1),R===null){let N="webgl2";if(R=Ue(N,M),R===null)throw Ue(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ne,we,le,ze,be,T,b,z,Y,Q,$,Ie,pe,Me,it,ie,Ee,ke,Ge,Ae,rt,Ke,yt,U;function me(){ne=new wv(R),ne.init(),Ke=new ny(R,ne),we=new vv(R,ne,e,Ke),le=new j_(R,ne),we.reverseDepthBuffer&&f&&le.buffers.depth.setReversed(!0),ze=new Av(R),be=new k_,T=new ty(R,ne,le,be,we,Ke,ze),b=new yv(v),z=new Sv(v),Y=new U0(R),yt=new gv(R,Y),Q=new Tv(R,Y,ze,yt),$=new Rv(R,Q,Y,ze),Ge=new Cv(R,we,T),ie=new _v(be),Ie=new z_(v,b,z,ne,we,yt,ie),pe=new oy(v,be),Me=new G_,it=new $_(ne),ke=new mv(v,b,z,le,$,d,c),Ee=new K_(v,$,we),U=new cy(R,ze,we,le),Ae=new xv(R,ne,ze),rt=new Ev(R,ne,ze),ze.programs=Ie.programs,v.capabilities=we,v.extensions=ne,v.properties=be,v.renderLists=Me,v.shadowMap=Ee,v.state=le,v.info=ze}me();let q=new yu(v,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=ne.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ne.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(V,ee,!1))},this.getSize=function(M){return M.set(V,ee)},this.setSize=function(M,N,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=M,ee=N,t.width=Math.floor(M*W),t.height=Math.floor(N*W),G===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(V*W,ee*W).floor()},this.setDrawingBufferSize=function(M,N,G){V=M,ee=N,W=G,t.width=Math.floor(M*G),t.height=Math.floor(N*G),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(Ce)},this.setViewport=function(M,N,G,H){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,N,G,H),le.viewport(P.copy(Ce).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(Ye)},this.setScissor=function(M,N,G,H){M.isVector4?Ye.set(M.x,M.y,M.z,M.w):Ye.set(M,N,G,H),le.scissor(k.copy(Ye).multiplyScalar(W).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(M){le.setScissorTest(ht=M)},this.setOpaqueSort=function(M){he=M},this.setTransparentSort=function(M){ye=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(M=!0,N=!0,G=!0){let H=0;if(M){let F=!1;if(L!==null){let ae=L.texture.format;F=ae===Zu||ae===$u||ae===Yu}if(F){let ae=L.texture.type,ve=ae===Li||ae===Ts||ae===ra||ae===gr||ae===Wu||ae===Xu,Pe=ke.getClearColor(),Le=ke.getClearAlpha(),Xe=Pe.r,Ze=Pe.g,De=Pe.b;ve?(g[0]=Xe,g[1]=Ze,g[2]=De,g[3]=Le,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Xe,x[1]=Ze,x[2]=De,x[3]=Le,R.clearBufferiv(R.COLOR,0,x))}else H|=R.COLOR_BUFFER_BIT}N&&(H|=R.DEPTH_BUFFER_BIT),G&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Me.dispose(),it.dispose(),be.dispose(),b.dispose(),z.dispose(),$.dispose(),yt.dispose(),U.dispose(),Ie.dispose(),q.dispose(),q.removeEventListener("sessionstart",xf),q.removeEventListener("sessionend",vf),fs.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let M=ze.autoReset,N=Ee.enabled,G=Ee.autoUpdate,H=Ee.needsUpdate,F=Ee.type;me(),ze.autoReset=M,Ee.enabled=N,Ee.autoUpdate=G,Ee.needsUpdate=H,Ee.type=F}function xe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $e(M){let N=M.target;N.removeEventListener("dispose",$e),Pt(N)}function Pt(M){sn(M),be.remove(M)}function sn(M){let N=be.get(M).programs;N!==void 0&&(N.forEach(function(G){Ie.releaseProgram(G)}),M.isShaderMaterial&&Ie.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,G,H,F,ae){N===null&&(N=at);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Pe=bm(M,N,G,H,F);le.setMaterial(H,ve);let Le=G.index,Xe=1;if(H.wireframe===!0){if(Le=Q.getWireframeAttribute(G),Le===void 0)return;Xe=2}let Ze=G.drawRange,De=G.attributes.position,ct=Ze.start*Xe,bt=(Ze.start+Ze.count)*Xe;ae!==null&&(ct=Math.max(ct,ae.start*Xe),bt=Math.min(bt,(ae.start+ae.count)*Xe)),Le!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Le.count)):De!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,De.count));let wt=bt-ct;if(wt<0||wt===1/0)return;yt.setup(F,H,Pe,G,Le);let pn,ft=Ae;if(Le!==null&&(pn=Y.get(Le),ft=rt,ft.setIndex(pn)),F.isMesh)H.wireframe===!0?(le.setLineWidth(H.wireframeLinewidth*se()),ft.setMode(R.LINES)):ft.setMode(R.TRIANGLES);else if(F.isLine){let Fe=H.linewidth;Fe===void 0&&(Fe=1),le.setLineWidth(Fe*se()),F.isLineSegments?ft.setMode(R.LINES):F.isLineLoop?ft.setMode(R.LINE_LOOP):ft.setMode(R.LINE_STRIP)}else F.isPoints?ft.setMode(R.POINTS):F.isSprite&&ft.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ft.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ft.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Fe=F._multiDrawStarts,Mi=F._multiDrawCounts,dt=F._multiDrawCount,Qn=Le?Y.get(Le).bytesPerElement:1,Xs=be.get(H).currentProgram.getUniforms();for(let Sn=0;Sn<dt;Sn++)Xs.setValue(R,"_gl_DrawID",Sn),ft.render(Fe[Sn]/Qn,Mi[Sn])}else if(F.isInstancedMesh)ft.renderInstances(ct,wt,F.count);else if(G.isInstancedBufferGeometry){let Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mi=Math.min(G.instanceCount,Fe);ft.renderInstances(ct,wt,Mi)}else ft.render(ct,wt)};function pt(M,N,G){M.transparent===!0&&M.side===zn&&M.forceSinglePass===!1?(M.side=xn,M.needsUpdate=!0,Va(M,N,G),M.side=Ki,M.needsUpdate=!0,Va(M,N,G),M.side=zn):Va(M,N,G)}this.compile=function(M,N,G=null){G===null&&(G=M),p=it.get(G),p.init(N),y.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==G&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ae=F.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){let Pe=ae[ve];pt(Pe,G,F),H.add(Pe)}else pt(ae,G,F),H.add(ae)}),y.pop(),p=null,H},this.compileAsync=function(M,N,G=null){let H=this.compile(M,N,G);return new Promise(F=>{function ae(){if(H.forEach(function(ve){be.get(ve).currentProgram.isReady()&&H.delete(ve)}),H.size===0){F(M);return}setTimeout(ae,10)}ne.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Kn=null;function bi(M){Kn&&Kn(M)}function xf(){fs.stop()}function vf(){fs.start()}let fs=new Qd;fs.setAnimationLoop(bi),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(M){Kn=M,q.setAnimationLoop(M),M===null?fs.stop():fs.start()},q.addEventListener("sessionstart",xf),q.addEventListener("sessionend",vf),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,L),p=it.get(M,y.length),p.init(N),y.push(p),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Oe),Re=this.localClippingEnabled,re=ie.init(this.clippingPlanes,Re),m=Me.get(M,w.length),m.init(),w.push(m),q.enabled===!0&&q.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&Fc(ae,N,-1/0,v.sortObjects)}Fc(M,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(he,ye),K=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,K&&ke.addToRenderList(m,M),this.info.render.frame++,re===!0&&ie.beginShadows();let G=p.state.shadowsArray;Ee.render(G,M,N),re===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ae=N.cameras;if(F.length>0)for(let ve=0,Pe=ae.length;ve<Pe;ve++){let Le=ae[ve];yf(H,F,M,Le)}K&&ke.render(M);for(let ve=0,Pe=ae.length;ve<Pe;ve++){let Le=ae[ve];_f(m,M,Le,Le.viewport)}}else F.length>0&&yf(H,F,M,N),K&&ke.render(M),_f(m,M,N);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(v,M,N),yt.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],re===!0&&ie.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Fc(M,N,G,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){H&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Oe);let ve=$.update(M),Pe=M.material;Pe.visible&&m.push(M,ve,Pe,G,Ve.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){let ve=$.update(M),Pe=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ve.copy(ve.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(Oe)),Array.isArray(Pe)){let Le=ve.groups;for(let Xe=0,Ze=Le.length;Xe<Ze;Xe++){let De=Le[Xe],ct=Pe[De.materialIndex];ct&&ct.visible&&m.push(M,ve,ct,G,Ve.z,De)}}else Pe.visible&&m.push(M,ve,Pe,G,Ve.z,null)}}let ae=M.children;for(let ve=0,Pe=ae.length;ve<Pe;ve++)Fc(ae[ve],N,G,H)}function _f(M,N,G,H){let F=M.opaque,ae=M.transmissive,ve=M.transparent;p.setupLightsView(G),re===!0&&ie.setGlobalState(v.clippingPlanes,G),H&&le.viewport(P.copy(H)),F.length>0&&ka(F,N,G),ae.length>0&&ka(ae,N,G),ve.length>0&&ka(ve,N,G),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function yf(M,N,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new kn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Ls:Li,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ae=p.state.transmissionRenderTarget[H.id],ve=H.viewport||P;ae.setSize(ve.z,ve.w);let Pe=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(B),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),K&&ke.render(G);let Le=v.toneMapping;v.toneMapping=Ji;let Xe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),re===!0&&ie.setGlobalState(v.clippingPlanes,H),ka(M,G,H),T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let De=0,ct=N.length;De<ct;De++){let bt=N[De],wt=bt.object,pn=bt.geometry,ft=bt.material,Fe=bt.group;if(ft.side===zn&&wt.layers.test(H.layers)){let Mi=ft.side;ft.side=xn,ft.needsUpdate=!0,bf(wt,G,H,pn,ft,Fe),ft.side=Mi,ft.needsUpdate=!0,Ze=!0}}Ze===!0&&(T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae))}v.setRenderTarget(Pe),v.setClearColor(B,X),Xe!==void 0&&(H.viewport=Xe),v.toneMapping=Le}function ka(M,N,G){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ae=M.length;F<ae;F++){let ve=M[F],Pe=ve.object,Le=ve.geometry,Xe=H===null?ve.material:H,Ze=ve.group;Pe.layers.test(G.layers)&&bf(Pe,N,G,Le,Xe,Ze)}}function bf(M,N,G,H,F,ae){M.onBeforeRender(v,N,G,H,F,ae),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(v,N,G,H,M,ae),F.transparent===!0&&F.side===zn&&F.forceSinglePass===!1?(F.side=xn,F.needsUpdate=!0,v.renderBufferDirect(G,N,H,F,M,ae),F.side=Ki,F.needsUpdate=!0,v.renderBufferDirect(G,N,H,F,M,ae),F.side=zn):v.renderBufferDirect(G,N,H,F,M,ae),M.onAfterRender(v,N,G,H,F,ae)}function Va(M,N,G){N.isScene!==!0&&(N=at);let H=be.get(M),F=p.state.lights,ae=p.state.shadowsArray,ve=F.state.version,Pe=Ie.getParameters(M,F.state,ae,N,G),Le=Ie.getProgramCacheKey(Pe),Xe=H.programs;H.environment=M.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(M.isMeshStandardMaterial?z:b).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Xe===void 0&&(M.addEventListener("dispose",$e),Xe=new Map,H.programs=Xe);let Ze=Xe.get(Le);if(Ze!==void 0){if(H.currentProgram===Ze&&H.lightsStateVersion===ve)return Sf(M,Pe),Ze}else Pe.uniforms=Ie.getUniforms(M),M.onBeforeCompile(Pe,v),Ze=Ie.acquireProgram(Pe,Le),Xe.set(Le,Ze),H.uniforms=Pe.uniforms;let De=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=ie.uniform),Sf(M,Pe),H.needsLights=Sm(M),H.lightsStateVersion=ve,H.needsLights&&(De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ze,H.uniformsList=null,Ze}function Mf(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=fr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Sf(M,N){let G=be.get(M);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function bm(M,N,G,H,F){N.isScene!==!0&&(N=at),T.resetTextureUnits();let ae=N.fog,ve=H.isMeshStandardMaterial?N.environment:null,Pe=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ss,Le=(H.isMeshStandardMaterial?z:b).get(H.envMap||ve),Xe=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ze=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!G.morphAttributes.position,ct=!!G.morphAttributes.normal,bt=!!G.morphAttributes.color,wt=Ji;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=v.toneMapping);let pn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=pn!==void 0?pn.length:0,Fe=be.get(H),Mi=p.state.lights;if(re===!0&&(Re===!0||M!==_)){let Bn=M===_&&H.id===S;ie.setState(H,M,Bn)}let dt=!1;H.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Mi.state.version||Fe.outputColorSpace!==Pe||F.isBatchedMesh&&Fe.batching===!1||!F.isBatchedMesh&&Fe.batching===!0||F.isBatchedMesh&&Fe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Fe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Fe.instancing===!1||!F.isInstancedMesh&&Fe.instancing===!0||F.isSkinnedMesh&&Fe.skinning===!1||!F.isSkinnedMesh&&Fe.skinning===!0||F.isInstancedMesh&&Fe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Fe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Fe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Fe.instancingMorph===!1&&F.morphTexture!==null||Fe.envMap!==Le||H.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ie.numPlanes||Fe.numIntersection!==ie.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==Ze||Fe.morphTargets!==De||Fe.morphNormals!==ct||Fe.morphColors!==bt||Fe.toneMapping!==wt||Fe.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,Fe.__version=H.version);let Qn=Fe.currentProgram;dt===!0&&(Qn=Va(H,N,F));let Xs=!1,Sn=!1,Wr=!1,Tt=Qn.getUniforms(),ui=Fe.uniforms;if(le.useProgram(Qn.program)&&(Xs=!0,Sn=!0,Wr=!0),H.id!==S&&(S=H.id,Sn=!0),Xs||_!==M){le.buffers.depth.getReversed()?(oe.copy(M.projectionMatrix),p0(oe),m0(oe),Tt.setValue(R,"projectionMatrix",oe)):Tt.setValue(R,"projectionMatrix",M.projectionMatrix),Tt.setValue(R,"viewMatrix",M.matrixWorldInverse);let ki=Tt.map.cameraPosition;ki!==void 0&&ki.setValue(R,We.setFromMatrixPosition(M.matrixWorld)),we.logarithmicDepthBuffer&&Tt.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Tt.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Sn=!0,Wr=!0)}if(F.isSkinnedMesh){Tt.setOptional(R,F,"bindMatrix"),Tt.setOptional(R,F,"bindMatrixInverse");let Bn=F.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Tt.setValue(R,"boneTexture",Bn.boneTexture,T))}F.isBatchedMesh&&(Tt.setOptional(R,F,"batchingTexture"),Tt.setValue(R,"batchingTexture",F._matricesTexture,T),Tt.setOptional(R,F,"batchingIdTexture"),Tt.setValue(R,"batchingIdTexture",F._indirectTexture,T),Tt.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Tt.setValue(R,"batchingColorTexture",F._colorsTexture,T));let Xr=G.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&Ge.update(F,G,Qn),(Sn||Fe.receiveShadow!==F.receiveShadow)&&(Fe.receiveShadow=F.receiveShadow,Tt.setValue(R,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ui.envMap.value=Le,ui.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(ui.envMapIntensity.value=N.environmentIntensity),Sn&&(Tt.setValue(R,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&Mm(ui,Wr),ae&&H.fog===!0&&pe.refreshFogUniforms(ui,ae),pe.refreshMaterialUniforms(ui,H,W,ee,p.state.transmissionRenderTarget[M.id]),fr.upload(R,Mf(Fe),ui,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fr.upload(R,Mf(Fe),ui,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Tt.setValue(R,"center",F.center),Tt.setValue(R,"modelViewMatrix",F.modelViewMatrix),Tt.setValue(R,"normalMatrix",F.normalMatrix),Tt.setValue(R,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Bn=H.uniformsGroups;for(let ki=0,Vi=Bn.length;ki<Vi;ki++){let wf=Bn[ki];U.update(wf,Qn),U.bind(wf,Qn)}}return Qn}function Mm(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Sm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,N,G){be.get(M.texture).__webglTexture=N,be.get(M.depthTexture).__webglTexture=G;let H=be.get(M);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){let G=be.get(M);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,G=0){L=M,E=N,A=G;let H=!0,F=null,ae=!1,ve=!1;if(M){let Le=be.get(M);if(Le.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(Le.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(Le.__hasExternalTextures)T.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let De=M.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&be.has(De)&&(M.width!==De.image.width||M.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}let Xe=M.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ve=!0);let Ze=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ze[N])?F=Ze[N][G]:F=Ze[N],ae=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?F=be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ze)?F=Ze[G]:F=Ze,P.copy(M.viewport),k.copy(M.scissor),O=M.scissorTest}else P.copy(Ce).multiplyScalar(W).floor(),k.copy(Ye).multiplyScalar(W).floor(),O=ht;if(le.bindFramebuffer(R.FRAMEBUFFER,F)&&H&&le.drawBuffers(M,F),le.viewport(P),le.scissor(k),le.setScissorTest(O),ae){let Le=be.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Le.__webglTexture,G)}else if(ve){let Le=be.get(M.texture),Xe=N||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Le.__webglTexture,G||0,Xe)}S=-1},this.readRenderTargetPixels=function(M,N,G,H,F,ae,ve){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ve!==void 0&&(Pe=Pe[ve]),Pe){le.bindFramebuffer(R.FRAMEBUFFER,Pe);try{let Le=M.texture,Xe=Le.format,Ze=Le.type;if(!we.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&G>=0&&G<=M.height-F&&R.readPixels(N,G,H,F,Ke.convert(Xe),Ke.convert(Ze),ae)}finally{let Le=L!==null?be.get(L).__webglFramebuffer:null;le.bindFramebuffer(R.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(M,N,G,H,F,ae,ve){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ve!==void 0&&(Pe=Pe[ve]),Pe){let Le=M.texture,Xe=Le.format,Ze=Le.type;if(!we.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-H&&G>=0&&G<=M.height-F){le.bindFramebuffer(R.FRAMEBUFFER,Pe);let De=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,De),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),R.readPixels(N,G,H,F,Ke.convert(Xe),Ke.convert(Ze),0);let ct=L!==null?be.get(L).__webglFramebuffer:null;le.bindFramebuffer(R.FRAMEBUFFER,ct);let bt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await d0(R,bt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,De),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(De),R.deleteSync(bt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,G=0){M.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);let H=Math.pow(2,-G),F=Math.floor(M.image.width*H),ae=Math.floor(M.image.height*H),ve=N!==null?N.x:0,Pe=N!==null?N.y:0;T.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,ve,Pe,F,ae),le.unbindTexture()},this.copyTextureToTexture=function(M,N,G=null,H=null,F=0){M.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let ae,ve,Pe,Le,Xe,Ze,De,ct,bt,wt=M.isCompressedTexture?M.mipmaps[F]:M.image;G!==null?(ae=G.max.x-G.min.x,ve=G.max.y-G.min.y,Pe=G.isBox3?G.max.z-G.min.z:1,Le=G.min.x,Xe=G.min.y,Ze=G.isBox3?G.min.z:0):(ae=wt.width,ve=wt.height,Pe=wt.depth||1,Le=0,Xe=0,Ze=0),H!==null?(De=H.x,ct=H.y,bt=H.z):(De=0,ct=0,bt=0);let pn=Ke.convert(N.format),ft=Ke.convert(N.type),Fe;N.isData3DTexture?(T.setTexture3D(N,0),Fe=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Fe=R.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Fe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let Mi=R.getParameter(R.UNPACK_ROW_LENGTH),dt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Qn=R.getParameter(R.UNPACK_SKIP_PIXELS),Xs=R.getParameter(R.UNPACK_SKIP_ROWS),Sn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,wt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Le),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ze);let Wr=M.isDataArrayTexture||M.isData3DTexture,Tt=N.isDataArrayTexture||N.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ui=be.get(M),Xr=be.get(N),Bn=be.get(ui.__renderTarget),ki=be.get(Xr.__renderTarget);le.bindFramebuffer(R.READ_FRAMEBUFFER,Bn.__webglFramebuffer),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Vi=0;Vi<Pe;Vi++)Wr&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,be.get(M).__webglTexture,F,Ze+Vi),M.isDepthTexture?(Tt&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,be.get(N).__webglTexture,F,bt+Vi),R.blitFramebuffer(Le,Xe,ae,ve,De,ct,ae,ve,R.DEPTH_BUFFER_BIT,R.NEAREST)):Tt?R.copyTexSubImage3D(Fe,F,De,ct,bt+Vi,Le,Xe,ae,ve):R.copyTexSubImage2D(Fe,F,De,ct,bt+Vi,Le,Xe,ae,ve);le.bindFramebuffer(R.READ_FRAMEBUFFER,null),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Tt?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(Fe,F,De,ct,bt,ae,ve,Pe,pn,ft,wt.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Fe,F,De,ct,bt,ae,ve,Pe,pn,wt.data):R.texSubImage3D(Fe,F,De,ct,bt,ae,ve,Pe,pn,ft,wt):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,F,De,ct,ae,ve,pn,ft,wt.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,F,De,ct,wt.width,wt.height,pn,wt.data):R.texSubImage2D(R.TEXTURE_2D,F,De,ct,ae,ve,pn,ft,wt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xs),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Sn),F===0&&N.generateMipmaps&&R.generateMipmap(Fe),le.unbindTexture()},this.copyTextureToTexture3D=function(M,N,G=null,H=null,F=0){return M.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,M=arguments[2],N=arguments[3],F=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,G,H,F)},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),le.unbindTexture()},this.resetState=function(){E=0,A=0,L=null,le.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var br=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var bu=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=En,u=En,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends Dt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new je,wd=new je,lo=[],Td=new si,ly=new je,Kr=new mt,Qr=new Es,Uo=class extends mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ly)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),Td.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),Qr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),wd.multiplyMatrices(i,ar),Kr.matrixWorld=wd,Kr.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let c=lo[a];c.instanceId=r,c.object=this,t.push(c)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bu(new Float32Array(s*this.count),s,this.count,qu,di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var No=class extends vn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ce:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,c=new je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(on(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(on(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},la=class extends Gn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mu=class extends la{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var uo=new I,pl=new Ku,ml=new Ku,gl=new Ku,ua=class extends Gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(uo.subVectors(s[0],s[1]).add(s[0]),l=uo);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=uo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),pl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),ml.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),gl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ml.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),gl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(pl.calc(c),ml.calc(c),gl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function uy(n,e){let t=1-n;return t*t*e}function hy(n,e){return 2*(1-n)*n*e}function fy(n,e){return n*n*e}function na(n,e,t,i){return uy(n,e)+hy(n,t)+fy(n,i)}function dy(n,e){let t=1-n;return t*t*t*e}function py(n,e){let t=1-n;return 3*t*t*n*e}function my(n,e){return 3*(1-n)*n*n*e}function gy(n,e){return n*n*n*e}function ia(n,e,t,i,s){return dy(n,e)+py(n,t)+my(n,i)+gy(n,s)}var Fo=class extends Gn{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends Gn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y),ia(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Gn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends Gn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Gn{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ji=class extends Gn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Ed(o,c.x,l.x,u.x,h.x),Ed(o,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:Mu,CatmullRomCurve3:ua,CubicBezierCurve:Fo,CubicBezierCurve3:Su,EllipseCurve:la,LineCurve:Bo,LineCurve3:wu,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:ji,SplineCurve:zo}),Tu=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ko[s.type]().fromJSON(s))}return this}},Vo=class extends Tu{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bo(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Oo(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Fo(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new zo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new la(e,t,i,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ri=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},es=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=i/2,p=0;w(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function w(){let v=new I,D=new I,E=0,A=(t-e)/i;for(let L=0;L<=r;L++){let S=[],_=L/r,P=_*(t-e)+e;for(let k=0;k<=s;k++){let O=k/s,B=O*c+o,X=Math.sin(B),V=Math.cos(B);D.x=P*X,D.y=-_*i+m,D.z=P*V,h.push(D.x,D.y,D.z),v.set(X,A,V).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-_),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let _=x[S][L],P=x[S+1][L],k=x[S+1][L+1],O=x[S][L+1];(e>0||S!==0)&&(u.push(_,P,O),E+=3),(t>0||S!==r-1)&&(u.push(P,k,O),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){let D=g,E=new ce,A=new I,L=0,S=v===!0?e:t,_=v===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let P=g;for(let k=0;k<=s;k++){let B=k/s*c+o,X=Math.cos(B),V=Math.sin(B);A.x=S*V,A.y=m*_,A.z=S*X,h.push(A.x,A.y,A.z),f.push(0,_,0),E.x=X*.5+.5,E.y=V*.5*_+.5,d.push(E.x,E.y),g++}for(let k=0;k<s;k++){let O=D+k,B=P+k;v===!0?u.push(B,B+1,O):u.push(B+1,B,O),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class n extends es{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Eu=class n extends Ot{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let y=new I,v=new I,D=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],v),d(t[E+2],D),c(y,v,D,w)}function c(w,y,v,D){let E=D+1,A=[];for(let L=0;L<=E;L++){A[L]=[];let S=w.clone().lerp(v,L/E),_=y.clone().lerp(v,L/E),P=E-L;for(let k=0;k<=P;k++)k===0&&L===E?A[L][k]=S:A[L][k]=S.clone().lerp(_,k/P)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){let _=Math.floor(S/2);S%2===0?(f(A[L][_+1]),f(A[L+1][_]),f(A[L][_])):(f(A[L][_+1]),f(A[L+1][_+1]),f(A[L+1][_]))}}function l(w){let y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(w),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let w=new I;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let v=m(w)/2/Math.PI+.5,D=p(w)/Math.PI+.5;a.push(v,1-D)}g(),h()}function h(){for(let w=0;w<a.length;w+=6){let y=a[w+0],v=a[w+2],D=a[w+4],E=Math.max(y,v,D),A=Math.min(y,v,D);E>.9&&A<.1&&(y<.2&&(a[w+0]+=1),v<.2&&(a[w+2]+=1),D<.2&&(a[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,y){let v=w*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let w=new I,y=new I,v=new I,D=new I,E=new ce,A=new ce,L=new ce;for(let S=0,_=0;S<r.length;S+=9,_+=6){w.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),L.set(a[_+4],a[_+5]),D.copy(w).add(y).add(v).divideScalar(3);let P=m(D);x(E,_+0,w,P),x(A,_+2,y,P),x(L,_+4,v,P)}}function x(w,y,v,D){D<0&&w.x===1&&(a[y]=w.x-1),v.x===0&&v.z===0&&(a[y]=D/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Di=class extends Vo{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Vo().fromJSON(s))}return this}},xy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ip(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,u,h,f,d;if(i&&(r=My(n,e,r,t)),n.length>80*t){o=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<o&&(o=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-o,u-c),d=d!==0?32767/d:0}return ha(r,a,t,o,c,d,0),a}};function ip(n,e,t,i,s){let r,a;if(s===Dy(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ad(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ad(r,n[r],n[r+1],a);return a&&Jo(a,a.next)&&(da(a),a=a.next),a}function Rs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jo(t,t.next)||Rt(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ha(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ay(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?_y(n,i,s,r):vy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),da(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=yy(Rs(n),e,t),ha(n,e,t,i,s,r,2)):a===2&&by(n,e,t,i,s,r):ha(Rs(n),e,t,i,s,r,1);break}}}function vy(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&cr(s,o,r,c,a,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _y(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,x=o>c?o>l?o:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Au(d,g,e,t,i),w=Au(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=w;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&cr(o,u,c,h,l,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&cr(o,u,c,h,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&cr(o,u,c,h,l,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&cr(o,u,c,h,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function yy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Jo(s,r)&&sp(s,i,i.next,r)&&fa(s,r)&&fa(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),da(i),da(i.next),i=n=r),i=i.next}while(i!==n);return Rs(i)}function by(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iy(a,o)){let c=rp(a,o);a=Rs(a,a.next),c=Rs(c,c.next),ha(a,e,t,i,s,r,0),ha(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function My(n,e,t,i){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=ip(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Ry(l));for(s.sort(Sy),r=0;r<s.length;r++)t=wy(s[r],t);return t}function Sy(n,e){return n.x-e.x}function wy(n,e){let t=Ty(n,e);if(!t)return e;let i=rp(t,n);return Rs(i,i.next),Rs(t,t.next)}function Ty(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&cr(a<l?r:i,a,c,l,a<l?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),fa(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Ey(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function Ey(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function Ay(n,e,t,i){let s=n;do s.z===0&&(s.z=Au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cy(s)}function Cy(n){let e,t,i,s,r,a,o,c,l=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(a>1);return n}function Au(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ry(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function cr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Iy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Py(n,e)&&(fa(n,e)&&fa(e,n)&&Ly(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||Jo(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jo(n,e){return n.x===e.x&&n.y===e.y}function sp(n,e,t,i){let s=fo(Rt(n,e,t)),r=fo(Rt(n,e,i)),a=fo(Rt(t,i,n)),o=fo(Rt(t,i,e));return!!(s!==r&&a!==o||s===0&&ho(n,t,e)||r===0&&ho(n,i,e)||a===0&&ho(t,n,i)||o===0&&ho(t,e,i))}function ho(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function fo(n){return n>0?1:n<0?-1:0}function Py(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fa(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function Ly(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rp(n,e){let t=new Cu(n.i,n.x,n.y),i=new Cu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ad(n,e,t,i){let s=new Cu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var sa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Cd(e),Rd(i,e);let a=e.length;t.forEach(Cd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Rd(i,t[c]);let o=xy.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Cd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Rd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ts=class n extends Ot{constructor(e=new Di([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Uy,y,v=!1,D,E,A,L;p&&(y=p.getSpacedPoints(u),v=!0,f=!1,D=p.computeFrenetFrames(u,!1),E=new I,A=new I,L=new I),f||(m=0,d=0,g=0,x=0);let S=o.extractPoints(l),_=S.shape,P=S.holes;if(!sa.isClockWise(_)){_=_.reverse();for(let K=0,se=P.length;K<se;K++){let R=P[K];sa.isClockWise(R)&&(P[K]=R.reverse())}}let O=sa.triangulateShape(_,P),B=_;for(let K=0,se=P.length;K<se;K++){let R=P[K];_=_.concat(R)}function X(K,se,R){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(se,R)}let V=_.length,ee=O.length;function W(K,se,R){let Ue,ne,we,le=K.x-se.x,ze=K.y-se.y,be=R.x-K.x,T=R.y-K.y,b=le*le+ze*ze,z=le*T-ze*be;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(b),Q=Math.sqrt(be*be+T*T),$=se.x-ze/Y,Ie=se.y+le/Y,pe=R.x-T/Q,Me=R.y+be/Q,it=((pe-$)*T-(Me-Ie)*be)/(le*T-ze*be);Ue=$+le*it-K.x,ne=Ie+ze*it-K.y;let ie=Ue*Ue+ne*ne;if(ie<=2)return new ce(Ue,ne);we=Math.sqrt(ie/2)}else{let Y=!1;le>Number.EPSILON?be>Number.EPSILON&&(Y=!0):le<-Number.EPSILON?be<-Number.EPSILON&&(Y=!0):Math.sign(ze)===Math.sign(T)&&(Y=!0),Y?(Ue=-ze,ne=le,we=Math.sqrt(b)):(Ue=le,ne=ze,we=Math.sqrt(b/2))}return new ce(Ue/we,ne/we)}let he=[];for(let K=0,se=B.length,R=se-1,Ue=K+1;K<se;K++,R++,Ue++)R===se&&(R=0),Ue===se&&(Ue=0),he[K]=W(B[K],B[R],B[Ue]);let ye=[],Ce,Ye=he.concat();for(let K=0,se=P.length;K<se;K++){let R=P[K];Ce=[];for(let Ue=0,ne=R.length,we=ne-1,le=Ue+1;Ue<ne;Ue++,we++,le++)we===ne&&(we=0),le===ne&&(le=0),Ce[Ue]=W(R[Ue],R[we],R[le]);ye.push(Ce),Ye=Ye.concat(Ce)}for(let K=0;K<m;K++){let se=K/m,R=d*Math.cos(se*Math.PI/2),Ue=g*Math.sin(se*Math.PI/2)+x;for(let ne=0,we=B.length;ne<we;ne++){let le=X(B[ne],he[ne],Ue);oe(le.x,le.y,-R)}for(let ne=0,we=P.length;ne<we;ne++){let le=P[ne];Ce=ye[ne];for(let ze=0,be=le.length;ze<be;ze++){let T=X(le[ze],Ce[ze],Ue);oe(T.x,T.y,-R)}}}let ht=g+x;for(let K=0;K<V;K++){let se=f?X(_[K],Ye[K],ht):_[K];v?(A.copy(D.normals[0]).multiplyScalar(se.x),E.copy(D.binormals[0]).multiplyScalar(se.y),L.copy(y[0]).add(A).add(E),oe(L.x,L.y,L.z)):oe(se.x,se.y,0)}for(let K=1;K<=u;K++)for(let se=0;se<V;se++){let R=f?X(_[se],Ye[se],ht):_[se];v?(A.copy(D.normals[K]).multiplyScalar(R.x),E.copy(D.binormals[K]).multiplyScalar(R.y),L.copy(y[K]).add(A).add(E),oe(L.x,L.y,L.z)):oe(R.x,R.y,h/u*K)}for(let K=m-1;K>=0;K--){let se=K/m,R=d*Math.cos(se*Math.PI/2),Ue=g*Math.sin(se*Math.PI/2)+x;for(let ne=0,we=B.length;ne<we;ne++){let le=X(B[ne],he[ne],Ue);oe(le.x,le.y,h+R)}for(let ne=0,we=P.length;ne<we;ne++){let le=P[ne];Ce=ye[ne];for(let ze=0,be=le.length;ze<be;ze++){let T=X(le[ze],Ce[ze],Ue);v?oe(T.x,T.y+y[u-1].y,y[u-1].x+R):oe(T.x,T.y,h+R)}}}Z(),re();function Z(){let K=s.length/3;if(f){let se=0,R=V*se;for(let Ue=0;Ue<ee;Ue++){let ne=O[Ue];Oe(ne[2]+R,ne[1]+R,ne[0]+R)}se=u+m*2,R=V*se;for(let Ue=0;Ue<ee;Ue++){let ne=O[Ue];Oe(ne[0]+R,ne[1]+R,ne[2]+R)}}else{for(let se=0;se<ee;se++){let R=O[se];Oe(R[2],R[1],R[0])}for(let se=0;se<ee;se++){let R=O[se];Oe(R[0]+V*u,R[1]+V*u,R[2]+V*u)}}i.addGroup(K,s.length/3-K,0)}function re(){let K=s.length/3,se=0;Re(B,se),se+=B.length;for(let R=0,Ue=P.length;R<Ue;R++){let ne=P[R];Re(ne,se),se+=ne.length}i.addGroup(K,s.length/3-K,1)}function Re(K,se){let R=K.length;for(;--R>=0;){let Ue=R,ne=R-1;ne<0&&(ne=K.length-1);for(let we=0,le=u+m*2;we<le;we++){let ze=V*we,be=V*(we+1),T=se+Ue+ze,b=se+ne+ze,z=se+ne+be,Y=se+Ue+be;We(T,b,z,Y)}}}function oe(K,se,R){c.push(K),c.push(se),c.push(R)}function Oe(K,se,R){Ve(K),Ve(se),Ve(R);let Ue=s.length/3,ne=w.generateTopUV(i,s,Ue-3,Ue-2,Ue-1);at(ne[0]),at(ne[1]),at(ne[2])}function We(K,se,R,Ue){Ve(K),Ve(se),Ve(Ue),Ve(se),Ve(R),Ve(Ue);let ne=s.length/3,we=w.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);at(we[0]),at(we[1]),at(we[3]),at(we[1]),at(we[2]),at(we[3])}function Ve(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function at(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ny(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ko[s.type]().fromJSON(s)),new n(i,e.options)}},Uy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ce(r,a),new ce(o,c),new ce(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ce(a,1-c),new ce(l,1-h),new ce(f,1-g),new ce(x,1-p)]:[new ce(o,1-c),new ce(u,1-h),new ce(d,1-g),new ce(m,1-p)]}};function Ny(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Go=class n extends Eu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var pa=class n extends Ot{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new I,g=new ce;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let w=p+m,y=w,v=w+i+1,D=w+i+2,E=w+1;o.push(y,v,E),o.push(v,D,E)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ns=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let w=[],y=p/i,v=0;p===0&&a===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let D=0;D<=t;D++){let E=D/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-y),w.push(l++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let y=u[p][w+1],v=u[p][w],D=u[p+1][w],E=u[p+1][w+1];(p!==0||a>0)&&d.push(y,v,E),(p!==i-1||c<Math.PI)&&d.push(v,D,E)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ho=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new I,h=new I,f=new I;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;a.push(x,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var is=class n extends Ot{constructor(e=new ji(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ce,u=new I,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),w(),p()}function m(y){u=e.getPointAt(y/t,u);let v=a.normals[y],D=a.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,L=Math.sin(A),S=-Math.cos(A);c.x=S*v.x+L*D.x,c.y=S*v.y+L*D.y,c.z=S*v.z+L*D.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let D=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),A=(s+1)*y+v,L=(s+1)*(y-1)+v;g.push(D,E,L),g.push(E,A,L)}}function w(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ma=class extends As{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function po(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ru=class extends Mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rf:r=e,o=2*t-i;break;case If:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rf:a=e,c=2*i-t;break;case If:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,w=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let D=0;D!==o;++D)r[D]=p*a[u+D]+w*a[l+D]+y*a[c+D]+v*a[h+D];return r}},Iu=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},Pu=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ru(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case iu:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return iu;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Fy(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=iu;var Is=class extends ai{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=bo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends ai{};Lu.prototype.ValueTypeName="color";var Du=class extends ai{};Du.prototype.ValueTypeName="number";var Uu=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wo=class extends ai{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ai{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=bo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends ai{};Nu.prototype.ValueTypeName="vector";var Fu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},By=new Fu,Bu=class{constructor(e){this.manager=e!==void 0?e:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ga=class extends Xo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xl=new je,Id=new I,Pd=new I,Ou=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zu=class extends Ou{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qu="\\[\\]\\.:\\/",Oy=new RegExp("["+Qu+"]","g"),ju="[^"+Qu+"]",zy="[^"+Qu.replace("\\.","")+"]",ky=/((?:WC+[\/:])*)/.source.replace("WC",ju),Vy=/(WCOD+)?/.source.replace("WCOD",zy),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Wy=new RegExp("^"+ky+Vy+Gy+Hy+"$"),Xy=["material","materials","bones","map"],ku=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Oy,"")}static parseTrackName(e){let t=Wy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=ku;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var Ld=new je,qo=class{constructor(e,t,i=0,s=1/0){this.ray=new Eo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,i=[]){return Vu(e,this,i,t),i.sort(Dd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vu(e[s],this,i,t);return i.sort(Dd),i}};function Dd(n,e){return n.distance-e.distance}function Vu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Vu(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function op(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ot,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=ap(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][f]);let g=ap(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ap(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Dt(a,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var xa=new I;function Hn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;xa.copy(e),xa[i]=0,xa.normalize();let l=.5*a/(a+o),u=1-xa.angleTo(n)/c;return Math.sign(xa[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Ko=class extends pi{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,c=new I,l=new I(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new I,x=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(o.fromArray(u,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=l.x*Math.sign(o.x)+c.x*r,u[m+1]=l.y*Math.sign(o.y)+c.y*r,u[m+2]=l.z*Math.sign(o.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Hn(g,c,"z","y",r,i),f[p+1]=1-Hn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Hn(g,c,"z","y",r,i),f[p+1]=1-Hn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-Hn(g,c,"x","z",r,e),f[p+1]=Hn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-Hn(g,c,"x","z",r,e),f[p+1]=1-Hn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-Hn(g,c,"x","y",r,e),f[p+1]=1-Hn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=Hn(g,c,"x","y",r,e),f[p+1]=1-Hn(g,c,"y","x",r,t);break}}};var cp=new Te;function C(n,e,t=0,i=0,s=0,r=[0,0,0],a=1){n=n.clone(),n.index||n.setIndex([...Array(n.attributes.position.count).keys()]);for(let u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);let o=typeof a=="number"?[a,a,a]:a,c=n.attributes.position,l=new Float32Array(c.count*3);for(let u=0;u<c.count;u++)cp.set(typeof e=="string"?e:e(c.getX(u),c.getY(u),c.getZ(u))),cp.toArray(l,u*3);return n.setAttribute("color",new Dt(l,3)),n.applyMatrix4(new je().compose(new I(t,i,s),new Vn().setFromEuler(new _n(r[0],r[1],r[2])),new I(o[0],o[1],o[2]))),n}var te=(...n)=>op(n.flat(9),!1),Ne=(n=1,e=12,t=8)=>new ns(n,e,t),de=(n,e,t,i=12,s=!1)=>new es(n,e,t,i,1,s),jt=(n,e,t=12)=>new Cs(n,e,t),He=(n,e,t,i=.03)=>new Ko(n,e,t,1,Math.min(i,n/2.01,e/2.01,t/2.01)),en=(n,e,t=20,i=Math.PI*2)=>new Ho(n,e,e<.03?5:7,t>16&&e<.03?16:t,i),Rr=(n,e=0)=>new Go(n,e),Se=Math.PI,ge=Math.sin,zt=Math.cos,va="#22303a",jo="#fffaf0",Ir="#E9C27C",xp="#d3a862",yn=(n,e,t,i=.05)=>[C(Ne(i,8,6),"#ffffff",n,e,t),C(Ne(i*.62,6,4),va,n+i*.55,e+i*.12,t)],mi=(n,e,t,i=8,s=5)=>C(new is(new ua(n.map(r=>new I(r[0],r[1],r[2]))),i,e,s),t),_a=(n,e,t,i,s,r,a=.13,o=0)=>te(...Array.from({length:n},(c,l)=>[1,-1].filter(u=>(l+(u>0?0:1))%2===r).map(u=>{let h=o+(l-(n-1)/2)*i;return mi([[h,a,u*.08],[h+(l-(n-1)/2)*.04,a+s,u*e*.6],[h+(l-(n-1)/2)*.08,-0,u*e]],.024,t,3,4)}))),ya=(n,e=.25)=>(t,i)=>{t.rotation.y=ge(i.ph*9+(n?Se:0))*e,t.position.y=Math.max(0,ge(i.ph*9+(n?Se:0)+1))*.035},qy=(n,e)=>{n.position.y=Math.abs(ge(e.ph*9))*.025},Yy=[{g:te(C(Ne(1,10,7),"#E0AC55",0,.15,0,[0,0,0],[.21,.15,.15]),...[-.08,.02,.1].map(n=>C(en(.128-Math.abs(n)*.25,.014,9),"#A8743A",n,.155,0,[0,Se/2,0],[1,1,1])),yn(.17,.21,.06,.036),yn(.17,.21,-.06,.036),mi([[.18,.24,.03],[.27,.34,.07],[.33,.32,.1]],.009,"#A8743A",3,3),mi([[.18,.24,-.03],[.27,.34,-.07],[.33,.32,-.1]],.009,"#A8743A",3,3)),m:"p",a:(n,e)=>{n.position.y=Math.abs(ge(e.ph*7))*.16,n.rotation.z=zt(e.ph*14)*.15}},{g:te([1,-1].map(n=>[-.1,0,.1].map(e=>mi([[e,.1,n*.1],[e*1.4,.16,n*.2],[e*1.7,0,n*.25]],.016,"#A8743A",2,3)))),a:(n,e)=>{n.position.y=Math.abs(ge(e.ph*7))*.12}}],$y=n=>te(C(Ne(1),"#EE6B52",.27*n*0+0,0,0,[0,0,0],[.11,.1,.09]),C(jt(.05,.14,8),"#EE6B52",.03,.02,.07,[Se/2.2,0,0]),C(jt(.04,.12,8),"#c8452f",-.04,.02,.07,[Se/2.2,0,0])),lp="#E0523C",Zy=[{g:te(C(Ne(1,14,9),lp,0,.21,0,[0,0,0],[.29,.16,.21]),C(Ne(1),"#f3b79c",0,.15,.02,[0,0,0],[.24,.1,.19]),[1,-1].map(n=>[C(de(.018,.022,.13,6),lp,n*.08,.38,.12),C(Ne(.05,10,8),"#fff",n*.08,.46,.12),C(Ne(.031,8,6),va,n*.08,.465,.153)]),[[-.12,.33,-.05],[.13,.33,-.06],[0,.355,-.1]].map(n=>C(Ne(.03,8,6),"#ef7f66",...n))),m:"p",a:(n,e)=>{n.rotation.order="YXZ",n.rotation.y=Se/2,n.position.y=Math.abs(ge(e.ph*8))*.03,n.rotation.z=ge(e.ph*8)*.06}},...[0,1].map(n=>({g:te([1,-1].map(e=>[-.1,0,.1].filter((t,i)=>(i+(e>0?0:1))%2===n).map(t=>mi([[e*.2,.18,t],[e*.36,.26,t*1.4],[e*.42,0,t*1.9]],.023,"#A8321F",3,4)))),a:(e,t)=>{e.rotation.y=Se/2,e.position.y=Math.max(0,ge(t.ph*16+(n?Se:0)))*.05}})),...[1,-1].map(n=>({g:te($y(n),mi([[-n*.1,-.08,-.12],[0,-.02,-.05],[0,0,0]],.028,"#c8452f",5,5)),m:"p",a:(e,t)=>{e.rotation.order="YXZ",e.rotation.y=Se/2,e.position.set(.2,.3+ge(t.ph*6+n)*.04,-n*.32),e.rotation.x=-.5+ge(t.ph*6+n)*.25}}))],Jy=te(...Array.from({length:9},(n,e)=>{let t=e*.8,i=.24-e*.022;return C(Ne(1,10,7),e%2?"#8a68b8":"#b79bdc",-.1-zt(t)*(.1-e*.008)-.03,.27+ge(t)*(.1-e*.008)+e*.012,(e-1)*.022,[0,0,t],[i,i*.86,i*.8])}),C(en(.15,.03,16),"#6B4A8E",.07,.2,0,[0,Se/2.4,0])),nh=te(C(Ne(1),"#F09A48",.17,.17,0,[0,0,0],[.15,.12,.12]),[1,-1].map(n=>[C(de(.014,.014,.13,6),"#F09A48",.22,.3,n*.06),...yn(.23,.38,n*.06,.04)]),C(Ne(1),"#e07f2d",.33,.12,.12,[0,0,0],[.09,.07,.06]),C(Ne(1),"#e07f2d",.31,.1,-.12,[0,0,0],[.07,.055,.05])),Ky=[{g:te(Jy,nh),m:"p",a:(n,e)=>{qy(n,e),n.rotation.x=ge(e.ph*9)*.07}},{g:_a(4,.3,"#CC7730",.09,.1,0,.1,.12),a:ya(0)},{g:_a(4,.3,"#CC7730",.09,.1,1,.1,.12),a:ya(1)}],Qy=[{g:te(C(nh,"#F2A257",0,0,0),nh,C(Ne(1),"#F7BC85",-.02,.15,0,[0,0,0],[.16,.1,.1]),C(Ne(1),"#F7C99C",-.18,.17,.03,[0,0,0],[.1,.075,.075]),C(Ne(1),"#F7C99C",-.27,.21,.06,[0,0,0],[.06,.05,.05])),m:"p",a:(n,e)=>{n.position.y=Math.abs(ge(e.ph*11))*.07,n.rotation.z=ge(e.ph*11)*.12}},{g:_a(4,.28,"#CC7730",.09,.1,0,.1,.06),a:ya(0,.45)},{g:_a(4,.28,"#CC7730",.09,.1,1,.1,.06),a:ya(1,.45)}],jy=n=>{let e=new Di;return e.moveTo(.12,0),e.quadraticCurveTo(.14,.25,.02,.42),e.quadraticCurveTo(-.05,.6,-.2,.68),e.quadraticCurveTo(-.12,.42,-.14,.28),e.lineTo(-.12,0),C(new ts(e,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:6}),(t,i)=>i>.52?"#3b4a55":i>.42?"#8e9ba3":t<-.08?"#a9b6bd":"#d5dde0",0,0,0,[n*Se/2,0,0])},e1=[{g:te(C(Ne(1),"#fff",0,0,0,[0,0,-.05],[.27,.11,.11]),C(Ne(.09,12,9),"#fff",.25,.06,0),C(jt(.032,.13,8),"#F5B32E",.38,.045,0,[0,0,-Se/2-.15]),yn(.29,.09,.055,.022),yn(.29,.09,-.055,.022),C(jt(.09,.2,4),"#e8eef0",-.31,0,0,[0,Se/4,Se/2],[1,1,.45]),C(He(.1,.02,.03,.01),"#F08A3C",-.12,-.11,.04),C(He(.1,.02,.03,.01),"#F08A3C",-.12,-.11,-.04)),m:"p",a:(n,e)=>{n.position.y=1.15+ge(e.ph*3)*.06}},...[1,-1].map(n=>({g:jy(n),a:(e,t)=>{e.position.set(.02,1.18+ge(t.ph*3)*.06,n*.06),e.rotation.x=-n*(ge(t.ph*6)*.5+.12)}}))],t1=[{g:te(C(He(.15,.62,.1,.05),(n,e)=>Math.abs(e*9%1)<.22?"#C6AE84":e>.2?"#6b5638":"#806944",0,.33,0),C(He(.025,.6,.115,.01),"#4d3d26",0,.33,0),C(Ne(1),"#f6d9b8",0,.65,0,[0,0,0],[.06,.05,.04]),yn(.06,.55,.045,.036),yn(.06,.55,-.045,.036)),m:"p",a:(n,e)=>{let t=e.enf||0;n.position.y=-.66*t+Math.abs(ge(e.ph*7))*.1*(1-t),n.rotation.z=-.18+ge(e.ph*7)*.16,t>.98&&(n.position.y=-2)}},{g:te(C(Ne(1,12,6),xp,0,0,0,[0,0,0],[.24,.1,.2]),C(de(.02,.028,.14,8),"#f6d9b8",.03,.12,.03),C(de(.018,.024,.11,8),"#f0c69c",-.03,.11,-.02)),a:(n,e)=>{let t=e.enf||0;if(t<.05)return!1;n.scale.setScalar(t),n.rotation.y=e.t*3}}],n1=[{g:te(C(new ns(1,20,10,0,Se*2,0,Se*.56),(n,e)=>e>.75?"#ffd3e6":"#F0A2C6",0,0,0,[0,0,0],[.29,.25,.29]),C(en(.275,.03,24),"#C75E93",0,-.03,0,[Se/2,0,0]),C(Ne(1),"#d97fae",0,-.02,0,[0,0,0],[.2,.09,.2]),yn(.25,.05,.08,.036),yn(.25,.05,-.08,.036)),m:"p",a:(n,e)=>{let t=ge(e.t*4+e.n);n.position.y=.4+t*.035,n.scale.set(1-t*.05,1+t*.09,1-t*.05)}},...[0,1].map(n=>({g:te(Array.from({length:4},(e,t)=>{let i=t*Se/2+n*Se/4,s=n?.17:.1;return mi([[zt(i)*s,0,ge(i)*s],[zt(i)*s*1.35,-.12,ge(i)*s*1.35+.03],[zt(i)*s*.95,-.23,ge(i)*s-.03],[zt(i)*s*1.3,-.34,ge(i)*s*1.3]],n?.017:.028,n?"#D06FA0":"#F7BFD8",5,4)})),a:(e,t)=>{let i=ge(t.t*4+t.n-1-n*.6);e.position.y=.39+i*.03,e.scale.set(1+i*.16,1-i*.1,1+i*.16),e.rotation.y=ge(t.t*2+t.n)*.2}}))],up=n=>de(n*.82,n,.05,6),i1=[{g:te(C(new ns(1,20,10,0,Se*2,0,Se/2),"#3B7F58",0,.12,0,[0,0,0],[.36,.27,.3]),C(de(.37,.34,.07,20),"#2C5C41",0,.12,0,[0,0,0],[1,1,.84]),C(up(.14),"#7DBB8C",0,.38,0),Array.from({length:6},(n,e)=>{let t=e*Se/3;return C(up(.1),"#63A878",zt(t)*.21,.3,ge(t)*.175,[ge(t)*.75,0,-zt(t)*.75])}),C(de(.3,.3,.04,16),"#e7d9a0",0,.075,0,[0,0,0],[1,1,.8])),m:"p",a:(n,e)=>{n.position.y=Math.abs(ge(e.ph*6))*.025,n.rotation.x=ge(e.ph*6)*.05}},{g:te(C(Ne(1),"#8CC27A",0,0,0,[0,0,0],[.12,.1,.1]),yn(.07,.05,.06,.032),yn(.07,.05,-.06,.032)),m:"p",a:(n,e)=>{n.position.set(.44+ge(e.ph*6)*.025,.17,0)}},...[0,1].map(n=>({g:te([[.24,1],[-.24,-1]].map(([e,t])=>C(Ne(1,10,8),"#7DB56C",e,.06,(n?-t:t)*.28,[0,(n?t:-t)*.6,0],[.13,.045,.08]))),a:(e,t)=>{e.position.x=ge(t.ph*6+n*Se)*.05,e.position.y=Math.max(0,zt(t.ph*6+n*Se))*.04}}))],hp="#3C7396",Er="#28506E",s1=[{g:te(C(Ne(1,18,12),hp,.18,.27,0,[0,0,0],[.36,.2,.22]),C(jt(.1,.24,10),hp,.55,.3,0,[0,0,-Se/2]),[0,1,2,3].map(n=>C(Ne(1,14,10),n%2?Er:"#4d8bb0",-.16-n*.15,.25-n*.02,0,[0,0,0],[.13,.16-n*.02,.2-n*.026])),[-.5,0,.5].map(n=>C(Ne(1,10,8),Er,-.8,.18,n*.28,[0,-n,0],[.16,.03,.09])),[1,-1].map(n=>[C(de(.02,.02,.12,6),Er,.44,.44,n*.09),...yn(.46,.53,n*.09,.055),mi([[.5,.36,n*.06],[.8,.62,n*.2],[.72,.95,n*.42]],.013,"#d96a4a",10,5)])),m:"p",a:(n,e)=>{n.position.y=Math.abs(ge(e.ph*8))*.03,n.rotation.y=ge(e.ph*4)*.04}},...[0,1].map(n=>({g:_a(4,.52,Er,.15,.2,n,.2,.12),a:ya(n,.14)})),...[1,-1].map(n=>({g:te(mi([[-.32,-.06,-n*.12],[-.18,.05,n*.06],[0,0,0]],.05,Er,8,6),C(Ne(1,14,10),"#4d8bb0",.12,0,0,[0,0,0],[.21,.12,.14]),C(jt(.075,.28,10),"#4d8bb0",.34,.02,n*.06,[0,n*.15,-Se/2]),C(jt(.05,.22,10),Er,.32,0,-n*.07,[0,-n*.15,-Se/2])),m:"p",a:(e,t)=>{e.position.set(.62,.32+ge(t.ph*4+n)*.05,n*.36),e.rotation.y=-n*(.15+Math.max(0,ge(t.t*3+n))*.35),e.rotation.z=.15+ge(t.t*2+n)*.1}}))],th="#A25FC2",r1="#7F42A3",a1=[{g:te(C(Ne(1,22,16),th,-.08,.62,0,[0,0,.25],[.38,.46,.36]),C(Ne(1,18,12),th,.05,.32,0,[0,0,0],[.33,.24,.33]),yn(.28,.48,.15,.1),yn(.28,.48,-.15,.1),[[-.3,.9,.12],[-.2,1,-.12],[-.38,.72,-.14]].map(n=>C(Ne(.06,8,6),"#c58be0",...n)),C(en(.05,.02,10),r1,.37,.3,0,[0,Se/2,0])),m:"p",a:(n,e)=>{let t=ge(e.t*2.5);n.position.y=.03+t*.03,n.scale.set(1-t*.03,1+t*.05,1-t*.03)}},...Array.from({length:8},(n,e)=>({g:te(mi([[.18,.24,0],[.45,.12,0],[.72,.06,.05],[.92,.16,.14],[.86,.3,.2]],.075,th,16,8),[.4,.52,.64,.75].map(t=>C(Ne(.03,8,6),"#efc3f5",t,.075,.06))),m:"p",a:(t,i)=>{t.rotation.order="YZX",t.rotation.y=e*Se/4+Se/8+ge(i.t*2.2+e*1.7)*.22,t.rotation.z=.04+ge(i.t*3+e*2.3)*.09,t.scale.setScalar(.92+ge(i.t*2.7+e)*.08)}}))],o1=()=>{let n=new Di;return n.moveTo(-.85,0),n.quadraticCurveTo(-.8,.75,-.1,1.15),n.quadraticCurveTo(.45,1.42,.72,.98),n.quadraticCurveTo(.76,.74,.6,.72),n.quadraticCurveTo(.5,.92,.28,.86),n.quadraticCurveTo(-.05,.72,.12,.35),n.quadraticCurveTo(.3,.05,.75,0),n.lineTo(-.85,0),n},fp=(n,e,t,i,s=0)=>C(new ts(o1(),{depth:n,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:3,curveSegments:14}),t,-.05,s,i,[0,0,0],[e,e,1]),dp=(n,e)=>e>1.02?"#ffffff":e>.86?"#bfe6ee":e>.5?"#3f9fc2":"#2A84AC",c1=[{g:te(fp(.5,1,dp,-.25),C(Ne(.13,14,10),"#fff",.28,.62,.17),C(Ne(.13,14,10),"#fff",.28,.62,-.17),C(Ne(.075,10,8),va,.38,.61,.18),C(Ne(.075,10,8),va,.38,.61,-.18),C(He(.06,.035,.24,.01),"#16566f",.35,.78,.18,[.35,0,0]),C(He(.06,.035,.24,.01),"#16566f",.35,.78,-.18,[-.35,0,0])),m:"p",a:(n,e)=>{n.rotation.z=ge(e.t*2)*.05,n.position.y=ge(e.t*2.6)*.03}},...[1,-1].map(n=>({g:te(fp(.28,.78,dp,-.14)),m:"p",a:(e,t)=>{e.position.set(-.12,-.02+ge(t.t*2.6+n)*.05,n*.5),e.rotation.z=ge(t.t*2.6+n*1.3)*.08}})),{g:te(Array.from({length:16},(n,e)=>{let t=e/16*Se*2;return C(Ne(.13+.05*ge(e*7),8,6),e%3?"#fff":"#cdeef4",zt(t)*.72,.05,ge(t)*.62)})),a:(n,e)=>{let t=ge(e.t*5)*.05;n.scale.set(1+t,1+t*3,1+t),n.rotation.y=e.t*.4}}],ba={puce:Yy,crabe:Zy,bernard:Ky,bernardnu:Qy,goeland:e1,couteau:t1,meduse:n1,tortue:i1,homard:s1,pieuvre:a1,ressac:c1},l1=n=>te(...[-2,-1,0,1,2].map(e=>C(Ne(1,5,4),e%2?"#fff3e6":n,ge(e*.42)*.05,.03+zt(e*.42)*.035,0,[0,0,-e*.42],[.022,.065,.035]))),sh=["#F2A08E","#F6C56A","#9BC8E8"].map(l1),u1=te(C(de(.36,.42,.17,28),Ir,0,.085,0),C(en(.36,.025,28),"#d9ae66",0,.17,0,[Se/2,0,0]),C(de(.3,.3,.02,24),"#f2d79c",0,.178,0),C(en(.405,.018,28),"#B98A45",0,.05,0,[Se/2,0,0])),vp=(()=>{let n=new Di;for(let e=0;e<10;e++){let t=e*Se/5+Se/2,i=e%2?.055:.12;n[e?"lineTo":"moveTo"](zt(t)*i,ge(t)*i)}return new ts(n,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1})})(),rs=(n=.4)=>[0,1,2].map(e=>({g:te([0,1].map(t=>{let i=Se/2+(e-1)*.62+(t?Se:0),s=sh[e].clone();return s.applyMatrix4(new je().makeRotationY(-i+Se/2).setPosition(zt(i)*n,.05,ge(i)*n)),s})),m:"p",a:(t,i)=>i.niv>e})).concat([{g:C(vp,"#FFC93C",0,0,-.015),m:"p",a:(e,t)=>{if(!t.spec)return!1;e.position.set(0,.34+ge(t.t*2)*.02,.43),e.rotation.y=ge(t.t*1.5)*.6}}]),Ma={g:u1},Cr=(n,e,t)=>n+(e-n)*t,h1=[Ma,...rs(),{g:te([0,1,2,3].map(n=>C(en(.085,.016,14),"#8d99a0",0,.2+n*.035,0,[Se/2+.12,0,0]))),m:"p"},{g:te(C(de(.032,.038,.36,10),"#C9402E",0,.16,0),C(He(.045,.32,.27,.05),"#EE6650",.015,.48,0),C(He(.03,.24,.18,.03),"#d9503b",.04,.47,0),C(jt(.135,.13,4),"#EE6650",.015,.68,0,[0,Se/4,0],[.24,1,1.4]),C(en(.05,.02,10),"#C9402E",0,-0,0)),m:"p",a:(n,e)=>{n.rotation.order="YZX",n.rotation.y=e.ang,n.position.y=.32;let t=e.act;n.rotation.z=t>0?t<.3?Cr(.45,-1.45,t/.3):Cr(-1.45,.45,(t-.3)/.7):.45+ge(e.t*1.7+e.n)*.05}},{g:te(C(de(.025,.028,.3,8),"#C9402E",0,.13,0),C(He(.04,.24,.2,.04),"#F7A08E",.01,.38,0)),m:"p",a:(n,e)=>{if(e.spec!==1)return!1;n.rotation.order="YZX",n.rotation.y=e.ang+.55,n.position.y=.3;let t=e.act;n.rotation.z=t>0?t<.4?Cr(.6,-1.4,t/.4):Cr(-1.4,.6,(t-.4)/.6):.6}}],f1=[Ma,...rs(),{g:te([1,-1].map(n=>[C(He(.42,.07,.07,.02),"#A9713F",0,.23,n*.15),C(de(.03,.035,.32,8),"#8f5c30",.06,.38,n*.15)]),C(de(.025,.025,.36,8),"#6e4724",.06,.5,0,[Se/2,0,0]),C(de(.05,.05,.2,10),"#c98a50",-.12,.27,0,[Se/2,0,0])),a:(n,e)=>{n.rotation.y=e.ang}},{g:te(C(He(.5,.05,.06,.02),"#C68A52",-.2,0,0),C(de(.12,.07,.07,14),"#2E9C93",-.44,.03,0)),a:(n,e)=>{n.rotation.order="YZX",n.rotation.y=e.ang,n.position.y=.46;let t=e.act;n.rotation.z=t>0?t<.18?Cr(.35,-1.7,t/.18):Cr(-1.7,.35,(t-.18)/.82):.35}},{g:C(Ne(1,12,9),"#8D99A3",0,0,0,[0,0,0],[.11,.09,.1]),m:"p",a:(n,e)=>{if(e.act>0&&e.act<.75)return!1;n.position.set(-zt(e.ang)*.41,.4,ge(e.ang)*.41),e.spec===2&&n.scale.setScalar(1.6)}}],pp=(n,e,t,i)=>te(Array.from({length:t},(s,r)=>C(new Cs(n,e,3,1,!0,r*Se*2/t,Se*2/t),i[r%i.length]))),d1=[{g:te(C(de(.2,.3,.12,20),Ir,0,.06,0),C(de(.024,.024,.9,8),"#f4ead2",0,.5,0))},...rs(.34),{g:te(pp(.52,.26,8,["#2E9C93",jo]),C(pp(.515,.25,8,["#23776f","#e5dcc6"]),(n,e,t)=>"#2a8a82",0,-.012,0),C(Ne(.045,10,8),"#F2B632",0,.15,0),Array.from({length:8},(n,e)=>C(Ne(.028,6,5),"#fff",zt(e*Se/4)*.51,-.13,ge(e*Se/4)*.51))),m:"d",a:(n,e)=>{n.position.y=.92,n.rotation.set(ge(e.t*1.1+e.n)*.05,e.t*.35+e.n,zt(e.t*.9+e.n)*.05);let t=e.spec===1?1.3:1;n.scale.set(t,1,t)}},{g:te(C(He(.2,.14,.15,.02),"#4FA3D1",0,.07,0),C(He(.21,.05,.16,.02),"#fff",0,.16,0)),m:"p",a:(n,e)=>{if(e.spec!==2)return!1;n.position.set(.2,.1,.2),n.rotation.y=.7}}],p1=[Ma,...rs(),{g:te(C(de(.05,.08,.12,12),"#5B3C85",0,.24,0),C(de(.028,.028,.3,8),"#6B4A8E",0,.36,0)),m:"p"},{g:te(C(en(.25,.045,28),"#7650A6",0,0,0,[0,Se/2,0]),C(de(.036,.045,.26,10),"#5B3C85",0,-.4,0),C(en(.25,.018,28),"#F2B632",.035,0,0,[0,Se/2,0])),m:"p",a:(n,e)=>{n.rotation.order="YZX",n.rotation.y=e.ang,n.rotation.z=-.35,n.position.y=.76+ge(e.t*1.4+e.n)*.015}},{g:C(Ne(1,20,12),"#bfe9f7",0,0,0,[0,0,0],[.045,.23,.23]),m:"v",a:(n,e)=>{n.rotation.order="YZX",n.rotation.y=e.ang,n.rotation.z=-.35,n.position.y=.76+ge(e.t*1.4+e.n)*.015}}],m1=n=>{let e=new Di;return e.moveTo(0,0),e.lineTo(0,.34),e.quadraticCurveTo(.2,.33,.17,.16),e.lineTo(0,0),C(new ts(e,{depth:.02,bevelEnabled:!0,bevelSize:.008,bevelThickness:.012,bevelSegments:1,curveSegments:6}),n,.06)},g1=[Ma,...rs(),{g:te(C(de(.024,.03,.62,8),"#fffaf0",0,.45,0),C(Ne(.04,10,8),"#F2B632",0,.77,0)),m:"p"},{g:te(Array.from({length:6},(n,e)=>{let t=m1(["#EE6650","#F2B632","#2E9C93","#4C8FCB","#F7A08E","#7650A6"][e]);return t.applyMatrix4(new je().makeRotationY(Se/2)),t.applyMatrix4(new je().makeRotationX(e*Se/3)),t}),C(Ne(.055,12,8),va,.1,0,0)),m:"d",a:(n,e)=>{n.rotation.order="YXZ",n.rotation.y=e.ang,n.position.set(zt(e.ang)*.03,.74,-ge(e.ang)*.03),n.rotation.x=e.t*2.5+e.n+(e.tours||0),e.spec===1&&n.scale.setScalar(1.25)}}],x1=[{g:te(C(de(.27,.34,.07,24),Ir,0,.035,0),C(new es(.33,.24,.42,24,1,!0),"#3E86C6",0,.27,0),C(de(.245,.235,.03,24),"#2B5F97",0,.08,0),C(de(.31,.31,.02,24),"#e8c98a",0,.42,0),C(en(.33,.028,28),"#6AA9DE",0,.48,0,[Se/2,0,0]),C(en(.3,.018,24),"#fff",0,.3,0,[Se/2,0,0]),C(vp,"#F2B632",0,.24,.285,[-.2,0,0],[.7,.7,.6])),m:"d"},...rs(.36),{g:te(C(en(.32,.014,20,Se),"#f4ead2",0,0,0)),m:"p",a:(n,e)=>{n.position.y=.48,n.rotation.x=1+ge(e.t*1.2+e.n)*.05}},{g:te([[0,0],[.14,.08],[-.13,.09],[.05,-.15],[-.12,-.1],[.17,-.07]].map(([n,e],t)=>{let i=sh[t%3].clone();return i.applyMatrix4(new je().makeRotationY(t*1.3).scale(new I(1.7,1.7,1.7)).setPosition(n,.42+(t?0:.05),e)),i})),m:"p",a:(n,e)=>{let t=e.act;n.position.y=t>0?ge(t*Se)*.3:0,n.scale.setScalar(1+e.niv*.06)}}],v1=(()=>{let n=new Di;return n.moveTo(0,.36),n.lineTo(.25,.06),n.lineTo(0,-.36),n.lineTo(-.25,.06),n.lineTo(0,.36),new ts(n,{depth:.015,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1})})();function mp(n,e,t){let i=n.t*.9+n.n*1.7+e*Se,s=2+ge(n.t*1.3+n.n+e)*.12;if(t.set(zt(i)*.55+.25,s,ge(i)*.4-.35),n.act>0&&n.cx!==void 0){let r=n.act<.35?n.act/.35:1-(n.act-.35)/.65,a=r*r*(3-2*r);t.x+=(n.cx-t.x)*a,t.y+=(.45-t.y)*a,t.z+=(n.cz-t.z)*a}return t}var Ar=new I,Qo=new I,_1=new I(0,1,0),y1=[Ma,...rs(),{g:te(C(de(.05,.07,.2,10),"#A9713F",0,.26,0),C(de(.11,.11,.09,14),"#EE6650",0,.34,0,[Se/2,0,0]),C(de(.13,.13,.015,14),jo,0,.34,.05,[Se/2,0,0]),C(de(.13,.13,.015,14),jo,0,.34,-.05,[Se/2,0,0])),m:"p"},...[0,1].flatMap(n=>[{g:te(C(v1,(e,t)=>e>0==t>.06?"#F2B632":"#EE6650",0,0,0),C(de(.01,.01,.72,5),"#8a5a18",0,0,.02),C(de(.01,.01,.5,5),"#8a5a18",0,.06,.02,[0,0,Se/2]),[0,1,2,3].map(e=>C(He(.1,.035,.012,.005),["#2E9C93","#EE6650","#4C8FCB","#F2B632"][e],ge(e*1.4)*.06,-.46-e*.12,0,[0,0,ge(e*2)*.6]))),m:"d",a:(e,t)=>{if(n&&t.spec!==1)return!1;mp(t,n,Ar),e.position.copy(Ar),e.rotation.set(-.75-t.act*.3,ge(t.t+t.n)*.35,ge(t.t*2+t.n+n)*.2)}},{g:C(de(.007,.007,1,4),"#fffdf5"),a:(e,t)=>{if(n&&t.spec!==1)return!1;mp(t,n,Ar),Qo.set(0,.38,0),e.position.copy(Ar).add(Qo).multiplyScalar(.5);let i=Ar.distanceTo(Qo);e.quaternion.setFromUnitVectors(_1,Ar.sub(Qo).normalize()),e.scale.set(1,i,1)}}])],b1=(n,e,t,i)=>Array.from({length:t},(s,r)=>C(He(i,i*1.1,i,.012),"#f0d08e",zt(r/t*Se*2)*n,e,ge(r/t*Se*2)*n,[0,-r/t*Se*2,0])),ih=(n,e,t,i)=>[C(de(t*.88,t,i,16),Ir,n,i/2,e),C(de(t*1.04,t*.9,i*.14,16),"#dcb06a",n,i*.97,e),...b1(t*.85,i*1.09,6,t*.42).map(s=>s.translate(n,0,e))],M1=[{g:te(C(He(.62,.2,.62,.04),Ir,0,.1,0),C(He(.5,.04,.5,.02),"#f2d79c",0,.205,0),[[1,1],[1,-1],[-1,1],[-1,-1]].map(([n,e])=>ih(n*.29,e*.29,.12,.27)),C(de(.02,.024,.85,8),"#f4ead2",0,.6,0),C(Ne(.04,10,8),"#F2B632",0,1.04,0))},...rs(.42),...[0,1,2].map(n=>({g:C(He(.16,.26-n*.065,.02,.004),n===1?jo:"#E0523C",.08,0,0),m:"d",a:(e,t)=>{let i=.02,s=0,r=0;for(let a=0;a<=n;a++)r=ge(t.t*5-a*1.1+t.n)*(.25+a*.12),a<n&&(i+=zt(r)*.15,s-=ge(r)*.15);e.position.set(i,.87,s),e.rotation.y=r,t.spec===2&&(e.scale.y=1.35)}}))],Pr={pelle:h1,galets:f1,parasol:d1,loupe:p1,moulinet:g1,seau:x1,cerf:y1,fanion:M1},S1=n=>te(C(de(.012,.014,.36,6),"#8a5a18",0,.18,0),C(jt(.09,.22,3),n,.11,.29,0,[Se/2,0,-Se/2],[1,1,.2])),gp=(n,e)=>(t,i)=>{let s=Math.max(0,Math.min(1,(i.vie-n)/.12));t.scale.y=.22+.78*s,t.rotation.z=(1-s)*.12*(e%2?1:-1)},rh=[{g:te(C(de(.72,.82,.14,32),xp,0,.07,0),C(He(.86,.42,.86,.05),Ir,0,.3,0),C(He(.2,.26,.03,.01),"#8a5a2a",-.43,.27,0,[0,Se/2,0]),C(de(.1,.1,.03,14),"#8a5a2a",-.43,.4,0,[0,0,Se/2]),[-.3,-.1,.1,.3].map(n=>[C(He(.11,.1,.08,.012),"#f0d08e",n,.55,.4),C(He(.11,.1,.08,.012),"#f0d08e",n,.55,-.4)]),[0,1,2,3,4].map(n=>{let e=sh[n%3].clone();return e.applyMatrix4(new je().makeScale(1.5,1.5,1.5).setPosition((n-2)*.17,.2,.46)),e}))},{g:te(ih(0,0,.24,.95)),a:gp(.05,0)},{g:S1("#E0523C"),m:"d",a:(n,e)=>{let t=Math.max(0,Math.min(1,(e.vie-.05)/.12));n.position.y=.22+.8*t,n.rotation.y=ge(e.t*2)*.35,n.rotation.z=(1-t)*.5}},...[[.42,.42,.8],[-.42,-.42,.6],[.42,-.42,.4],[-.42,.42,.2]].flatMap(([n,e,t],i)=>[{g:te(ih(0,0,.18,.68)),a:(s,r)=>{gp(t,i)(s,r),s.position.set(n,0,e)}},{g:C(jt(.17,.22,16),["#EE6650","#2E9C93","#F2B632","#4C8FCB"][i]),m:"p",a:(s,r)=>{let a=Math.max(0,Math.min(1,(r.vie-t)/.12));s.position.set(n+(1-a)*.28*Math.sign(n),.12+.75*a,e+(1-a)*.2*Math.sign(e)),s.rotation.z=(1-a)*1.9}}])];var gt=Math.PI,Cn=Math.sin,oi=Math.cos,wa=1,Be=(n=0,e=1)=>(wa=wa*16807%2147483647,n+wa%1e4/1e4*(e-n)),gi=n=>n[Math.floor(Be(0,n.length))],qt=(n,e,t,i,s=0,r=1)=>n.clone().applyMatrix4(new je().compose(new I(e,t,i),new Vn().setFromEuler(new _n(0,s,0)),new I(r,r,r))),Ds=(n,e)=>te(...Array.from({length:7},(t,i)=>C(He(.13,.025,.5,.01),i%2?n:e,(i-3)*.128,.02,0))),ah=()=>C(Ne(.17,18,12),(n,e,t)=>["#EE6650","#fff","#F2B632","#fff","#2E9C93","#fff"][Math.floor((Math.atan2(t,n)+gt)/(gt*2)*5.999)],0,.17,0,[.5,0,.4]),ec=()=>C(en(.2,.075,24),(n,e)=>Math.floor((Math.atan2(e,n)+gt)/(gt/4))%2?"#E0523C":"#fff",0,.07,0,[gt/2,0,0]),_p=n=>te(C(Ne(1,16,12),n,0,.62,0,[0,0,0],[.17,.62,.035]),C(He(.03,1.05,.03,.01),"#fff",0,.62,.02)),w1=(n,e,t,i)=>{let s=te(C(de(.055,.045,.16,8),n,0,.24,0),C(Ne(.065,10,8),e,0,.4,0),C(de(.06,.055,.08,8),t===2?n:e,0,.32,0),[1,-1].map(r=>[C(de(.024,.02,.18,6),e,r*.03,.09,0),C(de(.017,.017,.17,6),e,r*(t===1&&r>0?.1:.085),t===1&&r>0?.42:.27,0,[0,0,t===1&&r>0?-.6:r*.35])]),C(Ne(.068,10,6),gi(["#4a2f1c","#c9903d","#222","#8a4a2a"]),0,.415,-.012,[-.3,0,0],[1.02,.8,1.02]),i?[C(de(.12,.12,.012,14),i,0,.455,0),C(de(.06,.068,.06,12),i,0,.48,0)]:[]);return t===3?s.applyMatrix4(new je().makeRotationX(-gt/2).setPosition(0,.09,.22)):s},T1=["#f0c19c","#d99a6c","#a86b42","#f5d0b0","#7a4a2c"],E1=["#E0523C","#2E9C93","#F2B632","#4C8FCB","#7650A6","#fff"],bn=(n,e)=>w1(gi(E1),gi(T1),n,e),A1=n=>te(...Array.from({length:6},(e,t)=>C(He(.13,.95,.62,.01),t%2?"#fffaf0":n,(t-2.5)*.13,.52,0)),C(He(.62,.04,.95,.01),n,-.24,1.13,0,[0,gt/2*0,.62]),C(He(.62,.04,.95,.01),n,.24,1.13,0,[0,0,-.62]),C(He(.26,.6,.03,.01),"#fffaf0",0,.4,.32),C(Ne(.02,6,5),"#F2B632",.08,.42,.345),C(He(.86,.07,.8,.02),"#b98a52",0,.05,.03)),yp=n=>te(C(de(.018,.018,.9,6),"#f4ead2",0,.45,0),...Array.from({length:8},(e,t)=>C(new Cs(.42,.2,3,1,!1,t*gt/4,gt/4),t%2?"#fffaf0":n,0,.88,0))),bp=n=>te(C(He(.2,.03,.36,.01),n,0,.13,.06,[.12,0,0]),C(He(.2,.03,.3,.01),n,0,.22,-.2,[1,0,0]),...[1,-1].flatMap(e=>[C(de(.014,.014,.46,5),"#a9713f",e*.11,.13,0,[1.2,0,0]),C(de(.014,.014,.4,5),"#a9713f",e*.11,.13,.02,[-1.1,0,0])])),C1=()=>te(C(He(.3,.2,.2,.03),"#4C8FCB",0,.1,0),C(He(.31,.06,.21,.02),"#fff",0,.22,0)),Wn=(n,e)=>{let t=Rr(n,1),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=1+.22*Cn(i.getX(s)*9+wa)*oi(i.getZ(s)*7+i.getY(s)*5);i.setXYZ(s,i.getX(s)*r,i.getY(s)*r*.85,i.getZ(s)*r)}return t.computeVertexNormals(),C(t,(s,r)=>r>n*.45?e[0]:r>-.05?e[1]:e[2])},oh=n=>te(C(de(.05,.085,n,8),"#7d5433",0,n/2,0,[0,0,.05]),...[[0,n+.12,.42],[.25,n-.02,.3],[-.24,n+.02,.32],[.05,n+.3,.3]].map(([e,t,i])=>C(Rr(i,1),(s,r)=>r>i*.3?"#6fa35c":"#44773f",e,t,Be(-.12,.12),[Be(0,3),Be(0,3),0],[1,.55,1]))),Sa=()=>te(C(new is(new ji(new I,new I(.05,.8,0),new I(.35,1.5,0)),8,.055,7),"#a87848"),...Array.from({length:7},(n,e)=>{let t=e*gt*2/7,i=new ji(new I,new I(oi(t)*.35,.25,Cn(t)*.35),new I(oi(t)*.72,-.12,Cn(t)*.72));return C(new is(i,7,.055,5),e%2?"#4f9a56":"#3c8148",.35,1.5,0,[0,0,0],[1,1,1])}),...[0,1,2].map(n=>C(Ne(.06,8,6),"#7d5433",.35+oi(n*2)*.08,1.44,Cn(n*2)*.08))),R1=(n,e)=>te(...Array.from({length:Math.round(n/.2)},(t,i)=>C(He(.17,.05,e,.012),gi(["#b98a58","#a97a4a","#c79a68","#9d7044"]),-n/2+.1+i*.2,0,Be(-.02,.02),[0,Be(-.03,.03),0])),C(He(n,.06,.07,.01),"#7a5632",0,-.05,e*.36),C(He(n,.06,.07,.01),"#7a5632",0,-.05,-e*.36)),tc=(n=.7)=>te(C(de(.06,.07,n,9),"#8a6440",0,n/2-.15,0),C(de(.066,.066,.07,9),"#f4ead2",0,n-.28,0),C(de(.064,.05,.03,9),"#6b4a2c",0,n-.14,0)),I1=(n,e)=>C(new is(new ji(new I(...n),new I((n[0]+e[0])/2,n[1]-.2,(n[2]+e[2])/2),new I(...e)),8,.016,5),"#e8d3a2"),Ui=()=>te(C(He(.34,.04,.24,.01),"#8a6440",0,.02,0),...[-.15,0,.15].map(n=>C(en(.12,.012,10,gt),"#b98a58",n,.04,0,[0,gt/2,0])),...[-.09,0,.09].map(n=>C(de(.007,.007,.32,4),"#d9c49a",0,.04+Math.sqrt(.0144-n*n),n,[0,0,gt/2]))),P1=n=>{let e=new ns(1,20,10,0,gt*2,gt/2,gt/2),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i);t.setY(i,Math.max(t.getY(i),-.8)+s*s*.35)}return e.computeVertexNormals(),te(C(e,(i,s,r)=>s-i*i*.35>-.18?"#fffaf0":n,0,.42,0,[0,0,0],[.82,.4,.42]),C(Ne(1,18,8),"#8a6440",0,.35,0,[0,0,0],[.7,.05,.33]),...[-.3,.05,.38].map(i=>C(He(.12,.035,.68-Math.abs(i)*.55,.01),"#c79a68",i,.45,0)),...[1,-1].map(i=>C(de(.014,.014,.95,5),"#d9b27c",.1,.5,i*.2,[0,i*.25,gt/2+.05])))},nc=n=>te(C(de(.12,.15,.16,14),n,0,.04,0),C(jt(.1,.26,12),n,0,.24,0),C(Ne(.03,8,6),"#ffe9a0",0,.39,0),C(de(.105,.11,.05,14),"#fff",0,.13,0)),Mp=()=>te(C(Wn(.55,["#a7a49a","#8d8a82","#6f6d68"]),(n,e)=>e>.2?"#aaa79d":"#85827a",0,.1,0,[0,0,0],[1.2,.6,1]),...[0,1,2,3,4].map(n=>C(de(.25-n*.025,.275-n*.025,.32,20),n%2?"#fffaf0":"#D9503B",0,.55+n*.32,0)),C(de(.23,.2,.05,20),"#33454f",0,2,0),C(de(.11,.11,.2,14),"#ffe9a0",0,2.12,0),C(jt(.18,.18,20),"#D9503B",0,2.31,0)),ch=n=>te(...Array.from({length:n},(e,t)=>C(de(.022,.028,Be(.42,.55),6),gi(["#c9a677","#b8925f","#d6b888"]),t*.12,.22,Be(-.03,.03),[Be(-.08,.08),0,Be(-.1,.1)])),C(He(n*.12,.02,.015,.004),"#8a6440",(n-1)*.06,.34,.03),C(He(n*.12,.02,.015,.004),"#8a6440",(n-1)*.06,.16,.03)),Tp=()=>te(...Array.from({length:9},(n,e)=>{let t=e*.75,i=Be(.3,.6);return C(jt(.022,i,4),gi(["#9fae5c","#83994b","#b9bd72"]),oi(t)*.07,i/2,Cn(t)*.07,[Cn(t)*.35,0,-oi(t)*.35])})),Sp=n=>{let e=(t,i,s,r,a,o)=>[C(de(.03,.045,r,7),n,t,i+r/2,s,[a,0,o]),C(Ne(.042,8,6),"#ffe3da",t-Cn(o)*r*.5,i+r*.98,s+Cn(a)*r*.5)];return te(e(0,0,0,.45,0,0),e(.09,.08,.02,.34,.1,-.55),e(-.1,.06,0,.36,-.1,.6),e(.02,.05,.1,.3,.6,0),e(-.02,.1,-.09,.28,-.6,.1))},wp=n=>te(...[0,1,2].map(e=>C(de(.08+e*.01,.06,.2+e*.09,12,!0),n,oi(e*2.1)*.1,.1+e*.045,Cn(e*2.1)*.1)),...[0,1,2].map(e=>C(de(.06,.05,.02,10),"#5b2f3a",oi(e*2.1)*.1,.15+e*.085,Cn(e*2.1)*.1))),lh=n=>te(...Array.from({length:5},(e,t)=>C(jt(.06,.2,5),n,oi(t*gt*.4)*.09,.03,Cn(t*gt*.4)*.09,[gt/2,0,-(t*gt*.4)+0].slice(0,3),[1,1,1])).map((e,t)=>e),C(Ne(1,8,5),n,0,.03,0,[0,0,0],[.08,.04,.08])),L1=()=>te(C(de(.12,.16,.16,12),"#e3bb74",0,.08,0),C(de(.08,.1,.12,12),"#e9c680",0,.22,0),C(jt(.02,.1,4),"#E0523C",.04,.36,0,[0,0,-gt/2]),C(de(.006,.006,.16,4),"#8a5a18",0,.34,0)),uh=n=>te(C(de(.1,.075,.14,14),n,0,.07,0),C(de(.085,.085,.01,12),"#e9c680",0,.138,0),C(en(.095,.008,12,gt),"#fff",0,.14,0,[.6,0,0]));function Ep(n,e,t){wa=77;let i=[],s=[],r=[],a=(u,h)=>{for(let f=0;f<=e.L*4;f++){let[d,g]=e.pos(f/4);if(Math.hypot(d-u,g-h)<1.02)return!1}return!e.barques.has(Math.round(u)+","+Math.round(h))},o=(u,h,f,d=0,g=1,x=0)=>i.push(qt(u,h-9.5,t(h,f)+x,f-5.5,d,g)),c=(u,h,f,d=0,g=1)=>{h=Math.round(h)+Be(-.12,.12),f=Math.round(f)+Be(-.12,.12),a(Math.round(h),Math.round(f))&&s.push({g:qt(u,0,0,0,d,g),c:Math.round(h),r:Math.round(f),x:h-9.5,z:f-5.5,y:t(h,f)})},l=-1.02;if(n==="plage")["#E0523C","#2E9C93","#F2B632","#4C8FCB","#EE8FA8","#2E9C93","#E0523C","#F2B632"].forEach((u,h)=>o(A1(u),3.4+h*1.02,l+.05,0,.92)),o(Sa(),.4,l,0,1.05),o(Sa(),1.7,l+.1,2,.85),o(Sa(),18.9,l+.1,2.6,1),o(_p("#F2B632"),12.1,l+.2,.15,1),o(_p("#4C8FCB"),12.55,l+.12,-.1,1),o(bn(1,"#f2d79c"),13.1,l+.35),o(yp("#EE6650"),14.6,l,0,1.1),o(bp("#2E9C93"),14.2,l+.1,.2,1.3),o(bp("#F2B632"),15.1,l+.1,-.2,1.3),o(bn(2),16.2,l+.2,.4),o(bn(0),16.6,l+.2,-.6,.75),c(Ds("#EE6650","#fffaf0"),17,1,.3),c(Ds("#2E9C93","#fffaf0"),18,3,1.4),c(te(Ds("#4C8FCB","#fffaf0"),bn(3)),18,5,1.7),c(ah(),8,3.6),c(ec(),2,4,0,1.1),c(L1(),1,6,0,1.3),c(te(uh("#E0523C"),qt(uh("#F2B632"),.22,0,.1)),10,0),c(bn(0),2,6,.6,.8),c(C1(),19,6,.4),c(yp("#4C8FCB"),1,10,0,1.15),c(te(Ds("#F2B632","#fffaf0"),bn(3)),2,10,.1),c(ah(),8,10,1);else if(n==="crique"){let u=["#d9c3a0","#b99d7c","#8d765e"];for(let h=0;h<15;h++)o(Wn(Be(.6,1),u),-.6+h*1.42,l-.05+Be(-.1,.15),Be(0,6),1,Be(-.05,.35));for(let h=0;h<9;h++)o(oh(Be(.7,1.15)),.2+h*2.3+Be(-.3,.3),l+Be(-.1,.15),Be(0,6),1,.45);for(let h=0;h<5;h++)o(Wn(Be(.35,.6),u),-.85,1+h*1.3,Be(0,6));for(let h=0;h<4;h++)o(Wn(Be(.3,.55),u),19.9,6.6+h*1.2,Be(0,6));c(oh(.9),1,2,0,.9),c(Wn(.34,u),2,5,1),c(oh(.7),18,1,1,.9),c(Wn(.3,u),13,1,2),c(Wn(.36,u),17,8,2),c(Ds("#2E9C93","#fffaf0"),7,6,.4),c(te(Ds("#EE8FA8","#fffaf0"),bn(3)),8,8,1.3),c(lh("#E0523C"),12,4,0,1.2),c(bn(1),13,6,.3),c(ec(),3,3)}else if(n==="jetee"){o(Mp(),.4,l+.1,0,.95);for(let u=0;u<8;u++)o(tc(.85),3+u*2.2,l+.15),u<7&&i.push(I1([3+u*2.2-9.5,t(3,l)+.5,l+.15-5.5],[5.2+u*2.2-9.5,t(3,l)+.5,l+.15-5.5]));for(let u=0;u<6;u++)o(Ui(),4+u*2.3+Be(-.3,.3),l+.1,Be(-.4,.4),1.2);c(Ui(),2,2,.4,1.2),c(te(Ui(),qt(Ui(),.05,.17,.03,.3)),10,4,.2,1.2),c(uh("#4C8FCB"),16,3,0,1.4),c(bn(1,"#2E6fa0"),3,7,.4),c(ec(),10,7,0,1.2),c(te(tc(.6),qt(ec(),0,.2,.1,0,.8)),18,2),c(bn(2),15,8,-.4)}else if(n==="dunes"){o(ch(20),4,l+.2),o(ch(18),9.5,l+.05),o(ch(20),14.6,l+.25);for(let u=0;u<70;u++)r.push([Be(-1,20),Be(-1.35,-.75)]);for(let u=0;u<14;u++)r.push([Be(-1.05,-.75),Be(0,8)]);for(let[u,h]of[[0,1],[0,5],[5,3],[5,6],[11,8],[11,1],[17,2],[18,6],[4,1],[17,5]])if(a(u,h))for(let f=0;f<4;f++)r.push([u+Be(-.25,.25),h+Be(-.25,.25),u,h]);c(bn(1),7,1,.2),c(ah(),16,6),c(Ds("#E0523C","#fffaf0"),10,6.6,.3),c(bn(0),18,3,-.3),o(Sa(),19.3,l+.1,2.4)}else if(n==="port"){e.data.barques.forEach(([u,h],f)=>o(P1(["#E0523C","#2E9C93","#4C8FCB","#F2B632","#7650A6"][f]),u+.5,h+.5,[.25,-.5,.4,-.3,.6][f],1.12)),o(Mp(),19,l+.15,0,.85);for(let u=0;u<11;u++)o(gi([Ui(),nc("#E0523C"),nc("#2E9C93"),Ui()]),2+u*1.5,l+.1+Be(-.1,.1),Be(0,1),1.25);for(let u=0;u<5;u++)o(tc(.8),-.7,1.6+u*2);c(Ui(),10,1,.3,1.2),c(nc("#E0523C"),14,8,0,1.2),c(bn(1,"#2E6fa0"),6,2,.3),c(bn(2),17,7,-.3),c(te(Ui(),qt(Ui(),0,.17,0,.4)),3,9,0,1.2),c(nc("#F2B632"),1,1,0,1.1)}else{let u=["#c98d80","#a4685f","#7a4a48"];for(let h=0;h<14;h++)o(Wn(Be(.35,.75),u),-.5+h*1.5,l+Be(-.1,.1),Be(0,6)),h%2&&o(Sp(gi(["#F0705E","#F5A623","#E0559A","#8A62C8"])),-.2+h*1.5,l+.5,Be(0,6),1.2);for(let h=0;h<4;h++)o(Wn(Be(.3,.5),u),19.95,.5+h*1.6,Be(0,6));[[2,2,"#F0705E"],[5,8,"#E0559A"],[13,6,"#F5A623"],[18,5,"#8A62C8"],[1,8,"#F5A623"],[12,1,"#E0559A"]].forEach(([h,f,d])=>c(Sp(d),h,f,Be(0,6),1.1)),c(wp("#F2C14E"),7,2,0,1.2),c(wp("#c46ad0"),14,9,0,1.2),c(lh("#F5A623"),4,4,0,1.3),c(lh("#E0523C"),11,6,1,1.3),c(Wn(.3,u),17,1)}for(let u=0;u<95;u++){let h=Be(-.9,19.9),f=Be(-.6,10.2);if(!a(h,f))continue;let d=Be();o(d<.4?C(Ne(1,7,5),gi(["#fff3e6","#F2A08E","#F6C56A","#e8d9c4"]),0,.012,0,[0,0,0],[Be(.03,.06),.022,Be(.025,.045)]):d<.75?C(Rr(Be(.025,.06)),gi(["#a89a86","#8f8576","#c4b59c"]),0,.01,0,[Be(0,3),0,0],[1,.6,1]):d<.85?C(de(.014,.02,Be(.2,.4),5),"#a58763",0,.015,0,[0,0,gt/2]):C(jt(.05,.14,5),"#E98A5B",0,.015,0,[gt/2,0,0],[1,1,.3]),h,f,Be(0,6))}for(let u=0;u<7;u++){let h=Be(1,18),f=Be(0,9),d=Be(0,6);for(let g=0;g<7;g++)h+=oi(d)*.2,f+=Cn(d)*.2,d+=Be(-.3,.3),h>-.5&&h<19.5&&f>-.5&&f<10&&a(h,f)&&o(C(Ne(1,8,4),new Te(e.data.sable).multiplyScalar(.72).getStyle(),0,0,0,[0,0,0],[.055,.012,.026]),h-Cn(d)*(g%2?.05:-.05),f+oi(d)*(g%2?.05:-.05),-d)}if(e.pontons.size){let u=[...e.pontons].map(g=>g.split(",").map(Number)),h=Math.min(...u.map(g=>g[0])),f=Math.max(...u.map(g=>g[0])),d=u[0][1];i.push(qt(R1(f-h+1,.96),(h+f)/2-9.5,.03,d-5.5));for(let g=h;g<=f+1;g+=2)i.push(qt(tc(.62),g-.5-9.5,-.12,d+.5-5.5))}return{fixe:te(i),mob:s,herbes:r}}var Ap=()=>{let n=t=>te(C(de(.6,.6,.95,28),"#f3efe6",0,.48,0),C(de(.61,.61,.5,28),t,0,.48,0),C(en(.58,.05,28),"#cfd4d4",0,.96,0,[gt/2,0,0]),C(de(.55,.55,.02,28),t,0,.93,0)),e=t=>te(C(de(.07,.1,3.2,12),t,0,0,0,[0,0,gt/2]),C(de(.1,.1,.5,12),"#cfd4d4",1.8,0,0,[0,0,gt/2]),C(jt(.11,.6,12),"#5a4030",2.3,0,0,[0,0,-gt/2]));return te(qt(n("#2E9C93"),12.6,0,-3.4),qt(n("#F2B632"),13.9,0,-2.1,1),qt(n("#EE6650"),12.9,0,-.7,2),qt(e("#E0523C"),12.9,.1,2.9,1.2),qt(e("#4C8FCB"),13.7,.1,3.4,1.42),qt(te(C(He(1,.08,6.4,.02),"#f5e3b0",0,.04,0),...Array.from({length:30},(t,i)=>C(He(i%5?.22:.42,.01,.03,.003),"#5a4a3a",i%5?-.38:-.28,.085,-3+i*.2))),-12.9,0,.6,.12),qt(te(C(de(.45,.38,.9,20),"#e9dcc4",0,.45,0),qt(e("#7650A6"),0,0,0)).clone(),-40,0,0),qt(Wn(.35,["#d9c3a0","#b99d7c","#8d765e"]),-12.6,.2,-3.6),qt(Wn(.24,["#d9c3a0","#b99d7c","#8d765e"]),-13.3,.1,-3.1),qt(Sa(),-13.6,.02,-4.4,0,1))};var hh=[{id:"pelle",nom:"Pelle \xE0 ressort",prix:100,degats:2,cadence:1,portee:2.5,cible:"tout",prixNiveaux:[80,140,250],role:"Frappe un ennemi \xE0 la fois, au sol ou en l\u2019air.",specs:[{nom:"Double pelle",txt:"2 cibles \xE0 la fois"},{nom:"R\xE2teau",txt:"Repousse de 0,5 case toutes les 4 s"}]},{id:"galets",nom:"Lance-galets",prix:250,degats:4,cadence:.5,portee:3,zone:1,cible:"sol",prixNiveaux:[200,350,625],role:"Touche une zone d\u2019une case, au sol seulement.",specs:[{nom:"Galet plat",txt:"Rebondit sur 3 cibles"},{nom:"Rocher",txt:"Zone de 1,8 case, cadence \u221230 %"}]},{id:"parasol",nom:"Parasol",prix:180,degats:0,cadence:0,portee:2,cible:"sol",effet:[35,42,48,55],prixNiveaux:[145,250,450],role:"Ralentit les ennemis au sol. Ne se cumule pas.",specs:[{nom:"Grande ombre",txt:"Port\xE9e 3"},{nom:"Glaci\xE8re",txt:"Immobilise 0,8 s toutes les 6 s"}]},{id:"loupe",nom:"Loupe solaire",prix:320,degats:6,cadence:0,portee:3,cible:"tout",prixNiveaux:[255,450,800],role:"Rayon continu qui ignore l\u2019armure.",specs:[{nom:"Prisme",txt:"3 rayons \xE0 45 % des d\xE9g\xE2ts"},{nom:"Foyer",txt:"+20 % par seconde sur la m\xEAme cible, +100 % au maximum"}]},{id:"moulinet",nom:"Moulinet",prix:200,degats:3,cadence:1.5,portee:3.5,cible:"air",prixNiveaux:[160,280,500],role:"Souffle sur les go\xE9lands, et seulement eux.",specs:[{nom:"Bourrasque",txt:"Touche tous les a\xE9riens \xE0 port\xE9e"},{nom:"Tourbillon",txt:"Attaque aussi au sol \xE0 50 %"}]},{id:"seau",nom:"Seau \xE0 coquillages",prix:300,degats:0,cadence:0,portee:0,cible:"rien",effet:[40,60,88,140],prixNiveaux:[240,420,750],role:"Rapporte des coquillages \xE0 chaque fin de vague.",specs:[{nom:"Tirelire",txt:"Int\xE9r\xEAts de 3 %, 60 par vague au maximum"},{nom:"March\xE9",txt:"Am\xE9liorations voisines \u221210 %"}]},{id:"cerf",nom:"Cerf-volant",prix:450,degats:18,cadence:.4,portee:6,cible:"tout",enfouis:!0,prixNiveaux:[360,630,1125],role:"Pique de loin et voit les ennemis enfouis.",specs:[{nom:"Escadrille",txt:"2 cerfs-volants, 60 % des d\xE9g\xE2ts chacun"},{nom:"Vigie",txt:"R\xE9v\xE8le les enfouis \xE0 port\xE9e pour toutes les d\xE9fenses"}]},{id:"fanion",nom:"Fanion",prix:400,degats:0,cadence:0,portee:1.5,cible:"rien",effet:[20,25,30,40],prixNiveaux:[320,560,1e3],role:"Acc\xE9l\xE8re les d\xE9fenses voisines. Ne se cumule pas.",specs:[{nom:"Fanfare",txt:"Port\xE9e 2,5"},{nom:"\xC9tendard",txt:"D\xE9g\xE2ts +15 % en plus de la cadence"}]}];var fh=[{id:"puce",nom:"Puce de sable",pv:4,vitesse:1.6,armure:0,gain:3,vies:1,txt:"Minuscule et rapide, elle arrive en masse.",conseil:"Les d\xE9g\xE2ts de zone la balaient."},{id:"crabe",nom:"Crabe",pv:12,vitesse:1,armure:0,gain:6,vies:1,txt:"L\u2019ennemi de base, sans surprise.",conseil:"Quelques pelles bien plac\xE9es suffisent."},{id:"bernard",nom:"Bernard-l\u2019hermite",pv:24,vitesse:1,armure:1,gain:10,vies:2,txt:"\xC0 10 points de vie il perd sa coquille : plus d\u2019armure, mais il file.",conseil:"Garde de quoi le finir pr\xE8s du ch\xE2teau."},{id:"goeland",nom:"Go\xE9land",pv:16,vitesse:1.4,armure:0,gain:9,vies:2,air:!0,txt:"Il vole tout droit vers le ch\xE2teau, sans suivre le chemin.",conseil:"Le moulinet est fait pour lui."},{id:"couteau",nom:"Couteau",pv:20,vitesse:1.1,armure:0,gain:11,vies:2,txt:"Visible 3 s, enfoui 3 s. Enfoui, on ne peut pas le viser.",conseil:"Le cerf-volant le voit toujours."},{id:"meduse",nom:"M\xE9duse",pv:30,vitesse:.7,armure:0,gain:14,vies:3,txt:"Elle ralentit de 25 % les d\xE9fenses \xE0 moins de 1,2 case.",conseil:"Vise-la de loin."},{id:"tortue",nom:"Tortue",pv:90,vitesse:.5,armure:2,gain:30,vies:5,txt:"Tr\xE8s r\xE9sistante, sa carapace absorbe 2 d\xE9g\xE2ts par coup.",conseil:"La loupe solaire ignore l\u2019armure."},{id:"homard",nom:"Homard",pv:600,vitesse:.45,armure:2,gain:150,vies:10,boss:!0,txt:"Toutes les 10 s, il bloque une d\xE9fense pendant 3 s.",conseil:"R\xE9partis tes d\xE9fenses."},{id:"pieuvre",nom:"Pieuvre",pv:1500,vitesse:.4,armure:0,gain:250,vies:15,boss:!0,txt:"Son encre r\xE9duit toutes les port\xE9es de 30 % pendant 4 s.",conseil:"Place tes d\xE9fenses au ras du chemin."},{id:"ressac",nom:"Le Ressac",pv:4e3,vitesse:.35,armure:3,gain:0,vies:20,boss:!0,txt:"La mer en personne. \xC0 50 % de vie, il fait monter la mar\xE9e.",conseil:"Ass\xE8che tes cases basses avant lui."}];var dh=[{puce:10},{puce:16},{crabe:8},{puce:12,crabe:6},{crabe:16},{bernard:5,puce:10},{crabe:12,bernard:5},{goeland:6,crabe:8},{puce:40},{homard:1,crabe:8},{bernard:12,goeland:6},{couteau:8,crabe:14},{goeland:16},{meduse:6,puce:30},{bernard:16,couteau:8},{tortue:3,crabe:20},{goeland:18,couteau:10},{meduse:12,bernard:14},{puce:80,crabe:20},{pieuvre:1,goeland:12},{tortue:7,bernard:16},{couteau:26,meduse:8},{goeland:36},{meduse:20,crabe:30},{tortue:12,couteau:16},{homard:3,puce:60},{goeland:30,tortue:8},{bernard:50,meduse:16},{tortue:18,couteau:30},{ressac:1,homard:2,goeland:20}];var ph=[{id:"plage",nom:"Grande plage",chemin:[[0,2],[15,2],[15,5],[4,5],[4,8],[17,8],[17,10],[19,10]],basses:12,sable:"#F3DDAE",sentier:"#C79A5B",mer:"#5FB7C6",table:"#e9b98f",soleil:"#fff1d6",txt:"Trois longues lignes parall\xE8les"},{id:"crique",nom:"Crique",chemin:[[0,9],[5,9],[5,2],[10,2],[10,9],[15,9],[15,4],[19,4]],basses:16,sable:"#EFDCC0",sentier:"#B98F6A",mer:"#3FA39B",table:"#9fb58f",soleil:"#fff4e2",txt:"Deux boucles, 16 cases basses"},{id:"jetee",nom:"Jet\xE9e",chemin:[[0,5],[7,5],[7,1],[13,1],[13,10],[17,10],[17,6],[19,6]],basses:18,pontons:[[1,10],[2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10],[11,10],[12,10]],sable:"#E6D3B1",sentier:"#A98258",mer:"#4A86B0",table:"#8fa9b8",soleil:"#f4f3ea",txt:"12 cases de ponton insensibles \xE0 la mar\xE9e"},{id:"dunes",nom:"Dunes",chemin:[[2,0],[2,9],[8,9],[8,4],[14,4],[14,9],[19,9]],basses:12,vent:!0,sable:"#F5D9A0",sentier:"#D0924C",mer:"#79BDB4",table:"#d9a36b",soleil:"#ffedc4",txt:"Le vent r\xE9duit de 1 case la port\xE9e des cerfs-volants"},{id:"port",nom:"Port de poche",chemin:[[0,3],[12,3],[12,8],[6,8],[6,10],[19,10]],basses:6,barques:[[4,0],[2,6],[8,5],[15,5],[16,1]],sable:"#E3D8C4",sentier:"#9A8468",mer:"#3E7F95",table:"#7f8f93",soleil:"#f2f0ea",txt:"20 cases occup\xE9es par des barques"},{id:"recif",nom:"R\xE9cif",chemin:[[0,6],[9,6],[9,3],[16,3],[16,8],[19,8]],basses:24,sable:"#F0D6C2",sentier:"#B9745C",mer:"#2F9CB0",table:"#a88a94",soleil:"#ffdcc0",txt:"Chemin tr\xE8s court, 24 cases basses"}];var mh=hh,Cp=fh,as=dh,Xn=ph,Mt=Object.fromEntries(hh.map(n=>[n.id,n])),tt=Object.fromEntries(fh.map(n=>[n.id,n])),ic=[1,1.5,2.2,3.5],Ni=[{id:"calme",nom:"Calme",pv:.8,prix:.9,vies:30,part:4},{id:"houle",nom:"Houle",pv:1,prix:1,vies:20,part:5},{id:"tempete",nom:"Temp\xEAte",pv:1.3,prix:1.1,vies:10,part:6}],sc=20,rc=12;for(let n of dh)for(let e in n)if(!tt[e])throw Error("Ennemi inconnu : "+e);for(let n of ph)for(let e=1;e<n.chemin.length;e++){let[t,i]=n.chemin[e-1],[s,r]=n.chemin[e];if(t!==s&&i!==r)throw Error("Chemin en diagonale : "+n.id)}var Nt=.05,B1=(n,e,t)=>t?n:Math.max(.5,n-e),O1=(n,e,t)=>n*(1+.03*(e-1))*t,z1=n=>180+25*n,kt=(n,e)=>n+","+e,gh=class{data;pts;seg=[0];L=0;route=new Set;basses=new Set;pontons=new Set;barques=new Set;a;b;LV;constructor(e){this.data=Xn[e],this.pts=this.data.chemin;let t=this.pts;for(let i=1;i<t.length;i++){let s=t[i][0]-t[i-1][0],r=t[i][1]-t[i-1][1],a=Math.abs(s)+Math.abs(r);this.L+=a,this.seg.push(this.L);for(let o=0;o<=a;o++)this.route.add(kt(t[i-1][0]+Math.sign(s)*o,t[i-1][1]+Math.sign(r)*o))}for(let[i,s]of this.data.pontons||[])this.pontons.add(kt(i,s));for(let[i,s]of this.data.barques||[])for(let[r,a]of[[0,0],[1,0],[0,1],[1,1]])this.barques.add(kt(i+r,s+a));for(let i=rc-2;i>5&&this.basses.size<this.data.basses;i--)for(let s=0;s<sc&&this.basses.size<this.data.basses;s++){let r=kt(s,i);!this.route.has(r)&&!this.barques.has(r)&&!this.pontons.has(r)&&!(Math.abs(s-t[t.length-1][0])<2&&Math.abs(i-t[t.length-1][1])<2)&&this.basses.add(r)}this.a=t[0],this.b=t[t.length-1],this.LV=Math.hypot(this.b[0]-this.a[0],this.b[1]-this.a[1])}pos(e,t=!1){if(t){let a=e/this.LV;return[this.a[0]+(this.b[0]-this.a[0])*a,this.a[1]+(this.b[1]-this.a[1])*a]}e=Math.max(0,Math.min(this.L,e));let i=1;for(;i<this.seg.length-1&&this.seg[i]<e;)i++;let s=(e-this.seg[i-1])/(this.seg[i]-this.seg[i-1]),r=this.pts;return[r[i-1][0]+(r[i][0]-r[i-1][0])*s,r[i-1][1]+(r[i][1]-r[i-1][1])*s]}},xi=class n{ci;di;carte;diff;tick=0;or=500;vies;vague=1;phase="prep";defs=[];ens=[];file=[];impacts=[];actives=[];coups=1;douves=new Set;buttes=new Set;secs=new Set;maree=!1;mareeFin=0;encre=0;nid=1;ev=[];fuites={};perdues=0;gagne=500;constructor(e,t){this.ci=e,this.di=t,this.carte=new gh(e),this.diff=Ni[t],this.vies=this.diff.vies}prix(e){return Math.round(Mt[e].prix*this.diff.prix)}voisin(e,t,i){return Math.hypot(e.c-t.c,e.r-t.r)<=i+1e-6}prixNiveau(e){return e.niv>=3?this.prixSpec(e):Math.round(Mt[e.id].prixNiveaux[e.niv]*this.diff.prix*this.rabais(e))}prixSpec(e){return Math.round(Mt[e.id].prix*4*this.diff.prix*this.rabais(e))}rabais(e){return this.defs.some(t=>t!==e&&t.id==="seau"&&t.spec===2&&this.voisin(t,e,1.5))?.9:1}portee(e){let t=Mt[e.id].portee;return t?(e.id==="parasol"&&e.spec===1&&(t=3),e.id==="fanion"&&e.spec===1&&(t=2.5),e.id==="cerf"&&this.carte.data.vent&&(t-=1),this.buttes.has(kt(e.c,e.r))&&(t+=.5),this.encre>this.tick&&(t*=.7),t):0}effet(e){return Mt[e.id].effet?.[e.niv]||0}inondee(e){let t=kt(e.c,e.r);return this.maree&&this.carte.basses.has(t)&&!this.secs.has(t)}bonus(e){let t=0,i=0;for(let s of this.defs)s.id==="fanion"&&s!==e&&s.bloc<=this.tick&&this.voisin(s,e,this.portee(s))&&(t=Math.max(t,this.effet(s)),s.spec===2&&(i=.15));return{cad:1+t/100,deg:1+i}}degats(e){return Mt[e.id].degats*ic[e.niv]}revente(e){return Math.round(.7*(e.total-e.frais)+e.frais)}libre(e,t){let i=kt(e,t),s=this.carte;return e>=0&&t>=0&&e<sc&&t<rc-1&&!s.route.has(i)&&!s.barques.has(i)&&!this.defs.some(r=>r.c===e&&r.r===t)&&!(this.maree&&s.basses.has(i)&&!this.secs.has(i))}poser(e,t,i){let s=this.prix(e);if(this.fini()||this.or<s||!this.libre(t,i))return null;this.or-=s;let r={n:this.nid++,id:e,c:t,r:i,niv:0,spec:0,cible:"premier",charge:1,total:s,frais:s,bloc:0,degats:0,cd:0,foc:null,focT:0,ray:[],ang:-Math.PI/2};return this.defs.push(r),this.ev.push({t:"pose",d:r}),r}ameliorer(e,t=0){if(this.fini()||e.niv>=3&&(e.spec||!t))return!1;let i=this.prixNiveau(e);return this.or<i?!1:(this.or-=i,e.total+=i,e.frais+=i,e.niv<3?e.niv++:e.spec=t,this.ev.push({t:"mieux",d:e}),!0)}vendre(e){this.fini()||(this.or+=this.revente(e),this.defs.splice(this.defs.indexOf(e),1),this.ev.push({t:"vente",d:e}))}deplacer(e,t,i){let s=Math.round(this.prix(e.id)*.2);return!this.inondee(e)||this.or<s||!this.libre(t,i)?!1:(this.or-=s,e.c=t,e.r=i,this.ev.push({t:"pose",d:e}),!0)}peutCreuser(e,t,i){let s=kt(t,i),r=this.carte;return this.coups<1?!1:e==="douve"?r.route.has(s)&&!this.douves.has(s)&&s!==kt(r.b[0],r.b[1]):e==="butte"?t>=0&&i>=0&&t<sc&&i<rc-1&&!r.route.has(s)&&!r.barques.has(s)&&!this.buttes.has(s):r.basses.has(s)&&!this.secs.has(s)}creuser(e,t,i){return this.peutCreuser(e,t,i)?(this.coups--,e==="douve"?this.douves.add(kt(t,i)):e==="butte"?this.buttes.add(kt(t,i)):[...this.carte.basses].filter(s=>!this.secs.has(s)).map(s=>{let[r,a]=s.split(",").map(Number);return{k:s,q:Math.hypot(r-t,a-i)}}).sort((s,r)=>s.q-r.q).slice(0,3).forEach(s=>this.secs.add(s.k)),this.ev.push({t:"creuse",m:e,c:t,r:i}),!0):!1}fini(){return this.phase==="gagne"||this.phase==="perdu"}peutLancer(){return!this.fini()&&this.vague<=30&&!this.file.length}secondesGagnees(){let e=0;for(let t of this.ens)e=Math.max(e,(this.longueur(t)-t.d)/tt[t.id].vitesse);return e}avance(){return this.actives.length?Math.min(40,Math.round(2*this.secondesGagnees())):0}lancer(){if(!this.peutLancer())return!1;let e=this.avance();e&&(this.or+=e,this.gagne+=e,this.ev.push({t:"avance",b:e}));let t=this.vague++,i=as[t-1],s=0,r=0;for(let a in i){let o=i[a],c=Math.min(1.2,22/o);for(let l=0;l<o;l++)this.file.push({id:a,v:t,tick:this.tick+Math.round((l*c+s*.35)/Nt)});s++,r+=o,tt[a].boss&&this.ev.push({t:"boss",id:a})}this.file.sort((a,o)=>a.tick-o.tick),this.actives.push({v:t,reste:r}),this.phase="vague";for(let a of this.defs)a.frais=0;return this.ev.push({t:"vague",v:t}),!0}longueur(e){return tt[e.id].air?this.carte.LV:this.carte.L}enfoui(e){return e.id==="couteau"&&(this.tick-e.ne)*Nt%6>=3}armure(e){return e.nu?0:tt[e.id].armure}retirer(e){e.mort=!0;let t=this.actives.find(i=>i.v===e.v);t.reste--}toucher(e,t,i,s=!1){if(e.mort||t<=0)return;let r=Math.min(e.pv,B1(t,this.armure(e),s));e.pv-=r,s||(e.touche=this.tick),i&&(i.degats+=r),e.id==="bernard"&&!e.nu&&e.pv<=10*this.diff.pv&&e.pv>0&&(e.nu=!0,this.ev.push({t:"coquille",e})),e.id==="ressac"&&!e.colere&&e.pv<=e.max/2&&(e.colere=!0,this.maree||this.monter(!0)),e.pv<=1e-6&&(this.or+=tt[e.id].gain,this.gagne+=tt[e.id].gain,this.retirer(e),this.ev.push({t:"mort",e}))}monter(e){this.maree=e,this.ev.push({t:"maree",h:e})}cibles(e,t,i,s=1){let r=this.ens.filter(c=>!c.mort&&i(c)&&(c.x-e.c)**2+(c.y-e.r)**2<=t*t),a=c=>this.longueur(c)-c.d,o={premier:(c,l)=>a(c)-a(l),dernier:(c,l)=>a(l)-a(c),solide:(c,l)=>l.pv-c.pv,proche:(c,l)=>(c.x-e.c)**2+(c.y-e.r)**2-(l.x-e.c)**2-(l.y-e.r)**2};return r.length?r.sort((c,l)=>o[e.cible](c,l)||c.n-l.n).slice(0,s):r}pas(){if(this.phase!=="vague")return;let e=++this.tick;for(;this.file.length&&this.file[0].tick<=e;){let r=this.file.shift(),a=O1(tt[r.id].pv,r.v,this.diff.pv),[o,c]=this.carte.pos(0,tt[r.id].air);this.ens.push({n:this.nid++,id:r.id,v:r.v,pv:a,max:a,d:0,x:o,y:c,ne:e,gel:0,touche:-99,pouvoir:e}),this.ev.push({t:"nait",id:r.id})}let t=this.defs.filter(r=>r.id==="parasol"&&r.bloc<=e);for(let r of t)if(r.p=this.portee(r),r.spec===2&&(r.cd++,r.cd>=6/Nt)){let a=!1;for(let o of this.ens)!tt[o.id].air&&!tt[o.id].boss&&this.voisin({c:o.x,r:o.y},r,r.p)&&(o.gel=e+.8/Nt,a=!0);a&&(r.cd=0,this.ev.push({t:"gel",d:r}))}for(let r of this.ens){let a=tt[r.id],o=0;if(!a.air){for(let l of t)(r.x-l.c)**2+(r.y-l.r)**2<=l.p*l.p&&(o=Math.max(o,this.effet(l)));this.douves.has(kt(Math.round(r.x),Math.round(r.y)))&&(o=Math.max(o,40)),a.boss&&(o/=2)}let c=r.nu?1.8:a.vitesse;if(this.maree&&(r.id==="goeland"||r.id==="meduse")&&(c*=1.15),r.gel>e&&(c=0),r.lent=o,r.d+=c*(1-o/100)*Nt,[r.x,r.y]=this.carte.pos(r.d,a.air),r.cache=this.enfoui(r),r.id==="homard"&&e-r.pouvoir>=10/Nt){r.pouvoir=e;let l=this.defs.filter(u=>u.bloc<=e).sort((u,h)=>Math.hypot(u.c-r.x,u.r-r.y)-Math.hypot(h.c-r.x,h.r-r.y))[0];l&&(l.bloc=e+3/Nt,this.ev.push({t:"bloc",d:l,e:r}))}r.id==="pieuvre"&&e-r.pouvoir>=12/Nt&&(r.pouvoir=e,this.encre=e+4/Nt,this.ev.push({t:"encre",e:r}))}for(let r of this.ens)if(r.d>=this.longueur(r)){let a=tt[r.id].vies;this.vies-=a,this.perdues+=a,this.fuites[r.id]=(this.fuites[r.id]||0)+1,this.retirer(r),this.ev.push({t:"fuite",e:r,n:a})}if(this.vies<=0){this.vies=0,this.phase="perdu",this.ev.push({t:"perdu"});return}let i=this.defs.filter(r=>r.id==="cerf"&&r.spec===2&&r.bloc<=e).map(r=>({d:r,p:this.portee(r)}));for(let r of this.ens)r.revele=r.cache&&i.some(a=>this.voisin({c:r.x,r:r.y},a.d,a.p));let s=this.ens.filter(r=>r.id==="meduse"&&!r.mort);for(let r of this.defs){let a=Mt[r.id];if(r.ray=[],!a.degats||r.bloc>e)continue;let o=this.bonus(r),c=o.cad;this.inondee(r)&&(c*=.5),s.some(m=>Math.hypot(m.x-r.c,m.y-r.r)<=1.2)&&(c*=.75);let l=this.portee(r),u=this.degats(r)*o.deg,h=r.id==="moulinet"&&r.spec===2,f=m=>(!m.cache||a.enfouis||m.revele)&&(a.cible==="tout"||(a.cible==="air"?tt[m.id].air||h:!tt[m.id].air));if(r.id==="loupe"){let m=this.cibles(r,l,f,r.spec===1?3:1);r.spec===2&&(m[0]&&m[0].n===r.foc?r.focT+=Nt:(r.foc=m[0]?.n??null,r.focT=0));let p=r.spec===1?.45:r.spec===2?1+Math.min(1,.2*r.focT):1;for(let w of m)this.toucher(w,u*p*c*Nt,r,!0),r.ray.push(w);continue}let d=a.cadence*c;if(r.id==="galets"&&r.spec===2&&(d*=.7),r.charge=Math.min(1,r.charge+d*Nt),r.id==="pelle"&&r.spec===2&&r.cd++,r.charge<1-1e-9)continue;let g=r.id==="pelle"&&r.spec===1||r.id==="cerf"&&r.spec===1?2:r.id==="moulinet"&&r.spec===1?99:1,x=this.cibles(r,l,f,g);if(x.length)if(r.charge=0,this.ev.push({t:"tir",d:r,c:x.slice(),x:x[0].x,y:x[0].y}),r.id==="galets")this.impacts.push({tick:e+7,d:r,e:x[0],x:x[0].x,y:x[0].y,deg:u,r:r.spec===2?1.8:1,bond:r.spec===1?2:0,vus:[x[0].n]});else if(r.id==="pelle"){for(let m of x)this.impacts.push({tick:e+2,d:r,e:m,deg:u,r:0,pousse:r.spec===2&&r.cd>=80});r.spec===2&&r.cd>=80&&(r.cd=0)}else if(r.id==="cerf")for(let m=0;m<g;m++)this.impacts.push({tick:e+5,d:r,e:x[m]||x[0],deg:u*(g>1?.6:1),r:0});else for(let m of x)this.impacts.push({tick:e+2,d:r,e:m,deg:u*(tt[m.id].air?1:.5),r:0})}for(let r of this.impacts)if(r.tick<=e)if(r.ok=!0,r.r){r.e.mort||(r.x=r.e.x,r.y=r.e.y),this.ev.push({t:"zone",x:r.x,y:r.y,r:r.r});for(let a of this.ens)!a.mort&&!tt[a.id].air&&(!a.cache||a.revele)&&Math.hypot(a.x-r.x,a.y-r.y)<=r.r&&this.toucher(a,r.deg,r.d);if(r.bond){let a=this.ens.filter(o=>!o.mort&&!tt[o.id].air&&!o.cache&&!r.vus.includes(o.n)).sort((o,c)=>Math.hypot(o.x-r.x,o.y-r.y)-Math.hypot(c.x-r.x,c.y-r.y))[0];a&&Math.hypot(a.x-r.x,a.y-r.y)<=2.5&&(this.ev.push({t:"rebond",x:r.x,y:r.y,e:a}),this.impacts.push({...r,ok:!1,tick:e+5,e:a,bond:r.bond-1,vus:[...r.vus,a.n]}))}}else this.toucher(r.e,r.deg,r.d),this.ev.push({t:"coup",e:r.e,d:r.d}),r.pousse&&!r.e.mort&&!tt[r.e.id].boss&&(r.e.d=Math.max(0,r.e.d-.5));this.impacts=this.impacts.filter(r=>!r.ok),this.ens=this.ens.filter(r=>!r.mort);for(let r of this.actives.filter(a=>a.reste<=0))this.finVague(r);if(this.actives=this.actives.filter(r=>r.reste>0),!this.actives.length&&!this.fini()){this.phase="prep",this.encre=0;for(let r of this.defs)r.bloc=0,r.ray=[];this.vague>30&&(this.phase="gagne",this.ev.push({t:"gagne"}))}}finVague(e){let t=z1(e.v),i=0;for(let s of this.defs)s.id==="seau"&&(i+=this.effet(s),s.spec===1&&(i+=Math.min(60,Math.floor(this.or*.03))),this.ev.push({t:"seau",d:s}));this.or+=t+i,this.gagne+=t+i,this.ev.push({t:"finVague",v:e.v,g:t,s:i}),e.v%5===0&&e.v<30?(this.coups++,this.maree||this.monter(!0),this.mareeFin=e.v+2):this.maree&&e.v>=this.mareeFin&&this.mareeFin&&(this.monter(!1),this.mareeFin=0)}jauge(){return this.maree?1:(this.vague-1)%5/5}etat(){return{ci:this.ci,di:this.di,tick:this.tick,or:this.or,vies:this.vies,vague:this.vague,defs:this.defs.map(e=>({...e,ray:[],foc:null})),coups:this.coups,douves:[...this.douves],buttes:[...this.buttes],secs:[...this.secs],maree:this.maree,mareeFin:this.mareeFin,nid:this.nid,fuites:this.fuites,perdues:this.perdues,gagne:this.gagne}}static depuis(e){let t=new n(e.ci,e.di);for(let i of["tick","or","vies","vague","defs","coups","maree","mareeFin","nid","fuites","perdues","gagne"])t[i]=e[i];for(let i of["douves","buttes","secs"])t[i]=new Set(e[i]);return t}};var Et=Math.PI,Yt=Math.sin,os=Math.cos,Bi=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Vt=(n,e,t)=>(t=Bi((t-n)/(e-n)),t*t*(3-2*t)),_t=n=>n-9.5,xt=n=>n-5.5,In={flou:!0,reduits:!1,contraste:!1,symboles:!1},Gt,Bs=new br,It=new cn(20,2,1,200),ci=new Sr("#fff",3.3),Mh=new ga("#cfe4ff","#e0b98a",1.2),Rp=new Sr("#bfe0ff",.5),qn,hc,Ur,k1=new yr(-1,1,1,-1,0,1),kp=new br,ue=new Qt,Ip=new je,Ta=new Qt,Bh=new Te,Ut=new I,Fi=new I,Rn=class{constructor(e,t,i,s=!0,r=Bs){this.max=i;this.mesh=new Uo(e,t,i),this.mesh.instanceMatrix.setUsage($d),this.mesh.setColorAt(0,Bh.set("#fff")),this.mesh.castShadow=s,this.mesh.receiveShadow=s,this.mesh.frustumCulled=!1,r.add(this.mesh)}max;mesh;n=0;add(e,t){this.n>=this.max||(this.mesh.setMatrixAt(this.n,e),this.mesh.setColorAt(this.n,t||V1),this.n++)}fin(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.n=0}},V1=new Te(1,1,1),Ca=class{constructor(e,t){this.p=e;this.lots=e.map(i=>new Rn(i.g,qn[i.m||"o"],t,i.m!=="v"))}p;lots;add(e,t,i){this.p.forEach((s,r)=>{ue.position.set(0,0,0),ue.rotation.set(0,0,0,"XYZ"),ue.scale.set(1,1,1),!(s.a&&s.a(ue,t)===!1)&&(ue.updateMatrix(),Ip.multiplyMatrices(e,ue.matrix),this.lots[r].add(Ip,i))})}fin(){this.lots.forEach(e=>e.fin())}},Sh={},wh={},Th,Eh,fc,dc,Ah,Ch,Rh,Ih,pc,mc,gc,Ph,li,vi,Ra=null;function Oh(n){Gt=new Do({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Gt.shadowMap.enabled=!0,Gt.shadowMap.type=Gu,Gt.outputColorSpace=ss,Gt.setPixelRatio(1);let e=s=>new ma({vertexColors:!0,...s});qn={o:e({roughness:.92}),p:e({roughness:.36}),d:e({roughness:.6,side:zn}),v:e({roughness:.05,transparent:!0,opacity:.45,depthWrite:!1})},ci.position.set(-9,17,7),ci.castShadow=!0,ci.shadow.mapSize.set(2048,2048),Object.assign(ci.shadow.camera,{left:-15,right:15,top:11,bottom:-11,near:1,far:45}),ci.shadow.bias=-6e-4,ci.shadow.normalBias=.025,ci.shadow.radius=3,Rp.position.set(8,6,-10),Bs.add(ci,ci.target,Mh,Rp);for(let s in ba)Sh[s]=new Ca(ba[s],tt[s]?.boss?6:170);for(let s in Pr)wh[s]=new Ca(Pr[s],64);Th=new Ca(rh,1);let t=s=>new vr(s);Eh=new Rn(C(Rr(1),"#fff"),qn.o,700),fc=new Rn(new hn(1,1),t({color:"#24424F",depthTest:!1,transparent:!0}),200,!1),dc=new Rn(new hn(1,1),t({depthTest:!1,transparent:!0}),200,!1),fc.mesh.renderOrder=8,dc.mesh.renderOrder=9,Ah=new Rn(new es(.045,.02,1,8,1,!0),t({color:"#FFE07A",transparent:!0,opacity:.75,blending:yo,depthWrite:!1}),150,!1),Ch=new Rn(new pa(.86,1,40).rotateX(-Et/2),t({transparent:!0,opacity:.7,depthWrite:!1}),60,!1),Rh=new Rn(new hn(.86,.86).rotateX(-Et/2),t({color:"#fff",transparent:!0,opacity:.17,depthWrite:!1}),240,!1),Ih=new Rn(new ri(.4,20).rotateX(-Et/2),t({color:"#241038",transparent:!0,opacity:.55,depthWrite:!1}),64,!1);let i=s=>new Rn(s,t({vertexColors:!0,depthTest:!1,transparent:!0}),170,!1);pc=i(te(C(new ri(.13,16),"#fff"),C(new ri(.09,3),"#2d6fb0",0,-.01,.01,[0,0,Et/2]))),mc=i(te(C(new ri(.13,16),"#fff"),C(new ri(.09,3),"#8a5a2a",0,.01,.01,[0,0,-Et/2]))),gc=i(te(C(new ri(.13,16),"#fff"),C(new ri(.09,6),"#54626b",0,0,.01)));for(let s of[pc,mc,gc])s.mesh.renderOrder=10;Ph=new Rn(new pa(.3,.38,24).rotateX(-Et/2),t({color:"#000",transparent:!0,depthWrite:!1}),170,!1),vi=new mt(new ri(1,72).rotateX(-Et/2),t({color:"#fff",transparent:!0,opacity:.28,depthWrite:!1})),vi.visible=!1,vi.renderOrder=3,Bs.add(vi),li=new mt(new hn(.96,.96).rotateX(-Et/2),t({color:"#2E9C93",transparent:!0,opacity:.6,depthWrite:!1})),li.visible=!1,Bs.add(li),hc=new kn(4,4,{type:Ls,samples:4}),Ur=new mt(new hn(2,2),new An({depthTest:!1,depthWrite:!1,uniforms:{t:{value:hc.texture},px:{value:new ce},foyer:{value:.52},net:{value:.2},force:{value:1},encre:{value:0},gris:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float foyer,net,force,encre,gris;
   vec3 s(vec2 p){return min(texture2D(t,p).rgb,vec3(3.));}
   vec3 neutre(vec3 c){float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24;float n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}
   void main(){float f=smoothstep(net,.62,abs(u.y-foyer))*force;vec3 c=s(u);if(f>.02){float r=f*px.y*.016,a=0.;vec3 q=c;float w=1.;for(int i=1;i<15;i++){a+=2.399963;float k=sqrt(float(i)/14.)*r;q+=s(u+vec2(cos(a),sin(a))*k/px);w+=1.;}c=q/w;}
   c=neutre(c*1.0);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,mix(1.12,.25,gris));vec2 v=u-.5;c*=1.-dot(v,v)*.42;c=mix(c,c*vec3(.55,.4,.75),encre*smoothstep(.1,.7,length(v)));
   gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)),1.);}`})),kp.add(Ur)}var Aa=new Ii;Bs.add(Aa);var lt,ln=null,cs,Lr,xc,Vp=[],cc=-.25,G1=-.25,Lh=[],yc={nx:176,nz:112,x0:-10.7,x1:10.7,z0:-6.95,z1:6.55},Os=(n,e)=>{let t=(o,c)=>{let l=Yt(o*127.1+c*311.7)*43758.5453;return l-Math.floor(l)},i=Math.floor(n),s=Math.floor(e),r=Vt(0,1,n-i),a=Vt(0,1,e-s);return t(i,s)*(1-r)*(1-a)+t(i+1,s)*r*(1-a)+t(i,s+1)*(1-r)*a+t(i+1,s+1)*r*a},lc=[];function Gp(n,e){let t=9;for(let i=1;i<lc.length;i++){let[s,r]=lc[i-1],[a,o]=lc[i],c=a-s,l=o-r,u=Bi(((n-s)*c+(e-r)*l)/(c*c+l*l));t=Math.min(t,Math.hypot(n-s-c*u,e-r-l*u))}return t}var Dh=(n,e,t,i,s=.16)=>(1-Vt(.5-s,.5+s*.6,Math.abs(n-t)))*(1-Vt(.5-s,.5+s*.6,Math.abs(e-i))),Hp=(n,e)=>{let t=Math.round(n),i=Math.round(e),s=0;for(let r=-1;r<2;r++)for(let a=-1;a<2;a++){let o=kt(t+r,i+a);lt.basses.has(o)&&!(ln&&ln.secs.has(o))&&(s=Math.max(s,(1-Vt(.46,.62,Math.abs(n-t-r)))*(1-Vt(.46,.62,Math.abs(e-i-a)))))}return s};function zs(n,e){let t=Gp(n,e),i=(Os(n*1.3,e*1.3)-.5)*.05*Vt(.45,.8,t)+(Os(n*4,e*4)-.5)*.018;i-=.07*(1-Vt(.4,.5,t)),i+=.075*Math.exp(-(((t-.57)/.07)**2));let s=Math.round(n),r=Math.round(e);if(i-=Hp(n,e)*.19*Vt(.5,.7,t),ln){if(ln.douves.size)for(let o=-1;o<2;o++)for(let c=-1;c<2;c++)ln.douves.has(kt(s+o,r+c))&&(i-=.13*Dh(n,e,s+o,r+c));if(ln.buttes.size)for(let o=-1;o<2;o++)for(let c=-1;c<2;c++)ln.buttes.has(kt(s+o,r+c))&&(i+=.3*(1-Vt(.32,.66,Math.hypot(n-s-o,e-r-c))))}let a=10.45+.14*Yt(n*1.15)+.07*Yt(n*2.7+1);return i-=Vt(a,12.1,e)*.8,i+=Vt(-.6,-1.4,e)*.14+Vt(19.2,20.1,n)*.06*Vt(9,7,e)+Vt(-.4,-1.1,n)*.06*Vt(9,7,e),i}function zh(){let{nx:n,nz:e,x0:t,x1:i,z0:s,z1:r}=yc,a=cs.geometry.attributes.position,o=cs.geometry.attributes.color,c=Lr.geometry.attributes.h,l=new Te(lt.data.sable),u=new Te(lt.data.sentier),h=l.clone().lerp(new Te("#fff"),.25),f=l.clone().multiplyScalar(.62).lerp(u,.25),d=new Te,g=u.clone().multiplyScalar(.6),x=u.clone().multiplyScalar(.5),m=new Te("#1d1a18"),p=new Te(lt.data.sentier).lerp(l,.22);for(let w=0;w<=e;w++)for(let y=0;y<=n;y++){let v=w*(n+1)+y,D=t+(i-t)*y/n,E=s+(r-s)*w/e,A=D+9.5,L=E+5.5,S=zs(A,L),_=Gp(A,L),P=kt(Math.round(A),Math.round(L)),k=Os(A*14,L*14);a.setY(v,S),c.setX(v,S),d.copy(l).lerp(h,Os(A*.8+9,L*.8)*.6),d.lerp(f,.8*Hp(A,L)*Vt(.5,.62,_)),d.lerp(f,Vt(10.1,10.8,L)*.85),d.lerp(p,1-Vt(.4,.47,_)),d.lerp(In.contraste?m:g,(In.contraste?1:.85)*Math.exp(-(((_-.475)/.05)**2))),ln&&ln.douves.has(P)&&d.lerp(x,.8*Dh(A,L,Math.round(A),Math.round(L))),ln&&ln.buttes.has(P)&&d.lerp(h,.5*Dh(A,L,Math.round(A),Math.round(L))),d.multiplyScalar(.93+k*.12+(Os(A*31,L*31)>.84?-.17:0)),o.setXYZ(v,d.r,d.g,d.b)}a.needsUpdate=o.needsUpdate=c.needsUpdate=!0,cs.geometry.computeVertexNormals(),H1()}function H1(){let{nx:n,nz:e,x0:t,x1:i,z0:s,z1:r}=yc,a=cs.geometry.attributes.position,o=[],c=[],l=[],u=new Te(lt.data.sable),h=new Te(lt.data.sentier),f=[u.clone().multiplyScalar(.92),h.clone().lerp(u,.3),u.clone().multiplyScalar(.8),h.clone().multiplyScalar(.75)],d=m=>{for(let p=0;p<m.length;p++){let w=a.getX(m[p]),y=a.getY(m[p]),v=a.getZ(m[p]);if([0,.22,.24,.5,.52,.8,.82,1].forEach((D,E)=>{let A=Yt(w*1.4+v*1.7+E)*.03;o.push(w,y+(-1.15-y)*Bi(D+(E>0&&E<7?A:0)),v);let L=f[E>>1];c.push(L.r,L.g,L.b)}),p){let D=o.length/3-16;for(let E=0;E<7;E++)l.push(D+E,D+E+1,D+E+8,D+E+8,D+E+1,D+E+9)}}},g=n+1;d(Array.from({length:n+1},(m,p)=>e*g+p)),d(Array.from({length:e+1},(m,p)=>(e-p)*g+n)),d(Array.from({length:e+1},(m,p)=>p*g));let x=new Ot;x.setAttribute("position",new st(o,3)),x.setAttribute("color",new st(c,3)),x.setIndex(l),x.computeVertexNormals(),xc.geometry.dispose(),xc.geometry=x}var xh=n=>new An({transparent:!0,depthWrite:!1,side:zn,uniforms:{temps:{value:0},niv:{value:-.15},mer:{value:new Te},sol:{value:new I(-.45,.8,.35).normalize()},lum:{value:new Te}},vertexShader:`attribute float h;varying float vh;varying vec3 w;uniform float temps,niv;void main(){vh=h;vec3 p=position;${n?"p.y=mix(h,niv+sin(p.x*1.7+temps*1.3)*.012+sin(p.x*3.1-temps)*.008,p.y);if(p.y<h)p.y=h;":"p.y=niv+sin(p.x*1.7+temps*1.3+p.z)*.012+sin(p.x*3.1-temps+p.z*2.)*.008;"}w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:n?"varying vec3 w;varying float vh;uniform vec3 mer,lum;uniform float niv;void main(){if(niv<vh+.004)discard;float k=clamp((niv-w.y)/.75,0.,1.);gl_FragColor=vec4(mix(mix(mer,vec3(1.),.35),mer*.55,k)*lum*1.05,.86);}":`varying float vh;varying vec3 w;uniform float temps,niv;uniform vec3 mer,sol,lum;
  void main(){float d=w.y-vh;if(d<.0)discard;vec2 p=w.xz;float a=sin(p.x*2.6+temps*1.1+sin(p.y*3.+temps)),b=sin(p.y*4.3-temps*1.4+sin(p.x*2.2-temps*.7)),e=sin((p.x+p.y)*6.+temps*2.);
  vec3 n=normalize(vec3(a*.07+e*.04,1.,b*.08+e*.03));float dif=.75+.35*max(dot(n,sol),0.);vec3 v=normalize(cameraPosition-w);float sp=pow(max(dot(reflect(-sol,n),v),0.),70.);float fr=pow(1.-max(dot(n,v),0.),3.);
  float pr=smoothstep(0.,.5,d);vec3 c=mix(mix(mer,vec3(.85,1.,.95),.38),mer*.72,pr)*dif;c+=vec3(1.)*(sp*.9+fr*.25);
  float bord=.028+.016*sin(p.x*5.+temps*1.6)+.012*sin(p.x*13.-temps*2.2+p.y*9.);float ec=1.-smoothstep(bord*.5,bord,d);float li=smoothstep(.93,1.,sin(d*46.-temps*1.5+a*.9))*(1.-smoothstep(.05,.34,d))*.55;
  float cr=smoothstep(.72,1.,a*b)*.16*pr;c=mix(c,vec3(1.),clamp(ec+li+cr,0.,1.));gl_FragColor=vec4(c*lum,clamp(mix(.62,.93,pr)+ec*.4+li,0.,1.));}`});function bc(n,e){lt=n,ln=e,Aa.traverse(B=>{B.geometry&&B.geometry.dispose()}),Aa.clear();let{nx:t,nz:i,x0:s,x1:r,z0:a,z1:o}=yc,c=n.pts,l=c[0],u=c[1],h=Math.sign(u[0]-l[0]),f=Math.sign(u[1]-l[1]);lc=[[l[0]-h*2,l[1]-f*2],...c];let d=new hn(r-s,o-a,t,i).rotateX(-Et/2).translate((s+r)/2,0,(a+o)/2);d.setAttribute("color",new Dt(new Float32Array(d.attributes.position.count*3),3)),cs=new mt(d,qn.o),cs.receiveShadow=!0;let g=d.clone();g.setAttribute("h",new Dt(new Float32Array(d.attributes.position.count),1)),Lr=new mt(g,xh(!1)),Lr.renderOrder=2,xc=new mt(new Ot,qn.d);let x=new Te(n.data.soleil);ci.color.copy(x),Mh.color.set(n.data.id==="recif"?"#ffd3c4":"#e2f0ff"),Mh.groundColor.set(n.data.sable).multiplyScalar(.8),ci.position.set(n.data.id==="recif"?-15:-9,n.data.id==="recif"?11:17,7),zh();let m=new hn(r-s,1,160,1).translate(0,.5,o),p=new Float32Array(m.attributes.position.count);for(let B=0;B<p.length;B++)p[B]=zs(m.attributes.position.getX(B)+9.5,o+5.5);m.setAttribute("h",new Dt(p,1));let w=new mt(m,xh(!0));w.renderOrder=2;let y=[s,r].map(B=>{let X=new hn(1.7,1,24,1).rotateY(Et/2).translate(B,.5,o-.85),V=new Float32Array(X.attributes.position.count);for(let W=0;W<V.length;W++)V[W]=zs(B+9.5,X.attributes.position.getZ(W)+5.5);X.setAttribute("h",new Dt(V,1));let ee=new mt(X,xh(!0));return ee.renderOrder=2,ee});for(let B of[Lr,w,...y]){let X=B.material.uniforms;X.mer.value.set(n.data.mer),X.lum.value.copy(x).lerp(new Te("#fff"),.4)}let v=(B,X,V)=>{let ee=Os(B*2,V*14+X*9)*.5+Os(B*9,V*40)*.2;return"#"+Bh.set("#8a5a38").lerp(new Te("#b98254"),ee).getHexString()},D=new mt(te(C(new pi(22.3,.38,14.4,60,1,40),v,0,-1.33,-.2),C(new pi(22.8,.14,14.9,30,1,20),v,0,-1.56,-.2),C(He(4.6,.26,.05,.02),"#d9b45c",0,-1.33,7.03)),qn.p);D.receiveShadow=!0,D.castShadow=!0;let E=document.createElement("canvas");E.width=1024,E.height=58;let A=E.getContext("2d");A.fillStyle="#d9b45c",A.fillRect(0,0,1024,58),A.fillStyle="#4a3413",A.font="800 34px Poppins,sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText("MAR\xC9E HAUTE \u2014 "+n.data.nom.toUpperCase(),512,31);let L=new No(E);L.colorSpace=gn;let S=new mt(new hn(4.5,.24),new ma({map:L,roughness:.4}));S.position.set(0,-1.33,7.062);let _=new mt(C(new hn(120,80,1,1).rotateX(-Et/2),n.data.table,0,-1.63,0),qn.o);_.receiveShadow=!0;let P=new mt(Ap(),qn.p);P.position.y=-1.63,P.castShadow=P.receiveShadow=!0;let k=Ep(n.data.id,n,zs),O=new mt(k.fixe,qn.d);O.castShadow=O.receiveShadow=!0,Vp=k.mob.map(B=>{let X=new mt(B.g,qn.d);return X.position.set(B.x,B.y,B.z),X.castShadow=X.receiveShadow=!0,X.userData={c:B.c,r:B.r,k:1},Aa.add(X),X}),Lh=k.herbes,Lh.length&&!Ra&&(Ra=new Rn(Tp(),qn.d,140)),Aa.add(cs,Lr,xc,w,...y,D,S,_,P,O),Wp=[Lr,w,...y],cc=G1=e?.maree?-.082:-.25,Bs.background=new Te(n.data.table),Yn.length=0,Dr.clear(),Ns.length=0}var Wp=[],kh=()=>lt&&zh(),Yn=[],uc=[],Ns=[],Dr=new Map;function tn(n,e,t,i,s,r={}){In.reduits&&(i=Math.ceil(i/2));for(let a=0;a<i;a++){let o=Math.random()*Et*2,c=(r.f??1.4)*(.5+Math.random()*.7);Yn.length>650&&Yn.shift(),Yn.push({p:new I(n,e,t),v:new I(os(o)*c*.6,(r.h??2.2)*(.6+Math.random()*.6),Yt(o)*c*.6),g:r.g??8,t:0,d:(r.d??.45)*(.7+Math.random()*.6),s:(r.s??.05)*(.7+Math.random()*.6),c:new Te(s)})}}var vh=(n,e,t,i,s,r)=>Yn.push({p:n.clone(),v:Ut.clone(),g:0,t:0,d:i,s,c:new Te(r),arc:{a:n.clone(),b:e,h:t}}),_h=(n,e,t,i,s)=>uc.push({x:n,z:e,r:t,d:i,t:0,c:new Te(s)}),vc=0,ks=0,Ea=0,Fs=new Map,yh=(n,e)=>zs(n,e);function Mc(n){let e=n.d,t=e?_t(e.c):0,i=e?xt(e.r):0;if(n.t==="tir"){let s=e.id==="galets"?1.2:e.id==="cerf"?.95:e.id==="pelle"?.42:.3;if(Fs.set(e.n,{t:0,d:s,cx:_t(n.x)-t,cz:xt(n.y)-i}),e.ang=-Math.atan2(n.y-e.r,n.x-e.c),e.id==="galets"&&vh(new I(t,yh(e.c,e.r)+.95,i),n.c[0],1.1,.35,e.spec===2?.17:.11,"#8D99A3"),e.id==="moulinet")for(let r of n.c)for(let a=0;a<5;a++)vh(new I(t+(Math.random()-.5)*.3,yh(e.c,e.r)+.75+(Math.random()-.5)*.3,i+(Math.random()-.5)*.3),r,.1,.12+a*.035,.05,"#ffffff")}else if(n.t==="zone")tn(_t(n.x),.1,xt(n.y),9,lt.data.sable,{h:2.6,f:2}),_h(_t(n.x),xt(n.y),n.r,.28,"#ffffff");else if(n.t==="rebond")vh(new I(_t(n.x),.15,xt(n.y)),n.e,.7,.25,.09,"#8D99A3");else if(n.t==="coup")tn(_t(n.e.x),n.e.id==="goeland"?1.2:.3,xt(n.e.y),2,n.e.id==="goeland"?"#ffffff":lt.data.sable,{s:.035});else if(n.t==="mort"){Ns.push({e:n.e,t:0});let s=tt[n.e.id].boss;tn(_t(n.e.x),.1,xt(n.e.y),s?40:5,s&&n.e.id==="ressac"?"#dff5fa":lt.data.sentier,{h:s?4.5:2,f:s?3:1.2,s:s?.09:.055,d:s?.9:.35}),s&&(_h(_t(n.e.x),xt(n.e.y),3,.6,"#ffffff"),ks=.5),Yn.push({p:new I(_t(n.e.x),.4,xt(n.e.y)),v:new I(0,1.8,0),g:3,t:0,d:.6,s:.06,c:new Te("#F2A08E")})}else if(n.t==="fuite")tn(_t(lt.b[0]),.7,xt(lt.b[1]),14,"#E9C27C",{h:3,f:2.4,s:.08,d:.7}),ks=.35;else if(n.t==="coquille")tn(_t(n.e.x),.35,xt(n.e.y),9,"#b79bdc",{h:2.8,f:2.2,s:.07,d:.6});else if(n.t==="pose"||n.t==="mieux")Fs.set(-e.n,{t:0,d:.2}),tn(t,yh(e.c,e.r)+.05,i,n.t==="pose"?8:12,n.t==="pose"?lt.data.sable:"#FFD766",{h:n.t==="pose"?1.6:3,f:1.8});else if(n.t==="vente")tn(t,.3,i,10,"#F2A08E",{h:3});else if(n.t==="seau")Fs.set(e.n,{t:0,d:.5}),tn(t,.6,i,7,"#FFE3D2",{h:3.2,f:1,s:.06,d:.7});else if(n.t==="creuse")zh(),tn(_t(n.c),.1,xt(n.r),18,lt.data.sentier,{h:3.2,f:2.2,s:.07,d:.6});else if(n.t==="boss")vc=1.5;else if(n.t==="bloc")tn(t,.7,i,12,"#4d8bb0",{h:2.4,f:1.6});else if(n.t==="gel")_h(t,i,Mt.parasol.portee,.5,"#9fe3f5"),tn(t,.6,i,12,"#dff8ff",{f:4,h:1.5,d:.6});else if(n.t==="maree")for(let s=0;s<30;s++)tn(-10+s*.7,-.05,xt(11),1,"#ffffff",{h:2,f:1,s:.06,d:.8});else if(n.t==="gagne")for(let s=0;s<60;s++)tn(_t(lt.b[0])-Math.random()*5,1.5,xt(lt.b[1])-2+Math.random()*4,1,["#EE6650","#F2B632","#2E9C93","#4C8FCB"][s%4],{h:6,f:4,g:5,d:1.8,s:.08})}var nt={mode:"menu",zoom:1,x:0,z:0,bas:.16,haut:0,az:0},ac=new I(0,30,30),Pp=new I,Ia=[1,1],Uh=40,Lp=[[-10.9,-6.9],[10.9,-6.9],[-10.9,6.7],[10.9,6.7]];function Sc(n,e,t){Ia=[n,e],Gt.setSize(n*t,e*t,!1),hc.setSize(n*t,e*t),Ur.material.uniforms.px.value.set(n*t,e*t),It.aspect=n/e,W1()}var Nh=.93;function W1(){It.fov=20,It.clearViewOffset(),It.updateProjectionMatrix();let n=10,e=120,t=new I(0,Yt(Nh),os(Nh)),i=1-nt.bas;for(let a=0;a<24;a++){let o=(n+e)/2;It.position.copy(t).multiplyScalar(o),It.lookAt(0,0,0),It.updateMatrixWorld();let c=!0,l=9,u=-9;for(let[h,f]of Lp)Ut.set(h,f<0?.95:-.3,f).project(It),Math.abs(Ut.x)>.985&&(c=!1),l=Math.min(l,Ut.y),u=Math.max(u,Ut.y);u-l>2*i*.985&&(c=!1),c?e=o:n=o}Uh=e,_c=0,It.position.copy(t).multiplyScalar(e),It.lookAt(0,0,0),It.updateMatrixWorld();let s=9,r=-9;for(let[a,o]of Lp)Ut.set(a,o<0?.95:-.3,o).project(It),s=Math.min(s,Ut.y),r=Math.max(r,Ut.y);_c=(s+r)/2-nt.bas,Fh=!0}var _c=0,Fh=!0;function X1(n,e){let t=Uh,i=0,s=Nh,r=0,a=0,o=_c,c=.5;if(nt.mode==="menu")t=Uh*.5,i=Yt(e*.09)*.3+.1,s=.5+Yt(e*.13)*.04,r=-3.4,a=-.2,o=0,c=.5;else{let f=nt.zoom*(1+(In.reduits?0:.08*Yt(Et*Bi(vc/1.5))));t/=f;let d=10*(1-1/nt.zoom),g=6*(1-1/nt.zoom);nt.x=Bi(nt.x,-d,d),nt.z=Bi(nt.z,-g,g),r=nt.x,a=nt.z,o=_c/Math.max(1,nt.zoom*.9)}Fi.set(r,0,a),Ut.set(r+Yt(i)*os(s)*t,Yt(s)*t,a+os(i)*os(s)*t);let l=Fh?1:1-Math.exp(-n*(nt.mode==="menu"?2.2:9));ac.lerp(Ut,l),Pp.lerp(Fi,l),Fh=!1,ks>0&&!In.reduits&&(ac.x+=(Math.random()-.5)*ks*.25,ac.y+=(Math.random()-.5)*ks*.25),It.position.copy(ac),It.lookAt(Pp);let u=1e3,h=u*It.aspect;bh+=(o-bh)*l,It.setViewOffset(h,u,nt.mode==="menu"?-h*0:0,-bh*u/2,h,u),It.updateMatrixWorld(),It.updateProjectionMatrix(),Ur.material.uniforms.foyer.value=nt.mode==="menu"?c:.5+nt.bas/2}var bh=0,Dp=new qo,q1=new ni(new I(0,1,0),0),Up=new ce;function Pa(n,e){return Up.set(n/Ia[0]*2-1,1-e/Ia[1]*2),Dp.setFromCamera(Up,It),Dp.ray.intersectPlane(q1,Ut)?[Ut.x+9.5,Ut.z+5.5]:null}function wc(n,e,t=.5){return Ut.set(_t(n),t,xt(e)).project(It),[(Ut.x+1)/2*Ia[0],(1-Ut.y)/2*Ia[1]]}var At={fantome:null,sel:null,grille:null,cible:null},Y1=(n,e)=>e.portee(n),$1=new Te(5,5,5),Z1=new Te(1.15,1.25,1.15),Np=new Te(1.6,.45,.4),Fp=new Te(.55,.75,1.35),J1=new Te(.55,.55,.6),Bp=new Map;function Vh(n,e,t,i){vc=Math.max(0,vc-n),ks=Math.max(0,ks-n);let s=ln;X1(n,e);let r=s?.maree?-.082:-.25;cc+=Bi(r-cc,-n*.07,n*.07);for(let o of Wp){let c=o.material.uniforms;c.temps.value=e,c.niv.value=cc}It.getWorldQuaternion(Ta.quaternion);for(let o of Vp){let c=s&&s.defs.some(l=>l.c===o.userData.c&&l.r===o.userData.r)||At.cible&&At.cible[0]===o.userData.c&&At.cible[1]===o.userData.r;o.userData.k+=((c?0:1)-o.userData.k)*Math.min(1,n*12),o.scale.setScalar(Math.max(.001,o.userData.k)),o.visible=o.userData.k>.02}if(Ra){for(let[o,c,l,u]of Lh)l!==void 0&&s&&s.defs.some(h=>h.c===l&&h.r===u)||(ue.position.set(_t(o),Us(o,c),xt(c)),ue.rotation.set(0,o*9,Yt(e*2.2+o*.8+c)*.16-.12,"ZYX"),ue.scale.setScalar(1),ue.updateMatrix(),Ra.add(ue.matrix));Ra.fin()}if(Ta.position.set(0,0,0),lt&&(ue.position.set(_t(lt.b[0]),Us(lt.b[0],lt.b[1])+.02,xt(lt.b[1])),ue.rotation.set(0,0,0,"XYZ"),ue.scale.setScalar(1.05),ue.updateMatrix(),Th.add(ue.matrix.clone(),{t:e,vie:s?s.vies/s.diff.vies:1})),Th.fin(),s){for(let[h,f]of Fs)f.t+=n,f.t>f.d&&Fs.delete(h);let o=(h,f,d=0)=>{let g=Fs.get(h.n),x=Fs.get(-h.n),m=Bp.get(h.n)??h.ang,p=((h.ang-m+Et)%(Et*2)+Et*2)%(Et*2)-Et,w=m+p*Math.min(1,n*(h.id==="loupe"?9:18));Bp.set(h.n,w),h.tv=(h.tv||0)+(g&&h.id==="moulinet"?n*22:0);let y=(x?1.1-.1*(x.t/x.d):1)*(1.13+h.niv*.035),v=Us(h.c,h.r);lt.pontons.has(kt(h.c,h.r))&&(v=.055);let D=0,E=0;return g&&h.id==="galets"&&g.t<.1&&(D=-os(w)*.08,E=Yt(w)*.08),ue.position.set(_t(h.c)+D,v+d,xt(h.r)+E),ue.rotation.set(0,0,0,"XYZ"),ue.scale.setScalar(y),ue.updateMatrix(),wh[h.id].add(ue.matrix.clone(),{t:h.bloc>s.tick?0:e,n:h.n,ang:w,act:g?Math.max(.001,g.t/g.d):0,cx:g?.cx,cz:g?.cz,niv:h.niv,spec:h.spec,tours:h.tv},f),[v,w]};for(let h of s.defs){let f=h.bloc>s.tick;h.ray[0]&&(h.ang=-Math.atan2(h.ray[0].y-h.r,h.ray[0].x-h.c));let[d,g]=o(h,f?Fp:s.inondee(h)?J1.setRGB(.72,.85,1):void 0);h.id==="parasol"&&(ue.position.set(_t(h.c),d+.02,xt(h.r)),ue.rotation.set(0,0,0,"XYZ"),ue.scale.setScalar(1));for(let x of h.ray){let m=Op(x,t);Ut.set(_t(h.c)+os(g)*.05,d+.76,xt(h.r)-Yt(g)*.05),Fi.set(m[0],x.id==="goeland"?1.15:.2,m[1]);let p=Ut.distanceTo(Fi);ue.position.copy(Ut).add(Fi).multiplyScalar(.5),ue.quaternion.setFromUnitVectors(K1,Ut.clone().sub(Fi).normalize());let w=(1+h.niv*.45+(h.spec===2?Bi(h.focT/5)*1.5:0))*(.85+.15*Yt(e*30));ue.scale.set(w,p,w),ue.updateMatrix(),Ah.add(ue.matrix),Math.random()<n*14&&tn(Fi.x,Fi.y,Fi.z,1,"#FFD766",{s:.04,h:1.2,d:.3})}f&&Math.random()<n*8&&tn(_t(h.c),.6,xt(h.r),1,"#7fc3e8",{h:1,f:.6})}vi.visible=li.visible=!1;let c=At.fantome;if(c){let h={n:9999,id:c.id,c:c.c,r:c.r,niv:0,spec:0,ang:0,bloc:0,ray:[],tv:0};o(h,c.ok?Z1:Np,.06+Yt(e*5)*.03),zp(h,Mt[c.id].portee?s.portee(h):0,c.ok?"#fff":"#ff8a76"),li.visible=!0,li.material.color.set(c.ok?"#2E9C93":"#E0523C"),li.position.set(_t(c.c),Us(c.c,c.r)+.05,xt(c.r))}else if(At.sel){let h=At.sel;zp(h,Y1(h,s),"#fff")}else if(At.cible){let[h,f,d]=At.cible;li.visible=!0,li.material.color.set(d?"#2E9C93":"#E0523C"),li.position.set(_t(h),Us(h,f)+.06,xt(f))}if(At.grille)for(let[h,f]of At.grille)ue.position.set(_t(h),Us(h,f)+.045,xt(f)),ue.rotation.set(0,0,0),ue.scale.setScalar(1),ue.updateMatrix(),Rh.add(ue.matrix);for(let h of Ns)h.t+=n;for(;Ns.length&&Ns[0].t>.6;)Ns.shift();let l=[...s.ens.map(h=>({e:h,mort:0})),...Ns.filter(h=>h.t<(tt[h.e.id].boss?.6:.3)).map(h=>({e:h.e,mort:h.t/(tt[h.e.id].boss?.6:.3)}))],u=new Set;for(let{e:h,mort:f}of l){u.add(h.n);let d=Op(h,t),g=tt[h.id],x=Dr.get(h.n);x||(x={a:null,enf:0,ph:h.n*.37,x:d[0],z:d[1]},Dr.set(h.n,x));let[m,p]=lt.pos(h.d+.35,g.air),[w,y]=lt.pos(Math.max(0,h.d-.2),g.air),v=-Math.atan2(p-y,m-w);x.a===null&&(x.a=v);let D=((v-x.a+Et)%(Et*2)+Et*2)%(Et*2)-Et;x.a+=D*Math.min(1,n*8);let E=h.gel>s.tick,A=Math.hypot(d[0]-x.x,d[1]-x.z);x.x=d[0],x.z=d[1],!E&&i&&(x.ph+=Math.min(A,.3)*(g.boss?.75:.62)/Math.max(.55,g.vitesse**.5)*1.35),x.enf+=((h.cache?1:0)-x.enf)*Math.min(1,n*7);let L=Bi(h.d/.45),S=Vt(0,1,L)*(1-f*.35)*(h.id==="puce"?1.3:g.boss?1.08:1.18),_=g.air||g.boss?0:(h.n*37%11/11-.5)*.26,P=d[0]+Yt(x.a)*_,k=d[1]+os(x.a)*_,O=g.air?0:Q1(P,k);ue.position.set(P,O-f*(g.boss?1.1:.6)+(g.air?-f*.8:0),k),ue.rotation.set(0,x.a+f*4,0,"XYZ"),ue.scale.setScalar(Math.max(.01,S)),ue.updateMatrix();let B=(s.tick-h.touche)*Nt<.07&&!f&&!g.boss||g.boss&&s.tick-h.touche<1&&Yt(e*60)>.6;Sh[h.nu?"bernardnu":h.id].add(ue.matrix.clone(),{t:E?0:e,ph:x.ph,n:h.n,enf:x.enf},B?$1:E?Fp:h.id==="ressac"&&h.colere?Np.setRGB(1.25,.8,1):void 0);let X=g.air?1.55:g.boss?1.5:h.id==="meduse"||h.id==="couteau"?.85:.68;if(!f&&h.pv<h.max-.01){let V=g.boss?1.5:.56,ee=h.pv/h.max;ue.quaternion.copy(Ta.quaternion),ue.position.set(P,O+X,k),ue.scale.set(V+.06,.12,1),ue.updateMatrix(),fc.add(ue.matrix),Ut.set(-(1-ee)*V/2,0,0).applyQuaternion(Ta.quaternion),ue.position.add(Ut),ue.scale.set(V*ee,.07,1),ue.updateMatrix(),dc.add(ue.matrix,Bh.set(ee>.5?"#69c06f":ee>.25?"#F2B632":"#E0523C"))}if(!f&&In.symboles){let V=g.air?pc:h.cache?mc:!h.nu&&g.armure?gc:null;V&&(ue.quaternion.copy(Ta.quaternion),ue.position.set(P,O+X+.26,k),ue.scale.setScalar(1.25),ue.updateMatrix(),V.add(ue.matrix))}!f&&In.contraste&&(ue.position.set(P,O+.03,k),ue.rotation.set(0,0,0),ue.scale.setScalar(g.boss?2.2:1),ue.updateMatrix(),Ph.add(ue.matrix)),h.id==="ressac"&&i&&Math.random()<n*20&&tn(P,.2,k,1,"#e8fafe",{h:2,f:2,s:.06}),!g.air&&g.boss&&i&&Math.random()<n*6&&tn(P,.05,k,1,lt.data.sentier,{h:1,s:.05})}if(Dr.size>400)for(let h of Dr.keys())u.has(h)||Dr.delete(h);if(Ea+=((s.encre>s.tick?1:0)-Ea)*Math.min(1,n*4),Ea>.02)for(let h of s.defs)ue.position.set(_t(h.c),Us(h.c,h.r)+.05,xt(h.r)),ue.rotation.set(0,0,0),ue.scale.setScalar(Ea*1.25),ue.updateMatrix(),Ih.add(ue.matrix)}else vi.visible=li.visible=!1;Ur.material.uniforms.encre.value=Ea*(s?1:0);for(let o=Yn.length-1;o>=0;o--){let c=Yn[o];if(c.t+=n,c.t>=c.d){Yn[o]=Yn[Yn.length-1],Yn.pop();continue}let l=c.t/c.d,u=c.s;if(c.arc){let h=c.arc.b,f=_t(h.x),d=xt(h.y);c.p.set(c.arc.a.x+(f-c.arc.a.x)*l,c.arc.a.y+((h.id==="goeland"?1.15:.15)-c.arc.a.y)*l+Yt(l*Et)*c.arc.h,c.arc.a.z+(d-c.arc.a.z)*l)}else c.v.y-=c.g*n,c.p.addScaledVector(c.v,n),c.p.y<-.02&&c.v.y<0&&(c.p.y=-.02,c.v.set(0,0,0)),u*=1-l*l;ue.position.copy(c.p),ue.rotation.set(c.t*9,c.t*7,0),ue.scale.setScalar(u),ue.updateMatrix(),Eh.add(ue.matrix,c.c)}for(let o=uc.length-1;o>=0;o--){let c=uc[o];if(c.t+=n,c.t>c.d){uc.splice(o,1);continue}let l=c.t/c.d;ue.position.set(c.x,.08,c.z),ue.rotation.set(0,0,0),ue.scale.set(c.r*(.3+.7*l),1,c.r*(.3+.7*l)),ue.updateMatrix(),Ch.add(ue.matrix,c.c)}for(let o of[...Object.values(Sh),...Object.values(wh)])o.fin();for(let o of[Eh,fc,dc,Ah,Ch,Rh,Ih,pc,mc,gc,Ph])o.fin();let a=Ur.material.uniforms;a.force.value=In.flou?nt.mode==="menu"?1.1:.75:0,a.net.value=nt.mode==="menu"?.16:.3,a.gris.value+=((s&&s.phase==="perdu"?1:0)-a.gris.value)*Math.min(1,n*2),Gt.setRenderTarget(hc),Gt.render(Bs,It),Gt.setRenderTarget(null),Gt.render(kp,k1)}var K1=new I(0,1,0),oc=new Map,Us=(n,e)=>{let t=n+","+e+(ln?","+ln.coups+ln.buttes.size:"")+lt.data.id,i=oc.get(t);return i===void 0&&(i=zs(n,e),oc.set(t,i),oc.size>3e3&&oc.clear()),i},Q1=(n,e)=>{let t=yc,i=Math.round((n-t.x0)/(t.x1-t.x0)*t.nx),s=Math.round((e-t.z0)/(t.z1-t.z0)*t.nz);return i<0||s<0||i>t.nx||s>t.nz?0:cs.geometry.attributes.position.getY(s*(t.nx+1)+i)},Op=(n,e)=>{let t=(n.pd??n.d)+(n.d-(n.pd??n.d))*e;if(tt[n.id].air){let[u,h]=lt.pos(t,!0);return[_t(u),xt(h)]}let[s,r]=lt.pos(t-.22),[a,o]=lt.pos(t+.22),[c,l]=lt.pos(t);return[_t((s+a+c)/3),xt((r+o+l)/3)]};function zp(n,e,t){e&&(vi.visible=!0,vi.position.set(_t(n.c),.1,xt(n.r)),vi.scale.set(e,1,e),vi.material.color.set(t))}function Gh(n=144){let e=new br,t=new cn(24,1,.1,50),i={},s=new Sr("#fff4e0",2.7);s.position.set(-3,6,5),e.add(s,new ga("#eaf5ff","#e0b98a",1.7));let r=new kn(n,n,{samples:4}),a=new Uint8Array(n*n*4),o=document.createElement("canvas");o.width=o.height=n;let c=o.getContext("2d"),l=c.createImageData(n,n),u=(f,d,g,x,m=1)=>{let p=new Ii;for(let D of d){let E=new mt(D.g,qn[D.m||"o"]);ue.position.set(0,0,0),ue.rotation.set(0,0,0,"XYZ"),ue.scale.set(1,1,1),!(D.a&&D.a(ue,g)===!1)&&(ue.updateMatrix(),E.matrixAutoUpdate=!1,E.matrix.copy(ue.matrix),p.add(E))}p.rotation.y=x,e.add(p),p.updateMatrixWorld(!0);let w=new si().setFromObject(p),y=w.getCenter(new I),v=w.getSize(new I).length()/2*m;t.position.set(y.x,y.y+v*2.3,y.z+v*3.4),t.lookAt(y),t.updateMatrixWorld(),Gt.setClearColor(0,0),Gt.setRenderTarget(r),Gt.clear(),Gt.render(e,t),Gt.readRenderTargetPixels(r,0,0,n,n,a);for(let D=0;D<n;D++)for(let E=0;E<n;E++){let A=((n-1-D)*n+E)*4,L=(D*n+E)*4,S=a[A+3]/255;for(let _=0;_<3;_++){let P=S?a[A+_]/255/S:0;l.data[L+_]=255*(P<.0031308?P*12.92:1.055*Math.pow(Math.min(1,P),1/2.4)-.055)}l.data[L+3]=a[A+3]}c.putImageData(l,0,0),i[f]=o.toDataURL(),e.remove(p)},h={t:.6,n:1,ang:.5,act:0,niv:0,spec:0,ph:.2,enf:0,vie:1};for(let f in Pr)u(f,f==="cerf"?Pr.cerf.map((d,g)=>d.a&&g>4?{...d,a:x=>{if(g>6||d.g.attributes.position.count<60)return!1;x.position.set(.12,.78,0),x.rotation.set(-.5,.3,.25),x.scale.setScalar(1.25)}}:d):Pr[f],{...h,ang:f==="galets"?.5:-1.15},0,f==="cerf"?.92:.86);for(let f in ba)u(f,ba[f],h,f==="crabe"?-Et/2-.3:-.75,.84);return u("chateau",rh,h,.5,.82),Gt.setRenderTarget(null),r.dispose(),i}var j1=()=>{Gt.info.autoReset=!1;let n={...Gt.info.render};return Gt.info.reset(),n};var sf={};Bc(sf,{$:()=>Ht,V:()=>Mn,apercu:()=>Fa,app:()=>Na,bandeau:()=>Qh,barre:()=>ef,carnet:()=>tf,cartes:()=>Ic,completion:()=>im,debloque:()=>us,fermer:()=>Rc,fiche:()=>Or,fin:()=>nf,gagnee:()=>Ac,hud:()=>jh,menu:()=>Oa,nouveau:()=>Cc,outils:()=>Ba,ouverte:()=>Da,pause:()=>Lc,poserVignettes:()=>Kh,reglages:()=>Pc,toast:()=>Ln});var Xp="maree-haute-1",et={partie:null,medailles:{},vagueMax:{},vus:[],aide:0,reglages:{musique:.6,sons:.8,symboles:!1,contraste:!1,reduits:!1,deuxTemps:!1,flou:!0,tout:!1}};try{let n=JSON.parse(localStorage.getItem(Xp)||"null");n&&Object.assign(et,n,{reglages:{...et.reglages,...n.reglages}})}catch{}var _i=()=>{try{localStorage.setItem(Xp,JSON.stringify(et))}catch{}};var Zh={};Bc(Zh,{ambiance:()=>La,demarrer:()=>Br,gresillement:()=>$h,son:()=>ut,veille:()=>qh,volumes:()=>Ec});var qe=null,fn,St,eb,Tc,Fr={m:.6,s:.8},$n=n=>440*2**((n-69)/12);function Br(){if(qe){qe.state!=="running"&&qe.resume().catch(()=>{});return}try{qe=new(window.AudioContext||window.webkitAudioContext)}catch{return}let n=qe.createDynamicsCompressor();n.threshold.value=-16,n.connect(qe.destination),eb=n,fn=qe.createGain(),St=qe.createGain(),fn.connect(n),St.connect(n),Ec(Fr.m,Fr.s),Tc=qe.createBuffer(1,qe.sampleRate*2,qe.sampleRate);let e=Tc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;qe.resume().catch(()=>{}),Nr=qe.currentTime+.1,setInterval(ob,60)}function Ec(n,e){Fr.m=n,Fr.s=e,qe&&(fn.gain.setTargetAtTime(n*.55,qe.currentTime,.05),St.gain.setTargetAtTime(e,qe.currentTime,.05))}var qh=n=>{qe&&(n?qe.suspend().catch(()=>{}):qe.resume().catch(()=>{}))},qp=new Map;function tb(n){let e=qp.get(n);if(e)return e;let t=qe.sampleRate,i=Math.round(t/$n(n)),s=Math.round(t*1.1);e=qe.createBuffer(1,s,t);let r=e.getChannelData(0),a=0;for(let o=0;o<i;o++)a=a*.45+(Math.random()*2-1)*.55,r[o]=a;for(let o=i;o<s;o++)r[o]=(r[o-i]+(o>i?r[o-i-1]:0))*.4965;return qp.set(n,e),e}function Yh(n,e,t,i,s){let r=qe.createGain();return r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(e,n+t),r.gain.exponentialRampToValueAtTime(1e-4,n+t+i),r.connect(s),r}function Zt(n,e,t,i,s,r,a=0,o=.004){let c=qe.createOscillator();c.type=n,c.frequency.setValueAtTime(e,t),a&&c.frequency.exponentialRampToValueAtTime(a,t+s),c.connect(Yh(t,i,o,s,r)),c.start(t),c.stop(t+o+s+.05)}function Pn(n,e,t,i,s,r,a=0,o=1,c=.003){let l=qe.createBufferSource();l.buffer=Tc,l.loop=!0;let u=qe.createBiquadFilter();u.type=i,u.Q.value=o,u.frequency.setValueAtTime(s,n),a&&u.frequency.exponentialRampToValueAtTime(a,n+t),l.connect(u).connect(Yh(n,e,c,t,r)),l.start(n,Math.random()),l.stop(n+c+t+.05)}var nb=(n,e,t)=>{let i=qe.createBufferSource();i.buffer=tb(n);let s=qe.createGain();s.gain.value=t,i.connect(s).connect(fn),i.start(e)},Yp=(n,e,t)=>{Zt("sine",$n(n),e,t,.42,fn),Zt("sine",$n(n)*3.93,e,t*.28,.09,fn),Zt("triangle",$n(n-12),e,t*.3,.3,fn)},ib=(n,e)=>Zt("triangle",$n(n),e,.34,.32,fn),Wh=(n,e,t,i)=>{for(let s of[0,.06]){let r=qe.createOscillator(),a=qe.createBiquadFilter();r.type="sawtooth",r.frequency.value=$n(n+s),a.type="lowpass",a.frequency.setValueAtTime(400,e),a.frequency.linearRampToValueAtTime(1900,e+.07),a.frequency.linearRampToValueAtTime(900,e+t),r.connect(a).connect(Yh(e,i,.03,t,fn)),r.start(e),r.stop(e+t+.1)}},$p=(n,e)=>Pn(n,e,.045,"highpass",6500,fn),Zp=(n,e=.5)=>Zt("sine",150,n,e,.16,fn,48),Jp=n=>{Pn(n,.16,.1,"bandpass",1700,fn,0,1.2)},Kp=(n,e=.55)=>Zt("sine",92,n,e,.36,fn,46),Qp=[76,0,79,76,0,72,74,0,74,0,71,74,0,67,69,71,72,0,76,81,0,79,76,0,77,0,81,77,76,74,72,0,76,79,0,76,72,0,74,76,77,0,81,84,0,81,77,0,79,77,74,71,0,74,79,0,76,0,74,0,72,0,0,0],sb=[[48,64,67,72],[43,62,67,71],[45,64,69,72],[41,65,69,72],[48,64,67,72],[41,65,69,72],[43,62,67,71],[48,64,67,72]],rb=[57,0,57,60,57,0,56,57,0,57,60,62,63,62,60,0,57,0,57,60,57,0,56,57,64,0,63,0,60,0,56,0],ab=[45,45,41,40],$t="menu",jp=!1,ls=0,Nr=0,em=0;function La(n,e=!1){jp=e,n!==$t&&($t=n,(n==="boss"||n==="victoire")&&(ls=0),n==="victoire"&&qe&&(em=qe.currentTime+8.8))}function ob(){if(!(!qe||qe.state!=="running"))for(Nr<qe.currentTime&&(Nr=qe.currentTime+.03);Nr<qe.currentTime+.16;){let n=Nr,e=$t==="boss"?130:$t==="menu"?90:$t==="victoire"?110:100,t=(ls>>3)%8,i=ls%8,s=sb[t];if(Fr.m>.01){if($t==="menu"||$t==="victoire"||$t==="vague"){let r=$t==="menu"?.3:.17;if([0,2,3,5,6].includes(i)){let a=i%2===0;[s[1],s[2],s[3],s[1]+12].forEach((o,c)=>nb(o,n+(a?c:3-c)*.011,r*(i===0?1:.7)))}}if($t==="menu"&&i===0&&t%2===0&&Pn(n,.07,4.6,"lowpass",420,fn,900,.6,1.8),$t==="prep"){let r=Qp[ls%64];r&&Yp(r,n,.2)}if($t==="vague"||$t==="victoire"){let r=Qp[ls%64];r&&Yp(r,n,.24),(i===0||i===3||i===6)&&ib(s[0]-(i===6?-7:0)*(s[0]<45?1:0),n),$p(n,i%2?.09:.05),(i===0||i===5)&&Zp(n,.4),i===4&&Jp(n),$t==="victoire"&&i%4===0&&Wh(s[1+(i>>2)],n,.5,.05)}if($t==="boss"){let r=rb[ls%32];r&&(Wh(r,n,.2,.11),Wh(r+12,n,.2,.045)),Zt("sawtooth",$n(ab[(ls>>3)%4]-12),n,.09,.15,fn),i%4===0&&Zp(n,.55),(i===2||i===6)&&Jp(n),Kp(n,i===0||i===3?.4:1e-4),$p(n,.07)}jp&&$t!=="menu"&&$t!=="boss"&&(i===0||i===1||i===4)&&Kp(n)}ls++,Nr+=30/e,$t==="victoire"&&n>em&&($t="menu")}}var Vs=[];function ut(n){if(!qe||qe.state!=="running"||Fr.s<.01)return;let e=qe.currentTime;for(let r=Vs.length-1;r>=0;r--)Vs[r].fin<e&&Vs.splice(r,1);let t={pelle:.08,galets:.12,cerf:.1,mort:.09,vie:.4,maree:2.5,moulinet:.12},i=t[n]||.15;if(Vs.length>=8||Vs.filter(r=>r.k===n).length>=3||Vs.some(r=>r.k===n&&r.fin-i>e-.03))return;Vs.push({k:n,fin:e+i});let s=.94+Math.random()*.12;n==="pelle"?Zt("triangle",330*s,e,.13,.08,St,720*s):n==="galets"?(Zt("sine",210*s,e,.22,.1,St,90),Pn(e,.14,.06,"bandpass",900,St)):n==="cerf"?Pn(e,.2,.1,"bandpass",1500*s,St,500,2):n==="moulinet"?Pn(e,.09,.12,"bandpass",900*s,St,2100,3):n==="mort"?Pn(e,.14,.09,"lowpass",1700*s,St,350):n==="vie"?(Pn(e,.45,.4,"lowpass",900,St,120),Zt("sine",130,e,.4,.3,St,45)):n==="maree"?Pn(e,.4,1.7,"lowpass",250,St,1500,.7,.8):n==="pose"?(Zt("sine",240,e,.25,.09,St,120),Pn(e+.02,.12,.08,"lowpass",1200,St)):n==="mieux"?[72,76,79].forEach((r,a)=>Zt("triangle",$n(r),e+a*.06,.13,.16,St)):n==="vente"?[79,74].forEach((r,a)=>Zt("triangle",$n(r),e+a*.07,.12,.12,St)):n==="prime"?[76,81,84].forEach((r,a)=>Zt("sine",$n(r),e+a*.05,.12,.2,St)):n==="creuse"?(Pn(e,.35,.16,"bandpass",700,St,300),Pn(e+.14,.25,.16,"bandpass",1100,St,400)):n==="boss"?[45,45,52].forEach((r,a)=>Zt("sawtooth",$n(r),e+a*.18,.16,.3,St)):n==="clic"?Zt("sine",620,e,.09,.05,St,480):n==="non"?Zt("square",150,e,.05,.1,St,110):n==="coquille"?Zt("triangle",900,e,.14,.1,St,300):n==="encre"?Pn(e,.3,.5,"lowpass",500,St,90):n==="perdu"&&[60,56,53,48].forEach((r,a)=>Zt("triangle",$n(r),e+a*.22,.18,.4,St))}var Xh=null;function $h(n){if(qe){if(!Xh){let e=qe.createBufferSource();e.buffer=Tc,e.loop=!0;let t=qe.createBiquadFilter();t.type="bandpass",t.frequency.value=4300,t.Q.value=5;let i=qe.createGain();i.gain.value=0,e.connect(t).connect(i).connect(St),e.start(),Xh={s:e,g:i}}Xh.g.gain.setTargetAtTime(n?Math.min(.12,.05+n*.012):0,qe.currentTime,.06)}}var Mn={},Kh=n=>{Mn=n},Ht=n=>document.querySelector(n),Jh=n=>(Math.round(n*10)/10).toString().replace(".",","),Gs=n=>Math.floor(n).toLocaleString("fr-FR"),cb='<svg class="coq" viewBox="0 0 26 22"><path d="M13 1C5 1 1 9 1 15l6 5h12l6-5C25 9 21 1 13 1Z" fill="#F2A08E" stroke="#B5533F" stroke-width="2"/><path d="M13 3v16M8 5l3 14M18 5l-3 14" stroke="#B5533F" stroke-width="1.5"/></svg>',Na=Ht("#app");Na.insertAdjacentHTML("beforeend",`
<div id="jeu" hidden>
 <div class="chip" id="infos"><span><img alt="Vies"><b id="vies"></b></span><span>${cb}<b id="or"></b></span><span id="vag"></span></div>
 <div class="chip" id="droite"><span id="maree">Mar\xE9e</span><div id="jauge"><i></i></div><button id="bPause" aria-label="Pause"><svg width="1em" height="1em" viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z" fill="#24424F"/></svg></button></div>
 <div id="nouveau" hidden></div><div id="fiche" hidden></div><div id="apercu" hidden></div><button id="avance" hidden></button><div id="outils" hidden></div><div id="confirme" hidden><button aria-label="Confirmer">\u2713</button><button aria-label="Annuler">\u2715</button></div>
 <div id="barre"><div id="cartesD"></div><button id="pelleB"></button><button id="lancer"></button></div>
</div>
<div id="toast"></div><div id="ecrans"></div>`);var tm;function Ln(n,e=2200){let t=Ht("#toast");t.textContent=n,t.classList.add("o"),clearTimeout(tm),tm=setTimeout(()=>t.classList.remove("o"),e)}function Qh(n){let e=document.createElement("div");e.id="bandeau",e.textContent=n,Na.append(e),setTimeout(()=>e.remove(),1950)}var Ua={pelle:[0,1],galets:[0,1],parasol:[0,3],moulinet:[0,6],loupe:[0,8],cerf:[0,11],fanion:[1,1],seau:[1,4]},Ac=n=>Object.values(et.medailles[Xn[n].id]||{}).some(Boolean),Da=n=>et.reglages.tout||n===0||Ac(n-1),us=n=>{let[e,t]=Ua[n];return et.reglages.tout||(et.vagueMax[Xn[e].id]||1)>=t&&(e===0||Da(e))||e<1&&Ac(0)||Ac(1)};function im(){let n=0;return Xn.forEach(e=>{let t=et.medailles[e.id]||{};Ni.forEach(i=>{t[i.id]&&(n+=i.part)}),t.parfait&&(n+=10/6)}),Math.round(n)}function jh(n,e,t,i){let s=(l,u)=>{let h=Ht(l);h.textContent!==u&&(h.textContent=u)};s("#vies",""+n.vies),s("#or",Gs(n.or)),s("#vag","Vague "+Math.min(30,n.phase==="vague"?n.vague-1:n.vague)+" / 30"),Ht("#jauge i").style.width=n.jauge()*100+"%",Ht("#jeu").classList.toggle("haute",n.maree),s("#maree",n.maree?"Mar\xE9e haute":"Mar\xE9e"),document.querySelectorAll(".def").forEach(l=>{let u=l.dataset.id,h=us(u);l.classList.toggle("cher",h&&n.or<n.prix(u)),l.classList.toggle("pris",t===u)});let r=Ht("#pelleB");s("#pelleB",`Creuser
\xD7`+n.coups),r.disabled=!n.coups,r.classList.toggle("pris",!!i);let a=Ht("#lancer");s("#lancer",n.phase==="vague"?"Vitesse \xD7"+(e===.5?"\xBD":e):"Lancer"),a.classList.toggle("v",n.phase==="vague");let o=Ht("#avance"),c=n.phase==="vague"&&n.peutLancer();o.hidden=!c,c&&s("#avance","Vague "+n.vague+" maintenant : +"+n.avance())}function ef(n){Ht("#infos img").src=Mn.chateau,Ht("#cartesD").innerHTML=mh.map(e=>us(e.id)?`<button class="def" data-id="${e.id}" aria-label="${e.nom}, ${n.prix(e.id)} coquillages"><img src="${Mn[e.id]}" alt="">${n.prix(e.id)}</button>`:`<button class="def clos" data-id="${e.id}" aria-label="${e.nom}, \xE0 d\xE9bloquer"><img src="${Mn[e.id]}" alt="">${Ua[e.id][0]?"Carte 2":"Vague "+Ua[e.id][1]}</button>`).join("")}function Fa(n){let e=Ht("#apercu");if(e.hidden=n.phase!=="prep"||n.vague>30,e.hidden)return;let t=as[n.vague-1];e.innerHTML="Arrive : "+Object.keys(t).map(i=>`<span><img src="${Mn[i]}" alt="${tt[i].nom}">\xD7${t[i]}</span>`).join("")}function Cc(n){let e=Ht("#nouveau"),t=Object.keys(as[n.vague-1]||{}).find(s=>!et.vus.includes(s));if(e.hidden=!t||n.phase!=="prep",!t||n.phase!=="prep")return;let i=tt[t];e.innerHTML=`<img src="${Mn[t]}" alt=""><div><b>${i.nom}</b><br>${i.txt}<br>${i.conseil}</div><button class="ok">Compris</button>`,Ht("#nouveau .ok").onclick=()=>{ut("clic"),et.vus.push(t),_i(),Cc(n)}}var lb=[["premier","Premier"],["dernier","Dernier"],["solide","Solide"],["proche","Proche"]],nm=(n,e)=>{let t=Mt[n.id];return n.id==="parasol"?`ralentit de ${t.effet[e]} %`:n.id==="seau"?`${t.effet[e]} par vague`:n.id==="fanion"?`cadence +${t.effet[e]} %`:`${Jh(t.degats*ic[e])} d\xE9g\xE2ts${n.id==="loupe"?"/s":""}`};function Or(n,e,t){let i=Ht("#fiche");if(i.hidden=!e,!e)return;let s=Mt[e.id];i.className=e.c>9?"g":"d";let r=n.prixNiveau(e),a=n.or>=r,o=n.bonus(e);i.innerHTML=`<header><img src="${Mn[e.id]}" alt=""><h3>${e.spec?s.specs[e.spec-1].nom:s.nom}</h3><button class="x" aria-label="Fermer">\u2715</button></header>
  <div class="niv" aria-label="Niveau ${e.niv}">${[0,1,2].map(c=>`<i class="${e.niv>c?"o":""}"></i>`).join("")}</div>
  <div class="st"><span>${nm(e,e.niv)}</span>${n.portee(e)?`<span>port\xE9e ${Jh(n.portee(e))}</span>`:""}${s.cadence?`<span>${Jh(s.cadence*o.cad*(n.inondee(e)?.5:1))} tir/s</span>`:""}${e.degats>=1?`<span>${Gs(e.degats)} inflig\xE9s</span>`:""}</div>
  ${e.spec?`<div class="st">${s.specs[e.spec-1].txt}</div>`:e.niv<3?`<button class="act" data-a="mieux" ${a?"":"disabled"}><span>Am\xE9liorer<small>${nm(e,e.niv+1)}</small></span>${Gs(r)}</button>`:s.specs.map((c,l)=>`<button class="act s" data-a="spec${l+1}" ${a?"":"disabled"}><span>${c.nom}<small>${c.txt}</small></span>${Gs(r)}</button>`).join("")}
  ${s.degats?`<div class="seg">${lb.map(([c,l])=>`<button data-a="c:${c}" class="${e.cible===c?"o":""}">${l}</button>`).join("")}</div>`:""}
  <div class="bas2">${n.inondee(e)?`<button data-a="bouge">D\xE9placer ${Math.round(n.prix(e.id)*.2)}</button>`:""}<button data-a="vend">Vendre +${Gs(n.revente(e))}</button></div>`,i.querySelector(".x").onclick=()=>t("ferme"),i.querySelectorAll("[data-a]").forEach(c=>c.onclick=()=>t(c.dataset.a))}var ub=[["douve","Douve","Ralentit de 40 % sur le chemin"],["butte","Butte","+0,5 case de port\xE9e"],["seche","Ass\xE9cher","3 cases basses au sec"]];function Ba(n,e,t){let i=Ht("#outils");i.hidden=!n,n&&(i.innerHTML=ub.map(([s,r,a])=>`<button data-o="${s}" class="${e===s?"o":""}">${r}<small>${a}</small></button>`).join(""),i.querySelectorAll("button").forEach(s=>s.onclick=()=>t(s.dataset.o)))}var hb=()=>{},Rc=()=>{Ht("#ecrans").innerHTML=""},zr=n=>{let e=Ht("#ecrans");return e.innerHTML=n,e},Oi=(n,e,t)=>n.querySelectorAll(e).forEach(i=>i.addEventListener("click",()=>{ut("clic"),t(i)}));function Oa(n){hb=()=>Oa(n);let e=et.partie,t=zr(`<div class="ecran" id="menu"><h1>Mar\xE9e<br>haute</h1>${e?`<button class="gros" data-a="suite">Continuer<small>${Xn[e.ci].nom}, ${Ni[e.di].nom}, vague ${e.vague}</small></button>`:'<button class="gros" data-a="cartes">Jouer</button>'}<div class="rang">${e?'<button class="pt" data-a="cartes">Cartes</button>':""}<button class="pt" data-a="carnet">Carnet</button><button class="pt" data-a="reglages">R\xE9glages</button></div></div>`);Oi(t,"[data-a]",i=>n[i.dataset.a]())}function Ic(n,e=et.di??1){let t=s=>`<svg viewBox="-.6 -.5 21.4 12.6" preserveAspectRatio="xMidYMid slice"><rect x="-10" width="40" height="12" fill="${s.sable}"/><path d="M-10 11.1q1.25-.6 2.5 0t2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0V13H-10Z" fill="${s.mer}"/><polyline points="${s.chemin.map(([r,a])=>r+.5+","+(a+.5)).join(" ")}" fill="none" stroke="${s.sentier}" stroke-width=".95" stroke-linejoin="round"/><rect x="${s.chemin[s.chemin.length-1][0]-.1}" y="${s.chemin[s.chemin.length-1][1]-.1}" width="1.3" height="1.3" rx=".25" fill="#E9C27C" stroke="#8a5a2a" stroke-width=".2"/></svg>`,i=zr(`<div class="ecran plein"><div class="tete"><h2>Cartes</h2><span>${im()} % termin\xE9</span><div class="def3">${Ni.map((s,r)=>`<button data-d="${r}" class="${r===e?"o":""}">${s.nom}<small>${s.vies} vies</small></button>`).join("")}</div><button class="x">Retour</button></div><div id="grilleC">${Xn.map((s,r)=>{let a=et.medailles[s.id]||{};return`<button class="carte ${Da(r)?"":"clos"}" data-c="${r}">${t(s)}<p>${Ni.map((o,c)=>`<i class="${a[o.id]?"o":""}" title="${o.nom}" ${a[o.id]?`style="background:${["#4C8FCB","#24807a","#D94F37"][c]}"`:""}></i>`).join("")}</p><div style="text-shadow:0 0 .4em ${s.sable},0 0 .4em ${s.sable},0 0 .6em ${s.sable}"><b>${r+1}. ${s.nom}</b><small>${Da(r)?s.txt+(a.parfait?". Sans perdre de vie":""):"Gagne la carte "+r+" pour l\u2019ouvrir"}</small></div></button>`}).join("")}</div></div>`);Oi(i,"[data-d]",s=>{et.di=+s.dataset.d,_i(),Ic(n,et.di)}),Oi(i,".x",()=>n.menu()),Oi(i,"[data-c]",s=>{Da(+s.dataset.c)?n.jouer(+s.dataset.c,e):Ln("Gagne d\u2019abord la carte pr\xE9c\xE9dente")})}function tf(n){let e=zr(`<div class="ecran plein"><div class="tete"><h2>Carnet</h2><button class="x">Retour</button></div><div class="defile" id="carnetL"><h3>D\xE9fenses</h3>${mh.map(t=>us(t.id)?`<div class="fic"><img src="${Mn[t.id]}" alt=""><div><b>${t.nom}</b>, ${t.prix}<br>${t.role}<br>${t.specs[0].nom} ou ${t.specs[1].nom.toLowerCase()} apr\xE8s le niveau 3</div></div>`:`<div class="fic"><img class="inc" src="${Mn[t.id]}" alt=""><div><b>${t.nom}</b><br>Se d\xE9bloque ${Ua[t.id][0]?"sur la Crique":"\xE0 la vague "+Ua[t.id][1]}</div></div>`).join("")}<h3>Ennemis</h3>${Cp.map(t=>et.vus.includes(t.id)?`<div class="fic"><img src="${Mn[t.id]}" alt=""><div><b>${t.nom}</b><br>${Gs(t.pv)} points de vie${t.armure?", armure "+t.armure:""}, retire ${t.vies} vie${t.vies>1?"s":""}<br>${t.txt}</div></div>`:`<div class="fic"><img class="inc" src="${Mn[t.id]}" alt=""><div><b>Pas encore crois\xE9</b></div></div>`).join("")}</div></div>`);Oi(e,".x",()=>n.menu())}var fb=[["symboles","Symboles","Ic\xF4ne sur les ennemis volants, enfouis ou en armure"],["contraste","Contraste fort","Chemin et ennemis cern\xE9s de noir"],["reduits","Effets r\xE9duits","Pas de secousse ni de zoom"],["deuxTemps","Placement en deux temps","Toucher la case, puis confirmer"],["flou","Flou de maquette","\xC0 couper si le jeu rame"],["tout","Tout d\xE9bloquer","Toutes les cartes et d\xE9fenses, tout de suite"]];function Pc(n,e){let t=et.reglages,i=zr(`<div class="ecran plein"><div class="tete"><h2>R\xE9glages</h2><button class="x">Retour</button></div><div class="defile" id="regl"><label class="opt">Musique<input type="range" min="0" max="1" step=".05" value="${t.musique}" data-v="musique"></label><label class="opt">Bruitages<input type="range" min="0" max="1" step=".05" value="${t.sons}" data-v="sons"></label>${fb.map(([s,r,a])=>`<button class="opt ${t[s]?"o":""}" data-k="${s}" role="switch" aria-checked="${!!t[s]}"><span>${r}<small>${a}</small></span><span class="int"></span></button>`).join("")}</div></div>`);Oi(i,"[data-k]",s=>{let r=s.dataset.k;t[r]=!t[r],s.classList.toggle("o",t[r]),s.setAttribute("aria-checked",t[r]),_i(),n.applique()}),i.querySelectorAll("input").forEach(s=>s.oninput=()=>{t[s.dataset.v]=+s.value,_i(),n.applique()}),Oi(i,".x",e)}function Lc(n){let e=zr('<div class="ecran voile"><div class="boite"><h2>Pause</h2><button class="ok" data-a="reprendre">Reprendre</button><button class="pt" data-a="reglagesJeu">R\xE9glages</button><button class="pt" data-a="recommencer">Recommencer la carte</button><button class="pt" data-a="quitter">Quitter</button><small>La partie est gard\xE9e au d\xE9but de cette vague.</small></div></div>');Oi(e,"[data-a]",t=>n[t.dataset.a]())}function nf(n,e){let t=n.phase==="gagne",i={};for(let l of n.defs)i[l.id]=(i[l.id]||0)+l.degats;let s=Object.entries(i).filter(l=>l[1]>=1).sort((l,u)=>u[1]-l[1]).slice(0,5),r=s[0]?.[1]||1,a=Object.entries(n.fuites).sort((l,u)=>u[1]*tt[u[0]].vies-l[1]*tt[l[0]].vies).slice(0,3),o=t&&n.ci<5,c=zr(`<div class="ecran voile" id="fin"><div class="boite"><h2>${t?n.perdues?"La plage est \xE0 toi":"Sans une \xE9gratignure":"Le ch\xE2teau est tomb\xE9"}</h2><p>${Xn[n.ci].nom}, ${n.diff.nom}. ${t?30:n.vague-2} vague${(t?30:n.vague-2)>1?"s":""} tenue${(t?30:n.vague-2)>1?"s":""}, ${n.vies} vie${n.vies>1?"s":""} restante${n.vies>1?"s":""}.</p><div class="deux"><div><b>D\xE9g\xE2ts par d\xE9fense</b>${s.map(([l,u])=>`<div class="dg"><img src="${Mn[l]}" alt="${Mt[l].nom}"><i style="width:${Math.max(4,u/r*100)}%"></i><span>${Gs(u)}</span></div>`).join("")||"<br>Aucun"}</div><div><b>${a.length?"Ce qui est pass\xE9":"Rien n\u2019est pass\xE9"}</b>${a.map(([l,u])=>`<div class="dg" style="grid-template-columns:2em 1fr"><img src="${Mn[l]}" alt=""><div>${u} \xD7 ${tt[l].nom}. ${tt[l].conseil}</div></div>`).join("")}</div></div><footer><button class="ok" data-a="${o?"suivante":"recommencer"}">${o?"Carte suivante":t?"Rejouer":"R\xE9essayer"}</button><button class="pt" data-a="cartes">Cartes</button></footer></div></div>`);Oi(c,"[data-a]",l=>e[l.dataset.a]())}function sm(n,e){let t=null,i=-1,s=Math.max(1.6,Mt[e].portee),r=n.carte;for(let a=0;a<20;a++)for(let o=0;o<11;o++){if(!n.libre(a,o)||r.basses.has(kt(a,o)))continue;let c=0;if(e==="fanion")c=n.defs.filter(l=>Mt[l.id].degats&&Math.hypot(l.c-a,l.r-o)<=1.5).length;else{let l=e==="moulinet"?r.LV:r.L;for(let u=0;u<l;u+=.25){let[h,f]=r.pos(u,e==="moulinet");Math.hypot(h-a,f-o)<=s&&c++}}c>i&&(i=c,t=[a,o])}return t}var nn=Ht,rm=Na,Hs=nn("canvas"),j=null,hs=1,dn=!1,Jt=null,Fn=null,Uc=!1,Jn=null,Ws=null,Nc=null,zi=0,of=0,Vr=1,kr=!1,Gr=1,yi=1;var cf=document.createElement("div");cf.style.cssText="position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";document.body.append(cf);function rf(){let n=innerWidth,e=innerHeight,t=getComputedStyle(cf),[i,s,r,a]=["Top","Right","Bottom","Left"].map(l=>parseFloat(t["padding"+l])||0);kr=e>n,Gr=kr?e:n,yi=kr?n:e,rm.classList.toggle("tourne",kr);let o=rm.style;o.width=Gr+"px",o.height=yi+"px",o.setProperty("--vw",n+"px");let c=kr?{t:s,r,b:a,l:i}:{t:i,r:s,b:r,l:a};for(let l in c)o.setProperty("--"+l,c[l]+"px");o.fontSize=Math.max(11,Math.min(22,yi*.0345,Gr*.0165))+"px",nt.bas=.16+c.b/yi,Sc(Gr,yi,Vr)}var Hr=n=>kr?[n.clientY,innerWidth-n.clientX]:[n.clientX,n.clientY];function cm(){let n=et.reglages;Object.assign(In,{flou:n.flou,reduits:n.reduits,symboles:n.symboles}),In.contraste!==n.contraste&&(In.contraste=n.contraste,kh()),Ec(n.musique,n.sons)}var lm=n=>{nn("#jeu").hidden=!n,nt.mode=n?"jeu":"menu"};function Dc(n){j=n,hs=1,dn=!1,Ft(),nt.zoom=1,nt.x=nt.z=0,bc(j.carte,j),Rc(),lm(!0),lf(),et.aide<1&&j.vague===1&&Ln("Glisse une d\xE9fense sur la plage, puis lance la vague",5e3)}function lf(){if(!j)return;let n=Xn[j.ci].id,e=Object.keys(Mt).filter(us);et.vagueMax[n]=Math.max(et.vagueMax[n]||1,j.vague);let t=Object.keys(Mt).filter(us).filter(i=>!e.includes(i));et.partie=j.etat(),_i(),ef(j),Fa(j),Cc(j),t.length&&setTimeout(()=>Ln("Nouvelle d\xE9fense : "+t.map(i=>Mt[i].nom).join(", "),3200),900),um()}var um=()=>{if(!j||nt.mode==="menu")return La("menu");let n=j.ens.some(e=>tt[e.id].boss)||j.file.some(e=>tt[e.id].boss);La(j.phase==="gagne"?"victoire":j.phase==="perdu"?"menu":j.phase==="prep"?"prep":n?"boss":"vague",j.vies<5&&j.phase==="vague")},uf=null;function db(){let n=uf=new xi(et.partie?.ci??0,0);n.or=1e5,n.vague=11+Math.floor(Math.random()*8),n.vies=30;for(let e of["cerf","loupe","parasol","galets","pelle","moulinet","pelle","fanion","loupe","galets","seau","pelle"]){let t=sm(n,e);if(t){let i=n.poser(e,t[0],t[1]);i.niv=e==="pelle"?1:0}}n.lancer();for(let e=0;e<240;e++)n.pas();n.ev=[],bc(n.carte,n)}function pb(n){let e=uf;for(zi+=n;zi>=Nt;){for(let t of e.ens)t.pd=t.d;e.pas(),zi-=Nt}e.phase==="prep"&&(e.vague=11+(e.vague-10)%8,e.lancer()),e.vies=30;for(let t of e.ev)t.t!=="boss"&&Mc(t);e.ev=[]}var Dn={menu(){dn=!1,j=null,lm(!1),db(),Oa(Dn),La("menu")},suite(){Dc(xi.depuis(et.partie))},cartes(){j&&Dn.menu(),Ic(Dn)},carnet(){tf(Dn)},reglages(){Pc(Dn,()=>Oa(Dn))},applique:cm,jouer(n,e){Dc(new xi(n,e))},reprendre(){dn=!1,Rc()},reglagesJeu(){Pc(Dn,()=>Lc(Dn))},recommencer(){Dc(new xi(j.ci,j.di))},quitter(){Dn.menu()},suivante(){Dc(new xi(j.ci+1,j.di))}},hf=()=>{!j||j.fini()||dn||(Ft(),dn=!0,Lc(Dn))};function Ft(){Jt=Fn=Jn=Ws=Nc=null,Uc=!1,At.fantome=At.sel=At.grille=At.cible=null,nn("#confirme").hidden=!0,Or(j,null,null),Ba(!1,null,()=>{})}var ff=()=>{let n=[];if(j)for(let e=0;e<20;e++)for(let t=0;t<12;t++)(Fn?j.peutCreuser(Fn,e,t):j.libre(e,t))&&n.push([e,t]);At.grille=n};function df(n){if(j){if(!us(n)){ut("non"),Ln(Mt[n].nom+" : pas encore d\xE9bloqu\xE9");return}Ft(),Jt=n,ff()}}function hm(n){j&&(Ft(),Jn=n,At.sel=n,Or(j,n,pf))}function pf(n){if(!j||!Jn)return;let e=Jn;if(n==="ferme")return Ft();if(n==="mieux")ut(j.ameliorer(e)?"mieux":"non");else if(n.startsWith("spec"))ut(j.ameliorer(e,+n[4])?"mieux":"non");else if(n.startsWith("c:"))e.cible=n.slice(2),ut("clic");else if(n==="vend"){j.vendre(e),ut("vente"),Ft(),za();return}else if(n==="bouge"){Ft(),Ws=e,ff(),Ln("Touche une case libre pour la d\xE9placer");return}Or(j,e,pf),za()}var za=()=>{j&&j.phase==="prep"&&(et.partie=j.etat(),_i())},mf=n=>n?[Math.round(n[0]),Math.round(n[1])]:null;function gf(n,e){if(!j)return!1;if(Ws){let s=j.deplacer(Ws,n,e);return ut(s?"pose":"non"),s&&(Ft(),za()),s}if(Fn){let s=j.creuser(Fn,n,e);return ut(s?"creuse":"non"),s&&(Ft(),za()),s}if(!Jt)return!1;let t=Jt;return j.poser(t,n,e)?(ut("pose"),et.aide=1,Ft(),za(),!0):(ut("non"),Ln(j.or<j.prix(t)?"Pas assez de coquillages":"Impossible ici"),!1)}function fm(n,e){let t=mf(Pa(n,e));if(!t||!j||!Jt)return;let[i,s]=t;At.cible=[i,s],At.fantome=i>=0&&s>=0&&i<20&&s<12?{id:Jt,c:i,r:s,ok:j.libre(i,s)&&j.or>=j.prix(Jt)}:null}var Un=null;nn("#cartesD").addEventListener("pointerdown",n=>{let e=n.target.closest(".def");if(!e||!j)return;Br(),n.preventDefault();let t=e.dataset.id,i=Jt===t;df(t),Jt&&(ut("clic"),Un={id:n.pointerId,p:Hr(n),bouge:!1,deja:i,doigt:n.pointerType==="mouse"?0:yi*.12})});addEventListener("pointermove",n=>{if(!Un||n.pointerId!==Un.id)return;let e=Hr(n);!Un.bouge&&Math.hypot(e[0]-Un.p[0],e[1]-Un.p[1])<12||(Un.bouge=!0,e[1]<yi*(1-nt.bas)+Un.doigt*.3?fm(e[0],e[1]-Un.doigt):At.fantome=null)});var dm=n=>{if(!Un||n.pointerId!==Un.id)return;let e=Un;if(Un=null,e.bouge){let t=At.fantome;t&&n.type==="pointerup"?et.reglages.deuxTemps?pm(t.c,t.r):gf(t.c,t.r)||Ft():Ft()}else e.deja?Ft():Ln(Mt[Jt]?.nom+" : "+Mt[Jt]?.role,3e3)};addEventListener("pointerup",dm);addEventListener("pointercancel",dm);function pm(n,e){if(!(Fn?j.peutCreuser(Fn,n,e):j.libre(n,e))){ut("non");return}Nc=[n,e],Jt?At.fantome={id:Jt,c:n,r:e,ok:j.or>=j.prix(Jt)}:At.cible=[n,e,!0];let[i,s]=wc(n,e+.9,0),r=nn("#confirme");r.hidden=!1,r.style.left=i+"px",r.style.top=Math.min(s,yi*.72)+"px"}nn("#confirme").children[0].onclick=()=>{let n=Nc;n&&(gf(n[0],n[1])||Ft())};nn("#confirme").children[1].onclick=()=>Ft();var Nn=new Map,mm=0,gm=1,Zn=null;Hs.addEventListener("pointerdown",n=>{if(Br(),!(!j||dn)){Nn.set(n.pointerId,Hr(n));try{Hs.setPointerCapture(n.pointerId)}catch{}if(Nn.size===1&&(Zn={p:Hr(n),d:0}),Nn.size===2){let[e,t]=[...Nn.values()];mm=Math.hypot(e[0]-t[0],e[1]-t[1]),gm=nt.zoom,Zn=null}}});Hs.addEventListener("pointermove",n=>{let e=Hr(n);if(!Nn.has(n.pointerId)){if(n.pointerType==="mouse"&&j&&!dn){if(Jt&&!Nc)fm(...e);else if(Fn||Ws){let i=mf(Pa(...e));i&&(At.cible=[i[0],i[1],Fn?j.peutCreuser(Fn,i[0],i[1]):j.libre(i[0],i[1])])}}return}let t=Nn.get(n.pointerId);if(Nn.set(n.pointerId,e),Nn.size===2){let[i,s]=[...Nn.values()];nt.zoom=Math.max(1,Math.min(2.6,gm*Math.hypot(i[0]-s[0],i[1]-s[1])/Math.max(20,mm)))}if(Zn&&(Zn.d=Math.max(Zn.d,Math.hypot(e[0]-Zn.p[0],e[1]-Zn.p[1]))),nt.zoom>1&&(Nn.size===2||Zn&&Zn.d>10)){let i=22/Gr/nt.zoom/Nn.size;nt.x-=(e[0]-t[0])*i,nt.z-=(e[1]-t[1])*i*1.25}});var xm=n=>{Nn.delete(n.pointerId),Zn&&Zn.d<12&&n.type==="pointerup"&&mb(...Hr(n)),Nn.size||(Zn=null)};Hs.addEventListener("pointerup",xm);Hs.addEventListener("pointercancel",xm);Hs.addEventListener("wheel",n=>{n.preventDefault(),j&&(nt.zoom=Math.max(1,Math.min(2.6,nt.zoom*Math.exp(-n.deltaY*.0015))))},{passive:!1});function mb(n,e){if(!j||dn||j.fini())return;let t=mf(Pa(n,e));if(Jt||Fn||Ws){if(!t)return;et.reglages.deuxTemps&&!Ws?pm(t[0],t[1]):gf(t[0],t[1]);return}let i=null,s=yi*.085*nt.zoom;for(let r of j.defs){let[a,o]=wc(r.c,r.r,.35),c=Math.hypot(a-n,o-e);c<s&&(s=c,i=r)}i?(ut("clic"),hm(i)):Ft()}function vm(){if(!(!j||dn))if(Br(),j.phase==="prep"){if(!nn("#nouveau").hidden){for(let n of Object.keys(as[j.vague-1]))et.vus.includes(n)||et.vus.push(n);_i(),nn("#nouveau").hidden=!0}Ft(),j.lancer(),ut("clic"),Fa(j)}else hs=hs===1?2:hs===2?3:hs===3?.5:1,ut("clic")}nn("#lancer").onclick=vm;nn("#avance").onclick=()=>{if(j?.lancer()){ut("prime");for(let n of Object.keys(as[j.vague-2]))et.vus.includes(n)||et.vus.push(n)}};nn("#bPause").onclick=()=>{ut("clic"),hf()};nn("#pelleB").onclick=()=>{let n=!Uc;Ft(),Uc=n,ut("clic");let e=t=>{Fn=t,Jt=null,ff(),Ba(!0,t,e),Ln(t==="douve"?"Touche une case du chemin":t==="butte"?"Touche une case de sable":"Touche une case de sable fonc\xE9")};Ba(n,null,e)};addEventListener("keydown",n=>{!j||nn("#ecrans").children.length||(n.key===" "?(n.preventDefault(),vm()):n.key==="Escape"?Jt||Fn||Jn?Ft():hf():+n.key>=1&&+n.key<=8&&df(Object.keys(Mt)[+n.key-1]))});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("visibilitychange",()=>{qh(document.hidden),document.hidden&&hf()});var gb={homard:"Le Homard",pieuvre:"La Pieuvre",ressac:"Le Ressac"};function _m(){if(!j||!j.ev.length)return;let n=j.ev;j.ev=[];for(let e of n)if(Mc(e),e.t==="tir")ut(e.d.id);else if(e.t==="mort")ut("mort");else if(e.t==="fuite")ut("vie");else if(e.t==="maree")ut("maree"),Ln(e.h?"La mar\xE9e monte":"La mar\xE9e redescend");else if(e.t==="boss")Qh(gb[e.id]),ut("boss");else if(e.t==="coquille")ut("coquille");else if(e.t==="encre")ut("encre"),Ln("Encre : port\xE9es \u221230 % pendant 4 s");else if(e.t==="finVague")ut("prime"),e.muet||Ln("Vague "+e.v+" tenue : +"+(e.g+e.s)+(e.v%5===0&&e.v<30?" et un coup de pelle":""),2600);else if(e.t==="vague")Fa(j);else if(e.t==="perdu"||e.t==="gagne"){if(Ft(),et.partie=null,e.t==="gagne"){let i=Xn[j.ci].id,s=et.medailles[i]=et.medailles[i]||{};s[Ni[j.di].id]=!0,j.perdues||(s.parfait=!0)}_i(),e.t==="perdu"&&ut("perdu");let t=j;setTimeout(()=>{j===t&&nf(t,Dn)},1700)}j.phase==="prep"&&n.some(e=>e.t==="finVague")&&lf(),Jn&&(j.defs.includes(Jn)||Ft())}var am=0,af=0,om=0;function ym(n){requestAnimationFrame(ym);let e=n-of;of=n;let t=Math.min(.1,e/1e3);if(j&&!dn&&j.phase==="vague"){zi+=t*hs;let i=0;for(;zi>=Nt&&i++<12;){for(let s of j.ens)s.pd=s.d;if(j.pas(),zi-=Nt,j.phase!=="vague")break}zi>Nt&&(zi=0)}else!j&&uf&&pb(t);if(_m(),Vh(dn?0:t,n/1e3,Math.min(1,zi/Nt),!dn&&(!j||j.phase==="vague")),j&&n-om>120&&(om=n,jh(j,hs,Jt,Uc?"o":null),um(),$h(dn?0:j.defs.reduce((i,s)=>i+(s.ray.length?1:0),0)),Jn)){let i=j.or>=j.prixNiveau(Jn);i!==Jn.pp&&(Jn.pp=i,Or(j,Jn,pf))}if(e<200&&!document.hidden&&(af+=e,++am===90)){let i=af/90;am=af=0,i>21&&Vr>.8&&(Vr=Math.max(.8,Vr*.8),Sc(Gr,yi,Vr))}}async function xb(){try{await Promise.race([Promise.all([document.fonts.load("800 20px Poppins"),document.fonts.load("600 20px Poppins")]),new Promise(n=>setTimeout(n,1500))]),Vr=Math.min(2,devicePixelRatio||1),Oh(Hs),Kh(Gh()),cm(),rf(),Dn.menu(),addEventListener("resize",rf),addEventListener("orientationchange",()=>setTimeout(rf,300)),addEventListener("pointerdown",Br,!0),requestAnimationFrame(n=>{of=n,ym(n),nn("#charge").style.opacity=0,setTimeout(()=>nn("#charge").remove(),600)}),"serviceWorker"in navigator&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(n){throw nn("#charge").textContent="Ton navigateur n\u2019arrive pas \xE0 afficher la 3D. Mets-le \xE0 jour ou essaie Safari.",n}}new URLSearchParams(location.search).has("test")&&(window.T={R:Hh,U:sf,S:et,A:Zh,actions:Dn,Jeu:xi,get j(){return j},set j(n){j=n},prep:lf,montrer:hm,prendre:df,set vit(n){hs=n},traiter:_m,arret(){dn=!0},va(){dn=!1}});xb();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
