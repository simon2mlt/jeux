# Instrus rap originales et versions trap/drill de classiques. Temps en noires, mesure à 4 temps.
import re
from main import h,mel as _mel
def mel(txt,t=0,v=90):
    out=[]
    for x in txt.replace('|',' ').split():
        n,_,d=x.partition(':');d=float(d or .5)
        if n!='r':
            for k in n.split('+'):out.append((t,h(k),d*.95,v))
        t+=d
    return out,t
PC={'C':0,'C#':1,'Db':1,'D':2,'Eb':3,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'Ab':8,'A':9,'Bb':10,'B':11}
def ch(n):
    m=re.match(r'([A-G][#b]?)(m?)$',n);r=PC[m[1]];b=36+r if r>=4 else 48+r   # E2..Eb3
    return b,3 if m[2] else 4
def lh(ac,t0,st):
    o=[]
    for i,c in enumerate(ac):
        b,q=ch(c);t=t0+i*4
        if st=='tenu':L=[(0,b,3.8,58),(0,b+7,3.8,46),(.5,b+12,3.3,46),(1,b+12+q,2.8,44)]
        elif st=='arp':L=[(k*.5,b+x,.9,56 if k==0 else 44) for k,x in enumerate((0,7,12,12+q,19,12+q,12,7))]
        elif st=='coup':L=[(a,b+x,d,54) for a,d in((0,1.4),(1.5,1.4),(3,.9)) for x in(0,7,12+q)]
        elif st=='grat':L=[(a,b+x,.45,v) for a,v in((0,58),(1,44),(1.5,50),(2.5,46),(3,50),(3.5,42)) for x in(7,12,12+q)]+[(0,b,1.4,64),(1.5,b,1.4,56),(3,b,.9,56)]
        else:L=[]
        o+=[(t+a,p,d,v) for a,p,d,v in L]
    return o
# batteries : (instrument, force, temps, hauteur, durée, glissé)
def batterie(ac,t0,style,n0=0,plein=2):
    B=[]
    for i,c in enumerate(ac):
        t=t0+i*4;r=ch(c)[0]%12;p=r+24 if r>=4 else r+36;j=(n0+i)%4;a=lambda k,v,x,*z:B.append((k,v,t+x,*z))
        if style=='trap':
            if plein:
                for x,d in(((0,1.3),(1.5,1.2),(2.75,1.1)) if j%2==0 else ((0,1.3),(1.75,.7),(2.5,1.3))):a('k8',.95,x);a('b8',.9,x,p,d,0)
                if j==3:a('b8',.75,3.5,p+7,.5,-7)
                a('cl',.9,2)
                if j==3:a('sn',.4,3.75)
            else:
                a('b8',.6,0,p,2.6,0)
            for k in range(8):a('hh',.7 if k%2==0 else .45,k*.5)
            if plein:
                if j==1:[a('hh',.35+.1*k,3+k*.125) for k in range(1,8)]
                if j==3:[a('hh',.4,1.5+k/6) for k in range(3)]
                if j in(0,2):a('hh',.4,.25);a('hh',.4,3.25)
                a('ho',.5,3.5) if j==2 else None
        if style=='drill':
            if plein:
                for x,d,g in((0,1.2,0),(1.75,.7,0),(2.5,.9,12 if j==1 else -5 if j==3 else 0)):a('k8',.9,x);a('b8',.95,x,p,d,g)
                a('sn',.85,2 if j%2==0 else 2);a('sn',.8,3.5 if j%2 else 3.25);a('cl',.5,2)
            else:a('b8',.6,0,p,2.4,0)
            for x in(0,.75,1.5,2,2.75,3.5):a('hh',.7,x)
            if plein and j%2:[a('hh',.4,1+k/6) for k in range(1,3)];[a('hh',.45,3+k/6) for k in range(1,3)]
        if style=='lent':     # battue ternaire, pour les arpèges en triolets
            for x,d in((0,1.5),(2.667,1.2)):a('k8',.9,x);a('b8',.9,x,p,d,0)
            if j%2:a('k8',.6,1.667)
            a('cl',.85,1);a('cl',.85,3)
            for k in range(12):a('hh',.62 if k%3==0 else .36,k/3)
            if j==3:[a('hh',.4,3.333+k/9) for k in range(1,6)]
        if style=='afro':
            for x in(0,1,2,3):a('k8',.8 if plein else .5,x)
            if plein:
                for x in(.75,1.5,2.75,3.5):a('sn',.42 if x in(.75,2.75) else .6,x)
                for x,d in((0,.7),(1.5,.45),(2,.7),(3.5,.4)):a('b8',.8,x,p,d,0)
            else:a('b8',.55,0,p,1.6,0)
            for k in range(8):a('hh',.3 if k%2==0 else .55,k*.5)
    return B
