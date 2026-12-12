import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {HOOK} from './data';
import {Dial} from './Dial';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Hook: the numbers first (frame 0), the dial hand sweeps 12.30 to 2.30, then the question.
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: '96px', letterSpacing: -3, color: C.ink}}>{HOOK.a}</div>
      <div style={{position: 'absolute', left: 150, top: 640, transform: `scale(${1 + 0.03 * prog(lt, 0, 4.5)})`}}>
        <Dial size={640} k={CAMERA(prog(lt, 0.3, 3.6))} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1330, width: 850, opacity: rise(t, a + 1.6, 0.4)}}>
        <Reveal text={HOOK.b} k={wordsK(t, a + 1.7, HOOK.b, 3.2)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: '104px', letterSpacing: -3, color: C.ink}} />
      </div>
    </div>
  );
};
