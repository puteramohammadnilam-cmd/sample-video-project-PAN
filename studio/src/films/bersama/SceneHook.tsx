import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {HOOK} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Hook: who asks what (first 4 s), Kosmo's own headline, then the quote that says AMK does not dispute the right to spend.
const T_QUOTE = 2.5;

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
    const qk = rise(t, a + T_QUOTE, 0.6);
  const drift = prog(lt, 0, 9.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-drift * 10}px)`}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, opacity: rise(t, a + 0.2, 0.3)}}>
        <Reveal text={HOOK.a} k={wordsK(t, a + 0.3, HOOK.a, 4.2)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '62px', letterSpacing: -1.3, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 740, width: 850, boxSizing: 'border-box', padding: '28px 30px 30px', background: 'rgba(18,18,17,0.94)', borderLeft: `10px solid ${BRAND.accent}`, opacity: qk, transform: `translateX(${(1 - qk) * 60}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 2, color: C.mid}}>{HOOK.who}</div>
        <div style={{marginTop: 16}}>
          <Reveal text={`“${HOOK.quote}”`} k={wordsK(t, a + T_QUOTE + 0.3, HOOK.quote, 4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '64px', letterSpacing: -1.1, color: C.ink}} />
        </div>
      </div>
      <Src text={HOOK.src} top={1500} o={rise(t, a + 0.8)} />
    </div>
  );
};
