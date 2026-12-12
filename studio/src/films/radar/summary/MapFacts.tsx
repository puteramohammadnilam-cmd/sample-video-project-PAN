import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import type {Cue, MapScreenPlace, SummaryCommon} from './types';

// MAP FACTS (summary "map"): the closing summary with no card. Each fact is pinned on the place it belongs to: a lock-on marker,
// a leader line that starts at the marker's bracket corner, and a compact fact chip (label, value, source). Markers pop one by one
// like objective markers on a briefing map; the first place is the story's site (amber, with the time stamp stuck to its bracket).
// With `ask`, the closing question then types in big in the dark lower band (y ~1060-1450) and holds; without it, the chips stay in
// the map area. The engine passes real projected screen positions, so chips are placed by a small greedy layout (layoutFacts):
// per place it tries right/left x above/below at growing rises, then straight above/below, and keeps the first that clears the
// other chips, the leaders, the markers, the time stamp, the top UI (y < 460), the right rail (x > 960, y > 900) and the frame.
// No exit animation here: the engine fades the beat out. Everything is a pure function of `t` (seconds since the beat starts).

const PAPER = '#F2F0E8';
const LABEL = '#BDBCB6';
const SRC = '#8C8C88';
const HALO = 'rgba(5,5,5,0.85)';
const EDGE = '#3A3A37';
const INK = '#0A0A09';

/** A story place on the screen. side/rise are optional hints tried first: side 1 = chip on the right of the marker, -1 = left;
 * rise = chip centre above the marker in px (negative = below). If the hint collides, the layout carries on with its own order. */
export type FactPlace = MapScreenPlace & {side?: 1 | -1; rise?: number};
type Facts = {places: unknown[]; time?: string; ask?: string};

// Marker and chip geometry.
const HB = 36; // bracket half-size once locked
const ARM = 22;
const RUN = 24; // horizontal run of the leader into the chip
const CONTENT_W = 340; // chip text width; longer values wrap, balanced
const CHIP_PAD = 16;
const BAR_W = 5;
const MAX_PLACES = 4;

// Timeline, seconds since the beat starts.
const FIRST = 0.1; // first marker
const STEP = 0.7; // marker to marker
const STAMP_AT = 0.7; // time stamp lands (place 0)
const STAMP_DONE = STAMP_AT + 0.35; // landed and jolt settled
const LOCK_S = 0.18;
const LEADER_AT = 0.12;
const LEADER_S = 0.23;
const CHIP_AT = 0.25; // chip opens, after marker start
const CHIP_DONE = 0.5; // after the chip opens: label, value and source all in
const ASK_GAP = 0.1; // pause after the last fact before the rule draws
const ASK_CPS = 60;
const HOLD_S = 1.2; // everything on screen and still, at the very least
const ASK_MAX_PX = 108;
const ASK_W = 830; // clear of TikTok's right rail
const ASK_X = 112;
const ASK_TOP = 1060;

// Where things may go (screen px).
type Rect = {x0: number; y0: number; x1: number; y1: number};
type Pt = {x: number; y: number};
const MAP_X0 = 90; // usable marker area
const MAP_X1 = 990;
const MAP_Y0 = 470;
const MAP_Y1 = 1060;
const MAP_TOP = 462; // chips may reach up to just under the top UI (y < 460)
const EDGE_X0 = 36; // chips stay this far inside the frame
const EDGE_X1 = 1044;
const ASK_BAND_Y = 1040; // with a question, chips end above this
const BELOW_Y = 1440; // without one, chips may use the lower band down to here
const RAIL: Rect = {x0: 960, y0: 900, x1: 1080, y1: 1920};
const MARKER_HALF = HB + 8;
const GAP = 14; // clear space between chips
const HIT = 4000; // penalty for a leader crossing something

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const typed = (text: string, n: number) => (
  <>
    {text.slice(0, n)}
    <span style={{opacity: 0}}>{text.slice(n)}</span>
  </>
);