def octv(m,d=12):return m+[(t,p+d,x,56) for t,p,x,v in m if p+d<97]
def morceau(A,B,C,pa,pb,pc,style,la='tenu',lb='tenu',lc='arp',D=None,dec=0):
    """cinq blocs de 8 mesures : intro, couplet, refrain, pont, refrain final"""
    R=[];L=[];T=[]
    for i,(x,p,l,pl,oc) in enumerate(((A,pa,la,-1,0),(B,pb,lb,2,0),(C,pc,lc,2,0),(D or A,pa,la,0,0),(C,pc,lc,2,1))):
        t=i*32;m,f=mel(x,t);assert abs(f-t-32)<1e-6,(i,f-t)
        if dec:m=[(a,q+dec,d,v) for a,q,d,v in m]
        R+=octv(m) if oc else m;L+=[(a,q+dec,d,v) for a,q,d,v in lh(p,t,l)]
        pp=p if not dec else None
        if pl==-1:T+=batterie(p[4:],t+16,style,0,0)
        elif pl==0:T+=batterie(p[:6],t,style,0,0)
        else:T+=batterie(p,t,style,0,pl)
    return R,L,[64,128,160],T
P={}
p1='Dm Bb F C Dm Bb Gm A'.split()
P['periph']=lambda:morceau("D5 A4 F4 A4 D5 E5 F5 E5|D5 Bb4 F4 Bb4 D5 F5 E5 D5|C5 A4 F4 A4 C5 D5 C5 A4|G4 C5 E5 D5 C5 G4 E4 G4|D5 A4 F4 A4 D5 E5 F5 A5|Bb5 F5 D5 F5 Bb4 D5 F5 D5|D5 Bb4 G4 Bb4 D5 E5 F5 G5|E5 C#5 A4 C#5 E5 G5 A5:1|",
"D5:1.5 F5:1.5 E5:1|D5:1.5 Bb4:1.5 C5:1|A4:1.5 C5:1.5 F5:1|E5:1.5 D5 C5:1 G4:1|D5:1.5 F5:1.5 A5:1|Bb5:1.5 A5 F5:1 D5:1|G5:1.5 F5 E5:1 D5:1|C#5:1 E5:1 A5:2|",
"A5 A5 F5 D5:1 D5 E5 F5|D5:1.5 F5 G5 F5:1 D5|C5 F5 A5:1 G5 F5 G5:1|E5:1.5 G5 E5 D5 C5:1|A5 A5 F5 D5:1 D5 E5 F5|Bb5:1 A5 F5:1 D5 F5:1|G5 Bb5 A5 G5:1 F5 E5:1|A5:1 G5 F5 E5:1 C#5:1|",p1,p1,p1,'trap')
p2='Cm G Ab G Cm Fm Ab G'.split()
P['bitume']=lambda:morceau("C5 Eb5 G5 Eb5 C5 D5 Eb5 G5|B4 D5 G5 D5 F5 Eb5 D5 B4|C5 Eb5 Ab5 Eb5 C5 Eb5 Ab5:1|B4 D5 G5 F5 Eb5 D5 B4:1|C5 Eb5 G5 Eb5 C6:1 G5:1|Ab5 F5 C5 F5 Ab5 G5 F5:1|Eb5 C5 Ab4 C5 Eb5 F5 G5:1|D5 B4 G4 B4 D5:1 G4:1|",
"G5:1.5 Eb5:1.5 C5:1|D5:1.5 Eb5 B4:2|Ab5:1.5 G5:1.5 Eb5:1|D5:1 B4:1 G4:2|C5:1.5 G5:1.5 Eb5:1|F5:1.5 G5 Ab5:1 F5:1|Eb5:1.5 C5:1.5 Ab4:1|G4:1 B4:1 D5:1 F5:1|",
"C6 B5 C6 G5:1 Eb5 G5:1|B5 A5 B5 G5 F5 D5 B4:1|Ab5 G5 Ab5 Eb5:1 C5 Eb5:1|G5 F5 D5 B4:1 D5 G5:1|C6 B5 C6 G5:1 Eb5 G5:1|Ab5 G5 F5 C5:1 F5 Ab5:1|C6 Ab5 Eb5 C5:1 Eb5 Ab5:1|G5 F5 Eb5 D5 B4:1 G4:1|",p2,p2,p2,'drill',lb='coup')
p3='Em C G D Em C Am B'.split()
P['vitres']=lambda:morceau("E4 G4 B4 E5 D5 B4 G4 B4|E4 G4 C5 E5 D5 C5 G4 C5|D4 G4 B4 D5 G5 D5 B4 G4|F#4 A4 D5 F#5 E5 D5 A4 F#4|E4 G4 B4 E5 G5 E5 B4 G4|E4 G4 C5 E5 G5 E5 C5 G4|E4 A4 C5 E5 A5 E5 C5 A4|F#4 B4 D#5 F#5 B5:1 F#5:1|",
"B4:1 E5 G5:1 F#5 E5:1|E5:1 C5 E5:1 D5 C5:1|D5:1 B4 D5:1 C5 B4:1|A4:1 D5 F#5:1 E5 D5:1|B4:1 E5 G5:1 A5 G5:1|G5:1 E5 C5:1 D5 E5:1|C5:1 E5 A5:1 G5 E5:1|F#5:1 D#5 B4:1 D#5 F#5:1|",
"G5 G5 F#5 E5:1 B4 E5:1|G5 G5 F#5 E5:1 D5 C5:1|B4 D5 G5 B5:1 A5 G5:1|F#5 F#5 E5 D5:1 A4 D5:1|G5 G5 F#5 E5:1 B4 E5:1|E5 G5 C6 B5:1 G5 E5:1|A5 A5 G5 E5:1 C5 E5:1|D#5 F#5 B5:1 A5 F#5 D#5:1|",p3,p3,p3,'afro',la='tenu',lb='grat',lc='grat')
p4='Gm Eb Bb F Gm Eb Cm D'.split()
P['etage']=lambda:morceau("G4:1 Bb4 D5 G5:2|G4:1 Bb4 Eb5 G5:1 F5:1|F4:1 Bb4 D5 F5:2|A4:1 C5 F5 A5:1 G5:1|G4:1 Bb4 D5 Bb5:2|Bb5:1 G5 Eb5 Bb4:1 C5:1|Eb5:1 D5 C5 G4:1 C5:1|D5:1 C5 Bb4 A4:1 F#4:1|",
"D5 Bb4 G4 Bb4 D5 Eb5 D5 Bb4|Eb5 Bb4 G4 Bb4 Eb5 F5 Eb5 Bb4|D5 Bb4 F4 Bb4 D5 F5 D5 Bb4|C5 A4 F4 A4 C5 D5 C5 A4|D5 Bb4 G4 Bb4 D5 G5 F5 D5|Eb5 Bb4 G4 Bb4 Eb5 G5 F5 Eb5|Eb5 C5 G4 C5 Eb5 G5 F5 Eb5|D5 A4 F#4 A4 D5 F#5 A5:1|",
"D5 D5 G5:1 F5 D5 F5:1|Eb5 Eb5 G5:1 F5 Eb5 D5:1|D5 D5 F5:1 Bb5 A5 F5:1|C5 C5 F5:1 G5 F5 C5:1|D5 D5 G5:1 Bb5 A5 G5:1|G5 F5 Eb5:1 G5 Bb5 G5:1|Eb5 D5 C5:1 Eb5 G5 C6:1|Bb5 A5 F#5:1 D5 F#5 A5:1|",p4,p4,p4,'trap')
p5='F#m F#m D C# F#m Bm D C#'.split()
P['orfroid']=lambda:morceau("F#5 C#5 A5 C#5 G#5 C#5 F#5 C#5|F#5 C#5 A5 C#5 B5 C#5 A5 C#5|F#5 D5 A5 D5 G#5 D5 F#5 D5|F5 C#5 G#5 C#5 F5 C#5 B5 G#5|F#5 C#5 A5 C#5 C#6 C#5 A5 C#5|F#5 B4 D5 F#5 B5 A5 F#5 D5|A5 F#5 D5 F#5 A5 B5 A5 F#5|G#5 F5 C#5 F5 G#5:1 C#6:1|",
"C#6:1.5 A5:1.5 F#5:1|G#5:1 A5 G#5 F#5:1 C#5:1|D5:1.5 F#5:1.5 A5:1|G#5:1 F5:1 C#5:2|F#5:1.5 A5:1.5 C#6:1|D6:1 C#6 B5 A5:1 F#5:1|A5:1.5 F#5:1.5 D5:1|C#5:1 F5:1 G#5:1 B5:1|",
"C#6 C#6 A5 F#5 A5:1 C#6 B5|A5:1 G#5 F#5 G#5 A5 F#5:1|D6 D6 A5 F#5 A5:1 B5 A5|G#5:1 F5 G#5 C#6 B5 G#5:1|C#6 C#6 A5 F#5 A5:1 C#6 E6|D6:1 C#6 B5 F#5 B5 D6:1|A5 F#5 D5 F#5 A5 D6 C#6 A5|G#5 B5 C#6 G#5 F5 G#5 C#5:1|",p5,p5,p5,'trap',lc='tenu')
p6='Am F C G Am F Dm E'.split()
P['sirene']=lambda:morceau("A4:1 C5 E5 A5:1 G5 E5|F5:1 E5 C5 A4:1 C5:1|E5:1 G5 E5 C5:1 E5:1|D5:1 B4 D5 G5:1 F5 D5|A4:1 C5 E5 A5:1 B5 C6|C6:1 A5 F5 C5:1 F5:1|D5:1 F5 A5 D6:1 C6 A5|B5:1 G#5 E5 B4:1 E5:1|",
"E5 E5 r E5 C5 D5 E5:1|F5 F5 r E5 C5 A4 C5:1|G5 G5 r E5 G5 E5 C5:1|D5 D5 r B4 D5 G5 F5 D5|E5 E5 r E5 A5 G5 E5:1|F5 F5 r A5 C6 A5 F5:1|A5 A5 r F5 D5 F5 A5:1|G#5 G#5 r B5 G#5 E5 B4:1|",
"A5 G5 E5 A5 G5 E5 C5 E5|A5 F5 C5 A5 F5 C5 A4 C5|G5 E5 C5 G5 E5 C5 G4 C5|B5 G5 D5 B5 G5 D5 B4 D5|C6 A5 E5 C6 A5 E5 C5 E5|C6 A5 F5 C6 A5 F5 C5 F5|D6 A5 F5 D6 A5 F5 D5 F5|B5 G#5 E5 B5 D6 B5 G#5 E5|",p6,p6,p6,'drill',lb='coup')
p7='Bm G D A Bm G Em F#'.split()
P['ruelle']=lambda:morceau("B4 D5 F#5 D5 B5 F#5 D5 F#5|B4 D5 G5 D5 B5 G5 D5 G5|A4 D5 F#5 D5 A5 F#5 D5 F#5|A4 C#5 E5 C#5 A5 E5 C#5 E5|B4 D5 F#5 D5 B5 C#6 D6 B5|B4 D5 G5 D5 B5 A5 G5 D5|B4 E5 G5 E5 B5 G5 E5 G5|A#4 C#5 F#5 C#5 A#5 F#5 C#5 F#5|",
"F#5:1 D5 B4 D5:1 F#5 E5|D5:1.5 E5 D5 B4 G4:1|F#4:1 A4 D5 F#5:1 E5 D5|E5:1.5 C#5 A4:1 C#5:1|F#5:1 D5 B4 F#5:1 A5 F#5|G5:1.5 F#5 D5 B4 D5:1|E5:1 G5 B5 A5:1 G5 E5|F#5:1 C#5:1 A#4:1 F#4:1|",
"B5 B5 A5 F#5 D5 F#5 B5:1|B5 B5 A5 G5 D5 G5 B5:1|A5 A5 F#5 D5 F#5 A5 D6:1|C#6 C#6 A5 E5 A5 C#6 E6:1|D6 D6 C#6 B5 F#5 B5 D6:1|D6 B5 G5 B5 D6 B5 G5:1|B5 G5 E5 G5 B5 C#6 D6:1|C#6 A#5 F#5 C#6 A#5 F#5 E5 C#5|",p7,p7,p7,'trap',la='tenu',lb='grat',lc='grat')
p8='Fm Db Ab Eb Fm Db Bbm C'.split()
P['minuit']=lambda:morceau("C5 F5 Ab5 F5 C6 Ab5 F5 Ab5|Db5 F5 Ab5 F5 C6 Ab5 F5 Ab5|C5 Eb5 Ab5 Eb5 C6 Ab5 Eb5 Ab5|Bb4 Eb5 G5 Eb5 Bb5 G5 Eb5 G5|C5 F5 Ab5 F5 C6 Ab5 F5 Ab5|Db5 F5 Ab5 F5 Db6 C6 Ab5 F5|Db5 F5 Bb5 F5 Db6 Bb5 F5 Bb5|C5 E5 G5 E5 C6 Bb5 G5 E5|",
"Ab5:1 G5 F5 C5:1 F5:1|Ab5:1 G5 F5 Db5:1 F5:1|Eb5:1 F5 Eb5 C5:1 Ab4:1|G5:1 F5 Eb5 Bb4:1 Eb5:1|Ab5:1 Bb5 C6 Ab5:1 F5:1|Db6:1 C6 Ab5 F5:1 Ab5:1|Bb5:1 Ab5 F5 Db5:1 F5:1|E5:1 G5 Bb5 C6:1 G5:1|",
"C6 Ab5 F5 C6 Db6 C6 Ab5 F5|Db6 Ab5 F5 Db6 C6 Ab5 F5 Ab5|C6 Ab5 Eb5 C6 Eb6 C6 Ab5 Eb5|Bb5 G5 Eb5 Bb5 C6 Bb5 G5 Eb5|C6 Ab5 F5 C6 F6 Eb6 C6 Ab5|Db6 C6 Ab5 F5 Ab5 Db6 F6 Db6|Db6 Bb5 F5 Bb5 Db6 F6 Db6 Bb5|C6 G5 E5 G5 Bb5 C6 E6 C6|",p8,p8,p8,'trap',lc='tenu')
p9='C#m A E B C#m A F#m G#'.split()
P['moteur']=lambda:morceau("C#5:1 E5 G#5 C#6 G#5 E5:1|C#5:1 E5 A5 C#6 A5 E5:1|B4:1 E5 G#5 B5 G#5 E5:1|B4:1 D#5 F#5 B5 F#5 D#5:1|C#5:1 E5 G#5 C#6 D#6 E6:1|E6 C#6 A5 E5 C#5 E5 A5:1|A5 F#5 C#5 F#5 A5 C#6 A5:1|G#5 D#5 C5 D#5 G#5 C6 D#6:1|",
"G#5 r E5 r C#5 E5 G#5:1|A5 r E5 r C#5 E5 A5:1|B5 r G#5 r E5 G#5 B5:1|F#5 r D#5 r B4 D#5 F#5:1|G#5 r E5 r G#5 B5 C#6:1|C#6 r A5 r E5 A5 C#6:1|A5 r F#5 r C#5 F#5 A5:1|G#5 r D#5 r C5 D#5 G#5:1|",
"C#6 B5 G#5 E5 G#5 C#6 E6 C#6|C#6 B5 A5 E5 A5 C#6 E6 C#6|B5 G#5 E5 G#5 B5 E6 B5 G#5|B5 F#5 D#5 F#5 B5 D#6 B5 F#5|C#6 B5 G#5 E5 G#5 C#6 E6 G#6|E6 C#6 A5 C#6 E6 C#6 A5 E5|F#5 A5 C#6 F#6 C#6 A5 F#5 A5|G#5 C6 D#6 G#6 D#6 C6 G#5 D#5|",p9,p9,p9,'drill',lb='coup',lc='tenu')
p10='Ebm B F# C# Ebm B Abm Bb'.split()
P['couronnes']=lambda:morceau("Eb5:1 F#5 Bb5 Bb5:1 Ab5 F#5|Eb5:1 F#5 B5 B5:1 Bb5 F#5|C#5:1 F#5 Bb5 Bb5:1 Ab5 F#5|C#5:1 F5 Ab5 Ab5:1 F#5 F5|Eb5:1 F#5 Bb5 Eb6:1 C#6 Bb5|B5:1 Bb5 F#5 Eb5:1 F#5:1|Ab5:1 B5 Eb6 B5:1 Ab5:1|Bb5:1 F5 D5 Bb4:1 D5:1|",
"Bb5 Ab5 F#5 Eb5 Bb4 Eb5 F#5:1|B5 Bb5 F#5 Eb5 B4 Eb5 F#5:1|Bb5 Ab5 F#5 C#5 Bb4 C#5 F#5:1|Ab5 F#5 F5 C#5 Ab4 C#5 F5:1|Bb5 Ab5 F#5 Eb5 F#5 Bb5 Eb6:1|Eb6 C#6 B5 F#5 Eb5 F#5 B5:1|B5 Ab5 Eb5 Ab5 B5 Eb6 B5:1|D6 Bb5 F5 D5 F5 Bb5 D6:1|",
"Eb6 Eb6 C#6 Bb5:1 F#5 Bb5:1|Eb6 Eb6 C#6 B5:1 F#5 B5:1|C#6 C#6 Bb5 F#5:1 Bb5 C#6:1|C#6 C#6 Ab5 F5:1 Ab5 C#6:1|Eb6 Eb6 F#6 Eb6:1 Bb5 Eb6:1|F#6 Eb6 B5 F#5:1 B5 Eb6:1|Eb6 B5 Ab5 B5:1 Eb6 Ab5:1|D6 Bb5 F5 Bb5 D6 F6 D6:1|",p10,p10,p10,'trap')
# --- classiques retravaillés
def eliset():
    AA="E5 D#5 E5 D#5 E5 B4 D5 C5|A4:1 C4 E4 A4 B4:1 E4|G#4 B4 C5:1 E4 E5 D#5 E5|D#5 E5 B4 D5 C5 A4:1.5|"
    BB="B4 C5 D5 E5:1.5 G4 F5|E5 D5:1.5 F4 E5 D5 C5|C5:1 E4 D5 C5 B4:1.5|E4 E5 E4 E5 E5 D#5 E5 D#5|"
    CC="A4 C5 E5 A5 G#5 E5 B4 G#4|A4 C5 E5 A5 B5 A5 G#5 E5|"
    ca=['Am','Am','E','Am'];cb=['C','G','Am','E'];R=[];L=[];T=[]
    for i,(x,p,l,pl,oc) in enumerate(((AA*2,ca*2,'tenu',-1,0),(BB+AA,cb+ca,'tenu',2,0),(AA*2,ca*2,'arp',2,0),(BB+AA,cb+ca,'tenu',0,0),(AA*2,ca*2,'arp',2,1))):
        t=i*32;m,f=mel(x,t);assert abs(f-t-32)<1e-6,(i,f-t);R+=octv(m) if oc else m;L+=lh(p,t,l)
        T+=batterie(p[4:],t+16,'trap',0,0) if pl==-1 else batterie(p[:6],t,'trap',0,0) if pl==0 else batterie(p,t,'trap')
    return R,L,[64,128,160],T
P['eliset']=eliset
