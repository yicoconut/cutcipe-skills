"""Transparent, time-based menu renderer. Logical grid matches the provided 1280 x 720 reference."""
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
import math
from player import character
S=2
def pts(p):
    return [(round(x*S),round(y*S)) for x,y in p]
def rect(d,x,y,r,b,col):
    d.rectangle([round(S*x),round(S*y),round(S*r)-1,round(S*b)-1],fill=col)
def path(d,p,c):
    d.polygon(pts(p),fill=c)
def line(d,p,c,size=1):
    d.line(pts(p),fill=c,width=round(S*size),joint="curve")
def sat(x):return max(0,min(1,x))
# Five-column bitmap type. The small splash uses the same pixels as the controls.
bits={
'A':[14,17,17,31,17,17,17],'B':[30,17,17,30,17,17,30],'C':[14,17,16,16,16,17,14],
'D':[30,17,17,17,17,17,30],'E':[31,16,16,30,16,16,31],'F':[31,16,16,30,16,16,16],
'G':[14,17,16,23,17,17,15],'H':[17,17,17,31,17,17,17],'I':[7,2,2,2,2,2,7],
'J':[7,2,2,2,2,18,12],'K':[17,18,20,24,20,18,17],'L':[16,16,16,16,16,16,31],
'M':[17,27,21,17,17,17,17],'N':[17,25,21,19,17,17,17],'O':[14,17,17,17,17,17,14],
'P':[30,17,17,30,16,16,16],'Q':[14,17,17,17,21,18,13],'R':[30,17,17,30,20,18,17],
'S':[15,16,16,14,1,1,30],'T':[31,4,4,4,4,4,4],'U':[17,17,17,17,17,17,14],
'V':[17,17,17,17,17,10,4],'W':[17,17,17,17,21,27,17],'X':[17,17,10,4,10,17,17],
'Y':[17,17,10,4,4,4,4],'Z':[31,1,2,4,8,16,31],
'a':[0,0,14,1,15,17,15],'b':[16,16,30,17,17,17,30],'c':[0,0,15,16,16,16,15],
'd':[1,1,15,17,17,17,15],'e':[0,0,14,17,31,16,14],'f':[3,4,15,4,4,4,4],
'g':[0,0,15,17,17,15,1,14],'h':[16,16,30,17,17,17,17],'i':[1,0,1,1,1,1,1],
'j':[1,0,1,1,1,1,1,6],'k':[8,8,9,10,12,10,9],'l':[2,2,2,2,2,2,1],
'm':[0,0,26,21,21,17,17],'n':[0,0,30,17,17,17,17],'o':[0,0,14,17,17,17,14],
'p':[0,0,30,17,17,30,16,16],'q':[0,0,15,17,17,15,1,1],'r':[0,0,22,25,16,16,16],
's':[0,0,15,16,14,1,30],'t':[4,4,15,4,4,4,3],'u':[0,0,17,17,17,17,15],
'v':[0,0,17,17,17,10,4],'w':[0,0,17,17,21,21,15],'x':[0,0,17,10,4,10,17],
'y':[0,0,17,17,17,15,1,14],'z':[0,0,31,2,4,8,31],
'0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,31],'2':[14,17,1,2,4,8,31],
'3':[30,1,1,14,1,1,30],'4':[2,6,10,18,31,2,2],'5':[31,16,30,1,1,17,14],
'6':[6,8,16,30,17,17,14],'7':[31,17,1,2,4,4,4],'8':[14,17,17,14,17,17,14],
'9':[14,17,17,15,1,2,12],'!':[1,1,1,1,1,0,1],"'":[1,1,0,0,0,0,0],' ':[0],
'.':[0,0,0,0,0,0,1],'-':[0,0,0,31,0,0,0],'_':[0,0,0,0,0,0,31],':':[0,1,0,0,1,0,0],
'?':[14,17,1,2,4,0,4],'%':[17,2,2,4,8,8,17]}
def width(ch):return {' ':3,'t':3,'f':4}.get(ch,max(bits.get(ch,bits["?"])).bit_length())
def px(d,word,x,y,col='#fff',scale=2.35,span=None,height=7,shadow=False):
    total=sum(width(ch)+1 for ch in word)-1
    if total<=0:return
    u=span/total if span else scale
    a=x-u*total/2
    for ch in word:
        w=width(ch)
        for i,row in enumerate(bits.get(ch,bits['?'])):
            for j in range(w):
                if row&(1<<(w-j-1)):
                    rect(d,a+j*u,y+i*scale,a+(j+1)*u,y+(i+1)*scale,col)
        a+=u*(w+1)

