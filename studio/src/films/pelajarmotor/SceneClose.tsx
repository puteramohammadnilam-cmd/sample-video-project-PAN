import React from 'react';
import {drift} from '../../lib/motion';
import {ASK} from './data';
import {Cite} from './Parts';
import {Kicker, Say, env, rise, wordsK} from '../pa/ui';

// Close: the premise (with its chip), then the question.
export const CloseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text="SOALAN" t={t} s={a} />
      <Say text={ASK.premise} top={470} k={wordsK(lt, 0.1, ASK.premise, 5)} size={48} weight={800} hot={['belum']} />
      <Cite text={ASK.premiseSrc} top={668} o={rise(t, a + 0.4)} />
      <Say text={ASK.line} top={860} k={wordsK(lt, 1.6, ASK.line, 3.0)} size={88} weight={800} hot={ASK.hot} />
    </div>
  );
};
