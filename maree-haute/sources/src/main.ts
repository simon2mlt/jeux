import './style.css';
import * as R from './rendu';import * as U from './interface';import * as A from './audio';
import {Jeu,Carte,DT,cle} from './simulation';import {D,E,CARTES,DIFFICULTES,VAGUES} from './donnees';import {S,garder} from './sauvegarde';import {meilleureCase} from './robot';
const $=U.$,app=U.app,toile=$('canvas');let j:Jeu|null=null,vit=1,pause=false,mode:string|null=null,outil:string|null=null,outilsOuverts=false,sel:any=null,bouge:any=null,attente:any=null,acc=0,dern=0,ratio=1,tourne=false,W=1,H=1,initial:any=null;
// ---------- taille, orientation, zones protégées de l'iPhone
const sonde=document.createElement('div');sonde.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.append(sonde);
function taille(){const w=innerWidth,h=innerHeight,c=getComputedStyle(sonde),[t,r,b,l]=['Top','Right','Bottom','Left'].map(k=>parseFloat((c as any)['padding'+k])||0);tourne=h>w;W=tourne?h:w;H=tourne?w:h;app.classList.toggle('tourne',tourne);const st=app.style;st.width=W+'px';st.height=H+'px';st.setProperty('--vw',w+'px');
  const p=tourne?{t:r,r:b,b:l,l:t}:{t,r,b,l};for(const k in p)st.setProperty('--'+k,(p as any)[k]+'px');st.fontSize=Math.max(11,Math.min(22,H*.0345,W*.0165))+'px';R.vue.bas=.16+(p.b/H);R.redimensionner(W,H,ratio)}
const local=(e:any):[number,number]=>tourne?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
function applique(){const r=S.reglages;Object.assign(R.options,{flou:r.flou,reduits:r.reduits,symboles:r.symboles});if(R.options.contraste!==r.contraste){R.options.contraste=r.contraste;R.redessiner()}A.volumes(r.musique,r.sons)}
// ---------- parties
const enJeu=(o:boolean)=>{$('#jeu').hidden=!o;R.vue.mode=o?'jeu':'menu'};
function lancerPartie(n:Jeu){j=n;vit=1;pause=false;lacher();R.vue.zoom=1;R.vue.x=R.vue.z=0;R.chargerCarte(j.carte,j);U.fermer();enJeu(true);prep();if(S.aide<1&&j.vague===1){U.toast('Glisse une défense sur la plage, puis lance la vague',5000)}}
function prep(){if(!j)return;const id=CARTES[j.ci].id,av=Object.keys(D).filter(U.debloque);S.vagueMax[id]=Math.max(S.vagueMax[id]||1,j.vague);const ap=Object.keys(D).filter(U.debloque).filter(k=>!av.includes(k));S.partie=j.etat();garder();U.barre(j);U.apercu(j);U.nouveau(j);if(ap.length)setTimeout(()=>U.toast('Nouvelle défense : '+ap.map(k=>D[k].nom).join(', '),3200),900);ambiance()}
const ambiance=()=>{if(!j||R.vue.mode==='menu')return A.ambiance('menu');const b=j.ens.some(e=>E[e.id].boss)||j.file.some((f:any)=>E[f.id].boss);A.ambiance(j.phase==='gagne'?'victoire':j.phase==='perdu'?'menu':j.phase==='prep'?'prep':b?'boss':'vague',j.vies<5&&j.phase==='vague')};
// l'accueil montre une vraie partie, jouée par le robot
let demo:Jeu|null=null;function nouvelleDemo(){const d=demo=new Jeu(S.partie?.ci??0,0);d.or=1e5;d.vague=11+Math.floor(Math.random()*8);d.vies=30;for(const id of ['cerf','loupe','parasol','galets','pelle','moulinet','pelle','fanion','loupe','galets','seau','pelle']){const b=meilleureCase(d,id);if(b){const q=d.poser(id,b[0],b[1])!;q.niv=id==='pelle'?1:0}}d.lancer();for(let i=0;i<240;i++)d.pas();d.ev=[];R.chargerCarte(d.carte,d)}
function jouerDemo(dt:number){const d=demo!;acc+=dt;while(acc>=DT){for(const e of d.ens)e.pd=e.d;d.pas();acc-=DT}if(d.phase==='prep'){d.vague=11+(d.vague-10)%8;d.lancer()}d.vies=30;for(const e of d.ev)if(e.t!=='boss')R.evenement(e);d.ev=[]}
const actions:any={menu(){pause=false;j=null;enJeu(false);nouvelleDemo();U.menu(actions);A.ambiance('menu')},suite(){lancerPartie(Jeu.depuis(S.partie))},cartes(){if(j){actions.menu()}U.cartes(actions)},carnet(){U.carnet(actions)},reglages(){U.reglages(actions,()=>U.menu(actions))},applique,
  jouer(c:number,d:number){lancerPartie(new Jeu(c,d))},reprendre(){pause=false;U.fermer()},reglagesJeu(){U.reglages(actions,()=>U.pause(actions))},recommencer(){lancerPartie(new Jeu(j!.ci,j!.di))},quitter(){actions.menu()},suivante(){lancerPartie(new Jeu(j!.ci+1,j!.di))}};
