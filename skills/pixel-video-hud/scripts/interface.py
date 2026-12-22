"""Pixel Video HUD • story adventure."""
from pathlib import Path
from functools import lru_cache
import math
from PIL import Image,ImageDraw,ImageFont,ImageSequence

A=Path(__file__).resolve().parents[1]/"assets"
ink="#151928"
panel="#182033F2"
cream="#FFF4D6"
mint="#8DF0C0"
gold="#FFD476"
blue="#8CD9FF"
sub="#CFD8DA"
@lru_cache(None)
def graphic(name,n):
    return Image.open(A/(name+".png")).convert("RGBA").resize((n,n),0)
@lru_cache(None)
def face(path,size):
    return ImageFont.truetype(str(path),size)
def card(d,x,y,w,h,color=mint,fill=panel):
    x,y,w,h=map(int,(x,y,w,h))
    for off,c,dh in [(0,"#101220C5",5),(0,ink,0),(3,color,0),(6,fill,0)]:
        l,r,t,b=x+off,x+w-off,y+off+dh,y+h-off+dh
        k=min(9,(b-t)//3)
        d.polygon([(l+k,t),(r-k,t),(r-k,t+k),(r,t+k),(r,b-k),(r-k,b-k),(r-k,b),(l+k,b),(l+k,b-k),(l,b-k),(l,t+k),(l+k,t+k)],fill=c)
def bar(d,x,y,w,h,ratio,c,n=20):
    for i in range(n):
        d.rectangle((x+i*w//n,y,x+(i+1)*w//n-4,y+h),fill=c if i<round(ratio*n) else "#445168")

class Screen:
    def __init__(self,p,avatar,font,aspect):
        self.p=p
        self.font=font
        self.w=max(1080,min(1920,round(900*aspect)))
        self.h=round(self.w/aspect)
        self.en=p.get('language')=='en'
        self.frames=[]
        with Image.open(avatar) as seq:
            for im in ImageSequence.Iterator(seq):
                if im.size!=(128,128): raise ValueError("Use a transparent 128×128 avatar")
                self.frames.append((im.convert("RGBA"),max(.04,im.info.get("duration",160)/1000)))
        self.loop=sum(x[1] for x in self.frames)
    def tr(self,zh,en):
        return en if self.en else zh
    def draw(self,t):
        p,w,h=self.p,self.w,self.h
        c=w//2
        tr=self.tr
        color=mint
        im=Image.new("RGBA",(w,h))
        d=ImageDraw.Draw(im)
        def word(x,y,s,size,col=cream,center=False,limit=460,outline=0):
            s=str(s)
            while size>=14 and face(self.font,size).getlength(s)>limit:size-=1
            if size<14:raise ValueError("Shorten text: "+s)
            d.text((x,y),s,font=face(self.font,size),anchor="mm" if center else "lm",fill=col,stroke_width=outline,stroke_fill=ink)
        def icon(name,x,y,n):
            im.alpha_composite(graphic(name,n),(int(x),int(y)))
        def avatar(x,y,n):
            phase=t%self.loop
            for f,delay in self.frames:
                if phase<delay:break
                phase-=delay
            im.alpha_composite(f.resize((n,n),0),(int(x),int(y)))
        def sparkle(cx,cy,r,shade):
            if r<=1:return
            x,y,k=round(cx),round(cy),max(2,round(r/3))
            r=round(r)
            for outer,col in ((2,ink),(0,shade)):
                a=k+outer; b=r+outer
                d.rectangle((x-a,y-b,x+a,y+b),fill=col)
                d.rectangle((x-b,y-a,x+b,y+a),fill=col)
        start=p["opening"]
        if t<start['loading_end']:
            cy=h//2
            # Pixel lettering for the built-in title. User titles are set in the selected typeface.
            if p['title']=="EARTH ONLINE":
                glyphs={
                    'E':(31,16,16,30,16,16,31),'A':(14,17,17,31,17,17,17),
                    'R':(30,17,17,30,20,18,17),'T':(31,4,4,4,4,4,4),
                    'H':(17,17,17,31,17,17,17),'O':(14,17,17,17,17,17,14),
                    'N':(17,25,25,21,19,19,17),'L':(16,16,16,16,16,16,31),
                    'I':(31,4,4,4,4,4,31)}
                unit=13 if w>1200 else 11
                for layer in (0,1):
                    x=c-unit*35
                    for j,ch in enumerate(p['title']):
                        if ch==" ":
                            x+=unit*5
                            continue
                        jump=round(7*math.sin(t*4-j*.5)*max(0,1-t/1.4))
                        for i,bits in enumerate(glyphs[ch]):
                            for z in range(5):
                                if (bits>>(4-z))&1:
                                    a,b=x+z*unit,cy-240+i*unit+jump
                                    if not layer:
                                        d.rectangle((a-5,b-5,a+unit+4,b+unit+14),fill=ink)
                                    else:
                                        col=(cream if j<5 else mint) if i<5 else ('#FFD784' if j<5 else '#60D5A0')
                                        d.rectangle((a,b,a+unit-1,b+unit-1),fill=col)
                        x+=unit*6
            else:
                word(c,cy-194,p['title'],94,cream,True,w-180,6)
            for k,sgn in enumerate([-1,1]):
                sparkle(c+sgn*185,cy-42,12+4*math.sin(t*6+k*3),gold)
                sparkle(c+sgn*235,cy+17,6+3*math.sin(t*7+k*2),mint)
            avatar(c-97,cy-107+round(5*math.sin(7*t)),194)
            card(d,c-109,cy+93,218,52,"#708595")
            word(c,cy+117,p["character"],27,mint,True,180)
            if t<start["end"]:
                pressed=t>=start["press"]
                q=cy+185+pressed*6
                card(d,c-193,q,386,82,ink,gold if pressed else mint)
                word(c+12,q+38,tr("开始冒险","PLAY"),34,ink,True,260)
                x=c-101+round(4*math.sin(t*7))
                d.polygon([(x,q+26),(x+18,q+40),(x,q+54)],fill=ink)
            else:
                a=min(1,(t-start["end"])/max(.01,start["loading_end"]-start["end"]-.07))
                card(d,c-214,cy+185,428,85,mint)
                word(c,cy+209,tr("载入中","LOADING")+f"  {int(a*100)}%",22,cream,True)
                bar(d,c-191,cy+236,386,13,a,mint)
            return im
        ev=[x for x in p["events"] if x["at"]<=t]
        if not ev:return im
        e=ev[-1]
        age=t-e['at']
        label={'quest':('任务领取','QUEST'),'progress':('进度更新','PROGRESS'),'pickup':('获得道具','PICKUP'),'complete':('成就解锁','UNLOCKED'),'experience':('全新体验','EXPERIENCE'),'achievement':('成就解锁','UNLOCKED')}
        title=e["title"]
        tag=tr(*label[e['type']])
        show=age<e.get('duration',3.6)
        margin=round(w*.045)
        top=int(h*(.09 if h>w else .057))
        y=h-round(h*(.14 if h>w else .055))-90
        shade={'complete':gold,'achievement':gold,'experience':blue,'pickup':mint}.get(e['type'],color)
        glyph=e.get("icon",{'quest':'quest','progress':'check','complete':'achievement','achievement':'achievement','experience':'experience'}.get(e['type'],'pack'))
        n=0; total=1; target=None;bag={};fresh=""
        xp=p.get('initialXp',0)
        for item in ev:
            k=item['type']
            if k=='quest':target=item;n=0;total=item['total']
            if k=='progress' and t>=item.get('collect_at',item['at']):n=item['current']
            if k=='complete':n=total
            if k=='pickup':
                key=(item.get("icon","pack"),item["title"])
                bag[key]=bag.get(key,0)+item.get("count",1)
                fresh=key
            when=item.get("collect_at",item["at"])
            xp+=round(item.get('xp',0)*max(0,min(1,(t-when)*1.8)))
        wide = w >= 1360
        if wide: c = w-margin-296
        right=w-margin-420
        card(d,right,top,420,172,mint)
        word(right+22,top+40,tr("心情  ","Mood  ")+e['mood'],27,mint,limit=374)
        word(right+22,top+81,e['experience'],27,limit=374)
        route=p['route']
        j=round(n/total*(len(route)-1))
        size=378//len(route)
        for i,name in enumerate(route):
            x=right+23+i*size
            d.rectangle((x,top+111,x+size-8,top+116),fill=mint if i<=j else "#405167")
            word(x,top+139,name,22,cream if i<=j else sub,limit=size-10)
        for i in range(10):
            b=c-285+i*28
            shield="#AEC7D3" if i<p.get('armor',0) else "#3D4658"
            d.polygon([(b,y-101),(b+20,y-101),(b+20,y-89),(b+10,y-82),(b,y-89)],fill=shield,outline=ink)
            icon("adventure/heart-"+("full" if i<sum(z<=t for z in p.get("hearts",[])) else "empty"),b,y-76,26)
            icon("adventure/ration-"+("full" if i<10-sum(z<=t for z in p.get("hunger",[])) else "empty"),c+14+i*28,y-76,26)
        if show:
            # Place dialogue below the subject rather than across the trail
            dx,dy=e.get('dialogue_position',[margin,y-68 if wide else (y-280)])
            card(d,dx,dy,566,155,mint)
            avatar(dx+11,dy+18,118)
            word(dx+141,dy+34,p['character'],24,mint,limit=390)
            chars=int(age*(29 if self.en else 16))
            for i,line in enumerate(e['dialogue']):
                word(dx+141,dy+76+i*38,line[:max(0,chars)],27,limit=403)
                chars-=len(line)
            if age>1.1 and int(3*t)%2==0:d.polygon([(dx+511,dy+129),(dx+531,dy+129),(dx+521,dy+139)],fill=mint)
        if e.get("investigate"):
            if t>=e["collect_at"]:
                tag=tr("图鉴已收录","CATALOGUED");title=e["investigate"];shade=gold
            else:
                tag=tr("调查中","INSPECT") if t>=e["confirm_at"] else tr("可调查","DISCOVER")
                shade=gold if t>=e["confirm_at"] else mint
                title="[E]  "+e["investigate"];glyph="compass"
        if target and (n<total or show):
            x=margin
            card(d,x,top,446,161,gold)
            icon("items/"+("quest" if n<total else "check"),x+24,top+24,36)
            word(x+75,top+43,tr("任务进度","PROGRESS") if n<total else tr("任务完成","CLEARED"),27,gold)
            word(x+377,top+43,f"{n}/{total}",29,mint,True,90)
            word(x+25,top+92,target["title"],34,limit=392)
            bar(d,x+26,top+128,398,11,n/total,mint,min(total*6,24))
        if show:
            tick=t-e.get('collect_at',e['at']) if t>=e.get('collect_at',e['at']) else age
            spring=math.exp(-tick*10)*math.cos(tick*14)
            x,b=e.get("card_position", [w-margin-560,top+198])
            b+=round(32*spring)
            if e.get('xp') and t>=e.get('collect_at',0):tag+=f"   +{e['xp']} XP"
            if e['type']=='pickup':title+=" ×"+str(e.get("count",1))
            card(d,x,b,560,170,shade)
            card(d,x+21,b+22,125,120,"#465368","#252F43")
            side=round(82-20*spring+3*math.sin(t*6))
            icon("items/"+glyph,x+84-side//2,b+82-side//2,side)
            word(x+170,b+47,tag,28,shade,limit=362)
            word(x+170,b+105,title,41,limit=362)
            if e['type'] in ('complete','achievement','pickup') or t>=e.get("collect_at",1e9):
                for i in range(8):
                    phase=(tick+.17*(i%4))%1.4/1.4
                    off=22+round(40*phase)
                    sx=x-off if i<4 else x+560+off
                    sy=b+34+(i%4)*44-48*phase
                    sparkle(sx,sy,(12 if i%2 else 8)*math.sin(math.pi*phase),gold if i%2 else mint)
        base=y
        card(d,c-296,base-36,592,126,"#78889A")
        word(c-272,base-8,f"{xp} XP",23,mint,limit=108)
        bar(d,c-150,base-14,423,14,min(1,xp/p['xpGoal']),mint)
        for i in range(5):
            x=c-275+112*i
            filled=i<len(bag)
            active=filled and list(bag)[i]==fresh
            card(d,x,base+15,99,62,gold if active else "#56617A","#2E3A4B" if filled else "#1C2637")
            if filled:
                k=list(bag)[i]
                pulse=math.sin(math.pi*min(1,age/.46)) if active and e['type']=='pickup' else 0
                n=48+round(14*pulse)
                icon("items/"+k[0],x+49-n//2,base+45-n//2,n)
                if bag[k]>1:word(x+79,base+54,bag[k],19,cream,True,31,1)
            else:word(x+50,base+44,i+1,20,"#8B97AB",True)
        return im
