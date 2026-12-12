import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {WHO} from './data';
import {Src, env, rise} from './ui';

// One "siapa dapat apa" board: four rows, each lands in turn. Amber on the money.
const ROW0 = 370;
const PITCH = 250;
const STARTS = [0.5, 3.6, 6.2, 8.6];

export const WhoScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <div style={{position: 'absolute', left: 64, top: 262, width: 850, opacity: rise(t, a), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.mid}}>{WHO.kicker}</div>
      {WHO.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, STARTS[i], STARTS[i] + 0.6));
        return (
          <div key={i} style={{position: 'absolute', left: 64, top: ROW0 + i * PITCH, width: 850, opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
            <div style={{position: 'absolute', left: 0, top: 6, width: 6, height: 190 * k, background: BRAND.accent}} />
            <div style={{marginLeft: 30}}>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '48px', letterSpacing: -0.6, color: C.ink}}>{r.who}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '96px', letterSpacing: -2.6, color: BRAND.accent}}>{r.big}</div>
              <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 36, lineHeight: '44px', color: '#bdb8ad'}}>{r.sub}</div>
            </div>
          </div>
        );
      })}
      <Src text={WHO.src} top={1500} o={rise(t, a + 1)} />
    </div>
  );
};
