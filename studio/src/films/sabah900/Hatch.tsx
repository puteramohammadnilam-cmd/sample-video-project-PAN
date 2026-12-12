import React from 'react';
import {BRAND} from '../../lib/theme';

/** Waiting money: amber hatch that marches slowly (literal: not here yet). */
export const hatchStyle = (t: number): React.CSSProperties => ({
  backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,176,0,0.9) 0px, rgba(255,176,0,0.9) 9px, rgba(255,176,0,0.14) 9px, rgba(255,176,0,0.14) 22px)',
  backgroundSize: '31px 31px',
  backgroundPosition: `${(t * 9) % 31}px 0px`,
  border: `4px solid ${BRAND.accent}`,
  boxSizing: 'border-box',
});
