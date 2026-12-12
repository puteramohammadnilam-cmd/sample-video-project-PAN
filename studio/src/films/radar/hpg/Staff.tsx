// RADAR Hospital Pasir Gudang (14 Nov 2026): the staffing shares as ten giant figures standing on the hospital's own car park,
// on the real satellite ground. A figure is one tenth of the posts in a category: filled white = posts filled, dashed amber
// outline = posts still vacant (a share like 39% fills the fourth figure to 90% from the feet). Every point goes through the
// story projector at true ground height, so the row keeps its place while the camera orbits.
import React from 'react';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';

export type LL = [number, number];
type Pt = {x: number; y: number};

const INK = '#F2F0E8';
const DARK = '#050505';
const M_LAT = 110574; // metres per degree of latitude
const M_LON = 111320; // metres per degree of longitude at the equator
const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** A point `east` and `north` metres from `o`. */
export const offset = (o: LL, east: number, north: number): LL => [o[0] + north / M_LAT, o[1] + east / (M_LON * Math.cos((o[0] * Math.PI) / 180))];
/** Fill level (0 to 1) of figure i in a row of ten for a share of posts filled (0 to 1). */
export const levelOf = (share: number, i: number): number => clamp01(share * 10 - i);

const FIG_M = 155; // figure height on the ground, metres (the hospital block is about 170 m wide); 62 m across
const DROP_M = 90; // figures drop in from this height, so they never cross the lines above the row
const DISC_M = 25; // ground mark radius
const TAG_MAX_X = 835; // a tag's centre stays left of this, so its right edge clears TikTok's rail (x > 930)
// person pictogram, feet at (0, 0), 100 units tall, up is -y
const BODY = 'M -20 -70 Q -20 -78 -12 -78 L 12 -78 Q 20 -78 20 -70 L 13 0 L -13 0 Z';
const HEAD = {cx: 0, cy: -89, r: 10.5};

export type FigureRowProps = {
  proj: Proj;
  at: LL[]; // where each figure stands
  levels: number[]; // 0 to 1 filled, per figure
  fall: number[]; // 0 = still up in the air, 1 = landed, per figure
  on: number[]; // opacity per figure (vacant outlines are drawn on, they do not fall)
  k: number; // whole-row opacity
  id: string; // unique prefix for clip paths
};

const ring = (proj: Proj, [lat, lon]: LL, r: number): string =>
  Array.from({length: 16}, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const p = proj(...offset([lat, lon], Math.cos(a) * r, Math.sin(a) * r));
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

const Figure: React.FC<{base: Pt; top: Pt; level: number; landed: number; clip: string}> = ({base, top, level, landed, clip}) => {
  const h = Math.hypot(top.x - base.x, top.y - base.y);
  if (h < 4) return null; // looking straight down: a standing figure has no height on screen
  const s = h / 100;
  const lean = (Math.atan2(top.x - base.x, base.y - top.y) * 180) / Math.PI;
  const squash = 1 - 0.07 * Math.sin(clamp01((landed - 0.86) / 0.14) * Math.PI); // a short settle on landing
  const vacant = level < 0.999;
  const line = 2.6 / s; // constant screen width
  return (
    <g transform={`translate(${base.x.toFixed(1)} ${base.y.toFixed(1)}) rotate(${lean.toFixed(2)}) scale(${s.toFixed(4)} ${(s * squash).toFixed(4)})`}>
      {vacant ? (
        <g fill="rgba(5,5,5,0.5)" stroke={AMBER} strokeWidth={line * 1.3} strokeDasharray={`${7 / s} ${5 / s}`} strokeLinejoin="round">
          <path d={BODY} />
          <circle {...HEAD} />
        </g>
      ) : null}
      {level > 0.001 ? (
        <g clipPath={vacant ? `url(#${clip})` : undefined} fill={INK} stroke={DARK} strokeWidth={line} strokeLinejoin="round">
          <path d={BODY} />
          <circle {...HEAD} />
        </g>
      ) : null}
      {vacant && level > 0.001 ? (
        <clipPath id={clip}>
          <rect x={-30} y={-100 * level} width={60} height={100 * level + 2} />
        </clipPath>
      ) : null}
    </g>
  );
};

/** Ten figures on the ground, nearest to the camera drawn last. */
export const FigureRow: React.FC<FigureRowProps> = ({proj, at, levels, fall, on, k, id}) => {
  if (k <= 0) return null;
  const figs = at
    .map((ll, i) => {
      const up = ((1 - fall[i]) ** 2 * DROP_M) / 1000; // km above the ground: gravity-style fall, fastest at the ground
      return {i, ll, base: proj(ll[0], ll[1], up), top: proj(ll[0], ll[1], up + FIG_M / 1000), foot: proj(ll[0], ll[1])};
    })
    .sort((a, b) => a.foot.y - b.foot.y);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {figs.map(({i, ll}) => (
        // ground mark: where this tenth of the posts stands; it darkens as the figure lands on it
        <polygon key={`g${i}`} points={ring(proj, ll, DISC_M)} fill={`rgba(5,5,5,${(0.3 + 0.35 * fall[i]).toFixed(2)})`} stroke={levels[i] > 0.999 ? INK : AMBER} strokeWidth={2} strokeDasharray={levels[i] > 0.999 ? undefined : '6 5'} opacity={0.9 * on[i]} />
      ))}
      {figs.map(({i, base, top}) =>
        fall[i] > 0 && on[i] > 0 ? (
          <g key={i} opacity={on[i]}>
            <Figure base={base} top={top} level={levels[i]} landed={fall[i]} clip={`${id}${i}`} />
          </g>
        ) : null,
      )}
    </svg>
  );
};

