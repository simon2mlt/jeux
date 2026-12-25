import json,sys
from lire import charge
from accords import T,N
import main  # arrangements retirés du jeu, gardés pour mémoire
Q=1/3
# id: (fichier, rangée en noires, segments [(a,b,octave)], coupes ou None, unité d'accord, pédale, tout[, batterie, début])
P={
'gnoss':('gnoss-0',.25,[(0,36,0),(36,68,0),(68,104,0)],None,4,1,.2),
'canon':('canon3-0',.25,[(8,40,0),(48,80,0),(88,128,0)],None,1,0,0),
'elise':('elise-0',.25,[(0,35,0),(35,57,0),(57,91,0)],None,.5,1,0),
'lune':('lune-0',Q,[(0,40,0),(40,68,0),(68,92,0)],None,2,1,.75),
'clair':('clair-0',.25,[(0,36,0),(36,81,0),(81,121.5,0)],None,4.5,1,.4),
'nocturne':('nocturne-0',.25,[(0,48,0),(48,72,0),(72,96,0)],None,1.5,1,.3),
'romance':('romance-0',Q,[(0,48,0),(48,78,0),(78,96,0)],None,1,1,.8),
'pathetique':('pathetique-0',.25,[(0,32,0),(32,48,0),(48,72,0)],None,1,1,.35),
'prelude':('prelude-0',.25,[(0,28,0),(28,56,0),(56,76,0)],None,4,1,1),
'largo':('hiver-0',.25,[(0,24,0),(24,48,0),(48,72,0)],None,1,0,.3),
'k545':('k545-0',.5,[(0,52,0),(52,112,0),(216,292,0)],None,2,0,0),
'grieg':('grieg-0',.5,[(4,68,0),(100,164,0),(164,228,0)],None,2,0,.4),
'arabesque':('arabesque-0',Q,[(0,40,0),(40,100,0),(100,152,0)],None,2,1,.6),
'hiver':('hiver-2',.5,[(0,44,0),(44,104,0),(104,132,0)],None,2,0,0),
'turque':('turque-0',.25,[(0,48,0),(48,96,0),(96,128,0)],None,1,0,0),
'fantaisie':('fantaisie-0',.25,[(16,56,0),(56,96,0),(128,160,0)],None,2,1,0),
'orage':('lune-2',.25,[(0,56,0),(56,112,0),(248,256,0)],[56,96,120],2,1,1),
'revol':('revol-0',.25,[(0,32,0),(32,72,0),(296,332,0)],None,2,1,1),
'rach5':('rach5-0',.25,[(0,36,0),(52,92,0),(92,132,0)],None,2,0,.3),
'path1':('path1-0',.5,[(44,108,0),(108,140,0),(316,396,0)],None,2,0,.5),
'path3':('path3-0',.5,[(0,68,0),(112,164,0),(212,244,0)],None,2,1,.6),
'bach2':('bach2-0',.25,[(0,48,0),(68,112,0),(112,152,0)],None,4,1,1),
'bach999':('bach999-0',.25,[(0,36,0),(36,84,0),(102,126,0)],None,3,1,1),
'toccata':('toccata-0',.25,[(0,64,0),(112,148,0),(156,180,0)],None,2,1,.6),
'capr24':('capr24-0',.25,[(0,64,0),(128,160,0),(160,192,0)],None,2,0,0),
'eolienne':('eolienne-0',1/6,[(1,33,0),(33,61,0),(133,149,0)],None,2,1,1),
'prel16':('prel16-0',.25,[(4,68,0),(68,100,0),(144,184,0)],None,2,1,.5),
'prel24':('prel24-0',.25,[(0,54,0),(114,153,0),(189,216,0)],None,3,1,1),
'prel4':('prel4-0',.25,[(1,33,0),(33,65,0),(65,97,0)],None,2,1,1),
'etude9':('etude9-0',.25,[(0,48,0),(48,84,0),(108,132,0)],None,3,1,.8),
'imp2':('imp2-0',Q,[(9,54,0),(54,111,0),(189,225,0)],None,3,1,0),
'imp3':('imp3-0',Q,[(8,40,0),(40,72,0),(72,136,0)],None,4,1,1),
'imp4':('imp4-0',.25,[(3,51,0),(93,129,0),(165,195,0)],None,3,1,0),
'recuerdos':('recuerdos-0',.125,[(0,18,0),(18,36,0),(60,84,0)],None,3,1,1),
'dies':('dies-0',.5,[(0,40,0),(40,108,0),(208,256,0)],None,2,0,.5),
'rach3':('rach3-0',Q,[(2,46,0),(54,102,0),(106,146,0)],None,2,1,.6),
'sonate1':('sonate1-0',Q,[(0,36,0),(36,84,0),(84,132,0)],None,2,1,1),
'minute':('minute-0',.5,[(12,60,0),(60,108,0),(108,204,0)],None,3,1,0),
'ballade':('ballade-0',.5,[(40,112,0),(1228,1292,0),(1292,1356,0)],None,2,1,.5),
'scria':('scria-0',.25,[(0,27,0),(27,60,0),(60,75,0)],None,1.5,1,.3),
'lunet':('lune-0',Q,[(0,56,0),(0,40,0),(40,56,1)],None,2,1,.8,'lent',16),
'hivert':('hiver-2',.5,[(0,44,0),(44,104,0),(104,132,0)],None,2,0,0,'drill',12),
'griegt':('grieg-0',.5,[(4,68,0),(100,164,0),(164,228,0)],None,2,0,.4,'drill',32),
}
import rap
for k,f in rap.P.items():P[k]=(f,.5,None,None,4,1,0)
def viterbi(n,L,u):
    k=int(round(L/u));et=[(r,m) for r in range(12) for m in('','m','7','m7','M7','o','hd','o7')]
    prev=None;back=[]
    for i in range(k):
        a,b=i*u,(i+1)*u;w=[0]*12;tot=0;bas=None
        for t,p,d,*_ in n:
            o=min(b,t+d)-max(a,t)
            if o>.02:
                x=o*(1.35 if p<60 else 1)*(1 if t>=a-1e-6 else .6);w[p%12]+=x;tot+=x
                if o>u*.1 and(bas is None or p<bas):bas=p
        sc=[]
        for r,m in et:
            if not tot:sc.append(0);continue
            iv=T[m];s=sum(w[(r+j)%12] for j in iv)/tot
            miss=sum(1 for j in iv[:3] if w[(r+j)%12]/tot<.03)
            sc.append(s-.05*(len(iv)-3)-.09*miss+(0 if bas is None else .12 if bas%12==r else .03 if (bas-r)%12 in iv else 0)-(.05 if m in('o','hd','o7','M7') else 0))
        if prev is None:prev=sc;back.append(None);continue
        bj=max(range(len(et)),key=lambda j:prev[j]);nb=[];ns=[]
        for j in range(len(et)):
            if prev[j]>=prev[bj]-.13:ns.append(prev[j]+sc[j]);nb.append(j)
            else:ns.append(prev[bj]-.13+sc[j]);nb.append(bj)
        prev=ns;back.append(nb)
    j=max(range(len(et)),key=lambda j:prev[j]);ch=[j]
    for i in range(k-1,0,-1):j=back[i][j];ch.append(j)
    ch.reverse();seg=[]
    for i,j in enumerate(ch):
        if seg and seg[-1][2]==j:seg[-1][1]=(i+1)*u
        else:seg.append([i*u,(i+1)*u,j])
    return [(a,b,et[j]) for a,b,j in seg]
