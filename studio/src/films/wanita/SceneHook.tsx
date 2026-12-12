import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Say, env, rise, wordsK} from '../pa/ui';
import {H_LINE_AT, HOOK, SRC, SWEEP, markAt, markMin} from './data';

// Hook, the hero: a one-hour dial. The ring sweeps the hour; at five points an amber dot lights (an average, not a schedule).
const TAU = Math.PI * 2;
const at = (cx: number, cy: number, r: number, frac: number): [number, number] => [cx + r * Math.sin(frac * TAU), cy - r * Math.cos(frac * TAU)];

/** The dial. sweep 0..1 of the hour; lit = how many of the 5 dots are on (fractional = popping in). */
export const Dial: React.FC<{cx: number; cy: number; r: number; sweep: number; lit: number; faint?: boolean}> = ({cx, cy, r, sweep, lit, faint}) => {
  const [ex, ey] = at(cx, cy, r, Math.min(sweep, 0.9999));
  const arc = sweep <= 0 ? '' : `M ${cx} ${cy - r} A ${r} ${r} 0 ${sweep > 0.5 ? 1 : 0} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  const pad = 40;
  return (
    <svg width={2 * (r + pad)} height={2 * (r + pad)} viewBox={`${cx - r - pad} ${cy - r - pad} ${2 * (r + pad)} ${2 * (r + pad)}`} style={{position: 'absolute', left: cx - r - pad, top: cy - r - pad, overflow: 'visible'}}>
      <circle cx={cx} cy={cy} r={r} fill="rgba(5,5,5,0.55)" stroke={faint ? '#33332f' : '#3a3a36'} strokeWidth={3} />
      {Array.from({length: 60}, (_, m) => {
        const major = m % 5 === 0;
        const [x0, y0] = at(cx, cy, r - (major ? 26 : 14), m / 60);
        const [x1, y1] = at(cx, cy, r - 4, m / 60);
        return <line key={m} x1={x0} y1={y0} x2={x1} y2={y1} stroke={major ? '#8c8c88' : '#4a4a46'} strokeWidth={major ? 4 : 2} strokeLinecap="round" />;
      })}
      {arc ? <path d={arc} fill="none" stroke={BRAND.accent} strokeWidth={7} strokeLinecap="round" opacity={0.85} /> : null}
      {sweep > 0 && sweep < 1 ? <circle cx={ex} cy={ey} r={9} fill={C.ink} /> : null}
      {[0, 1, 2, 3, 4].map((i) => {
        const k = Math.max(0, Math.min(1, lit - i));
        const [x, y] = at(cx, cy, r, markMin(i) / 60);
        const s = k > 0 ? 0.6 + 0.4 * STAMP(k) : 1;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s.toFixed(3)})`}>
            {k > 0 ? <circle r={30} fill={BRAND.accent} opacity={0.18 * k} /> : null}
            <circle r={17} fill={k > 0 ? BRAND.accent : '#050505'} stroke={k > 0 ? BRAND.accent : '#6a6a66'} strokeWidth={4} opacity={k > 0 ? 0.4 + 0.6 * k : 1} />
          </g>
        );
      })}
    </svg>
  );
};

const CX = 489;
const CY = 600;
const R = 210;
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const sweep = prog(lt, SWEEP.from, SWEEP.to);
  const lit = [0, 1, 2, 3, 4].reduce((n, i) => n + prog(lt, markAt(i), markAt(i) + 0.35), 0);
  const count = [0, 1, 2, 3, 4].filter((i) => lt >= markAt(i)).length;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <Dial cx={CX} cy={CY} r={R} sweep={sweep} lit={lit} />
      <div style={{position: 'absolute', left: CX - 150, top: CY - 128, width: 300, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: '210px', letterSpacing: -6, color: BRAND.accent, fontVariantNumeric: 'tabular-nums', opacity: rise(t, a + markAt(0) - 0.05, 0.25)}}>{count}</div>
      <div style={{position: 'absolute', left: CX - 150, top: CY + 92, width: 300, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid, opacity: rise(t, a + 0.6)}}>{HOOK.dialLabel}</div>
      <Say text={HOOK.line1} top={862} k={wordsK(lt, H_LINE_AT, HOOK.line1, 3)} size={52} weight={800} hot={['5', 'dibunuh']} />
      <Cite text={SRC.unnews} top={1134} o={rise(t, a + H_LINE_AT + 1.2)} />
    </div>
  );
};
