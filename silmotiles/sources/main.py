# Arrangements écrits à la main (airs du domaine public), temps en noires
import re
S={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def h(s):
    m=re.match(r'([A-G])([#b]?)(-?\d)',s);return S[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def mel(txt,t=0):
    out=[]
    for x in txt.replace('|',' ').split():
        n,d=x.split(':');d=float(d)
        if n!='r':
            for k in n.split('+'):out.append((t,h(k),d*.96,90))
        t+=d
    return out,t
AC={'G':('G2','D3','G3','B3'),'C':('C3','G3','C4','E4'),'D7':('D3','A3','C4','F#4'),'A7':('A2','E3','G3','C#4'),'G/D':('D3','G3','B3','D4'),'D':('D3','A3','D4','F#4'),'A':('A2','E3','A3','C#4'),
'Am':('A2','E3','A3','C4'),'E':('E2','E3','G#3','B3'),'Dm':('D3','A3','D4','F4'),'Cc':('C3','G3','C4','E4'),
'Gm':('G2','D3','G3','Bb3'),'Gm/F':('F2','D3','G3','Bb3'),'Eb':('Eb2','Bb2','Eb3','G3'),'Gm/D':('D2','D3','G3','Bb3'),'Cm':('C3','G3','C4','Eb4'),'Gm/Bb':('Bb2','G3','Bb3','D4'),'Dg':('D3','A3','D4','F#4'),'Bb/F':('F2','D3','F3','Bb3'),'Bb/D':('D3','F3','Bb3','D4')}
def lh(ch,t,style):
    b=[h(x) for x in AC[ch]];o=[]
    if style=='tenu':o=[(0,b[0],2,60),(0,b[2],2,55),(2,b[1],2,55),(2,b[3],2,52)]
    if style=='alberti':
        o=[(i*.5,b[k],.5,58 if i%4==0 else 46) for i,k in enumerate((0,1,2,3,2,1,2,1))]
    if style=='pompe':
        o=[(0,b[0],1,66),(1,b[2],.6,50),(1,b[3],.6,50),(2,b[1],1,60),(3,b[2],.6,50),(3,b[3],.6,50)]
    if style=='octaves':
        o=[(i*.5,b[0]+(12 if i%2 else 0),.5,62 if i%2==0 else 50) for i in range(8)]
    if style=='octaves+':
        o=[(i*.5,b[0]+(12 if i%2 else 0),.5,62 if i%2==0 else 50) for i in range(8)]+[(1,b[2],.5,46),(1,b[3],.5,46),(3,b[2],.5,46),(3,b[3],.5,46)]
    if style=='valse':
        o=[(0,b[0],3,64),(0,b[1],3,52)]
    if style=='perle':
        o=[(0,b[0],3,64),(.5,b[1],2.5,48),(1,b[2],2,48),(1.5,b[3],1.5,50),(2,b[2],1,46),(2.5,b[1],.5,46)]
    return [(t+a,p,d*.97,v) for a,p,d,v in o]
def octave(m):
    return m+[(t,p+12,d,64) for t,p,d,v in m if p<84]
def ode():
    A="F#4:1 F#4:1 G4:1 A4:1 | A4:1 G4:1 F#4:1 E4:1 | D4:1 D4:1 E4:1 F#4:1 | "
    a1=A+"F#4:1.5 E4:.5 E4:2 |";a2=A+"E4:1.5 D4:.5 D4:2 |"
    B="E4:1 E4:1 F#4:1 D4:1 | E4:1 F#4:.5 G4:.5 F#4:1 D4:1 | E4:1 F#4:.5 G4:.5 F#4:1 E4:1 | D4:1 E4:1 A3:2 |"
    ca=['D','A7','D','A','D','A7','D','D'];cb=['A','D','A7','A']+ca[4:]
    R=[];L=[];t=0
    def bloc(txt,ch,st,oc=0,up=0):
        nonlocal t,R,L
        m,f=mel(txt,t)
        if up:m=[(a,p+up,d,v) for a,p,d,v in m]
        R+=octave(m) if oc else m
        for i,c in enumerate(ch):L+=lh(c,t+i*4,st)
        t=f
    bloc(a1+a2,ca,'tenu',0,12);bloc(B+a2,cb,'alberti',0,12);bloc(a1+a2,ca,'alberti',1);bloc(B+a2,cb,'alberti',1)
    return R,L,[32,64,128]
def vent():
    V="D4:1 B4:1 A4:1 G4:1|D4:3 D4:.5 D4:.5|D4:1 B4:1 A4:1 G4:1|E4:4|E4:1 C5:1 B4:1 A4:1|F#4:4|D5:1 D5:1 C5:1 A4:1|B4:4|D4:1 B4:1 A4:1 G4:1|D4:4|D4:1 B4:1 A4:1 G4:1|E4:3 E4:1|E4:1 C5:1 B4:1 A4:1|D5:1 D5:1 D5:1 D5:1|E5:1 D5:1 C5:1 A4:1|G4:2 D5:2|"
    c="B4:1 B4:1 B4:2|B4:1 B4:1 B4:2|B4:1 D5:1 G4:1.5 A4:.5|B4:4|C5:1 C5:1 C5:1.5 C5:.5|C5:1 B4:1 B4:1 B4:.5 B4:.5|"
    C=c+"B4:1 A4:1 A4:1 B4:1|A4:2 D5:2|"+c+"D5:1 D5:1 C5:1 A4:1|G4:4|"
    cv='G G G C C D D7 G G G G C C G/D D7 G'.split();cc='G G G G C G A7 D7 G G G G C G D7 G'.split()
    R=[];L=[];t=0
    for txt,ch,o in((V,cv,0),(C,cc,0),(V,cv,1),(C,cc,1)):
        m,f=mel(txt,t);R+=octave(m) if o else m
        for i,x in enumerate(ch):L+=lh(x,t+i*4,'pompe')
        t=f
    return R,L,[64,128,256]
def koro():
    A="E5:1 B4:.5 C5:.5 D5:1 C5:.5 B4:.5|A4:1 A4:.5 C5:.5 E5:1 D5:.5 C5:.5|B4:1.5 C5:.5 D5:1 E5:1|C5:1 A4:1 A4:2|r:.5 D5:1 F5:.5 A5:1 G5:.5 F5:.5|E5:1.5 C5:.5 E5:1 D5:.5 C5:.5|B4:1 B4:.5 C5:.5 D5:1 E5:1|C5:1 A4:1 A4:2|"
    B="E5:2 C5:2|D5:2 B4:2|C5:2 A4:2|G#4:2 B4:2|E5:2 C5:2|D5:2 B4:2|C5:1 E5:1 A5:2|G#5:4|"
    ca='E Am E Am Dm Cc E Am'.split();cb='Am E Am E Am E Am E'.split()
    R=[];L=[];t=0
    for txt,ch,st,o in((A,ca,'octaves',0),(B,cb,'octaves+',0),(A,ca,'octaves+',1),(B,cb,'octaves+',1),(A,ca,'octaves+',0),(A,ca,'octaves+',1)):
        m,f=mel(txt,t);R+=octave(m) if o else m
        for i,x in enumerate(ch):L+=lh(x,t+i*4,st)
        t=f
    return R,L,[64,128,192]
def carol():
    o=lambda a,b,c:f"{a}:1 {b}:.5 {a}:.5 {c}:1|"
    X=o('Bb4','A4','G4');Y=o('D5','C5','Bb4');Z="A4:1 G4:.5 A4:.5 F#4:1|";W="D5:1 C5:.5 D5:.5 A4:1|"
    c1='Gm Gm/F Eb Gm/D Cm Gm/Bb Eb Dg'.split();c2='Gm Bb/F Eb Gm/D Gm Bb/F Eb Dg'.split()
    M="G5:1 G5:.5 F5:.5 Eb5:1|D5:1 D5:.5 C5:.5 Bb4:1|C5:1 C5:.5 D5:.5 Eb5:1|D5:3|G5:1 G5:.5 F5:.5 Eb5:1|D5:1 D5:.5 C5:.5 Bb4:1|D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 C5:.5|Bb4:3|"
    cm='Eb Bb/D Cm Dg Eb Bb/D Dg Gm'.split()
    R=[];L=[];t=0
    def b(txt,ch,st,oc=0):
        nonlocal t,R,L
        m,f=mel(txt,t);R+=octave(m) if oc else m
        for i,x in enumerate(ch):
            if x:L+=lh(x,t+i*3,st)
        t=f
    b(X*4,[None]*4,'valse');b(X*4,['Gm','Gm/F','Eb','Gm/D'],'valse');b(X*7+Z,c1,'perle');b(Y*7+W,c2,'perle');p1=t
    b(M,cm,'perle');b(X*7+Z,c1,'perle',1);p2=t
    b(Y*7+W,c2,'perle',1);b(M,cm,'perle',1);b(X*7+Z,c1,'perle',1);b(X*4,['Gm','Gm/F','Eb','Gm'],'valse')
    return R,L,[p1,p2,t]