def voix(r,m,pre):
    pcs=[(r+i)%12 for i in T[m]]
    if len(pcs)==4:pcs=[pcs[0],pcs[1],pcs[3]] if m!='o7' else pcs[:3]
    best=None
    import itertools
    opt=[[p for p in range(55,75) if p%12==c] for c in pcs]
    for v in itertools.product(*opt):
        v=sorted(v)
        if v[1]-v[0]<3 or v[2]-v[1]<3:continue
        c=sum(abs(a-b) for a,b in zip(v,pre))+max(0,v[2]-v[0]-12)*2
        if best is None or c<best[0]:best=(c,v)
    return best[1] if best else pre
res={}
for id,(src,q,seg,cut,u,ped,tout,*bt) in P.items():
    notes=[];L=0;cuts=[];BT=[]
    if callable(src):
        R,G,cuts,BT=src();notes=[(t,p,d,v,0) for t,p,d,v in R]+[(t,p,d,v,1) for t,p,d,v in G];L=cuts[-1]
    else:
        tr,_=charge(f'mid/{src}.mid')
        moy=[sum(x[1] for x in k)/len(k) for _,k in tr]
        if id=='dies':tr=[k for k in tr if k[0].split(':')[0] in('violinoA','viola','organo','soprano')]
        for a,b,oc in seg:
            g=[]
            for i,(_,k) in enumerate(tr):
                for t,p,d,v in k:
                    if a-1e-6<=t<b-1e-6:
                        if id=='elise' and a==57 and t>90.05:continue
                        if d<.07 and not(id in('hiver',)):continue  # ornements écrits trop courts
                        g.append((t-a+L,p,min(d,b-t),v,(0 if i==0 else 1) if id=='largo' else 0 if i<len(tr)-1 or len(tr)==1 else 1))
            if oc:g+=[(t,p+12,d,56,0) for t,p,d,v,m in g if m==0 and p<82 and not any(abs(x[0]-t)<.01 and x[1]>p for x in g)]
            notes+=g;L+=b-a;cuts.append(L)
        if cut:cuts=cut
    # doublons
    D={}
    for t,p,d,v,m in notes:
        k=(round(t,3),p)
        if k not in D or D[k][2]<d:D[k]=(t,p,d,v,m)
    notes=sorted(D.values(),key=lambda x:(x[0],-x[1]))
    # ligne de dessus = mélodie
    ts=sorted({round(n[0],3) for n in notes});mel=set();haut=[]
    for t in ts:
        G=[n for n in notes if abs(n[0]-t)<.002];top=max(n[1] for n in G)
        ten=[x[1] for x in haut if x[0]>t+.04]
        if not ten or top>=max(ten):mel.add((round(t,3),top))
        haut=[x for x in haut if x[0]>t+.04]+[(n[0]+n[2],n[1]) for n in G]
    if id=='largo':mel={(round(n[0],3),n[1]) for n in notes if n[4]==0}
    ac=viterbi([n for n in notes],L,u)
    pre=[58,62,67];pads=[]
    for a,b,(r,m) in ac:
        v=voix(r,m,pre);pre=v
        bs=min((n for n in notes if n[0]<b and n[0]+n[2]>a and n[1]<60),key=lambda n:n[1],default=None)
        pads.append([round(a/q*24),round(b/q*24),*v,bs[1]%12 if bs else r])
    if bt:
        noms=[]
        for i in range(int(L//4)):
            r,m=next((x for a,b,x in ac if a<=i*4+.01<b),ac[-1][2]);noms.append(N[r]+('m' if m[:1] in('m','o','h') else ''))
        BT=[x for x in rap.batterie(noms,0,bt[0],0,2) if x[2]>=bt[1]]
    out=[];lt=0
    fin=[b for a,b,_ in ac]
    hi=max(n[1] for n in notes);lo=min(n[1] for n in notes)
    for t,p,d,v,m in notes:
        me=(round(t,3),p) in mel
        if ped and(m or tout>0 or not me):
            e=next((b for b in fin if b>t+.01),L);d=max(d,min(e-t,d+4*q if m==0 else 12*q))
        top=max(n[1] for n in notes if abs(n[0]-t)<.002)
        V=(.78+.18*(p-lo)/(hi-lo)) if me else (.44 if m else .5)
        if m and not me and abs((t/q)%1)<.01 and any(abs(t-a)<.02 for a,_,_ in ac):V+=.08
        T24=round(t/q*24);out.append([T24-lt,p,max(4,round(d/q*24)),round(V*50),1 if me else 0]);lt=T24
    rows=round(L/q);assert abs(rows-L/q)<.01,(id,L/q)
    res[id]={'r':rows,'c':[round(c/q) for c in cuts],'t':tout,'n':out,'a':pads,'b':[[round(x[2]/q*24),['k8','sn','cl','hh','ho','b8'].index(x[0]),round(x[1]*30),*( [x[3],round(x[4]/q*24),x[5]+12] if len(x)>3 else [])] for x in sorted(BT,key=lambda x:x[2])]}
    print(id,'rangs',rows,'coupes',res[id]['c'],'notes',len(out),'bat',len(BT),'accords',' '.join(N[r]+m for a,b,(r,m) in ac[:8]))
def b36(n):
    s=''
    a='0123456789abcdefghijklmnopqrstuvwxyz'
    n=int(n)
    while True:
        s=a[n%36]+s;n//=36
        if not n:return s
js='// Partitions : domaine public (gravures du projet Mutopia, voir CREDITS). r = rangées, c = coupes des étoiles,\n// n = notes [écart en 1/24 de rangée, hauteur, durée, force, mélodie], a = accords des cordes, b = batterie [instant, instrument, force, hauteur, durée, glissé + 12]. Nombres en base 36.\nwindow.PARTITIONS={\n'
js+=',\n'.join(f'{k}:{{r:{v["r"]},c:{json.dumps(v["c"])},t:{v["t"]},n:"{" ".join(",".join(b36(x) for x in n) for n in v["n"])}",a:"{" ".join(",".join(b36(x) for x in a) for a in v["a"])}"{",b:" + chr(34) + " ".join(",".join(b36(x) for x in a) for a in v["b"]) + chr(34) if v["b"] else ""}}}' for k,v in res.items())+'\n};\n'
open('/home/claude/silmotiles/partitions.js','w').write(js);print(len(js))
