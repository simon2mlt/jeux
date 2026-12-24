"""Musiques de Silmoblast, deuxième version : dix thèmes originaux joués par de vrais instruments enregistrés.
Instruments : VSCO 2 CE (Versilian Studios, CC0) et piano Salamander (Alexander Holm, CC-BY 3.0). Voir banque.py.
Trois couches par morceau : a = thème, b = rythme (dès les premiers combos), c = envolée (gros combos et Fièvre).
Usage : python3 compose.py [thème...]"""
import sys,os,random,base64,subprocess,zlib,numpy as np,pyloudnorm
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
from scipy.fft import next_fast_len,rfft,irfft
from pedalboard import Pedalboard,Compressor,Limiter,HighShelfFilter,LowShelfFilter,PeakFilter
import banque
SR=44100;MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10];B,P=banque.tout()
# accords : degré, puis D = dominante (tierce majeure, septième), m = mineur emprunté, s = sus4, /n = basse au degré n
Z={}
Z['foret']=dict(ton=67,g=MAJ,bpm=88,t=4,lead='flute',lead2='violons',contre='celli',arp='harpe',rythme='pizzv',kit='bois',
 A="1 5/7 6 4 1/3 4 2 5",B="4 5 3 6 2 5 1 5s",
 a="3:1 5:.5 6:.5 5:2|2':1 7:.5 6:.5 5:2|1':1.5 7:.5 6:1 3:1|4:1 6:1 5:1.5 4:.5|5:1 1':.5 2':.5 3':2|4':1 3':.5 2':.5 1':1 6:1|2':1.5 1':.5 6:1 4:1|5:3 r:1",
 b="1':1.5 6:.5 4':1 3':1|2':2 7:1 2':1|3':1.5 2':.5 7:1 5:1|6:2 1':1 3':1|4':1.5 3':.5 2':1 1':1|2':1 7:1 5:1 7:1|1':3 r:1|r:2 5:1 2:1")
Z['ocean']=dict(ton=62,g=MAJ,bpm=100,t=3,lead='piano8',lead2='clari',contre='celli',arp='piano4',rythme='harpe',kit='valse',oct=12,rep=1,
 A="1 6 4 5 1/3 4 2 5s",B="6 3 4 1 2 5 1 5",
 a="5:2 3':1|1':2 7:1|6:2 1':1|2':3|3':2 5':1|4':1 3':1 1':1|2':2 6:1|5:3",
 b="3':2 2':1|2':1 7:2|1':2 6:1|5:2 1':1|2':1 4':1 6':1|5':2 2':1|3':3|2':2 r:1")
Z['montagne']=dict(ton=64,g=MAJ,bpm=80,t=4,lead='hautbois',lead2='violons',contre='cor',arp='harpe',rythme='spic',kit='large',
 A="1 1/3 4 5 6 4 1/5 5",B="4 5 6 3 4 1/3 2 5s",
 a="1:1 5:3|3:1 1':3|1':1.5 7:.5 6:2|5:1 6:1 7:2|1':1 3':3|4':1 3':1 1':2|3':1.5 2':.5 1':1 5:1|2':3 r:1",
 b="6:1 1':1 4':2|5':2 2':1 7:1|1':1 3':3|2':1 7:1 5:2|6:1 1':1 6:2|5:1 1':1 5:2|4:1 6:1 2':2|5:3 r:1")
Z['cascade']=dict(ton=69,g=MAJ,bpm=100,t=4,lead='violons',lead2='flute',contre='celli',arp='piano4',rythme='marimba',kit='vif',vif=1,
 A="4 1/3 2 1 4 5 6 5",B="6 4 1 5 6 4 1/3 5",
 a="1':.5 6:.5 1':1 3':2|5:.5 1':.5 3':1 2':1 1':1|2':1.5 1':.5 6:2|5:3 r:1|1':.5 6:.5 1':1 4':1.5 3':.5|2':1 5':1 2':2|3':1.5 2':.5 1':2|7:1 2':1 5:1 r:1",
 b="3':1 1':.5 2':.5 3':2|4':1 3':.5 1':.5 6:2|5:.5 1':.5 3':1 5':2|5':1 2':1 7:2|1':1 3':.5 1':.5 6:2|6:.5 1':.5 4':1 3':1 1':1|3':1 2':.5 1':.5 5:2|2':3 r:1")