@lru_cache(None)
def stone():
    # Trace the front faces as separate polygons so bevel and slab depth stay sharp.
    im=Image.new('RGBA',(1280*S,215*S)); d=ImageDraw.Draw(im)
    letters=[
    [(346,64),(372,64),(368,78),(380,78),(376,93),(391,93),(395,78),(403,78),(406,64),(430,64),(414,140),(387,140),(394,108),(382,108),(378,123),(365,123),(369,108),(357,108),(348,140),(324,140)],
    [(439,64),(461,64),(446,140),(422,140)],
    [(469,64),(496,64),(494,78),(503,78),(501,93),(512,93),(516,64),(543,64),(533,140),(506,140),(510,116),(497,116),(498,101),(488,101),(481,140),(454,140)],
    [(552,64),(612,64),(611,78),(576,78),(575,93),(610,93),(609,108),(574,108),(573,124),(609,124),(608,140),(543,140)],
    [(621,64),(680,64),(681,78),(645,78),(646,124),(684,124),(685,140),(618,140)],
    [(689,64),(748,64),(752,93),(744,93),(745,101),(754,101),(760,140),(733,140),(728,108),(717,108),(720,140),(693,140)],
    [(758,64),(817,64),(835,140),(808,140),(803,116),(792,116),(796,140),(770,140)],
    [(826,64),(885,64),(889,78),(854,78),(858,93),(895,93),(899,108),(862,108),(870,140),(844,140)],
    [(894,64),(952,64),(958,78),(940,78),(962,140),(935,140),(915,78),(899,78)]]
    def move(p,q):
        return [(x+(640-x)*q*.043,y+q*24) for x,y in p]
    for q in [1-i*.1 for i in range(11)]:
        for p in letters:
            z=move(p,q)
            path(d,z,'#070608')
            line(d,z+[z[0]],'#060509',11)
            for x,y in z:rect(d,x-4.8,y-5,x+5,y+5,'#060509')
    for p in letters:
        for (x,y),(r,b) in zip(p,p[1:]+[p[0]]):
            a=(x,y);z=(r,b)
            if y==b and r<x: path(d,[a,z]+move([z,a],1),'#575150')
            elif (b-y)*(x-640)<0:path(d,[a,z]+move([z,a],1),'#312f2e')
    for p in letters:
        path(d,p,'#d5c9c4')
        for a,b in zip(p,p[1:]+[p[0]]):
            if a[1]==b[1]:
                line(d,[a,b],'#f4eae2' if a[0]<b[0] else '#aea5a0',1.6)
    # The cut-outs in R and A belong to the supplied title design.
    path(d,[(715,78),(724,78),(726,93),(717,93)],'#080607')
    for x,y,r,b in [(773,78,782,87),(795,78,804,87),(786,84,792,99),(781,90,798,100),(781,99,786,105),(793,99,798,105)]:
        path(d,[(x+(y-78)*.198,y),(r+(y-78)*.198,y),(r+(b-78)*.198,b),(x+(b-78)*.198,b)],'#070506')
    seams=[[(343,77),(368,77)],[(392,91),(411,91),(414,77),(427,77)],
           [(334,108),(343,108),(339,121),(353,121)],[(333,121),(342,121),(339,131),(349,131)],
           [(394,116),(412,116)],[(465,76),(453,76),(451,85)],[(514,76),(541,76)],
           [(509,116),(527,116),(525,130),(535,130)],[(550,84),(574,84)],
           [(579,139),(579,130),(599,130),(599,124)],[(620,87),(645,87)],[(630,88),(628,116),(619,116)],
           [(691,82),(700,82),(701,91),(715,91)],[(754,127),(744,127),(746,139)],
           [(768,100),(778,100),(779,108),(792,108)],[(809,123),(829,123)],
           [(837,108),(847,108),(851,123)],[(850,64),(852,70),(870,70),(872,78)],
           [(929,116),(952,116)],[(936,138),(947,138),(949,147)]]
    for seam in seams:
        line(d,[(x+1,y+1) for x,y in seam],'#f3eae6',1)
        line(d,seam,'#796e6b',1.5)
    return im

