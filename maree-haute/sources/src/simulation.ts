// Règles du jeu. Aucun affichage ici, aucun hasard : mêmes actions, même partie.
import {D,E,VAGUES,CARTES,DIFFICULTES,MULT,COLS,LIGNES} from './donnees';
export const DT=.05;
export const degatsRecus=(d:number,armure:number,ignore:boolean)=>ignore?d:Math.max(.5,d-armure);
export const pointsDeVie=(base:number,vague:number,diff:number)=>base*(1+.03*(vague-1))*diff;
export const primeDeVague=(v:number)=>180+25*v;
export const cle=(c:number,r:number)=>c+','+r;

export class Carte{
  data:any;pts:number[][];seg:number[]=[0];L=0;route=new Set<string>();basses=new Set<string>();pontons=new Set<string>();barques=new Set<string>();a:number[];b:number[];LV:number;
  constructor(i:number){
    this.data=CARTES[i];this.pts=this.data.chemin;const p=this.pts;
    for(let k=1;k<p.length;k++){const dx=p[k][0]-p[k-1][0],dy=p[k][1]-p[k-1][1],n=Math.abs(dx)+Math.abs(dy);this.L+=n;this.seg.push(this.L);
      for(let j=0;j<=n;j++)this.route.add(cle(p[k-1][0]+Math.sign(dx)*j,p[k-1][1]+Math.sign(dy)*j))}
    for(const [c,r] of this.data.pontons||[])this.pontons.add(cle(c,r));
    for(const [c,r] of this.data.barques||[])for(const [x,y] of [[0,0],[1,0],[0,1],[1,1]])this.barques.add(cle(c+x,r+y));
    for(let r=LIGNES-2;r>5&&this.basses.size<this.data.basses;r--)for(let c=0;c<COLS&&this.basses.size<this.data.basses;c++){const k=cle(c,r);if(!this.route.has(k)&&!this.barques.has(k)&&!this.pontons.has(k)&&!(Math.abs(c-p[p.length-1][0])<2&&Math.abs(r-p[p.length-1][1])<2))this.basses.add(k)}
    this.a=p[0];this.b=p[p.length-1];this.LV=Math.hypot(this.b[0]-this.a[0],this.b[1]-this.a[1]);
  }
  pos(d:number,air=false):[number,number]{
    if(air){const t=d/this.LV;return[this.a[0]+(this.b[0]-this.a[0])*t,this.a[1]+(this.b[1]-this.a[1])*t]}
    d=Math.max(0,Math.min(this.L,d));let k=1;while(k<this.seg.length-1&&this.seg[k]<d)k++;
    const t=(d-this.seg[k-1])/(this.seg[k]-this.seg[k-1]),p=this.pts;return[p[k-1][0]+(p[k][0]-p[k-1][0])*t,p[k-1][1]+(p[k][1]-p[k-1][1])*t];
  }
}

