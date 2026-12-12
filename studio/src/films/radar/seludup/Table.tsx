// ILUSTRASI: ink drawing of an inspection table with 5 bags and 1 box (the count Khaled Nordin gave). No contents drawn, no weight,
// no label on any bag. Amber hang tags light one by one (`lit` = how many, 0..6). Used live in the hero and as the static cover plate.
import React from 'react';

export const INKC = '#F2F0E8';
export const AMB = '#FFB000';
const BG = '#070707';
const SW = 3;
export const TABLE_W = 900;
export const TABLE_H = 470;

type Item = {x: number; y: number}; // hang-tag anchor
/** Tag anchors in drawing space, in the order they light. */
export const TAGS: Item[] = [
  {x: 150, y: 222},
  {x: 318, y: 162},
  {x: 448, y: 192},
  {x: 590, y: 205},
  {x: 724, y: 196},
  {x: 800, y: 258},
];

const Tag: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g opacity={k} transform={`translate(${x} ${y - (1 - k) * 12})`}>
    <path d="M0 0 L16 -10 L44 -10 L44 14 L16 14 Z" fill={AMB} stroke={BG} strokeWidth={2} />
    <circle cx={10} cy={2} r={3} fill={BG} />
    <rect x={24} y={-4} width={14} height={4} fill={BG} />
    <rect x={24} y={4} width={14} height={4} fill={BG} />
  </g>
);

const st = {fill: BG, stroke: INKC, strokeWidth: SW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const ln = {fill: 'none', stroke: INKC, strokeWidth: SW, strokeLinecap: 'round' as const};

export const BAG_VIEW = '70 140 770 200'; // the six items and their tags, no table
export const TABLE_VIEW = '70 140 760 245'; // table top cropped tight, so the bags read big at phone size

const Bags: React.FC<{lit: number}> = ({lit}) => (
  <>
    {/* 1 duffel */}
    <g>
      <path d="M96 304 Q92 238 120 232 L214 232 Q244 238 240 304 Z" {...st} />
      <path d="M126 232 Q168 196 210 232" {...ln} />
      <path d="M96 276 L240 276" {...ln} strokeWidth={1.8} opacity={0.6} />
      <path d="M168 232 L168 276" {...ln} strokeWidth={1.8} opacity={0.6} />
    </g>
    {/* 2 hard suitcase */}
    <g>
      <rect x={268} y={178} width={102} height={126} rx={12} {...st} />
      <path d="M298 178 L298 160 L340 160 L340 178" {...ln} />
      <path d="M296 192 L296 292 M342 192 L342 292" {...ln} strokeWidth={1.8} opacity={0.6} />
      <path d="M278 304 L278 312 M360 304 L360 312" {...ln} />
    </g>
    {/* 3 backpack */}
    <g>
      <path d="M396 304 L396 226 Q396 196 430 196 L470 196 Q504 196 504 226 L504 304 Z" {...st} />
      <path d="M418 196 Q450 170 482 196" {...ln} />
      <rect x={418} y={254} width={64} height={38} rx={8} {...st} strokeWidth={2} />
      <path d="M418 268 L482 268" {...ln} strokeWidth={1.8} opacity={0.6} />
    </g>
    {/* 4 long duffel */}
    <g>
      <path d="M530 306 Q524 244 556 238 L660 238 Q692 244 686 306 Z" {...st} />
      <path d="M566 238 Q608 204 650 238" {...ln} />
      <path d="M530 280 L686 280" {...ln} strokeWidth={1.8} opacity={0.6} />
      <path d="M608 238 L608 280" {...ln} strokeWidth={1.8} opacity={0.6} />
    </g>
    {/* 5 tote */}
    <g>
      <path d="M706 304 L698 226 L774 226 L766 304 Z" {...st} />
      <path d="M716 226 Q736 188 756 226" {...ln} />
      <path d="M702 262 L770 262" {...ln} strokeWidth={1.8} opacity={0.6} />
    </g>
    {/* 6 box, front of the table */}
    <g>
      <path d="M740 338 L740 288 L810 288 L810 338 Z" {...st} />
      <path d="M740 288 L758 272 L828 272 L810 288" {...st} />
      <path d="M810 288 L828 272 L828 322 L810 338" {...st} />
      <path d="M775 288 L775 338" {...ln} strokeWidth={1.8} opacity={0.6} />
    </g>

    {TAGS.map((p, i) => (
      <Tag key={i} x={p.x} y={p.y} k={Math.max(0, Math.min(1, lit - i))} />
    ))}
  </>
);

/** The six items alone on a ground line (the custody rail slides this cluster down). */
export const BagCluster: React.FC<{width: number; lit?: number}> = ({width, lit = 6}) => {
  const [, , vw, vh] = BAG_VIEW.split(' ').map(Number);
  return (
    <svg viewBox={BAG_VIEW} width={width} height={(width * vh) / vw} style={{display: 'block', overflow: 'visible'}}>
      <Bags lit={lit} />
      <path d="M70 316 L840 316" {...ln} strokeWidth={2} opacity={0.5} />
    </svg>
  );
};

export const Table: React.FC<{lit: number; width?: number; full?: boolean}> = ({lit, width = 920, full = false}) => {
  const view = full ? `0 0 ${TABLE_W} ${TABLE_H}` : TABLE_VIEW;
  const [, , vw, vh] = view.split(' ').map(Number);
  return (
    <svg viewBox={view} width={width} height={(width * vh) / vw} style={{display: 'block', overflow: 'hidden'}}>
      {/* legs (back first) */}
      <path d="M150 262 L150 352 M750 262 L750 352" {...ln} strokeWidth={SW - 1} opacity={0.6} />
      <path d="M70 352 L70 450 M830 352 L830 450" {...ln} />
      <path d="M120 262 L780 262 L860 352 L40 352 Z" {...st} />
      <path d="M40 352 L860 352 L860 372 L40 372 Z" {...st} />
      <path d="M44 316 L856 316" {...ln} strokeWidth={1.5} opacity={0.25} />
      <Bags lit={lit} />
    </svg>
  );
};
