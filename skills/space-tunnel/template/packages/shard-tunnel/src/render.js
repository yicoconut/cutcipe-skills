import { sealVisualTrack } from "@hypit/composition";
import { htmlVisual } from "@hypit/html-program";

/**
 * Shard tunnel (contour-aware).
 * The footage is seen only through a perspective tunnel of video "windows" (floor slats, wall and
 * ceiling shards, a far portal). The tunnel's vanishing point follows each shot's layout
 * (horizon, subject, open side) from layout.json; the person cut-out rides above the black so the
 * subject's silhouette is never masked. Shards arrive in order of distance from the subject, the
 * full frame flashes on chosen beats, and a pixelated ring opens back to the whole picture.
 */

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

/** Abstract tile specs in tunnel space; screen geometry is resolved per frame from the shot's VP. */
export function buildSpecs(n, seed, buildEnd) {
  const r = rng(seed);
  const specs = [];
  const NF = 9;
  for (let i = 0; i < NF; i++) specs.push({ k: "floor", side: "floor", k0: 1 - (i + 1) / NF + 0.36 / NF, k1: 1 - i / NF, v0: 0, v1: 1, rot: 0, scl: 1, spin: 0, fly: 0 });
  const NZ = 6;
  const wall = (side, rows, keep) => {
    for (let z = 0; z < NZ; z++) for (let v = 0; v < rows; v++) {
      if (r() > keep) continue;
      const k0 = z / NZ, k1 = (z + 1) / NZ;
      specs.push({ k: side === "top" ? "ceil" : "wall", side,
        k0: k0 + (k1 - k0) * (0.1 + r() * 0.15), k1: k1 - (k1 - k0) * (0.05 + r() * 0.15),
        v0: (v + 0.02 + r() * 0.2) / rows, v1: (v + 0.95 - r() * 0.22) / rows,
        rot: r() < 0.45 ? (r() - 0.5) * 36 : (r() - 0.5) * 10, scl: 0.7 + r() * 0.26,
        spin: (r() - 0.5) * 70, fly: 0.7 + r() * 0.9, jitter: r() });
    }
  };
  wall("left", 3, 0.74); wall("right", 3, 0.74); wall("top", 3, 0.5);
  specs.push({ k: "portal", side: "portal", k0: 0, k1: 0, v0: 0, v1: 1, rot: 0, scl: 1, spin: 0, fly: 0, jitter: 0 });
  return specs;
}


/**
 * Grid style: black cells laid out in concentric rings around the frame centre. Every ring keeps the
 * frame's aspect ratio and every cell is a small copy of the frame's proportions (ring thickness
 * horizontally × vertically). Cells pop on one at a time (no fly-in), outermost ring first, until only
 * the centre window shows the footage; thin seams between cells keep the grid readable. The subject's
 * silhouette stays above the black. Flash beats hide the grid for 2 frames; the reveal removes the cells
 * one by one from the centre outward.
 */
export function buildGrid(W, H, g) {
  const r = rng(g.seed || 7);
  const cx = W * (g.cx ?? 0.5), cy = H * (g.cy ?? 0.5);
  const scales = g.rings ?? [1.06, 0.84, 0.67, 0.53, 0.42, 0.33, 0.26];
  const seam = g.seam ?? 3;
  const cells = [];
  for (let k = 0; k < scales.length - 1; k++) {
    const so = scales[k], si = scales[k + 1];
    const th = (so - si) * H / 2, tw = (so - si) * W / 2;           // ring thickness: vertical / horizontal
    const L = cx - so * W / 2, R = cx + so * W / 2, T = cy - so * H / 2, B = cy + so * H / 2;
    const li = cx - si * W / 2, ri = cx + si * W / 2, ti = cy - si * H / 2, bi = cy + si * H / 2;
    const rowCells = (x0, x1, y0, y1) => { const m = Math.max(1, Math.round((x1 - x0) / tw));
      for (let j = 0; j < m; j++) cells.push({ ring: k, x: x0 + (x1 - x0) * j / m, y: y0, w: (x1 - x0) / m, h: y1 - y0 }); };
    const colCells = (x0, x1, y0, y1) => { const m = Math.max(1, Math.round((y1 - y0) / th));
      for (let j = 0; j < m; j++) cells.push({ ring: k, x: x0, y: y0 + (y1 - y0) * j / m, w: x1 - x0, h: (y1 - y0) / m }); };
    rowCells(L, R, T, ti); rowCells(L, R, bi, B); colCells(L, li, ti, bi); colCells(ri, R, ti, bi);
  }
  // order: outer ring first; inside a ring, a shuffled order so the grid fills in "one cell at a time"
  cells.forEach(c => { c.key = c.ring + r(); });
  cells.sort((a, b) => a.key - b.key);
  return { cx, cy, seam, cells: cells.map(c => ({ x: +(c.x + seam / 2).toFixed(1), y: +(c.y + seam / 2).toFixed(1),
    w: +(c.w - seam).toFixed(1), h: +(c.h - seam).toFixed(1), ring: c.ring })) };
}