export class Jeu{
  ci:number;di:number;carte:Carte;diff:any;tick=0;or=500;vies:number;vague=1;phase='prep';defs:any[]=[];ens:any[]=[];file:any[]=[];impacts:any[]=[];actives:any[]=[];
  coups=1;douves=new Set<string>();buttes=new Set<string>();secs=new Set<string>();maree=false;mareeFin=0;encre=0;nid=1;ev:any[]=[];fuites:any={};perdues=0;gagne=500;
  constructor(ci:number,di:number){this.ci=ci;this.di=di;this.carte=new Carte(ci);this.diff=DIFFICULTES[di];this.vies=this.diff.vies}
  // ---- prix et statistiques
  prix(id:string){return Math.round(D[id].prix*this.diff.prix)}
  voisin(a:any,b:any,r:number){return Math.hypot(a.c-b.c,a.r-b.r)<=r+1e-6}
  prixNiveau(d:any){if(d.niv>=3)return this.prixSpec(d);return Math.round(D[d.id].prixNiveaux[d.niv]*this.diff.prix*this.rabais(d))}
  prixSpec(d:any){return Math.round(D[d.id].prix*4*this.diff.prix*this.rabais(d))}
  rabais(d:any){return this.defs.some(s=>s!==d&&s.id==='seau'&&s.spec===2&&this.voisin(s,d,1.5))?.9:1}
  portee(d:any){let p=D[d.id].portee;if(!p)return 0;if(d.id==='parasol'&&d.spec===1)p=3;if(d.id==='fanion'&&d.spec===1)p=2.5;if(d.id==='cerf'&&this.carte.data.vent)p-=1;if(this.buttes.has(cle(d.c,d.r)))p+=.5;if(this.encre>this.tick)p*=.7;return p}
  effet(d:any){return D[d.id].effet?.[d.niv]||0}
  inondee(d:any){const k=cle(d.c,d.r);return this.maree&&this.carte.basses.has(k)&&!this.secs.has(k)}
  bonus(d:any){let cad=0,deg=0;for(const f of this.defs)if(f.id==='fanion'&&f!==d&&f.bloc<=this.tick&&this.voisin(f,d,this.portee(f))){cad=Math.max(cad,this.effet(f));if(f.spec===2)deg=.15}return{cad:1+cad/100,deg:1+deg}}
  degats(d:any){return D[d.id].degats*MULT[d.niv]}
  revente(d:any){return Math.round(.7*(d.total-d.frais)+d.frais)}
  // ---- actions du joueur
  libre(c:number,r:number){const k=cle(c,r),t=this.carte;return c>=0&&r>=0&&c<COLS&&r<LIGNES-1&&!t.route.has(k)&&!t.barques.has(k)&&!this.defs.some(d=>d.c===c&&d.r===r)&&!(this.maree&&t.basses.has(k)&&!this.secs.has(k))}
  poser(id:string,c:number,r:number){const p=this.prix(id);if(this.fini()||this.or<p||!this.libre(c,r))return null;this.or-=p;const d={n:this.nid++,id,c,r,niv:0,spec:0,cible:'premier',charge:1,total:p,frais:p,bloc:0,degats:0,cd:0,foc:null,focT:0,ray:[] as any[],ang:-Math.PI/2};this.defs.push(d);this.ev.push({t:'pose',d});return d}
  ameliorer(d:any,spec=0){if(this.fini()||(d.niv>=3&&(d.spec||!spec)))return false;const p=this.prixNiveau(d);if(this.or<p)return false;this.or-=p;d.total+=p;d.frais+=p;if(d.niv<3)d.niv++;else d.spec=spec;this.ev.push({t:'mieux',d});return true}
  vendre(d:any){if(this.fini())return;this.or+=this.revente(d);this.defs.splice(this.defs.indexOf(d),1);this.ev.push({t:'vente',d})}
  deplacer(d:any,c:number,r:number){const p=Math.round(this.prix(d.id)*.2);if(!this.inondee(d)||this.or<p||!this.libre(c,r))return false;this.or-=p;d.c=c;d.r=r;this.ev.push({t:'pose',d});return true}
  peutCreuser(m:string,c:number,r:number){const k=cle(c,r),t=this.carte;if(this.coups<1)return false;
    if(m==='douve')return t.route.has(k)&&!this.douves.has(k)&&k!==cle(t.b[0],t.b[1]);
    if(m==='butte')return c>=0&&r>=0&&c<COLS&&r<LIGNES-1&&!t.route.has(k)&&!t.barques.has(k)&&!this.buttes.has(k);
    return t.basses.has(k)&&!this.secs.has(k)}
  creuser(m:string,c:number,r:number){if(!this.peutCreuser(m,c,r))return false;this.coups--;
    if(m==='douve')this.douves.add(cle(c,r));else if(m==='butte')this.buttes.add(cle(c,r));
    else [...this.carte.basses].filter(k=>!this.secs.has(k)).map(k=>{const [x,y]=k.split(',').map(Number);return{k,q:Math.hypot(x-c,y-r)}}).sort((a,b)=>a.q-b.q).slice(0,3).forEach(o=>this.secs.add(o.k));
    this.ev.push({t:'creuse',m,c,r});return true}
  fini(){return this.phase==='gagne'||this.phase==='perdu'}
  peutLancer(){return !this.fini()&&this.vague<=30&&!this.file.length}
  secondesGagnees(){let s=0;for(const e of this.ens)s=Math.max(s,(this.longueur(e)-e.d)/E[e.id].vitesse);return s}
  avance(){return this.actives.length?Math.min(40,Math.round(2*this.secondesGagnees())):0}
  lancer(){if(!this.peutLancer())return false;const b=this.avance();if(b){this.or+=b;this.gagne+=b;this.ev.push({t:'avance',b})}
    const v=this.vague++,comp=VAGUES[v-1];let i=0,reste=0;
    for(const id in comp){const n=comp[id],pas=Math.min(1.2,22/n);for(let k=0;k<n;k++)this.file.push({id,v,tick:this.tick+Math.round((k*pas+i*.35)/DT)});i++;reste+=n;if(E[id].boss)this.ev.push({t:'boss',id})}
    this.file.sort((a,b)=>a.tick-b.tick);this.actives.push({v,reste});this.phase='vague';for(const d of this.defs)d.frais=0;this.ev.push({t:'vague',v});return true}
  // ---- calculs
  longueur(e:any){return E[e.id].air?this.carte.LV:this.carte.L}
  enfoui(e:any){return e.id==='couteau'&&(this.tick-e.ne)*DT%6>=3}
  armure(e:any){return e.nu?0:E[e.id].armure}
  retirer(e:any){e.mort=true;const a=this.actives.find(a=>a.v===e.v);a.reste--}
  toucher(e:any,deg:number,d:any,ignore=false){if(e.mort||deg<=0)return;const r=Math.min(e.pv,degatsRecus(deg,this.armure(e),ignore));e.pv-=r;if(!ignore)e.touche=this.tick;if(d)d.degats+=r;
    if(e.id==='bernard'&&!e.nu&&e.pv<=10*this.diff.pv&&e.pv>0){e.nu=true;this.ev.push({t:'coquille',e})}
    if(e.id==='ressac'&&!e.colere&&e.pv<=e.max/2){e.colere=true;if(!this.maree)this.monter(true)}
    if(e.pv<=1e-6){this.or+=E[e.id].gain;this.gagne+=E[e.id].gain;this.retirer(e);this.ev.push({t:'mort',e})}}
  monter(h:boolean){this.maree=h;this.ev.push({t:'maree',h})}
  cibles(d:any,p:number,filtre:(e:any)=>boolean,n=1){const l=this.ens.filter(e=>!e.mort&&filtre(e)&&(e.x-d.c)**2+(e.y-d.r)**2<=p*p);
    const av=(e:any)=>this.longueur(e)-e.d,m:any={premier:(a:any,b:any)=>av(a)-av(b),dernier:(a:any,b:any)=>av(b)-av(a),solide:(a:any,b:any)=>b.pv-a.pv,proche:(a:any,b:any)=>(a.x-d.c)**2+(a.y-d.r)**2-(b.x-d.c)**2-(b.y-d.r)**2};
    if(!l.length)return l;return l.sort((a,b)=>m[d.cible](a,b)||a.n-b.n).slice(0,n)}
  pas(){
    if(this.phase!=='vague')return;const T=++this.tick;
    // 1. apparitions
    while(this.file.length&&this.file[0].tick<=T){const f=this.file.shift(),pv=pointsDeVie(E[f.id].pv,f.v,this.diff.pv),[x,y]=this.carte.pos(0,E[f.id].air);this.ens.push({n:this.nid++,id:f.id,v:f.v,pv,max:pv,d:0,x,y,ne:T,gel:0,touche:-99,pouvoir:T});this.ev.push({t:'nait',id:f.id})}
    // 2. ralentissements et déplacements
    const ombres=this.defs.filter(d=>d.id==='parasol'&&d.bloc<=T);for(const d of ombres){d.p=this.portee(d);
      if(d.spec===2){d.cd++;if(d.cd>=6/DT){let ok=false;for(const e of this.ens)if(!E[e.id].air&&!E[e.id].boss&&this.voisin({c:e.x,r:e.y},d,d.p)){e.gel=T+.8/DT;ok=true}if(ok){d.cd=0;this.ev.push({t:'gel',d})}}}}
    for(const e of this.ens){const f=E[e.id];let s=0;
      if(!f.air){for(const d of ombres)if((e.x-d.c)**2+(e.y-d.r)**2<=d.p*d.p)s=Math.max(s,this.effet(d));if(this.douves.has(cle(Math.round(e.x),Math.round(e.y))))s=Math.max(s,40);if(f.boss)s/=2}
      let v=e.nu?1.8:f.vitesse;if(this.maree&&(e.id==='goeland'||e.id==='meduse'))v*=1.15;if(e.gel>T)v=0;e.lent=s;e.d+=v*(1-s/100)*DT;[e.x,e.y]=this.carte.pos(e.d,f.air);e.cache=this.enfoui(e);
      if(e.id==='homard'&&T-e.pouvoir>=10/DT){e.pouvoir=T;const d=this.defs.filter(d=>d.bloc<=T).sort((a,b)=>Math.hypot(a.c-e.x,a.r-e.y)-Math.hypot(b.c-e.x,b.r-e.y))[0];if(d){d.bloc=T+3/DT;this.ev.push({t:'bloc',d,e})}}
      if(e.id==='pieuvre'&&T-e.pouvoir>=12/DT){e.pouvoir=T;this.encre=T+4/DT;this.ev.push({t:'encre',e})}}
    // 3. arrivées au château
    for(const e of this.ens)if(e.d>=this.longueur(e)){const n=E[e.id].vies;this.vies-=n;this.perdues+=n;this.fuites[e.id]=(this.fuites[e.id]||0)+1;this.retirer(e);this.ev.push({t:'fuite',e,n})}
    if(this.vies<=0){this.vies=0;this.phase='perdu';this.ev.push({t:'perdu'});return}
    // 4. tirs
    const vigies=this.defs.filter(d=>d.id==='cerf'&&d.spec===2&&d.bloc<=T).map(d=>({d,p:this.portee(d)}));for(const e of this.ens)e.revele=e.cache&&vigies.some(v=>this.voisin({c:e.x,r:e.y},v.d,v.p));
    const meduses=this.ens.filter(e=>e.id==='meduse'&&!e.mort);
    for(const d of this.defs){const f=D[d.id];d.ray=[];if(!f.degats)continue;if(d.bloc>T)continue;
      const b=this.bonus(d);let cad=b.cad;if(this.inondee(d))cad*=.5;if(meduses.some(m=>Math.hypot(m.x-d.c,m.y-d.r)<=1.2))cad*=.75;
      const p=this.portee(d),deg=this.degats(d)*b.deg,sol=d.id==='moulinet'&&d.spec===2;
      const vise=(e:any)=>(!e.cache||f.enfouis||e.revele)&&(f.cible==='tout'||(f.cible==='air'?(E[e.id].air||sol):!E[e.id].air));
      if(d.id==='loupe'){const c=this.cibles(d,p,vise,d.spec===1?3:1);if(d.spec===2){if(c[0]&&c[0].n===d.foc)d.focT+=DT;else{d.foc=c[0]?.n??null;d.focT=0}}
        const m=d.spec===1?.45:d.spec===2?1+Math.min(1,.2*d.focT):1;for(const e of c){this.toucher(e,deg*m*cad*DT,d,true);d.ray.push(e)}continue}
      let cd=f.cadence*cad;if(d.id==='galets'&&d.spec===2)cd*=.7;d.charge=Math.min(1,d.charge+cd*DT);if(d.id==='pelle'&&d.spec===2)d.cd++;
      if(d.charge<1-1e-9)continue;
      const n=d.id==='pelle'&&d.spec===1?2:d.id==='cerf'&&d.spec===1?2:d.id==='moulinet'&&d.spec===1?99:1,c=this.cibles(d,p,vise,n);if(!c.length)continue;d.charge=0;
      this.ev.push({t:'tir',d,c:c.slice(),x:c[0].x,y:c[0].y});
      if(d.id==='galets')this.impacts.push({tick:T+7,d,e:c[0],x:c[0].x,y:c[0].y,deg,r:d.spec===2?1.8:1,bond:d.spec===1?2:0,vus:[c[0].n]});
      else if(d.id==='pelle'){for(const e of c)this.impacts.push({tick:T+2,d,e,deg,r:0,pousse:d.spec===2&&d.cd>=80});if(d.spec===2&&d.cd>=80)d.cd=0}
      else if(d.id==='cerf'){for(let i=0;i<n;i++)this.impacts.push({tick:T+5,d,e:c[i]||c[0],deg:deg*(n>1?.6:1),r:0})}
      else for(const e of c)this.impacts.push({tick:T+2,d,e,deg:deg*(E[e.id].air?1:.5),r:0})}
    // 5. dégâts et récompenses
    for(const i of this.impacts)if(i.tick<=T){i.ok=true;if(i.r){if(!i.e.mort){i.x=i.e.x;i.y=i.e.y}this.ev.push({t:'zone',x:i.x,y:i.y,r:i.r});for(const e of this.ens)if(!e.mort&&!E[e.id].air&&(!e.cache||e.revele)&&Math.hypot(e.x-i.x,e.y-i.y)<=i.r)this.toucher(e,i.deg,i.d);
        if(i.bond){const s=this.ens.filter(e=>!e.mort&&!E[e.id].air&&!e.cache&&!i.vus.includes(e.n)).sort((a,b)=>Math.hypot(a.x-i.x,a.y-i.y)-Math.hypot(b.x-i.x,b.y-i.y))[0];if(s&&Math.hypot(s.x-i.x,s.y-i.y)<=2.5){this.ev.push({t:'rebond',x:i.x,y:i.y,e:s});this.impacts.push({...i,ok:false,tick:T+5,e:s,bond:i.bond-1,vus:[...i.vus,s.n]})}}}
      else{this.toucher(i.e,i.deg,i.d);this.ev.push({t:'coup',e:i.e,d:i.d});if(i.pousse&&!i.e.mort&&!E[i.e.id].boss)i.e.d=Math.max(0,i.e.d-.5)}}
    this.impacts=this.impacts.filter(i=>!i.ok);this.ens=this.ens.filter(e=>!e.mort);
    // 6. fins de vague
    for(const a of this.actives.filter(a=>a.reste<=0))this.finVague(a);this.actives=this.actives.filter(a=>a.reste>0);
    if(!this.actives.length&&!this.fini()){this.phase='prep';this.encre=0;for(const d of this.defs){d.bloc=0;d.ray=[]}
      if(this.vague>30){this.phase='gagne';this.ev.push({t:'gagne'})}}
  }
  finVague(a:any){let g=primeDeVague(a.v),s=0;for(const d of this.defs)if(d.id==='seau'){s+=this.effet(d);if(d.spec===1)s+=Math.min(60,Math.floor(this.or*.03));this.ev.push({t:'seau',d})}
    this.or+=g+s;this.gagne+=g+s;this.ev.push({t:'finVague',v:a.v,g,s});
    if(a.v%5===0&&a.v<30){this.coups++;if(!this.maree)this.monter(true);this.mareeFin=a.v+2}
    else if(this.maree&&a.v>=this.mareeFin&&this.mareeFin)this.monter(false),this.mareeFin=0}
  jauge(){return this.maree?1:((this.vague-1)%5)/5}
  // ---- sauvegarde (toujours entre deux vagues)
  etat(){return{ci:this.ci,di:this.di,tick:this.tick,or:this.or,vies:this.vies,vague:this.vague,defs:this.defs.map(d=>({...d,ray:[],foc:null})),coups:this.coups,douves:[...this.douves],buttes:[...this.buttes],secs:[...this.secs],maree:this.maree,mareeFin:this.mareeFin,nid:this.nid,fuites:this.fuites,perdues:this.perdues,gagne:this.gagne}}
  static depuis(s:any){const j=new Jeu(s.ci,s.di) as any;for(const k of ['tick','or','vies','vague','defs','coups','maree','mareeFin','nid','fuites','perdues','gagne'])j[k]=s[k];for(const k of ['douves','buttes','secs'])j[k]=new Set(s[k]);return j as Jeu}
}