@lru_cache(None)
def splash(text):
    im=Image.new('RGBA',(S*246,S*32));d=ImageDraw.Draw(im)
    px(d,text,125,9,'#44330a',2.2,225)
    px(d,text,123,7,'#ffff16',2.2,225)
    return im.rotate(19.6,resample=Image.Resampling.BICUBIC,expand=True)

def button(d,x,y,w,h,theme='gray',down=False):
    face,top,bottom,base={
      'gray':('#464749','#606164','#37383a','#28292b'),
      'purple':('#5433a3','#7450c9','#452384','#321b64'),
      'red':('#922925','#bc3733','#802120','#651411'),
      'green':('#43852b','#74b74e','#326c1f','#234d1a')
    }[theme]
    rect(d,x,y,x+w,y+h,'#111213')
    rect(d,x+2,y+2,x+w-2,y+h-2,bottom)
    rect(d,x+2,y+2,x+w-3,y+h-7,top)
    rect(d,x+4,y+4,x+w-4,y+h-9,face)
    rect(d,x+4,y+h-8,x+w-4,y+h-7,'#797978' if theme=='gray' else top)
    rect(d,x+3,y+h-6,x+w-3,y+h-2,base)
    if down:
        rect(d,x+2,y+2,x+w-2,y+h-2,'#e9f5df')
        rect(d,x+4,y+5,x+w-4,y+h-5,'#325e22')

def stamp(d,rows,cols,x,y,s):
    for i,row in enumerate(rows):
        for j,k in enumerate(row):
            if k in cols:rect(d,x+j*s,y+i*s,x+(j+1)*s,y+(i+1)*s,cols[k])

def profile(d,drawlabel):
    button(d,51,505,196,57)
    button(d,249,505,57,57)
    rect(d,56,510,101,554,'#101219')
    rect(d,58,512,99,551,'#8e464a')
    path(d,[(58,512),(99,512),(99,520),(70,550),(58,550)],'#302733')
    stamp(d,['.rrr.........','..wrrr.......','...wwrrr.....','...rpprrrr...','..rpbpppwww..','..rppppppbwr.','...rppbbpprr.','....rpppprr..','....rprrr....','...rpr.......','..rpr........','.rpr.........'],{'r':'#cb5659','p':'#ff8e89','w':'#fff1dc','b':'#231617'},60,514,3)
    drawlabel(5,'Profile',150,522,81)
    stamp(d,['.....bbbb.....','....brrrrb....','....bwwwwb....','.....bwwb.....','.....bwwb.....','....bwtwwb....','...bwttttwb...','..bwwtttttwb..','..bwttttttwb..','..bwhhhhhhwb..','..bwhhhhhhwb..','...bwhhhhw b..'.replace(' ',''),'....bwwwwb....','.....bbbb.....'],{'b':'#121117','w':'#c8ccd9','t':'#9babbd','h':'#477ed9','r':'#b38066'},256,512,3)
    button(d,367,503,57,57)
    for i in range(3):rect(d,379,515+i*11,412,521+i*11,'white')
    button(d,859,503,57,57)
    rect(d,871,512,904,546,'#10151a');rect(d,873,514,902,543,'#4e5434')
    stamp(d,['aaaaaaaaaaaa','abbbbbbbbbba','abbbbaaabbba','abbbaababbba','abbbbbabbbba','abbbbaabbbba','abbbaababbba','abbaabbaaaba','abaaaaaaaaba','abbbbbbbbbba','aaaaaaaaaaaa'],{'a':'#a4b85b','b':'#363b21'},875,515,2.1)