// Question layout: split the words into at most three lines of near-equal width, sized to fill the band.
const lineEm = (s: string) => s.split('').reduce((w, ch) => w + (/\s/.test(ch) ? 0.28 : /[ilt.,?!'jfr]/.test(ch) ? 0.34 : /[mwMW]/.test(ch) ? 0.86 : /[A-Z]/.test(ch) ? 0.66 : 0.56), 0);
const splits = (w: string[], n: number): string[][] =>
  n <= 1 || w.length <= 1 ? [[w.join(' ')]] : Array.from({length: w.length - 1}, (_, i) => i + 1).flatMap((i) => splits(w.slice(i), n - 1).map((rest) => [w.slice(0, i).join(' '), ...rest]));
const widest = (lines: string[]) => Math.max(...lines.map(lineEm));
const wrapAsk = (ask: string): string[] => {
  const words = ask.split(' ');
  return splits(words, Math.min(3, words.length)).reduce((best, c) => (widest(c) < widest(best) ? c : best));
};

// ---------- timing ----------

/** When the last fact (and the time stamp, if any) is fully in, seconds since the beat starts. */
const factsDoneS = (n: number, time?: string) => Math.max(n > 0 ? FIRST + (n - 1) * STEP + CHIP_AT + CHIP_DONE : 0, time ? STAMP_DONE : 0);
const askAtS = (n: number, time?: string) => factsDoneS(n, time) + ASK_GAP;
const askTypedS = (ask: string) => ASK_GAP + wrapAsk(ask).join('').length / ASK_CPS;

/** SFX for the beat (existing names only): a ping per marker, an impact for the stamp, typing for the question. `from` = beat start in the caller's clock. */
export const mapCues = (d: Facts, from: number): Cue[] => {
  const n = Math.min(MAX_PLACES, d.places.length);
  return [
    ...Array.from({length: n}, (_, i) => ({at: from + FIRST + i * STEP, sfx: 'ping', vol: 0.3})),
    ...(d.time ? [{at: from + STAMP_AT, sfx: 'impact', vol: 0.5}] : []),
    ...(d.ask ? [{at: from + askAtS(n, d.time) + ASK_GAP, sfx: 'type', vol: 0.3}] : []),
  ];
};

/** Shortest beat (s) that shows everything and holds it still for 1.2 s: last fact in (+ question typed), then the hold. Rounded up to 0.1. */
export const mapMinS = (d: Facts): number => {
  const n = Math.min(MAX_PLACES, d.places.length);
  const shown = d.ask ? askAtS(n, d.time) + askTypedS(d.ask) : factsDoneS(n, d.time);
  return Math.ceil((shown + HOLD_S) * 10 - 1e-6) / 10;
};

/** Problems for the engine's check: a marker outside the usable map area (x 90-990, y 470-1060), or not 1-4 places. Empty = fine. */
export const mapFrameOk = (places: {x: number; y: number}[]): string[] => [
  ...(places.length < 1 || places.length > MAX_PLACES ? [`map facts: ${places.length} places (need 1-${MAX_PLACES})`] : []),
  ...places.flatMap((p, i) => (p.x < MAP_X0 || p.x > MAP_X1 || p.y < MAP_Y0 || p.y > MAP_Y1 ? [`map facts: marker ${i + 1} at (${Math.round(p.x)}, ${Math.round(p.y)}) is outside x ${MAP_X0}-${MAP_X1}, y ${MAP_Y0}-${MAP_Y1}`] : [])),
];

// ---------- layout ----------

type Cand = {mode: 'side'; s: 1 | -1; v: 1 | -1; a: number} | {mode: 'vert'; v: 1 | -1; gap: number};
type Stamp = {ox: number; oy: number; sx: 1 | -1; sy: 1 | -1; rect: Rect};
type Geo = {
  s: 1 | -1; // chip grows to the right (1) or left (-1) of its anchor
  v: 1 | -1; // 1 = chip above the marker
  vert: boolean; // chip centred over/under the marker on a straight leader
  pts: Pt[]; // leader polyline, marker bracket to chip
  anchor: Pt;
  chip: Rect;
  stamp?: Stamp;
};
type Ctx = {zones: Rect[]; allowed: Rect; markers: Rect[]};

const area = (r: Rect) => Math.max(0, r.x1 - r.x0) * Math.max(0, r.y1 - r.y0);
const inter = (a: Rect, b: Rect): Rect => ({x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1)});
const pad = (r: Rect, m: number): Rect => ({x0: r.x0 - m, y0: r.y0 - m, x1: r.x1 + m, y1: r.y1 + m});
const around = (x: number, y: number, h: number): Rect => ({x0: x - h, y0: y - h, x1: x + h, y1: y + h});

/** Liang-Barsky: does the segment a-b touch the rect? */
const segHitsRect = (a: Pt, b: Pt, r: Rect): boolean => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let t0 = 0;
  let t1 = 1;
  for (const [p, q] of [[-dx, a.x - r.x0], [dx, r.x1 - a.x], [-dy, a.y - r.y0], [dy, r.y1 - a.y]]) {
    if (p === 0) {
      if (q < 0) return false;
    } else {
      const k = q / p;
      if (p < 0) {
        if (k > t1) return false;
        t0 = Math.max(t0, k);
      } else {
        if (k < t0) return false;
        t1 = Math.min(t1, k);
      }
    }
  }
  return true;
};
const ccw = (a: Pt, b: Pt, c: Pt) => (c.y - a.y) * (b.x - a.x) > (b.y - a.y) * (c.x - a.x);
const segsCross = (a: Pt, b: Pt, c: Pt, d: Pt) => ccw(a, c, d) !== ccw(b, c, d) && ccw(a, b, c) !== ccw(a, b, d);
const lineHits = (pts: Pt[], r: Rect) => pts.slice(1).some((b, i) => segHitsRect(pts[i], b, r));
const linesCross = (p: Pt[], q: Pt[]) => p.slice(1).some((b, i) => q.slice(1).some((d, j) => segsCross(p[i], b, q[j], d)));

type Wrap = {lines: number; widest: number};
/** Greedy word wrap with a width function; balanced wrapping keeps the same line count. */
const wrapCount = (text: string, w: (s: string) => number, max: number): Wrap => {
  let lines = 1;
  let cur = 0;
  let wide = 0;
  for (const word of text.split(' ')) {
    const gap = cur === 0 ? 0 : w(' ');
    if (cur > 0 && cur + gap + w(word) > max) {
      wide = Math.max(wide, cur);
      lines += 1;
      cur = w(word);
    } else cur += gap + w(word);
  }
  return {lines, widest: Math.max(wide, cur)};
};
const NAME_ADV = 22 * 0.6 + 1.5; // JetBrains Mono 22 px, 1.5 px tracking
const SRC_ADV = 22 * 0.6 + 1;
const sansW = (s: string) => lineEm(s) * 30 * 1.05 - s.length * 0.2; // Inter Tight 800 at 30 px, a little generous

/** Chip box estimate (upper bound, so layout rects always cover the real chip). */
const chipSize = (p: MapScreenPlace) => {
  const name = wrapCount(p.name, (s) => s.length * NAME_ADV, CONTENT_W);
  const fact = wrapCount(p.fact, sansW, CONTENT_W);
  const src = p.src ? wrapCount(p.src, (s) => s.length * SRC_ADV, CONTENT_W) : {lines: 0, widest: 0};
  const wrapped = name.lines > 1 || fact.lines > 1 || src.lines > 1;
  const content = wrapped ? CONTENT_W : Math.max(name.widest, fact.widest, src.widest);
  return {w: Math.ceil(content) + 2 * CHIP_PAD + BAR_W + 4, h: name.lines * 26 + 3 + fact.lines * 33 + (src.lines ? 4 + src.lines * 26 : 0) + 19 + 4};
};
/** Time stamp box estimate (JetBrains Mono 800 at 34 px, 1 px tracking, paper tag + amber edge), rotation allowance included by the caller. */
const stampSize = (time: string) => ({w: 32 + time.length * (34 * 0.6 + 1) + 7, h: 76});

/** Where the time stamp may sit around the site's bracket: default = the corner opposite the chip; flipX = same side as the chip's
 * horizontal run, flipY = same vertical side; push / slide = px further out vertically / horizontally (detached from the corner). */
type StampOpt = {flipX: boolean; flipY: boolean; push: number; slide: number};
const stampOpt = (flipX: boolean, flipY: boolean, push = 0, slide = 0): StampOpt => ({flipX, flipY, push, slide});
const STAMP_OPTS: StampOpt[] = [
  stampOpt(false, false), stampOpt(true, false), stampOpt(false, false, 56), stampOpt(true, false, 56), stampOpt(false, true), stampOpt(true, true),
  stampOpt(false, false, 0, 120), stampOpt(true, false, 0, 120), stampOpt(false, true, 0, 120), stampOpt(true, true, 0, 120),
  stampOpt(false, false, 120), stampOpt(true, false, 120), stampOpt(false, false, 0, 240), stampOpt(true, false, 0, 240),
];

/** One candidate placement for place p: leader polyline, chip anchor and chip rect, plus the time stamp when `st` is given (the site). */
const geoOf = (p: FactPlace, c: Cand, size: {w: number; h: number}, st?: {time: string; opt: StampOpt}): Geo => {
  let pts: Pt[];
  let s: 1 | -1 = 1;
  let chip: Rect;
  let anchor: Pt;
  if (c.mode === 'side') {
    const a = Math.max(HB + 20, c.a);
    const p1 = {x: p.x + c.s * a, y: p.y - c.v * a};
    anchor = {x: p1.x + c.s * RUN, y: p1.y};
    pts = [{x: p.x + c.s * HB, y: p.y - c.v * HB}, p1, anchor];
    s = c.s;
    const x0 = s > 0 ? anchor.x : anchor.x - size.w;
    chip = {x0, y0: anchor.y - size.h / 2, x1: x0 + size.w, y1: anchor.y + size.h / 2};
  } else {
    anchor = {x: p.x, y: p.y - c.v * (HB + c.gap)};
    pts = [{x: p.x, y: p.y - c.v * HB}, anchor];
    const y0 = c.v > 0 ? anchor.y - size.h : anchor.y;
    chip = {x0: p.x - size.w / 2, y0, x1: p.x + size.w / 2, y1: y0 + size.h};
  }
  const v = c.v;
  if (!st) return {s, v, vert: c.mode === 'vert', pts, anchor, chip};
  // Default: the bracket corner on the side the chip is not (vertical), toward the chip's far side (horizontal).
  const base: 1 | -1 = c.mode === 'side' ? (-c.s as 1 | -1) : p.x < 540 ? 1 : -1;
  const sx: 1 | -1 = st.opt.flipX ? (-base as 1 | -1) : base;
  const sy: 1 | -1 = (st.opt.flipY ? v : -v) as 1 | -1; // 1 = stamp above the marker
  const ox = p.x + sx * (HB + 4 + st.opt.slide);
  const oy = p.y - sy * (HB + 4 + st.opt.push);
  const z = stampSize(st.time);
  const rect = pad({x0: sx > 0 ? ox : ox - z.w, y0: sy > 0 ? oy - z.h : oy, x1: sx > 0 ? ox + z.w : ox, y1: sy > 0 ? oy : oy + z.h}, 8);
  return {s, v, vert: c.mode === 'vert', pts, anchor, chip, stamp: {ox, oy, sx, sy, rect}};
};

/** Candidate order: hints first, then right/left x above/below at growing rises, then straight above/below, then wider rises (a few dozen candidates). */
const candidates = (p: FactPlace): Cand[] => {
  const pref: 1 | -1 = p.side ?? (p.x < 540 ? 1 : -1);
  const side = (rise: number): Cand[] =>
    ([1, -1] as const).flatMap((v) => ([pref, -pref] as (1 | -1)[]).map((s): Cand => ({mode: 'side', s, v, a: rise})));
  const vert = (gap: number): Cand[] => ([1, -1] as const).map((v): Cand => ({mode: 'vert', v, gap}));
  const hint: Cand[] = p.side !== undefined || p.rise !== undefined ? [{mode: 'side', s: pref, v: (p.rise ?? 66) >= 0 ? 1 : -1, a: Math.abs(p.rise ?? 66)}] : [];
  return [...hint, ...[66, 90, 112].flatMap(side), ...[30, 76].flatMap(vert), ...[140, 164, 196].flatMap(side), ...vert(130), ...[228, 264, 300].flatMap(side), ...vert(190)];
};

/** Lower is better; 0 = the candidate clears everything. Areas (px²) for overlaps, HIT per leader crossing. */
const costOf = (g: Geo, i: number, placed: Geo[], ctx: Ctx): number => {
  let k = 0;
  const boxes = g.stamp ? [{r: g.chip, stamp: false}, {r: g.stamp.rect, stamp: true}] : [{r: g.chip, stamp: false}];
  for (const {r, stamp} of boxes) {
    k += area(r) - area(inter(r, ctx.allowed));
    for (const z of ctx.zones) k += area(inter(r, z));
    ctx.markers.forEach((m, j) => {
      if (!(stamp && j === i)) k += area(inter(r, m));
    });
    for (const o of placed) {
      k += area(inter(pad(r, GAP), o.chip));
      if (o.stamp) k += area(inter(pad(r, GAP), o.stamp.rect));
      if (lineHits(o.pts, pad(r, 4))) k += HIT;
    }
  }
  if (g.stamp) k += area(inter(pad(g.stamp.rect, GAP), g.chip)) + (lineHits(g.pts, g.stamp.rect) ? HIT : 0);
  ctx.markers.forEach((m, j) => {
    if (j !== i && lineHits(g.pts, m)) k += HIT;
  });
  for (const z of ctx.zones) if (lineHits(g.pts, z)) k += HIT;
  for (const o of placed) {
    if (lineHits(g.pts, pad(o.chip, 4)) || (o.stamp && lineHits(g.pts, o.stamp.rect)) || linesCross(g.pts, o.pts)) k += HIT;
  }
  return k;
};

type LayoutOpts = {ask?: boolean; contoh?: boolean; time?: string};
/** What a candidate must stay inside and out of: the frame (chips end above the question band, or in the lower band without one),
 * the right rail, the CONTOH mark (no question), and every marker. */
const ctxOf = (places: FactPlace[], opts: LayoutOpts): Ctx => ({
  allowed: {x0: EDGE_X0, y0: MAP_TOP, x1: EDGE_X1, y1: opts.ask ? ASK_BAND_Y : BELOW_Y},
  zones: [RAIL, ...(!opts.ask && opts.contoh ? [{x0: ASK_X - 10, y0: ASK_TOP - 8, x1: ASK_X + 230, y1: ASK_TOP + 40}] : [])],
  markers: places.map((p) => around(p.x, p.y, MARKER_HALF)),
});

const SEARCH_BUDGET = 40000; // candidate evaluations before giving up on a clean layout
const cache = new Map<string, Geo[]>();

/** Layout: places in order (the site first); each takes the first candidate with cost 0. If a later place finds nothing clear, the
 * search backs up and tries the next candidate of an earlier place (depth first, bounded). If no clean layout exists, each place
 * takes its cheapest candidate instead, so the frame still builds and mapLayoutProblems tells the engine. */
export const layoutFacts = (places: FactPlace[], opts: LayoutOpts): Geo[] => {
  const key = JSON.stringify([places, !!opts.ask, !!opts.contoh, opts.time]);
  const hit = cache.get(key);
  if (hit) return hit;
  const ctx = ctxOf(places, opts);
  const sizes = places.map(chipSize);
  // The site (place 0) also tries the time stamp's spots, chip placement first, so the stamp never costs the chip its best side.
  const options = places.map((p, i) =>
    candidates(p).flatMap((c) => (i === 0 && opts.time ? STAMP_OPTS.map((opt) => geoOf(p, c, sizes[i], {time: opts.time!, opt})) : [geoOf(p, c, sizes[i])])),
  );
  let budget = SEARCH_BUDGET;
  const search = (i: number, placed: Geo[]): Geo[] | undefined => {
    if (i === places.length) return placed;
    for (const g of options[i]) {
      if (budget-- <= 0) return undefined;
      if (costOf(g, i, placed, ctx) > 0) continue;
      const done = search(i + 1, [...placed, g]);
      if (done) return done;
    }
    return undefined;
  };
  const cheapest = () =>
    places.reduce<Geo[]>((placed, _, i) => {
      const costs = options[i].map((g) => costOf(g, i, placed, ctx));
      return [...placed, options[i][costs.indexOf(Math.min(...costs))]];
    }, []);
  const geos = search(0, []) ?? cheapest();
  if (cache.size > 64) cache.clear();
  cache.set(key, geos);
  return geos;
};

/** Problems for the engine's check: a chip, leader or stamp that still collides after the search (rare; move the beat's places apart). */
export const mapLayoutProblems = (places: FactPlace[], opts: LayoutOpts): string[] => {
  const ps = places.slice(0, MAX_PLACES);
  const geos = layoutFacts(ps, opts);
  const ctx = ctxOf(ps, opts);
  return geos.flatMap((g, i) => (costOf(g, i, geos.slice(0, i), ctx) > 0 ? [`map facts: chip ${i + 1} (${ps[i].name}) collides with another chip, marker or zone`] : []));
};

// ---------- drawing ----------

const brackets = (cx: number, cy: number, size: number) => {
  const h = size / 2;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => `M${cx + sx * h} ${cy + sy * (h - ARM)}L${cx + sx * h} ${cy + sy * h}L${cx + sx * (h - ARM)} ${cy + sy * h}`).join('');
};

