// Règles de Silmo Game. Aucun affichage ici.
export type Forme={c:[number,number][],l:number,h:number,n:number,nom:string};
const tourner=(c:number[][])=>c.map(([x,y])=>[-y,x]),miroir=(c:number[][])=>c.map(([x,y])=>[-x,y]);
const caler=(c:number[][])=>{const a=Math.min(...c.map(p=>p[0])),b=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-a,p[1]-b]).sort((p,q)=>p[1]-q[1]||p[0]-q[0])};
const ligne=(n:number)=>Array.from({length:n},(_,i)=>[i,0]),rect=(l:number,h:number)=>Array.from({length:l*h},(_,i)=>[i%l,Math.floor(i/l)]);
const FAMILLES:[string,number[][],number][]=[['Case seule',[[0,0]],.5],['Barre de 2',ligne(2),.8],['Barre de 3',ligne(3),1.3],['Barre de 4',ligne(4),1.2],['Barre de 5',ligne(5),.8],['Carré 2 × 2',rect(2,2),2.2],['Carré 3 × 3',rect(3,3),1.5],['Rectangle 2 × 3',rect(3,2),1.5],['Petit coin',[[0,0],[0,1],[1,1]],.6],['L et J',[[0,0],[0,1],[0,2],[1,2]],.65],['Grand coin',[[0,0],[0,1],[0,2],[1,2],[2,2]],.6],['T',[[0,0],[1,0],[2,0],[1,1]],.6],['S et Z',[[1,0],[2,0],[0,1],[1,1]],.5],['Diagonale de 2',[[0,0],[1,1]],.35],['Diagonale de 3',[[0,0],[1,1],[2,2]],.3]];
export const FORMES:Forme[]=[];export const POIDS:number[]=[];
for(const [nom,base,p] of FAMILLES){const vus=new Set<string>();for(const m of [base,miroir(base)]){let c=m;for(let i=0;i<4;i++){const k=caler(c),s=JSON.stringify(k);if(!vus.has(s)){vus.add(s);FORMES.push({c:k as any,l:Math.max(...k.map(p=>p[0]))+1,h:Math.max(...k.map(p=>p[1]))+1,n:k.length,nom});POIDS.push(p)}c=tourner(c)}}}
export type Piece={f:number,k:number,g:number};
export type Grille=number[];
export const hasard=(g:number)=>()=>{g=(g+0x6D2B79F5)|0;let t=Math.imul(g^(g>>>15),1|g);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
export const tient=(b:Grille,f:number,x:number,y:number)=>{const F=FORMES[f];if(x<0||y<0||x+F.l>8||y+F.h>8)return false;for(const [a,c] of F.c)if(b[(y+c)*8+x+a])return false;return true};
export const casable=(b:Grille,f:number)=>{const F=FORMES[f];for(let y=0;y<=8-F.h;y++)for(let x=0;x<=8-F.l;x++)if(tient(b,f,x,y))return true;return false};
export function lignes(b:Grille){const L:number[]=[],C:number[]=[];for(let i=0;i<8;i++){let l=true,c=true;for(let j=0;j<8;j++){if(!b[i*8+j])l=false;if(!b[j*8+i])c=false}if(l)L.push(i);if(c)C.push(i)}return{L,C}}
export const casesDe=(L:number[],C:number[])=>{const s=new Set<number>();for(const l of L)for(let j=0;j<8;j++)s.add(l*8+j);for(const c of C)for(let j=0;j<8;j++)s.add(j*8+c);return s};
export const simuler=(b:Grille,f:number,x:number,y:number,k=1)=>{const n=b.slice();for(const [a,c] of FORMES[f].c)n[(y+c)*8+x+a]=k;const {L,C}=lignes(n);for(const i of casesDe(L,C))n[i]=0;return{b:n,n:L.length+C.length,L,C}};
export const pointsLignes=(n:number,c:number)=>n<1?0:n===1?10*c:10*c*n*(n-1);
// plus la note est haute, plus le plateau reste jouable
export function note(b:Grille){let v=0;for(let y=0;y<8;y++)for(let x=0;x<8;x++){const i=y*8+x,p=!!b[i];if(p)v-=1.1;const d=x<7?!!b[i+1]:true,s=y<7?!!b[i+8]:true;if(p!==d)v-=.55;if(p!==s)v-=.55;if(!p){const m=(x<1||b[i-1]?1:0)+(x>6||b[i+1]?1:0)+(y<1||b[i-8]?1:0)+(y>6||b[i+8]?1:0);if(m===4)v-=5;else if(m===3)v-=1.6}}if(casable(b,G33))v+=5;return v}
const G33=FORMES.findIndex(f=>f.n===9);
export function meilleur(b:Grille,f:number){let m:any=null;const F=FORMES[f];for(let y=0;y<=8-F.h;y++)for(let x=0;x<=8-F.l;x++)if(tient(b,f,x,y)){const s=simuler(b,f,x,y),v=note(s.b)+s.n*7;if(!m||v>m.v)m={x,y,v,n:s.n,b:s.b}}return m}
export type Mode='classique'|'defi'|'aventure';
export const PIECES_DEFI=24;
export class Partie{
  b:Grille=Array(64).fill(0);gem:Grille=Array(64).fill(0);bac:(Piece|null)[]=[null,null,null];score=0;combo=0;rates=0;serie=0;fini=false;gagne=false;relance=1;mode:Mode;niveau=1;graine:number;rnd:()=>number;tirages=0;
  posees=0;lignes=0;coups=0;comboMax=0;meilleurCoup=0;vides=0;duree=0;gemmes=0;but=0;record:number;k=0;
  constructor(mode:Mode,record=0,niveau=1,graine=(Math.random()*2**31)|0){this.mode=mode;this.record=record;this.niveau=niveau;this.graine=graine;const r=hasard(graine);this.rnd=()=>{this.tirages++;return r()};if(mode!=='classique')this.decor();if(mode==='aventure')this.but=Math.min(30,4+niveau*2);this.distribuer()}
  // plateau de départ symétrique pour l'aventure et le défi
  decor(){const n=this.mode==='defi'?8:Math.min(13,5+Math.floor(this.niveau/2)),sym=Math.floor(this.rnd()*3);let g=0;for(let i=0;i<n;i++){const x=Math.floor(this.rnd()*4),y=Math.floor(this.rnd()*8),k=1+Math.floor(this.rnd()*7);for(const [a,b] of [[x,y],sym===0?[7-x,y]:sym===1?[7-x,7-y]:[y,x]]){const i2=b*8+a;this.b[i2]=k;if(this.mode==='aventure'&&!this.gem[i2]&&g<3+this.niveau&&this.rnd()<.5){this.gem[i2]=1;g++}}}const {L,C}=lignes(this.b);for(const l of L)this.b[l*8+3]=this.gem[l*8+3]=0;for(const c of C)this.b[3*8+c]=this.gem[3*8+c]=0}
  tirer(gros=1){let t=0;const p=POIDS.map((w,i)=>w*(FORMES[i].n>=5?gros:FORMES[i].n<=2?2-gros:1));for(const w of p)t+=w;let r=this.rnd()*t;for(let i=0;i<p.length;i++)if((r-=p[i])<=0)return i;return 0}
  couleur(){let k;do k=1+Math.floor(this.rnd()*7);while(k===this.k);this.k=k;return k}
  distribuer(){this.serie++;let f:number[]=[];
    if(this.mode==='defi')f=[0,1,2].map(()=>this.tirer());// même suite pour tout le monde, quel que soit le plateau
    else{const plein=this.b.filter(Boolean).length/64,r=this.score/Math.max(1500,this.record),facile=this.mode==='aventure'?.6:Math.max(.22,.78-.42*Math.min(1.3,r))+(plein>.5?.12:0);
      if(this.rnd()<facile){let b=this.b;for(let i=0;i<3;i++){let m:any=null,mf=0;for(let e=0;e<9;e++){const q=this.tirer(plein>.45?.7:1.1),c=meilleur(b,q);if(!c)continue;const v=c.v+c.n*6+FORMES[q].n*1.2+this.rnd()*5;if(!m||v>m.w){m={...c,w:v};mf=q}}if(!m){mf=0;for(let q=0;q<FORMES.length;q++)if(casable(b,q)){mf=q;break}m=meilleur(b,mf)||{b}}f.push(mf);b=m.b}f.sort(()=>this.rnd()-.5)}
      else{for(let e=0;e<6;e++){f=[0,1,2].map(()=>this.tirer(1.35));if(f.some(q=>casable(this.b,q)))break}}
      if(!f.some(q=>casable(this.b,q))&&this.serie<4)f[0]=0}
    this.bac=f.map(q=>({f:q,k:this.couleur(),g:this.mode==='aventure'&&this.rnd()<.4?Math.floor(this.rnd()*FORMES[q].n):-1}))}
  peut(i:number){const p=this.bac[i];return!!p&&casable(this.b,p.f)}
  bloque(){return!this.bac.some((_,i)=>this.peut(i))}
  poser(i:number,x:number,y:number){const p=this.bac[i];if(!p||this.fini||!tient(this.b,p.f,x,y))return null;const F=FORMES[p.f],cases=F.c.map(([a,c])=>(y+c)*8+x+a);cases.forEach((q,j)=>{this.b[q]=p.k;if(j===p.g)this.gem[q]=1});this.bac[i]=null;this.posees++;
    const {L,C}=lignes(this.b),eff=[...casesDe(L,C)],n=L.length+C.length,cols=eff.map(q=>this.b[q]);let pts=F.n,pl=0,vide=false,perdu=false,gm=0;
    if(n){this.combo++;this.rates=0;this.coups++;this.lignes+=n;pl=pointsLignes(n,this.combo);for(const q of eff){if(this.gem[q])gm++;this.b[q]=0;this.gem[q]=0}this.gemmes+=gm;this.comboMax=Math.max(this.comboMax,this.combo-1);if(this.serie>3&&!this.b.some(Boolean)){vide=true;this.vides++}}
    else if(this.combo&&++this.rates>=3){this.combo=0;this.rates=0;perdu=true}
    pts+=pl+(vide?300:0);this.score+=pts;this.meilleurCoup=Math.max(this.meilleurCoup,pts);
    if(this.mode==='aventure'&&this.gemmes>=this.but)this.fini=this.gagne=true;else if(this.mode==='defi'&&this.posees>=PIECES_DEFI)this.fini=this.gagne=true;
    let neuf=false;if(!this.fini&&this.bac.every(q=>!q)){this.distribuer();neuf=true}
    return{cases,eff,cols,n,L,C,pts,pl,vide,perdu,gm,neuf,combo:this.combo,bloque:!this.fini&&this.bloque()}}
  // « continuer », une seule fois : on libère un carré et on donne trois petites pièces
  continuer(){if(!this.relance||this.fini)return null;this.relance--;let m=-1,o=0;for(let y=0;y<5;y++)for(let x=0;x<5;x++){let n=0;for(let a=0;a<16;a++)if(this.b[(y+(a>>2))*8+x+a%4])n++;if(n>m){m=n;o=y*8+x}}const eff:number[]=[],cols:number[]=[];for(let a=0;a<16;a++){const q=o+(a>>2)*8+a%4;if(this.b[q]){eff.push(q);cols.push(this.b[q]);this.b[q]=0;this.gem[q]=0}}this.bac=this.bac.map(()=>{let f;do f=this.tirer(.4);while(FORMES[f].n>4||!casable(this.b,f));return{f,k:this.couleur(),g:-1}});return{eff,cols}}
  etat(){const {rnd,...r}=this as any;return JSON.parse(JSON.stringify(r))}
  static depuis(e:any){const p=Object.create(Partie.prototype);Object.assign(p,e);const r=hasard(e.graine);for(let i=0;i<e.tirages;i++)r();p.rnd=()=>{p.tirages++;return r()};return p as Partie}
}
// robot : sert à l'accueil et à l'équilibrage
export function coupRobot(p:Partie){let m:any=null;p.bac.forEach((q,i)=>{if(!q)return;const c=meilleur(p.b,q.f);if(c&&(!m||c.v+c.n*8>m.w))m={i,...c,w:c.v+c.n*8}});return m}
