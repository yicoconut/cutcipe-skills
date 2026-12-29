"""Compile audience-specific five-second scripts to standalone or joined timelines."""
import argparse
import json
from pathlib import Path
from commerce import plan_check, probe, require, write

TITLES = {"visual":"视觉冲击", "curiosity":"好奇心", "checklist":"清单式"}

def build(data, kind, meta, body=None):
    option=data["hooks"][kind]
    facts=data.get("facts", {})
    angle=data["audiences"][option["audience"]]
    for key in ("who","pain","basis","status","selling_point"):
        require(angle.get(key,"").strip(),f"Missing audience detail: {key}")
    require(angle["status"] in ("hypothesis","confirmed"),"Mark audience assumptions")
    require(option.get("answer") and option.get("bridge"),"State the payoff and handoff")
    p={"seconds":5,"facts":facts,"shots":[],"captions":[],"accent":data.get("accent","#ff792e")}
    t=0
    for beat in option["beats"]:
        shot=beat["shot"]
        end=shot["until"]
        require(t<end<=5,"Invalid hook interval")
        p["shots"].append(shot)
        if beat.get("lines"):
            cue={key:beat[key] for key in ("lines","refs","ring","y") if key in beat}
            cue["time"]=[t,end]
            p["captions"].append(cue)
        t=end
    require(t==5,"Hook must end at 5 seconds")
    plan_check(p,meta)
    if body is not None:
        plan_check(body,meta)
        require(body["seconds"]>5 and any(s["until"]==5 for s in body["shots"]),"Add a cut at 5 seconds")
        require(not any(c["time"][0]<5<c["time"][1] for c in body.get("captions",[])),"Split caption at 5 seconds")
        merged=dict(body.get("facts",{}))
        for key,val in facts.items():
            require(key not in merged or merged[key]==val,f"Conflicting evidence: {key}")
            merged[key]=val
        p={**body,"facts":merged,
           "shots":p["shots"]+[s for s in body["shots"] if s["until"]>5],
           "captions":p["captions"]+[c for c in body.get("captions",[]) if c["time"][0]>=5]}
        plan_check(p,meta)
    return p

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source",type=Path)
    cli.add_argument("brief",type=Path)
    cli.add_argument("folder",type=Path)
    cli.add_argument("--body",type=Path,help="Keep the existing timeline after 5 seconds")
    cli.add_argument("--kind",choices=list(TITLES))
    args=cli.parse_args()
    meta=probe(args.source)
    data=json.loads(args.brief.read_text(encoding="utf8"))
    body=json.loads(args.body.read_text(encoding="utf8")) if args.body else None
    plans={}
    notes=["# 前五秒剪辑提案","",data["subtitle_audit"],""]
    for k in ([args.kind] if args.kind else data["hooks"]):
        require(k in TITLES,"Unknown hook type")
        plans[k]=build(data,k,meta,body)
        opt=data["hooks"][k]
        a=data["audiences"][opt["audience"]]
        state="待验证" if a["status"]=="hypothesis" else "已有依据"
        notes += [f"## {TITLES[k]}","",f"**{a['who']}**（{state}）", "",a["basis"],"",a["pain"],"",a["selling_point"],"",
                  "| 时间 | 原片 | 画面 | 字幕 | 口播 | 声音 |","| --- | --- | --- | --- | --- | --- |"]
        start=0
        for beat in opt["beats"]:
            shot=beat["shot"]
            end=shot["until"]
            a,b=shot["source"]
            span=f"{a:.2f}s 定格" if a==b else f"{a:.2f}–{b:.2f}s"
            row=[f"{start}–{end}s",span,beat["visual"]," / ".join(beat.get("lines",[])),beat.get("voice",""),beat.get("sound","")]
            notes.append("| "+" | ".join(str(v).replace("|","／").replace("\n"," ") for v in row)+" |")
            start=end
        notes += ["",opt["answer"],"",opt["bridge"],""]
    require(plans,"Choose at least one opening")
    args.folder.mkdir(parents=True)
    for kind,p in plans.items():
        write(args.folder/(kind+".json"),p)
    (args.folder/"hooks.md").write_text("\n".join(notes),encoding="utf8")

if __name__=="__main__":
    main()