const halo = (d: string, w: number, color: string, o: number, extra?: React.SVGProps<SVGPathElement>) => (
  <>
    <path d={d} fill="none" stroke="rgba(5,5,5,0.7)" strokeWidth={w + 4} opacity={o} {...extra} />
    <path d={d} fill="none" stroke={color} strokeWidth={w} opacity={o} {...extra} />
  </>
);

/** Brackets snap in, then the leader draws out of their corner. */
const Marks: React.FC<{t: number; places: FactPlace[]; geos: Geo[]}> = ({t, places, geos}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    {places.map((p, i) => {
      const s = FIRST + i * STEP;
      const o = prog(t, s, s + 0.05);
      if (o <= 0) return null;
      const size = lerp(150, HB * 2, prog(t, s, s + LOCK_S, ARRIVE));
      const col = i === 0 ? AMBER : PAPER;
      const draw = prog(t, s + LEADER_AT, s + LEADER_AT + LEADER_S, CAMERA);
      const d = geos[i].pts.map((q, j) => `${j === 0 ? 'M' : 'L'}${q.x} ${q.y}`).join('');
      return (
        <React.Fragment key={`${p.name}${i}`}>
          {halo(brackets(p.x, p.y, size), i === 0 ? 5 : 4, col, o, {strokeLinecap: 'square'})}
          {draw > 0 ? halo(d, 3, col, 1, {pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - draw, strokeLinejoin: 'miter'}) : null}
        </React.Fragment>
      );
    })}
  </svg>
);

