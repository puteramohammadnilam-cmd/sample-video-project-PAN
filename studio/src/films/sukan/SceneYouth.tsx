import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, drift, prog} from '../../lib/motion';
import {LICENCE} from './data';
import {Credit, Kicker, Loupe, Say, Src, SRC, env, rise, wordsK} from './ui';

// Youth licence (line BL): a red L learner plate slides up, a SUBSIDI stamp lands on it with RM1 juta; slide 295 bullet; the name the Menteri Besar used; how to apply not announced.
// Local timeline (s after line start): line 0.3, card 0.7, stamp 1.7, loupe 3.0, name 4.2, apply 6.2, all text in by 6.8.

const LPlate: React.FC<{k: number; sway: number}> = ({k, sway}) => (
  <div style={{position: 'absolute', left: 96, top: 500, width: 340, height: 340, opacity: k, transform: `translateY(${(1 - k) * 420}px) rotate(${-5 + sway}deg)`, background: '#f4f2ea', border: '6px solid #d8d4c6', borderRadius: 14, boxSizing: 'border-box', boxShadow: '0 40px 70px rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
    <svg width={220} height={260} viewBox="0 0 220 260">
      <path d="M52 8 H116 V176 H208 V252 H52 Z" fill="#d62718" />
    </svg>
    <div style={{position: 'absolute', left: 14, top: 14, width: 14, height: 14, borderRadius: '50%', background: '#b9b5a6'}} />
    <div style={{position: 'absolute', right: 14, top: 14, width: 14, height: 14, borderRadius: '50%', background: '#b9b5a6'}} />
  </div>
);

const Stamp: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 400, top: 590, opacity: k > 0 ? 1 : 0, transform: `rotate(-9deg) scale(${1.9 - 0.9 * k})`, transformOrigin: '50% 50%'}}>
    <div style={{border: `8px solid ${BRAND.accent}`, borderRadius: 14, padding: '10px 26px 12px', background: 'rgba(5,5,5,0.78)', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 8, color: BRAND.accent}}>{LICENCE.card[0]}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '90px', letterSpacing: -3, color: BRAND.accent, whiteSpace: 'nowrap'}}>RM1 juta</div>
    </div>
  </div>
);

export const YouthScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const card = ARRIVE(prog(lt, 0.7, 1.5));
  const stamp = prog(lt, 1.7, 2.1, STAMP);
  const hit = prog(lt, 1.95, 2.05) * (1 - prog(lt, 2.05, 2.4));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={LICENCE.kicker} t={t} s={a} />
      <Say text={LICENCE.line} top={322} k={wordsK(lt, 0.3, LICENCE.line, 4.5)} size={52} weight={800} hot={LICENCE.hot} />
      <div style={{transform: `translateY(${hit * 8}px)`}}>
        <LPlate k={card} sway={Math.sin(lt * 0.9) * 0.8} />
        <Stamp k={stamp} />
      </div>
      <Credit top={884} o={rise(t, a + 3.0)} text={LICENCE.slide} />
      <Loupe file="sukan/slide295.png" ratio={1} top={920} w={850} x0={0.1} x1={0.84} y0={0.762} y1={0.852} o={rise(t, a + 3.0, 0.5)} k={prog(lt, 3.5, 4.4)} mark={{x0: 0.108, x1: 0.8, y1: 0.852}} />
      <Say text={LICENCE.name} top={1076} k={wordsK(lt, 4.2, LICENCE.name, 6)} size={42} weight={600} />
      <Say text={LICENCE.apply} top={1236} k={wordsK(lt, 6.2, LICENCE.apply, 5)} size={42} weight={600} color={SRC} />
      <Src text={LICENCE.src} top={1316} o={rise(t, a + 6.4)} />
    </div>
  );
};
