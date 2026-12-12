import React from 'react';
import {C, W} from '../lib/theme';
import {MONO} from '../lib/fonts';

export type Series = {name: string; values: number[]; color: string; width: number; o: number; label?: boolean};
export type Note = {i: number; v: number; text: string; o: number; side?: 'left' | 'right'; color?: string; dy?: number};
export type VLine = {i: number; text: string; o: number; color?: string};

type Props = {
  top: number;
  height: number;
  times: string[]; // ISO local times, one per value
  min: number;
  max: number;
  series: Series[];
  reveal: number; // 0..1 how much of the time axis is drawn
  threshold?: {v: number; text: string; o: number};
  band?: {from: number; to: number; text: string; o: number; color: string};
  notes?: Note[];
  vlines?: VLine[];
  opacity: number;
};

const L = 90;
const R = W - 70;
const DAY = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

/** Hourly readings over days, with a rule line, a shaded band and dated annotations. */
export const LineChart: React.FC<Props> = ({top, height, times, min, max, series, reveal, threshold, band, notes = [], vlines = [], opacity}) => {
  const n = times.length;
  const x = (i: number) => L + ((R - L) * i) / (n - 1);
  const y = (v: number) => top + height - ((v - min) / (max - min)) * height;
  const cut = reveal * (n - 1);
  const path = (vals: number[]) => {
    const pts: string[] = [];
    for (let i = 0; i < n && i <= Math.ceil(cut); i++) {
      const xi = i <= cut ? i : cut;
      const v = i <= cut ? vals[i] : vals[i - 1] + (vals[i] - vals[i - 1]) * (cut - (i - 1));
      pts.push(`${x(xi).toFixed(1)},${y(v).toFixed(1)}`);
    }
    return pts.length > 1 ? `M${pts.join('L')}` : '';
  };
  const midnights = times.map((t, i) => (t.slice(11, 13) === '00' ? i : -1)).filter((i) => i >= 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="plot">
            <rect x={L - 10} y={top - 40} width={R - L + 20} height={height + 40} />
          </clipPath>
        </defs>
        {[100, 150, 200].filter((v) => v >= min && v <= max).map((v) => (
          <line key={v} x1={L} x2={R} y1={y(v)} y2={y(v)} stroke={C.line} strokeWidth={1} />
        ))}
        {midnights.map((i) => (
          <line key={i} x1={x(i)} x2={x(i)} y1={top + height} y2={top + height + 14} stroke={C.dim} strokeWidth={1} />
        ))}
        <line x1={L} x2={R} y1={top + height} y2={top + height} stroke={C.dim} strokeWidth={1} />
        {band && band.o > 0 ? (
          <rect x={L} y={y(band.to)} width={R - L} height={y(band.from) - y(band.to)} fill={band.color} opacity={0.14 * band.o} />
        ) : null}
        {threshold && threshold.o > 0 ? (
          <line x1={L} x2={R} y1={y(threshold.v)} y2={y(threshold.v)} stroke={C.ink} strokeWidth={2} strokeDasharray="10 8" opacity={threshold.o} />
        ) : null}
        {vlines.map((v) =>
          v.o > 0 ? <line key={v.text} x1={x(v.i)} x2={x(v.i)} y1={top - 30} y2={top + height} stroke={v.color ?? C.ink} strokeWidth={1.5} opacity={v.o} /> : null,
        )}
        <g clipPath="url(#plot)">{series.map((s) => (s.o > 0 ? <path key={s.name} d={path(s.values)} fill="none" stroke={s.color} strokeWidth={s.width} strokeLinejoin="round" opacity={s.o} /> : null))}</g>
        {notes.map((nt) => (nt.o > 0 ? <circle key={nt.text} cx={x(nt.i)} cy={y(nt.v)} r={7} fill={nt.color ?? C.ink} opacity={nt.o} /> : null))}
      </svg>
      {[100, 150, 200].filter((v) => v >= min && v <= max).map((v) => (
        <div key={v} style={{position: 'absolute', left: 24, top: y(v) - 12, fontFamily: MONO, fontSize: 18, color: C.mid}}>{v}</div>
      ))}
      {midnights.map((i) => {
        const d = new Date(times[i] + 'Z');
        return (
          <div key={i} style={{position: 'absolute', left: x(i) + 8, top: top + height + 12, fontFamily: MONO, fontSize: 17, color: C.mid}}>
            {`${DAY[d.getUTCDay()]} ${d.getUTCDate()}`}
          </div>
        );
      })}
      {threshold && threshold.o > 0 ? (
        <div style={{position: 'absolute', right: W - R, top: y(threshold.v) - 34, textAlign: 'right', fontFamily: MONO, fontSize: 19, color: C.ink, opacity: threshold.o}}>{threshold.text}</div>
      ) : null}
      {band && band.o > 0 ? (
        <div style={{position: 'absolute', left: L + 10, top: y(band.from) + 8, fontFamily: MONO, fontSize: 18, color: band.color, opacity: band.o}}>{band.text}</div>
      ) : null}
      {vlines.map((v) =>
        v.o > 0 ? (
          <div key={v.text} style={{position: 'absolute', left: x(v.i) + 10, width: R - x(v.i), top: top - 40, fontFamily: MONO, fontSize: 17, lineHeight: 1.35, color: v.color ?? C.ink, opacity: v.o}}>{v.text}</div>
        ) : null,
      )}
      {notes.map((nt) =>
        nt.o > 0 ? (
          <div key={nt.text} style={{position: 'absolute', left: nt.side === 'left' ? x(nt.i) - 316 : x(nt.i) + 16, width: 300, textAlign: nt.side === 'left' ? 'right' : 'left', top: y(nt.v) - 50 + (nt.dy ?? 0), fontFamily: MONO, fontSize: 18, lineHeight: 1.35, color: nt.color ?? C.ink, opacity: nt.o, whiteSpace: 'pre-line'}}>{nt.text}</div>
        ) : null,
      )}
      {series.map((s) => {
        if (!s.label || s.o <= 0) return null;
        const i = Math.min(n - 1, Math.floor(cut));
        return (
          <div key={`lab${s.name}`} style={{position: 'absolute', left: x(i) - 220, width: 200, textAlign: 'right', top: y(s.values[i]) - 36, fontFamily: MONO, fontSize: 18, color: s.color, opacity: s.o}}>
            {s.name}
          </div>
        );
      })}
    </div>
  );
};
