"""Create a visual-only hook variant with captions and the body locked."""
import argparse,json
from pathlib import Path
from commerce import probe, plan_check, require

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source",type=Path)
    cli.add_argument("plan",type=Path)
    cli.add_argument("opening",type=Path)
    cli.add_argument("output",type=Path)
    args=cli.parse_args()
    meta=probe(args.source)
    plan=json.loads(args.plan.read_text(encoding="utf8"))
    plan_check(plan,meta)
    new=json.loads(args.opening.read_text(encoding="utf8"))
    require(isinstance(new,list) and new,"Use a nonempty array of replacement shots")
    split=new[-1]["until"]
    require(0<split<=5 and split<plan["seconds"],"Replace only the first 1–5 seconds")
    require(split in [s["until"] for s in plan["shots"]],"Match a cut boundary")
    plan["shots"]=new+[s for s in plan["shots"] if s["until"]>split]
    plan_check(plan,meta)
    with args.output.open("x",encoding="utf8") as out:
        json.dump(plan,out,ensure_ascii=False,indent=2)
    print(f"Changed only the shots before {split}s. Reuse the original mix and verify visuals match captions.")
if __name__=="__main__":
    main()
