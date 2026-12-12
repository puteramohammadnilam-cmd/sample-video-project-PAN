import React from 'react';
import {prog} from '../../lib/motion';
import {HOOK, HOOK_CLIP_END, HOOK_WORDS} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {ClipBox} from './ClipBox';

// Hook: the MB's own words (real clip, face, left half) with karaoke. Line A at 0.3, line B at 3.2 while the clip still runs (7.9 s).
const CLIP = {x0: 0, y0: 0, x1: 866, y1: 780};
export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const dr = prog(lt, 0, 11);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-dr * 10}px)`}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <Say text={HOOK.a} top={330} k={wordsK(lt, 0.3, HOOK.a, 3.2)} size={56} weight={800} hot={HOOK.hotA} />
      <Say text={HOOK.b} top={565} k={wordsK(lt, 3.6, HOOK.b, 3.2)} size={50} weight={800} hot={HOOK.hotB} o={rise(t, a + 3.6, 0.3)} />
      <ClipBox file={HOOK.file} endImg="usahawan/clip_end.jpg" crop={CLIP} t={t} a={a + 0.2} len={HOOK_CLIP_END} top={745} w={740} words={HOOK_WORDS} lt={lt - 0.2} />
      <Src text={HOOK.who + '. ' + HOOK.src} top={1440} o={rise(t, a + 0.8)} />
    </div>
  );
};
