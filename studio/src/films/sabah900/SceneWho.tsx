import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {WHO} from './data';
import {Kicker, Src, env, rise} from '../pa/ui';

// Four equal cards (same size, same colours, no one in amber): who holds which lever. Photos credited on the end card.
const TOP = 330;
const CH = 230;
const GAP = 20;
const T = [0.4, 3.0, 5.6, 8.2];

export const WhoScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={WHO.kicker} t={t} s={a} />
      {WHO.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, T[i], T[i] + 0.5));
        const push = 1.02 + 0.05 * prog(lt, T[i], T[i] + 3);
        return (
          <div key={r.n} style={{position: 'absolute', left: 64, top: TOP + i * (CH + GAP), width: 850, height: CH, boxSizing: 'border-box', background: 'rgba(18,18,17,0.94)', borderLeft: `8px solid ${C.mid}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 28px 0 24px', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
            <div style={{width: 150, height: 190, flex: 'none', overflow: 'hidden', border: `2px solid ${C.line}`}}>
              <Img src={staticFile(`sabah900/${r.f}`)} style={{width: 150, height: 190, objectFit: 'cover', objectPosition: '50% 18%', transform: `scale(${push})`}} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.ink}}>{r.n}</div>
              <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '34px', color: C.mid}}>{r.r}</div>
              <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: '43px', letterSpacing: -0.6, color: C.ink}}>{r.t}</div>
            </div>
          </div>
        );
      })}
      <Src text={WHO.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
