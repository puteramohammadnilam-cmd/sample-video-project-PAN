import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, ease, pop} from '../../components/lab/hud';

// The kWj meter: one half-dial, three zones (0–600 already exempt, 601–800 new credit, above 800 SST only).
// L01 swings the needle to 700, L02 shows the other two zones, L04 moves the limit from 600 to 800.

const CX = W / 2;
const CY = 1130;
const R = 360;
const MAX = 1200;
const ang = (v: number) => Math.PI - (Math.min(MAX, Math.max(0, v)) / MAX) * Math.PI;
const pt = (v: number, r: number) => ({x: CX + r * Math.cos(ang(v)), y: CY - r * Math.sin(ang(v))});
const arc = (a: number, b: number, r: number) => {
  const s = pt(a, r);
  const e = pt(b, r);
  return `M${s.x} ${s.y} A${r} ${r} 0 0 1 ${e.x} ${e.y}`;
};

/** Needle value with a damped spring each time the target changes (keys: seconds into the line). */
const springTo = (keys: {at: number; v: number}[], t: number) => {
  let prev = keys[0].v;
  let cur = keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (t < k.at) break;
    const dt = t - k.at;
    const from = cur;
    cur = k.v + (from - k.v) * Math.exp(-4.2 * dt) * Math.cos(9 * dt);
    prev = from;
  }
  return {v: cur, prev};
};

type Zone = {from: number; to: number; fill: string; label: string; sub: string};
const ZONES: Zone[] = [
  {from: 0, to: 600, fill: '#4A4A46', label: 'TIADA PERUBAHAN', sub: 'Sudah dikecualikan sejak awal'},
  {from: 600, to: 800, fill: ACCENT, label: 'ADA KREDIT', sub: 'AFA, RM10 dan SST dipulangkan'},
  {from: 800, to: MAX, fill: '#D9D8D2', label: 'SST 8% SAHAJA', sub: 'Caj lain tetap dikenakan'},
];

const Dial: React.FC<{v: number; t: number; limit: number; showZones: number; lit: number | null}> = ({v, t, limit, showZones, lit}) => {
  const n = pt(v, R - 40);
  return (
    <svg width={W} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <filter id="dialglow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <path d={arc(0, MAX, R)} stroke="#1A1A18" strokeWidth={86} fill="none" />
      {([[0, 600], [600, limit], [limit, MAX]] as const).map(([from, to], i) => {
        if (to - from < 2) return null;
        const z = ZONES[i];
        const on = lit === i;
        return (
          <g key={i} opacity={showZones}>
            {on ? <path d={arc(from, to, R)} stroke={z.fill} strokeWidth={96} fill="none" opacity={0.45 + 0.2 * Math.sin(t * 6)} filter="url(#dialglow)" /> : null}
            <path d={arc(from + 4, to - 4, R)} stroke={z.fill} strokeWidth={70} fill="none" opacity={lit === null || on ? 1 : 0.35} />
          </g>
        );
      })}
      {Array.from({length: 13}, (_, i) => {
        const val = i * 100;
        const a = pt(val, R + 52);
        const b = pt(val, R + (i % 2 ? 66 : 80));
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.ink} strokeWidth={i % 2 ? 2 : 4} opacity={0.7} />;
      })}
      {[0, 600, 800, 1200].map((val) => {
        const p = pt(val, R + 112);
        return (
          <text key={val} x={p.x} y={p.y + 10} textAnchor="middle" fontFamily={MONO} fontSize={30} fill={val === 600 || val === 800 ? ACCENT : C.mid}>
            {val}
          </text>
        );
      })}
      <line x1={CX} y1={CY} x2={n.x} y2={n.y} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <line x1={CX} y1={CY} x2={n.x} y2={n.y} stroke={ACCENT} strokeWidth={4} strokeLinecap="round" />
      <circle cx={CX} cy={CY} r={30} fill={C.bg} stroke={C.ink} strokeWidth={6} />
      <circle cx={CX} cy={CY} r={10} fill={ACCENT} />
    </svg>
  );
};

const Readout: React.FC<{v: number; k: number}> = ({v, k}) => (
  <div style={{position: 'absolute', left: 0, width: W, top: CY + 50, textAlign: 'center', opacity: k}}>
    <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, color: C.ink, letterSpacing: -4}}>{Math.max(0, Math.round(v))}</span>
    <span style={{fontFamily: MONO, fontSize: 40, color: C.mid, marginLeft: 14}}>kWj</span>
    <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.mid}}>PENGGUNAAN SEPTEMBER</div>
  </div>
);

const ZoneTag: React.FC<{z: Zone; k: number}> = ({z, k}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 0, width: W, top: 1365, display: 'flex', justifyContent: 'center', opacity: Math.min(1, k * 2)}}>
      <div style={{transform: `scale(${1.6 - 0.6 * k}) rotate(-3deg)`, border: `6px solid ${z.fill}`, padding: '6px 26px', background: 'rgba(5,5,5,0.85)', textAlign: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: z.fill === '#4A4A46' ? C.ink : z.fill, letterSpacing: -1, lineHeight: 1.05}}>{z.label}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: C.ink, letterSpacing: 1, marginTop: 4}}>{z.sub}</div>
      </div>
    </div>
  ) : null;

