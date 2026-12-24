import {FORMES,pointsLignes,Partie,coupRobot,PIECES_DEFI} from './regles';
const ok=(n:string,c:any,i='')=>console.log((c?'OK   ':'ÉCHEC ')+n+' '+i);
ok('41 pièces',FORMES.length===41,''+FORMES.length);ok('Table des points',[1,2,3,4,5,6].every((n,i)=>pointsLignes(n,1)===[10,20,60,120,200,300][i]&&pointsLignes(n,10)===[100,200,600,1200,2000,3000][i]));
const vide=()=>{const p=new Partie('classique');p.b.fill(0);return p};const B=(n:number)=>FORMES.findIndex(f=>f.n===n&&f.h===1),un=B(1);
{const p=vide();const mettre=(f:number,x:number,y:number)=>{p.bac=[{f,k:1,g:-1},{f:un,k:1,g:-1},{f:un,k:1,g:-1}];return p.poser(0,x,y)!};for(let i=0;i<4;i++)for(const y of [0,1])p.b[y*8+i]=1;const a=mettre(B(4),4,0),b=mettre(B(4),4,1);ok('Exemple du dossier : 24 points',b.pts===24,a.pts+' puis '+b.pts);
 mettre(un,0,5);mettre(un,2,5);ok('Tolérance de 2',p.combo===2);const c=mettre(un,4,5);ok('Troisième raté : combo à zéro',p.combo===0&&c.perdu)}
{const p=vide();const s=JSON.stringify;const q=Partie.depuis(JSON.parse(s(p.etat())));for(let i=0;i<30;i++){for(const z of [p,q]){const m=coupRobot(z);if(m)z.poser(m.i,m.x,m.y)}}ok('Reprise identique',s(p.etat())===s(q.etat()))}
{const a=new Partie('defi',0,1,20261224),b=new Partie('defi',0,1,20261224);ok('Défi identique pour tous',JSON.stringify(a.b)+JSON.stringify(a.bac)===JSON.stringify(b.b)+JSON.stringify(b.bac))}
const jouer=(m:any,r:number,n=1,bruit=0)=>{const p=new Partie(m,r,n);let c;while(!p.fini&&p.posees<3000){c=coupRobot(p);if(!c)break;if(Math.random()<bruit){const i=p.bac.findIndex(Boolean);let t=0;while(t++<99&&!p.poser(i,Math.floor(Math.random()*8),Math.floor(Math.random()*8)));}else p.poser(c.i,c.x,c.y)}return p};
for(const br of [0,.25,.5]){const s=Array.from({length:40},()=>jouer('classique',5000,1,br)).map(p=>[p.score,p.posees]).sort((a,b)=>a[0]-b[0]);console.log('bruit',br,'médiane',s[20],'quartiles',s[10][0],s[30][0],'max',s[39])}
for(const n of [1,5,12,20])console.log('aventure',n,Array.from({length:30},()=>jouer('aventure',0,n,.25)).filter(p=>p.gagne).length+'/30');
console.log('défi',Array.from({length:20},(_,i)=>{const p=new Partie('defi',0,1,20261200+i);let c;while(!p.fini&&(c=coupRobot(p)))p.poser(c.i,c.x,c.y);return p.gagne?p.score:-p.posees}).join(' '));
