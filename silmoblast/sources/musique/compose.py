"""Musiques de Silmoblast : thèmes originaux, joués avec GeneralUser GS (S. Christian Collins).
Usage : python3 compose.py /chemin/GeneralUser-GS.sf2 [thème...]"""
import sys,random,base64,subprocess,os,numpy as np,tinysoundfont as T,pyloudnorm
from pedalboard import Pedalboard,Reverb,HighpassFilter,LowShelfFilter,HighShelfFilter,Compressor,Limiter
SR=44100;SF=sys.argv[1]
MAJ=[0,2,4,5,7,9,11];LYD=[0,2,4,6,7,9,11];MIN=[0,2,3,5,7,8,10]
# instruments GM
PIANO,CELESTA,BOITE,VIBRA,MARIMBA,NYLON,CONTREB,VIOLONCELLE,PIZZ,HARPE,CORDES,CHOEUR,TROMPETTE,COR,HAUTBOIS,CLARI,FLUTE,RECORDER,OCARINA,PAD,HALO,EPIANO,SHAKU,KALIMBA,TAIKO,SYNBASS,CRISTAL=0,8,10,11,12,24,32,42,45,46,48,52,56,60,68,71,73,74,79,89,94,4,77,108,116,38,98
Z={}
Z['foret']=dict(ton=67,g=MAJ,bpm=84,t=4,A=[1,5,6,4,1,3,4,5],B=[4,5,3,6,2,4,1,5],lead=FLUTE,lead2=CLARI,arp=NYLON,pad=CORDES,bas=CONTREB,ryt=MARIMBA,bat='doux',
 a="3:1.5 5:.5 1':1 7:.5 5:.5|2:1.5 5:.5 5:2|1':1.5 7:.5 6:1 5:1|6:1 5:.5 4:.5 1:2|3:1.5 5:.5 1':1 2':1|3':1.5 2':.5 7:2|1':1 6:1 4:1 6:1|5:3 r:1",
 b="6:1 1':1 4':1.5 3':.5|2':2 7:1 5:1|3':1.5 2':.5 7:1 5:1|1':3 r:1|4':1 3':.5 2':.5 6:2|1':1 2':.5 1':.5 6:2|5:1 3:1 2:1 3:1|2:3 r:1")
Z['ocean']=dict(ton=62,g=MAJ,bpm=92,t=3,A=[1,4,1,5,6,4,2,5],B=[4,5,3,6,4,1,2,5],lead=CLARI,lead2=VIBRA,arp=PIANO,pad=CORDES,bas=CONTREB,ryt=VIBRA,bat='valse',rep=2,
 a="5:2 3:1|6:2 1':1|5:1 3:1 2:1|2:2 r:1|1':2 7:1|6:1 5:1 4:1|4:1 6:1 2':1|7:2 r:1",
 b="1':2 6:1|2':2 7:1|3':1 2':1 7:1|1':2 6:1|4':1 3':1 1':1|5':2 3':1|2':1 1':1 6:1|5:2 r:1")
Z['montagne']=dict(ton=64,g=LYD,bpm=76,t=4,A=[1,2,7,3,6,2,1,2],B=[6,7,1,2,6,3,2,2],lead=HAUTBOIS,lead2=COR,arp=HARPE,pad=CORDES,bas=VIOLONCELLE,ryt=PIZZ,bat='large',
 a="5:3 3:1|6:2 4:2|7:1.5 6:.5 4:2|5:3 r:1|1':1.5 7:.5 6:2|4:1 6:1 2':2|1':1 7:1 5:1 3:1|2:3 r:1",
 b="1':2 3':2|2':1.5 7:.5 7:2|3':1 2':1 1':1 5:1|6:3 r:1|1':1 2':1 3':2|5':2 3':1 7:1|2':1.5 1':.5 6:2|4:3 r:1")
