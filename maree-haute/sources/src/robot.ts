// Joue des parties seul, avec un ordre d'achat fixe, pour vérifier l'équilibre.
import {Jeu,cle} from './simulation';
import {D} from './donnees';
const PLAN=['pelle','pelle','pelle','galets','pelle','loupe','moulinet','loupe','loupe','galets','cerf','loupe','cerf','moulinet','cerf','cerf','cerf','galets','cerf','cerf','loupe','cerf','cerf','cerf','cerf','moulinet','cerf','cerf','cerf','cerf','cerf','cerf','cerf','cerf','cerf','cerf','cerf','cerf'];
export function meilleureCase(j:Jeu,id:string){let b:any=null,m=-1;const p=Math.max(1.6,D[id].portee),t=j.carte;for(let c=0;c<20;c++)for(let r=0;r<11;r++){if(!j.libre(c,r)||t.basses.has(cle(c,r)))continue;let s=0;
  if(id==='fanion')s=j.defs.filter(d=>D[d.id].degats&&Math.hypot(d.c-c,d.r-r)<=1.5).length;else{const L=id==='moulinet'?t.LV:t.L;for(let d=0;d<L;d+=.25){const [x,y]=t.pos(d,id==='moulinet');if(Math.hypot(x-c,y-r)<=p)s++}}
  if(s>m){m=s;b=[c,r]}}return b}
export function jouer(ci:number,di:number,vit=1,max=30){const j=new Jeu(ci,di);let i=0;const gains:number[]=[];
  while(!j.fini()&&j.vague<=max){
    for(;;){if(i<PLAN.length){const id=PLAN[i];if(j.or<j.prix(id))break;const b=meilleureCase(j,id);if(b)j.poser(id,b[0],b[1]);i++;
        if(i>4&&i<13){const d=j.defs.filter(d=>d.niv<1&&D[d.id].degats).sort((a,b)=>j.prixNiveau(a)-j.prixNiveau(b))[0];if(d)j.ameliorer(d)}}
      else{const o=['cerf','loupe','galets','moulinet','pelle'];const d=j.defs.filter(d=>(d.niv<3||!d.spec)&&d.id!=='fanion').sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id)||(a.spec-b.spec)||b.niv-a.niv)[0];if(!d||!j.ameliorer(d,d.id==='loupe'?2:1))break}}
    j.lancer();while(j.phase==='vague')for(let k=0;k<vit;k++)j.pas();j.ev=[];gains.push(j.gagne)}
  return{j,gains}}
