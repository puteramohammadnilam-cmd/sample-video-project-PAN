import React from 'react';
import {C} from '../../lib/theme';
import type {Proj} from './Radar';
import {AMBER, MONO, clamp01, decode, ramp} from './ui';

// Street-level kit (KTM Pelabuhan Klang short, 14 Okt 2026): OSM buildings extruded into 3D blocks, a road and rail net with
// sleepers, a top-view SUV with headlights, a measuring tape that follows it, and a HUD clock that sweeps the hours.

type P = {x: number; y: number};
export type LL = [number, number];
export type Building = {p: LL[]; h: number; a: number};
export type Way = {p: LL[]; k?: string; u?: string};
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const d = (ps: P[]) => ps.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

/** Metres between two lat/lon points (flat earth: fine at street scale). */
export const metres = (a: LL, b: LL) => Math.hypot((a[0] - b[0]) * 110574, (a[1] - b[1]) * 111320 * Math.cos((a[0] * Math.PI) / 180));

/** Point at fraction s along a lat/lon polyline, by distance. */
export const alongLL = (path: LL[], s: number): LL => {
  const seg = path.slice(1).map((p, i) => metres(path[i], p));
  let left = clamp01(s) * seg.reduce((x, y) => x + y, 0);
  for (let i = 0; i < seg.length; i++) {
    if (left <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, left / seg[i]) : 0;
      return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
    }
    left -= seg[i];
  }
  return path[path.length - 1];
};

/** OSM footprints pushed up into blocks. k grows them from the ground; lift exaggerates height so they read from the air. */
export const Buildings3D: React.FC<{proj: Proj; items: Building[]; k: number; lift?: number}> = ({proj, items, k, lift = 3}) => {
  if (k <= 0) return null;
  const blocks = items
    .map((b, i) => {
      const hk = (b.h * lift * easeOut(clamp01(k * 1.3 - (i % 7) * 0.05))) / 1000;
      const base = b.p.map(([la, lo]) => proj(la, lo, 0));
      const top = b.p.map(([la, lo]) => proj(la, lo, hk));
      const cy = base.reduce((s, p) => s + p.y, 0) / base.length;
      return {base, top, cy, hk};
    })
    .sort((a, b) => a.cy - b.cy);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {blocks.map((b, i) => (
        <g key={i}>
          {b.base.slice(1).map((p, j) => {
            const q = b.base[j];
            // light from the upper left: walls facing it are brighter
            const nx = -(p.y - q.y);
            const ny = p.x - q.x;
            const len = Math.hypot(nx, ny) || 1;
            const lit = 0.5 + 0.5 * ((nx * -0.6 + ny * -0.8) / len);
            const g = Math.round(28 + 40 * lit);
            return <polygon key={j} points={[q, p, b.top[j + 1], b.top[j]].map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ')} fill={`rgb(${g},${g},${g - 2})`} stroke="rgba(5,5,5,0.6)" strokeWidth={0.6} />;
          })}
          <polygon points={b.top.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ')} fill="#4A4A46" stroke="rgba(255,176,0,0.55)" strokeWidth={1.2} />
        </g>
      ))}
    </svg>
  );
};

/** Roads (grey, by class) and rails (amber with sleepers), drawn on as k goes 0..1. */
export const StreetNet: React.FC<{proj: Proj; roads: Way[]; rails: Way[]; kRoads: number; kRails: number; glow?: number}> = ({proj, roads, rails, kRoads, kRails, glow = 0}) => {
  const W: Record<string, number> = {primary: 9, secondary: 7, tertiary: 5, unclassified: 4, residential: 3, service: 2};
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <filter id="railglow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {kRoads > 0
        ? roads.map((r, i) => (
            <path key={`r${i}`} d={d(r.p.map(([la, lo]) => proj(la, lo)))} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kRoads} stroke="#8C8B85" strokeOpacity={0.55} strokeWidth={W[r.k ?? ''] ?? 2} fill="none" strokeLinecap="round" />
          ))
        : null}
      {kRails > 0
        ? rails.map((r, i) => {
            const pts = r.p.map(([la, lo]) => proj(la, lo));
            const main = r.u === 'main';
            return (
              <g key={`t${i}`}>
                {main && glow > 0 ? <path d={d(pts)} stroke={AMBER} strokeWidth={22} strokeOpacity={0.45 * glow} fill="none" filter="url(#railglow)" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kRails} /> : null}
                <path d={d(pts)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kRails} stroke={main ? AMBER : '#C9A24A'} strokeOpacity={main ? 1 : 0.6} strokeWidth={main ? 6 : 3} fill="none" strokeLinecap="round" />
              </g>
            );
          })
        : null}
    </svg>
  );
};