/** Dot and a slow looping ring, so a held frame never goes still. */
const Dot: React.FC<{t: number; p: FactPlace; i: number}> = ({t, p, i}) => {
  const s = FIRST + i * STEP;
  const k = prog(t, s + 0.04, s + 0.3, ARRIVE);
  if (k <= 0) return null;
  const main = i === 0;
  const col = main ? AMBER : PAPER;
  const ringT = t - s - 0.05;
  const r = ringT > 0 ? (ringT % 1.6) / 1.6 : 0;
  const d = main ? 22 : 18;
  return (
    <div style={{position: 'absolute', left: p.x, top: p.y}}>
      {ringT > 0 ? <div style={{position: 'absolute', left: -(46 + 70 * r), top: -(46 + 70 * r), width: 92 + 140 * r, height: 92 + 140 * r, borderRadius: '50%', border: `3px solid ${col}`, opacity: (1 - r) * (main ? 0.8 : 0.5), boxSizing: 'border-box'}} /> : null}
      <div style={{position: 'absolute', left: -d / 2, top: -d / 2, width: d, height: d, borderRadius: '50%', background: col, border: main ? 'none' : `4px solid ${HALO}`, boxSizing: 'border-box', boxShadow: main ? `0 0 24px ${AMBER}` : 'none', transform: `scale(${k})`}} />
    </div>
  );
};

