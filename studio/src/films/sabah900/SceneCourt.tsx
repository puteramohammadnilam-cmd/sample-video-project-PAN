import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {COURT} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

const TOP = [380, 760];
const T = [0.4, 3.6];

export const CourtScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={COURT.kicker} t={t} s={a} />
      {COURT.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, T[i], T[i] + 0.5));
        return (
          <div key={r.d} style={{position: 'absolute', left: 64, top: TOP[i], width: 850, height: 310, boxSizing: 'border-box', padding: '26px 30px', background: 'rgba(18,18,17,0.94)', borderLeft: `10px solid ${C.mid}`, opacity: k, transform: `translateY(${(1 - k) * 36}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 4, color: C.mid}}>{r.d}</div>
            <div style={{marginTop: 12}}>
              <Reveal text={r.t} k={wordsK(t, a + T[i] + 0.3, r.t, 3)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', letterSpacing: -0.9, color: C.ink}} />
            </div>
            <div style={{marginTop: 8, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: '#a8a39a'}}>{r.s}</div>
          </div>
        );
      })}
      <Src text={COURT.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