Z['cascade']=dict(ton=69,g=MAJ,bpm=98,t=4,A=[1,1,4,1,6,4,5,5],B=[4,1,5,6,4,1,2,5],lead=RECORDER,lead2=FLUTE,arp=PIANO,pad=CORDES,bas=CONTREB,ryt=NYLON,bat='marche',
 a="5:.5 1':.5 1':1 3':.5 2':.5 1':1|5:.5 6:.5 5:1 3:2|4:.5 6:.5 1':1 2':.5 1':.5 6:1|5:3 r:1|1':.5 2':.5 3':1 2':.5 1':.5 6:1|6:.5 5:.5 4:1 6:2|5:.5 7:.5 2':1 7:1 5:1|2':2 7:1 r:1",
 b="6:1 1':.5 4':.5 4':1 3':1|3':.5 2':.5 1':1 5:2|2':1 7:.5 5:.5 2':1 3':1|1':2 6:2|4':1 3':.5 2':.5 1':1 6:1|5:.5 1':.5 3':1 5':2|4':.5 3':.5 2':1 6:1 1':1|7:3 r:1")
Z['desert']=dict(ton=69,g=MIN,bpm=88,t=4,A=[1,1,6,7,1,4,6,5],B=[3,7,4,1,6,3,4,5],lead=SHAKU,lead2=HAUTBOIS,arp=NYLON,pad=CORDES,bas=VIOLONCELLE,ryt=KALIMBA,bat='main',
 a="1':2 7:.5 1':.5 5:1|3':1.5 2':.5 1':2|1':1 7:.5 6:.5 3:2|4:1 5:.5 4:.5 2:2|5:1.5 4:.5 3:1 1:1|4:1 6:1 1':2|3':1 2':.5 1':.5 1':1 6:1|5:3 r:1",
 b="5:1 3':2 2':1|2':1 7:1 4:2|6:1 1':1 4':1.5 3':.5|3':1 1':2 r:1|6:1 1':.5 2':.5 3':2|5':1.5 3':.5 7:2|6:1 4:1 1':1 6:1|5:3 r:1")
Z['volcan']=dict(ton=67,g=MIN,bpm=100,t=4,A=[1,1,6,6,4,4,5,7],B=[6,7,1,3,6,4,7,5],lead=COR,lead2=VIOLONCELLE,arp=PIZZ,pad=CORDES,bas=VIOLONCELLE,ryt=PIZZ,bat='taiko',oct=-12,
 a="1':1.5 2':.5 3':1 5':1|4':1 3':.5 2':.5 1':2|3':1.5 4':.5 6':2|5':1 4':.5 3':.5 1':2|4':1.5 3':.5 4':1 1':1|7:.5 6:.5 4:1 6:2|5:2 7:1 2':1|2':1 1':.5 7:.5 4:2",
 b="3':2 1':1 6:1|4':1.5 3':.5 2':2|1':1 3':1 5':2|5':1 3':.5 2':.5 7:2|1':1.5 2':.5 3':1 1':1|6:1 1':1 4':2|4':1 3':.5 2':.5 2':1 7:1|5:3 r:1")
Z['ciel']=dict(ton=60,g=LYD,bpm=80,t=4,A=[1,6,2,1,3,6,2,2],B=[1,3,6,2,1,7,6,2],lead=CELESTA,lead2=FLUTE,arp=HARPE,pad=CHOEUR,bas=CONTREB,ryt=BOITE,bat='doux',oct=12,
 a="3':1.5 2':.5 1':1 5:1|6:2 3:1 5:1|4:1 6:1 2':2|1':1 7:.5 5:.5 3:2|7:1.5 2':.5 5':2|3':1 1':1 6:2|2':1 1':.5 7:.5 6:1 4:1|6:3 r:1",
 b="5':2 3':1 1':1|2':1 7:1 5:2|3':1.5 2':.5 1':1 6:1|6:1 2':1 4':2|5':1 3':1 1':1 2':1|2':2 7:2|1':1 6:1 3':1 1':1|2':3 r:1")
Z['espace']=dict(ton=59,g=LYD,bpm=72,t=4,A=[1,1,2,2,6,6,2,2],B=[3,6,1,2,3,6,2,1],lead=OCARINA,lead2=VIBRA,arp=EPIANO,pad=PAD,bas=SYNBASS,ryt=CRISTAL,bat='electro',
 a="5:3 3':1|2':1 1':1 7:2|6:3 4:1|2':1 1':1 6:2|3':3 2':1|1':2 6:1 5:1|4:1 6:1 2':2|2':3 r:1",
 b="5':2 3':1 2':1|3':2 1':1 6:1|5:1 7:1 3':2|4':2 2':2|5':1.5 4':.5 3':1 7:1|1':3 6:1|2':1 4':1 6:2|5:3 r:1")
