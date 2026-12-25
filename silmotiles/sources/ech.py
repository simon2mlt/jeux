import re,base64,subprocess,json,os
O={}
def enc(src,dur,br,fade,ch=1,pre=''):
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',f'{pre}silenceremove=start_periods=1:start_threshold=-52dB,atrim=0:{dur},afade=t=out:st={dur-fade}:d={fade},loudnorm=I=-20:TP=-3:LRA=20' if False else f'{pre}atrim=0:{dur},afade=t=out:st={dur-fade}:d={fade}','-ac',str(ch),'-ar','44100','-b:a',br,'-map_metadata','-1','/tmp/o.mp3'],check=True)
    return base64.b64encode(open('/tmp/o.mp3','rb').read()).decode()
S={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
pi={}
for f in sorted(os.listdir('ech')):
    m=re.match(r'p_([A-G])(s?)(\d)\.mp3',f)
    if not m:continue
    n=S[m[1]]+(1 if m[2] else 0)+12*(int(m[3])+1)
    if n<24 or n>102:continue
    pi[n]=enc('ech/'+f,6.5 if n<60 else 5 if n<80 else 3,'80k',1.6 if n<80 else .8)
open('/root/jeu/sons/piano.js','w').write('// Piano à queue Salamander (Alexander Holm, CC BY 3.0)\nSONS('+json.dumps({'piano':pi},separators=(',',':'))+')\n')
G={'string_ensemble_1':('cordes',[48,53,57,60,64,67,71,76],4.5,'64k'),'choir_aahs':('choeur',[55,60,64,67,72],4.5,'56k'),'orchestral_harp':('harpe',[43,50,55,60,64,69,74,79,84],2.8,'56k'),
'celesta':('celesta',[60,67,72,79,84,91],2,'56k'),'music_box':('boite',[60,67,72,79,86],2.4,'56k'),'acoustic_guitar_nylon':('guitare',[40,45,50,55,59,64,69,74,79],3,'64k'),'pizzicato_strings':('pizz',[43,50,57,62,67,72,79],1.2,'56k')}
NB=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];orc={}
for k,(nom,ns,dur,br) in G.items():
    t=open(f'ech/{k}.js').read();orc[nom]={}
    for n in ns:
        key=f'{NB[n%12]}{n//12-1}';m=re.search(r'"'+key+r'"\s*:\s*"data:audio/mp3;base64,([^"]+)"',t)
        open('/tmp/i.mp3','wb').write(base64.b64decode(m[1]));
        d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','/tmp/i.mp3']))
        dd=min(dur,d);orc[nom][n]=enc('/tmp/i.mp3',dd,br,min(.5,dd/3))
    print(nom,'durée src',round(d,2))
open('/root/jeu/sons/orchestre.js','w').write('// Orchestre FluidR3 (Frank Wen, licence MIT)\nSONS('+json.dumps(orc,separators=(',',':'))+')\n')
