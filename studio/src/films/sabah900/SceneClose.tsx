import React from 'react';
import {C} from '../../lib/theme';
import {drift} from '../../lib/motion';
import {ASK} from './data';
import {Kicker, Say, env, wordsK} from '../pa/ui';

// Close: the premise first, then the question.
export const CloseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text="SEBELUM HUJUNG TAHUN" t={t} s={a} />
      <Say text={ASK.premise} top={420} k={wordsK(lt, 0.3, ASK.premise, 4.6)} size={56} weight={800} color={C.mid} />
      <Say text={ASK.line} top={800} k={wordsK(lt, 3.4, ASK.line, 3.6)} size={88} weight={800} hot={ASK.hot} />
    </div>
  );
};
