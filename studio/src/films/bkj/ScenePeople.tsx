import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import shapes from '../radar/emblem_shapes.json';
import {GROUPS, PEOPLE} from './data';
import {Kicker, Say, env, rise, wordsK} from './ui';

// Johor filled with people: ONE icon per 1,000 recipients, round(n/1000) per group over all GROUPS.
const ICON = 18; // glyph size px
const MAP = {x0: 64, x1: 890, y0: 392, y1: 1068}; // fit box
const LIGHT = '#FFD36B'; // highlighted icons: light amber
const KIR_GROW = Math.sqrt(10); // RM2,000 vs RM200: icon AREA x10, so linear x sqrt(10)
const KIR_PITCH = 3; // cells between grown KIR icons
type Pt = {x: number; y: number};

const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
  return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
};

const ring: Pt[] = (shapes as unknown as Record<string, number[][][]>).Johor[0].map(([lat, lon]) => ({x: lon, y: lat}));
const lat0 = ring.reduce((s, p) => s + p.y, 0) / ring.length;
const cosL = Math.cos((lat0 * Math.PI) / 180);
const raw = ring.map((p) => ({x: p.x * cosL, y: -p.y}));
const minX = Math.min(...raw.map((p) => p.x));
const maxX = Math.max(...raw.map((p) => p.x));
const minY = Math.min(...raw.map((p) => p.y));
const maxY = Math.max(...raw.map((p) => p.y));
const fit = Math.min((MAP.x1 - MAP.x0) / (maxX - minX), (MAP.y1 - MAP.y0) / (maxY - minY));
const offX = MAP.x0 + ((MAP.x1 - MAP.x0) - (maxX - minX) * fit) / 2;
const offY = MAP.y0 + ((MAP.y1 - MAP.y0) - (maxY - minY) * fit) / 2;
const OUTLINE: Pt[] = raw.map((p) => ({x: offX + (p.x - minX) * fit, y: offY + (p.y - minY) * fit}));
const OUTLINE_D = `M ${OUTLINE.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')} Z`;

