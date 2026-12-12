import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';
import {NUM, SRC} from './data';

// Stake in one beat (Fable MUST 7): two rolling figures, one sentence, the date. No 63%, no mixed periods.
const roll = (k: number, to: number, dp: number): string => (to * k).toFixed(dp);

export const NumScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const k = ARRIVE(prog(lt, 0.2, 1.6));
  const big = {fontFamily: SANS, fontWeight: 800, fontSize: 170, lineHeight: '176px', letterSpacing: -7, color: BRAND.accent, fontVariantNumeric: 'tabular-nums' as const};
  const unit = {fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -2, color: C.ink};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b), transform: drift(t)}}>
      <Kicker text={NUM.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 58, top: 340, opacity: rise(t, a + 0.1)}}>
        <span style={big}>{roll(k, 5.5, 1)}</span> <span style={unit}>juta ahli</span>
      </div>
      <div style={{position: 'absolute', left: 58, top: 560, opacity: rise(t, a + 0.5)}}>
        <span style={big}>RM{roll(k, 19.87, 2)}</span> <span style={unit}>bilion</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 800, width: 850}}>
        <Reveal text={NUM.line} k={wordsK(lt, 1.4, NUM.line, 3.6)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <Cite text={SRC.mof} top={940} o={rise(t, a + 2.0)} />
    </div>
  );
};
