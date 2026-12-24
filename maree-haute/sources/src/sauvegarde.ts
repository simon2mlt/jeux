const CLE='maree-haute-1';
export const S:any={partie:null,medailles:{},vagueMax:{},vus:[],aide:0,reglages:{musique:.6,sons:.8,symboles:false,contraste:false,reduits:false,deuxTemps:false,flou:true,tout:false}};
try{const l=JSON.parse(localStorage.getItem(CLE)||'null');if(l){Object.assign(S,l,{reglages:{...S.reglages,...l.reglages}})}}catch{}
export const garder=()=>{try{localStorage.setItem(CLE,JSON.stringify(S))}catch{}};