const inside = (x: number, y: number): boolean => {
  let c = false;
  for (let i = 0, j = OUTLINE.length - 1; i < OUTLINE.length; j = i++) {
    const a = OUTLINE[i];
    const b = OUTLINE[j];
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
};

const COUNTS = GROUPS.map((g) => ({key: g.key, c: Math.round(g.n / 1000)}));
const N = COUNTS.reduce((s, g) => s + g.c, 0);
const KIR_N = COUNTS.find((g) => g.key === 'kir')!.c;
const SURI_N = COUNTS.find((g) => g.key === 'suri')!.c;

const gridAt = (sp: number, ox: number, oy: number): Pt[] => {
  const out: Pt[] = [];
  for (let y = MAP.y0 + oy; y < MAP.y1; y += sp * 0.92) {
    const row = Math.round((y - MAP.y0 - oy) / (sp * 0.92));
    for (let x = MAP.x0 + ox + (row % 2 ? sp / 2 : 0); x < MAP.x1; x += sp) if (inside(x, y)) out.push({x, y});
  }
  return out;
};

// Largest spacing that still holds N cells; extras dropped by seeded shuffle.
const buildCells = (): {cells: Pt[]; sp: number} => {
  let sp = 30;
  let cells = gridAt(sp, 8, 8);
  while (cells.length < N && sp > 12) {
    sp -= 0.25;
    cells = gridAt(sp, 8, 8);
  }
  return {cells, sp};
};

type Person = Pt & {group: string; tw: number; tone: number};
const buildPeople = (): {people: Person[]; kirBlock: Pt[]; sp: number} => {
  const {cells, sp} = buildCells();
  const rnd = mulberry(2027);
  const shuffled = [...cells].sort(() => rnd() - 0.5).slice(0, N);
  // KIR block: 11 cells on a coarse lattice (all inside), nearest to the shape centre
  const cx = (MAP.x0 + MAP.x1) / 2;
  const cy = (MAP.y0 + MAP.y1) / 2;
  const step = sp * KIR_PITCH;
  let kir: Pt[] = [];
  let best = Infinity;
  for (let ox = -60; ox <= 60; ox += 12) {
    for (let oy = -80; oy <= 80; oy += 12) {
      const pts: Pt[] = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) pts.push({x: cx + ox + c * step - 1.5 * step, y: cy + oy + r * step * 0.92 - step * 0.92});
      const ok = pts.filter((p) => inside(p.x, p.y) && inside(p.x - 24, p.y) && inside(p.x + 24, p.y)).length >= KIR_N + 1;
      if (ok) {
        const d = Math.abs(ox) + Math.abs(oy);
        if (d < best) {
          best = d;
          kir = pts.filter((p) => inside(p.x, p.y)).slice(0, KIR_N);
        }
      }
    }
  }
  const taken = (p: Pt) => kir.some((k) => Math.hypot(k.x - p.x, k.y - p.y) < sp * 0.6);
  const rest = shuffled.filter((p) => !taken(p)).slice(0, N - kir.length);
  // deterministic group order, shuffled so colours scatter
  const order: string[] = [];
  COUNTS.filter((g) => g.key !== 'kir').forEach((g) => { for (let i = 0; i < g.c; i++) order.push(g.key); });
  const r2 = mulberry(77);
  const ord = order.map((k) => ({k, r: r2()})).sort((p, q) => p.r - q.r).map((v) => v.k);
  const ys = [...rest.map((p) => p.y), ...kir.map((p) => p.y)];
  const yLo = Math.min(...ys);
  const yHi = Math.max(...ys);
  const r3 = mulberry(5);
  const mk = (p: Pt, group: string): Person => ({...p, group, tw: 0.3 + 1.15 * ((yHi - p.y) / (yHi - yLo)) + r3() * 0.12, tone: r3()});
  const people = [...rest.map((p, i) => mk(p, ord[i] ?? 'x')), ...kir.map((p) => mk(p, 'kir'))];
  return {people, kirBlock: kir, sp};
};

const BUILT = buildPeople();

