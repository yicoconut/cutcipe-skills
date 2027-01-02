"""Local review and assembly tool. Times in seconds, origin at first video frame."""
import argparse, json, math, re, shutil, subprocess as sp, tempfile
from pathlib import Path
from fractions import Fraction
from functools import lru_cache
import cv2, numpy as np
from PIL import Image, ImageFont, ImageDraw

FPS = 30
cv2.setNumThreads(3)

def require(ok, why):
    if not ok:
        raise ValueError(why)

def run(*args):
    return sp.check_output(list(map(str,args)), text=True)

def write(path, obj):
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2, allow_nan=False), encoding="utf8")

def probe(path):
    require(path.is_file(), f"Missing input: {path}")
    info=json.loads(run("ffprobe","-v","error","-show_streams","-show_format","-of","json",path))
    result={}
    for s in info["streams"]:
        k=s["codec_type"]
        if k not in ("video","audio") or k in result or s.get("disposition",{}).get("attached_pic"):
            continue
        item={"codec":s["codec_name"],"duration":float(s.get("duration",info["format"].get("duration",0)))}
        if k=="video":
            item.update(width=s["width"],height=s["height"],fps=float(Fraction(s["avg_frame_rate"] if s["avg_frame_rate"]!="0/0" else s["r_frame_rate"])),
                        rotation=next((x["rotation"] for x in s.get("side_data_list",[]) if "rotation" in x),0))
        result[k]=item
    return result