Z['confiserie']=dict(ton=60,g=MAJ,bpm=104,t=4,A=[1,6,2,5,1,6,4,5],B=[4,3,2,1,4,3,5,5],lead=BOITE,lead2=CLARI,arp=PIZZ,pad=CORDES,bas=CONTREB,ryt=MARIMBA,bat='marche',oct=12,
 a="5:.5 3:.5 5:.5 1':.5 3':1 1':1|6:.5 1':.5 3':1 2':1 1':1|2':.5 1':.5 6:1 4:1 6:1|5:1 7:1 2':1 r:1|3':.5 2':.5 1':.5 5:.5 3:1 5:1|6:.5 1':.5 6:1 5:1 3:1|4:.5 5:.5 6:.5 1':.5 4':1 3':1|2':2 5:1 r:1",
 b="1':1 6:.5 1':.5 4':1 1':1|7:1 5:.5 7:.5 3':1 7:1|6:1 4:.5 6:.5 2':1 6:1|5:1 1':1 3':2|4':1 3':.5 2':.5 1':1 6:1|3':1 2':.5 7:.5 5:1 7:1|2':.5 3':.5 2':.5 7:.5 5:1 7:1|2':3 r:1")
Z['fanfare']=dict(ton=60,g=MAJ,bpm=108,t=4,A=[1,5,6,4,1,5,4,5],B=[6,3,4,1,6,3,2,5],lead=COR,lead2=TROMPETTE,arp=PIANO,pad=CORDES,bas=CONTREB,ryt=PIZZ,bat='marche',
 a="5:.5 5:.5 1':1.5 2':.5 3':1|2':1 7:1 5:2|1':.5 2':.5 3':1 5':1 3':1|4':1.5 3':.5 1':2|3':1 1':.5 3':.5 5':1 3':1|2':1.5 3':.5 2':1 7:1|1':1 6:1 4':1 1':1|2':3 r:1",
 b="3':1.5 1':.5 6:2|7:1 3':1 5':2|4':1 3':.5 2':.5 1':1 6:1|5:1 1':1 3':2|1':.5 2':.5 3':1 1':1 6:1|7:1 2':.5 3':.5 5':2|4':1 2':1 6:1 1':1|7:3 r:1")