/** Amber tag centred under figures `from`..`to` of the row (the vacant ones), on the camera side of their ground marks. */
export const RowTag: React.FC<{proj: Proj; at: LL[]; from: number; to: number; text: string; k: number}> = ({proj, at, from, to, text, k}) => {
  if (k <= 0) return null;
  const a = proj(...offset(at[from], -DISC_M, -DISC_M * 1.6));
  const b = proj(...offset(at[to], DISC_M, -DISC_M * 1.6));
  const y = Math.max(a.y, b.y) + 14;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${a.x} ${a.y - 8} L ${a.x} ${a.y + 6} L ${b.x} ${b.y + 6} L ${b.x} ${b.y - 8}`} fill="none" stroke={AMBER} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: Math.min((a.x + b.x) / 2, TAG_MAX_X), top: y, transform: `translate(-50%, ${(1 - k) * 8}px)`, background: AMBER, color: DARK, fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 1, padding: '4px 14px', whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

/** The hospital block as an amber wire box lifted off its real footprint (OSM), with its name on the roof. */
export const Building: React.FC<{proj: Proj; outline: LL[]; lift: number; heightM: number; k: number; name?: string; nameK?: number}> = ({proj, outline, lift, heightM, k, name, nameK = 0}) => {
  if (k <= 0) return null;
  const h = (heightM * lift) / 1000;
  const base = outline.map(([la, lo]) => proj(la, lo));
  const roof = outline.map(([la, lo]) => proj(la, lo, h));
  const pts = (ps: Pt[]) => ps.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const cx = roof.reduce((s, p) => s + p.x, 0) / roof.length;
  const cy = Math.min(...roof.map((p) => p.y));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polygon points={pts(base)} fill="rgba(5,5,5,0.35)" stroke={AMBER} strokeWidth={2} strokeDasharray="6 5" />
        {base.map((p, i) => (
          <line key={i} x1={p.x} y1={p.y} x2={roof[i].x} y2={roof[i].y} stroke={AMBER} strokeWidth={2} opacity={0.8} />
        ))}
        <polygon points={pts(roof)} fill="rgba(255,176,0,0.16)" stroke={AMBER} strokeWidth={3.5} strokeLinejoin="round" />
      </svg>
      {name && nameK > 0 ? (
        // on the roof, just inside its far edge: clear of the lines above the row and of the figures in front
        <div style={{position: 'absolute', left: cx, top: cy + 14, transform: 'translateX(-50%)', opacity: nameK, background: 'rgba(5,5,5,0.86)', color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, padding: '3px 10px', whiteSpace: 'nowrap'}}>{name}</div>
      ) : null}
    </div>
  );
};
