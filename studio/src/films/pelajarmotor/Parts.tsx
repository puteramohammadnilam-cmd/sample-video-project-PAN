import React from 'react';
import {C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';

/** Citation chip (user rule: every claim cites its source). Grey-white, fixed size; `calc` = PAKSI's own maths, outline style. */
export const Cite: React.FC<{text: string; top: number; o: number; left?: number; width?: number; calc?: boolean}> = ({text, top, o, left = 64, width = 850, calc}) => (
  <div style={{position: 'absolute', left, top, width, opacity: o, transform: `translateY(${(1 - o) * 10}px)`}}>
    <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '30px', letterSpacing: 1.2, color: '#d6d3ca', background: calc ? 'transparent' : 'rgba(22,22,21,0.94)', border: calc ? '2px dashed #8C8C88' : `2px solid ${C.dim}`, padding: '3px 12px'}}>{text}</span>
  </div>
);
