import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {REASON} from './data';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Equal split: same type size, same element order. Each claim is the speaker's; the source is a plain grey line.
const COLS = [64, 504];
const CW = 410;
export const ReasonScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const sides = [
    {s: REASON.left, at: 0.8},
    {s: REASON.right, at: 3.2},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={REASON.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64 + CW + 14, top: 452, width: 2, height: 470, background: C.line, opacity: rise(t, a + 0.3)}} />
      {sides.map((x, i) => (
        <React.Fragment key={x.s.n}>
          <div style={{position: 'absolute', left: COLS[i], top: 452, width: CW, fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 4, color: C.ink, opacity: rise(t, a + x.at - 0.3)}}>{x.s.n}</div>
          <div style={{position: 'absolute', left: COLS[i], top: 516, width: CW}}>
            <Reveal text={x.s.t} k={wordsK(lt, x.at, x.s.t, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '55px', letterSpacing: -0.9, color: C.ink}} />
          </div>
          <div style={{position: 'absolute', left: COLS[i], top: 860, width: CW, fontFamily: SANS, fontWeight: 500, fontSize: 22, lineHeight: '30px', color: C.mid, opacity: rise(t, a + x.at + 2.4)}}>{x.s.chip}</div>
        </React.Fragment>
      ))}
    </div>
  );
};