const ouvrirPause=()=>{if(!j||j.fini()||pause)return;lacher();pause=true;U.pause(actions)};
// ---------- sélection et placement
function lacher(){mode=outil=sel=bouge=attente=null;outilsOuverts=false;R.pointage.fantome=R.pointage.sel=R.pointage.grille=R.pointage.cible=null;$('#confirme').hidden=true;U.fiche(j!,null,null);U.outils(false,null,()=>{})}
const grille=()=>{const g:number[][]=[];if(j)for(let c=0;c<20;c++)for(let r=0;r<12;r++)if(outil?j.peutCreuser(outil,c,r):j.libre(c,r))g.push([c,r]);R.pointage.grille=g};
function prendre(id:string){if(!j)return;if(!U.debloque(id)){A.son('non');U.toast(D[id].nom+' : pas encore débloqué');return}lacher();mode=id;grille()}
function montrer(d:any){if(!j)return;lacher();sel=d;R.pointage.sel=d;U.fiche(j,d,agir)}
function agir(a:string){if(!j||!sel)return;const d=sel;if(a==='ferme')return lacher();if(a==='mieux')A.son(j.ameliorer(d)?'mieux':'non');else if(a.startsWith('spec'))A.son(j.ameliorer(d,+a[4])?'mieux':'non');else if(a.startsWith('c:')){d.cible=a.slice(2);A.son('clic')}else if(a==='vend'){j.vendre(d);A.son('vente');lacher();sauver();return}else if(a==='bouge'){lacher();bouge=d;grille();U.toast('Touche une case libre pour la déplacer');return}U.fiche(j,d,agir);sauver()}
const sauver=()=>{if(j&&j.phase==='prep'){S.partie=j.etat();garder()}};
const viser=(p:[number,number]|null):[number,number]|null=>p?[Math.round(p[0]),Math.round(p[1])]:null;
function poserIci(c:number,r:number){if(!j)return false;if(bouge){const ok=j.deplacer(bouge,c,r);A.son(ok?'pose':'non');if(ok){lacher();sauver()}return ok}
  if(outil){const ok=j.creuser(outil,c,r);A.son(ok?'creuse':'non');if(ok){lacher();sauver()}return ok}
  if(!mode)return false;const id=mode,d=j.poser(id,c,r);if(!d){A.son('non');U.toast(j.or<j.prix(id)?'Pas assez de coquillages':'Impossible ici');return false}A.son('pose');S.aide=1;lacher();sauver();return true}