Z['desert']=dict(ton=69,g=MIN,bpm=92,t=4,lead='hautbois',lead2='violon',contre='celli',arp='harpe',rythme='pizzc',kit='main',
 A="1 6 3 7 4 1 6 5D",B="4 7 3 6 4 5D 1 1",
 a="5:1.5 4:.5 3:1 5:1|1':2 6:1 3:1|7:1.5 5:.5 7:1 2':1|2':2 7:1 4:1|6:1 1':1 4':1.5 3':.5|3':1 1':1 5:2|6:1 1':1 3':1 1':1|2':1 #7:2 r:1",
 b="4':1.5 3':.5 1':1 6:1|2':1.5 3':.5 4':1 2':1|3':2 5':1 3':1|1':3 6:1|6:1 4':1 3':1 1':1|2':1.5 #7:.5 5:2|1':3 r:1|r:2 5:1 7:1")
Z['volcan']=dict(ton=67,g=MIN,bpm=116,t=4,lead='cor',lead2='violons',contre='celli',arp='spicc',rythme='spic',kit='epique',oct=-12,vif=1,
 A="1 6 3 7 1 6 3 5D",B="6 7 1 1 6 7 4 5D",
 a="1':1.5 2':.5 3':2|3':1 2':.5 1':.5 6:2|5':2 3':2|4':1 2':1 7:2|1':1.5 2':.5 3':1 5':1|6':1 5':1 3':2|5':1.5 4':.5 3':1 7:1|2':1.5 1':.5 #7:2",
 b="3':2 1':1 3':1|4':2 2':1 4':1|5':3 3':1|1':2 5:2|6:1 1':1 3':2|4':1 5':1 4':2|6':1 4':1 1':2|2':2 #7:2")
Z['ciel']=dict(ton=60,g=MAJ,bpm=80,t=4,lead='violon',lead2='flute2',contre='celli',arp='harpe',rythme='glock',kit='doux',
 A="4 5/4 3 6 2 5s 1 1",B="6 5 4 1/3 2 3 4 5",
 a="1':1 3':1 5':2|5':1 4':.5 3':.5 2':2|7:1 2':1 5':1.5 3':.5|3':2 1':1 6:1|4':1.5 3':.5 2':1 1':1|2':1 1':1 5:2|3':3 r:1|r:1 5:1 1':1 3':1",
 b="3':1 5':1 6':2|5':1.5 4':.5 2':2|1':1 6':1 5':1 4':1|3':2 1':2|4':1 3':.5 2':.5 6:2|7:1 2':1 3':2|4':1 6':1 5':1 4':1|5':2 2':2")
Z['espace']=dict(ton=59,g=MAJ,bpm=76,t=4,lead='piano8',lead2='violons',contre='celli',arp='synthe',rythme='cristal',kit='electro',nappe=1,oct=12,
 A="1 3 4 4m 1 3 4 4m",B="6 5 4 1/3 2 4 1/5 5s",
 a="5:3 3:1|2':1 7:3|1':1.5 2':.5 3':2|1':1 b6:3|5:2 5':2|5':1 3':1 2':2|1':2 6:2|b6:2 5:2",
 b="3':2 1':2|2':3 5':1|4':1 3':1 1':2|5:1 1':1 3':2|4':2 6:2|1':1 6:1 4:2|3':2 1':2|2':3 r:1")
Z['confiserie']=dict(ton=60,g=MAJ,bpm=112,t=4,lead='clari',lead2='violons',contre='pizzc',arp='pizzv',rythme='marimba',kit='vif',vif=1,
 A="1 6 2 5 1 3D 4 5",B="4 5 3 6 2 5 1 5",
 a="5:.5 5:.5 3':1 1':1 5:1|6:.5 1':.5 3':1 1':2|4':1 3':.5 2':.5 6:1 1':1|7:.5 2':.5 5':1 2':2|5':1 3':.5 1':.5 5:1 1':1|3':1 2':.5 7:.5 #5:2|1':.5 6:.5 1':1 4':1.5 3':.5|2':2 5:1 r:1",
 b="6:1 1':.5 4':.5 3':1 1':1|7:1 2':.5 5':.5 4':1 2':1|3':1 2':.5 7:.5 5:2|6:.5 1':.5 3':1 1':2|2':.5 4':.5 6':1 4':1 2':1|5':1 4':.5 2':.5 7:1 5:1|1':2 r:2|r:2 5:1 6:.5 7:.5")
