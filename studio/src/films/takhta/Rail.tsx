import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {ACTS, LABELS, PENDING} from './data';

// Date rail at y 330: one tick per act, then the pending dates. Past ticks ink, active amber, future dim dashed.
const Y = 364;
const X0 = 210;
const X1 = 980;
const RAIL_P = PENDING.rows.filter((r) => r.tick);
const ALL = [...ACTS.map((a) => a.date), ...RAIL_P.map((r) => r.date)];
export const TICK_X = ALL.map((_, i) => X0 + ((X1 - X0) * i) / (ALL.length - 1));

/** `starts[i]` = second the i-th act begins; `pStart` = pending line start. `activeIdx` = tick index shown amber. */
export const Rail: React.FC<{t: number; starts: number[]; pStart: number; alpha: number}> = ({t, starts, pStart, alpha}) => {
  const moves = [...starts, pStart];
  const targets = [...ACTS.map((_, i) => TICK_X[i]), TICK_X[ACTS.length]];
  let x = 64;
  let idx = -1;
  moves.forEach((m, i) => {
    if (t >= m) {
      const from = i === 0 ? 64 : targets[i - 1];
      x = from + (targets[i] - from) * CAMERA(prog(t, m + 0.05, m + 1.0));
      idx = i;
    }
  });
  const inP = t >= pStart;
  const pendingShow = prog(t, pStart, pStart + 0.8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: alpha}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={64} x2={X1} y1={Y} y2={Y} stroke={C.dim} strokeWidth={2} strokeDasharray="4 8" />
        <line x1={64} x2={Math.max(64, x)} y1={Y} y2={Y} stroke={C.ink} strokeWidth={2} />
        {TICK_X.map((tx, i) => {
          const pending = i >= ACTS.length;
          const active = i === idx && !pending ? true : pending && inP && i === ACTS.length;
          const past = !pending && idx > i;
          const h = active ? 34 : 20;
          const col = active ? BRAND.accent : past ? C.ink : pending && inP ? BRAND.accent : C.dim;
          return <line key={i} x1={tx} x2={tx} y1={Y - h / 2} y2={Y + h / 2} stroke={col} strokeWidth={active ? 4 : 2} strokeDasharray={past || active ? undefined : '3 4'} opacity={pending && !inP ? 0.8 : 1} />;
        })}
        {idx >= 0 ? <path d={`M ${x - 9} ${Y + 40} L ${x + 9} ${Y + 40} L ${x} ${Y + 26} Z`} fill={BRAND.accent} /> : null}
      </svg>
      <div style={{position: 'absolute', left: 64, top: Y - 72, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>{LABELS.year}</div>
      {ACTS.map((a, i) => {
        const on = idx === i && !inP;
        return on ? (
          <div key={a.id} style={{position: 'absolute', left: TICK_X[i] - 80, width: 160, top: Y - 74, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: BRAND.accent, opacity: prog(t, starts[i] + 0.5, starts[i] + 1.0)}}>{a.date}</div>
        ) : null;
      })}
      {RAIL_P.map((r, j) => {
        const i = ACTS.length + j;
        return (
          <div key={r.date + j} style={{position: 'absolute', left: TICK_X[i] - 40, width: 80, top: Y - 68, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '24px', color: BRAND.accent, opacity: pendingShow}}>
            {r.date.split(' ').map((p, n) => (
              <div key={n}>{p}</div>
            ))}
          </div>
        );
      })}
    </div>
  );
};
