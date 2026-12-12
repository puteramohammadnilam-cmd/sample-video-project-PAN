import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {PROMISE} from './data';
import {Kicker, Src, env, rise} from '../pa/ui';

// Promise rail: five dated rows on a vertical rail, each lands in turn.
const TOP = 340;
const PITCH = 200;
const STARTS = [0.4, 2.6, 4.8, 7.0, 9.2];
const RAIL_X = 84;

export const PromiseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const railK = prog(lt, 0.3, 9.4, (x) => x);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={PROMISE.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: RAIL_X - 2, top: TOP + 24, width: 4, height: PITCH * 4 * railK, background: C.mid}} />
      {PROMISE.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, STARTS[i], STARTS[i] + 0.5));
        const hot = i === 4;
        return (
          <div key={r.d} style={{position: 'absolute', left: 0, top: TOP + i * PITCH, width: 940, opacity: k, transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{position: 'absolute', left: RAIL_X - 15, top: 12, width: 30, height: 30, boxSizing: 'border-box', borderRadius: 15, border: `4px solid ${hot ? BRAND.accent : C.ink}`, background: hot ? BRAND.accent : C.ink}} />
            <div style={{position: 'absolute', left: 140, top: 0, width: 774}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: hot ? BRAND.accent : C.mid}}>{r.d}</div>
              <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '48px', letterSpacing: -0.7, color: C.ink}}>{r.t}</div>
              <div style={{marginTop: 2, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: '#a8a39a'}}>{r.s}</div>
            </div>
          </div>
        );
      })}
      <Src text={PROMISE.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
