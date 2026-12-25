// Catalogue : titre, auteur, difficulté, vitesse de départ (rangées/s), accompagnement, pochette.
// rt = rangées par temps, rm = rangées par mesure
{
const M=(id,t,a,D,v,rt,rm,o={})=>({id,t,a,D,v,rt,rm,ins:'piano',acc:'piano',nap:1,...o});
const MORCEAUX=[
M('ode','Ode à la joie','Beethoven',0,3.4,2,8,{f:['#ffb02e','#ff5a3c']}),
M('vent','Vive le vent','Jingle Bells, Pierpont',0,3.4,1,4,{perc:'grelots',noel:1,f:['#ff4d5e','#a3123f']}),
M('nacht','Douce nuit','Gruber',0,3,2,6,{noel:1,ch:1,f:['#2b3f9e','#0d1340']}),
M('canon','Canon en ré','Pachelbel',0,3.2,2,8,{f:['#ffd98a','#e07a5f']}),
M('gymno','Gymnopédie n° 1','Satie',0,2.8,2,6,{f:['#a8c7ff','#5b6fd8']}),
M('danube','Le Beau Danube bleu','Johann Strauss',0,3.1,1,3,{perc:'valse',f:['#5fd0ff','#1450c8']}),
M('gnoss','Gnossienne n° 1','Satie',0,2.8,2,8,{f:['#d9a6ff','#5a2a8f']}),
M('green','Greensleeves','Air anglais',0,3.7,2,6,{ins:'harpe',f:['#8fe08a','#1c7a53']}),
M('pavane','Pavane','Fauré',0,3.1,2,8,{ch:1,f:['#7fe3d0','#16698a']}),
M('elise','La Lettre à Élise','Beethoven',1,4.2,2,6,{f:['#ff9ec4','#c2306f']}),
M('lune','Sonate au clair de lune','Beethoven',1,3.7,3,12,{ch:1,f:['#4c63d2','#12123f']}),
M('clair','Clair de lune','Debussy',1,3.3,3,9,{f:['#9fb8ff','#3b3fa8']}),
M('romance','Jeux interdits','Romance anonyme',1,4.3,3,9,{ins:'guitare',acc:'guitare',nap:.7,f:['#ffc27a','#a8432b']}),
M('nocturne','Nocturne op. 9 n° 2','Chopin',1,3,3,12,{f:['#7a86e8','#2a1f6b']}),
M('menuet','Menuet en sol','Petzold',1,4,2,6,{f:['#ffe08a','#d98a2b']}),
M('prelude','Prélude en do','Bach',1,4.3,4,16,{f:['#9be8ff','#2f7fd6']}),
M('brahms','Valse op. 39 n° 15','Brahms',1,3.9,2,6,{f:['#ffb3a7','#b83b5e']}),
M('largo','L’Hiver, au coin du feu','Vivaldi',1,4,4,16,{acc:'pizz',f:['#ffb86b','#5a2350']}),
M('pathetique','Sonate Pathétique','Beethoven',1,3.9,4,8,{f:['#ff8f7a','#6d1f4f']}),
M('carol','Carol of the Bells','Leontovytch',2,5.2,2,6,{perc:'cloches',noel:1,ch:1,f:['#3fae8b','#0c3f4a']}),
M('entertainer','The Entertainer','Scott Joplin',2,4.9,4,8,{perc:'balai',nap:.5,f:['#ffd15c','#c4472d']}),
M('koro','Korobeïniki','Air russe',2,5,2,8,{perc:'electro',nap:.7,f:['#36d6ff','#6a2be0']}),
M('k545','Sonate en do','Mozart',2,4.6,2,8,{f:['#ffc9e3','#8e5bd0']}),
M('grieg','Dans l’antre du roi de la montagne','Grieg',2,5.2,2,8,{perc:'timbale',nap:.6,f:['#7bbf6a','#1d3b3a']}),
M('arabesque','Arabesque n° 1','Debussy',2,5.4,3,12,{f:['#8ff0d8','#2a7fd0']}),
M('hiver','L’Hiver','Vivaldi',2,3.9,2,8,{f:['#d6f4ff','#3d7fc4']}),
M('turque','Marche turque','Mozart',3,6,4,8,{perc:'marche',nap:.6,f:['#ff6a4d','#8c1440']}),
M('fantaisie','Fantaisie-Impromptu','Chopin',3,6.3,4,16,{f:['#c58bff','#3a1480']}),
M('orage','Clair de lune, 3e mouvement','Beethoven',3,6.5,4,16,{f:['#5a6cff','#0a0a2a']}),
];
const DIFF=['Facile','Normal','Difficile','Expert'];
// --- pochettes : une scène à plat par morceau, posée sur un clavier
const E=(x,y,r,f='#fff',o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`,P=(d,f='#fff',o=1,s='')=>`<path d="${d}" fill="${f}" opacity="${o}" ${s}/>`,L=(d,c='#fff',w=3,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const et=(x,y,r,f='#ffe27a')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f)};
const pts=(...a)=>a.map(([x,y,r=1])=>E(x,y,r,'#fff',.85)).join('');
const flocon=(x,y,r,c='#fff',w=2.4)=>{let d='';for(let i=0;i<6;i++){const a=i*Math.PI/3,cx=Math.cos(a),s=Math.sin(a);d+=`M${x} ${y}L${x+r*cx} ${y+r*s}`;for(const k of[.55,.8])for(const e of[-.6,.6])d+=`M${x+r*k*cx} ${y+r*k*s}L${x+r*k*cx+r*.26*Math.cos(a+e)} ${y+r*k*s+r*.26*Math.sin(a+e)}`}return L(d,c,w)};
const croissant=(x,y,r,f='#fff3c4')=>P(`M${x+r*.45} ${y-r*.9}A${r} ${r} 0 1 0 ${x+r*.9} ${y+r*.45}A${r*.82} ${r*.82} 0 1 1 ${x+r*.45} ${y-r*.9}Z`,f);
const sapin=(x,y,h,f)=>P(`M${x} ${y-h}L${x+h*.3} ${y-h*.55}H${x+h*.17}L${x+h*.42} ${y-h*.14}H${x+h*.07}V${y}H${x-h*.07}V${y-h*.14}H${x-h*.42}L${x-h*.17} ${y-h*.55}H${x-h*.3}Z`,f);
const vague=(y,a,f,o=1,p=0)=>{let d=`M-20 ${y}`;for(let x=-20;x<120;x+=25)d+=`q6.25 ${-a} 12.5 0t12.5 0`;return `<g transform="translate(${p})">${P(d+'V100H-20Z',f,o)}</g>`};
const cloche=(x,y,s,f,g)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0-20C13-20 15-8 16 4L21 13H-21L-16 4C-15-8-13-20 0-20Z',f)}${E(0,17,5,g)}${P('M-9-12C-5-17 0-17 2-17C-5-12-7-4-8 6H-12C-12 0-12-7-9-12Z','#fff',.45)}${E(0,-22,3.4,g)}</g>`;
const S={
ode:()=>{let r='';for(let i=0;i<12;i++){const a=i*Math.PI/6;r+=P(`M50 44L${50+70*Math.cos(a-.12)} ${44+70*Math.sin(a-.12)}L${50+70*Math.cos(a+.12)} ${44+70*Math.sin(a+.12)}Z`,'#fff',.22)}return r+E(50,44,23,'#fff1b0')+E(50,44,17,'#ffd23f')+L('M41 42q3-4 6 0M53 42q3-4 6 0M41 48q9 9 18 0','#a3430f',2.6)},
vent:()=>pts([14,16,1.6],[80,12,2],[30,30],[88,40,1.6],[10,50,2],[68,26],[52,10,1.4])+cloche(38,46,1,'#ffd23f','#c47a00')+cloche(64,50,.86,'#ffe27a','#c47a00')+P('M50 24C40 12 26 18 32 27C38 32 46 28 50 25C54 28 62 32 68 27C74 18 60 12 50 24Z','#1f9d63')+E(50,25,4,'#fff'),
nacht:()=>pts([12,14],[28,24,1.4],[84,30],[70,10,1.4],[92,14],[8,40])+et(56,20,9)+P('M56 22L47 62H65Z','#ffe27a',.18)+P('M-4 82V62Q24 50 50 62T104 58V82Z','#e9f0ff')+sapin(16,66,30,'#1c5c5a')+sapin(86,64,26,'#237069')+P('M38 66V52L50 41L62 52V66Z','#7a3b2e')+P('M34 54L50 38L66 54L62 56L50 45L38 56Z','#fff')+P('M46 66V57H54V66Z','#ffd23f'),
canon:()=>[0,1,2].map(i=>P(`M${22+i*21} 78V${44-i*6}a7 7 0 0 1 14 0V78Z`,'#fffaf0',1-i*.0)+P(`M${29+i*21} ${36-i*6}C${22+i*21} ${28-i*6} ${27+i*21} ${22-i*6} ${29+i*21} ${15-i*6}C${31+i*21} ${22-i*6} ${36+i*21} ${28-i*6} ${29+i*21} ${36-i*6}Z`,'#ff7a2e')+E(29+i*21,31-i*6,2.6,'#ffe27a')+E(29+i*21,26-i*6,15,'#fff',.16)).join(''),
gymno:()=>E(50,42,27,'#fff',.25)+E(50,42,18,'#fff',.35)+P('M22 78V74H78V78ZM26 74V70H74V74Z','#eef3ff')+[32,46,60].map(x=>P(`M${x} 70V36h8V70Z`,'#fff')+L(`M${x+2.6} 38V69M${x+5.4} 38V69`,'#8fa2e6',1)).join('')+P('M26 36V31H74V36ZM30 31L50 18L70 31Z','#fff'),
danube:()=>E(74,24,10,'#fff6c9')+P('M-4 58L16 34L30 48L46 28L70 52L84 42L104 60V82H-4Z','#2a6fd0',.75)+vague(56,7,'#bff0ff',.9)+vague(65,7,'#5fc4ff',1,-7)+vague(74,6,'#1f7fe6',1,-2)+P('M36 50q8 9 26 8q7-1 8-8q-3 2-7 1q2-9-4-12q-4-1-5 2q4 0 4 4q-1 6-10 5q-7-3-12 0Z','#fff'),
gnoss:()=>{let d='M50 44';for(let i=1;i<64;i++){const a=i*.42,r=i*.52;d+=`L${(50+r*Math.cos(a)).toFixed(1)} ${(44+r*Math.sin(a)).toFixed(1)}`}return L(d,'#fff',4,.9)+E(50,44,4,'#ffe27a')},
green:()=>P('M-4 80V66Q30 54 60 66T104 62V80Z','#1a6a45')+P('M50 70C22 62 22 26 50 12C78 26 78 62 50 70Z','#eafbe0')+L('M50 72V22M50 58L36 48M50 58L64 48M50 46L38 37M50 46L62 37M50 35L43 29M50 35L57 29','#2f9a5f',2.6),
pavane:()=>[-52,-26,0,26,52].map(a=>`<g transform="rotate(${a} 50 80)">${P('M50 74C40 50 40 28 50 14C60 28 60 50 50 74Z','#2fd0b0')}${E(50,27,7,'#ffd23f')}${E(50,28,4.6,'#1a4fc0')}${E(50,29,2,'#0b1238')}</g>`).join('')+P('M44 80C44 62 47 52 50 46C53 52 56 62 56 80Z','#0f4aa8')+E(50,46,5,'#0f4aa8')+P('M54 45L60 47L54 48Z','#ffd23f')+E(51.5,45,1,'#fff'),
elise:()=>L('M50 80C49 66 52 58 50 46','#1f8a5a',4)+P('M50 66C60 54 72 56 76 60C70 68 58 70 50 66ZM50 74C40 64 30 66 26 70C32 77 42 78 50 74Z','#2fb574')+E(50,32,20,'#ff5a8f')+P('M50 12C62 14 71 24 70 35C62 44 52 42 46 36C42 28 44 18 50 12Z','#ff86b0')+P('M31 27C40 22 50 28 52 36C52 45 45 51 38 49C31 44 28 35 31 27Z','#e02c6d')+P('M44 27C50 22 58 26 58 32C57 38 50 40 46 36C43 33 42 30 44 27Z','#ffd0df')+L('M47 31q4-3 7 1t-4 4','#e02c6d',2),
lune:()=>pts([14,18],[24,36,1.4],[84,16],[90,40,1.4],[34,12])+E(54,32,21,'#fff',.14)+E(54,32,15,'#fff3c4')+E(49,28,3,'#e8d79a')+E(58,36,2.2,'#e8d79a')+P('M-4 58H104V82H-4Z','#1a2470')+[[54,61,26],[50,66,18],[57,71,24],[53,76,14]].map(([x,y,w])=>L(`M${x-w/2} ${y}H${x+w/2}`,'#fff3c4',2.4,.85)).join(''),
clair:()=>pts([20,20],[82,24,1.6],[12,44,1.4],[62,12])+croissant(48,34,19)+[[20,62,1],[66,58,1.15]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-18 10a9 9 0 0 1 3-17a13 13 0 0 1 24-3a10 10 0 0 1 8 20Z','#fff',.92)}</g>`).join('')+P('M-4 74H104V84H-4Z','#fff',.6),
romance:()=>`<g transform="rotate(38 50 46)">${P('M50 82C34 82 28 72 31 62C33 56 37 55 37 49C36 42 41 37 50 37C59 37 64 42 63 49C63 55 67 56 69 62C72 72 66 82 50 82Z','#d9772b')}${P('M50 78C38 78 33 70 35 63C38 57 41 56 41 49C41 44 45 41 50 41C55 41 59 44 59 49C59 56 62 57 65 63C67 70 62 78 50 78Z','#f2a14e')}${E(50,56,7,'#4a1c10')}${P('M47 56V6H53V56Z','#5a2413')}${P('M45 8V-3H55V8Z','#3a150b')}${L('M48.4 72V0M50 72V0M51.6 72V0','#fff',.7)}${P('M42 70H58V73H42Z','#3a150b')}</g>`,
nocturne:()=>pts([16,16,1.6],[30,30],[84,18,1.6],[74,34],[88,48])+P('M24 80V36a26 26 0 0 1 52 0V80Z','#ffe9a8')+P('M29 80V37a21 21 0 0 1 42 0V80Z','#2c2f8f')+croissant(56,38,8)+pts([40,34],[42,56],[60,62])+L('M50 16V80M29 52H71','#ffe9a8',3)+P('M18 80C22 60 24 40 20 26H12V80Z','#ff8fa8')+P('M82 80C78 60 76 40 80 26H88V80Z','#ff8fa8'),
menuet:()=>[...Array(9)].map((_,i)=>`<g transform="rotate(${-60+i*15} 50 72)">${P('M50 72L43 20Q50 14 57 20Z',i%2?'#fff6df':'#ff8a5c')}</g>`).join('')+E(50,72,5,'#a3430f')+[...Array(9)].map((_,i)=>{const a=(-60+i*15)*Math.PI/180;return E(50+47*Math.sin(a),72-47*Math.cos(a),2.4,'#d9427a')}).join(''),
prelude:()=>[...Array(6)].map((_,i)=>P(`M${10+i*14} 80V${68-i*9}h14V80Z`,i%2?'#ffffff':'#d8f2ff')).join('')+[[24,56],[38,47],[52,38],[66,29],[80,20]].map(([x,y])=>E(x,y,4.6,'#12286e')+L(`M${x+4} ${y}V${y-14}`,'#12286e',2.2)).join(''),
brahms:()=>P('M50 74C20 54 20 26 38 24C46 23 50 30 50 34C50 30 54 23 62 24C80 26 80 54 50 74Z','#fff')+P('M50 64C31 50 31 34 41 33C47 32 50 38 50 42C50 38 53 32 59 33C69 34 69 50 50 64Z','#ff5a7a'),
largo:()=>P('M10 82V20H90V82H76V42a26 22 0 0 0-52 0V82Z','#7a3b3f')+P('M4 24V16H96V24Z','#a85a4a')+P('M24 82V44a26 22 0 0 1 52 0V82Z','#2a0f26')+P('M50 80C30 78 34 60 42 52C42 58 46 58 46 54C44 44 52 36 56 30C56 42 68 48 68 64C68 74 60 80 50 80Z','#ff7a2e')+P('M50 80C40 78 42 68 48 62C50 66 52 62 53 56C60 62 62 78 50 80Z','#ffe27a'),
pathetique:()=>P('M50 10C64 32 74 42 74 56a24 22 0 0 1-48 0C26 42 36 32 50 10Z','#fff')+P('M50 22C60 38 68 46 68 56a18 17 0 0 1-36 0C32 46 40 38 50 22Z','#ff6a7a')+L('M38 58a12 11 0 0 0 9 11','#fff',3.4),
carol:()=>pts([12,18,1.6],[88,16,2],[8,54,1.4],[92,60,1.6],[50,8])+cloche(26,40,.72,'#ffd23f','#c47a00')+cloche(50,48,1.12,'#ffe27a','#c47a00')+cloche(76,40,.72,'#ffd23f','#c47a00')+L('M8 16Q50 34 92 16','#eafff4',2.4),
entertainer:()=>P('M28 62V26Q50 20 72 26V62Z','#1d1424')+P('M14 62Q50 74 86 62Q88 70 50 74Q12 70 14 62Z','#1d1424')+P('M28 52Q50 58 72 52V61Q50 67 28 61Z','#ff4d5e')+P('M34 28V48','#fff')+L('M34 30V46','#fff',3,.4)+et(80,22,6)+et(18,30,4.5),
koro:()=>P('M34 82V52H66V82Z','#fff')+P('M32 52H68V48H32Z','#ffd23f')+P('M50 8C54 20 72 26 68 42C66 48 34 48 32 42C28 26 46 20 50 8Z','#ff4fa8')+L('M41 46C34 34 46 26 50 10M59 46C66 34 54 26 50 10','#ffd23f',3)+E(50,8,3,'#ffd23f')+P('M44 82V66a6 6 0 0 1 12 0V82Z','#3a1480')+P('M12 82V62H26V82ZM74 82V62H88V82Z','#e9d8ff')+P('M19 40C22 48 30 52 27 60H11C8 52 16 48 19 40ZM81 40C84 48 92 52 89 60H73C70 52 78 48 81 40Z','#36d6ff'),
k545:()=>P('M30 34C26 20 38 10 50 10C62 10 74 20 70 34Z','#fff')+E(30,38,7)+E(70,38,7)+E(29,50,6)+E(71,50,6)+P('M36 28H64V50Q62 62 50 62Q38 62 36 50Z','#ffdcc4')+P('M35 32Q42 22 50 24Q58 22 65 32V24Q50 14 35 24Z','#f0ecff')+E(44,41,2,'#3a1a4a')+E(56,41,2,'#3a1a4a')+L('M45 51q5 4 10 0','#c2306f',2.4)+P('M28 82Q30 64 50 64Q70 64 72 82Z','#c2306f')+P('M44 64H56L52 78H48Z','#fff'),
grieg:()=>P('M-6 82L26 26L44 54L60 16L106 82Z','#2a5a4a')+P('M60 16L48 45L55 40L60 48L66 39L74 45Z','#f2fff0')+P('M34 82a18 20 0 0 1 36 0Z','#0c1c1c')+E(46,72,2.6,'#ffd23f')+E(58,72,2.6,'#ffd23f')+P('M40 60L38 48L46 54L52 45L58 54L66 48L64 60Z','#ffd23f'),
arabesque:()=>L('M8 66C24 20 44 84 54 42C60 16 82 20 78 40C75 54 58 50 64 38','#fff',5)+L('M10 78C30 44 48 90 66 60C74 48 86 54 90 62','#dffcf4',3,.75)+E(66,36,3.4,'#ffe27a')+E(22,24,3,'#fff',.8)+E(34,14,2,'#fff',.8),
hiver:()=>flocon(50,42,30,'#fff',3.4)+flocon(16,20,9,'#fff',1.8)+flocon(86,66,8,'#fff',1.8)+pts([84,14,2],[14,62,1.8],[30,74]),
turque:()=>croissant(42,38,22,'#ffe27a')+et(66,30,10,'#fff')+P('M18 82V72Q50 62 82 72V82Z','#5a0d30')+L('M20 74L34 81L50 68L66 81L80 74','#ffe27a',2.4),
fantaisie:()=>E(66,30,13,'#ffe9ff')+P('M66 43L10 76L55 20Z','#fff',.3)+P('M60 40L18 70L56 28Z','#fff',.45)+pts([20,18,1.6],[86,58,1.8],[36,12],[82,14],[14,40])+et(66,30,8,'#c58bff'),
orage:()=>P('M-4 60H104V82H-4Z','#141a5a')+vague(62,6,'#2c3bb0',1)+vague(71,6,'#1a2380',1,-7)+P('M10 34a13 13 0 0 1 12-17a19 19 0 0 1 36-2a14 14 0 0 1 26 8a10 10 0 0 1 2 19H18a9 9 0 0 1-8-8Z','#8a96ff')+P('M54 38L38 60H49L43 80L66 52H54L62 38Z','#ffe14a'),
};
const clavier=()=>{let s='<g>'+P('M0 82H100V100H0Z','#1a1030',.35);for(let i=0;i<7;i++)s+=`<rect x="${i*14.5-.4}" y="84" width="13.6" height="20" rx="2" fill="#fff"/>`;for(const i of[1,2,4,5,6])s+=`<rect x="${i*14.5-4.6}" y="83" width="8" height="10" rx="1.6" fill="#14101f"/>`;return s+'</g>'};
const pochette=m=>m.perso?`<svg class="poch" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:linear-gradient(160deg,${m.f[0]},${m.f[1]})">${E(50,42,31,'#14101f')+E(50,42,24,'#fff',.08)+E(50,42,17,'#fff',.08)+E(50,42,11,m.f[0])+E(50,42,2.6,'#fff')+L('M27 30A26 26 0 0 1 39 19','#fff',2,.5)}${clavier()}</svg>`:`<svg class="poch" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:linear-gradient(160deg,${m.f[0]},${m.f[1]})">${(S[m.id]||S.ode)()}${clavier()}</svg>`;
// --- accompagnement joué par l'horloge : cordes, chœur, percussions
function Fond(m){
  const A=Charte.lire(m.id).A,rows=PARTITIONS[m.id].r;let ia=0,rp=0,lap=0;
  const f={aller(r){lap=Math.floor(r/rows);const x=r-lap*rows;ia=A.findIndex(a=>a.b>x+.01);if(ia<0)ia=0;f.ia=ia;f.repris=x>A[ia].a+.05?x:null;rp=Math.ceil(r*2-.001)},
  // joue tout ce qui tombe avant la rangée r1 ; h(r) donne l'instant, vit la vitesse, st le palier 0-6
  avancer(r1,h,vit,st,g=1){
    for(let k=0;k<20;k++){const a=A[ia];let d=lap*rows+a.a;if(f.repris!=null)d=lap*rows+f.repris;if(d>=r1)break;const fin=lap*rows+a.b,dur=(fin-d)/vit,t=h(d),v=.4*m.nap*g*(st?1.15:.85);
      for(const p of a.v)Son.nappe('cordes',p,t,dur,v);
      if(st>=1)Son.nappe('cordes',36+a.r,t,dur,.42*m.nap*g);
      if(m.ch&&st>=1||st>=3)for(const p of a.v.slice(0,2))Son.nappe('choeur',p+(st>=3?0:0),t,dur,.26*g*(m.ch?1.2:1));
      f.repris=null;if(++ia>=A.length){ia=0;lap++}}
    for(;rp/2<r1;rp++){const r=rp/2,t=h(r),x=((r%rows)+rows)%rows,b=(x%m.rm)/m.rt,un=x%m.rm===0,pl=Number.isInteger(b),de=Number.isInteger(b*2),n=m.rm/m.rt;
      if(m.tamb&&r>=0){for(const q of m.tamb[rp%(rows*2)]||[])Son.perc(q[0],h(lap*rows+q[2]),q[1]);continue}
      if(!m.perc||r<0)continue;
      switch(m.perc){
      case'grelots':if(pl)Son.perc('grelots',t,un?.8:.5);else if(de&&st)Son.perc('grelots',t,.28);if(st&&pl&&b%2===0)Son.perc('gc',t,.5);break;
      case'cloches':if(st&&pl)Son.perc('grelots',t,un?.5:.28);if(st>=2&&un)Son.perc('timbale',t,.7,43);break;
      case'valse':if(st&&pl&&!un)Son.perc('triangle',t,.8);if(st>=2&&un)Son.perc('gc',t,.32);break;
      case'balai':if(pl)Son.perc('balai',t,1);else if(de)Son.perc('ch',t,.5);if(st&&un)Son.perc('gc',t,.4);break;
      case'electro':if(pl)Son.perc('gc',t,.8);if(de&&!pl)Son.perc('ch',t,1);if(st&&pl&&b%2===1)Son.perc('cc',t,.8);break;
      case'marche':if(st&&un){Son.perc('gc',t,.6);Son.perc('cymbale',t,.22)}else if(st&&pl)Son.perc('triangle',t,.7);break;
      case'timbale':{const a=A.find(a=>x>=a.a&&x<a.b);if(pl&&(st||b%2===0))Son.perc('timbale',t,un?.8:.45,36+(a?a.r:0)%12);if(st>=2&&un)Son.perc('cymbale',t,.3);break}
      }}
  }};f.aller(0);return f}
window.MORCEAUX=MORCEAUX;window.DIFF=DIFF;window.pochette=pochette;window.Fond=Fond;window.parId=id=>MORCEAUX.find(m=>m.id===id)||(window.PERSO||[]).find(m=>m.id===id);
}