/** Fact chip at the end of the leader: label and value type in, the source fades in under them. */
const Chip: React.FC<{t: number; p: FactPlace; i: number; g: Geo}> = ({t, p, i, g}) => {
  const c0 = FIRST + i * STEP + CHIP_AT;
  const k = prog(t, c0, c0 + 0.22, ARRIVE);
  if (k <= 0) return null;
  const bar = i === 0 ? AMBER : SRC;
  const label = Math.round(prog(t, c0, c0 + 0.2) * p.name.length);
  const value = Math.round(prog(t, c0 + 0.05, c0 + 0.4) * p.fact.length);
  const clip = g.s > 0 ? `inset(0 ${(1 - k) * 100}% 0 0)` : `inset(0 0 0 ${(1 - k) * 100}%)`;
  const at = g.vert ? `translate(-50%, ${g.v > 0 ? '-100%' : '0'})` : `translate(${g.s > 0 ? '0' : '-100%'}, -50%)`;
  return (
    <div style={{position: 'absolute', left: g.anchor.x, top: g.anchor.y, transform: at}}>
      <div style={{display: 'flex', flexDirection: g.s > 0 ? 'row' : 'row-reverse', width: 'max-content', maxWidth: CONTENT_W + 2 * CHIP_PAD + BAR_W + 4, background: HALO, border: `2px solid ${EDGE}`, clipPath: clip, transform: `translateX(${-g.s * (1 - k) * 18}px)`}}>
        <div style={{width: BAR_W, flexShrink: 0, background: bar}} />
        <div style={{padding: `9px ${CHIP_PAD}px 10px`}}>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, lineHeight: '26px', color: LABEL, textTransform: 'uppercase', whiteSpace: 'pre-wrap'}}>{typed(p.name, label)}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, lineHeight: 1.1, letterSpacing: -0.2, color: PAPER, marginTop: 3, textWrap: 'balance'}}>{typed(p.fact, value)}</div>
          {p.src ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, lineHeight: '26px', color: SRC, marginTop: 4, whiteSpace: 'pre-wrap', opacity: prog(t, c0 + 0.3, c0 + CHIP_DONE)}}>{p.src}</div> : null}
        </div>
      </div>
    </div>
  );
};

