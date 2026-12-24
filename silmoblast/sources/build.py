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
r('um=[3,5,8,10,15],C1=["","","Super","\\xC9norme","Monstrueux","L\\xE9gendaire","Silmo !!"];','''um=[3,5,8,10,15],C1=["","","Super !","Strike !","Amazing !","\\xC9norme !","Silmoblast !"],cC=["","","super","strike","amazing","enorme","silmoblast"],
cT=["","","#ffb800","#ff4a1c","#ff1a9c","#7d2cf5","#1597ff"],cH=["","","#fff8c0","#ffe04a","#ffd0f4","#f1d2ff","#e8ffff"],
mP=["Encha\\xEEnement !","En feu !","Incredible !","Unstoppable !","L\\xE9gendaire !"],mC=["enchainement","enfeu","incredible","unstoppable","legendaire"],mT=["#ff7600","#ff2424","#ff1a9c","#7d2cf5","#1597ff"],mH=["#fff36b","#ffe04a","#ffd0f4","#f1d2ff","#e8ffff"],
Cri=(n,e,c,h)=>{let i=Math.min(58,(Xs-44)/n.length*1.24);qs(`<div class="cri" style="top:${e}px;font-size:${i}px;--c:${c};--h:${h}">${[...n].map((s,r)=>s===" "?" ":`<span data-l="${s}" style="--i:${r}"><b>${s}</b></span>`).join("")}</div>`,1500)};''')
r('setTimeout(()=>Yr(C1[Math.min(6,o.n)],y,xt[Xc(fs)].pal[s.k%7]),100+f*1e3)','setTimeout(()=>{let z=Math.min(6,o.n);Cri(C1[z],y,cT[z],cH[z]),crier(cC[z],0,1+Math.min(.12,(o.combo-1)*.012))},100+f*1e3)')
r('mf(o.combo),Yr("\\xD7"+o.combo,qt(0,o.n>1?-.6:1.6)[1],["#ffd23f","#ff9d2e","#ff5ea8","#b98cff","#5ff0ff"][um.indexOf(o.combo)])','mf(o.combo);let z=um.indexOf(o.combo);Cri(mP[z],qt(0,o.n>1?-.6:1.6)[1],mT[z],mH[z]),crier(mC[z])')
open(os.path.join(sortie,'jeu.js'),'w',encoding='utf-8').write(lire('src/compteur.js')+s)
open(os.path.join(sortie,'jeu.css'),'w',encoding='utf-8').write(lire('src/base.css')+lire('src/compteur.css')+'#menu h1{height:min(25vh,50vw)}#menu h1 span{opacity:0}')