function fantome(x:number,y:number){const p=viser(R.caseSous(x,y));if(!p||!j||!mode)return;const [c,r]=p;R.pointage.cible=[c,r];R.pointage.fantome=c>=0&&r>=0&&c<20&&r<12?{id:mode,c,r,ok:j.libre(c,r)&&j.or>=j.prix(mode)}:null}
// glisser depuis la barre
let glisse:any=null;
$('#cartesD').addEventListener('pointerdown',(e:any)=>{const b=e.target.closest('.def');if(!b||!j)return;A.demarrer();e.preventDefault();const id=b.dataset.id,deja=mode===id;prendre(id);if(mode){A.son('clic');glisse={id:e.pointerId,p:local(e),bouge:false,deja,doigt:e.pointerType==='mouse'?0:H*.12}}});
addEventListener('pointermove',(e:any)=>{if(!glisse||e.pointerId!==glisse.id)return;const p=local(e);if(!glisse.bouge&&Math.hypot(p[0]-glisse.p[0],p[1]-glisse.p[1])<12)return;glisse.bouge=true;if(p[1]<H*(1-R.vue.bas)+glisse.doigt*.3)fantome(p[0],p[1]-glisse.doigt);else R.pointage.fantome=null});
const finGlisse=(e:any)=>{if(!glisse||e.pointerId!==glisse.id)return;const g=glisse;glisse=null;if(g.bouge){const f=R.pointage.fantome;if(f&&e.type==='pointerup'){if(S.reglages.deuxTemps)confirmer(f.c,f.r);else if(!poserIci(f.c,f.r))lacher()}else lacher()}else if(g.deja)lacher();else U.toast(D[mode!]?.nom+' : '+D[mode!]?.role,3000)};
addEventListener('pointerup',finGlisse);addEventListener('pointercancel',finGlisse);
function confirmer(c:number,r:number){const ok=outil?j!.peutCreuser(outil,c,r):j!.libre(c,r);if(!ok){A.son('non');return}attente=[c,r];if(mode)R.pointage.fantome={id:mode,c,r,ok:j!.or>=j!.prix(mode)};else R.pointage.cible=[c,r,true];const [x,y]=R.ecran(c,r+.9,0),o=$('#confirme');o.hidden=false;o.style.left=x+'px';o.style.top=Math.min(y,H*.72)+'px'}
$('#confirme').children[0].onclick=()=>{const a=attente;if(a)poserIci(a[0],a[1])||lacher()};$('#confirme').children[1].onclick=()=>lacher();
// plage : toucher, déplacer la vue, pincer
const doigts=new Map<number,[number,number]>();let pinc=0,zoomD=1,partie_:any=null;
toile.addEventListener('pointerdown',(e:any)=>{A.demarrer();if(!j||pause)return;doigts.set(e.pointerId,local(e));try{toile.setPointerCapture(e.pointerId)}catch{}if(doigts.size===1)partie_={p:local(e),d:0};if(doigts.size===2){const [a,b]=[...doigts.values()];pinc=Math.hypot(a[0]-b[0],a[1]-b[1]);zoomD=R.vue.zoom;partie_=null}});
toile.addEventListener('pointermove',(e:any)=>{const p=local(e);if(!doigts.has(e.pointerId)){if(e.pointerType==='mouse'&&j&&!pause){if(mode&&!attente)fantome(...p);else if(outil||bouge){const q=viser(R.caseSous(...p));if(q)R.pointage.cible=[q[0],q[1],outil?j.peutCreuser(outil,q[0],q[1]):j.libre(q[0],q[1])]}}return}
  const v=doigts.get(e.pointerId)!;doigts.set(e.pointerId,p);if(doigts.size===2){const [a,b]=[...doigts.values()];R.vue.zoom=Math.max(1,Math.min(2.6,zoomD*Math.hypot(a[0]-b[0],a[1]-b[1])/Math.max(20,pinc)))}
  if(partie_)partie_.d=Math.max(partie_.d,Math.hypot(p[0]-partie_.p[0],p[1]-partie_.p[1]));if(R.vue.zoom>1&&(doigts.size===2||(partie_&&partie_.d>10))){const k=22/W/R.vue.zoom/doigts.size;R.vue.x-=(p[0]-v[0])*k;R.vue.z-=(p[1]-v[1])*k*1.25}});
const leve=(e:any)=>{doigts.delete(e.pointerId);if(partie_&&partie_.d<12&&e.type==='pointerup')toucher(...local(e));if(!doigts.size)partie_=null};toile.addEventListener('pointerup',leve);toile.addEventListener('pointercancel',leve);
toile.addEventListener('wheel',(e:any)=>{e.preventDefault();if(j)R.vue.zoom=Math.max(1,Math.min(2.6,R.vue.zoom*Math.exp(-e.deltaY*.0015)))},{passive:false});
function toucher(x:number,y:number){if(!j||pause||j.fini())return;const q=viser(R.caseSous(x,y));if(mode||outil||bouge){if(!q)return;if(S.reglages.deuxTemps&&!bouge)confirmer(q[0],q[1]);else poserIci(q[0],q[1]);return}
  let b:any=null,m=H*.085*R.vue.zoom;for(const d of j.defs){const [a,c]=R.ecran(d.c,d.r,.35),k=Math.hypot(a-x,c-y);if(k<m){m=k;b=d}}if(b){A.son('clic');montrer(b)}else lacher()}