/** Time stamp: a paper tag (like the RADAR tag) that slams onto the site's bracket corner, on the side the chip is not. */
const TimeStamp: React.FC<{t: number; stamp: Stamp; time: string}> = ({t, stamp, time}) => {
  const k = prog(t, STAMP_AT, STAMP_AT + 0.14, ARRIVE);
  if (k <= 0) return null;
  const {ox, oy, sx, sy} = stamp;
  const du = t - (STAMP_AT + 0.14);
  const jolt = du >= 0 ? 4 * Math.exp(-du * 16) * Math.cos(du * 70) : 0;
  return (
    <div style={{position: 'absolute', left: ox, top: oy, transform: `translate(${sx > 0 ? '0' : '-100%'}, ${sy > 0 ? '-100%' : '0'}) rotate(-5deg) scale(${1 + 0.6 * (1 - k)}) translateY(${jolt}px)`, transformOrigin: `${sx > 0 ? 'left' : 'right'} ${sy > 0 ? 'bottom' : 'top'}`, opacity: Math.min(1, k * 5)}}>
      <div style={{display: 'flex', background: PAPER, boxShadow: '0 10px 26px rgba(0,0,0,0.55)'}}>
        <div style={{padding: '6px 16px 8px'}}>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 4, lineHeight: '24px', color: '#55544F'}}>BILA</div>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, letterSpacing: 1, lineHeight: '38px', color: INK, whiteSpace: 'nowrap'}}>{time}</div>
        </div>
        <div style={{width: 7, background: AMBER}} />
      </div>
    </div>
  );
};

