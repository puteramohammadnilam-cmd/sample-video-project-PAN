import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import map from './map.json';

export type Station = {id: string; name: string; state: string; x: number; y: number; api: number; above150_3d: boolean};
export const STATIONS = map.stations as Station[];
export const MAP_W = map.proj.width;
export const MAP_H = map.proj.height;
export const MAP_POS = {x: 72, y: 680} as const; // left of TikTok's right rail, under the text block

export type Dot = {s: Station; color: string; r: number; o: number; ring?: number};
export type Label = {s: Station; text: string; dx: number; dy: number; o: number};

/** Peninsular Malaysia (geoBoundaries ADM1, equirectangular) with optional amber state fills and station dots. */
export const PeninsulaMap: React.FC<{fill?: Record<string, number>; dots?: Dot[]; labels?: Label[]; o?: number}> = ({fill = {}, dots = [], labels = [], o = 1}) => (
  <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: MAP_POS.x, top: MAP_POS.y, opacity: o, overflow: 'visible'}}>
    {Object.entries(map.neighbours).map(([n, d]) => (
      <path key={n} d={d} fill="#0D0D0C" stroke={C.line} strokeWidth={1} />
    ))}
    {Object.entries(map.states).map(([n, d]) => (
      <g key={n}>
        <path d={d} fill="#262624" stroke="#5A5A55" strokeWidth={1.4} />
        {fill[n] ? <path d={d} fill={BRAND.accent} opacity={0.85 * fill[n]} stroke={BRAND.accent} strokeWidth={1.2} /> : null}
      </g>
    ))}
    {dots.map((d) => (
      <g key={d.s.id} opacity={d.o}>
        {d.ring ? <circle cx={d.s.x} cy={d.s.y} r={d.r + 22 * d.ring} fill="none" stroke={d.color} strokeWidth={2} opacity={1 - d.ring} /> : null}
        <circle cx={d.s.x} cy={d.s.y} r={d.r} fill={d.color} stroke={C.bg} strokeWidth={1.5} />
      </g>
    ))}
    {labels.map((l) => (
      <g key={l.s.id} opacity={l.o}>
        <line x1={l.s.x} y1={l.s.y} x2={l.s.x + l.dx} y2={l.s.y + l.dy} stroke={BRAND.accent} strokeWidth={2} />
        <rect x={l.s.x + l.dx - (l.dx < 0 ? 8 + l.text.length * 13.5 : 0)} y={l.s.y + l.dy - 20} width={16 + l.text.length * 13.5} height={36} fill={BRAND.accent} />
        <text x={l.s.x + l.dx + (l.dx < 0 ? -8 : 8)} y={l.s.y + l.dy + 6} textAnchor={l.dx < 0 ? 'end' : 'start'} fill={BRAND.onAccent} fontFamily={MONO} fontSize={22} fontWeight={500}>
          {l.text}
        </text>
      </g>
    ))}
  </svg>
);
