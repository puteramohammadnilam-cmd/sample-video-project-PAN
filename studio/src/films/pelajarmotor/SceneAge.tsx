import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {AGE, SRC} from './data';
import {Cite} from './Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Age ruler 7 to 17 with the legal line at 16. Each band is a block over its own ages; the 15-17 block crosses the line,
// so only the 7-10 and 11-14 blocks (69) sit wholly under 16. Bars grow from the ruler, all three appear whole.
const X0 = 64;
const W = 850;
const A0 = 7;
const A1 = 18; // ruler runs 7..18 so the 17 tick has width
const ax = (age: number) => X0 + ((age - A0) / (A1 - A0)) * W;
const BASE = 900;
const MAXH = 380;
export const AgeScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const lineK = prog(lt, 2.4, 3.0, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={AGE.kicker} t={t} s={a} />
      {AGE.bands.map((bd, i) => {
        const k = prog(lt, 0.5 + i * 0.6, 1.1 + i * 0.6, ARRIVE);
        const h = Math.max(6, (bd.n / 235) * MAXH) * k;
        const x0 = ax(bd.from) + 4;
        const x1 = ax(bd.to + 1) - 4;
        return (
          <React.Fragment key={bd.label}>
            <div style={{position: 'absolute', left: x0, top: BASE - h, width: x1 - x0, height: h, background: i === 2 ? BRAND.accent : '#d6d3ca'}} />
            <div style={{position: 'absolute', left: i === 2 ? ax(AGE.licenceAt) + 14 : x0, top: BASE - h - 70, width: i === 2 ? x1 - ax(AGE.licenceAt) - 14 : x1 - x0, textAlign: i === 2 ? 'left' : 'center', opacity: k, fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: -1.5, color: i === 2 ? BRAND.accent : C.ink}}>{bd.n}</div>
            <div style={{position: 'absolute', left: x0, top: BASE + 56, width: x1 - x0, textAlign: 'center', opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '28px', letterSpacing: 1, color: C.mid}}>{bd.label}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: BASE, width: W, height: 3, background: C.mid, opacity: rise(t, a + 0.3)}} />
      {Array.from({length: A1 - A0 + 1}, (_, i) => A0 + i).map((age) => (
        <div key={age} style={{position: 'absolute', left: ax(age) - 1, top: BASE, width: 2, height: 14, background: C.mid, opacity: rise(t, a + 0.3)}}>
          {age < A1 ? <div style={{position: 'absolute', left: (W / (A1 - A0)) / 2 - 20, top: 18, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.mid}}>{age}</div> : null}
        </div>
      ))}
      <div style={{position: 'absolute', left: ax(AGE.licenceAt) - 3, top: BASE - MAXH - 110, width: 6, height: (MAXH + 130) * lineK, background: '#ffffff'}} />
      <div style={{position: 'absolute', left: ax(AGE.licenceAt) - 440, top: BASE - MAXH - 150, width: 430, textAlign: 'right', opacity: lineK, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: C.ink}}>{AGE.licenceLabel}</div>
      <div style={{position: 'absolute', left: 64, top: 1040, width: 850}}>
        <Reveal text={AGE.line1} k={wordsK(lt, 3.4, AGE.line1, 3.2)} hot={['69', '14']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '60px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1170, width: 850}}>
        <Reveal text={AGE.line2} k={wordsK(lt, 6.0, AGE.line2, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '50px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <Cite text={SRC.nstCalc} top={1260} o={rise(t, a + 4.0)} calc />
      <Cite text={SRC.s39} top={1310} o={rise(t, a + 3.0)} />
    </div>
  );
};
