# Logo Silmoblast : S en blocs à facettes au centre d'un plateau
import colorsys
from playwright.sync_api import sync_playwright
from PIL import Image
T=1024;C=158;O=(T-5*C)/2  # 5 cases entières, bords coupés
hexa=lambda h:tuple(int(h[i:i+2],16) for i in(1,3,5))
def mix(a,b,k):a,b=hexa(a),hexa(b);return '#%02x%02x%02x'%tuple(round(x+(y-x)*k) for x,y in zip(a,b))
def bloc(x,y,c,o=1):
    X=O+x*C+3;Y=O+y*C+3;w=C-6;b=w*.17;p=lambda *q:' '.join(f'{X+a*1:.1f},{Y+d:.1f}' for a,d in q)
    cl=lambda k:mix(c,'#ffffff',k);fo=lambda k:mix(c,'#1a0030',k)
    return f'''<g opacity="{o}"><polygon points="{p((0,0),(w,0),(w-b,b),(b,b))}" fill="{cl(.55)}"/><polygon points="{p((0,0),(b,b),(b,w-b),(0,w))}" fill="{cl(.2)}"/><polygon points="{p((w,0),(w,w),(w-b,w-b),(w-b,b))}" fill="{fo(.22)}"/><polygon points="{p((0,w),(b,w-b),(w-b,w-b),(w,w))}" fill="{fo(.45)}"/><rect x="{X+b}" y="{Y+b}" width="{w-2*b}" height="{w-2*b}" fill="{c}"/><rect x="{X+b}" y="{Y+b}" width="{w-2*b}" height="{w-2*b}" fill="url(#f)"/></g>'''
def icone(S,aut):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{T}" height="{T}"><defs><linearGradient id="n" x2="0" y2="1"><stop stop-color="#3b1466"/><stop offset="1" stop-color="#1b0838"/></linearGradient><linearGradient id="f" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient><filter id="o" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#0c0020" flood-opacity=".75"/></filter></defs><rect width="{T}" height="{T}" fill="url(#n)"/>'
    for y in range(-1,6):
        for x in range(-1,6):s+=f'<rect x="{O+x*C+3}" y="{O+y*C+3}" width="{C-6}" height="{C-6}" fill="#0f0326" fill-opacity=".42" stroke="#6a3aa8" stroke-opacity=".35" stroke-width="3"/>'
    for (x,y),c in aut.items():s+=bloc(x,y,c)
    s+='<g filter="url(#o)">'
    for y,l in enumerate(['111','100','111','001','111']):
        for x,v in enumerate(l):
            if v=='1':s+=bloc(x+1,y,S[y])
    return s+'</g></svg>'
R,V,A='#ff3d86','#8b45f5','#14c4b4'
aut={}
for c,q in {A:[(-1,-1),(0,-1),(-1,0),(5,3),(5,4)],R:[(5,-1),(5,0),(4,-1),(-1,4),(-1,5),(0,5),(1,5)],V:[(-1,3),(5,1),(3,5),(4,5),(5,5)]}.items():
    for k in q:aut[k]=c
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page(viewport={'width':T,'height':T})
    for n,S in (('1',['#ffc21a']*5),('2',['#ffdc3a','#ffc42a','#ffa81f','#ff8a1c','#ff6a22'])):
        p.set_content(f'<style>body{{margin:0}}svg{{display:block}}</style>{icone(S,aut)}');p.screenshot(path=f'n{n}.png')
    b.close()
o=Image.new('RGB',(1300,512),'white')
for i,n in enumerate('12'):
    a=Image.open(f'n{n}.png').convert('RGB').resize((512,512),3);a.save(f'n{n}.png');o.paste(a,(i*650,0));o.paste(a.resize((100,100),3),(i*650+525,20));o.paste(a.resize((60,60),3),(i*650+540,150))
o.save('cmp.png')
