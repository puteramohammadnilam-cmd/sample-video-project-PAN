import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {CRITICS} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Critics, brief and neutral (stance rule): grey bullets, no amber, each row with its real artifact.
const TOPS = [350, 900];
export const CRIT_AT = [0.4, 5.0];
const GREY = '#d9d6cd';

export const CriticsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={CRITICS.kicker} t={t} s={a} />
      {CRITICS.rows.map((r, i) => {
        const k = rise(t, a + CRIT_AT[i], 0.45);
        const h = Math.round(850 / r.ratio);
        const pk = rise(t, a + CRIT_AT[i] + 1.4, 0.5);
        return (
          <React.Fragment key={r.t}>
            <div style={{position: 'absolute', left: 64, top: TOPS[i], width: 850, opacity: k}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>{r.d}</div>
              <div style={{marginTop: 6}}>
                <Reveal text={r.t} k={wordsK(lt, CRIT_AT[i] + 0.2, r.t, 3.0)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '50px', letterSpacing: -0.7, color: GREY}} />
              </div>
            </div>
            <div style={{position: 'absolute', left: 64, top: TOPS[i] + 216, width: 850, height: h, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: pk * 0.92, transform: `translateY(${(1 - pk) * 20}px)`}}>
              <Img src={staticFile(r.plate)} style={{width: 850, height: h, transformOrigin: '20% 50%', transform: `scale(${1 + 0.04 * prog(lt, CRIT_AT[i] + 1.4, b - a, CAMERA)})`}} />
            </div>
            <Src text={`SUMBER: ${r.src}`} top={TOPS[i] + 216 + h + 10} o={pk} />
          </React.Fragment>
        );
      })}
    </div>
  );
};
