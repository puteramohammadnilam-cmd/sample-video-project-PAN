import React from 'react';
import {AMBER} from '../ui';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {INK, DIM, W0, X0, kick, life, rise, rm, said} from './shared';

// Money beat: two amounts roll up, then the total. Counters stay hidden until they move (never RM0).
export const A_LOST = 673326.5;
export const A_OWN = 75000;
export const A_TOTAL = A_LOST + A_OWN;
const big = (color: string, size: number): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.03, color, fontVariantNumeric: 'tabular-nums'});

export const MoneyScene: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, 6.4, 0.4, 0.35);
  if (k <= 0) return null;
  const a = prog(T, 0.3, 1.5);
  const b = prog(T, 1.5, 2.3);
  const c = prog(T, 2.6, 3.6);
  const t1 = rm(A_LOST * a, 2);
  const t2 = rm(A_OWN * b, 0);
  const t3 = rm(A_TOTAL * c, 2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 430, width: W0, ...rise(prog(T, 0.05, 0.4, ARRIVE), 10)}}>
        <div style={kick}>DIPINDAH KE PENERIMA TIDAK DIKENALI</div>
        <div style={{...big(INK, 92), marginTop: 8, minHeight: 92}}>{t1}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 584, width: W0, ...rise(prog(T, 1.4, 1.8, ARRIVE), 10)}}>
        <div style={kick}>DIA SENDIRI MASUKKAN KE 3 AKAUN, 4 NOV</div>
        <div style={{...big(INK, 92), marginTop: 8, minHeight: 92}}>{t2}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 738, width: W0 * prog(T, 2.5, 2.9), height: 6, background: DIM}} />
      <div style={{position: 'absolute', left: X0, top: 760, width: W0, ...rise(prog(T, 2.6, 3.0, ARRIVE), 10)}}>
        <div style={{...kick, color: AMBER}}>JUMLAH</div>
        <div style={{...big(AMBER, 112), marginTop: 6, minHeight: 112}}>{t3}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 936, width: 900, ...said(40), ...rise(prog(T, 3.9, 4.3, ARRIVE), 10)}}>Dia baru beritahu kakaknya pada 15 November.</div>
    </div>
  );
};
