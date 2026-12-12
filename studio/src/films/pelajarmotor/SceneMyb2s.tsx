import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {MYB2S, SRC} from './data';
import {Cite} from './Parts';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// The free school licence programme: what it is, how students get in (no application of their own), the real RTM headline.
export const Myb2sScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const ph = Math.round(850 / MYB2S.ratio);
  const pk = rise(t, a + 1.0, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={MYB2S.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 350, width: 850, height: ph, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: pk, transform: `translateY(${(1 - pk) * 22}px)`}}>
        <Img src={staticFile(MYB2S.plate)} style={{width: 850, height: ph, transformOrigin: '20% 40%', transform: `scale(${1 + 0.05 * prog(lt, 1, b - a, CAMERA)})`}} />
      </div>
      <Src text={MYB2S.plateSrc} top={350 + ph + 12} o={pk} />
      <div style={{position: 'absolute', left: 64, top: 720, width: 850}}>
        <Reveal text={MYB2S.line1} k={wordsK(lt, 0.4, MYB2S.line1, 3.2)} hot={['60,000']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '60px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 940, width: 850}}>
        <Reveal text={MYB2S.line2} k={wordsK(lt, 4.4, MYB2S.line2, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: '52px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <Cite text={SRC.myb2s} top={1080} o={rise(t, a + 1.4)} />
    </div>
  );
};
