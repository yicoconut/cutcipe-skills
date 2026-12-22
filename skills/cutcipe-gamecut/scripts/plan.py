from detect import scan
import numpy as np
from pathlib import Path
import json

def plan(paths,side,maxhits):
    clips=[]
    for path in paths:
        fps,n,peaks=scan(path,side)
        valid=[]
        for e in peaks:
            x=e['x'] if side=='left' else 1-e['x']
            if .12<x<.41 and .31<e['y']<.75 and e['strength']>=115 and 7<=e['frame']<n-6:
                valid.append(e)
        clips.append(dict(file=Path(path).name,fps=fps,n=n,candidates=peaks,usable=valid))
    selected=[]
    # Allocate slots evenly, choose clear contacts near spaced source positions.
    capacity=[len(c['usable']) for c in clips]; quota=[0]*len(clips)
    while sum(quota)<min(maxhits,sum(capacity)):
        j=min((j for j in range(len(clips)) if quota[j]<capacity[j]),key=lambda j:quota[j])
        quota[j]+=1
    for j,c in enumerate(clips):
        candidates=c['usable'];last=-1
        for k in range(quota[j]):
            aim=(k+.50)/quota[j]
            best=max(range(last+1,len(candidates)-quota[j]+k+1),key=lambda i:candidates[i]['strength']/260-abs(candidates[i]['frame']/c['n']-aim)*4)
            selected.append((k,j,candidates[best]))
            last=best
    hits=[]
    for k,j,e in sorted(selected):
        c=clips[j];fps=c['fps']; t=e['frame']
        before=max([a['frame'] for a in c['candidates'] if a['frame']<t]+[-1])
        after=min([a['frame'] for a in c['candidates'] if a['frame']>t]+[c['n']])
        start=max(0,t-round(.45*fps),before+2)
        end=min(c['n']-1,t+round(.39*fps),after-2)
        hits.append(dict(src=j,src_in=start,src_out=end,**e))
    return clips,hits
if __name__=='__main__':
    import sys
    clips,hits=plan(sys.argv[1:],'left',9)
    Path('plan.json').write_text(json.dumps([clips,hits],indent=2))
    print(hits)