function renderGrid(timeline, within, window, media, person, st, pt, options, layout) {
  const W = within.widthPx, H = within.heightPx;
  const n = window.span.endFrameExclusive - window.span.startFrame;
  const g = buildGrid(W, H, { seed: options.seed, ...(layout.grid || {}) });
  const fill = [{ name: "position", value: "absolute" }, { name: "left", value: "0px" }, { name: "top", value: "0px" },
    { name: "width", value: `${W}px` }, { name: "height", value: `${H}px` }, { name: "object-fit", value: "cover" }];
  const videos = [
    { id: "vbase", parent: "scene", kind: "video", order: 1, artifact: media.visual.artifact, muted: true, style: fill, sourceTime: st },
    { id: "vperson", parent: "scene", kind: "video", order: 2, artifact: person.visual.artifact, muted: true, style: fill, sourceTime: pt },
  ];
  const cellsHtml = g.cells.map(c => `<i style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px"></i>`).join("");
  const program = htmlVisual({
    html: `<div class="base">{{vbase}}</div><div class="grid">${cellsHtml}</div><div class="person">{{vperson}}</div>`,
    css: `:scope { background:#000; overflow:hidden; }
      .base, .grid, .person { position:absolute; left:0; top:0; width:${W}px; height:${H}px; }
      .grid i { position:absolute; background:#000; display:none; }`,
    data: { W, H, n, cx: g.cx, cy: g.cy, count: g.cells.length,
      build: [2, Math.round(options.buildEnd * n)], flashes: options.flashes.map(f => Math.round(f * n)),
      reveal: Math.round(options.revealAt * n), revealLen: layout.grid?.revealFrames ?? 24, personFrom: options.personFrom,
      personOn: layout.grid?.person !== false },
    setup: `
      const cells=[...root.querySelectorAll('.grid i')], grid=root.querySelector('.grid'), person=root.querySelector('.person');
      const N=data.count, [b0,b1]=data.build;
      const on=cells.map((_,i)=>Math.round(b0+(b1-b0)*i/Math.max(1,N-1)));        // one cell per step, outer ring first
      const off=cells.map((_,i)=>Math.round(data.reveal+data.revealLen*(N-1-i)/Math.max(1,N-1))); // centre outward
      const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
      return frame=>{
        const flash=data.flashes.some(f=>frame>=f&&frame<f+2);
        cells.forEach((c,i)=>{c.style.display=(!flash&&frame>=on[i]&&frame<off[i])?'block':'none';});
        const push=1+0.05*smooth(frame/data.reveal);
        grid.style.transform='translate('+data.cx+'px,'+data.cy+'px) scale('+push+') translate('+(-data.cx)+'px,'+(-data.cy)+'px)';
        person.style.display=data.personOn?'block':'none';
        person.style.opacity=String(frame<data.reveal?smooth((frame-data.personFrom)/12):1-smooth((frame-data.reveal)/data.revealLen));
      };`,
  });
  return sealVisualTrack({ id: options.id, timelineId: timeline.id, visualIr: "hypit.visual-ir@1",
    presents: [{ id: options.id, order: 0, z: options.stackingOrder, span: window.span,
      elements: [{ id: "scene", kind: "program", order: 0, program,
        style: [{ name: "position", value: "absolute" }, { name: "left", value: `${within.xPx}px` },
          { name: "top", value: `${within.yPx}px` }, { name: "width", value: `${W}px` },
          { name: "height", value: `${H}px` }] }, ...videos] }] });
}

/**
 * Rings style ("centre-proportioned shard tunnel"): shards are cells of concentric rectangles that share the
 * frame's aspect ratio and are centred on the shot's vanishing point (the subject, or the visual end point).
 * Ring scales are geometric, so cells shrink toward the end of the tunnel like perspective. Cells are video
 * windows on black; ~18% are missing and some are slightly tilted, like broken glass. Rhythm comes from the
 * footage: black first, then the subject's silhouette, then build waves on the music beats (cells nearest the
 * subject first), a full-frame flash + punch-in on every cut, small punches on beats, the vanishing point
 * easing to each shot's end point, and a reveal that opens the rings from the centre outward.
 */
export function buildRingSpecs(W, H, seed, R = 6) {
  const r = rng(seed);
  const specs = [];
  // counts from a frame-centred layout so every cell keeps roughly the frame's proportions
  const sOut = 1.06, q = Math.pow(0.2 / sOut, 1 / R);
  for (let k = 0; k < R; k++) {
    const so = sOut * Math.pow(q, k), si = so * q;
    const tw = (so - si) * W / 2, th = (so - si) * H / 2;
    const mRow = Math.max(2, Math.round(so * W / tw)), mCol = Math.max(1, Math.round(si * H / th));
    const add = (side, m) => { for (let j = 0; j < m; j++) {
      if (r() < 0.18) continue;
      specs.push({ k, side, j, m, scl: 0.86 + r() * 0.1, rot: r() < 0.25 ? (r() - 0.5) * 10 : 0, jit: r() }); } };
    add("top", mRow); add("bottom", mRow); add("left", mCol); add("right", mCol);
  }
  return { R, specs };
}