const zoneOf = (v: number) => (v <= 600 ? 0 : v <= 800 ? 1 : 2);

export const GAUGE1 = {swing: 0.6, stamp: 2.1} as const;
export const Gauge: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const {v} = springTo([{at: 0, v: 0}, {at: GAUGE1.swing, v: 700}], t);
  const stamp = pop(t, GAUGE1.stamp, GAUGE1.stamp + 0.35);
  return (
    <AbsoluteFill style={{opacity: ease(t, 0, 0.4)}}>
      <Dial v={v} t={t} limit={800} showZones={ease(t, 0.1, 0.6)} lit={t > GAUGE1.stamp ? 1 : null} />
      <Readout v={v} k={ease(t, 0.3, 0.7)} />
      <ZoneTag z={ZONES[1]} k={stamp} />
    </AbsoluteFill>
  );
};

export const GAUGE2 = {low: 0.4, high: 3.7} as const;
export const Gauge2: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const {v} = springTo([{at: 0, v: 700}, {at: GAUGE2.low, v: 460}, {at: GAUGE2.high, v: 960}], t);
  const z = zoneOf(v);
  const lowK = pop(t, GAUGE2.low + 0.5, GAUGE2.low + 0.85) * (1 - ease(t, GAUGE2.high - 0.2, GAUGE2.high));
  const highK = pop(t, GAUGE2.high + 0.5, GAUGE2.high + 0.85);
  return (
    <AbsoluteFill>
      <Dial v={v} t={t} limit={800} showZones={1} lit={t > GAUGE2.low + 0.4 ? z : null} />
      <Readout v={v} k={1} />
      <ZoneTag z={ZONES[0]} k={lowK} />
      <ZoneTag z={ZONES[2]} k={highK} />
    </AbsoluteFill>
  );
};

// ---------- L04: the limit moves from 600 to 800 (heat and haze pushed usage up) ----------
export const CAUSE = {move: 1.6, icons: 3.6} as const;
const Sun: React.FC<{t: number}> = ({t}) => (
  <svg width={150} height={150} viewBox="-75 -75 150 150">
    <g transform={`rotate(${t * 20})`}>
      {Array.from({length: 12}, (_, i) => (
        <line key={i} x1={0} y1={-46} x2={0} y2={-66} stroke={ACCENT} strokeWidth={7} strokeLinecap="round" transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle r={34} fill={ACCENT} />
  </svg>
);
const Haze: React.FC<{t: number}> = ({t}) => (
  <svg width={190} height={150} viewBox="0 0 190 150">
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${10 + i * 6} ${50 + i * 34} q 40 ${-18 + 6 * Math.sin(t * 2 + i)} 80 0 t 80 0`} stroke="#BDBCB6" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85 - i * 0.2} />
    ))}
  </svg>
);
export const Cause: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const limit = 600 + 200 * ease(t, CAUSE.move, CAUSE.move + 1.4);
  const plus = pop(t, CAUSE.move + 1.3, CAUSE.move + 1.7);
  const ic = (i: number) => pop(t, CAUSE.icons + i * 0.35, CAUSE.icons + 0.35 + i * 0.35);
  return (
    <AbsoluteFill>
      <div style={{opacity: ease(t, 0, 0.4)}}>
        <Dial v={limit} t={t} limit={limit} showZones={1} lit={1} />
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: CY + 60, textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.mid}}>HAD PERLINDUNGAN</div>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, color: ACCENT, letterSpacing: -4}}>{Math.round(limit)}</span>
        <span style={{fontFamily: MONO, fontSize: 40, color: C.mid, marginLeft: 14}}>kWj</span>
      </div>
      {plus > 0 ? (
        <div style={{position: 'absolute', left: CX + 250, top: CY + 120, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.bg, background: ACCENT, padding: '2px 16px', transform: `scale(${plus})`}}>+200</div>
      ) : null}
      <div style={{position: 'absolute', left: 60, top: 1380, display: 'flex', alignItems: 'center', gap: 16, opacity: ic(0), transform: `scale(${0.7 + 0.3 * ic(0)})`}}>
        <Sun t={t} />
        <div style={{fontFamily: MONO, fontSize: 26, color: C.ink, letterSpacing: 2}}>CUACA<br />PANAS</div>
      </div>
      <div style={{position: 'absolute', right: 60, top: 1380, display: 'flex', alignItems: 'center', gap: 16, opacity: ic(1), transform: `scale(${0.7 + 0.3 * ic(1)})`}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: C.ink, letterSpacing: 2, textAlign: 'right'}}>JEREBU</div>
        <Haze t={t} />
      </div>
    </AbsoluteFill>
  );
};
