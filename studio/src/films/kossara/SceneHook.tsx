import React from 'react';
import {prog} from '../../lib/motion';
import {HOOK, HOOK_CLIP_END, HOOK_WORDS} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {BOX, ClipBox, Karaoke} from './ClipBox';

// Hook: a viewer question first, then the MB's own words (real clip, face on) with karaoke.
// Local timeline (s after line start): question 0.2 to 1.7, statement 1.6 to 6.0, clip 0 to 9.5, held to 11.
const CLIP_TOP = 840;
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const dr = prog(lt, 0, 11);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-dr * 10}px)`}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <Say text={HOOK.q} top={330} k={wordsK(lt, 0.1, HOOK.q, 6)} size={64} weight={800} hot={HOOK.hotQ} />
      <Say text={HOOK.a} top={500} k={wordsK(lt, 1.5, HOOK.a, 3.2)} size={52} weight={800} hot={HOOK.hotA} o={rise(t, a + 1.5, 0.3)} />
      <ClipBox file={HOOK.file} t={t} a={a} top={CLIP_TOP} who={HOOK.who} />
      <Karaoke words={HOOK_WORDS} end={HOOK_CLIP_END} lt={lt} top={CLIP_TOP + BOX.h + 30} />
      <Src text={HOOK.src} top={CLIP_TOP + BOX.h + 165} o={rise(t, a + 0.8)} />
    </div>
  );
};
