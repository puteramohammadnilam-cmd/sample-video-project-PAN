import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {HOOK, SRC} from './data';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Hook: the new fact first (2029, tagged BARU 24 NOV), the plain line with its chip, "still optional" under a rule, then the real headline crop.
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const pk = rise(t, a + 5.2, 0.5);
  const ph = Math.round(850 / HOOK.ratio);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 58, top: 318, fontFamily: SANS, fontWeight: 800, fontSize: 230, lineHeight: '236px', letterSpacing: -9, color: BRAND.accent, fontVariantNumeric: 'tabular-nums', transform: `translateY(${(1 - rise(t, a, 0.5)) * 20}px)`}}>{HOOK.big}</div>
      <div style={{position: 'absolute', left: 672, top: 410, opacity: rise(t, a + 0.3), fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: BRAND.accent, border: `2px solid ${BRAND.accent}`, padding: '6px 14px'}}>{HOOK.tag}</div>
      <div style={{position: 'absolute', left: 64, top: 574, width: 850}}>
        <Reveal text={HOOK.line} k={wordsK(lt, 0.2, HOOK.line, 3.6)} hot={['wajib', '2029.']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <Cite text={SRC.azam} top={790} o={rise(t, a + 1.4)} />
      <div style={{position: 'absolute', left: 64, top: 866, width: 850, paddingLeft: 18, borderLeft: `4px solid ${C.dim}`}}>
        <Reveal text={HOOK.small} k={wordsK(lt, 3.2, HOOK.small, 3.4)} hot={['pilihan']} style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1030, width: 850, height: ph, overflow: 'hidden', background: '#fff', opacity: pk, transform: `translateY(${(1 - pk) * 22}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile(HOOK.plate)} style={{width: 850, height: ph, transformOrigin: '6% 30%', transform: `scale(${1 + 0.04 * prog(lt, 5.2, b - a, CAMERA)})`}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1030 + ph + 12, opacity: pk, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{HOOK.plateSrc}</div>
    </div>
  );
};
