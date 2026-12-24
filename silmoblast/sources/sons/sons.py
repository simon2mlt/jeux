"""Bruitages de Silmoblast : notes d'instruments réels et impacts composés à partir de la même banque (voir musique/banque.py)."""
import sys,os,subprocess,numpy as np;ici=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(ici,'../musique'))
import compose as K
from compose import SR,note,KIT,bp,T_,salle,cristal,synthe
from scipy.io import wavfile
from scipy.signal import fftconvolve,butter,sosfilt
P=K.P;R=np.random.default_rng(5);IR=salle(1.1,1,.008,9)
def pose_(l,*ev):
    o=np.zeros((2,int(l*SR)))
    for t,g,x in ev:
        i=int(t*SR);k=min(x.shape[1],o.shape[1]-i)
        if k>0:o[:,i:i+k]+=x[:,:k]*g
    return o
def st(x):return np.stack([x,x])
def fin(n,o,rv=.2,crete=.9,q='64k',sat=1.0):
    m=o.mean(0);r=fftconvolve(m,IR.mean(0))[:len(m)];m=m+r*rv*np.sqrt(np.mean(m**2)/(np.mean(r**2)+1e-12));m=np.tanh(m/np.abs(m).max()*1.2*sat)
    k=int(.12*SR);m[-k:]*=np.linspace(1,0,k)**2;m=m/np.abs(m).max()*crete;w=f'/tmp/lib/wav/s_{n}.wav';wavfile.write(w,SR,(m*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-ac','1','-ar','44100','-b:a',q,f'{ici}/mp3/{n}.mp3'],check=True)
def vit(x,r):i=np.arange(int((x.shape[1]-2)/r))*r;j=i.astype(int);f=i-j;return x[:,j]*(1-f)+x[:,j+1]*f
# --- une note par matière d'univers, à trois hauteurs
def bois(n):return pose_(1.0,(0,1,note('marimba',n,.8,1)),(0,.25,note('pizzv',max(n,55),.4,.8)))
def verre(n):return pose_(1.3,(0,.6,cristal(n,1,1.6)),(0,.5,note('glock',n+12,1,.9)),(0,.35,note('harpe',n,1,.9)))
def glace(n):return pose_(1.5,(0,.8,note('glock',n+12,1.2,1)),(0,.35,cristal(n+12,1,1)),(0,.5,note('piano4',n,1,.8)))
def grave(n):return pose_(1.0,(0,1,note('pizzc',n-12,.8,1)),(0,.6,note('marimba',n-12,.8,1)),(0,.3,note('marimba',n,.5,.9)))
def vent(n):return pose_(1.2,(0,.9,note('harpe',n,1,1)),(0,.5,note('marimba',n,.8,.9)),(0,.25,note('glock',n+12,.8,.6)))
def corde(n):return pose_(1.2,(0,1,note('harpe',n,1,1)),(0,.6,note('pizzv' if n>=58 else 'pizzc',n,.6,1)))
def bonbon(n):return pose_(1.1,(0,.7,note('glock',n+12,.9,1)),(0,.8,note('marimba',n,.8,1)),(0,.3,synthe(n,.5,1)))
def cuivre(n):return pose_(1.0,(0,.8,note('pizzv',max(n,55),.5,1)),(0,.7,note('piano8',n,.6,1)),(0,.4,note('glock',n+12,.6,.8)))
for k,f in dict(bois=bois,verre=verre,glace=glace,grave=grave,flute=vent,corde=corde,bonbon=bonbon,cuivre=cuivre).items():
    for n in(60,72,84):fin(f'n_{k}_{n}',f(n),.22)
# --- pose d'une pièce : bois plein, corps grave, petit éclat
bo=[a for _,a in P['bois']];lg=[a for _,a in P['logb']];ck=[a for _,a in P['claves']]
def corps(f0,f1,d):t=T_(.35);return st(np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*30))/SR)*np.exp(-t*d))
for i in range(3):fin(f'pose{i}',pose_(.5,(0,.75,vit(bo[i],.8+.07*i)),(0,.75,corps(260,120+8*i,16)),(0,.5,vit(lg[i%2],1.1)),(0,.1,vit(ck[i%2],1.3)),(.004,.10,st(bp(R.standard_normal(3000),2500,9000)*np.exp(-np.arange(3000)/500)))),.1)
# --- éclats : un bloc qui casse
def debris(l,n,lo,hi,ch=1.):
    ev=[]
    for _ in range(n):
        t=R.uniform(0,1)**1.8*l*.6;f=R.uniform(lo,hi);d=R.uniform(35,120);x=T_(.12);ev.append((t,R.uniform(.15,1)*(1-t/l)*ch,st(np.sin(2*np.pi*f*x)*np.exp(-x*d)+bp(R.standard_normal(len(x)),f*.6,min(15000,f*1.7))*np.exp(-x*d*1.3)*.9)))
    return pose_(l,*ev)