def contact(path,folder):
    meta=probe(path)
    v=meta["video"]
    dur=v["duration"]
    require(dur>0 and v["fps"]>0,"Check source duration and frame rate")
    times=sorted(set(round(float(t),3) for t in [*np.arange(0,min(dur,5),.5),*np.linspace(min(dur*.5,5),max(0,dur-1/v["fps"]),15)]))
    sheet=Image.new("RGB",(5*200,math.ceil(len(times)/5)*362),"#151219")
    pen=ImageDraw.Draw(sheet)
    reader=cv2.VideoCapture(str(path))
    for i,t in enumerate(times):
        reader.set(cv2.CAP_PROP_POS_MSEC,t*1000)
        ok,frame=reader.read()
        if not ok:continue
        img=Image.fromarray(frame[:,:,::-1]);img.thumbnail((198,334))
        x,y=i%5*200,i//5*362
        sheet.paste(img,(x+(200-img.width)//2,y))
        pen.text((x+6,y+335),f"{t:.2f}s",fill="white",font_size=17)
    reader.release()
    sheet.save(folder/"contact.jpg",quality=93)
    write(folder/"media.json",meta)
    return meta

def quantities(text):
    # Keep metric units and decimals attached. "9-in-1" yields 9 and 1.
    return {(num, unit or "") for num,unit in re.findall(
        r"(\d+(?:[.,]\d+)?)(?:\s*(mg|mcg|µg|kg|g|ml|l|oz|lb|cm|mm|%)(?![a-z]))?", text.lower())}

def plan_check(plan,meta):
    end=round(plan["seconds"]*FPS)
    require(end>0 and abs(end/FPS-plan["seconds"])<.001,"Use a positive whole frame duration")
    facts=plan.get("facts",{})
    prev=0
    for s in plan["shots"]:
        j=round(s["until"]*FPS)
        require(prev<j<=end,"Shots must advance and end within the timeline")
        a,b=s["source"]
        require(0<=a<=b<meta["video"]["duration"],f"Source time out of range: {a}, {b}")
        z=s.get("zoom",[1,1])
        require(len(z)==2 and all(t>=1 for t in z),"zoom must be >= 1")
        require(all(0<=k<=1 for k in s.get("focus",[.5,.5])) and len(s.get("focus",[.5,.5]))==2,"Invalid focus")
        if "mask_from" in s:require(.35<=s["mask_from"]<=1,"Check caption mask")
        prev=j
    require(prev==end,"Shot duration mismatch")
    prev=0
    for cue in plan.get("captions",[]):
        a,b=cue["time"]
        require(prev<=a<b<=end/FPS and round(b*FPS)>round(a*FPS),"Captions overlap or exceed duration")
        prev=b
        words=cue["lines"]
        require(1<=len(words)<=2 and all(w.strip() for w in words),"Use one or two short caption lines")
        ids=cue.get("refs",[])
        if re.search(r"\d"," ".join(words)):
            require(ids,"Numeric caption needs a source reference")
        for key in ids:
            fact=facts.get(key,{})
            require(fact.get("status")=="checked" and fact.get("source") and fact.get("text"),f"Unresolved claim: {key}")
        missing=quantities(" ".join(words))-quantities(" / ".join(facts[key]["text"] for key in ids))
        require(not missing,f"Number or unit differs from evidence: {missing}")
        if "ring" in cue:
            x,y,rx,ry=cue["ring"]
            require(rx>0 and ry>0 and rx<=x<=1-rx and ry<=y<=1-ry,"Ring outside image")
    return end

def font_path(custom):
    if custom:
        return str(Path(custom).resolve(strict=True))
    for p in ["/System/Library/Fonts/Supplemental/Impact.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf","C:/Windows/Fonts/impact.ttf"]:
        if Path(p).is_file():return p
    raise ValueError("Choose --font FILE with glyphs for the target language")

@lru_cache(maxsize=128)
def lettering(word,face,size,accent,width):
    ft=ImageFont.truetype(face,size)
    x,y,r,b=ft.getbbox(word)
    pad=max(5,round(width*.019))
    tile=Image.new("RGBA",(r-x+2*pad,b-y+2*pad))
    d=ImageDraw.Draw(tile)
    if accent:d.rounded_rectangle((0,0,tile.width-1,tile.height-1),radius=pad//2,fill=accent)
    d.text((pad-x,pad-y),word,font=ft,fill="#201219" if accent else "#fffaf1",
           stroke_width=0 if accent else max(1,round(width*.004)),stroke_fill="#200f19")
    if tile.width>width*.77:
        tile=tile.resize((int(width*.77),round(tile.height*width*.77/tile.width)),Image.Resampling.LANCZOS)
    require(tile.height>width*.047,"Shorten the caption to keep it legible")
    return tile

def reveal_overlay(image,cue,age,face,color):
    color=cue.get("accent",color)
    w,h=image.size
    style=cue["style"]
    phase=cue["phase"]
    t=min(1,(age+1)/7)
    q=1-(1-t)**3
    if "target" in cue:
        x,y,b,c=cue["target"]
        x0,y0,x1,y1=round(x*w),round(y*h),round((x+b)*w),round((y+c)*h)
        stroke=max(3,w//130)
        if style in ("fineprint","extra"):
            veil=Image.new("RGBA",(w,h),(15,8,22,round(112*q)))
            ImageDraw.Draw(veil).rounded_rectangle((x0,y0,x1,y1),int(.022*w),fill=(0,0,0,0))
            image.paste(veil,(0,0),veil)
            d=ImageDraw.Draw(image)
            d.rounded_rectangle((x0,y0,x1,y1),round(.022*w),outline=color,width=stroke)
            d.line((x0,y1,x0+round((x1-x0)*q),y1),fill=color,width=stroke*2)
        else:
            d=ImageDraw.Draw(image)
            gap=round(w*.035*(1-q))
            for xx,sx in [(x0-gap,1),(x1+gap,-1)]:
                for yy,sy in [(y0-gap,1),(y1+gap,-1)]:
                    arm=min(w*.067,(x1-x0)/4,(y1-y0)/4)
                    for ink,n in [("#251921",stroke+3),(color,stroke)]:
                        d.line([(xx+sx*arm,yy),(xx,yy),(xx,yy+sy*arm)],ink,n)
    for n,line in enumerate(cue["lines"]):
        active=(n==1 or (len(cue["lines"])==1 and phase==2))
        tile=lettering(line,face,round(w*(.095 if n else (.139 if active else .151))),color if active else None,w)
        k=min(1,(age+1)/6)
        dx=dy=0
        if style=="macro":
            scale=1+.09*math.sin(k*math.pi)-.12*(1-k)
            tile=tile.resize((round(tile.width*scale),round(tile.height*scale)),Image.Resampling.LANCZOS)
        elif style=="decoy":
            dx=int((1-k)**3*w*(.35 if phase%2 else -.35))
            if active:tile=tile.rotate(2.2,Image.Resampling.BICUBIC,expand=True)
        elif style=="extra":
            dy=int((1-k)**3*w*.125)
        elif style=="fineprint":
            dy=round((1-k)**2*w*(-.07 if phase==2 else .06))
        cy=cue.get("y",.648 if len(cue["lines"])==2 else .684)+n*.092
        image.paste(tile,(int(w*.465-tile.width/2)+dx,int(h*cy-tile.height/2)+dy),tile)

def overlay(image,cue,age,face,color):
    w,h=image.size
    if "style" in cue:
        return reveal_overlay(image,cue,age,face,color)
    if "ring" in cue:
        x,y,rx,ry=cue["ring"]
        box=[round(v) for v in ((x-rx)*w,(y-ry)*h,(x+rx)*w,(y+ry)*h)]
        pen=ImageDraw.Draw(image)
        for ink,stroke in [("#772612",.014),(color,.008)]:
            pen.arc(box,-110,-110+round(360*min(1,(age+1)/8)),ink,max(1,int(w*stroke)))
    for n,line in enumerate(cue["lines"]):
        tile=lettering(line,face,round(w*(.084 if n else .148)),color if n else None,w)
        k=min(1,max(0,(age-n*2)/5))
        if k<1:
            if age<n*2:continue
            ratio=.86+.14*k+.115*math.sin(math.pi*k)
            tile=tile.resize((int(tile.width*ratio),int(tile.height*ratio)),Image.Resampling.LANCZOS)
        y=cue.get("y",.637)+n*.091
        require(y*h-tile.height/2>=0 and y*h+tile.height/2<h,"Caption offscreen")
        image.paste(tile,(round(.46*w-tile.width/2),round(y*h-tile.height/2)),tile)

def picture(path,plan,output,w,face):
    h=w*16//9
    cap=cv2.VideoCapture(str(path))
    rate=cap.get(cv2.CAP_PROP_FPS)
    require(cap.isOpened() and rate>0,"Decode input to a constant frame rate MP4 first")
    ff=sp.Popen(["ffmpeg","-v","error","-n","-f","rawvideo","-pix_fmt","rgb24","-s",f"{w}x{h}",
                 "-r",str(FPS),"-i","-","-an","-c:v","libx264","-threads","4","-preset","veryfast",
                 "-pix_fmt","yuv420p","-crf","17","-movflags","+faststart",str(output)],stdin=sp.PIPE)
    color=plan.get("accent","#ff792e")
    shade=Image.new("RGBA",(1,h),(19,7,17))
    a=np.interp(np.arange(h)/h,[0,.47,.625,.725,1],[0,0,150,180,65]).astype(np.uint8)
    shade.putalpha(Image.fromarray(a[:,None]))
    shade=shade.resize((w,h))
    prev=0
    last=-100
    try:
        for shot in plan["shots"]:
            end=round(shot["until"]*FPS)
            a,b=shot["source"]
            fx,fy=shot.get("focus",[.5,.5])
            z0,z1=shot.get("zoom",[1,1])
            for i in range(prev,end):
                k=(i-prev)/max(1,end-prev-1)
                frame_id=min(round((a+(b-a)*k)*rate),int(cap.get(cv2.CAP_PROP_FRAME_COUNT))-1)
                if frame_id!=last:
                    if frame_id<last or frame_id-last>12:cap.set(cv2.CAP_PROP_POS_FRAMES,frame_id)
                    else:
                        for _ in range(last+1,frame_id):cap.grab()
                    ok,raw=cap.read()
                    require(ok,f"Missing frame at {i/FPS:.2f}s")
                    last=frame_id
                rh,rw=raw.shape[:2]
                z=max(w/rw,h/rh)*(z0+(z1-z0)*(1-(1-k)**2))
                ax,ay=shot.get("focus_end",(fx,fy))
                pan=k*k*(3-2*k)
                px=fx+(ax-fx)*pan
                py=fy+(ay-fy)*pan
                dx=min(0,max(w-rw*z,w*.5-rw*px*z))
                dy=min(0,max(h-rh*z,h*.43-rh*py*z))
                im=cv2.warpAffine(raw,np.float32([[z,0,dx],[0,z,dy]]),(w,h),borderMode=cv2.BORDER_REPLICATE)
                if "mask_from" in shot:
                    edge=round(shot["mask_from"]*rh*z+dy)
                    require(edge>h*.35,"Mask would cover product; change crop or shot")
                    if edge<h:
                        top=edge-int(h*.09)
                        patch=cv2.resize(im[top:edge],(15,6),interpolation=cv2.INTER_AREA)
                        blur=cv2.resize(cv2.GaussianBlur(patch,(7,5),0),(w,h-top))
                        mix=np.clip((np.arange(top,h,dtype=np.float32)-top)/(edge-top),0,1)[:,None,None]
                        im[top:]=(im[top:]*(1-mix)+blur*mix).astype(np.uint8)
                image=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB))
                for cue in plan.get("captions",[]):
                    first,stop=[round(t*FPS) for t in cue["time"]]
                    if first<=i<stop:
                        image.paste(shade,(0,0),shade)
                        overlay(image,cue,i-first,face,color)
                        break
                ff.stdin.write(image.tobytes())
            prev=end
    finally:
        cap.release()
        ff.stdin.close()
        rc=ff.wait()
    require(rc==0,"Encoding failed")

def audit(path,folder,seconds,silent):
    media=contact(path,folder)
    checks=[]
    v=media["video"]
    if abs(v["duration"]-seconds)>.034:checks.append("duration")
    if v["width"]*16!=v["height"]*9 or abs(v["fps"]-FPS)>.01:checks.append("geometry or fps")
    if not silent and "audio" not in media:checks.append("missing audio")
    if "audio" in media and abs(media["audio"]["duration"]-seconds)>.1:checks.append("audio duration")
    p=sp.run(["ffmpeg","-v","info","-xerror","-i",str(path),"-vf","blackdetect=d=0.2:pix_th=0.08",
              "-af","volumedetect","-f","null","-"],stderr=sp.PIPE,text=True,check=True)
    peaks=re.findall(r"max_volume: ([-.\d]+) dB",p.stderr)
    black=re.findall(r"black_start:\S+ black_end:\S+",p.stderr)
    if black:checks.append("review black frames")
    if not silent and (not peaks or float(peaks[-1]) < -45):checks.append("review audio level")
    if peaks and float(peaks[-1])>=0:checks.append("check peak")
    report={"technical_flags":checks,"black":black,"peak_dbfs":float(peaks[-1]) if peaks else None,
            "manual_review":["first five seconds muted","check label, units and claims","subtitle overlap","listen through CTA and loop"]}
    write(folder/"check.json",report)
    print(json.dumps(report))
    return checks

def main(argv=None):
    cli=argparse.ArgumentParser(description=__doc__)
    sub=cli.add_subparsers(dest="mode",required=True)
    for mode in ["scan","render","check"]:
        s=sub.add_parser(mode)
        s.add_argument("input",type=Path)
        s.add_argument("job",type=Path)
        if mode=="render":
            s.add_argument("--plan",type=Path,required=True)
            s.add_argument("--font")
            s.add_argument("--draft",action="store_true")
            g=s.add_mutually_exclusive_group(required=True)
            g.add_argument("--mix",type=Path)
            g.add_argument("--silent",action="store_true")
        if mode=="check":
            s.add_argument("--seconds",required=True,type=float)
            s.add_argument("--silent",action="store_true")
    args=cli.parse_args(argv)
    path=args.input.resolve(strict=True)
    folder=args.job
    if args.mode=="scan":
        folder.mkdir(parents=True)
        contact(path,folder)
        return
    if args.mode=="check":
        folder.mkdir(parents=True)
        return int(bool(audit(path,folder,args.seconds,args.silent)))
    plan=json.loads(args.plan.read_text(encoding="utf8"))
    frames=plan_check(plan,probe(path))
    seconds=frames/FPS
    face=font_path(args.font)
    if args.mix:
        require(abs(probe(args.mix)["audio"]["duration"]-seconds)<=.1,"Align the mix with the edit before rendering")
    folder.mkdir(parents=True)
    write(folder/"timeline.json",plan)
    dest=folder/"preview.mp4"
    with tempfile.TemporaryDirectory(dir=folder) as tmp:
        video=Path(tmp)/"image.mp4"
        picture(path,plan,video,540 if args.draft else 1080,face)
        if args.mix:
            run("ffmpeg","-v","error","-n","-i",video,"-i",args.mix.resolve(),"-map","0:v:0","-map","1:a:0",
                "-c:v","copy","-c:a","aac","-b:a","192k","-af","apad","-t",seconds,"-movflags","+faststart",dest)
        else:
            shutil.move(video,dest)
    return int(bool(audit(dest,folder,seconds,args.silent)))

if __name__=="__main__":
    raise SystemExit(main())