def menu(t,config,custom,font):
    im=Image.new('RGBA',(1280*S,720*S));d=ImageDraw.Draw(im)
    op=config['opening'];press=op['press'];loading=t>=op['end']
    if config.get('title','').strip().upper() in ('MINECRAFT',''):
        im.alpha_composite(stone())
    else:
        size=98*S
        while font(size).getlength(config['title'])>930*S:size-=2
        d.text((640*S,105*S),config['title'],anchor='mm',font=font(size),fill='#f2eae0',stroke_width=5*S,stroke_fill='#090807')
    if config.get('splash'):
        sp=splash(config['splash']);k=1+.035*math.sin(t*7.2)
        sp=sp.resize((round(sp.width*k),round(sp.height*k)),Image.Resampling.LANCZOS)
        im.alpha_composite(sp,(round(S*947-sp.width/2),round(S*147-sp.height/2)))
    labels=config.get('labels',{}).get('menu',[])
    def drawlabel(index,default,x,y,span):
        label=labels[index] if len(labels)>index else default
        if label==default:px(d,label,x,y,span=span)
        elif all(ch in bits for ch in label):px(d,label,x,y,span=min(146,len(label)*12))
        else:d.text((x*S,(y+8)*S),label,anchor='mm',font=font(21*S),fill='white')
    if not loading:
        press_on=t>=press
        focus=t>=press-.58
        for i,(x,y,w,label,length,theme) in enumerate([
                (429,325,425,'Play',48,'green' if focus else 'gray'),
                (429,383,425,'Realms',77,'purple'),
                (429,442,425,'Marketplace',141,'gray'),
                (429,503,211,'Settings',97,'gray'),
                (644,503,210,'Quit',53,'red')]):
            down=press_on and i==0
            button(d,x,y,w,56,theme,down)
            if focus and i==0:
                for z in range(2):d.rectangle((S*(x-2)+z,S*(y-2)+z,S*(x+w+2)-z,S*(y+58)-z),outline='#ffffff',width=2)
            drawlabel(i,label,x+w/2,y+16+(4 if down else 0),length)
        profile(d,drawlabel)
    else:
        val=sat((t-op['end'])/(op['loading_end']-op['end']-.13))
        p=sat(val*1.18-.04*math.sin(7*val))
        rect(d,370,347,910,454,'#131417')
        rect(d,373,350,907,451,'#37383c')
        load=config.get('labels',{}).get('loading','Loading')+'...  '+str(round(100*p))+'%'
        if all(ch in bits for ch in load):px(d,load,640,370,scale=2.6)
        else:d.text((640*S,380*S),load,anchor='mm',font=font(23*S),fill='white')
        for i in range(28):
            x=389+18*i
            rect(d,x,411,x+15,432,'#99d37c' if i<round(p*28) else '#212327')
    name=config['character']
    sz=min(226,max(65,len(name)*12.3))
    rect(d,1083-sz/2-5,257,1083+sz/2+5,287,'#242323ad')
    if any(k not in bits for k in name):
        d.text((1083*S,271*S),name,anchor='mm',font=font(21*S),fill='white')
    else:px(d,name,1083,264,scale=2.35,span=sz)
    if custom is None:
        character(im,t,1083,557,S,7.15)
    else:im.alpha_composite(custom.resize((232*S,232*S),0),(967*S,325*S))
    return im.resize((1600,900),Image.Resampling.LANCZOS)
