import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, MONO, clamp01, decode, ramp} from './ui';
import type {Proj} from './Radar';

// Weather layer for RADAR safety stories: rolling storm clouds, rain, a branching lightning bolt and a distance ring
// drawn in real kilometres on the map.

type P = {x: number; y: number};
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 91.7 + b * 47.3) * 43758.5453;
  return x - Math.floor(x);
};

/** Dark storm cells drifting across the top of the frame; k fades the whole sky in/out. */
/** lit: 0..1 sheet-lightning glow inside the clouds above x = litX. */
export const StormClouds: React.FC<{t: number; k: number; lit?: number; litX?: number}> = ({t, k, lit = 0, litX = 540}) => {
  if (k <= 0) return null;
  const cells = Array.from({length: 9}, (_, i) => ({x: rnd(i, 1) * 1300 - 110 + t * (14 + rnd(i, 2) * 18), y: 40 + rnd(i, 3) * 380, r: 240 + rnd(i, 4) * 220}));
  const band = 'linear-gradient(180deg, #000 0%, #000 20%, transparent 46%)';
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, pointerEvents: 'none', WebkitMaskImage: band, maskImage: band}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,12,16,0.75) 0%, rgba(10,12,16,0.35) 45%, rgba(10,12,16,0) 70%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="cloudTex" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves={4} seed={7} />
            <feColorMatrix values="0 0 0 0 0.06  0 0 0 0 0.07  0 0 0 0 0.09  0 0 0 1.3 -0.5" />
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <radialGradient id="cell">
            <stop offset="0" stopColor="#0E1014" stopOpacity={0.7} />
            <stop offset="1" stopColor="#0E1014" stopOpacity={0} />
          </radialGradient>
        </defs>
        {cells.map((c, i) => (
          <circle key={i} cx={((c.x % 1400) + 1400) % 1400 - 160} cy={c.y} r={c.r} fill="url(#cell)" />
        ))}
        <rect x={-400} y={0} width={1600} height={900} filter="url(#cloudTex)" opacity={0.85} transform={`translate(${(t * 22) % 400} 0)`} />
      </svg>
      {lit > 0 ? <div style={{position: 'absolute', inset: 0, opacity: lit, background: `radial-gradient(ellipse 520px 360px at ${litX}px 120px, rgba(214,228,255,0.75), rgba(214,228,255,0) 70%)`}} /> : null}
    </div>
  );
};

/** Slanted rain streaks; deterministic so every render matches. */
export const Rain: React.FC<{t: number; k: number}> = ({t, k}) => {
  if (k <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k * 0.7, pointerEvents: 'none'}}>
      {Array.from({length: 140}, (_, i) => {
        const speed = 1300 + rnd(i, 5) * 700;
        const x0 = rnd(i, 6) * 1300 - 120;
        const y = ((rnd(i, 7) * 1100 + t * speed) % 1100) - 80;
        const x = x0 - y * 0.18;
        const len = 26 + rnd(i, 8) * 30;
        return <line key={i} x1={x} y1={y} x2={x - len * 0.18} y2={y + len} stroke="#C9D2DC" strokeWidth={2} opacity={0.35 + rnd(i, 9) * 0.4} />;
      })}
    </svg>
  );
};

/** Jagged branching bolt from the clouds to a ground point. Visible for ~0.45 s after `t = 0`, with return-stroke flicker. */
export const LightningBolt: React.FC<{to: P; t: number; seed?: number}> = ({to, t, seed = 1}) => {
  if (t < 0 || t > 0.5) return null;
  const flick = t < 0.08 ? 1 : t < 0.14 ? 0.2 : t < 0.24 ? 0.95 : 1 - (t - 0.24) / 0.26;
  const top = {x: to.x - 120 + rnd(seed, 1) * 240, y: 60};
  const segs = 18;
  const main: P[] = [];
  for (let i = 0; i <= segs; i++) {
    const k = i / segs;
    const jitter = i === 0 || i === segs ? 0 : (rnd(seed, i + 2) - 0.5) * 90 * (1 - k * 0.6);
    main.push({x: top.x + (to.x - top.x) * k + jitter, y: top.y + (to.y - top.y) * k});
  }
  const branches = [5, 9, 13].map((at, b) => {
    const s = main[at];
    const dir = rnd(seed, 30 + b) > 0.5 ? 1 : -1;
    return Array.from({length: 6}, (_, j) => ({x: s.x + dir * j * (14 + rnd(seed, 40 + j) * 18), y: s.y + j * (22 + rnd(seed, 50 + j) * 14)}));
  });
  const d = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: Math.max(0, flick), pointerEvents: 'none'}}>
      <defs>
        <filter id="boltGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path d={d(main)} stroke="#CFE3FF" strokeWidth={30} fill="none" filter="url(#boltGlow)" opacity={0.8} />
      {branches.map((b, i) => (
        <path key={i} d={d(b)} stroke="#E8F1FF" strokeWidth={3} fill="none" opacity={0.75} />
      ))}
      <path d={d(main)} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinejoin="round" />
      <circle cx={to.x} cy={to.y} r={46} fill="#FFFFFF" filter="url(#boltGlow)" />
    </svg>
  );
};

