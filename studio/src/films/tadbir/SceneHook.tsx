import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {HOOK} from './data';
import {ClipBox} from './ClipBox';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// H: hook line readable from 0.5 s, then the real Menteri Besar clip with karaoke words.
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 318, width: 850}}>
        <Reveal text={HOOK.line} k={wordsK(lt, 0.5, HOOK.line, 5)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: '66px', letterSpacing: -1, color: C.ink}} />
      </div>
      <ClipBox clip={HOOK.clip} t={t} a={a} top={640} karaokeTop={1130} />
      <Src text={HOOK.clip.src} top={1330} o={rise(lt, 1.2)} />
    </div>
  );
};
