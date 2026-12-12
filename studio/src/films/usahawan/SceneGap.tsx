import React from 'react';
import {BRAND} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {GAP} from './data';
import {Kicker, Loupe, Say, Src, env, rise, wordsK} from './ui';

// Gap (line GAP). Local timeline: slide band 0.2, underlines 1.0 and 2.0, line a 0.5, card 4.0, line b 4.4, stamps 5.6 / 6.7 / 7.8.
// Slide 93 (1400 px square) cropped to the text band only: no event photo.
const BAND = {x0: 0.07, x1: 0.93, y0: 0.595, y1: 0.87};
const ROW_TOP = 70;
const ROW_H = 92;
// Underline spans in slide fractions: "tanpa faedah" (row 1) and "RM100 juta" (row 2).
const MARKS = [
  {x0: 0.5, x1: 0.668, y: 0.7, at: 1.0},
  {x0: 0.131, x1: 0.26, y: 0.733, at: 2.0},
];

const Stamp: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', right: 18, top: 4, opacity: Math.min(1, k * 3), transform: `rotate(-5deg) scale(${1.8 - 0.8 * STAMP(k)})`, border: `5px solid ${BRAND.accent}`, background: 'rgba(5,5,5,0.9)', padding: '2px 14px', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: BRAND.accent, letterSpacing: -0.5, whiteSpace: 'nowrap'}}>{GAP.stamp}</div>
);

export const GapScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const tilt = prog(lt, 0.5, 11);
  const iw = 850 / (BAND.x1 - BAND.x0);
  const ih = iw; // square source
  const stamps = [5.0, 6.2, 7.4];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-tilt * 22}px)`}}>
      <Kicker text={GAP.kicker} t={t} s={a} />
      <Loupe file="usahawan/slide093.png" ratio={1} top={330} w={850} x0={BAND.x0} x1={BAND.x1} y0={BAND.y0} y1={BAND.y1} o={rise(t, a + 0.2, 0.5)} k={0} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, height: Math.round((BAND.y1 - BAND.y0) * ih), overflow: 'hidden', pointerEvents: 'none', border: '3px solid transparent', boxSizing: 'content-box', opacity: rise(t, a + 0.2, 0.5)}}>
        {MARKS.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: (m.x0 - BAND.x0) * iw, top: (m.y - BAND.y0) * ih, height: 7, width: (m.x1 - m.x0) * iw * prog(lt, m.at, m.at + 0.7), background: BRAND.accent}} />
        ))}
        <div style={{position: 'absolute', right: 12, bottom: 10, padding: '4px 14px', background: 'rgba(5,5,5,0.92)', border: `2px solid ${BRAND.accent}`, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2.5, color: BRAND.accent}}>{GAP.slideTag}</div>
      </div>
      <Say text={GAP.a} top={650} k={wordsK(lt, 0.5, GAP.a, 3.4)} size={44} weight={800} />
      <div style={{position: 'absolute', left: 64, top: 850, width: 850, height: ROW_TOP + ROW_H * 3 + 14, background: '#ece6d8', opacity: rise(t, a + 3.0, 0.5), transform: `translateY(${(1 - rise(t, a + 3.0, 0.5)) * 60}px)`, boxShadow: '0 24px 44px rgba(0,0,0,0.6)', boxSizing: 'border-box', padding: '18px 30px'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: '#1b1710'}}>{GAP.cardHead}</div>
        {GAP.rows.map((r, i) => (
          <div key={r} style={{position: 'absolute', left: 30, right: 30, top: ROW_TOP + i * ROW_H, height: ROW_H - 10, borderBottom: '3px solid #b9b2a2'}}>
            <div style={{position: 'absolute', left: 0, top: 12, fontFamily: SANS, fontWeight: 800, fontSize: 28, color: '#1b1710', letterSpacing: -0.4}}>{r}</div>
            <Stamp k={prog(lt, stamps[i], stamps[i] + 0.5)} />
          </div>
        ))}
      </div>
      <Say text={GAP.b} top={1240} k={wordsK(lt, 3.8, GAP.b, 3.4)} size={44} weight={800} hot={GAP.hotB} o={rise(t, a + 3.8, 0.3)} />
      <Src text={GAP.src} top={1470} o={rise(t, a + 8.2)} />
    </div>
  );
};