for i in range(4):fin(f'casse{i}',pose_(.4,(0,1,debris(.4,16,1500,6500)),(0,.6,vit(ck[i%2],.7+.12*i)),(0,.35,corps(330,170,28))),.12,.85)
# --- impact d'une ligne, puis gros impact
sub=lambda f0,f1,l,d:(lambda t:st(np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*9))/SR))*np.exp(-t*d)))(T_(l))
cy=[a for n,a in P['cymb'] if a.shape[1]>SR*4]
fin('ligne',pose_(1.1,(0,.8,sub(190,75,.8,5.5)),(0,.5,KIT['caisse'][0]),(0,.35,debris(.7,40,1800,9000)),(0,.12,cy[0])),.3)
fin('impact',pose_(2.0,(0,1,sub(230,52,1.6,2.8)),(0,.9,KIT['caissef'][0]),(0,.35,KIT['mainf'][0]),(0,.5,debris(1.3,110,900,9000)),(0,.35,cy[1])),.4,.95,sat=1.5)
# --- grondement : la membrane tremble, c'est ce qu'on sent dans la main
t=T_(1.5);g=np.sin(2*np.pi*152*t)*.7+np.sin(2*np.pi*76*t)*.6;g*=(.5+.5*np.sign(np.sin(2*np.pi*27*t))*np.minimum(1,np.abs(np.sin(2*np.pi*27*t))*4))*np.minimum(1,t/.03)*np.exp(-t*1.7);fin('gronde',st(np.tanh(g*2.2)),.05,.95)
# --- montée avant un grand moment
t=T_(.75);x=R.standard_normal(len(t));e=(t/.7).clip(0,1)**2;so=sum(bp(x,300*2**k,600*2**k)*np.clip(1-np.abs(t/.7*5-k),0,1) for k in range(5));fin('montee',pose_(.75,(0,1,st(so*e)),(0,.25,st(np.sin(2*np.pi*np.cumsum(130*2**(t/.7*2))/SR)*e)),(0,.3,vit(KIT['mainf'][0],1)*0)),.25,.8)
# --- tonals en do (sans tierce : ils vont aussi bien en majeur qu'en mineur)
PE=[60,62,67,69,72,74,79,81,84,86,91,93,96]
fin('glisse',pose_(1.9,*[(k*.042,.5+.03*k,note('harpe',n,1.4,.8)) for k,n in enumerate(PE)],*[(k*.042+.02,.35,note('glock',n+12,1,.5)) for k,n in enumerate(PE) if n<88]),.35,.85)
fin('fete',pose_(3.6,(0,.7,KIT['caissef'][0]),(0,.45,cy[1]),(0,.8,sub(200,65,1.2,3.5)),*[(k*.035,.45,note('harpe',n,2,.8)) for k,n in enumerate(PE)],*[(.02,.55,note('violons',n,2.4,.9)) for n in(72,79,84)],*[(.02,.6,note('cor',n,2.2,1)) for n in(48,55)],*[(.02,.5,note('celli',n,2.4,1)) for n in(36,43)],*[(.5+k*.11,.5,note('glock',n,1.6,.8)) for k,n in enumerate([84,91,96,103])],(.1,.4,KIT['carillon'][1])),.4,.95)
fin('gemme',pose_(1.2,(0,.6,note('glock',91,1,1)),(.05,.6,note('glock',96,1,1)),(.1,.6,note('glock',103,1,.9)),(0,.4,KIT['tri'][0])),.3,.7)
print(sum(os.path.getsize(f'{ici}/mp3/{f}') for f in os.listdir(ici+'/mp3'))//1024,'Ko')