def deg(z,d):d-=1;return z['ton']+12*(d//7)+z['g'][d%7]
def lire(z,s):
    o=[]
    for i,m in enumerate(s.split('|')):
        b=0
        for n in m.split():
            h,l=n.split(':');l=float(l)
            if h!='r':o.append((i*z['t']+b,l,int(h[0])+7*h.count("'")))
            b+=l
        assert abs(b-z['t'])<1e-6,(i,m,b)
    return o
def compose(z,R):
    t=z['t'];S=[('A',z['A'],z['a']),('A2',z['A'],z['a']),('B',z['B'],z['b'])]
    if z.get('rep'):S+=[('A3',z['A'],z['a'])]
    P={k:[] for k in('lead','lead2','arp','pad','bas','ryt','bat')};oc=z.get('oct',0);prec=None;n0=0
    dans=lambda n,lo,hi:n+12*(-(-(lo-n)//12)) if n<lo else n-12*(-(-(n-hi)//12)) if n>hi else n
    for nom,ac,me in S:
        base=n0*t
        # mélodie : phrase respirée, plus tendue au milieu
        for b,l,d in lire(z,me):
            f=b/(8*t);v=70+16*np.sin(np.pi*f)+(6 if b%t==0 else 0)+(5 if nom=='B' else 0)+R.uniform(-4,4);n=deg(z,d)+oc
            lead='lead2' if nom=='A3' else 'lead';P[lead].append((base+b+R.uniform(0,.02),l*.97,n,v))
            if nom=='A2':P['lead2'].append((base+b,l*.95,n-12,v*.62))   # doublure grave
            if nom=='B' and l>=1:                                         # tierce ou sixte sous le chant
                c=ac[int(b//t)];cible=[deg(z,c+k) for k in(0,2,4)];h=max((dans(x,n-10,n-3) for x in cible if n-10<=dans(x,n-10,n-3)<=n-3),default=n-12);P['lead2'].append((base+b+.01,l*.93,h,v*.58))
        for i,c in enumerate(ac):
            b0=base+i*t;tri=[deg(z,c),deg(z,c+2),deg(z,c+4)];coul=deg(z,c+6) if c in(1,4,6,2) and z['g'] is not None else deg(z,c+7)
            if c==5 or c==7:coul=deg(z,c+7)
            # nappe : voix conduites au plus proche
            pcs=[x%12 for x in tri+[coul]]
            if prec is None:voix=sorted(dans(x,55,70) for x in tri+[coul])
            else:
                reste=list(dict.fromkeys(pcs));voix=[]
                for q in prec:
                    if not reste:reste=list(dict.fromkeys(pcs))
                    p=min(reste,key=lambda p:min(abs(q-(p+12*k)) for k in range(3,8)));reste.remove(p);voix.append(min((p+12*k for k in range(3,8)),key=lambda x:abs(x-q)))
                voix=[dans(x,52,74) for x in voix]
            prec=sorted(voix)
            for x in set(prec):P['pad'].append((b0,t*1.04,x,46+R.uniform(-3,3)+(5 if nom=='B' else 0)))
            r=dans(tri[0],36,47)
            P['bas'].append((b0,t*.62 if t==4 else t*.95,r,66))
            if t==4:P['bas'].append((b0+2.5 if i%2 else b0+3,.9,dans(tri[2],36,50),52))
            # arpège qui ondule
            g=dans(tri[0],48,59);H=[g]+[x for x in sorted({g+7 if (tri[2]-tri[0])%12==7 else g+(tri[2]-tri[0])%12,g+12,g+12+(tri[1]-tri[0])%12,g+12+(tri[2]-tri[0])%12,g+12+(coul-tri[0])%12,g+24})]
            mot={4:[[0,1,2,3,5,3,2,1],[0,2,3,4,5,4,3,2]][i%2],3:[0,2,3,5,3,2]}[t]
            for k,j in enumerate(mot):P['arp'].append((b0+k*.5+R.uniform(0,.015),1.1,H[min(j,len(H)-1)],(58 if k==0 else 44+5*(j>2))+R.uniform(-4,4)))
            # couche rythmée : contrechant en doubles
            for k in range(t*4):
                if (k%4 in(0,3) or (k%8==6)):P['ryt'].append((b0+k*.25,.24,dans(H[1+(k*3+i)%(len(H)-1)],60,79),(70 if k%4==0 else 54)+R.uniform(-5,5)))
            D=lambda k,n,v,l=.2:P['bat'].append((b0+k+R.uniform(0,.008),l,n,v+R.uniform(-5,5)))
            B=z['bat'];fin=i==7
            if B=='doux':
                for k in(0,2.5):D(k,36,74)
                for k in(1,3):D(k,37,58)
                for k in range(8):D(k*.5,70,46 if k%2 else 60)
                if fin:D(3.5,37,50);D(3.75,37,62)
            elif B=='valse':
                D(0,36,72);D(1,42,48);D(2,42,54);D(2.5,42,38);D(1,37,40);D(2,37,46)
            elif B=='large':
                D(0,41,80);D(2.5,41,60);D(3,45,56)
                for k in range(8):D(k*.5,54 if k%4==2 else 70,44)
                if fin:[D(3+k*.25,45-k*2,60+k*8) for k in range(4)]
            elif B=='marche':
                for k in(0,1.5,2):D(k,36,78 if k!=1.5 else 58)
                for k in(1,3):D(k,38,52);D(k,39,34)
                for k in range(8):D(k*.5,42,52 if k%2 else 40)
                for k in(.75,1.75,2.75):D(k,70,40)
                if fin:D(3.5,38,48);D(3.75,38,58)
            elif B=='main':
                for k,n,v in((0,64,84),(.75,63,54),(1,62,60),(1.5,63,66),(2,64,74),(2.5,63,58),(3,62,66),(3.25,63,48),(3.5,63,62)):D(k,n,v)
                for k in range(8):D(k*.5,54 if k in(2,6) else 70,44)
            elif B=='taiko':
                for k,n,v in((0,41,100),(.75,41,66),(1.5,43,78),(2,41,92),(2.75,43,62),(3,45,74),(3.5,45,80)):D(k,n,v)
                for k in range(8):D(k*.5,70,48)
                if fin:[D(3+k*.25,47-k*2,76+k*8) for k in range(4)]
            else:
                for k in(0,1.75,2.5):D(k,36,82 if k==0 else 64)
                for k in(1,3):D(k,39,46);D(k,37,44)
                for k in range(16):D(k*.25,42,46 if k%4==2 else 28)
        n0+=8
    return P,n0*t
GAIN=dict(lead=0,lead2=-4,arp=-5,pad=-9,bas=-4,ryt=-6,bat=-3);PAN=dict(lead=0,lead2=.28,arp=-.32,pad=0,bas=0,ryt=.35,bat=0)
def rendre(notes,prog,bpm,beats,bat=False,taiko=False):
    s=T.Synth(samplerate=SR,gain=0);i=s.sfload(SF);s.program_select(0,i,128 if bat else 0,0 if not bat else (48 if taiko else 0),bat) if bat else s.program_select(0,i,0,prog)
    q=60/bpm;L=beats*q;ev=[]
    for p in range(3):
        for b,l,n,v in notes:
            t0=p*L+b*q;ev+=[(t0,1,int(n),max(8,min(124,int(v)))),(t0+l*q,0,int(n),0)]
    ev.sort(key=lambda e:(e[0],e[1]));fin=int((2*L+1.2)*SR);out=[];pos=0
    for t0,on,n,v in ev:
        k=min(fin,int(t0*SR))
        if k>pos:out.append(np.frombuffer(bytes(s.generate(k-pos)),dtype=np.float32).copy());pos=k
        if pos>=fin:break
        s.noteon(0,n,v) if on else s.noteoff(0,n)
    if pos<fin:out.append(np.frombuffer(bytes(s.generate(fin-pos)),dtype=np.float32).copy())
    return np.concatenate(out).reshape(-1,2).T,L
def mix(z,P,beats,parts,rev):
    tot=0
    for k in parts:
        if not P[k]:continue
        a,L=rendre(P[k],z.get(k,0) if k!='bat' else 0,z['bpm'],beats,k=='bat',z['bat'] in('taiko','large'))
        # niveau égal pour chaque instrument, puis équilibre voulu
        r=np.sqrt(np.mean(a**2))+1e-9;a=a/r*.05*10**(GAIN[k]/20);p=PAN[k];a=np.stack([a[0]*(1-max(0,p)),a[1]*(1+min(0,p))])
        bo=[HighpassFilter(35 if k in('bas','bat') else 110)]+([HighShelfFilter(4500,-2.5)] if k in('lead','pad') else [])+[Reverb(room_size=rev if k not in('bas','bat') else .25,damping=.55,wet_level=.24 if k not in('bas','bat') else .08,dry_level=.86,width=1)]
        tot=tot+Pedalboard(bo)(a.astype(np.float32),SR)
    return tot,L
def finir(a,L,lufs):
    a=Pedalboard([Compressor(-20,2,12,160),HighShelfFilter(7000,1.5)])(a.astype(np.float32),SR);k=int(L*SR);c=a[:,k:2*k]
    a=a*10**((lufs-pyloudnorm.Meter(SR).integrated_loudness(c.T.astype(np.float64)))/20);a=Pedalboard([Limiter(-1.2,120)])(a.astype(np.float32),SR)
    return a[:,k-int(.25*SR):2*k+int(.6*SR)]      # marges pour une boucle sans couture
from scipy.io import wavfile
if __name__!="__main__":Z={}
for n in(sys.argv[2:] or Z):
    z=Z[n];R=random.Random(n);P,beats=compose(z,R);rev=.82 if n in('espace','ciel','montagne') else .6
    for c,parts,lufs,opt in(('a',('lead','lead2','arp','pad','bas'),-17,['-ac','2','-b:a','80k']),('b',('ryt','bat'),-20,['-ac','1','-b:a','48k'])):
        a,L=mix(z,P,beats,parts,rev);w=finir(a,L,lufs);wavfile.write(f'{n}_{c}.wav',SR,(w.T*32767).astype(np.int16))
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{n}_{c}.wav','-ar','32000',*opt,f'{n}_{c}.mp3'],check=True)
    b=[base64.b64encode(open(f'{n}_{c}.mp3','rb').read()).decode() for c in 'ab'];open(f'{n}.js','w').write(f'MUSIQUE("{n}",{L:.6f},{b!r})'.replace("'",'"'))
    print(n,f'{L:.1f}s',os.path.getsize(f'{n}.js')//1024,'Ko',flush=True)
