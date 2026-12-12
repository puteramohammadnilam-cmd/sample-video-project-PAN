import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {DEPOT} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Who is still here: 11,208 in the depots rolls up, a bar splits off the 6,294 Rohingya, then the UNHCR register
// (outside the depots, its own label) and the real Star crop of the Home Ministry's written reply.
const withCommas = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const ROH = 6294;
const BAR = {top: 740, w: 850, h: 44};
const PLATE_H = Math.round(850 / DEPOT.plateRatio);

export const DepotScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const n = DEPOT.big * prog(lt, 0.3, 1.6, ARRIVE);
  const split = prog(lt, 3.6, 4.6, ARRIVE);
  const pk = rise(t, a + 7.4, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={DEPOT.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 60, top: 330, fontFamily: SANS, fontWeight: 800, fontSize: 190, lineHeight: '200px', letterSpacing: -8, color: BRAND.accent, fontVariantNumeric: 'tabular-nums', opacity: rise(t, a + 0.2, 0.4)}}>{withCommas(n)}</div>
      <div style={{position: 'absolute', left: 64, top: 548, width: 850}}>
        <Reveal text={DEPOT.line} k={wordsK(lt, 1.2, DEPOT.line, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '54px', letterSpacing: -0.9, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: BAR.top, width: BAR.w, height: BAR.h, background: BRAND.muted, opacity: rise(t, a + 3.2, 0.4)}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: BAR.h, width: BAR.w * (ROH / DEPOT.big) * split, background: BRAND.accent}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: BAR.top + BAR.h + 14, width: 850}}>
        <Reveal text={DEPOT.r1} k={wordsK(lt, 3.8, DEPOT.r1, 3.0)} hot={['6,294']} style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '50px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 900, width: 850 * rise(t, a + 5.4, 0.6), height: 3, background: C.line}} />
      <div style={{position: 'absolute', left: 64, top: 918, opacity: rise(t, a + 5.4), fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid}}>{DEPOT.outKick}</div>
      <div style={{position: 'absolute', left: 64, top: 962, width: 850}}>
        <Reveal text={DEPOT.r2} k={wordsK(lt, 5.6, DEPOT.r2, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '48px', letterSpacing: -0.6, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1062, opacity: rise(t, a + 6.6), fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{DEPOT.r2src}</div>
      <div style={{position: 'absolute', left: 64, top: 1112, width: 850, height: PLATE_H, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: pk, transform: `translateY(${(1 - pk) * 24}px)`}}>
        <Img src={staticFile(DEPOT.plate)} style={{width: 850, height: PLATE_H, transformOrigin: '40% 60%', transform: `scale(${1 + 0.05 * prog(lt, 7.4, b - a, CAMERA)})`}} />
      </div>
      <Src text={DEPOT.src} top={1112 + PLATE_H + 12} o={pk} />
    </div>
  );
};
