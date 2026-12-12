import React from 'react';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {FollowCard} from '../../components/silent/Follow';
import {CREDITS} from './data';
import {rise} from '../pa/ui';

// End card, held to the very last frame (the engine's own credits line fades out before the end). Same layout as the engine's credits + follow card.
export const CreditsScene: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', left: 72, top: 330, width: W - 144, display: 'flex', flexDirection: 'column', gap: 18, opacity: rise(t, a, 0.4)}}>
      <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 30, lineHeight: 1.5, letterSpacing: 0.5, color: C.ink}}>{CREDITS}</div>
      <FollowCard t={lt} />
    </div>
  );
};
