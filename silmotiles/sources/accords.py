N='C C# D Eb E F F# G Ab A Bb B'.split()
T={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'o':(0,3,6),'o7':(0,3,6,9),'hd':(0,3,6,10),'+':(0,4,8),'s4':(0,5,7)}
def accord(notes,a,b):
    w=[0]*12;tot=0;bas=None
    for t,p,d,v in notes:
        o=min(b,t+d)-max(a,t)
        if o>.02:
            o=min(o,(b-a))
            if t<a-1e-6:o*=.6
            k=o*(1.3 if p<60 else 1); w[p%12]+=k; tot+=k
            if o>=(b-a)*.12 and (bas is None or p<bas):bas=p
    if not tot:return None
    best=None
    for r in range(12):
        for n,iv in T.items():
            s=sum(w[(r+i)%12] for i in iv)/tot
            pr=min(w[(r+i)%12] for i in iv[:3])/tot
            sc=s-.035*(len(iv)-3)*2+(.08 if bas is not None and bas%12==r else 0)+min(pr,.06)*1.5-(.06 if n in('+','o','s4') else 0)
            if best is None or sc>best[0]:best=(sc,r,n,s)
    return best[1],best[2],round(best[3],2),bas
