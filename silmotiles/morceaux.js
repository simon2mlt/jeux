// Catalogue : titre, auteur, genre, vitesse naturelle (rangées/s), accompagnement, pochette.
// rt = rangées par temps, rm = rangées par mesure
{
const M=(id,t,a,g,v,rt,rm,o={})=>({id,t,a,g,v,rt,rm,ins:'piano',acc:'piano',nap:1,...(g==='rap'?{mx:1.45,nap:.55}:{}),...o});
const MORCEAUX=[
// rap : instrus originales, puis classiques en version trap ou drill
M('periph','Périph à 2 h','Instru originale, trap mélo','rap',4.73,2,8,{f:['#3d4fd6','#0c0b2a']}),
M('bitume','Bitume','Instru originale, drill','rap',4.8,2,8,{f:['#7d8aa8','#15161f']}),
M('vitres','Vitres teintées','Instru originale, guitare et afro','rap',3.47,2,8,{ins:'guitare',acc:'guitare',f:['#ff8f4a','#6b1236']}),
M('etage','Dernier étage','Instru originale, piano triste','rap',4.4,2,8,{f:['#6f7bff','#1c123f']}),
M('orfroid','Or froid','Instru originale, trap sombre','rap',5,2,8,{ins:'boite',f:['#ffd35c','#1b1408']}),
M('sirene','Gyrophare','Instru originale, drill','rap',4.87,2,8,{f:['#ff3b57','#0d2a8f']}),
M('ruelle','Ruelle','Instru originale, guitare trap','rap',4.6,2,8,{ins:'guitare',acc:'guitare',f:['#28c2a0','#0b2a33']}),
M('minuit','Minuit pile','Instru originale, trap rapide','rap',5,2,8,{f:['#b07bff','#1a0b3a']}),
M('moteur','Moteur chaud','Instru originale, drill','rap',4.93,2,8,{f:['#ff7a2e','#2a0a0a']}),
M('couronnes','Trois couronnes','Instru originale, trap','rap',4.8,2,8,{f:['#ffcf4a','#5a1a8a']}),
M('eliset','Élise, version trap','D’après Beethoven','rap',4.67,2,8,{f:['#ff4f8f','#200a1c']}),
M('lunet','Clair de lune, version trap','D’après Beethoven','rap',4,3,12,{ch:1,f:['#5a78ff','#07071c']}),
M('hivert','L’Hiver, version drill','D’après Vivaldi','rap',4.7,2,8,{f:['#8fdcff','#0a1c33']}),
M('griegt','Le Roi de la montagne, version drill','D’après Grieg','rap',4.8,2,8,{f:['#8fd05a','#0c1a14']}),
// piano
M('elise','La Lettre à Élise','Beethoven','cla',4.2,2,6,{f:['#ff9ec4','#c2306f']}),
M('lune','Sonate au clair de lune','Beethoven','cla',3.9,3,12,{ch:1,f:['#4c63d2','#12123f']}),
M('orage','Clair de lune, 3e mouvement','Beethoven','cla',7.4,4,16,{f:['#5a6cff','#0a0a2a']}),
M('path1','Pathétique, 1er mouvement','Beethoven','cla',6,2,8,{f:['#ff6a5a','#2a0d3a']}),
M('pathetique','Pathétique, 2e mouvement','Beethoven','cla',4.2,4,8,{f:['#ff8f7a','#6d1f4f']}),
M('path3','Pathétique, 3e mouvement','Beethoven','cla',5.4,2,8,{f:['#ffa04a','#8a1f4a']}),
M('sonate1','Sonate n° 1, finale','Beethoven','cla',7.6,3,12,{f:['#ff5a4a','#3a0a1a']}),
M('ballade','Ballade n° 1','Chopin','cla',6.6,2,8,{f:['#9fb4ff','#2a1a5a']}),
M('revol','Étude révolutionnaire','Chopin','cla',7,4,16,{f:['#ff4a4a','#4a0a1a']}),
M('fantaisie','Fantaisie-Impromptu','Chopin','cla',7,4,16,{f:['#c58bff','#3a1480']}),
M('minute','Valse minute','Chopin','cla',7,2,6,{f:['#ffd98a','#e0785a']}),
M('nocturne','Nocturne op. 9 n° 2','Chopin','cla',5.4,6,24,{f:['#7a86e8','#2a1f6b']}),
M('prel4','Prélude en mi mineur','Chopin','cla',4.4,4,16,{ch:1,f:['#8aa6c8','#2a3350']}),
M('prel16','Prélude n° 16','Chopin','cla',8,4,16,{f:['#ff9a3a','#a01a2a']}),
M('prel24','Prélude n° 24','Chopin','cla',6.2,6,12,{f:['#ff6a3a','#1a0f1a']}),
M('eolienne','Étude « Harpe éolienne »','Chopin','cla',6.6,6,24,{f:['#8ff0c8','#2a6fb0']}),
M('etude9','Étude op. 10 n° 9','Chopin','cla',6.2,6,12,{f:['#5f8f8a','#0f1f33']}),
M('rach3','Prélude en do dièse mineur','Rachmaninov','cla',5.4,3,12,{ch:1,f:['#b0b8d0','#1c1a2e']}),
M('rach5','Prélude en sol mineur','Rachmaninov','cla',6,4,16,{f:['#d05a4a','#1f1420']}),
M('clair','Clair de lune','Debussy','cla',5.6,6,18,{f:['#9fb8ff','#3b3fa8']}),
M('arabesque','Arabesque n° 1','Debussy','cla',5.6,3,12,{f:['#8ff0d8','#2a7fd0']}),
M('imp2','Impromptu n° 2','Schubert','cla',7.2,3,9,{f:['#8fd8ff','#2a4fc0']}),
M('imp3','Impromptu n° 3','Schubert','cla',5.4,3,12,{ch:1,f:['#ffc08a','#c0486a']}),
M('imp4','Impromptu n° 4','Schubert','cla',7,4,12,{f:['#ffb04a','#7a2a1a']}),
M('gnoss','Gnossienne n° 1','Satie','cla',5,4,16,{f:['#d9a6ff','#5a2a8f']}),
M('scria','Étude en do dièse mineur','Scriabine','cla',4.4,4,12,{f:['#c86a8a','#2a1030']}),
M('bach2','Prélude en do mineur','Bach','cla',6.6,4,16,{f:['#d8b06a','#4a2a1a']}),
M('prelude','Prélude en do majeur','Bach','cla',4.6,4,16,{f:['#9be8ff','#2f7fd6']}),
M('bach999','Petit prélude BWV 999','Bach','cla',5.6,4,12,{f:['#e8c88a','#7a4a2a']}),
M('toccata','Toccata et fugue','Bach','cla',6,4,16,{ch:1,f:['#7a4ad0','#120a24']}),
M('turque','Marche turque','Mozart','cla',6.4,4,8,{perc:'marche',nap:.6,f:['#ff6a4d','#8c1440']}),
M('k545','Sonate en do','Mozart','cla',4.6,2,8,{f:['#ffc9e3','#8e5bd0']}),
M('dies','Dies irae','Mozart, Requiem','cla',5.4,2,8,{ch:1,perc:'timbale',f:['#ff5a2a','#1a0808']}),
M('canon','Canon en ré','Pachelbel','cla',5.6,4,16,{f:['#ffd98a','#e07a5f']}),
M('hiver','L’Hiver','Vivaldi','cla',4.2,2,8,{f:['#d6f4ff','#3d7fc4']}),
M('largo','L’Hiver, au coin du feu','Vivaldi','cla',4.2,4,16,{acc:'pizz',f:['#ffb86b','#5a2350']}),
M('capr24','Caprice n° 24','Paganini','cla',6,4,8,{f:['#e04a5a','#2a0a14']}),
M('grieg','Dans l’antre du roi de la montagne','Grieg','cla',5.2,2,8,{perc:'timbale',nap:.6,f:['#7bbf6a','#1d3b3a']}),
M('romance','Jeux interdits','Romance anonyme','cla',4.5,3,9,{ins:'guitare',acc:'guitare',nap:.7,f:['#ffc27a','#a8432b']}),
M('recuerdos','Souvenirs de l’Alhambra','Tárrega','cla',8,8,24,{ins:'guitare',acc:'guitare',nap:.6,f:['#ff9a5a','#7a2a5a']}),
];
const DIFF=['Moyen','Difficile','Extrême','Extrêmement difficile'];
// --- pochettes : une scène à plat par morceau, posée sur un clavier
const E=(x,y,r,f='#fff',o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`,P=(d,f='#fff',o=1,s='')=>`<path d="${d}" fill="${f}" opacity="${o}" ${s}/>`,L=(d,c='#fff',w=3,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const et=(x,y,r,f='#ffe27a')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(d+'Z',f)};
const pts=(...a)=>a.map(([x,y,r=1])=>E(x,y,r,'#fff',.85)).join('');
const flocon=(x,y,r,c='#fff',w=2.4)=>{let d='';for(let i=0;i<6;i++){const a=i*Math.PI/3,cx=Math.cos(a),s=Math.sin(a);d+=`M${x} ${y}L${x+r*cx} ${y+r*s}`;for(const k of[.55,.8])for(const e of[-.6,.6])d+=`M${x+r*k*cx} ${y+r*k*s}L${x+r*k*cx+r*.26*Math.cos(a+e)} ${y+r*k*s+r*.26*Math.sin(a+e)}`}return L(d,c,w)};
const croissant=(x,y,r,f='#fff3c4')=>P(`M${x+r*.45} ${y-r*.9}A${r} ${r} 0 1 0 ${x+r*.9} ${y+r*.45}A${r*.82} ${r*.82} 0 1 1 ${x+r*.45} ${y-r*.9}Z`,f);
const sapin=(x,y,h,f)=>P(`M${x} ${y-h}L${x+h*.3} ${y-h*.55}H${x+h*.17}L${x+h*.42} ${y-h*.14}H${x+h*.07}V${y}H${x-h*.07}V${y-h*.14}H${x-h*.42}L${x-h*.17} ${y-h*.55}H${x-h*.3}Z`,f);
const vague=(y,a,f,o=1,p=0)=>{let d=`M-20 ${y}`;for(let x=-20;x<120;x+=25)d+=`q6.25 ${-a} 12.5 0t12.5 0`;return `<g transform="translate(${p})">${P(d+'V100H-20Z',f,o)}</g>`};
const cloche=(x,y,s,f,g)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0-20C13-20 15-8 16 4L21 13H-21L-16 4C-15-8-13-20 0-20Z',f)}${E(0,17,5,g)}${P('M-9-12C-5-17 0-17 2-17C-5-12-7-4-8 6H-12C-12 0-12-7-9-12Z','#fff',.45)}${E(0,-22,3.4,g)}</g>`;
const fen=(x,y,w,h,c,l,n)=>{let r=P(`M${x} ${y}h${w}v${h}h${-w}Z`,c);for(let i=0;i<n;i++)for(let j=0;j<Math.floor(h/9);j++)if((i*7+j*5+x)%3)r+=P(`M${x+3+i*(w-4)/n} ${y+4+j*9}h${(w-4)/n-3}v4h${3-(w-4)/n}Z`,l,.85);return r};
const casque=(x,y,r,c)=>L(`M${x-r} ${y+4}A${r} ${r} 0 0 1 ${x+r} ${y+4}`,c,5)+P(`M${x-r-7} ${y}h9v20h-9a4 4 0 0 1-4-4v-12a4 4 0 0 1 4-4ZM${x+r-2} ${y}h9a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-9Z`,c);
const barres=(c,o=.9)=>[14,26,18,34,22,40,28,36,16,24].map((h,i)=>P(`M${6+i*9} 82v${-h}h6v${h}Z`,c,o)).join('');
const lune2=(x,y,r)=>E(x,y,r*1.45,'#fff',.13)+E(x,y,r,'#fff3c4')+E(x-r*.35,y-r*.25,r*.2,'#e8d79a')+E(x+r*.3,y+r*.3,r*.15,'#e8d79a');
const S={
periph:()=>lune2(76,20,9)+fen(4,34,18,48,'#1c1c4a','#ffd23f',2)+fen(80,40,18,42,'#1c1c4a','#ffd23f',2)+fen(24,46,13,36,'#262660','#9fb8ff',2)+P('M40 40H60L88 82H12Z','#0b0b20')+L('M50 44v5M50 55v7M50 69v10','#ffd23f',2.6)+L('M36 50L18 80M40 50L28 80','#ff4d5e',2.4)+L('M64 50L82 80M60 50L72 80','#fff3c4',2.4),
bitume:()=>fen(6,30,24,52,'#262a3a','#ffb84a',3)+fen(34,16,22,66,'#1d2030','#ffd98a',3)+fen(60,38,20,44,'#2c3144','#ffb84a',2)+L('M88 82V26q0-8-9-8','#0c0d14',3.4)+E(78,19,4,'#ffe9a8')+P('M78 21L62 82H94Z','#ffe9a8',.22)+P('M0 76H100V84H0Z','#0c0d14'),
vitres:()=>E(50,30,17,'#ffd23f',.9)+P('M-4 58H104V84H-4Z','#2a0a1c')+P('M14 62q2-8 12-9l10-12q3-3 8-3h18q6 0 10 5l8 10q12 1 12 10v9H12Z','#0c0b14')+P('M38 44h12v10H30ZM54 44h9q4 0 6 3l5 7H54Z','#3b3f78')+E(30,72,8,'#1f1f2e')+E(30,72,3.6,'#c9cfe9')+E(74,72,8,'#1f1f2e')+E(74,72,3.6,'#c9cfe9')+P('M88 60h5v4h-5Z','#ff4d5e')+P('M12 62h5v4h-5Z','#fff3c4'),
etage:()=>pts([12,16],[26,30,1.4],[84,14,1.6],[90,40])+fen(32,10,36,72,'#15123a','#4a4f9a',3)+P('M48 18h9v7h-9Z','#ffd23f')+fen(8,50,18,32,'#201c50','#4a4f9a',2)+fen(74,44,20,38,'#201c50','#4a4f9a',2)+L('M50 10V0','#15123a',2.4)+E(50,0,2,'#ff4d5e'),
orfroid:()=>{let r='';for(let i=0;i<9;i++)r+=`<ellipse cx="${14+i*9}" cy="${18+Math.sin(i/8*Math.PI)*22}" rx="6" ry="4" fill="none" stroke="#ffd23f" stroke-width="3" transform="rotate(${(4-i)*-14} ${14+i*9} ${18+Math.sin(i/8*Math.PI)*22})"/>`;return r+P('M34 50H66L76 60L50 82L24 60Z','#dff6ff')+P('M34 50L42 60L50 50L58 60L66 50M24 60H76','none',1,'stroke="#5fb4ff" stroke-width="1.6"')+P('M42 60L50 82L58 60Z','#9fe0ff')},
sirene:()=>P('M50 40L-10 0V60ZM50 40L110 0V60Z','#fff',.22)+P('M32 66V48a18 18 0 0 1 36 0V66Z','#ff3b57')+P('M50 30a18 18 0 0 1 18 18V66H50Z','#3b7bff')+P('M24 66H76V76H24Z','#14101f')+L('M50 14V22M26 24L31 30M74 24L69 30','#fff',3.4),
ruelle:()=>{let r='';for(let j=0;j<6;j++)for(let i=0;i<6;i++)r+=P(`M${i*20-(j%2)*10} ${8+j*12}h18v10h-18Z`,'#0f4048',.75);return r+`<g transform="rotate(24 50 48)">${P('M50 80C37 80 32 72 35 65C37 60 40 59 40 54C39 48 43 44 50 44C57 44 61 48 60 54C60 59 63 60 65 65C68 72 63 80 50 80Z','#ffb04a')}${E(50,62,6,'#3a150b')}${P('M47.6 60V8H52.4V60Z','#3a150b')}${P('M46 9V0H54V9Z','#1a0a05')}</g>`+L('M10 70q14-12 22 0t20-2','#ff4fa8',4)},
minuit:()=>E(50,42,30,'#fff')+E(50,42,26,'#241046')+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return E(50+22*Math.sin(a),42-22*Math.cos(a),i%3?1.3:2.2)}).join('')+L('M50 42V22','#ffd23f',4)+L('M50 42V28','#ff4fa8',4)+E(50,42,3.4,'#ffd23f'),
moteur:()=>L('M18 62A34 34 0 1 1 82 62','#fff',7,.35)+L('M18 62A34 34 0 0 1 66 20','#ffd23f',7)+L('M66 20A34 34 0 0 1 82 62','#ff3b3b',7)+L('M50 54L70 30','#fff',5)+E(50,54,6.4,'#fff')+L('M38 72H62','#fff',4,.8),
couronnes:()=>[[26,40,.62],[74,40,.62],[50,48,1.05]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${P('M-26 18L-30-16L-13-1L0-26L13-1L30-16L26 18Z','#ffd23f')}${P('M-26 21H26V28H-26Z','#ffb01e')}${E(-30,-18,3.6,'#ff4fa8')}${E(0,-28,4,'#ff4fa8')}${E(30,-18,3.6,'#ff4fa8')}</g>`).join(''),
eliset:()=>barres('#ff4f8f',.4)+`<g transform="translate(0 4)">${L('M50 78V46','#1f8a5a',4)+E(50,32,17,'#ff5a8f')+P('M50 15C60 17 68 25 67 34C60 42 52 40 47 35C43 28 45 20 50 15Z','#ff86b0')+P('M34 28C42 23 50 28 52 35C52 43 46 48 40 46C34 42 32 35 34 28Z','#e02c6d')}</g>`+casque(50,30,23,'#fff'),
lunet:()=>barres('#5a78ff',.45)+lune2(50,38,18)+casque(50,34,24,'#fff')+pts([12,14],[88,18,1.6],[20,40]),
hivert:()=>barres('#8fdcff',.42)+flocon(50,38,25,'#fff',3.6)+pts([14,20,1.6],[86,14],[88,50,1.6]),
griegt:()=>P('M-6 82L26 26L44 54L60 16L106 82Z','#1c3a2c')+P('M30 82a20 24 0 0 1 40 0Z','#050a08')+P('M34 66h14v7a7 6 0 0 1-14 0ZM52 66h14v7a7 6 0 0 1-14 0ZM46 67h8v3h-8Z','#fff')+P('M38 56L36 42L45 49L50 38L55 49L64 42L62 56Z','#ffd23f'),
revol:()=>L('M26 84V12','#fff',4)+P('M28 14Q46 4 60 14T92 12L84 28L92 44Q74 54 60 44T28 46Z','#fff')+P('M28 25Q46 15 60 25T86 24L84 28L86 33Q74 42 60 33T28 35Z','#ff4a4a'),
rach5:()=>P('M22 40V68Q50 80 78 68V40Z','#ffd98a')+`<ellipse cx="50" cy="40" rx="28" ry="9" fill="#fff"/>`+L('M22 44L36 72L50 48L64 72L78 44','#a02a2a',2.6)+L('M34 36L10 12M66 36L90 12','#fff',4)+E(10,12,4)+E(90,12,4),
path1:()=>P('M50 74C20 54 20 26 38 24C46 23 50 30 50 34C50 30 54 23 62 24C80 26 80 54 50 74Z','#fff')+P('M54 22L42 44H52L46 64L64 38H54L60 24Z','#ff3b3b'),
path3:()=>P('M8 60C24 30 36 80 50 46C62 18 74 66 94 26V46C76 78 64 40 52 64C38 92 24 52 8 78Z','#fff')+E(78,18,8,'#ffe27a'),
sonate1:()=>P('M58 6L22 48H44L34 82L78 34H54L66 6Z','#ffe14a')+pts([14,20],[84,60,1.6],[20,70]),
ballade:()=>P('M18 82V44h8v-8h8v8h8V26l10-12l10 12V44h8v-8h8v8h8V82Z','#fff')+P('M46 82V66a6 6 0 0 1 12 0V82Z','#2a1a5a')+P('M49 34h6v9h-6ZM26 54h5v8h-5ZM71 54h5v8h-5Z','#2a1a5a')+L('M52 14V4l10 3l-10 3','#ff5a7a',2.4)+pts([10,16],[88,14,1.6]),
minute:()=>E(50,48,28,'#fff')+E(50,48,23,'#ffe9c8')+P('M45 12h10v8h-10Z','#fff')+L('M72 24L78 18','#fff',5)+P('M50 48V28A20 20 0 0 1 68 57Z','#ff7a5a')+L('M50 48L62 34','#5a2a1a',3.4)+E(50,48,3.6,'#5a2a1a'),
prel4:()=>L('M16 10L12 24M34 4L30 18M70 6L66 20M88 14L84 28M20 44L16 58M86 46L82 60','#cfe4ff',2.6)+P('M16 50a34 30 0 0 1 68 0q-6-6-11 0q-6-6-11.500 0q-6-6-11.500 0q-6-6-11.500 0q-6-6-11 0q-5-6-11.500 0Z','#fff')+L('M50 20V72q0 8-8 8t-8-6','#fff',3.600),
prel16:()=>P('M92 20C70 20 60 34 40 34C26 34 12 44 6 60C20 50 30 52 40 50C28 58 24 68 24 78C38 62 52 64 62 54C76 42 74 30 92 20Z','#ffe27a')+P('M80 28C64 32 56 42 44 44C36 46 30 50 26 56C40 50 52 54 60 48C70 42 72 34 80 28Z','#ff6a3a'),
prel24:()=>P('M-4 82L36 34H64L104 82Z','#3a1a24')+P('M36 34H64L58 46L52 38L46 50L42 40Z','#ff7a2e')+P('M50 34C40 24 48 16 44 4C58 10 62 22 56 34Z','#ffd23f')+E(30,18,3,'#ffb04a')+E(72,14,2.6,'#ffb04a')+E(66,26,2,'#ffe27a')+L('M50 46C48 58 56 64 54 80','#ff7a2e',4),
eolienne:()=>L('M30 78V18Q50 6 72 26L34 78Z','#fff',5)+L('M37 74V19M44 66V17M51 57V17M58 47V20M65 38V23','#fff',1.6,.85)+L('M78 44q8-6 14 0M76 56q10-7 18 0','#fff',2.4,.7),
etude9:()=>lune2(66,24,12)+[10,28,48,70,90].map((x,i)=>sapin(x,82,34+i%3*13,i%2?'#0c2430':'#143a44')).join(''),
rach3:()=>cloche(50,48,1.7,'#e8ecf8','#8a90b0')+L('M12 34q-6 14 0 28M88 34q6 14 0 28','#fff',3,.6),
imp2:()=>[0,1,2,3].map(i=>L(`M${-6} ${26+i*13}C20 ${6+i*13} 30 ${50+i*13} 52 ${28+i*13}S84 ${8+i*13} 106 ${28+i*13}`,'#fff',5,1-i*.2)).join(''),
imp3:()=>E(50,46,20,'#ffe9a8')+P('M-4 54H104V84H-4Z','#a03a5a')+[[50,59,44],[50,65,32],[50,71,38],[50,77,22]].map(([x,y,w])=>L(`M${x-w/2} ${y}H${x+w/2}`,'#ffe9a8',2.6,.85)).join('')+L('M20 24q5-5 9 0q5-5 9 0M66 16q4-4 7 0q4-4 7 0','#fff',2.4),
imp4:()=>[[26,28,1,-20,'#ffe27a'],[64,22,.8,30,'#fff'],[74,56,1.1,-40,'#ff7a3a'],[34,62,.9,50,'#ffc04a']].map(([x,y,k,r,c])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${P('M0-18C12-10 12 8 0 16C-12 8-12-10 0-18Z',c)}${L('M0-12V24M0-2L6-7M0-2L-6-7M0 6L6 1M0 6L-6 1','#7a2a1a',1.6)}</g>`).join(''),
scria:()=>E(50,40,29,'#fff',.18)+E(50,40,24,'#ffd0dc')+E(56,36,21,'#2a1030')+pts([14,16],[86,20,1.6],[20,62],[82,64]),
bach2:()=>{const e=(x,y,r,n,c)=>{let d='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n,q=i%2?r:r*1.24;d+=(i?'L':'M')+(x+q*Math.cos(a-.1)).toFixed(1)+' '+(y+q*Math.sin(a-.1)).toFixed(1)+'L'+(x+q*Math.cos(a+.1)).toFixed(1)+' '+(y+q*Math.sin(a+.1)).toFixed(1)}return P(d+'Z',c)+E(x,y,r*.42,'#4a2a1a')};return e(38,42,20,10,'#ffe9b8')+e(72,30,12,8,'#fff')+e(70,62,10,8,'#ffd08a')},
bach999:()=>P('M30 10H70V16H30ZM30 74H70V80H30Z','#fff')+P('M34 16H66C66 34 54 38 54 45C54 52 66 56 66 74H34C34 56 46 52 46 45C46 38 34 34 34 16Z','#fff',.55)+P('M38 26H62C60 34 52 37 50 44C48 37 40 34 38 26ZM36 74C37 64 46 60 50 54C54 60 63 64 64 74Z','#ffd23f'),
toccata:()=>[0,1,2,3,4,5,6].map(i=>{const h=[40,52,62,70,62,52,40][i],x=12+i*11.4;return P(`M${x} 82V${82-h}L${x+4} ${76-h}L${x+8} ${82-h}V82Z`,i%2?'#ffe27a':'#fff')+P(`M${x+2} ${98-h}h4v6h-4Z`,'#2a1450')}).join('')+P('M66 14q4-4 7 0q3-5 6 0q3-4 7 0q-5 2-7 7q-3-3-6 0q-2-5-7-7Z','#0a0512'),
dies:()=>P('M50 82C18 78 20 52 34 38C34 48 40 50 42 46C38 28 52 18 58 4C60 24 82 38 80 58C80 74 66 82 50 82Z','#ff5a1e')+P('M50 82C32 78 34 62 46 52C48 58 52 56 52 50C64 58 68 80 50 82Z','#ffe27a'),
capr24:()=>`<g transform="rotate(32 50 46)">${P('M50 82C36 82 33 72 37 64C40 59 40 55 37 50C34 42 40 36 50 36C60 36 66 42 63 50C60 55 60 59 63 64C67 72 64 82 50 82Z','#ffb06a')}${P('M48 40V-4H52V40Z','#1a0508')}${P('M46-4h8v-8h-8Z','#1a0508')}${L('M42 56q-3 4 0 8M58 56q3 4 0 8','#5a1a14',2)}${L('M49 70V0M51 70V0','#fff',.7)}</g>`+L('M12 66L82 20','#fff',3),
recuerdos:()=>P('M6 82V22H94V82Z','#ffd8a8')+[18,44,70].map(x=>P(`M${x-4} 82V48a10 13 0 1 1 20 0V82Z`,'#7a2a5a')+P(`M${x+2} 30l4-5l4 5l-4 5Z`,'#c0584a')).join('')+P('M2 16H98V24H2Z','#fff')+P('M6 74H94V82H6Z','#5fc4ff',.85),
canon:()=>[0,1,2].map(i=>P(`M${22+i*21} 78V${44-i*6}a7 7 0 0 1 14 0V78Z`,'#fffaf0',1-i*.0)+P(`M${29+i*21} ${36-i*6}C${22+i*21} ${28-i*6} ${27+i*21} ${22-i*6} ${29+i*21} ${15-i*6}C${31+i*21} ${22-i*6} ${36+i*21} ${28-i*6} ${29+i*21} ${36-i*6}Z`,'#ff7a2e')+E(29+i*21,31-i*6,2.6,'#ffe27a')+E(29+i*21,26-i*6,15,'#fff',.16)).join(''),
gnoss:()=>{let d='M50 44';for(let i=1;i<64;i++){const a=i*.42,r=i*.52;d+=`L${(50+r*Math.cos(a)).toFixed(1)} ${(44+r*Math.sin(a)).toFixed(1)}`}return L(d,'#fff',4,.9)+E(50,44,4,'#ffe27a')},
elise:()=>L('M50 80C49 66 52 58 50 46','#1f8a5a',4)+P('M50 66C60 54 72 56 76 60C70 68 58 70 50 66ZM50 74C40 64 30 66 26 70C32 77 42 78 50 74Z','#2fb574')+E(50,32,20,'#ff5a8f')+P('M50 12C62 14 71 24 70 35C62 44 52 42 46 36C42 28 44 18 50 12Z','#ff86b0')+P('M31 27C40 22 50 28 52 36C52 45 45 51 38 49C31 44 28 35 31 27Z','#e02c6d')+P('M44 27C50 22 58 26 58 32C57 38 50 40 46 36C43 33 42 30 44 27Z','#ffd0df')+L('M47 31q4-3 7 1t-4 4','#e02c6d',2),
lune:()=>pts([14,18],[24,36,1.4],[84,16],[90,40,1.4],[34,12])+E(54,32,21,'#fff',.14)+E(54,32,15,'#fff3c4')+E(49,28,3,'#e8d79a')+E(58,36,2.2,'#e8d79a')+P('M-4 58H104V82H-4Z','#1a2470')+[[54,61,26],[50,66,18],[57,71,24],[53,76,14]].map(([x,y,w])=>L(`M${x-w/2} ${y}H${x+w/2}`,'#fff3c4',2.4,.85)).join(''),
clair:()=>pts([20,20],[82,24,1.6],[12,44,1.4],[62,12])+croissant(48,34,19)+[[20,62,1],[66,58,1.15]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-18 10a9 9 0 0 1 3-17a13 13 0 0 1 24-3a10 10 0 0 1 8 20Z','#fff',.92)}</g>`).join('')+P('M-4 74H104V84H-4Z','#fff',.6),
romance:()=>`<g transform="rotate(38 50 46)">${P('M50 82C34 82 28 72 31 62C33 56 37 55 37 49C36 42 41 37 50 37C59 37 64 42 63 49C63 55 67 56 69 62C72 72 66 82 50 82Z','#d9772b')}${P('M50 78C38 78 33 70 35 63C38 57 41 56 41 49C41 44 45 41 50 41C55 41 59 44 59 49C59 56 62 57 65 63C67 70 62 78 50 78Z','#f2a14e')}${E(50,56,7,'#4a1c10')}${P('M47 56V6H53V56Z','#5a2413')}${P('M45 8V-3H55V8Z','#3a150b')}${L('M48.4 72V0M50 72V0M51.6 72V0','#fff',.7)}${P('M42 70H58V73H42Z','#3a150b')}</g>`,
nocturne:()=>pts([16,16,1.6],[30,30],[84,18,1.6],[74,34],[88,48])+P('M24 80V36a26 26 0 0 1 52 0V80Z','#ffe9a8')+P('M29 80V37a21 21 0 0 1 42 0V80Z','#2c2f8f')+croissant(56,38,8)+pts([40,34],[42,56],[60,62])+L('M50 16V80M29 52H71','#ffe9a8',3)+P('M18 80C22 60 24 40 20 26H12V80Z','#ff8fa8')+P('M82 80C78 60 76 40 80 26H88V80Z','#ff8fa8'),
prelude:()=>[...Array(6)].map((_,i)=>P(`M${10+i*14} 80V${68-i*9}h14V80Z`,i%2?'#ffffff':'#d8f2ff')).join('')+[[24,56],[38,47],[52,38],[66,29],[80,20]].map(([x,y])=>E(x,y,4.6,'#12286e')+L(`M${x+4} ${y}V${y-14}`,'#12286e',2.2)).join(''),
largo:()=>P('M10 82V20H90V82H76V42a26 22 0 0 0-52 0V82Z','#7a3b3f')+P('M4 24V16H96V24Z','#a85a4a')+P('M24 82V44a26 22 0 0 1 52 0V82Z','#2a0f26')+P('M50 80C30 78 34 60 42 52C42 58 46 58 46 54C44 44 52 36 56 30C56 42 68 48 68 64C68 74 60 80 50 80Z','#ff7a2e')+P('M50 80C40 78 42 68 48 62C50 66 52 62 53 56C60 62 62 78 50 80Z','#ffe27a'),
pathetique:()=>P('M50 10C64 32 74 42 74 56a24 22 0 0 1-48 0C26 42 36 32 50 10Z','#fff')+P('M50 22C60 38 68 46 68 56a18 17 0 0 1-36 0C32 46 40 38 50 22Z','#ff6a7a')+L('M38 58a12 11 0 0 0 9 11','#fff',3.4),
k545:()=>P('M30 34C26 20 38 10 50 10C62 10 74 20 70 34Z','#fff')+E(30,38,7)+E(70,38,7)+E(29,50,6)+E(71,50,6)+P('M36 28H64V50Q62 62 50 62Q38 62 36 50Z','#ffdcc4')+P('M35 32Q42 22 50 24Q58 22 65 32V24Q50 14 35 24Z','#f0ecff')+E(44,41,2,'#3a1a4a')+E(56,41,2,'#3a1a4a')+L('M45 51q5 4 10 0','#c2306f',2.4)+P('M28 82Q30 64 50 64Q70 64 72 82Z','#c2306f')+P('M44 64H56L52 78H48Z','#fff'),
grieg:()=>P('M-6 82L26 26L44 54L60 16L106 82Z','#2a5a4a')+P('M60 16L48 45L55 40L60 48L66 39L74 45Z','#f2fff0')+P('M34 82a18 20 0 0 1 36 0Z','#0c1c1c')+E(46,72,2.6,'#ffd23f')+E(58,72,2.6,'#ffd23f')+P('M40 60L38 48L46 54L52 45L58 54L66 48L64 60Z','#ffd23f'),
arabesque:()=>L('M8 66C24 20 44 84 54 42C60 16 82 20 78 40C75 54 58 50 64 38','#fff',5)+L('M10 78C30 44 48 90 66 60C74 48 86 54 90 62','#dffcf4',3,.75)+E(66,36,3.4,'#ffe27a')+E(22,24,3,'#fff',.8)+E(34,14,2,'#fff',.8),
hiver:()=>flocon(50,42,30,'#fff',3.4)+flocon(16,20,9,'#fff',1.8)+flocon(86,66,8,'#fff',1.8)+pts([84,14,2],[14,62,1.8],[30,74]),
turque:()=>croissant(42,38,22,'#ffe27a')+et(66,30,10,'#fff')+P('M18 82V72Q50 62 82 72V82Z','#5a0d30')+L('M20 74L34 81L50 68L66 81L80 74','#ffe27a',2.4),
fantaisie:()=>E(66,30,13,'#ffe9ff')+P('M66 43L10 76L55 20Z','#fff',.3)+P('M60 40L18 70L56 28Z','#fff',.45)+pts([20,18,1.6],[86,58,1.8],[36,12],[82,14],[14,40])+et(66,30,8,'#c58bff'),
orage:()=>P('M-4 60H104V82H-4Z','#141a5a')+vague(62,6,'#2c3bb0',1)+vague(71,6,'#1a2380',1,-7)+P('M10 34a13 13 0 0 1 12-17a19 19 0 0 1 36-2a14 14 0 0 1 26 8a10 10 0 0 1 2 19H18a9 9 0 0 1-8-8Z','#8a96ff')+P('M54 38L38 60H49L43 80L66 52H54L62 38Z','#ffe14a'),
};
const clavier=()=>{let s='<g>'+P('M0 82H100V100H0Z','#1a1030',.35);for(let i=0;i<7;i++)s+=`<rect x="${i*14.5-.4}" y="84" width="13.6" height="20" rx="2" fill="#fff"/>`;for(const i of[1,2,4,5,6])s+=`<rect x="${i*14.5-4.6}" y="83" width="8" height="10" rx="1.6" fill="#14101f"/>`;return s+'</g>'};
// Chaque pochette devient une seule image, mise en mémoire une fois : les listes défilent mieux que des dessins vectoriels à refaire.
const IMG={};
const scene=m=>m.perso?E(50,42,31,'#14101f')+E(50,42,24,'#fff',.08)+E(50,42,17,'#fff',.08)+E(50,42,11,m.f[0])+E(50,42,2.6,'#fff')+L('M27 30A26 26 0 0 1 39 19','#fff',2,.5):S[m.id]();
const pochette=(m,nu)=>{const k=m.id+(nu?'!':'');const u=IMG[k]||(IMG[k]='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">${nu?'':`<defs><linearGradient id="f" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="${m.f[0]}"/><stop offset="1" stop-color="${m.f[1]}"/></linearGradient></defs><rect width="100" height="100" fill="url(#f)"/>`}${scene(m)}${nu?'':clavier()}</svg>`));return `<img class="poch" src="${u}" alt="" decoding="async" loading="lazy" draggable="false">`};
// --- accompagnement joué par l'horloge : cordes, chœur, percussions
function Fond(m){
  const LU=Charte.lire(m.id),A=LU.A,B=LU.B,rows=PARTITIONS[m.id].r;let ia=0,rp=0,lap=0;
  const f={aller(r){lap=Math.floor(r/rows);const x=r-lap*rows;ia=A.findIndex(a=>a.b>x+.01);if(ia<0)ia=0;f.ia=ia;f.repris=x>A[ia].a+.05?x:null;rp=Math.ceil(r*2-.001)},
  // joue tout ce qui tombe avant la rangée r1 ; h(r) donne l'instant, vit la vitesse, st le palier 0-6
  avancer(r1,h,vit,st,g=1){
    for(let k=0;k<20;k++){const a=A[ia];let d=lap*rows+a.a;if(f.repris!=null)d=lap*rows+f.repris;if(d>=r1)break;const fin=lap*rows+a.b,dur=(fin-d)/vit,t=h(d),v=.4*m.nap*g*(st?1.15:.85);
      for(const p of a.v)Son.nappe('cordes',p,t,dur,v);
      if(st>=1)Son.nappe('cordes',36+a.r,t,dur,.42*m.nap*g);
      if(m.ch&&st>=1||st>=3)for(const p of a.v.slice(0,2))Son.nappe('choeur',p+(st>=3?0:0),t,dur,.26*g*(m.ch?1.2:1));
      f.repris=null;if(++ia>=A.length){ia=0;lap++}}
    for(;rp/2<r1;rp++){const r=rp/2,t=h(r),x=((r%rows)+rows)%rows,b=(x%m.rm)/m.rt,un=x%m.rm===0,pl=Number.isInteger(b),de=Number.isInteger(b*2),n=m.rm/m.rt;
      if(B){if(r>=0)for(const q of B[rp%(rows*2)]||[])Son.perc(q[0],h(lap*rows+q[2]),q[1]*g*(q[0]==='b8'?.42:q[0]==='k8'?.6:.8),q[3],q[4]/vit,q[5]);continue}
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
