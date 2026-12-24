#!/usr/bin/env python3
"""Assemble Silmoblast : base du jeu (compilée) + compteur, voix et retouches. Lancer depuis ce dossier : python3 build.py"""
import base64,glob,os,sys
ici=os.path.dirname(os.path.abspath(__file__));sortie=sys.argv[1] if len(sys.argv)>1 else os.path.join(ici,'site')
lire=lambda p:open(os.path.join(ici,p),encoding='utf-8').read()
s=lire('src/base.js')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# --- nom
r('<h1><span>Silmo</span> Game</h1>','<h1><span>Silmoblast</span></h1>')
r('r("Silmo Game",210,"900 92px Unbounded")','r("Silmoblast",210,"900 92px Unbounded")')
r('O:["111","101","101","101","111"]},pc=[];{let n=0;[..."SILMO"].forEach((e,t)=>{let i=p1[e];','O:["111","101","101","101","111"],B:["110","101","110","101","110"],A:["111","101","111","101","101"],T:["111","010","010","010","010"]},pc=[];{let n=0;[..."SILMOBLAST"].forEach((e,t)=>{if(t===5)n=0;let i=p1[e];')
r('pc.push({x:n+a-9,y:2-r,l:t})','pc.push({x:n+a-9,y:(t<5?5.2:-1.2)-r,l:t})')
r('t({roughness:.14,clearcoat:1}),70,!0,Fs)','t({roughness:.14,clearcoat:1}),130,!0,Fs)')
r('Ge.ls=Math.min(Xs*.86/19,i.height*.62/5)/s,Ge.ly=(us/2-(i.top+i.height*.4))/s','Ge.ls=Math.min(Xs*.72/19,i.height*.84/11.4)/s,Ge.ly=(us/2-(i.top+i.height*.54))/s')
r('r.style.top=i.bottom-34+"px"','r.style.top=i.bottom-2+"px"')
# --- compteur
r('i.style.fontSize=(t.length<5?64:','Feu.score(n,e),i.style.fontSize=(t.length<5?64:')
r('[...Me("#combo p").children].forEach((l,u)=>l.classList.toggle("o",u<3-Q.rates));','[...Me("#combo p").children].forEach((l,u)=>l.classList.toggle("o",u<3-Q.rates));Feu.combo(Q.combo,ei>0);')
r('Ge.fc=n?1:0,Yo(n),n?(','Ge.fc=n?1:0,Yo(n),Feu.combo(Q.combo,n),n?(')
r('Me("#combo").classList.remove("on"),setTimeout(()=>Cm(!1),2100)','Me("#combo").classList.remove("on"),Feu.combo(0),setTimeout(()=>Cm(!1),2100)')
r('tf(o.n,o.combo),ui(a,c,.6+o.n*.35)','tf(o.n,o.combo),Feu.coup(o.n),ui(a,c,.6+o.n*.35)')
r('Q&&hs(_m,!0)}var Af=0','i.style.height="",Feu.place(Xs,Xs/2,parseFloat(i.style.top)+64*1.1*s*.56,s,devicePixelRatio||1),Q&&hs(_m,!0)}var Af=0')
r('let t=Math.min(.05,e/1e3);if(Hs&&n>yf)','let t=Math.min(.05,e/1e3);Feu.reduits=Ht.reduits;Feu.tick(t);if(Feu.chaleur>1&&Q&&!zt&&Math.random()<t*(2+Feu.chaleur*2.2))crepite(Feu.chaleur);if(Hs&&n>yf)')
# --- sons et voix
voix=','.join(f'{os.path.basename(f)[:-4]}:"{base64.b64encode(open(f,"rb").read()).decode()}"' for f in sorted(glob.glob(os.path.join(ici,'voix/mp3/*.mp3'))))
r('var rm=[{id:"lignes"','''var VOIX={%s},sonsV={},finV=0;
function chargerVoix(){for(let k in VOIX){let b=atob(VOIX[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);try{Ee.decodeAudioData(u.buffer,d=>{sonsV[k]=d},()=>{})}catch{}}}
function crier(k,d=0,haut=1){if(!Mt()||!X.r.voix||!sonsV[k])return;let t=Ee.currentTime+d;if(finV>t+.55)return;t=Math.max(t,finV);let q=Ee.createBufferSource(),g=Ee.createGain();q.buffer=sonsV[k];q.playbackRate.value=haut;g.gain.value=1.05;q.connect(g).connect(Xo);q.start(t);finV=t+Math.min(.8,q.buffer.duration*.8);let m=Ic.m*.6;On.gain.setTargetAtTime(m*.35,t,.03);On.gain.setTargetAtTime(m,t+.75,.2)}
function crepite(n){if(!Mt())return;let e=Ee.currentTime;st(e,.03+n*.012,.012+Math.random()*.02,"bandpass",900+Math.random()*3200,{q:2.5})}
function embrase(n){if(!Mt())return;let e=Ee.currentTime;st(e,.34+n*.04,.55,"bandpass",240,{vers:2200+n*500,q:.8,a:.09,r:.45});st(e+.08,.3,.7,"lowpass",1400,{vers:180,a:.05});De("sine",70+n*8,e,.5,.4,{vers:34});for(let i=0;i<4+n;i++)Qn(jn(n+i*2),e+.1+i*.04,.13)}
function eteint(){if(!Mt())return;let e=Ee.currentTime;st(e,.24,.7,"highpass",5200,{vers:1800,a:.02,r:.3});De("sine",300,e,.12,.4,{vers:70})}
Feu.surNiveau=(n,av)=>{if(n>av&&n>1)embrase(n);else if(av>1&&n<2)eteint()};
var rm=[{id:"lignes"'''%voix)
r('Xr=Ee.currentTime+.1,setInterval(S1,60)','Xr=Ee.currentTime+.1,chargerVoix(),setInterval(S1,60)')
r('r:{sons:.9,musique:.5,vibre:!0,reduits:!1,style:-1}','r:{sons:.9,musique:.5,voix:!0,vibre:!0,reduits:!1,style:-1}')
r('G1=[["vibre"','G1=[["voix","Voix","Super, Strike, Amazing\\u2026 quand tu encha\\xEEnes"],["vibre"')
# --- annonces : lignes d'un coup, puis paliers du multiplicateur
r('um=[3,5,8,10,15],C1=["","","Super","\\xC9norme","Monstrueux","L\\xE9gendaire","Silmo !!"];','''um=[3,5,8,10,15],C1=["","","Super !","Strike !","Amazing !","\\xC9norme !","Silmoblast !"],sb_cC=["","","super","strike","amazing","enorme","silmoblast"],
sb_cT=["","","#ffb800","#ff4a1c","#ff1a9c","#7d2cf5","#1597ff"],sb_cH=["","","#fff8c0","#ffe04a","#ffd0f4","#f1d2ff","#e8ffff"],
sb_mP=["Encha\\xEEnement !","En feu !","Incredible !","Unstoppable !","L\\xE9gendaire !"],sb_mC=["enchainement","enfeu","incredible","unstoppable","legendaire"],sb_mT=["#ff7600","#ff2424","#ff1a9c","#7d2cf5","#1597ff"],sb_mH=["#fff36b","#ffe04a","#ffd0f4","#f1d2ff","#e8ffff"],
sb_Cri=(n,e,c,h)=>{let i=Math.min(58,(Xs-44)/n.length*1.24);qs(`<div class="cri" style="top:${e}px;font-size:${i}px;--c:${c};--h:${h}">${[...n].map((s,r)=>s===" "?" ":`<span data-l="${s}" style="--i:${r}"><b>${s}</b></span>`).join("")}</div>`,1500)};''')
r('setTimeout(()=>Yr(C1[Math.min(6,o.n)],y,xt[Xc(fs)].pal[s.k%7]),100+f*1e3)','setTimeout(()=>{let z=Math.min(6,o.n);sb_Cri(C1[z],y,sb_cT[z],sb_cH[z]),crier(sb_cC[z],0,1+Math.min(.12,(o.combo-1)*.012))},100+f*1e3)')
r('mf(o.combo),Yr("\\xD7"+o.combo,qt(0,o.n>1?-.6:1.6)[1],["#ffd23f","#ff9d2e","#ff5ea8","#b98cff","#5ff0ff"][um.indexOf(o.combo)])','mf(o.combo);let z=um.indexOf(o.combo);sb_Cri(sb_mP[z],qt(0,o.n>1?-.6:1.6)[1],sb_mT[z],sb_mH[z]),crier(sb_mC[z])')
# --- vraies musiques : une par univers, deux couches (thème, rythme quand on enchaîne)
r('for(Xr<n&&(Xr=n+.03);Xr<n+.16;){let t=Xr,i=$h%16,','for(Xr<n&&(Xr=n+.03);Xr<n+.16;){if($h%16===0)M1(Xr,480/_t.bpm);$h++;Xr+=30/_t.bpm}for(;!1;){let t=Xr,i=$h%16,')
r('var VOIX={','''var sb_MN=["foret","ocean","montagne","cascade","desert","volcan","ciel","espace","confiserie","fanfare"],sb_MB={},sb_mA=null,sb_mV=null,sb_mL=new Set;
window.MUSIQUE=(k,L,b)=>{sb_MB[k]={L,b};jouerMus()};
function musique(i){sb_mV=sb_MN[i]||sb_MN[0];jouerMus()}
function sb_octets(b){let s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}
function jouerMus(){let k=sb_mV;if(!k||Ic.m<.01||sb_mA&&sb_mA.k===k)return;let d=sb_MB[k];if(!d){if(!sb_mL.has(k)){sb_mL.add(k);let e=document.createElement("script");e.src="musique/"+k+".js";e.onerror=()=>{sb_mL.delete(k);e.remove()};e.onload=()=>e.remove();document.head.append(e)}return}
if(!Ee||d.dec)return;d.dec=!0;Promise.all(d.b.map(b=>new Promise((o,n)=>Ee.decodeAudioData(sb_octets(b),o,n)))).then(B=>{d.dec=!1;if(sb_mV!==k)return jouerMus();if(sb_mA&&sb_mA.k===k)return;let t=Ee.currentTime+.08,v=sb_mA;if(v){v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(v.g.gain.value,t);v.g.gain.linearRampToValueAtTime(0,t+1.6);v.s.forEach(x=>x.stop(t+1.7))}
let g=Ee.createGain(),r=Ee.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.15,t+(v?1.8:1.2));g.connect(On);r.gain.value=0;r.connect(g);let s=B.map((b,i)=>{let x=Ee.createBufferSource();x.buffer=b;x.loop=!0;x.loopStart=.25;x.loopEnd=.25+d.L;x.connect(i?r:g);x.start(t,.25);return x});sb_mA={k,g,r,s};sb_couche()}).catch(()=>{d.dec=!1})}
function sb_couche(){if(sb_mA){let e=Jh?1:sm;sb_mA.r.gain.setTargetAtTime(e<.1?0:.55+e*.75,Ee.currentTime,e<.1?.9:.35)}}
var VOIX={''')
r('chargerVoix(),setInterval(S1,60)','chargerVoix(),jouerMus(),setInterval(S1,60)')
r('$o=n=>{sm=n}','$o=n=>{sm=n;sb_couche()}')
r('Yo=n=>{if(Jh=n,n&&Mt())','Yo=n=>{if(Jh=n,sb_couche(),n&&Mt())')
r('Ee.currentTime,.1))}var Kh','Ee.currentTime,.1));jouerMus()}var Kh')
r('let t=Xc(n);jh(t),','let t=Xc(n);jh(t),(Q||!sb_mV)&&musique(t),')
r('Sn(),Qo(Q?fs:X.mondeMax),bf()','Sn(),Qo(Q?fs:X.mondeMax),musique(Xc(Q?fs:X.mondeMax)),bf()')
# --- progression : sb_double sauvegarde, tutoriel une seule fois, transfert
r('var Sn=()=>{try{localStorage.setItem(xm,JSON.stringify(X))}catch{}}','''var sb_co=null,sb_bdd=()=>sb_co||(sb_co=new Promise((o,n)=>{let q=indexedDB.open("silmoblast",1);q.onupgradeneeded=()=>q.result.createObjectStore("s");q.onsuccess=()=>{sb_db=q.result;o(q.result)};q.onerror=n})),sb_db=null,
sb_put=d=>{d.transaction("s","readwrite").objectStore("s").put(JSON.stringify(X),"x")},sb_double=()=>{try{if(sb_db)return sb_put(sb_db)}catch{sb_co=sb_db=null}sb_bdd().then(d=>d.transaction("s","readwrite").objectStore("s").put(JSON.stringify(X),"x")).catch(()=>{})},sb_minD=0,tard=!1,sb_joue=n=>!!n&&(n.vu||n.parties?.length||n.enCours),
appliquer=n=>{Object.assign(X,n,{r:{...X.r,...n.r}})},
restaurer=()=>sb_joue(X)?(sb_double(),Promise.resolve()):Promise.race([sb_bdd().then(d=>new Promise(o=>{let q=d.transaction("s").objectStore("s").get("x");q.onsuccess=()=>o(q.result);q.onerror=()=>o()})).then(t=>{let n=t&&JSON.parse(t);if(!tard&&sb_joue(n)){appliquer(n);Sn()}}).catch(()=>{}),new Promise(o=>setTimeout(()=>{tard=!0;o()},2500))]);
navigator.storage?.persist?.().catch(()=>{});
var Sn=()=>{try{localStorage.setItem(xm,JSON.stringify(X))}catch{}clearTimeout(sb_minD);sb_minD=setTimeout(sb_double,400)}''')
r('Fh(Me("canvas")),jr(),','await restaurer(),Fh(Me("canvas")),jr(),')
r('n==="classique"&&!X.vu?Hc(1)','n==="classique"&&!sb_joue(X)?Hc(1)')
r('X.vu?Ui($r("classique")):Hc(1)','joue(X)?Ui($r("classique")):Hc(1)')
r('function Hc(n){ln=n;','function Hc(n){ln=n;X.vu=!0;Sn();')
r('document.addEventListener("visibilitychange",()=>{','addEventListener("pagehide",()=>{ps();sb_double()});document.addEventListener("visibilitychange",()=>{')
r('document.addEventListener("contextmenu",n=>n.preventDefault())','document.addEventListener("contextmenu",n=>n.target.tagName!=="TEXTAREA"&&n.preventDefault())')
r("""${ht("tuto","","Revoir le tutoriel",'style="margin-top:14px;text-decoration:underline;padding:10px 0"')}""","""<div class="fp">${ht("tuto","","Revoir le tutoriel")}${ht("sauve","","Ma progression")}</div>""")
r('let[e,t]=n.split(":");if(e==="jouer")','let[e,t]=n.split(":");if(e==="sauve"||e==="copieS"||e==="colleS"||e==="remplaceS")return sauvegarde(e);if(e==="jouer")')
r('function Wc(n){','''var sb_recu=null;
function sauvegarde(e){let dire=t=>{let q=Me("#etatS");if(q)q.textContent=t},T=()=>Me("#codeS");
if(e==="sauve"){sb_recu=null;di(`<div class="panneau">${Lf("Ma progression")}<p>Elle se garde toute seule sur cet appareil. Le code sert \xE0 la transf\xE9rer, ou \xE0 la mettre de c\xF4t\xE9 avant de supprimer l\u2019ic\xF4ne.</p><textarea id="codeS" rows="3" spellcheck="false" autocapitalize="off" aria-label="Code de progression" placeholder="Colle un code ici pour le r\xE9cup\xE9rer"></textarea><p id="etatS" role="status"></p><div class="fp">${ht("copieS","","Copier mon code")}${ht("colleS","prim","R\xE9cup\xE9rer")}</div></div>`)}
else if(e==="copieS"){let c="SB1."+btoa(unescape(encodeURIComponent(JSON.stringify({...X,parties:X.parties.slice(-200)}))));T().value=c;T().select();(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>dire("Code copi\xE9. Colle-le dans Notes pour le garder."),()=>dire("S\xE9lectionne le code et copie-le."))}
else if(e==="colleS"){let lire=c=>{try{c=c.trim();if(!c.startsWith("SB1."))throw 0;let n=JSON.parse(decodeURIComponent(escape(atob(c.slice(4)))));if(!Array.isArray(n.parties)||typeof n.rec!=="object"||!n.rec)throw 0;sb_recu=n;let q=Me(".panneau .fp");q.innerHTML=ht("sauve","","Annuler")+ht("remplaceS","prim","Remplacer");dire(`Ce code : record ${at(n.rec.classique||0)}, ${n.parties.length} parties. Ici : record ${at(X.rec.classique||0)}, ${X.parties.length} parties. Remplacer ?`)}catch{dire("Ce code n\u2019est pas valable.")}};
if(T().value.trim())lire(T().value);else if(navigator.clipboard?.readText)navigator.clipboard.readText().then(c=>{T().value=c;lire(c)},()=>dire("Colle d\u2019abord ton code dans la case."));else dire("Colle d\u2019abord ton code dans la case.")}
else if(sb_recu){X.enCours=null;appliquer(sb_recu);sb_recu=null;Q=null;Sn();sb_double();qo(X.r.sons,X.r.musique);Ht.reduits=X.r.reduits;Ht.matiere=X.matiere||0;Ht.eclat=X.eclat||0;as();df()}}
function Wc(n){''')
# --- interface aux couleurs de l'univers
r('document.documentElement.style.setProperty("--nuit",xt[t].plateau),','document.documentElement.style.setProperty("--nuit",xt[t].plateau),document.documentElement.style.setProperty("--puits",xt[t].puits),document.documentElement.style.setProperty("--cadre",xt[t].cadre),')
r('function bf(){','''var sb_ic=(k,d)=>`<b class="ic" style="--k:${k}"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg></b>`,sb_IC={sons:sb_ic("#ff7a12",'<path d="M4 9.500h3.500L13 5v14l-5.500-4.500H4z"/><path fill="none" d="M17 9a4.500 4.500 0 0 1 0 6"/>'),musique:sb_ic("#f02f78",'<circle cx="7" cy="17.500" r="2.600"/><circle cx="17" cy="15.500" r="2.600"/><path fill="none" d="M9.600 17.500V6l10-2v11.500"/>'),voix:sb_ic("#7a3cf0",'<path d="M4 4.500h16v11h-9L6.500 20v-4.500H4z"/>'),vibre:sb_ic("#0fae9f",'<rect x="8" y="4" width="8" height="16" rx="1.500"/><path fill="none" d="M4 9v6M20 9v6"/>'),reduits:sb_ic("#2f74e0",'<path d="m12 3 2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z"/>'),style:sb_ic("#35b344",'<path stroke="none" d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>')};
function bf(){''')
r('<div class="ligneR">Bruitages<input','<div class="ligneR">${sb_IC.sons}<span>Bruitages</span><input style="--v:${n.sons}" aria-label="Bruitages"')
r('<div class="ligneR">Musique<input','<div class="ligneR">${sb_IC.musique}<span>Musique</span><input style="--v:${n.musique}" aria-label="Musique"')
r('`<div class="ligneR"><span>${t}<small>','`<div class="ligneR">${sb_IC[e]}<span>${t}<small>')
r('<div class="ligneR" style="border:0;padding-bottom:0"><span>Style','<div class="ligneR">${sb_IC.style}<span>Style')
r('n[e.dataset.v]=+e.value,','n[e.dataset.v]=+e.value,e.style.setProperty("--v",e.value),')
# --- plein écran : une fois installé, iOS annonce une hauteur amputée de la barre d'état
r('function jr(){Xs=innerWidth,us=innerHeight,','addEventListener("scroll",()=>{(scrollX||scrollY)&&scrollTo(0,0)},{passive:!0});function sb_haut(){let h=innerHeight,q=screen.height;if((navigator.standalone||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches)&&innerWidth<innerHeight&&q>h&&q-h<140)h=q;let z=document.documentElement.style;z.setProperty("--H",h+"px");z.setProperty("--D",h-innerHeight+"px");return h}function jr(){Xs=innerWidth,us=sb_haut(),')
r('document.documentElement.style.setProperty("--nuit",xt[t].plateau),document','document.documentElement.style.setProperty("--fond",xt[t].plateau),document.documentElement.style.setProperty("--nuit",xt[t].plateau),document')
# --- grille à vider : règles, annonce, fête et nouveaux blocs
import json
for a,b in json.loads(lire('src/regles.json')):r(a,b)
r('var Um=0,Hf=1',lire('src/occasion.js')+'var Um=0,Hf=1')
r('nn.copy(ko[n][(e-1)%7])','nn.copy(ko[sb_bl(n)][(e-1)%7])')
r('is[_c+Ht.matiere]:is[n];','is[_c+Ht.matiere]:is[sb_bl(n)],sb_bl=n=>Ge.blocs?(n+Ge.blocs)%xt.length:n;')
r('ts=n=>ko[Tt][(n-1)%7]','ts=n=>ko[sb_bl(Tt)][(n-1)%7]')
r('Ge.cible=0,jr(),','Ge.cible=0,Ge.blocs=n.blocs||0,sb_badge(!1),jr(),')
r('n.bloque()&&!n.secours()&&(zt=!0,setTimeout(Df,700))','n.bloque()&&!n.secours()&&(zt=!0,setTimeout(Df,700)),n.offre&&setTimeout(()=>{Q===n&&n.offre&&sb_possible(n.b,n.bac.filter(Boolean).map(q=>q.f))&&sb_badge(!0)},500)')
r('Me("#hud").classList.add("off"),Ge.cible=1,','Me("#hud").classList.add("off"),Ge.cible=1,Ge.blocs=0,sb_badge(!1),')
i=s.index('o.vide&&setTimeout(()=>{Dc()');j=s.index('},650)',i)+6;s=s[:i]+'o.vide&&sb_fete(i,o.pts)'+s[j:]
r('if(Ys(),o.neuf?setTimeout(','if(!ln&&(o.offre?setTimeout(()=>{Q===i&&sb_annonce(i,o.ote)},o.vide?2700:o.n?520:260):(!i.offre||!sb_possible(i.b,i.bac.filter(Boolean).map(q=>q.f)))&&sb_badge(!1)),Ys(),o.neuf?setTimeout(')
r('function Ef(){','function Ef(){sb_badge(!1);')
# --- mise à jour automatique : on compare la version au lancement et au retour dans le jeu
r('navigator.serviceWorker.register("sw.js").catch(()=>{})','navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{}),sb_maj(),document.addEventListener("visibilitychange",()=>{document.hidden||sb_maj()})')
r('async function W1(){','async function sb_maj(){if(Q&&!Ni||!/github\\.io$|localhost/.test(location.hostname))return;try{let v=(await(await fetch("version.json",{cache:"no-store"})).json()).v;if(v&&v!=="SB_VERSION"&&sessionStorage.getItem("sbv")!==v&&!(Q&&!Ni)){sessionStorage.setItem("sbv",v);Sn();location.reload()}}catch{}}async function W1(){')
r('Revoir le tutoriel")}${ht("sauve","","Ma progression")}</div>','Revoir le tutoriel")}${ht("sauve","","Ma progression")}</div><p class="note" style="text-align:center">Version SB_VERSION</p>')
# --- version 2 du son : bruitages enregistrés, musiques à trois couches, vibrations
sons=','.join(f'{os.path.basename(f)[:-4]}:"{base64.b64encode(open(f,"rb").read()).decode()}"' for f in sorted(glob.glob(os.path.join(ici,'sons/mp3/*.mp3'))))
r('var VOIX={','var SONS={'+sons+'};'+lire('src/sons.js')+'var VOIX={')
r('chargerVoix(),jouerMus(),setInterval(S1,60)','chargerVoix(),sb_chargerSons(),jouerMus(),setInterval(S1,60)')
r('fh=[0,2,4,6,7,9,11],xt=[','fh=[0,2,4,7,9],xt=[')   # gamme sans note qui frotte avec la musique
r('e.src="musique/"+k+".js"','e.src="musique/"+k+".js?v=2"')
r('r=Ee.createGain();g.gain.setValueAtTime(0,t)','r=Ee.createGain(),z=Ee.createGain();z.gain.value=0;z.connect(g);g.gain.setValueAtTime(0,t)')
r('x.connect(i?r:g);x.start(t,.25)','x.connect([g,r,z][i]);x.start(t,.25)')
r('sb_mA={k,g,r,s};','sb_mA={k,g,r,z,s};')
r('Ee.currentTime,e<.1?.9:.35)}}','Ee.currentTime,e<.1?.9:.35);let h=Ee.currentTime<sb_elan;sb_mA.z.gain.setTargetAtTime(Jh||h?1:e>.5?.35+e*.55:0,Ee.currentTime,Jh||h||e>.5?.25:1.1)}}')
r('function Qn(n,e,t,i){','function Qn(n,e,t,i){if(!Mt()||!i&&sb_note(n,e,t))return;')
r('ef=n=>{if(!Mt())return;','ef=n=>{if(!Mt()||sb_pose(n))return;')
r('tf=(n,e)=>{if(!Mt())return;','tf=(n,e)=>{if(!Mt()||sb_impact(n,e))return;')
r('Qn(jn(Math.min(e,9)-1+n),s,r),','Qn(jn(Math.min(e,9)-1+n),s,r);if(n%2===0&&sb_s("casse"+(n/2)%4,.26,.85+Math.min(n,20)*.035,t))return;')
r('Dc=()=>{if(!Mt())return;','Dc=()=>{if(!Mt())return;if(sb_s("fete",.95,sb_ton())){sb_s("gronde",.7);return}')
r('cf=n=>{if(!Mt())return;','cf=n=>{if(!Mt()||sb_s("montee",.6,.72/n))return;')
r('hf=()=>{if(!Mt())return;','hf=()=>{if(!Mt()||sb_s("glisse",.6,sb_ton()))return;')
r('sf=n=>{if(!Mt())return;','sf=n=>{if(!Mt()||sb_s("gemme",.5,sb_ton()*(1+n*.06),.15+n*.07))return;')
i=s.index('sn=n=>{if(X.r.vibre){if(navigator.vibrate)');j=s.index('},_m=0,kc=0;',i);s=s[:i]+'sb_sn0=0'+s[j+1:]
r('var sb_recu=null;',lire('src/vibre.js')+lire('src/vagues.js')+'var sb_recu=null;')
r('Pc(),sn("tic");let d=Q.b.slice();','Pc(),sn("tic");let d=Q.b.slice();')
r('tt.aura=fc(g,v)}','tt.aura=fc(g,v),sb_cran(g.length+v.length?3:1)}else f!==""||0')if 0 else r('tt.aura=fc(g,v)}','tt.aura=fc(g,v);sb_cran(g.length+v.length?3:1)}')
r('function wm(n){if(!cn||n.pointerId!==cn.id||!Q)return;','function wm(n){if(!cn||n.pointerId!==cn.id||!Q)return;sb_suivre(n.clientY);')
r('tt.i=e,tt.k=t.k,Tf="",','sb_finVague(),cn.doigt&&sb_tenir(e,n.clientY),tt.i=e,tt.k=t.k,Tf="",')
r('let e=cn;cn=null;let t=tt.ok','sb_lacher();let e=cn;cn=null;let t=tt.ok')
r('g.gain.linearRampToValueAtTime(1.15,','g.gain.linearRampToValueAtTime(1.4,')
# --- plus de spectacle dans les enchaînements
r('sn(o.n>2?"l3":o.n>1?"l2":"l1")},f*1e3);','sn(o.n>2?"l3":o.n>1||o.combo>4?"l2":"l1")},f*1e3);ln||sb_spectacle(i,o,a,c,(f+Math.min(.5,d.length*g))*1e3+330);')
r('function ym(n,e,t){let i=Q,','function ym(n,e,t){sb_finVague();let i=Q,')
r('function If(n,e=!0){','function If(n,e=!0){sb_finVague(!0);sb_vN=n.posees||0;')
r('function Ef(){','function Ef(){sb_finVague(!0);')
r('function Df(){if(!Q||Ni)return;','function Df(){if(!Q||Ni)return;sb_finVague();')
r('Yr("Fi\\xE8vre !",qt(0,3)[1],"#ffd23f"),sn("l3"),','Yr("Fi\\xE8vre !",qt(0,3)[1],"#ffd23f"),sb_envol(10),sn("l3"),')
# --- le mode Magie disparaît : menu, statistiques, missions, partie en cours
r('["magie","Magie","Pouvoirs, bombes et Fi\\xE8vre","#7a3cff"],','')
r('["classique","Classique"],["magie","Magie"],','["classique","Classique"],')
r('new li("magie",0)','new li("demo",0)',2)
i=s.index('am=[{id:"pouvoirs"');j=s.index('w1=[',i)
s=s[:i]+'am=[{id:"videe",t:n=>n>1?`Vide la grille enti\\xE8re, ${n} fois`:"Vide la grille enti\\xE8re",n:[1,2]},{id:"fievre",t:()=>"D\\xE9clenche une Fi\\xE8vre (combo \\xD78)",n:[1]}],'+s[j:]
r('Bn(Q.mode==="magie"?"fievre":"")','Bn("fievre")')
r('Bn("lignes",o.n),','Bn("lignes",o.n),o.vide&&Bn("videe"),')
r('var Sn=()=>{','var sb_net=()=>{if(X.mode==="magie")X.mode="classique";if(X.enCours&&X.enCours.mode==="magie")X.enCours=null;if(X.mis&&X.mis.l.some(m=>!w1.find(e=>e.id===m.id)))X.mis=null};sb_net();var Sn=()=>{')
r('{Object.assign(X,n,{r:{...X.r,...n.r}})},','{Object.assign(X,n,{r:{...X.r,...n.r}});sb_net()},')
r('joue(X)?Ui($r("classique")):Hc(1)','sb_joue(X)?Ui($r("classique")):Hc(1)',1) if s.count(')joue(X)?') else None
# --- mode Photo
r(',["defi","D\\xE9fi du jour",Po+',',["photo","Photo","Reconstruis ta photo en blocs","#7a3cff"],["defi","D\\xE9fi du jour",Po+')
r('["magie",{b:[[4,0,0],[7,1,0,2],[3,0,1,3],[6,1,1]]}]','["photo",{b:[[6,0,2],[6,1,2],[2,2,2],[6,0,1],[3,1,1],[6,2,1],[3,0,0],[3,1,0],[1,2,0]]}]')
r('F1=n=>n==="defi"','F1=n=>n==="photo"?(sb_pReste()?"En cours : tableau "+sb_pReste().t+" / "+sb_pReste().n:X.photos?X.photos+(X.photos>1?" photos reconstruites":" photo reconstruite"):"Choisis une image"):n==="defi"')
r('hm=n=>{Am(n)?','hm=n=>{n==="photo"?sb_photo():Am(n)?')
r('if(e==="jouer")hm(X.mode)','if(e==="ph")return sb_phAgir(t);if(e==="jouer")hm(X.mode)')
r('function Rm(n){requestAnimationFrame(Rm);let e=n-Af;Af=n;','function Rm(n){requestAnimationFrame(Rm);let e=n-Af;Af=n;if(sb_Pe){sb_pTick(Math.min(.05,e/1e3));return}')
r('var sb_recu=null;',lire('src/photo.js')+'var sb_recu=null;')
r('Hs=null,Q=n,ei=0','sb_Pe&&sb_pFermer(),Hs=null,Q=n,ei=0')
r('garder:Sn});','garder:Sn,cases:gn,F:()=>sb_F,mus:()=>sb_mA&&[sb_mA.k,sb_mA.s.length,sb_mA.z.gain.value],vague:sb_vague,vN:()=>sb_vN,get P(){return sb_P},get Pe(){return sb_Pe}});')
css=lire('src/base.css')+lire('src/compteur.css')+'#menu h1{height:min(25vh,50vw)}#menu h1 span{opacity:0}'+lire('src/interface.css')
import hashlib
js=lire('src/compteur.js')+s;v=hashlib.sha1((js+css).encode()).hexdigest()[:6]
for n,t in(('jeu.js',js.replace('SB_VERSION',v)),('jeu.css',css),('version.json','{"v":"%s"}'%v)):open(os.path.join(sortie,n),'w',encoding='utf-8').write(t)
import shutil
os.makedirs(os.path.join(sortie,'musique'),exist_ok=True)
for f in glob.glob(os.path.join(ici,'musique/*.js')):
    d=os.path.join(sortie,'musique',os.path.basename(f))
    if os.path.abspath(f)!=os.path.abspath(d):shutil.copy(f,d)
