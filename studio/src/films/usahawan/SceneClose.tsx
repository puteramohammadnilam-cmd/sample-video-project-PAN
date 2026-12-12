import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {CLOSING} from './data';
import {Kicker, Say, env, wordsK} from './ui';

// Close (line Q): the BKJ part is done, then the fixed series line. No part count on screen (user, 19 Nov 2026: "not terikat").
const DONE_TOP = 520;
const LINE_TOP = 760;

/** Amber tick drawn stroke by stroke as the "selesai" line lands. */
const Tick: React.FC<{k: number}> = ({k}) => {
  const len = 90;
  return (
    <svg width={64} height={64} viewBox="0 0 64 64" style={{position: 'absolute', left: 64, top: DONE_TOP + 2}}>
      <path d="M10 34 L26 50 L54 16" fill="none" stroke={BRAND.accent} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
    </svg>
  );
};

export const CloseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const tick = ARRIVE(prog(lt, 0.2, 0.7));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={CLOSING.series} t={t} s={a} />
      <Tick k={tick} />
      <div style={{position: 'absolute', left: 92, top: 0}}>
        <Say text={CLOSING.done} top={DONE_TOP} k={wordsK(lt, 0.3, CLOSING.done, 4)} size={58} weight={800} width={740} hot={CLOSING.doneHot} />
      </div>
      <div style={{position: 'absolute', left: 64, right: 0, top: LINE_TOP - 24, height: 3, background: C.dim, transformOrigin: '0 50%', transform: `scaleX(${ARRIVE(prog(lt, 1.4, 2.0)) * 0.9})`}} />
      <Say text={CLOSING.line} top={LINE_TOP} k={wordsK(lt, 1.8, CLOSING.line, 3.5)} size={88} weight={800} />
    </div>
  );
};
