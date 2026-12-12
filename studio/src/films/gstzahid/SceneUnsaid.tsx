import React from 'react';
import {C} from '../../lib/theme';
import {drift} from '../../lib/motion';
import {UNSAID} from './data';
import {Kicker, Say, env, rise, wordsK} from '../pa/ui';

const TOPS = [560, 800, 1040];
const AT = [0.4, 2.4, 4.2];
export const UnsaidScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={UNSAID.kicker} t={t} s={a} />
      {UNSAID.lines.map((l, i) => (
        <React.Fragment key={l}>
          <div style={{position: 'absolute', left: 64, top: TOPS[i] - 22, width: 850 * rise(t, a + AT[i], 0.6), height: 4, background: C.line}} />
          <Say text={l} top={TOPS[i]} k={wordsK(lt, AT[i] + 0.2, l, 3.2)} size={56} weight={800} hot={i < 2 ? [UNSAID.hot] : undefined} color={i === 2 ? 'rgba(242,241,236,0.8)' : C.ink} />
        </React.Fragment>
      ))}
    </div>
  );
};