function renderRings(timeline, within, window, media, person, st, pt, options, layout) {
  const W = within.widthPx, H = within.heightPx;
  const n = window.span.endFrameExclusive - window.span.startFrame;
  const { R, specs } = buildRingSpecs(W, H, options.seed, layout.rings?.count ?? 6);
  const fill = [{ name: "position", value: "absolute" }, { name: "left", value: "0px" }, { name: "top", value: "0px" },
    { name: "width", value: `${W}px` }, { name: "height", value: `${H}px` }, { name: "object-fit", value: "cover" }];
  const videos = [...specs.map((_, i) => `v${i}`), "vportal", "vfull"].map((id, i) => ({ id, parent: "scene", kind: "video",
    order: i + 1, artifact: media.visual.artifact, muted: true, style: fill, sourceTime: st }));
  videos.push({ id: "vperson", parent: "scene", kind: "video", order: videos.length + 1, artifact: person.visual.artifact, muted: true, style: fill, sourceTime: pt });
  const program = htmlVisual({
    html: `<div class="tunnel">${specs.map((_, i) => `<div class="tile">{{v${i}}}</div>`).join("")}<div class="tile portal">{{vportal}}</div></div>
      <div class="full">{{vfull}}</div><div class="person">{{vperson}}</div>`,
    css: `:scope { background:#000; overflow:hidden; }
      .tunnel, .tile, .full, .person { position:absolute; left:0; top:0; width:${W}px; height:${H}px; }
      .full { display:none; }`,
    data: { W, H, n, R, specs, shots: layout.shots, rhythm: layout.rhythm, seed: options.seed,
      reveal: Math.round(options.revealAt * n), sIn: layout.rings?.inner ?? 0.2 },
    setup: `
      const tiles=[...root.querySelectorAll('.tunnel .tile:not(.portal)')], portal=root.querySelector('.portal'), tunnel=root.querySelector('.tunnel');
      const full=root.querySelector('.full'), person=root.querySelector('.person');
      const W=data.W,H=data.H,S=data.specs,R=data.R,RH=data.rhythm;
      const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>1-Math.pow(1-clamp(x),3), smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
      const shotAt=f=>{let i=data.shots.findIndex(s=>f>=s.start&&f<s.end);return i<0?data.shots.length-1:i;};
      const vpAt=f=>{const i=shotAt(f),s=data.shots[i];if(i===0)return s.vp;const p=data.shots[i-1].vp,q=smooth((f-s.start)/10);
        return [p[0]+(s.vp[0]-p[0])*q,p[1]+(s.vp[1]-p[1])*q];};
      // ring geometry around the current vanishing point; outer ring always covers the frame
      const rect=(cx,cy,s)=>[cx-s*W/2,cy-s*H/2,cx+s*W/2,cy+s*H/2];
      const geom=(sp,cx,cy)=>{
        const sOut=1.04*Math.max(2*cx/W,2*(W-cx)/W,2*cy/H,2*(H-cy)/H), q=Math.pow(data.sIn/sOut,1/R);
        const so=sOut*Math.pow(q,sp.k), si=so*q, O=rect(cx,cy,so), I=rect(cx,cy,si);
        if(sp.side==='top'||sp.side==='bottom'){const x0=O[0]+(O[2]-O[0])*sp.j/sp.m,x1=O[0]+(O[2]-O[0])*(sp.j+1)/sp.m;
          return sp.side==='top'?[x0,O[1],x1,I[1]]:[x0,I[3],x1,O[3]];}
        const y0=I[1]+(I[3]-I[1])*sp.j/sp.m,y1=I[1]+(I[3]-I[1])*(sp.j+1)/sp.m;
        return sp.side==='left'?[O[0],y0,I[0],y1]:[I[2],y0,O[2],y1];
      };
      const innerRect=(cx,cy)=>{const sOut=1.04*Math.max(2*cx/W,2*(W-cx)/W,2*cy/H,2*(H-cy)/H);return rect(cx,cy,data.sIn);};
      // build order: nearest to the subject first, released in waves on the beats
      const s0=data.shots[0], subj=s0.person?[(s0.person[0]+s0.person[2])/2*W,(s0.person[1]+s0.person[3])/2*H]:[s0.vp[0]*W,s0.vp[1]*H];
      const v0=[s0.vp[0]*W,s0.vp[1]*H];
      const rank=S.map((sp,i)=>{const g=geom(sp,v0[0],v0[1]);return {i,d:Math.hypot((g[0]+g[2])/2-subj[0],(g[1]+g[3])/2-subj[1])};}).sort((a,b)=>a.d-b.d);
      const waves=RH.waves, tIn=new Array(S.length);
      rank.forEach((o,r)=>{const w=Math.min(waves.length-1,Math.floor(r/S.length*waves.length));
        const within=(r/S.length*waves.length)-w; tIn[o.i]=waves[w]+Math.round(within*6+S[o.i].jit*3);});
      const portalAt=RH.portal;
      return frame=>{
        const vp=vpAt(frame),cx=vp[0]*W,cy=vp[1]*H;
        // camera: slow push + punch on cuts (4%) and beats (1.5%)
        let punch=0; RH.cuts.forEach(c=>{const d=frame-c;if(d>=0&&d<8)punch=Math.max(punch,0.04*(1-d/8));});
        RH.beats.forEach(b=>{const d=frame-b;if(d>=0&&d<5&&frame>RH.waves[RH.waves.length-1])punch=Math.max(punch,0.015*(1-d/5));});
        const push=(1+0.08*smooth(frame/data.reveal))*(1+punch);
        const T='translate('+cx+'px,'+cy+'px) scale('+push+') translate('+(-cx)+'px,'+(-cy)+'px)';
        tunnel.style.transform=T; person.style.transform=T;
        tiles.forEach((el,i)=>{
          const sp=S[i],t=tIn[i]; if(frame<t){el.style.opacity='0';return;}
          const g=geom(sp,cx,cy),c=[(g[0]+g[2])/2,(g[1]+g[3])/2],p=ease((frame-t)/8);
          el.style.clipPath='polygon('+g[0]+'px '+g[1]+'px,'+g[2]+'px '+g[1]+'px,'+g[2]+'px '+g[3]+'px,'+g[0]+'px '+g[3]+'px)';
          el.style.transformOrigin=c[0]+'px '+c[1]+'px';
          const tx=(c[0]-cx)*0.5*(1-p),ty=(c[1]-cy)*0.5*(1-p);
          el.style.transform='translate('+tx+'px,'+ty+'px) rotate('+(sp.rot*(0.6+0.4*(1-p)))+'deg) scale('+(sp.scl*(1+0.3*(1-p)))+')';
          el.style.opacity=String(Math.min(1,p*1.5));
        });
        const ir=innerRect(cx,cy);
        portal.style.clipPath='polygon('+ir[0]+'px '+ir[1]+'px,'+ir[2]+'px '+ir[1]+'px,'+ir[2]+'px '+ir[3]+'px,'+ir[0]+'px '+ir[3]+'px)';
        portal.style.opacity=String(ease((frame-portalAt)/6));
        person.style.opacity=String(ease((frame-RH.personFrom)/10));
        // full-frame flash on cuts (2 frames)
        const flash=RH.flashes.some(f=>frame>=f&&frame<f+2);
        if(frame<data.reveal){full.style.display=flash?'block':'none';full.style.clipPath='none';return;}
        // reveal: rings open from the centre outward, one ring per step
        const step=Math.max(2,Math.round((data.n-data.reveal-4)/(R+1)));
        const k=Math.floor((frame-data.reveal)/step);
        const sOut=1.04*Math.max(2*cx/W,2*(W-cx)/W,2*cy/H,2*(H-cy)/H), q=Math.pow(data.sIn/sOut,1/R);
        const s=k>R?sOut*1.2:sOut*Math.pow(q,Math.max(0,R-k)), o=rect(cx,cy,s);
        full.style.display='block';
        full.style.clipPath='polygon('+o[0]+'px '+o[1]+'px,'+o[2]+'px '+o[1]+'px,'+o[2]+'px '+o[3]+'px,'+o[0]+'px '+o[3]+'px)';
        if(k>R){tunnel.style.opacity='0';}
      };`,
  });
  return sealVisualTrack({ id: options.id, timelineId: timeline.id, visualIr: "hypit.visual-ir@1",
    presents: [{ id: options.id, order: 0, z: options.stackingOrder, span: window.span,
      elements: [{ id: "scene", kind: "program", order: 0, program,
        style: [{ name: "position", value: "absolute" }, { name: "left", value: `${within.xPx}px` },
          { name: "top", value: `${within.yPx}px` }, { name: "width", value: `${W}px` },
          { name: "height", value: `${H}px` }] }, ...videos] }] });
}

