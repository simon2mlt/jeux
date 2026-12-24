import {Jeu,degatsRecus,Carte} from './simulation';import {jouer} from './robot';import {CARTES,DIFFICULTES} from './donnees';
const ok=(n:string,c:any,i='')=>console.log((c?'OK   ':'ÉCHEC ')+n+' '+i);
ok('Tortue / pelle = 0,5',degatsRecus(2,2,false)===.5);
CARTES.forEach((c,i)=>{const k=new Carte(i);console.log(' ',c.nom,k.L,'cases, basses',k.basses.size)});
const a=jouer(0,1,1),b=jouer(0,1,3),r=(j:any)=>JSON.stringify([j.or,j.vies,j.tick,j.defs.map((d:any)=>Math.round(d.degats*1e3))]);
ok('×1 = ×3',r(a.j)===r(b.j));
const e=jouer(0,0);ok('Économie',[5,10,15,20,25,30].every((v,i)=>e.gains[v-1]===[2069,4591,8028,12686,18549,26163][i]),[5,10,15,20,25,30].map(v=>e.gains[v-1]).join(' '));
{const j=jouer(0,1,1,11).j,s=Jeu.depuis(JSON.parse(JSON.stringify(j.etat())));for(const x of [j,s]){x.lancer();while(x.phase==='vague')x.pas()}ok('Reprise identique',r(j)===r(s),'vague '+s.vague)}
{const j=new Jeu(0,1);j.or=9e3;j.vague=12;j.poser('pelle',7,3);j.poser('cerf',8,3);j.lancer();let faux=0,vu=0;while(j.phase==='vague'){j.pas();for(const e of j.ev)if(e.t==='tir'&&e.c.some((x:any)=>x.cache)){if(e.d.id==='pelle')faux++;else vu++}j.ev=[]}ok('Couteau enfoui',!faux&&vu,vu+' piqués de cerf-volant')}
for(let d=0;d<3;d++)console.log(DIFFICULTES[d].nom,CARTES.map((c,i)=>{const j=jouer(i,d).j;return j.phase+' v'+(j.vague-1)+' '+j.vies+'♥ '+Math.round(j.tick/1200)+'min'}).join(' | '));