// boutons
function lancerVague(){if(!j||pause)return;A.demarrer();if(j.phase==='prep'){if(!$('#nouveau').hidden){for(const k of Object.keys(VAGUES[j.vague-1]))if(!S.vus.includes(k))S.vus.push(k);garder();$('#nouveau').hidden=true}lacher();j.lancer();A.son('clic');U.apercu(j)}else{vit=vit===1?2:vit===2?3:vit===3?.5:1;A.son('clic')}}
$('#lancer').onclick=lancerVague;$('#avance').onclick=()=>{if(j?.lancer()){A.son('prime');for(const k of Object.keys(VAGUES[j.vague-2]))if(!S.vus.includes(k))S.vus.push(k)}};$('#bPause').onclick=()=>{A.son('clic');ouvrirPause()};
$('#pelleB').onclick=()=>{const o=!outilsOuverts;lacher();outilsOuverts=o;A.son('clic');const f=(m:string)=>{outil=m;mode=null;grille();U.outils(true,m,f);U.toast(m==='douve'?'Touche une case du chemin':m==='butte'?'Touche une case de sable':'Touche une case de sable foncé')};U.outils(o,null,f)};
addEventListener('keydown',e=>{if(!j||$('#ecrans').children.length)return;if(e.key===' '){e.preventDefault();lancerVague()}else if(e.key==='Escape')mode||outil||sel?lacher():ouvrirPause();else if(+e.key>=1&&+e.key<=8)prendre(Object.keys(D)[+e.key-1])});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{A.veille(document.hidden);if(document.hidden)ouvrirPause()});
// ---------- événements de la simulation
const NOMB:any={homard:'Le Homard',pieuvre:'La Pieuvre',ressac:'Le Ressac'};
function traiter(){if(!j||!j.ev.length)return;const l=j.ev;j.ev=[];for(const e of l){R.evenement(e);if(e.t==='tir')A.son(e.d.id);else if(e.t==='mort')A.son('mort');else if(e.t==='fuite'){A.son('vie')}else if(e.t==='maree'){A.son('maree');U.toast(e.h?'La marée monte':'La marée redescend')}else if(e.t==='boss'){U.bandeau(NOMB[e.id]);A.son('boss')}else if(e.t==='coquille')A.son('coquille');else if(e.t==='encre'){A.son('encre');U.toast('Encre : portées −30 % pendant 4 s')}
    else if(e.t==='finVague'){A.son('prime');if(!e.muet)U.toast('Vague '+e.v+' tenue : +'+(e.g+e.s)+(e.v%5===0&&e.v<30?' et un coup de pelle':''),2600)}else if(e.t==='vague'){U.apercu(j)}
    else if(e.t==='perdu'||e.t==='gagne'){lacher();S.partie=null;if(e.t==='gagne'){const id=CARTES[j.ci].id,m=S.medailles[id]=S.medailles[id]||{};m[DIFFICULTES[j.di].id]=true;if(!j.perdues)m.parfait=true}garder();if(e.t==='perdu')A.son('perdu');const q=j;setTimeout(()=>{if(j===q)U.fin(q,actions)},1700)}}
  if(j.phase==='prep'&&l.some(e=>e.t==='finVague'))prep();if(sel){if(!j.defs.includes(sel))lacher()}}
// ---------- boucle
let lents=0,mesures=0,cumul=0,frHud=0,parMs=0;
function boucle(t:number){requestAnimationFrame(boucle);const brut=t-dern;dern=t;const dt=Math.min(.1,brut/1000);
  if(j&&!pause&&j.phase==='vague'){acc+=dt*vit;let n=0;while(acc>=DT&&n++<12){for(const e of j.ens)e.pd=e.d;j.pas();acc-=DT;if(j.phase!=='vague')break}if(acc>DT)acc=0}
  else if(!j&&demo)jouerDemo(dt);
  traiter();R.image(pause?0:dt,t/1000,Math.min(1,acc/DT),!pause&&(!j||j.phase==='vague'));
  if(j&&t-frHud>120){frHud=t;U.hud(j,vit,mode,outilsOuverts?'o':null);ambiance();A.gresillement(pause?0:j.defs.reduce((n,d)=>n+(d.ray.length?1:0),0));if(sel){const p=j.or>=j.prixNiveau(sel);if(p!==sel.pp){sel.pp=p;U.fiche(j,sel,agir)}}}
  // qualité adaptée à l'appareil
  if(brut<200&&!document.hidden){cumul+=brut;if(++mesures===90){const m=cumul/90;mesures=cumul=0;if(m>21&&ratio>.8){ratio=Math.max(.8,ratio*.8);R.redimensionner(W,H,ratio)}}}}
async function demarre(){try{await Promise.race([Promise.all([document.fonts.load('800 20px Poppins'),document.fonts.load('600 20px Poppins')]),new Promise(r=>setTimeout(r,1500))]);ratio=Math.min(2,devicePixelRatio||1);R.init(toile);U.poserVignettes(R.vignettes());applique();taille();actions.menu();addEventListener('resize',taille);addEventListener('orientationchange',()=>setTimeout(taille,300));addEventListener('pointerdown',A.demarrer,true);
    requestAnimationFrame(t=>{dern=t;boucle(t);$('#charge').style.opacity=0;setTimeout(()=>$('#charge').remove(),600)});if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e:any){$('#charge').textContent='Ton navigateur n’arrive pas à afficher la 3D. Mets-le à jour ou essaie Safari.';throw e}}
if(new URLSearchParams(location.search).has('test'))(window as any).T={R,U,S,A,actions,Jeu,get j(){return j},set j(v){j=v},prep,montrer,prendre,set vit(v:number){vit=v},traiter,arret(){pause=true},va(){pause=false}};
demarre();
