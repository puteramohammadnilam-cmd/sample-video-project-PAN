import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../../lib/theme';
import {INK_IDS, InkWorld} from './World';

// Test comp for the 3D sets alone: each set plays for SET_S seconds in script order.
export const SET_S = 6;
export const WORLD_TEST_S = SET_S * INK_IDS.length;
export const WorldTest: React.FC<{fps: number}> = ({fps}) => {
  const t = useCurrentFrame() / fps;
  const i = Math.min(INK_IDS.length - 1, Math.floor(t / SET_S));
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <InkWorld id={INK_IDS[i]} t={t - i * SET_S} />
    </AbsoluteFill>
  );
};
