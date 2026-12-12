import React from 'react';
import {drift} from '../../lib/motion';
import {ASK} from './data';
import {Kicker, Say, env, wordsK} from '../pa/ui';

// Close: the premise first (on screen already in the scene before), then the question.
export const CloseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text="YANG BELUM DIUMUM" t={t} s={a} />
      <Say text={ASK.premise} top={560} k={1} size={56} weight={800} hot={['belum']} />
      <Say text={ASK.line} top={840} k={wordsK(lt, 0.6, ASK.line, 3.0)} size={88} weight={800} hot={ASK.hot} />
    </div>
  );
};
