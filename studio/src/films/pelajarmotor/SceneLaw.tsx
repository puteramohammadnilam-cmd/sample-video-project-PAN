import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {LawRow} from './data';
import {Cite} from './Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Two plain-Malay rows, each with its chip and the real Act clause under it (AGC text), the page pushing in slowly.
const AT = [0.4, 5.6];
export const LawScene: React.FC<{t: number; a: number; b: number; kicker: string; rows: LawRow[]; at?: number[]}> = ({t, a, b, kicker, rows, at = AT}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  let y = 350;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={kicker} t={t} s={a} />
      {rows.map((r, i) => {
        const top = y;
        const lines = Math.ceil(r.t.length / 34);
        const textH = lines * 54;
        const ph = Math.round(850 / r.ratio);
        const plateTop = top + textH + 62;
        y = plateTop + ph + 40;
        const k = rise(t, a + at[i], 0.45);
        const pk = rise(t, a + at[i] + 1.0, 0.5);
        return (
          <React.Fragment key={r.t}>
            <div style={{position: 'absolute', left: 64, top, width: 850, opacity: k}}>
              <Reveal text={r.t} k={wordsK(lt, at[i] + 0.1, r.t, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '54px', letterSpacing: -0.9, color: C.ink}} />
            </div>
            <Cite text={r.src} top={top + textH + 10} o={pk} />
            <div style={{position: 'absolute', left: 64, top: plateTop, width: 850, height: ph, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: pk * 0.95, transform: `translateY(${(1 - pk) * 18}px)`}}>
              <Img src={staticFile(r.plate)} style={{width: 850, height: ph, transformOrigin: '10% 30%', transform: `scale(${1 + 0.05 * prog(lt, at[i] + 1, b - a, CAMERA)})`}} />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
