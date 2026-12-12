import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {HOOK} from './data';
import {Chip} from './Parts';
import {Credit, DriftPhoto, Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Hook: Zahid at the MCA assembly, his sentence word by word, the Sinar Harian headline as the small artifact.
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k = prog(lt, 0, b - a);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <DriftPhoto file="gstfokus/sinar_photo.jpg" top={370} w={850} h={430} o={rise(t, a + 0.2, 0.5)} k={k} origin="58% 40%" from={1.02} to={1.2} />
      <Credit top={815} o={rise(t, a + 0.6)} text={HOOK.photoCredit} />
      <div style={{position: 'absolute', left: 64, top: 870, width: 850}}>
        <Reveal text={HOOK.quote} k={wordsK(lt, 0.5, HOOK.quote, 3.2)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '68px', letterSpacing: -1.5, color: C.ink}} />
      </div>
      <Chip text={HOOK.chip} top={1155} o={rise(t, a + 4.9, 0.4)} />
      <div style={{position: 'absolute', left: 64, top: 1210, width: 850}}>
        <Reveal text={HOOK.under} k={wordsK(lt, 4.6, HOOK.under, 3.4)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: '45px', letterSpacing: -0.5, color: C.mid}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1325, width: 560, opacity: rise(t, a + 3.0, 0.5), transform: `translateY(${(1 - rise(t, a + 3.0, 0.5)) * 20}px)`, boxShadow: '0 20px 40px rgba(0,0,0,0.55)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
        <Img src={staticFile('gstfokus/sinar_head2.png')} style={{width: 560, height: 153, display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1495, width: 850, opacity: rise(t, a + 3.4), fontFamily: MONO, fontSize: 22, lineHeight: '30px', letterSpacing: 1.5, color: C.mid}}>{HOOK.plateCredit}</div>
    </div>
  );
};
