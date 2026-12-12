import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CHART, JET_USD, MONTHS} from './data';

// Monthly jet fuel price (US$ per barrel), drawn left to right by `reveal` (0..1 of the months).
// Plot box sits above y 900 so nothing meets the TikTok rail. `marks` 0..1 shows the war line and the two dated points.

export const PLOT = {x0: 96, x1: 920, y0: 610, y1: 890, min: 60, max: 200} as const;

const n = JET_USD.length;
export const xAt = (i: number): number => PLOT.x0 + ((PLOT.x1 - PLOT.x0) * i) / (n - 1);
export const yAt = (v: number): number => PLOT.y1 - ((v - PLOT.min) / (PLOT.max - PLOT.min)) * (PLOT.y1 - PLOT.y0);

/** Price at a fractional month index (linear between months). */
export const priceAt = (k: number): number => {
  const c = Math.max(0, Math.min(n - 1, k));
  const i = Math.floor(c);
  const f = c - i;
  return i >= n - 1 ? JET_USD[n - 1] : JET_USD[i] + (JET_USD[i + 1] - JET_USD[i]) * f;
};
export const monthAt = (k: number): string => MONTHS[Math.round(Math.max(0, Math.min(n - 1, k)))];

const GRID = [100, 150, 200];
const AXIS: [number, string][] = [[0, 'JAN 2025'], [12, 'JAN 2026'], [21, 'OKT 2026']];

export const PriceChart: React.FC<{reveal: number; marks: number; dimK: number; o: number}> = ({reveal, marks, dimK, o}) => {
  const cut = reveal * (n - 1);
  const pts: string[] = [];
  for (let i = 0; i <= Math.ceil(cut) && i < n; i++) {
    const k = Math.min(i, cut);
    pts.push(`${xAt(k).toFixed(1)},${yAt(priceAt(k)).toFixed(1)}`);
  }
  const head = {x: xAt(cut), y: yAt(priceAt(cut))};
  const war = marks * (cut >= CHART.warIdx - 0.6 ? 1 : 0);
  const from = {x: xAt(CHART.fromIdx), y: yAt(JET_USD[CHART.fromIdx])};
  const to = {x: xAt(CHART.toIdx), y: yAt(JET_USD[CHART.toIdx])};
  const lineCol = dimK > 0 ? C.mid : BRAND.accent;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: PLOT.y0 - 62, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid}}>{CHART.label}</div>
      <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {GRID.map((v) => (
          <line key={v} x1={PLOT.x0} x2={PLOT.x1} y1={yAt(v)} y2={yAt(v)} stroke={C.line} strokeWidth={1.5} />
        ))}
        <line x1={PLOT.x0} x2={PLOT.x1} y1={PLOT.y1} y2={PLOT.y1} stroke={C.dim} strokeWidth={2} />
        {war > 0 ? <line x1={xAt(CHART.warIdx - 0.5)} x2={xAt(CHART.warIdx - 0.5)} y1={PLOT.y0 - 10} y2={PLOT.y1} stroke={C.ink} strokeWidth={2} strokeDasharray="8 8" opacity={war * (1 - 0.6 * dimK)} /> : null}
        {pts.length > 1 ? <polyline points={pts.join(' ')} fill="none" stroke={lineCol} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={1 - 0.45 * dimK} /> : null}
        {reveal > 0 && reveal < 1 ? <circle cx={head.x} cy={head.y} r={11} fill={BRAND.accent} /> : null}
        {marks > 0 ? (
          <g opacity={marks}>
            <circle cx={from.x} cy={from.y} r={10} fill={C.ink} />
            <circle cx={to.x} cy={to.y} r={12} fill={BRAND.accent} />
          </g>
        ) : null}
      </svg>
      {GRID.map((v) => (
        <div key={v} style={{position: 'absolute', left: 24, top: yAt(v) - 14, fontFamily: MONO, fontSize: 22, color: C.mid}}>{v}</div>
      ))}
      {AXIS.map(([i, label]) => (
        <div key={label} style={{position: 'absolute', left: xAt(i) - (i === 21 ? 150 : i === 0 ? 0 : 75), top: PLOT.y1 + 10, width: 150, textAlign: i === 21 ? 'right' : i === 0 ? 'left' : 'center', fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>
          {label}
        </div>
      ))}
      {war > 0 ? (
        <div style={{position: 'absolute', left: 96, top: PLOT.y0 - 12, width: xAt(CHART.warIdx - 0.5) - 120, textAlign: 'right', fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '28px', letterSpacing: 1.5, color: C.ink, opacity: war * (1 - 0.6 * dimK)}}>
          {CHART.warNote}
        </div>
      ) : null}
      {marks > 0 ? (
        <>
          <div style={{position: 'absolute', left: from.x - 80, top: from.y - 104, width: 160, textAlign: 'center', opacity: marks * (1 - 0.5 * dimK)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink}}>US$90</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: C.mid}}>OKT 2025</div>
          </div>
          <div style={{position: 'absolute', left: to.x - 200, top: to.y - 112, width: 220, textAlign: 'right', opacity: marks * (1 - 0.5 * dimK)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: BRAND.accent}}>US$188</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: C.mid}}>OKT 2026</div>
          </div>
        </>
      ) : null}
    </div>
  );
};