/**
 * Depth style: a real 3D tunnel (CSS perspective). Floor slats lie on the floor plane in perspective, wall
 * panels stand on the side planes, ceiling panels hang above, all receding to the vanishing point (the
 * subject, the moon, or the visual end point of the shot). Each panel carries the part of the footage it
 * covers on screen, so the broken tunnel still reads as the scene. Big gaps keep the black void visible.
 * Build orders:
 *   "floor-first"  floor slats → far entrance → wall/ceiling panels spin in (the reference build)
 *   "outside-in"   panels converge from the frame edges onto the focus (subject/moon), entrance last
 *   "beats"        one depth slice per beat, near → far, the dolly accelerating
 * Camera: continuous dolly forward + a kick on every beat; full-frame flashes on chosen frames.
 * Reveals: "pixel" (white door + pixel ring), "rings" (rectangular rings open centre → out),
 *          "burst" (panels fly past the camera while the full frame takes over).
 */
export function buildDepthSpecs(W, H, cfg) {
  const r = rng(cfg.seed || 7);
  const keep = 1 - (cfg.gap ?? 0.3);                 // share of slots that get a panel
  const XW = W * 0.62, YF = H * 0.5, YC = H * 0.62;  // tunnel half-width / floor / ceiling, world px at z=0
  const Z0 = 350, DZ = cfg.slot ?? 420, NZ = cfg.slices ?? 9;
  const specs = [];
  for (let i = 0; i < NZ + 2; i++) {                 // floor slats: long strips across the floor
    const z = Z0 + 120 - i * (DZ * 0.72);
    specs.push({ kind: "floor", x: -XW * 1.05, y: YF, z, w: XW * 2.1, h: DZ * 0.72 * (0.5 + 0.12 * r()), rot: 0, slice: i * 0.72 });
  }
  const wall = (kind, rows) => {
    for (let i = 0; i < NZ; i++) for (let j = 0; j < rows; j++) {
      if (r() > keep) continue;
      const fill = 0.62 + r() * 0.25;
      const z = Z0 - i * DZ - DZ * (1 - fill) * r();
      const span = (kind === "ceil" ? XW * 2 : YF + YC) / rows;
      const along = (j + 0.5 + (r() - 0.5) * 0.3) * span;
      specs.push({ kind, z, w: DZ * fill, h: span * (0.55 + r() * 0.3), along, rot: (r() - 0.5) * (r() < 0.4 ? 30 : 10),
        slice: i, spin: (r() - 0.5) * 140, jit: r() });
    }
  };
  wall("left", 3); wall("right", 3); wall("ceil", 3);
  return { XW, YF, YC, specs };
}

