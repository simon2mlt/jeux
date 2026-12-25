// Sauvegarde sur l'appareil.
const S=(()=>{const D={v:1,pieces:0,niv:{M:1,D:1},obj:{M:[0,0,0],D:[0,0,0]},rec:{dist:0,score:0,combo:0},recM:{},a:{aimant:0,plume:0,planche:0,cape:0,cor:0,radio:0},st:{casque:0,piolet:0,boussole:0},perso:0,monde:'M',mode:'descente',r:{musique:.8,ambiance:.8,effets:.9,vib:true},jour:{d:'',l:[]},parties:0,t:.09,libre:false,boussole:null,tot:{dist:0,animaux:0,saltos:0,semes:0}};
try{const x=JSON.parse(localStorage.getItem('simalto1')||'{}');for(const k in D)if(x[k]!==undefined)D[k]=typeof D[k]==='object'&&D[k]&&!Array.isArray(D[k])?{...D[k],...x[k]}:x[k]}catch(e){}return D})();
const garder=()=>{try{localStorage.setItem('simalto1',JSON.stringify(S))}catch(e){}};
const sep=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u202f');
const jourCle=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const meilleurNiv=()=>S.libre?60:Math.max(S.niv.M,S.niv.D);
