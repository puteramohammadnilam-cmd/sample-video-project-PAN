import React from 'react';
import {AMBER, MONO} from '../ui';
import {SANS} from '../../../lib/fonts';

/** Digital clock chip driven by elapsed minutes (p = 0..1 from minute `from` to `to` of the day): every value shown is a real clock time, in order. */
export const TimeChip: React.FC<{p: number; from: number; to: number; size?: number; k: number}> = ({p, from, to, size = 46, k}) => {
  const total = from + Math.round((to - from) * p);
  const text = `${Math.floor(total / 60)}.${String(total % 60).padStart(2, '0')}`;
  return (
    <div style={{display: 'inline-flex', alignItems: 'baseline', padding: '4px 14px', background: 'rgba(5,5,5,0.9)', border: `3px solid ${AMBER}`, opacity: k}}>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, color: '#F2F0E8', fontVariantNumeric: 'tabular-nums'}}>{text}</span>
      <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: AMBER, marginLeft: 10}}>PAGI</span>
    </div>
  );
};
