import React from 'react';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {drift} from '../../lib/motion';
import {FollowCard} from '../../components/silent/Follow';
import {ASK, CREDITS} from './data';
import {Kicker, Say, env, rise, wordsK} from '../pa/ui';

// Premise first, then the question; then the credits and follow card held to the last frame.
export const EndScenes: React.FC<{t: number; q: number; cr: number}> = ({t, q, cr}) => {
  const lt = t - q;
  return (
    <>
      {t >= q - 0.4 && t <= cr + 0.3 ? (
        <div style={{position: 'absolute', inset: 0, opacity: env(t, q, cr), transform: drift(t)}}>
          <Kicker text="SEBELUM TEKS PENUH DISIARKAN" t={t} s={q} />
          <Say text={ASK.premise} top={470} k={wordsK(lt, 0.3, ASK.premise, 3.6)} size={56} weight={800} color={C.mid} />
          <Say text={ASK.line} top={860} k={wordsK(lt, 3.2, ASK.line, 3.6)} size={88} weight={800} hot={ASK.hot} />
        </div>
      ) : null}
      {t >= cr ? (
        <div style={{position: 'absolute', left: 72, top: 330, width: W - 144, display: 'flex', flexDirection: 'column', gap: 18, opacity: rise(t, cr, 0.4)}}>
          <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 30, lineHeight: 1.5, letterSpacing: 0.5, color: C.ink}}>{CREDITS}</div>
          <FollowCard t={t - cr} />
        </div>
      ) : null}
    </>
  );
};