/** Point `km` from (lat, lon) at bearing `ang` degrees (0 = east, 90 = north); flat-earth is fine at these distances. */
export const offsetKm = (lat: number, lon: number, km: number, ang: number): [number, number] => {
  const a = (ang * Math.PI) / 180;
  return [lat + (km / 110.6) * Math.sin(a), lon + (km / (111.3 * Math.cos((lat * Math.PI) / 180))) * Math.cos(a)];
};

/** A circle of `km` kilometres around a place, drawn on the map, with its radius drawn towards bearing `ang`. */
export const KmRing: React.FC<{proj: Proj; lat: number; lon: number; km: number; k: number; label: string; sub: string; frame: number; ang?: number}> = ({proj, lat, lon, km, k, label, sub, frame, ang = 0}) => {
  if (k <= 0) return null;
  const r = km * clamp01(k * 1.2);
  const pts = Array.from({length: 73}, (_, i) => proj(...offsetKm(lat, lon, r, ang + (i / 72) * 360)));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + 'Z';
  const topPt = pts.reduce((a, b) => (b.y < a.y ? b : a));
  const centre = proj(lat, lon);
  const labelK = ramp(k, 0.6, 1);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}>
        <path d={d} fill={AMBER} fillOpacity={0.12 * k} stroke={AMBER} strokeWidth={4} strokeDasharray="18 10" />
        <line x1={centre.x} y1={centre.y} x2={pts[0].x} y2={pts[0].y} stroke={AMBER} strokeWidth={3} opacity={labelK} />
        <circle cx={centre.x} cy={centre.y} r={8} fill={AMBER} />
      </svg>
      <div style={{position: 'absolute', left: (centre.x + pts[0].x) / 2 - 18, top: (centre.y + pts[0].y) / 2, transform: 'translate(-100%, -50%)', opacity: labelK, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 12px'}}>
        {decode(`${km} KM`, labelK, frame, 101)}
      </div>
      <div style={{position: 'absolute', left: topPt.x, top: topPt.y - 16, transform: 'translate(-50%, -100%)', opacity: labelK, fontFamily: MONO, textAlign: 'center', background: 'rgba(5,5,5,0.82)', border: `2px solid ${AMBER}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>
        <div style={{fontSize: 24, fontWeight: 800, color: C.ink}}>{label}</div>
        <div style={{fontSize: 17, color: '#BDBCB6', marginTop: 2}}>{sub}</div>
      </div>
    </>
  );
};

/** Line pictograms for safety cards (64×64, drawn in ink on paper). */
export const Pictogram: React.FC<{kind: 'building' | 'car' | 'tree' | 'water' | 'pole' | 'crouch'; size?: number; color?: string}> = ({kind, size = 76, color = '#0D0D0C'}) => {
  const s = {stroke: color, strokeWidth: 4, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const shapes: Record<string, React.ReactNode> = {
    building: (
      <g {...s}>
        <path d="M10 58V22L32 8l22 14v36Z" />
        <path d="M26 58V42h12v16M18 28h6M40 28h6M18 36h6M40 36h6" />
      </g>
    ),
    car: (
      <g {...s}>
        <path d="M8 44V36l6-12h36l6 12v8Z" />
        <path d="M16 28h32l4 8H12Z" />
        <circle cx={18} cy={46} r={5} fill={color} />
        <circle cx={46} cy={46} r={5} fill={color} />
      </g>
    ),
    tree: (
      <g {...s}>
        <circle cx={32} cy={24} r={16} />
        <path d="M32 40v18M22 58h20" />
      </g>
    ),
    water: (
      <g {...s}>
        <path d="M8 40c6-5 10-5 16 0s10 5 16 0 10-5 16 0M8 52c6-5 10-5 16 0s10 5 16 0 10-5 16 0" />
        <path d="M22 32l8-20M30 12l14 10" />
      </g>
    ),
    pole: (
      <g {...s}>
        <path d="M22 58V8M14 14h16M14 22h16" />
        <path d="M36 58V36M48 58V36M30 42h24M30 50h24" />
      </g>
    ),
    crouch: (
      <g {...s}>
        <circle cx={32} cy={14} r={6} />
        <path d="M32 20c-8 6-10 14-6 22l12 4M26 42l-6 14h24" />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      {shapes[kind]}
    </svg>
  );
};
