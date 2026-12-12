import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {BOARD} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Rule board: three rows, each lands on a hit. CALON has a cap and a duty; PARTI has neither; a law for party money is not in force yet.
const T = [0.4, 2.8, 7.2];
const TOP = [380, 610, 1000];
const H = [200, 360, 200];

export const BoardScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-prog(lt, 0, 10.5) * 10}px)`}}>
      <Kicker text={BOARD.kicker} t={t} s={a} />
      {BOARD.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, T[i], T[i] + 0.5));
        return (
          <div key={r.k} style={{position: 'absolute', left: 64, top: TOP[i], width: 850, height: H[i], boxSizing: 'border-box', padding: '22px 30px', background: 'rgba(18,18,17,0.94)', borderLeft: `10px solid ${r.amber ? BRAND.accent : C.mid}`, opacity: k, transform: `translateY(${(1 - k) * 36}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: r.amber ? BRAND.accent : C.mid}}>{r.k}</div>
            <div style={{marginTop: 10}}>
              <Reveal text={r.v} k={wordsK(t, a + T[i] + 0.3, r.v, 4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', letterSpacing: -0.9, color: C.ink}} />
            </div>
          </div>
        );
      })}
      <Src text={BOARD.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
