// Sauvegarde locale (tout reste sur l'appareil)
const CLE='silmotiles1';
const S=(()=>{const d={v:1,pieces:8,xp:0,ch:{},fav:[],rec:[],r:{notes:.9,fond:.8,vib:true,cal:0,peau:'ebene',menu:true},j:{},st:{tuiles:0,parfaits:0,parties:0,serie:0},vus:{},per:0};
  try{const s=JSON.parse(localStorage.getItem(CLE)||'null');if(s&&s.v===1)return{...d,...s,r:{...d.r,...s.r},st:{...d.st,...s.st},vus:s.vus||{},j:s.j||{}}}catch(e){}return d})();
let _sv;const garder=()=>{clearTimeout(_sv);_sv=setTimeout(()=>{try{localStorage.setItem(CLE,JSON.stringify(S))}catch(e){}},120)};
const etoilesTotal=()=>Object.values(S.ch).reduce((a,c)=>a+Math.min(3,c.p||0),0),couronnesTotal=()=>Object.values(S.ch).reduce((a,c)=>a+Math.max(0,(c.p||0)-3),0);
const niveau=x=>{let n=1,b=60;while(x>=b){x-=b;n++;b=60+n*25}return{n,x,b}};
const jourCle=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
