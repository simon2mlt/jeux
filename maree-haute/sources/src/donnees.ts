import defs from './data/defenses.json';
import ens from './data/ennemis.json';
import vag from './data/vagues.json';
import car from './data/cartes.json';
export const DEFENSES:any[]=defs, ENNEMIS:any[]=ens, VAGUES:any[]=vag, CARTES:any[]=car;
export const D:any=Object.fromEntries(defs.map(d=>[d.id,d])), E:any=Object.fromEntries(ens.map(e=>[e.id,e]));
export const MULT=[1,1.5,2.2,3.5];
export const DIFFICULTES=[{id:'calme',nom:'Calme',pv:.8,prix:.9,vies:30,part:4},{id:'houle',nom:'Houle',pv:1,prix:1,vies:20,part:5},{id:'tempete',nom:'Tempête',pv:1.3,prix:1.1,vies:10,part:6}];
export const COLS=20,LIGNES=12;
// contrôle rapide des fichiers JSON
for(const v of vag)for(const k in v)if(!E[k])throw Error('Ennemi inconnu : '+k);
for(const c of car)for(let i=1;i<c.chemin.length;i++){const [a,b]=c.chemin[i-1],[x,y]=c.chemin[i];if(a!==x&&b!==y)throw Error('Chemin en diagonale : '+c.id)}
