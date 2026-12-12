import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';

// One steel drum of jet fuel, ink-line on black, seen a little from above. 2D SVG (no WebGL).
// `draw` 0..1 draws the outline on; `fill` 0..1 is the fuel level in the cut-away window; `glow` lights the rim amber.
// Box: W x H px, top-left at (0, 0). The drum is a plain object, no brand.

export const BARREL_W = 340;
export const BARREL_H = 470;

const RX = 150; // half width
const RY = 34; // rim ellipse half height
const CX = BARREL_W / 2;
const TOP = 42;
const BOT = BARREL_H - 42;
const HOOPS = [0.34, 0.68];
const WIN = {x: CX + 44, w: 54, top: TOP + 70, bot: BOT - 40};

const arcFront = (y: number, rx = RX, ry = RY): string => `M ${CX - rx} ${y} A ${rx} ${ry} 0 0 0 ${CX + rx} ${y}`;
const arcBack = (y: number, rx = RX, ry = RY): string => `M ${CX - rx} ${y} A ${rx} ${ry} 0 0 1 ${CX + rx} ${y}`;

export const Barrel: React.FC<{draw: number; fill: number; glow?: number; stencil?: string}> = ({draw, fill, glow = 0, stencil = 'JET A-1'}) => {
  const d = Math.max(0, Math.min(1, draw));
  const dash = (k: number) => ({strokeDasharray: 1, strokeDashoffset: 1 - Math.max(0, Math.min(1, (d - k) / (1 - k)))});
  const level = WIN.bot - (WIN.bot - WIN.top) * Math.max(0, Math.min(1, fill));
  const rim = glow > 0 ? BRAND.accent : C.ink;
  return (
    <svg width={BARREL_W} height={BARREL_H} viewBox={`0 0 ${BARREL_W} ${BARREL_H}`} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="drumBody" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0b0b0a" />
          <stop offset="0.28" stopColor="#1d1d1b" />
          <stop offset="0.5" stopColor="#161615" />
          <stop offset="1" stopColor="#090908" />
        </linearGradient>
        <clipPath id="drumWin">
          <rect x={WIN.x} y={WIN.top} width={WIN.w} height={WIN.bot - WIN.top} rx={10} />
        </clipPath>
      </defs>
      {/* contact shadow */}
      <ellipse cx={CX} cy={BOT + 10} rx={RX + 26} ry={RY * 0.8} fill="#000" opacity={0.6 * d} />
      {/* body */}
      <path d={`M ${CX - RX} ${TOP} L ${CX - RX} ${BOT} A ${RX} ${RY} 0 0 0 ${CX + RX} ${BOT} L ${CX + RX} ${TOP} A ${RX} ${RY} 0 0 1 ${CX - RX} ${TOP} Z`} fill="url(#drumBody)" opacity={d} />
      {/* top lid */}
      <ellipse cx={CX} cy={TOP} rx={RX} ry={RY} fill="#121211" opacity={d} />
      <ellipse cx={CX} cy={TOP} rx={RX - 14} ry={RY - 5} fill="none" stroke={C.dim} strokeWidth={2} pathLength={1} style={dash(0.3)} />
      {/* bung */}
      <ellipse cx={CX + 70} cy={TOP - 2} rx={16} ry={5} fill="#1d1d1b" stroke={C.mid} strokeWidth={2} opacity={d} />
      {/* cut-away window with the fuel level */}
      <g opacity={d}>
        <rect x={WIN.x} y={WIN.top} width={WIN.w} height={WIN.bot - WIN.top} rx={10} fill="#050505" />
        <g clipPath="url(#drumWin)">
          <rect x={WIN.x} y={level} width={WIN.w} height={WIN.bot - level} fill={BRAND.accent} opacity={0.85} />
          <rect x={WIN.x} y={level} width={WIN.w} height={4} fill="#fff3cf" opacity={fill > 0.01 ? 0.9 : 0} />
        </g>
        <rect x={WIN.x} y={WIN.top} width={WIN.w} height={WIN.bot - WIN.top} rx={10} fill="none" stroke={C.ink} strokeWidth={2.5} />
      </g>
      {/* stencil */}
      <text x={CX - 52} y={TOP + (BOT - TOP) * 0.52} textAnchor="middle" fontFamily={MONO} fontWeight={500} fontSize={38} letterSpacing={3} fill={C.ink} opacity={0.82 * Math.max(0, (d - 0.6) / 0.4)}>
        {stencil}
      </text>
      {/* hoops */}
      {HOOPS.map((h, i) => {
        const y = TOP + (BOT - TOP) * h;
        return (
          <g key={i}>
            <path d={arcFront(y - 6)} fill="none" stroke={C.ink} strokeWidth={3} pathLength={1} style={dash(0.15 + i * 0.1)} />
            <path d={arcFront(y + 6)} fill="none" stroke={C.mid} strokeWidth={2} pathLength={1} style={dash(0.2 + i * 0.1)} />
          </g>
        );
      })}
      {/* silhouette */}
      <path d={`M ${CX - RX} ${TOP} L ${CX - RX} ${BOT}`} stroke={C.ink} strokeWidth={4} fill="none" pathLength={1} style={dash(0)} />
      <path d={`M ${CX + RX} ${TOP} L ${CX + RX} ${BOT}`} stroke={C.ink} strokeWidth={4} fill="none" pathLength={1} style={dash(0)} />
      <path d={arcFront(BOT)} stroke={C.ink} strokeWidth={4} fill="none" pathLength={1} style={dash(0.05)} />
      <path d={arcFront(TOP)} stroke={rim} strokeWidth={4} fill="none" pathLength={1} style={dash(0.1)} />
      <path d={arcBack(TOP)} stroke={rim} strokeWidth={3} fill="none" pathLength={1} style={dash(0.12)} />
    </svg>
  );
};
