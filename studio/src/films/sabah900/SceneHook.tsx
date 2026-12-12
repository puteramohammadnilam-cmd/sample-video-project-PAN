import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {HOOK} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';
import {hatchStyle} from './Hatch';

// Hook: the whole RM1.5 bilion as one bar, 40 percent solid (arrived), 60 percent hatched (not yet). Literal, no metaphor.
const BAR_W = 850;
const BAR_TOP = 700;
const SPLIT = 0.4;

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k1 = ARRIVE(prog(lt, 1.6, 2.4));
  const k2 = ARRIVE(prog(lt, 3.4, 4.4));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, opacity: rise(t, a + 0.2, 0.3)}}>
        <Reveal text={HOOK.a} k={wordsK(t, a + 0.3, HOOK.a, 2.6)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: '68px', letterSpacing: -1.6, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: BAR_TOP - 60, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: C.mid, opacity: rise(t, a + 1.2)}}>{HOOK.total}</div>
      <div style={{position: 'absolute', left: 64, top: BAR_TOP, width: BAR_W * SPLIT * k1, height: 150, background: BRAND.accent}} />
      <div style={{position: 'absolute', left: 64 + BAR_W * SPLIT, top: BAR_TOP, width: BAR_W * (1 - SPLIT) * k2, height: 150, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: BAR_W * (1 - SPLIT), height: 150, ...hatchStyle(lt)}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: BAR_TOP + 176, width: 330, fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '46px', letterSpacing: -0.6, color: C.ink, opacity: k1}}>{HOOK.paid}</div>
      <div style={{position: 'absolute', left: 64 + BAR_W * SPLIT + 30, top: BAR_TOP + 176, width: 470, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: '52px', letterSpacing: -1, color: BRAND.accent, opacity: k2}}>{HOOK.wait}</div>
      <Src text={HOOK.src} top={1500} o={rise(t, a + 0.8)} />
    </div>
  );
};
