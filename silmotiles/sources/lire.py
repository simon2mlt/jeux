import mido,sys
def charge(f):
    m=mido.MidiFile(f);T=m.ticks_per_beat;out=[];ts=[]
    for i,tr in enumerate(m.tracks):
        t=0;on={};nm='';notes=[]
        for x in tr:
            t+=x.time
            if x.type=='track_name':nm=x.name
            if x.type=='time_signature':ts.append((t/T,x.numerator,x.denominator))
            if x.type=='note_on' and x.velocity>0:on.setdefault((x.note,x.channel),[]).append((t,x.velocity))
            elif x.type in('note_off','note_on') and on.get((x.note,x.channel)):
                a,v=on[(x.note,x.channel)].pop(0);notes.append((a/T,x.note,(t-a)/T,v))
        if notes:out.append((nm,sorted(notes)))
    return out,sorted(set(ts))
if __name__=='__main__':
    N='C C# D Eb E F F# G Ab A Bb B'.split()
    for f in sys.argv[1:]:
        o,ts=charge(f);print('##',f,ts[:8])
        for nm,n in o:
            print('  ',nm,len(n),'fin',round(max(a+d for a,_,d,_ in n),1),'moy',round(sum(p for _,p,_,_ in n)/len(n)),' '.join(f"{a:g}:{N[p%12]}{p//12-1}/{d:.2g}" for a,p,d,v in n[:9]))