const Glyph: React.FC<{x: number; y: number; s: number; fill: string; o: number; stroke?: string}> = ({x, y, s, fill, o, stroke}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`} opacity={o} fill={fill} stroke={stroke} strokeWidth={stroke ? 1.2 : 0}>
    <circle cx={0} cy={-ICON * 0.3} r={ICON * 0.2} />
    <path d={`M ${-ICON * 0.42} ${ICON * 0.45} C ${-ICON * 0.42} ${ICON * 0.02} ${-ICON * 0.2} ${-ICON * 0.02} 0 ${-ICON * 0.02} C ${ICON * 0.2} ${-ICON * 0.02} ${ICON * 0.42} ${ICON * 0.02} ${ICON * 0.42} ${ICON * 0.45} Z`} />
  </g>
);

const hotWords = (h: string[]): string[] => h.flatMap((p) => p.split(' ').flatMap((w) => [w, `${w},`, `${w}.`]));

export const PeopleScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const tA = 2.6; // suri on
  const tB = 6.1; // kir on, suri off
  const kA = ARRIVE(prog(lt, tA, tA + 0.6)) * (1 - ARRIVE(prog(lt, tB, tB + 0.6)));
  const kB = ARRIVE(prog(lt, tB, tB + 0.7));
  const grow = 1 + (KIR_GROW - 1) * ARRIVE(prog(lt, tB + 0.2, tB + 1.3));
  const drift = prog(lt, 0, 10, CAMERA);
  const sc = 1 + 0.035 * drift;
  const kirBlock = BUILT.kirBlock;
  const kirCx = kirBlock.reduce((s, p) => s + p.x, 0) / Math.max(1, kirBlock.length);
  const kirMaxY = Math.max(...kirBlock.map((p) => p.y));
  const iconBase = (BUILT.sp / ICON) * 0.82;

  const sorted = [...BUILT.people].sort((p, q) => (p.group === 'kir' ? 1 : 0) - (q.group === 'kir' ? 1 : 0));

  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={PEOPLE.kicker} t={lt} s={0} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: '480px 730px'}}>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={OUTLINE_D} fill="rgba(255,255,255,0.03)" stroke={C.dim} strokeWidth={2} strokeLinejoin="round" opacity={rise(lt, 0, 0.6)} />
          {sorted.map((p, i) => {
            const pop = ARRIVE(prog(lt, p.tw, p.tw + 0.3));
            if (pop <= 0) return null;
            const isSuri = p.group === 'suri';
            const isKir = p.group === 'kir';
            let fill: string = C.ink;
            let op = 0.5 + p.tone * 0.2;
            if (isSuri) { fill = kA > 0.01 ? LIGHT : C.ink; }
            if (isKir) { fill = kB > 0.01 ? LIGHT : C.ink; }
            if (!isSuri && !isKir) op = op * (1 - 0.6 * Math.max(kA, kB));
            if (isSuri) op = op + (1 - op) * kA - 0.35 * kB * (1 - 0);
            if (isKir) op = op + (1 - op) * kB - 0.25 * kA;
            const s = iconBase * pop * (isKir ? grow : isSuri ? 1 + 0.18 * kA : 1);
            return <Glyph key={i} x={p.x} y={p.y} s={s} fill={fill} o={Math.max(0.12, Math.min(1, op))} stroke={isKir && kB > 0.05 ? '#050505' : undefined} />;
          })}
        </svg>
        {/* chips tied to the clusters */}
        <div style={{position: 'absolute', left: kirCx - 130, top: kirMaxY + 62, opacity: kB, transform: `translateY(${(1 - kB) * 16}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: '#050505', background: BRAND.accent, padding: '6px 16px', whiteSpace: 'nowrap'}}>RM2,000 seorang</div>
        </div>
        <div style={{position: 'absolute', left: MAP.x0, top: 975, opacity: Math.max(kA, kB * 0.9), display: 'flex', alignItems: 'center', gap: 10}}>
          <svg width={30} height={30} viewBox="-15 -15 30 30"><Glyph x={0} y={0} s={1.3} fill={kB > 0.5 ? C.ink : LIGHT} o={1} /></svg>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: kB > 0.5 ? C.mid : LIGHT, whiteSpace: 'nowrap'}}>RM200 seorang</div>
        </div>
      </div>

      <div style={{position: 'absolute', left: 64, top: 326, display: 'flex', alignItems: 'center', gap: 18, opacity: rise(lt, 0.2)}}>
        <Img src={staticFile('shared/assets/emblem_johor_pd.png')} style={{width: 90, height: 90, objectFit: 'contain'}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: 3, color: C.ink}}>JOHOR</div>
      </div>

      <div style={{position: 'absolute', left: 64, top: 1086, display: 'flex', alignItems: 'center', gap: 14, opacity: rise(lt, 1.8)}}>
        <svg width={34} height={34} viewBox="-17 -17 34 34"><Glyph x={0} y={0} s={1.45} fill={C.ink} o={0.85} /></svg>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 31, color: C.ink}}>{PEOPLE.unit}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1134, opacity: rise(lt, 2.0), fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{PEOPLE.note}</div>

      <Say text={PEOPLE.a} top={1186} k={wordsK(lt, tA - 0.2, PEOPLE.a, 3.6)} size={42} hot={hotWords(PEOPLE.hotA)} o={1 - 0.45 * kB} />
      <Say text={PEOPLE.b} top={1346} k={wordsK(lt, tB, PEOPLE.b, 3.6)} size={42} hot={hotWords(PEOPLE.hotB)} o={prog(lt, tB, tB + 0.2)} />
      <div style={{display: 'none'}}>{N}{SURI_N}</div>
    </div>
  );
};
