import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {NUM} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Number card: s.10(1) range, rolling in from 0 to the real numbers. Counters hide until they move.
export const NumScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const kk = ARRIVE(prog(lt, 0.2, 1.6));
  const show = kk > 0.12;
  const big = {fontFamily: SANS, fontWeight: 800, fontSize: 250, lineHeight: '250px', letterSpacing: -10};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={NUM.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 322, width: 850}}>
        <Reveal text={NUM.a} k={wordsK(t, a + 0.1, NUM.a, 6)} hot={NUM.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 520, display: 'flex', alignItems: 'baseline', gap: 28, opacity: show ? 1 : 0}}>
        <span style={{...big, color: C.ink}}>{Math.round(Number(NUM.from) * kk)}</span>
        <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 4, color: C.mid}}>HINGGA</span>
        <span style={{...big, color: BRAND.accent}}>{Math.round(Number(NUM.to) * kk)}</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 880, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: '44px', color: C.ink, opacity: rise(lt, 1.2)}}>{NUM.unit}</div>
      {NUM.chips.map((c, i) => (
        <div key={c} style={{position: 'absolute', left: 64, top: 1030 + i * 84, padding: '10px 22px', background: 'rgba(18,18,17,0.94)', borderLeft: `8px solid ${C.mid}`, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: C.ink, opacity: rise(lt, 1.8 + i * 0.5)}}>{c}</div>
      ))}
      <Src text={NUM.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