function renderDepth(timeline, within, window, media, person, st, pt, options, layout) {
  const W = within.widthPx, H = within.heightPx;
  const n = window.span.endFrameExclusive - window.span.startFrame;
  const D = layout.depth || {};
  const g = buildDepthSpecs(W, H, { seed: options.seed, gap: D.gap, slices: D.slices });
  const fill = [{ name: "position", value: "absolute" }, { name: "left", value: "0px" }, { name: "top", value: "0px" },
    { name: "width", value: `${W}px` }, { name: "height", value: `${H}px` }, { name: "object-fit", value: "cover" }];
  const ids = [...g.specs.map((_, i) => `v${i}`), "vportal", "vfull"];
  const videos = ids.map((id, i) => ({ id, parent: "scene", kind: "video", order: i + 1, artifact: media.visual.artifact, muted: true, style: fill, sourceTime: st }));
  videos.push({ id: "vperson", parent: "scene", kind: "video", order: videos.length + 1, artifact: person.visual.artifact, muted: true, style: fill, sourceTime: pt });
  const panels = g.specs.map((sp, i) => `<div class="p${sp.kind === "floor" ? " fl" : ""}" style="width:${sp.w.toFixed(0)}px;height:${sp.h.toFixed(0)}px"><div class="tex">{{v${i}}}</div></div>`).join("");
  const program = htmlVisual({
    html: `<div class="stage"><div class="world">${panels}</div></div><div class="portal">{{vportal}}</div>
      <div class="person">{{vperson}}</div><div class="full">{{vfull}}</div><div class="door"></div><canvas class="ring" width="${W}" height="${H}"></canvas>`,
    css: `:scope { background:#000; overflow:hidden; }
      .stage { position:absolute; left:0; top:0; width:${W}px; height:${H}px; perspective:1000px; }
      .world { position:absolute; left:0; top:0; width:${W}px; height:${H}px; transform-style:preserve-3d; }
      .p { position:absolute; left:0; top:0; overflow:hidden; backface-visibility:visible; }
      .tex { position:absolute; left:0; top:0; width:${W}px; height:${H}px; transform-origin:0 0; }
      .fl .tex { filter:brightness(1.9) contrast(1.1); }
      .portal, .person, .full { position:absolute; left:0; top:0; width:${W}px; height:${H}px; }
      .full { display:none; } .door { position:absolute; background:#fff; display:none; }
      .ring { position:absolute; left:0; top:0; width:${W}px; height:${H}px; }`,
    data: { W, H, n, g, shots: layout.shots, rhythm: layout.rhythm, D, seed: options.seed,
      reveal: Math.round(options.revealAt * n), flashes: (layout.rhythm?.flashes) ?? options.flashes.map(f => Math.round(f * n)) },
    setup: `
      const P=1000, W=data.W, H=data.H, G=data.g, S=G.specs, RH=data.rhythm, D=data.D;
      const els=[...root.querySelectorAll('.p')], texs=els.map(e=>e.querySelector('.tex'));
      const stage=root.querySelector('.stage'), world=root.querySelector('.world'), portal=root.querySelector('.portal');
      const person=root.querySelector('.person'), full=root.querySelector('.full'), door=root.querySelector('.door'), ring=root.querySelector('.ring');
      const g2=ring.getContext('2d');
      const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>1-Math.pow(1-clamp(x),3), smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
      const hash=(a,b)=>{let h=(a*374761393+b*668265263+data.seed*982451653)>>>0;h=(h^(h>>>13))*1274126177>>>0;return (h^(h>>>16))/4294967296;};
      const shotAt=f=>{let i=data.shots.findIndex(s=>f>=s.start&&f<s.end);return i<0?data.shots.length-1:i;};
      const vpAt=f=>{const i=shotAt(f),s=data.shots[i];if(i===0)return s.vp;const p=data.shots[i-1].vp,q=smooth((f-s.start)/12);
        return [p[0]+(s.vp[0]-p[0])*q,p[1]+(s.vp[1]-p[1])*q];};
      // final pose of each panel in world space (relative to the vanishing point)
      const pose=sp=>{
        if(sp.kind==='floor') return {x:sp.x, y:G.YF, z:sp.z, rx:90, ry:0, cx:sp.x+sp.w/2, cy:G.YF};
        if(sp.kind==='ceil'){const x=-G.XW+sp.along-sp.w/2; return {x, y:-G.YC, z:sp.z, rx:-90, ry:0, cx:x+sp.w/2, cy:-G.YC};}
        const y=-G.YC+sp.along; const L=sp.kind==='left';
        return {x:L?-G.XW:G.XW, y, z:sp.z, rx:0, ry:L?90:-90, cx:L?-G.XW:G.XW, cy:y};
      };
      // build schedule — one or more phases (a phase can start on a cut and rebuild the tunnel around a new focus)
      const idx=S.map((_,i)=>i);
      const phases=D.phases||[{from:0, order:D.order||'floor-first', waves:RH.waves, portal:RH.portal}];
      const schedule=ph=>{
        const t=new Array(S.length).fill(1e9), sh=data.shots[shotAt(ph.from)];
        const vpP=[sh.vp[0]*W,sh.vp[1]*H], foc=ph.focus?[ph.focus[0]*W,ph.focus[1]*H]:vpP;
        const dz=(D.dolly??520)*ph.from/data.n, proj=i=>{const q=pose(S[i]),f=P/Math.max(60,P-(q.z+dz));return [vpP[0]+q.cx*f,vpP[1]+q.cy*f];};
        const onScreen=i=>{const p=proj(i);return p[0]>-W*0.15&&p[0]<W*1.15&&p[1]>-H*0.15&&p[1]<H*1.15;};
        const dist=i=>{const p=proj(i);return Math.hypot(p[0]-foc[0],p[1]-foc[1]);};
        const live=idx.filter(i=>!((S[i].jit??1)<(ph.hide||0)));
        const spread=(list,from,len)=>list.forEach((i,r)=>{t[i]=Math.round(from+len*r/Math.max(1,list.length-1));});
        const W8=ph.waves;
        if(ph.order==='floor-first'){
          spread(live.filter(i=>S[i].kind==='floor').sort((a,b)=>S[b].z-S[a].z), ph.floor, 10);
          spread(live.filter(i=>S[i].kind==='left'||S[i].kind==='right').sort((a,b)=>dist(a)-dist(b)), ph.walls, 12);
          spread(live.filter(i=>S[i].kind==='ceil').sort((a,b)=>dist(a)-dist(b)), ph.ceil, 12);
        } else if(ph.order==='outside-in'){
          const all=live.filter(onScreen).sort((a,b)=>dist(b)-dist(a)); live.filter(i=>!onScreen(i)).forEach(i=>{t[i]=W8[0];});
          all.forEach((i,r)=>{const w=Math.min(W8.length-1,Math.floor(r/all.length*W8.length));t[i]=W8[w]+Math.round(((r/all.length*W8.length)-w)*12+(S[i].jit||0)*3);});
        } else {
          const ms=Math.max(...S.map(x=>x.slice))+1;
          live.forEach(i=>{const sl=Math.min(W8.length-1,Math.floor(S[i].slice/ms*W8.length));t[i]=W8[sl]+Math.round((S[i].jit||0)*4);});
        }
        return t;
      };
      const T=phases.map(schedule);
      const phaseAt=f=>{let k=0;phases.forEach((ph,j)=>{if(f>=ph.from)k=j;});return k;};
      const waves=RH.waves, portalAt=phases[0].portal??RH.portal;
      const tIn=T[0], order=phases[0].order;
      const lastBuild=Math.max(...tIn);
      return frame=>{
        const vp=vpAt(frame),cx=vp[0]*W,cy=vp[1]*H;
        stage.style.perspectiveOrigin=cx+'px '+cy+'px';
        // dolly forward + kick on beats (after the first wave) + punch on cuts
        let kick=0; RH.beats.forEach(b=>{const d=frame-b;if(d>=0&&d<7&&frame>(D.kickFrom??waves[0]))kick=Math.max(kick,(D.beatKick??70)*(1-d/7));});
        RH.cuts.forEach(c=>{const d=frame-c;if(d>=0&&d<9)kick=Math.max(kick,160*(1-d/9));});
        const accel=order==='beats'?Math.pow(frame/data.n,1.6)*1.8:frame/data.n;
        let dolly=(D.dolly??520)*accel+kick;
        const Rv=data.reveal, burst=(D.reveal==='burst'&&frame>=Rv)?Math.pow((frame-Rv)/Math.max(1,data.n-Rv),2)*2600:0;
        dolly+=burst;
        world.style.transform='translate3d('+cx+'px,'+cy+'px,'+dolly+'px)';
        els.forEach((el,i)=>{
          const sp=S[i], kk=phaseAt(frame), ph=phases[kk];
          let t=T[kk][i], p;
          if(kk>0 && frame<ph.from+8 && T[kk-1][i]<=ph.from){ p=1-ease((frame-ph.from)/8); }   // old panels scatter outward
          else { if(frame<t){el.style.opacity='0';return;} p=ease((frame-t)/(sp.kind==='floor'?8:14)); }
          const q=pose(sp);
          if(q.z+dolly>P*0.82){el.style.opacity='0';return;}
          let x=q.x, y=q.y, z=q.z, extra='';
          if(sp.kind==='floor'){ y+= (1-p)*260; }
          else { const ox=Math.sign(q.cx||1)*(1-p)*G.XW*1.1, oy=(sp.kind==='ceil'?-1:Math.sign(q.cy||1))*(1-p)*G.YC*0.6;
            x+=ox; y+=oy; z+=(1-p)*500; extra=' rotateZ('+(sp.spin*(1-p))+'deg)'; }
          const tx = sp.kind==='left'||sp.kind==='right' ? x - sp.w/2 : x;
          const ty = sp.kind==='left'||sp.kind==='right' ? y - sp.h/2 : y - sp.h/2;
          el.style.transform='translate3d('+tx+'px,'+ty+'px,'+z+'px) rotateX('+q.rx+'deg) rotateY('+q.ry+'deg) rotateZ('+sp.rot+'deg)'+extra;
          el.style.opacity=String(Math.min(1,p*1.6));
          // texture: the part of the footage this panel covers on screen
          const f=P/(P-(q.z+dolly)), sx=cx+q.cx*f, sy=cy+q.cy*f, k=Math.max(1,Math.min(3,1/f));
          texs[i].style.transform='translate('+(sp.w/2-sx*k)+'px,'+(sp.h/2-sy*k)+'px) scale('+k+')';
        });
        // far entrance: the real picture around the focus point
        const pk=phaseAt(frame), pAt=phases[pk].portal??portalAt, pw=W*0.2, ph=H*0.2, po=(pk>0&&frame<pAt)?0:ease((frame-pAt)/8);
        portal.style.clipPath='polygon('+(cx-pw/2)+'px '+(cy-ph/2)+'px,'+(cx+pw/2)+'px '+(cy-ph/2)+'px,'+(cx+pw/2)+'px '+(cy+ph/2)+'px,'+(cx-pw/2)+'px '+(cy+ph/2)+'px)';
        portal.style.opacity=String(po);
        person.style.opacity=String(ease((frame-(RH.personFrom||0))/10));
        const flash=data.flashes.some(fl=>frame>=fl&&frame<fl+2);
        g2.clearRect(0,0,W,H); door.style.display='none';
        if(frame<Rv){
          // optional: open on the full picture and let it dissolve into the tunnel while it builds (no black gap after a cut)
          const fades=D.fullFades||(D.startFull?[D.startFull]:[]);
          let so=0; fades.forEach(([a,b,c])=>{ const st=c??0; if(frame>=st&&frame<b) so=Math.max(so,1-smooth((frame-a)/Math.max(1,b-a))); });
          full.style.clipPath='none'; full.style.display=(flash||so>0)?'block':'none'; full.style.opacity=String(flash?1:so); return;}
        const d=frame-Rv, rest=Math.max(8,data.n-Rv-2);
        if(D.reveal==='burst'){ full.style.display='block'; full.style.clipPath='none'; full.style.opacity=String(smooth(d/rest)); return; }
        if(D.reveal==='rings'){
          const steps=7, s=0.2+0.95*Math.floor(clamp(d/rest)*steps)/steps*1.1+0.0;
          const sOut=1.06*Math.max(2*cx/W,2*(W-cx)/W,2*cy/H,2*(H-cy)/H), sc=0.2*Math.pow(sOut/0.2,Math.floor(clamp(d/rest)*(steps+1))/steps);
          full.style.display='block'; full.style.opacity='1';
          full.style.clipPath='polygon('+(cx-sc*W/2)+'px '+(cy-sc*H/2)+'px,'+(cx+sc*W/2)+'px '+(cy-sc*H/2)+'px,'+(cx+sc*W/2)+'px '+(cy+sc*H/2)+'px,'+(cx-sc*W/2)+'px '+(cy+sc*H/2)+'px)';
          return; }
        // pixel ring
        if(d<6){const k=ease(d/6),w=W*0.09*(0.4+0.6*k),h=H*0.11*(0.4+0.6*k);
          Object.assign(door.style,{display:'block',left:(cx-w/2)+'px',top:(cy-h/2)+'px',width:w+'px',height:h+'px'});full.style.display='none';return;}
        const q2=smooth((d-6)/Math.max(6,rest-6)), rx=W*(0.05+1.0*q2), ry=rx*0.62;
        full.style.display='block'; full.style.opacity='1';
        full.style.clipPath='ellipse('+rx+'px '+ry+'px at '+cx+'px '+cy+'px)';
        if(q2<1){const BS=Math.round(W/44);
          for(let y=0;y<H;y+=BS)for(let x=0;x<W;x+=BS){const ex=(x+BS/2-cx)/rx,ey=(y+BS/2-cy)/ry,e=Math.sqrt(ex*ex+ey*ey),band=(e-1)*rx/BS;
            if(band<-0.3||band>1.6)continue;const hs=hash(x/BS|0,y/BS|0);if(band>0.9&&hs<0.5)continue;
            g2.fillStyle='rgba('+(hs>0.82?'225,215,245':(hs>0.7?'200,200,210':'255,255,255'))+','+(0.55+0.45*hs)+')';g2.fillRect(x,y,BS,BS);}}
      };`,
  });
  return sealVisualTrack({ id: options.id, timelineId: timeline.id, visualIr: "hypit.visual-ir@1",
    presents: [{ id: options.id, order: 0, z: options.stackingOrder, span: window.span,
      elements: [{ id: "scene", kind: "program", order: 0, program,
        style: [{ name: "position", value: "absolute" }, { name: "left", value: `${within.xPx}px` },
          { name: "top", value: `${within.yPx}px` }, { name: "width", value: `${W}px` },
          { name: "height", value: `${H}px` }] }, ...videos] }] });
}

