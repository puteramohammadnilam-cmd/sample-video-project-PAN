import React from 'react';
import {drift} from '../../lib/motion';
import {ASK, PREMISE} from './data';
import {Kicker, Say, env, wordsK} from './ui';

// Close: premise line first, then the question (ASK). No "Ikuti kami" here: the engine adds the follow card.
export const CloseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text="FOKUS BELANJAWAN PAHANG 2027" t={t} s={a} />
      <Say text={PREMISE} top={480} k={wordsK(lt, 0.3, PREMISE, 3.6)} size={52} weight={600} />
      <Say text={ASK} top={800} k={wordsK(lt, 5.2, ASK, 3.2)} size={96} weight={800} hot={['RM866.5', 'juta']} />
    </div>
  );
};