/** Railway sleepers along a short path, every `stepM` metres, with two rails; for the close-up. */
export const TrackCloseUp: React.FC<{proj: Proj; path: LL[]; k: number; stepM?: number}> = ({proj, path, k, stepM = 4}) => {
  if (k <= 0) return null;
  const total = path.slice(1).reduce((s, p, i) => s + metres(path[i], p), 0);
  const n = Math.floor(total / stepM);
  const ties = Array.from({length: n + 1}, (_, i) => {
    const s = i / n;
    const a = proj(...alongLL(path, Math.max(0, s - 0.004)));
    const b = proj(...alongLL(path, Math.min(1, s + 0.004)));
    const c = proj(...alongLL(path, s));
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = (-(b.y - a.y) / len) * 22;
    const ny = ((b.x - a.x) / len) * 22;
    return {c, nx, ny, s};
  });
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: k}}>
      {ties.map((t, i) => (t.s <= k ? <line key={i} x1={t.c.x - t.nx} y1={t.c.y - t.ny} x2={t.c.x + t.nx} y2={t.c.y + t.ny} stroke="#6A5A3A" strokeWidth={7} strokeLinecap="round" /> : null))}
      {[-0.55, 0.55].map((side) => (
        <path key={side} d={d(ties.filter((t) => t.s <= k).map((t) => ({x: t.c.x + t.nx * side, y: t.c.y + t.ny * side})))} stroke="#D9D8D2" strokeWidth={3.5} fill="none" />
      ))}
    </svg>
  );
};

/** Top-view SUV with headlight beams, heading in screen degrees (0 = up). */
export const CarTop: React.FC<{at: P; head: number; k: number; size?: number; lights?: number}> = ({at, head, k, size = 92, lights = 1}) => {
  if (k <= 0) return null;
  const w = size * 0.46;
  const h = size;
  return (
    <div style={{position: 'absolute', left: at.x - w / 2, top: at.y - h / 2, width: w, height: h, transform: `rotate(${head}deg)`, opacity: k, filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.8))'}}>
      <div style={{position: 'absolute', left: -w * 1.1, top: -h * 1.55, width: w * 3.2, height: h * 1.6, background: `radial-gradient(ellipse 45% 100% at 50% 100%, rgba(255,246,218,${0.55 * lights}), rgba(255,246,218,0) 70%)`, clipPath: 'polygon(28% 100%, 72% 100%, 100% 0, 0 0)'}} />
      <svg width={w} height={h} viewBox="0 0 46 100" style={{position: 'absolute', inset: 0}}>
        <rect x={2} y={2} width={42} height={96} rx={11} fill={C.ink} stroke="#050505" strokeWidth={3} />
        <rect x={7} y={20} width={32} height={15} rx={4} fill="#1E1E1C" />
        <rect x={8} y={40} width={30} height={34} rx={3} fill="#BDBCB6" />
        <rect x={7} y={78} width={32} height={10} rx={3} fill="#1E1E1C" />
        <rect x={5} y={3} width={10} height={5} rx={2} fill="#FFF6DA" />
        <rect x={31} y={3} width={10} height={5} rx={2} fill="#FFF6DA" />
        <rect x={5} y={92} width={10} height={4} rx={1} fill={AMBER} />
        <rect x={31} y={92} width={10} height={4} rx={1} fill={AMBER} />
      </svg>
    </div>
  );
};