export function renderTunnel(timeline, within, window, media, sourceWindow, person, personWindow, options) {
  if (window.start.timelineId !== timeline.id || sourceWindow.start.timelineId !== timeline.id)
    throw new Error("Tunnel timing must belong to its Timeline.");
  if (media.visual === undefined || person.visual === undefined) throw new Error("Tunnel media has no visual stream.");
  const W = within.widthPx, H = within.heightPx;
  const n = window.span.endFrameExclusive - window.span.startFrame;
  const timeOf = (m, sw) => {
    const a = Math.max(sw.span.startFrame, window.span.startFrame), b = Math.min(sw.span.endFrameExclusive, window.span.endFrameExclusive);
    if (b <= a) throw new Error("Tunnel media does not overlap its window.");
    return { sourceFrameRate: timeline.frameRate, sourceFrameCount: m.frameDomain.frameCount,
      pieces: [{ target: { startFrame: a - window.span.startFrame, endFrameExclusive: b - window.span.startFrame },
        sourceAtStart: { numerator: a - sw.span.startFrame, denominator: 1 }, rate: { numerator: 1, denominator: 1 } }] };
  };
  const fill = [{ name: "position", value: "absolute" }, { name: "left", value: "0px" }, { name: "top", value: "0px" },
    { name: "width", value: `${W}px` }, { name: "height", value: `${H}px` }, { name: "object-fit", value: "cover" }];
  const layout = JSON.parse(Buffer.from(options.layout, "base64").toString("utf8"));
  const st = timeOf(media, sourceWindow);
  if (layout.style === "depth") return renderDepth(timeline, within, window, media, person, st, timeOf(person, personWindow), options, layout);
  if (layout.style === "rings") return renderRings(timeline, within, window, media, person, st, timeOf(person, personWindow), options, layout);
  if (layout.style === "grid") return renderGrid(timeline, within, window, media, person, st, timeOf(person, personWindow), options, layout);
  const specs = buildSpecs(n, options.seed);
  const videos = [...specs.map((_, i) => `v${i}`), "vfull"].map((vid, i) => ({
    id: vid, parent: "scene", kind: "video", order: i + 1, artifact: media.visual.artifact, muted: true, style: fill, sourceTime: st }));
  videos.push({ id: "vperson", parent: "scene", kind: "video", order: videos.length + 1, artifact: person.visual.artifact,
    muted: true, style: fill, sourceTime: timeOf(person, personWindow) });
  const tileHtml = specs.map((_, i) => `<div class="tile">{{v${i}}}</div>`).join("");

  const program = htmlVisual({
    html: `<div class="tunnel">${tileHtml}</div><div class="person">{{vperson}}</div><div class="full">{{vfull}}</div>
      <div class="door"></div><canvas class="ring" width="${W}" height="${H}"></canvas>`,
    css: `:scope { background:#000; overflow:hidden; }
      .tunnel, .full, .tile, .person { position:absolute; left:0; top:0; width:${W}px; height:${H}px; }
      .full { display:none; }
      .door { position:absolute; background:#fff; display:none; }
      .ring { position:absolute; left:0; top:0; width:${W}px; height:${H}px; }`,
    data: { W, H, n, specs, shots: layout.shots, flashes: options.flashes.map(f => Math.round(f * n)),
      reveal: Math.round(options.revealAt * n), build: Math.round(options.buildEnd * n), seed: options.seed,
      personFrom: options.personFrom },
    setup: `
      const tiles=[...root.querySelectorAll('.tile')], tunnel=root.querySelector('.tunnel'), person=root.querySelector('.person');
      const full=root.querySelector('.full'), door=root.querySelector('.door'), ring=root.querySelector('.ring');
      const g=ring.getContext('2d'), W=data.W, H=data.H, S=data.specs;
      const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>1-Math.pow(1-clamp(x),3), smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
      const hash=(a,b)=>{let h=(a*374761393+b*668265263+data.seed*982451653)>>>0;h=(h^(h>>>13))*1274126177>>>0;return (h^(h>>>16))/4294967296;};
      const L=-0.06*W,R=1.06*W,T=-0.12*H,B=1.1*H,sFar=0.17;
      const depth=k=>sFar*Math.pow(1/sFar,k);
      const shotAt=f=>{let i=data.shots.findIndex(s=>f>=s.start&&f<s.end);return i<0?data.shots.length-1:i;};
      // vanishing point eases to the new shot's layout over 10 frames after each cut
      const vpAt=f=>{const i=shotAt(f),s=data.shots[i];if(i===0)return s.vp;const p=data.shots[i-1].vp,q=smooth((f-s.start)/10);
        return [p[0]+(s.vp[0]-p[0])*q,p[1]+(s.vp[1]-p[1])*q];};
      // order: shards nearest the subject arrive first (contour-led build)
      const first=data.shots[0], subj=first.person?[(first.person[0]+first.person[2])/2*W,(first.person[1]+first.person[3])/2*H]:[first.vp[0]*W,first.vp[1]*H];
      const geom=(sp,cx,cy)=>{
        const P=(X,Y,s)=>[cx+(X-cx)*s,cy+(Y-cy)*s], lerp=(a,b,t)=>a+(b-a)*t;
        if(sp.side==='portal'){const s=sFar;return [P(L,T,s),P(R,T,s),P(R,B,s),P(L,B,s)];}
        const sa=depth(sp.k0),sb=depth(sp.k1);
        if(sp.side==='floor')return [P(L,B,sb),P(R,B,sb),P(R,B,sa),P(L,B,sa)];
        const A=sp.side==='left'?v=>[L,lerp(B,T,v)]:sp.side==='right'?v=>[R,lerp(B,T,v)]:v=>[lerp(L,R,v),T];
        const q=(s,v)=>{const a=A(v);return P(a[0],a[1],s);};
        return [q(sa,sp.v0),q(sb,sp.v0),q(sb,sp.v1),q(sa,sp.v1)];
      };
      const v0=first.vp;
      const order=S.map((sp,i)=>{const p=geom(sp,v0[0]*W,v0[1]*H);const c=p.reduce((a,q)=>[a[0]+q[0]/4,a[1]+q[1]/4],[0,0]);
        return {i,d:Math.hypot(c[0]-subj[0],c[1]-subj[1])+(sp.k==='portal'?-1e5:0)+(sp.k==='floor'?-200:0)};}).sort((a,b)=>a.d-b.d);
      const tIn=new Array(S.length); order.forEach((o,rank)=>{tIn[o.i]=Math.round(2+(data.build-18)*Math.pow(rank/(S.length-1),0.85)+(S[o.i].jitter||0)*8);});
      return frame => {
        const Rv=data.reveal, vp=vpAt(frame), cx=vp[0]*W, cy=vp[1]*H;
        const push=1+0.13*smooth(frame/Rv);
        tunnel.style.transform='translate('+cx+'px,'+cy+'px) scale('+push+') translate('+(-cx)+'px,'+(-cy)+'px)';
        person.style.transform=tunnel.style.transform; // silhouette stays registered with the footage inside the shards
        tiles.forEach((el,i)=>{
          const sp=S[i], t=tIn[i];
          if(frame<t){el.style.opacity='0';return;}
          const pts=geom(sp,cx,cy), c=pts.reduce((a,q)=>[a[0]+q[0]/4,a[1]+q[1]/4],[0,0]);
          const p=ease((frame-t)/(sp.k==='floor'?9:16));
          let tx=0,ty=0,rot=sp.rot,s=sp.scl;
          if(sp.k==='floor'){ty=(1-p)*H*0.35;}
          else if(sp.k!=='portal'){
            tx=(c[0]-cx)*sp.fly*(1-p); ty=(c[1]-cy)*sp.fly*(1-p); rot=sp.rot+sp.spin*(1-p); s=sp.scl*(1+0.5*(1-p));
            tx+=Math.sin(frame*0.045+i)*3; ty+=Math.cos(frame*0.038+i*1.7)*3; rot+=Math.sin(frame*0.03+i)*0.5;
          }
          el.style.clipPath='polygon('+pts.map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join(',')+')';
          el.style.transformOrigin=c[0]+'px '+c[1]+'px';
          el.style.opacity=String(sp.k==='portal'?ease((frame-t)/20):Math.min(1,p*1.6));
          el.style.transform='translate('+tx+'px,'+ty+'px) rotate('+rot+'deg) scale('+s+')';
        });
        // subject silhouette stays above the black (fades in with the first shards)
        person.style.opacity=String(ease((frame-data.personFrom)/12));
        const flash=data.flashes.some(f=>frame>=f&&frame<f+2);
        g.clearRect(0,0,W,H); door.style.display='none';
        if(frame<Rv){full.style.display=flash?'block':'none';full.style.clipPath='none';tunnel.style.opacity='1';return;}
        const d=frame-Rv;
        if(d<6){const k=ease(d/6),w=W*0.09*(0.4+0.6*k),h=H*0.11*(0.4+0.6*k);
          Object.assign(door.style,{display:'block',left:(cx-w/2)+'px',top:(cy-h*0.5)+'px',width:w+'px',height:h+'px'});
          full.style.display='none';return;}
        const q=smooth((d-6)/26), rx=W*(0.05+0.95*q), ry=rx*0.62;
        full.style.display='block';
        full.style.clipPath='ellipse('+rx+'px '+ry+'px at '+cx+'px '+cy+'px)';
        tunnel.style.opacity=String(1-smooth((d-26)/8)); person.style.opacity=String(1-smooth((d-26)/8));
        if(q<1){const BS=Math.round(W/44);
          for(let y=0;y<H;y+=BS)for(let x=0;x<W;x+=BS){
            const ex=(x+BS/2-cx)/rx,ey=(y+BS/2-cy)/ry,e=Math.sqrt(ex*ex+ey*ey),band=(e-1)*rx/BS;
            if(band<-0.3||band>1.6)continue;const hs=hash(x/BS|0,y/BS|0);if(band>0.9&&hs<0.5)continue;
            const a=0.55+0.45*hs,tint=hs>0.82?'225,215,245':(hs>0.7?'200,200,210':'255,255,255');
            g.fillStyle='rgba('+tint+','+a+')';g.fillRect(x,y,BS,BS);}}
      };`,
  });
  return sealVisualTrack({ id: options.id, timelineId: timeline.id, visualIr: "hypit.visual-ir@1",
    presents: [{ id: options.id, order: 0, z: options.stackingOrder, span: window.span,
      elements: [{ id: "scene", kind: "program", order: 0, program,
        style: [{ name: "position", value: "absolute" }, { name: "left", value: `${within.xPx}px` },
          { name: "top", value: `${within.yPx}px` }, { name: "width", value: `${W}px` },
          { name: "height", value: `${H}px` }] }, ...videos] }] });
}
