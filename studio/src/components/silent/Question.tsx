import React from 'react';
import {Easing, interpolate} from 'remotion';
import {BRAND, W} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Giant outlined question mark behind a closing question (viz "question"). */
export const Question: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const k = interpolate(frame, [at(id, 0.1), at(id, 0.1) + 0.4 * fps], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
  const pulse = 1 + 0.02 * Math.sin(((frame - at(id)) / fps) * Math.PI * 2);
  return (
    <div style={{position: 'absolute', left: 0, width: W, top: 380, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 1100, lineHeight: 1, color: 'transparent', WebkitTextStroke: `4px ${BRAND.accent}`, opacity: 0.35 * k, transform: `scale(${(0.7 + 0.3 * k) * pulse})`}}>?</div>
  );
};
