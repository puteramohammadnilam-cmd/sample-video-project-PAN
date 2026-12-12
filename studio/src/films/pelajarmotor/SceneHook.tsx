import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {HOOK, SRC} from './data';
import {Cite} from './Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Hook, numbers first: 304 rolls up, the plain line, the honest trend (falling), then NST's own headline as a quote card.
const withCommas = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const n = HOOK.big * prog(lt, 0.1, 1.2, ARRIVE);
  const ck = rise(t, a + 6.4, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 58, top: 330, fontFamily: SANS, fontWeight: 800, fontSize: 230, lineHeight: '236px', letterSpacing: -9, color: BRAND.accent, fontVariantNumeric: 'tabular-nums'}}>{withCommas(n)}</div>
      <div style={{position: 'absolute', left: 64, top: 586, width: 850}}>
        <Reveal text={HOOK.line} k={wordsK(lt, 0.4, HOOK.line, 3.6)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: '64px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <Cite text={SRC.nst} top={806} o={rise(t, a + 1.2)} />
      <div style={{position: 'absolute', left: 64, top: 878, width: 850, paddingLeft: 18, borderLeft: `4px solid ${C.dim}`}}>
        <Reveal text={HOOK.small} k={wordsK(lt, 3.6, HOOK.small, 3.4)} hot={['menurun:']} style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '50px', letterSpacing: -0.6, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1060, width: 850, boxSizing: 'border-box', padding: '22px 28px', background: 'rgba(242,241,236,0.96)', opacity: ck, transform: `translateY(${(1 - ck) * 22}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: '#4a4a47'}}>{HOOK.cardWho}</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: '54px', letterSpacing: -1, color: '#111'}}>{HOOK.card}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1300, opacity: ck, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>TAJUK BERITA NST, DITAIP SEMULA</div>
    </div>
  );
};
