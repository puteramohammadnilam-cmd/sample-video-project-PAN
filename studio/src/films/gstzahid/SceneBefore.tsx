import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {BEFORE} from './data';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';
import {BRAND} from '../../lib/theme';

// Three dated cards on a level rail: same height, same node, same line. No rise, no arrow. Foot: where the rows come from.
const TOPS = [440, 760];
const AT = [0.6, 3.4];
const CARD_H = 250;

export const BeforeScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={BEFORE.kicker} t={t} s={a} />
      {BEFORE.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, AT[i], AT[i] + 0.5));
        const last = false;
        return (
          <div key={r.d} style={{position: 'absolute', left: 64, top: TOPS[i], width: 850, height: CARD_H, opacity: k, transform: `translateX(${(1 - k) * 70}px)`}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 850 * k, height: 4, background: C.mid}} />
            <div style={{position: 'absolute', left: 0, top: -9, width: 22, height: 22, background: last ? BRAND.accent : C.ink}} />
            <div style={{position: 'absolute', left: 0, top: 26, width: 850, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>{r.d}</div>
            <div style={{position: 'absolute', left: 0, top: 84, width: 850}}>
              <Reveal text={r.t} k={wordsK(lt, AT[i] + 0.3, r.t, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '54px', letterSpacing: -0.9, color: C.ink}} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