Z['fanfare']=dict(ton=60,g=MAJ,bpm=120,t=4,lead='violons',lead2='cor',contre='cor',arp='piano4',rythme='spic',kit='epique',vif=1,
 A="1 5/7 6 4 1/5 5 4 5",B="6 4 1 5 6 4 2 5",
 a="1':1 5:1 3':1.5 2':.5|2':1 7:1 5:2|1':.5 2':.5 3':1 1':1 3':1|4':1.5 3':.5 1':2|5':1.5 4':.5 3':1 1':1|2':1 5':1 2':2|4':1 3':1 1':1 6:1|2':3 r:1",
 b="3':1.5 1':.5 3':2|4':1 3':.5 1':.5 6:2|5':1.5 3':.5 1':2|2':1 3':.5 2':.5 7:2|1':1 3':1 6':2|6':1 5':.5 4':.5 3':1 1':1|2':1 4':1 6':1 4':1|5':3 r:1")
def dg(z,d):
    alt=1 if d[0]=='#' else -1 if d[0]=='b' else 0;n=int(d.lstrip('#b')[0])-1;return z['ton']+z['g'][n]+alt+12*(d.count("'")-d.count(','))
def accord(z,s):
    c,_,ba=s.partition('/');n=int(c[0]);q=c[1:];g=z['g'];d=lambda k:z['ton']+g[(n-1+k)%7]+12*((n-1+k)//7)
    r=d(0);tri=[r,d(2),d(4)];cou=[d(6)]if n not in(5,7) or z['g'] is MIN and n==7 and 0 else [d(1)]
    if n==7 and g is MIN:cou=[d(1)]
    if n==3 and g is MAJ:cou=[d(6)]
    if q=='D':tri=[r,r+4,r+7];cou=[r+10]
    if q=='m':tri=[r,r+3,r+7];cou=[r+14]
    if q=='s':tri=[r,r+5,r+7];cou=[r+14]
    basse=z['ton']+g[int(ba)-1] if ba else r
    return dict(f=r,tri=tri,cou=cou,bas=basse,q=q,n=n)
def lire(z,s):
    o=[]
    for i,m in enumerate(s.split('|')):
        b=0
        for x in m.split():
            h,l=x.split(':');l=float(l)
            if h!='r':o.append((i*z['t']+b,l,dg(z,h)))
            b+=l
        assert abs(b-z['t'])<1e-6,(i,m,b)
    return o
def dans(n,lo,hi):
    while n<lo:n+=12
    while n>hi:n-=12
    return n
def verifier(nom,z):
    """signale les notes tenues sur temps fort qui frottent (seconde mineure au-dessus d'une note de l'accord)"""
    for S,M in(('A','a'),('B','b')):
        ac=[accord(z,x) for x in z[S].split()];assert len(ac)==8
        for b,l,n in lire(z,z[M]):
            c=ac[int(b//z['t'])];pc={x%12 for x in c['tri']}
            if l>=1 and n%12 not in pc|{x%12 for x in c['cou']} and any((n-x)%12==1 for x in pc):print('  frottement',nom,M,'mesure',int(b//z['t'])+1,'temps',b%z['t']+1)
# ---------- partition
def compose(z,R):
    t=z['t'];oc=z.get('oct',0);N={};vif=z.get('vif')
    def J(p,b,l,n,v):N.setdefault(p,[]).append((b,l,n,v))
    S=[('A',z['A'],z['a']),('A2',z['A'],z['a']),('B',z['B'],z['b'])]+([('A3',z['A'],z['a'])] if z.get('rep') else [])
    prec=None;pg=None;n0=0
    for nom,ac,me in S:
        ac=[accord(z,x) for x in ac.split()];base=n0*t;M=lire(z,me)
        for k,(b,l,n) in enumerate(M):
            arc=np.sin(np.pi*((b/t)%4+.4)/4.6);v=.62+.2*arc+(.05 if b%t==0 else 0)+(.07 if nom!='A' else 0)+R.uniform(-.03,.03);n+=oc
            lie=k+1<len(M) and abs(M[k+1][0]-b-l)<1e-6;tp=base+b+(0 if b%t==0 else R.uniform(-.012,.018))
            J('lead',tp,l*(1.04 if lie else .97),n,v)
            if nom in('A2','A3'):J('lead2',tp+.01,l*1.02,n-12 if n-12>=55 else n,v*.6)
            if nom=='B':J('lead2',tp+.01,l*1.02,n,v*.75)
            J('envol',tp,l,dans(n+12,76,91),v*.8)
            if l>=1:J('eclat',tp,2,dans(n+12,84,100),v*.55)
        for i,c in enumerate(ac):
            b0=base+i*t;pcs=[x%12 for x in c['tri']+c['cou']]
            # nappe de cordes : chaque voix va à la note la plus proche
            if prec is None:vo=sorted(dans(x,55,69) for x in c['tri']+c['cou'])
            else:
                reste=list(dict.fromkeys(pcs));vo=[]
                for q in prec:
                    if not reste:break
                    p=min(reste,key=lambda p:min(abs(q-(p+12*k)) for k in range(3,8)));reste.remove(p);vo.append(min((p+12*k for k in range(3,8)),key=lambda x:abs(x-q)))
                vo=sorted(dans(x,53,74) for x in vo)
            prec=vo;fo=.42 if nom=='A' else .56 if nom=='B' else .5
            for k,x in enumerate(vo):J('nappe_a' if x<62 else 'nappe_v',b0,t*1.06,x,fo+.05*np.sin(np.pi*i/7))
            bg=dans(c['bas'],36,47);J('celli',b0,t*1.05,bg,.5 if nom=='A' else .62)
            if nom!='A' and bg+7<=52 and (c['bas']-c['f'])%12==0:J('celli',b0,t*1.05,bg+7,.34)
            # contrechant : la tierce ou la septième, qui avance pas à pas
            gu=[c['tri'][1],c['cou'][0],c['tri'][2]]
            if nom!='A':
                for h in((0,2) if t==4 else(0,)):
                    o=[dans(x,50,64) for x in gu];x=min(o,key=lambda x:abs(x-(pg or 57))+(3 if x==pg else 0)+R.random());J('contre',b0+h,2.05 if t==4 else 3.05,x,.5 if z['contre']!='pizzc' else .6);pg=x
            # arpège qui respire
            r=dans(c['bas'],43,54);ton=sorted({dans(x,48,59) for x in c['tri']}|{dans(x,60,71) for x in c['tri']+c['cou']}|{dans(x,72,83) for x in c['tri'][:2]});ton=[r]+[x for x in ton if x>r+2]
            if t==4:
                mo=[[0,2,3,4,6,4,3,2],[0,2,4,5,7,5,4,3],[0,1,3,4,6,5,4,2],[0,2,3,5,6,7,5,4]][(i+(nom=='B'))%4];pas=.5
                if vif and nom!='A':mo=[0,2,4,3,5,4,6,5,7,5,6,4,5,3,4,2];pas=.25
            else:mo=[[0,2,3,4,3,2],[0,2,4,5,4,3]][i%2];pas=.5
            for k,j in enumerate(mo):J('arp',b0+k*pas+R.uniform(0,.012),t-k*pas+.35 if z['arp'] in('harpe','piano4') else .5,ton[min(j,len(ton)-1)],(.6 if k==0 else .42 if pas==.5 else .34)+.1*np.sin(np.pi*k/len(mo))+R.uniform(-.04,.04))
            # couche b : basse pincée et motif
            lb=dans(c['bas'],33,44)
            for h,v in(((0,.9),(1.5,.55),(2.5,.7)) if t==4 else((0,.85),)):J('basse',b0+h,1.2,lb if h!=2.5 else dans(c['tri'][2],33,47),v)
            hi=sorted({dans(x,62,73) for x in c['tri']+c['cou']}|{dans(x,74,85) for x in c['tri']})
            for k in range(int(t*4)):
                if t==4 and (k%16 in(0,3,6,8,11,14) or (nom=='B' and k%16 in(5,13))) or t==3 and k in(4,6,8,10):J('rythme',b0+k*.25+R.uniform(0,.008),.4,hi[(k*2+i*3)%len(hi)],(.72 if k%4==0 else .5)+R.uniform(-.06,.06))
            # couche c : cascade de notes
            hc=sorted({dans(x,67,78) for x in c['tri']+c['cou']}|{dans(x,79,90) for x in c['tri']+c['cou']})
            for k in range(int(t*4)):J('pluie',b0+k*.25,.3,hc[[0,2,4,6,3,5,7,5,1,3,5,7,4,6,5,3][k%16]%len(hc)],(.7 if k%4==0 else .45)+R.uniform(-.05,.05))
            for x in vo:J('halo',b0,t*1.05,dans(x+12,67,82),.5)
            batterie(z,J,b0,i,nom,R)
        n0+=8
    return N,n0*t
def batterie(z,J,b0,i,nom,R):
    t=z['t'];K=z['kit'];D=lambda k,q,v,p='bat':J(p,b0+k+R.uniform(0,.006),0,q,v*R.uniform(.9,1.05));fin=i==7;im=i%2
    if t==3:
        D(0,'kick',.7);D(0,'main',.4)
        for k in(1,2):D(k,'brosse',.34)
        for k in(0,.5,1,1.5,2,2.5):D(k,'shaker',.3 if k%1==0 else .2)
        if im:D(2.5,'tri',.16)
        D(0,'kick',.8,'bat2');D(1,'clap',.35,'bat2');D(2,'clap',.4,'bat2')
    else:
        if K in('bois','doux','vif'):
            for k,v in((0,.85),(1.5,.45),(2.5,.7)) if not im else((0,.85),(2.5,.7),(3.5,.4)):D(k,'kick',v)
            for k in(1,3):D(k,'claque' if K!='doux' else 'brosse',.55);D(k,'brosse',.3)
            for k in range(16 if K=='vif' else 8):D(k*(.25 if K=='vif' else .5),'shaker',.34 if (k%4==2 if K=='vif' else k%2) else .2)
            if K=='bois':D(.75,'log',.32);D(1.75,'logb',.34);D(3.25,'log',.36)
            if K=='doux' and im:D(3.5,'tri',.18)
            if K=='vif':D(1.75,'conga',.3);D(3.25,'quinto',.3);D(3.75,'conga',.36)
        elif K=='main':
            for k,q,v in((0,'mainf',.8),(.75,'conga',.4),(1,'quinto',.5),(1.5,'main',.5),(2,'conga',.55),(2.5,'mainf',.6),(3,'quinto',.5),(3.25,'quinto',.3),(3.5,'conga',.5)):D(k,q,v)
            for k in range(8):D(k*.5,'tamb' if k in(2,6) else 'shaker',.3)
        elif K in('large','epique'):
            for k,v in((0,.95),(1.5,.5),(2.5,.75)):D(k,'caissef' if k==0 else 'caisse',v);D(k,'mainf',v*.5)
            for k in range(8):D(k*.5,'shaker',.24+.1*(k%2))
            for k in(1,3):D(k,'claque',.42)
            if K=='epique':
                for k in(.75,1.75,2,3,3.25,3.75):D(k,'mainf',.4+.08*(k>2.9))
        else:
            for k,v in((0,.95),(1.75,.5),(2.5,.8)):D(k,'kick',v)
            for k in(1,3):D(k,'claque',.5)
            for k in range(16):D(k*.25,'hat',(.3 if k%4==2 else .15))
        for k in(0,1,2,3):D(k,'kick',.75,'bat2')
        for k in(1,3):D(k,'clap',.6,'bat2')
        for k in range(8):D(k*.5+.25,'hat',.26,'bat2')
    if fin:
        for k in range(4):D(t-1+k*.25,'main' if K!='electro' else 'claque',.3+.12*k)
        D(t-2.0,'montee',.34)
    if i==0:D(0,'cymb',.4 if nom=='A' else .55,'bat2');nom!='A' and D(0,'cymb',.2)
    if i==0 and nom=='B':D(0,'carillon',.2)
# ---------- sons de synthèse, pour ce que les instruments ne font pas
T_=lambda s:np.arange(int(s*SR))/SR
RB=np.random.default_rng(7)
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo/(SR/2),min(.98,hi/(SR/2))],'band',output='sos'),x)
def synth_kick():t=T_(.5);f=48+95*np.exp(-t*38);return np.tanh(1.6*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8.5))*.8+bp(RB.standard_normal(len(t)),1500,6000)*np.exp(-t*220)*.25
def synth_claque():t=T_(.3);return bp(RB.standard_normal(len(t)),900,5200)*np.exp(-t*24)*.8+np.sin(2*np.pi*195*t)*np.exp(-t*32)*.5
def synth_clap():
    t=T_(.4);e=sum(np.where(t>=d,np.exp(-(t-d)*(150 if d<.024 else 17)),0) for d in(0,.011,.023,.03));return bp(RB.standard_normal(len(t)),900,6500)*e*.45
def synth_hat():t=T_(.09);return bp(RB.standard_normal(len(t)),6500,14000)*np.exp(-t*60)
def synth_montee():t=T_(2.2);e=(t/2.0).clip(0,1)**2.4*np.where(t>2,np.exp(-(t-2)*30),1);x=RB.standard_normal(len(t));return bp(x,2500,11000)*e*.5
KIT={k:[np.stack([f(),]*2)] for k,f in dict(kick=synth_kick,claque=synth_claque,clap=synth_clap,hat=synth_hat,montee=synth_montee).items()}
for k in('shaker','main','mainf','caisse','caissef','tamb','tri','grelot','brosse','log','logb','conga','quinto','carillon'):KIT[k]=[a for _,a in P[k]]
KIT['cymb']=[a for n,a in P['cymb'] if a.shape[1]>SR*4][:3]
def blsaw(f,t,n):
    x=0
    for h in range(1,n+1):
        if f*h>14000:break
        x=x+np.sin(2*np.pi*f*h*t+h*1.7)/h
    return x
def synthe(n,l,v):
    """pincé doux, un peu désaccordé, qui se referme"""
    f=440*2**((n-69)/12);t=T_(min(1.6,l+.9));o=0
    for h in range(1,12):
        if f*h>12000:break
        o=o+np.stack([np.sin(2*np.pi*f*h*(1+d)*t+h) for d in(-.0022,.0022)])/h**1.15*np.exp(-t*(2.6+h*1.5))
    return o*(1-np.exp(-t*400))*np.where(t>l,np.exp(-(t-l)*5),1)*.09*v
def cristal(n,l,v):
    f=440*2**((n-69)/12);t=T_(1.8);m=np.sin(2*np.pi*f*3.5*t)*np.exp(-t*7)*1.1;x=np.sin(2*np.pi*f*t+m)*np.exp(-t*3.2)+.35*np.sin(2*np.pi*f*2.003*t)*np.exp(-t*4.5);return np.stack([x,x])*(1-np.exp(-t*900))*.12*v
def halo(n,l,v,_c={}):
    """nappe large : sept voix par oreille, filtrée"""
    k=(n,round(l,3))
    if k not in _c:
        f=440*2**((n-69)/12);t=T_(l+.9);R=np.random.default_rng(n);o=np.zeros((2,len(t)))
        for c in(0,1):
            for d in R.uniform(-.006,.006,4):o[c]+=blsaw(f*(1+d),t+R.uniform(0,.01),14)
        o=sosfilt(butter(2,min(5200,f*5)/(SR/2),output='sos'),o);e=np.minimum(1,t/.35)*np.where(t>l,np.exp(-(t-l)*4),1);_c[k]=(o*e*.016).astype(np.float32)
    return _c[k]*v
# ---------- lecture des échantillons
SOUT={'violons','altos','celli','violon','flute','flute2','hautbois','clari','cor'}
ATT=dict(violons=.05,altos=.07,celli=.07,violon=.05,flute=.03,flute2=.03,hautbois=.02,clari=.02,cor=.03)
def note(ins,n,l,v,court=False):
    if ins=='synthe':return synthe(n,l,v)
    if ins=='cristal':return cristal(n,l,v)
    if ins=='halo':return halo(n,l,v)
    h,a=min(B[ins],key=lambda x:abs(x[0]-n)+(.6 if x[0]<n-4 else 0));r=2**((n-h)/12);sout=ins in SOUT
    rel={'harpe':.9,'piano4':.45,'piano8':.5,'glock':1.5,'marimba':.8}.get(ins,.28 if sout else .35);dur=l+rel
    if ins in('pizzv','pizzc','contrebasse','spic','spicc','marimba','glock'):dur=max(dur,1.6 if ins!='glock' else 3)
    off=ATT.get(ins,0)*(1.6 if court else 1) if sout else 0
    m=min(int(dur*SR),int((a.shape[1]-off*SR-2)/r))
    if m<200:return np.zeros((2,10))
    x=off*SR+np.arange(m)*r;i=x.astype(int);f=(x-i).astype(np.float32);o=a[:,i]*(1-f)+a[:,i+1]*f
    t=np.arange(m)/SR;e=np.ones(m,np.float32)
    if sout:
        k=int(min(.07 if ins not in('altos','celli') else .16,l*.4)*SR);e[:k]=np.sin(np.linspace(0,np.pi/2,k))**1.4
        if l>1.2:e*=1+.12*np.sin(np.pi*np.minimum(1,t/l))
    j=int(l*SR)
    if ins not in('pizzv','pizzc','contrebasse','spic','spicc','marimba','glock') and j<m:e[j:]*=np.cos(np.linspace(0,np.pi/2,m-j))**2
    k=min(m,int(.03*SR));e[-k:]*=np.linspace(1,0,k)
    return o*e*(v**1.25)
def salle(duree,clair,pre,seed):
    """réponse d'une grande salle : premières réflexions puis queue dense, les aigus s'éteignent plus vite"""
    R=np.random.default_rng(seed);n=int((duree*1.4+pre)*SR);o=np.zeros((2,n));t=np.arange(n)/SR
    for c in(0,1):
        x=R.standard_normal(n)
        for lo,hi,k,g in((90,300,.95,.7),(300,900,1,.95),(900,2600,.85,.8),(2600,6500,.55,.5*clair),(6500,13000,.3,.3*clair)):o[c]+=bp(x,lo,hi)*np.exp(-6.9*t/(duree*k))*g*np.sqrt(1000/(hi-lo))
        o[c]*=np.minimum(1,t/.02);o[c]=np.concatenate([np.zeros(int(pre*SR)),o[c][:-int(pre*SR)]])
        for q in range(9):o[c][int((.009+R.uniform(0,.055))*SR)]+=R.choice([-1,1])*R.uniform(1,2.4)
    return o/np.sqrt((o**2).sum(1,keepdims=True))
def boucle(ev,L):
    """pose les notes sur un anneau de L échantillons : la fin se prolonge au début, la boucle est parfaite"""
    b=np.zeros((2,L),np.float32)
    for p,x in ev:
        p%=L;x=x[:,:L];n=x.shape[1];k=min(n,L-p);b[:,p:p+k]+=x[:,:k]
        if n>k:b[:,:n-k]+=x[:,k:]
    return b
def conv(b,ir):
    L=b.shape[1];i=np.zeros((2,L));m=min(L,ir.shape[1]);i[:,:m]=ir[:,:m];return irfft(rfft(b)*rfft(i),L).astype(np.float32)
def echo(b,d,g=.42,n=4):
    o=np.zeros_like(b)
    for k in range(1,n+1):o+=(np.roll(b,int(d*k),1) if k%2 else np.roll(b[::-1],int(d*k),1))*g**k*np.array([[1.],[.55]] if k%2 else [[.55],[1.]],np.float32)
    return o
def filt(b,lo=None,hi=None):
    L=b.shape[1];F=rfft(b);f=np.fft.rfftfreq(L,1/SR);g=1
    if lo:g=g/np.sqrt(1+(lo/np.maximum(f,1))**4)
    if hi:g=g/np.sqrt(1+(f/hi)**4)
    return irfft(F*g,L).astype(np.float32)
# niveau (dB), panoramique, réverbération, écho, passe-haut, passe-bas
VOIE=dict(lead=(1.5,0,.34,.16,170,14000),lead2=(-4.5,.22,.4,.1,190,12000),contre=(-6.5,-.2,.36,0,90,5200),arp=(-4.5,-.12,.34,.1,85,15000),nappe_a=(-10,.18,.5,0,130,5000),nappe_v=(-9,-.22,.55,0,190,9500),celli=(-7.5,.06,.36,0,45,3200),halo_a=(-11,0,.5,0,180,3800),
 bat=(0,0,.12,0,32,None),basse=(-1,0,.08,0,38,3500),rythme=(-4.5,0,.26,.16,180,9000),bat2=(-2,0,.14,0,36,None),pluie=(-3,0,.3,.22,320,9500),envol=(-2,0,.45,.12,300,9500),halo=(-5,0,.45,0,260,7000),eclat=(-7,0,.45,.18,500,None))
def rendre(z,N,beats,parts):
    q=60/z['bpm'];L=next_fast_len(int(round(beats*q*SR)),True);q=L/SR/beats;tot=np.zeros((2,L),np.float32);R=random.Random(1)
    ir=salle(3.0 if z['bpm']<84 else 2.2,1 if z['kit']!='epique' else .8,.022,3)
    noms=dict(lead=z['lead'],lead2=z['lead2'],contre=z['contre'],arp=z['arp'],nappe_a='altos',nappe_v='violons',celli='celli',halo_a='halo',basse='contrebasse',rythme=z['rythme'],pluie='synthe',envol='violons',halo='halo',eclat='glock')
    for k in parts:
        src=N.get(k) if k!='halo_a' else N['halo'] if z.get('nappe') else None
        if not src:continue
        ev=[]
        if k.startswith('bat'):
            for b,_,d,v in src:
                x=KIT[d][R.randrange(len(KIT[d]))];pan={'shaker':.3,'conga':-.35,'quinto':.35,'log':.4,'logb':-.4,'tamb':-.3,'hat':.2,'tri':.45}.get(d,0);g={'shaker':.5,'cymb':.4,'tri':.35,'carillon':.35,'brosse':.6,'hat':.55,'montee':.5,'kick':1.15,'clap':1.1}.get(d,.85)*v
                ev.append((int(b*q*SR),(x*np.array([[1-max(0,pan)],[1+min(0,pan)]])*g).astype(np.float32)))
        else:
            for b,l,n,v in src:
                x=note(noms[k],n if k!='halo_a' else n-12,l*q,v,l<=.75).astype(np.float32)
                if k in('rythme','pluie','arp'):p=(n%7-3)/9;x=x*np.array([[1-max(0,p)],[1+min(0,p)]],np.float32)
                ev.append((int(b*q*SR),x))
            if k=='basse':   # rondeur : une sinusoïde sous la corde pincée, avec un peu de grain pour les petits haut-parleurs
                for b,l,n,v in src:f=440*2**((n-69)/12);t=T_(.75);s=np.tanh(2*np.sin(2*np.pi*f*t))*np.exp(-t*4.2)*(1-np.exp(-t*300))*.12*v;ev.append((int(b*q*SR),np.stack([s,s]).astype(np.float32)))
        b=boucle(ev,L);g,p,rv,ec,lo,hi=VOIE[k];b=filt(b,lo,hi)
        r=np.sqrt(np.mean(b**2))+1e-9;b=b/r*.055*10**(g/20)*np.array([[1-max(0,p)],[1+min(0,p)]],np.float32)
        s=b
        if ec:s=s+echo(b,.75*q*SR)*ec*2
        tot+=s+conv(s,ir)*rv
    return tot,L
def finir(a,lufs,L,clair=False):
    c=np.concatenate([a[:,-SR*3:],a,a[:,:SR*3]],1);mi=c.mean(0);co=(c[0]-c[1])/2*.68;c=np.stack([mi+co,mi-co]);c=Pedalboard([PeakFilter(320,-1.5,.8),HighShelfFilter(*((3200,5.5,.6) if clair else (8500,2))),Compressor(-19,1.8,18,220)])(c.astype(np.float32),SR)
    c=c*10**((lufs-pyloudnorm.Meter(SR).integrated_loudness(c.T.astype(np.float64)))/20);c=Pedalboard([Limiter(-1.2,150)])(c.astype(np.float32),SR)
    c=c/max(1,np.abs(c).max()/.94)
    return c[:,SR*3-int(.25*SR):SR*3+L+int(.6*SR)]
if __name__=='__main__':
    for n in Z:verifier(n,Z[n])
    for n in(sys.argv[1:] or Z):
        z=Z[n];verifier(n,z);N,beats=compose(z,random.Random(zlib.crc32(n.encode())));ico=[]
        for c,parts,lufs,opt in(('a',('lead','lead2','contre','arp','nappe_a','nappe_v','celli','halo_a'),-16.5,['-ac','2','-b:a','96k']),('b',('bat','basse','rythme'),-19.5,['-ac','1','-b:a','56k']),('c',('bat2','pluie','envol','halo','eclat'),-20,['-ac','1','-b:a','56k'])):
            a,L=rendre(z,N,beats,parts);w=finir(a,lufs,L,c=='a');os.makedirs('/tmp/lib/wav',exist_ok=True);f=f'/tmp/lib/wav/{n}_{c}';wavfile.write(f+'.wav',SR,(w.T*32767).clip(-32768,32767).astype(np.int16))
            subprocess.run(['ffmpeg','-v','error','-y','-i',f+'.wav','-ar','32000',*opt,f+'.mp3'],check=True);ico.append(base64.b64encode(open(f+'.mp3','rb').read()).decode())
        open(f'{n}.js','w').write(f'MUSIQUE("{n}",{L/SR:.6f},{ico!r})'.replace("'",'"'));print(n,f'{L/SR:.1f}s',os.path.getsize(f'{n}.js')//1024,'Ko',flush=True)
