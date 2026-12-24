"""Banque d'instruments réels : VSCO 2 CE (Versilian Studios, CC0) et piano Salamander (A. Holm, CC-BY 3.0).
Prépare les échantillons : coupe le silence, mesure la vraie hauteur, met tous les niveaux à égalité."""
import glob,os,re,pickle,subprocess,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
SR=44100;L=os.environ.get('SB_BANQUE','/tmp/lib');V=L+'/vsco/'
NOM={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def lire(f):
    if f.endswith('.mp3'):
        b=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
        return np.frombuffer(b,np.float32).reshape(-1,2).T.copy()
    a,s=sf.read(f,dtype='float32',always_2d=True);a=a.T
    if a.shape[0]==1:a=np.repeat(a,2,0)
    a=a[:2]
    return resample_poly(a,SR,s,axis=1).astype(np.float32) if s!=SR else a
def debut(a,seuil=.03):
    m=np.abs(a).max(0);i=int(np.argmax(m>m.max()*seuil));return a[:,max(0,i-60):]
def f0(a,att,tol=14):
    """hauteur (MIDI, avec décimales) la plus proche d'une hauteur attendue à l'octave près"""
    x=a.mean(0);d=int(.12*SR);x=x[d:d+int(.9*SR)] if len(x)>d+SR//3 else x
    n=1<<18;S=np.abs(np.fft.rfft(x*np.hanning(len(x)),n));fr=np.fft.rfftfreq(n,1/SR);best=None
    for m in np.arange(att-tol,att+tol+.01,.05):
        f=440*2**((m-69)/12)
        if f*2>SR/2:continue
        s=0
        for h in range(1,7):
            if f*h>12000:break
            i=int(round(f*h*n/SR));w=max(1,int(i*.003));s+=np.sqrt(S[i-w:i+w+1].max())/h**.35
        s-=.0
        if best is None or s>best[0]:best=(s,m)
    return best[1]
def nom(f,motif):
    m=re.search(motif,os.path.basename(f));return 12*(int(m[2])+1)+NOM[m[1][0]]+('#' in m[1])
INSTR=dict(violons='Strings/Violin Section/susVib/*',altos='Strings/Viola Section/susvib/*',celli='Strings/Cello Section/susvib/*',
 pizzv='Strings/Violin Section/Pizz/*_v1_*',pizzc='Strings/Cello Section/pizzT/*',spic='Strings/Violin Section/Spic/*rr1*',spicc='Strings/Cello Section/spic/*',
 harpe='Strings/Harp/*',violon='Strings/Solo Violin/Arco Vib/*',flute='Woodwinds/Flute/expvib/*',flute2='Woodwinds/Flute/susvib/*',hautbois='Woodwinds/Oboe/Vib/*',
 clari='Woodwinds/Clarinet/susLong/*_v1_*',cor='Brass/F Horn/sus/*',glock='Percussion/Glock/*',marimba='Percussion/Marimba/*',contrebasse='Strings/Solo Contrabass/Pizz/*')
def tout():
    c=L+'/cache/banque.pkl'
    if os.path.exists(c):return pickle.load(open(c,'rb'))
    B={}
    for k,g in INSTR.items():
        l=[]
        for f in sorted(glob.glob(V+g)):
            a=debut(lire(f));n=nom(f,r'_([A-G]#?)(\d)[_.]');h=f0(a,n+12 if k not in('harpe','glock','marimba') else n,3 if k in('harpe','marimba') else 14);l.append([n,h,a])
        ec=np.median([h-n for n,h,a in l]);oct_=12*round(ec/12);ok=[]
        for n,h,a in l:
            e=h-n-oct_
            if abs(e)>.8:e=float(np.median([x-y for y,x,_ in l])-oct_)
            r=np.sqrt(np.mean(a[:,:SR]**2))+1e-9;ok.append((n+oct_+e,a[:,:SR*9]*(.08/r)))
        B[k]=sorted(ok,key=lambda x:x[0]);print(k,len(ok),'octave',oct_,[round(x[0],1) for x in B[k]],[round(x[1].shape[1]/SR,1) for x in B[k]][:6],flush=True)
    for k in('4','8'):
        l=[]
        for f in glob.glob(f'{L}/piano-mp3-velocity{k}/package/audio/*.mp3'):
            a=debut(lire(f),.01);n=nom(f,r'^([A-G]#?)(\d)v')
            if 30<=n<=98:l.append((float(n),a[:,:SR*9]))
        B['piano'+k]=sorted(l,key=lambda x:x[0])
        r=np.median([np.sqrt(np.mean(a[:,:SR]**2)) for n,a in l if 55<n<75]);B['piano'+k]=[(n,a*(.08/r)) for n,a in B['piano'+k]];print('piano',k,len(l))
    P={}
    for k,g in dict(shaker="VSCO 1 Percussion/varWood/Camo's Shaker/*",main='VSCO 1 Percussion/drums/other/ethnic/giant/hand/*_mp_*',mainf='VSCO 1 Percussion/drums/other/ethnic/giant/hand/*_f_*',caisse='Percussion/BDrumNewhit_v3*',caissef='Percussion/BDrumNewhit_v5*',
      tamb='Percussion/Tamb1-Hit_v1*',tambs='Percussion/Tamb1-Shake*',tri='Percussion/Triangle3-Hit_v1*',grelot='Percussion/Sleighbells*',brosse='Percussion/Snare2-taps_v2*',log='Percussion/LogDrumHi*_v2*',logb='Percussion/LogDrumLo*_v2*',conga='Percussion/Conga-HitN_v2*',quinto='Percussion/Quinto-HitN_v2*',tumba='Percussion/Tumba-HitN_v2*',
      carillon='Percussion/BellTree*',cymb='VSCO 1 Percussion/varMetal/Cymbals/susp/*',claves='Percussion/Claves*',bois='Percussion/TB_hit*').items():
        P[k]=[]
        for f in sorted(glob.glob(V+g)):
            a=debut(lire(f),.02);r=np.abs(a).max();P[k].append((os.path.basename(f),a[:,:SR*7]*(.5/r)))
        print(k,len(P[k]),[round(x.shape[1]/SR,1) for _,x in P[k]][:8])
    pickle.dump((B,P),open(c,'wb'),4);return B,P
if __name__=='__main__':tout()
