import React from 'react';
import {AMBER} from '../ui';

const INK = '#F2F0E8';
/** One glyph, drawn twice: the body, and (dark, offset, blurred) its shadow on the ground. */
const Glyph: React.FC<{size: number; spin: number; shadow?: boolean}> = ({size, spin, shadow}) => {
  const body = shadow ? '#000' : INK;
  const edge = shadow ? 'none' : '#050505';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <rect x={31} y={38} width={2.4} height={20} fill={body} stroke={edge} strokeWidth={0.8} />
      <rect x={27.5} y={54} width={9} height={2.2} fill={body} stroke={edge} strokeWidth={0.6} />
      <ellipse cx={32} cy={30} rx={7.5} ry={13} fill={body} stroke={edge} strokeWidth={1.2} />
      {shadow ? <circle cx={32} cy={30} r={26} fill="#000" opacity={0.35} /> : <circle cx={32} cy={30} r={26} fill={INK} opacity={0.1} />}
      <g transform={`rotate(${spin} 32 30)`} opacity={shadow ? 0.9 : 0.85}>
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1={32} y1={30} x2={32} y2={4} stroke={body} strokeWidth={shadow ? 2.4 : 2} strokeLinecap="round" transform={`rotate(${a} 32 30)`} />
        ))}
      </g>
      {shadow ? null : <circle cx={32} cy={30} r={2.4} fill={AMBER} />}
    </svg>
  );
};

/** Top-view helicopter glyph (Bomba AW139, an icon, not a drawing of the real one) pointing along `head` degrees, rotor spinning, shadow on the ground. */
export const Heli: React.FC<{x: number; y: number; head: number; k: number; frame: number; size?: number}> = ({x, y, head, k, frame, size = 270}) => {
  const spin = frame * 53;
  const box: React.CSSProperties = {position: 'absolute', width: size, height: size, opacity: k};
  return (
    <>
      <div style={{...box, left: x - size / 2 + size * 0.09, top: y - size / 2 + size * 0.14, transform: `rotate(${head}deg)`, filter: 'blur(7px)', opacity: k * 0.55}}>
        <Glyph size={size} spin={spin} shadow />
      </div>
      <div style={{...box, left: x - size / 2, top: y - size / 2, transform: `rotate(${head}deg)`}}>
        <Glyph size={size} spin={spin} />
      </div>
    </>
  );
};