/** Measuring tape laid along the driven path, with a rolling metre count at the car. */
export const Tape: React.FC<{proj: Proj; path: LL[]; s: number; k: number; total: number; frame: number; labelAt: P}> = ({proj, path, s, k, total, labelAt}) => {
  if (k <= 0 || s <= 0) return null;
  const n = 30;
  const pts = Array.from({length: n + 1}, (_, i) => proj(...alongLL(path, (i / n) * s)));
  const m = Math.round(total * s);
  const end = pts[pts.length - 1];
  const start = pts[0];
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: k}}>
        <path d={d(pts)} stroke={AMBER} strokeWidth={14} strokeOpacity={0.35} fill="none" strokeLinecap="round" />
        <path d={d(pts)} stroke={AMBER} strokeWidth={4} strokeDasharray="2 10" fill="none" />
        {[start, end].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={9} fill={i ? AMBER : C.ink} stroke="#050505" strokeWidth={3} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: labelAt.x, top: labelAt.y, transform: 'translate(-50%, -50%)', opacity: k, fontFamily: MONO, textAlign: 'center', background: 'rgba(5,5,5,0.88)', border: `3px solid ${AMBER}`, padding: '6px 18px'}}>
        <div style={{fontSize: 18, letterSpacing: 3, color: '#BDBCB6'}}>ATAS LANDASAN</div>
        <div style={{fontSize: 64, fontWeight: 800, color: AMBER, lineHeight: 1}}>
          {m}
          <span style={{fontSize: 34, marginLeft: 8, color: C.ink}}>M</span>
        </div>
      </div>
    </>
  );
};

/** HUD clock: analog face plus a digital line; `mins` = minutes after the start time (sweeps the hands). */
export const ClockHUD: React.FC<{x: number; y: number; k: number; startMin: number; mins: number; label: string; sub: string; frame: number}> = ({x, y, k, startMin, mins, label, sub, frame}) => {
  if (k <= 0) return null;
  const tot = startMin + mins;
  const hh = Math.floor(tot / 60) % 12 || 12;
  const mm = Math.floor(tot % 60);
  const pm = Math.floor(tot / 60) % 24 >= 12;
  const night = pm ? 'MALAM' : 'PAGI';
  const hAng = ((tot / 60) % 12) * 30;
  const mAng = (tot % 60) * 6;
  const r = 58;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: clamp01(k * 2), transform: `translateX(${(1 - easeOut(clamp01(k))) * -40}px)`, fontFamily: MONO, background: 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '10px 18px 10px 10px'}}>
      <svg width={2 * r + 8} height={2 * r + 8}>
        <g transform={`translate(${r + 4} ${r + 4})`}>
          <circle r={r} fill="#0B0B0A" stroke={C.ink} strokeWidth={3} />
          {Array.from({length: 12}, (_, i) => (
            <line key={i} x1={0} y1={-r + 6} x2={0} y2={-r + (i % 3 ? 12 : 18)} stroke={i % 3 ? '#8C8B85' : C.ink} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30})`} />
          ))}
          {mins > 0 ? <path d={describeArc(r - 22, (startMin % 60) * 6, (startMin % 60) * 6 + Math.min(359.9, mins * 6))} stroke={AMBER} strokeWidth={10} strokeOpacity={0.35} fill="none" /> : null}
          <line x1={0} y1={6} x2={0} y2={-r * 0.5} stroke={C.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hAng})`} />
          <line x1={0} y1={8} x2={0} y2={-r * 0.82} stroke={AMBER} strokeWidth={4} strokeLinecap="round" transform={`rotate(${mAng})`} />
          <circle r={6} fill={AMBER} />
        </g>
      </svg>
      <div>
        <div style={{fontSize: 18, letterSpacing: 3, color: '#BDBCB6'}}>{decode(label, ramp(k, 0.2, 0.8), frame, 71)}</div>
        <div style={{fontSize: 52, fontWeight: 800, color: AMBER, lineHeight: 1.05}}>
          {hh}:{String(mm).padStart(2, '0')}
          <span style={{fontSize: 26, color: C.ink, marginLeft: 10}}>{night}</span>
        </div>
        <div style={{fontSize: 18, color: C.ink, marginTop: 2}}>{sub}</div>
      </div>
    </div>
  );
};

const describeArc = (r: number, a0: number, a1: number) => {
  const p = (a: number) => ({x: r * Math.sin((a * Math.PI) / 180), y: -r * Math.cos((a * Math.PI) / 180)});
  const s = p(a0);
  const e = p(a1);
  return `M${s.x} ${s.y} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${e.x} ${e.y}`;
};