/** Kicker row at the band's top: amber square, a word, and the subtle CONTOH mark when the story is a fake demo. */
const Kicker: React.FC<{label?: string; contoh: boolean; o: number}> = ({label, contoh, o}) => (
  <div style={{display: 'flex', alignItems: 'center', height: 30, opacity: o}}>
    <div style={{width: 10, height: 10, background: AMBER, marginRight: 14}} />
    {label ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 5, color: LABEL}}>{label}</div> : null}
    {contoh ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 4, color: SRC, marginLeft: label ? 16 : 0}}>{label ? '· ' : ''}CONTOH</div> : null}
  </div>
);

/** The closing question: kicker, amber rule, then big type-on lines; the last "?" is amber. `at` = when the rule draws. */
const Ask: React.FC<{t: number; at: number; ask: string; contoh: boolean}> = ({t, at, ask, contoh}) => {
  const u = t - at;
  if (u < 0) return null;
  const lines = wrapAsk(ask);
  const size = Math.min(ASK_MAX_PX, Math.floor(ASK_W / widest(lines)));
  const rule = prog(u, 0, 0.3, ARRIVE);
  const total = lines.join('').length;
  const n = Math.floor(Math.max(0, u - ASK_GAP) * ASK_CPS);
  const typing = n > 0 && n < total;
  let before = 0;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: ASK_TOP - 70, height: 200, background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.8) 40%)', opacity: rule}} />
      <div style={{position: 'absolute', left: ASK_X, top: ASK_TOP, width: ASK_W, transform: drift(t)}}>
        <Kicker label="SOALAN" contoh={contoh} o={prog(u, 0, 0.2)} />
        <div style={{width: ASK_W * rule, height: 3, background: AMBER, marginTop: 12}} />
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -1, color: PAPER}}>
          {lines.map((line, li) => {
            const local = Math.min(line.length, Math.max(0, n - before));
            before += line.length;
            const tail = li === lines.length - 1 && line.endsWith('?');
            const body = tail ? line.slice(0, -1) : line;
            const cursor = typing && local > 0 && local < line.length ? <span style={{display: 'inline-block', width: size * 0.34, height: size * 0.8, marginLeft: 6, background: AMBER, verticalAlign: -size * 0.02}} /> : null;
            return (
              <div key={li} style={{whiteSpace: 'pre', height: size}}>
                {body.slice(0, local)}
                {cursor}
                <span style={{opacity: 0}}>{body.slice(local)}</span>
                {tail ? <span style={{color: AMBER, opacity: local > body.length ? 1 : 0}}>?</span> : null}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

/** Closing summary "map": facts pinned on the places they belong to (1-4, screen positions from the engine), the time stamp on the
 * first (site) place, then the closing question if `ask` is given. Hold it for at least mapMinS(...) seconds. */
export const MapFacts: React.FC<SummaryCommon & {places: FactPlace[]; time?: string}> = ({t, places, time, ask, contoh = false}) => {
  const ps = places.slice(0, MAX_PLACES);
  const geos = layoutFacts(ps, {ask: !!ask, contoh, time});
  const stamp = geos[0]?.stamp;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Marks t={t} places={ps} geos={geos} />
      {ps.map((p, i) => <Dot key={`d${p.name}${i}`} t={t} p={p} i={i} />)}
      {ps.map((p, i) => <Chip key={`c${p.name}${i}`} t={t} p={p} i={i} g={geos[i]} />)}
      {stamp && time ? <TimeStamp t={t} stamp={stamp} time={time} /> : null}
      {ask ? <Ask t={t} at={askAtS(ps.length, time)} ask={ask} contoh={contoh} /> : contoh ? <div style={{position: 'absolute', left: ASK_X, top: ASK_TOP}}><Kicker contoh o={prog(t, FIRST, FIRST + 0.2)} /></div> : null}
    </div>
  );
};
