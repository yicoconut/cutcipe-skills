"""Compile a five-second reveal and optionally attach a checked body."""
from pathlib import Path
import argparse, json, tempfile, sys
from commerce import main as render, probe, require, plan_check, write

ROOT=Path(__file__).resolve().parents[1]
def read(path):
    return json.loads(Path(path).read_text(encoding="utf8"))

def compile_hook(brief,meta,body=None):
    spec=read(ROOT/"template/template.json")
    require(brief["style"]==spec["id"],"Choose the matching skill for this brief")
    beats=brief["beats"]
    require([b["role"] for b in beats]==spec["roles"],"Follow the style's beat order")
    require(all(brief.get(key,"").strip() for key in ("audience","expectation","reality","bridge")),"Describe both readings, the audience and the next shot")
    require(brief["expectation"].strip()!=brief["reality"].strip(),"Missing reversal")
    plan={"seconds":5,"accent":brief.get("accent",spec["accent"]),"shots":[],"captions":[],"facts":brief.get("facts",{})}
    t=0
    for i,b in enumerate(beats):
        s=b["shot"]
        end=s["until"]
        require(t<end<=5 and end-t>=.39,"Allow time for the shot")
        if i==0:
            require(any(x in " ".join(b["lines"]) for x in "?？"),"Frame the guess as a question")
        if i==2:
            require(1<=t<=3.5 and end-t>=.79,"Make the turn early and hold its evidence")
        if i>=2:
            require(b.get("refs") and b.get("proof","").strip(),"Ground the reveal in a specific frame")
        if "target" in b:
            x,y,w,h=b["target"]
            require(w>0 and h>0 and 0<=x<x+w<=1 and 0<=y<y+h<=1,"Invalid focus box")
        if "focus_end" in s:
            require(len(s["focus_end"])==2 and all(0<=n<=1 for n in s["focus_end"]),"Invalid pan")
        cue={k:b[k] for k in ("lines","refs","target","y") if k in b}
        cue.update(time=[t,end],style=spec["effect"],phase=i)
        plan["shots"].append(s)
        plan["captions"].append(cue)
        t=end
    require(t==5,"Hook must end at 5s")
    plan_check(plan,meta)
    if body is not None:
        plan_check(body,meta)
        require(body["seconds"]>5 and any(s["until"]==5 for s in body["shots"]),"Split body at 5 seconds")
        require(not any(c["time"][0]<5<c["time"][1] for c in body.get("captions",[])),"Split crossing captions first")
        facts=dict(body.get("facts",{}))
        for k,v in plan["facts"].items():
            require(k not in facts or facts[k]==v,"Resolve conflicting facts")
            facts[k]=v
        for cue in plan["captions"]:cue["accent"]=plan["accent"]
        plan={**body,"facts":facts,"shots":plan["shots"]+[s for s in body["shots"] if s["until"]>5],
              "captions":plan["captions"]+[c for c in body.get("captions",[]) if c["time"][0]>=5]}
        plan_check(plan,meta)
    return plan

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("source",type=Path)
    ap.add_argument("brief",type=Path)
    ap.add_argument("job",type=Path)
    ap.add_argument("--body",type=Path)
    ap.add_argument("--font")
    ap.add_argument("--draft",action="store_true")
    g=ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--silent",action="store_true")
    g.add_argument("--mix",type=Path)
    g.add_argument("--plan-only",action="store_true")
    a=ap.parse_args()
    b=read(a.brief)
    p=compile_hook(b,probe(a.source.resolve()),read(a.body) if a.body else None)
    if a.plan_only:
        a.job.mkdir(parents=True)
        write(a.job/"timeline.json",p)
        rc=0
    else:
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/"plan.json"
            write(path,p)
            argv=["render",str(a.source),str(a.job),"--plan",str(path)]
            argv+=["--silent"] if a.silent else ["--mix",str(a.mix)]
            if a.font:argv+=["--font",a.font]
            if a.draft:argv+=["--draft"]
            rc=render(argv)
    write(a.job/"brief.json",b)
    return rc

if __name__=="__main__":raise SystemExit(main())
