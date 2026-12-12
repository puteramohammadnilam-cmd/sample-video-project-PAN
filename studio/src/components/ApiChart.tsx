import React from 'react';
import {C, W} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';

export type Station = {name: string; value: number; time: string};
export type Band = {from: number; to: number; label: string};

type Props = {
  top: number;
  height: number;
  max: number;
  bands: Band[];
  stations: Station[];
  grow: number; // 0..1 bars rise
  focus: number; // 0..1 dims every station except the first
  threshold?: {value: number; label: string; o: number};
  accent: string;
  opacity: number;
};

const LEFT = 250;
const RIGHT = W - 80;

/** Air Pollutant Index: official bands on a scale, one bar per station, optional rule line. */
export const ApiChart: React.FC<Props> = ({top, height, max, bands, stations, grow, focus, threshold, accent, opacity}) => {
  const y = (v: number) => top + height - (v / max) * height;
  const slot = (RIGHT - LEFT) / stations.length;
  const barW = Math.min(90, slot * 0.62);
  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        {bands.map((b, i) => (
          <g key={b.label}>
            <rect x={LEFT - 22} y={y(Math.min(b.to, max))} width={10} height={y(b.from) - y(Math.min(b.to, max))} fill={C.ink} opacity={0.12 + i * 0.14} />
            <line x1={LEFT - 22} x2={RIGHT} y1={y(b.from)} y2={y(b.from)} stroke={C.line} strokeWidth={1} />
          </g>
        ))}
        {stations.map((s, i) => {
          const h = (s.value / max) * height * grow;
          const isFirst = i === 0;
          const o = isFirst ? 1 : 1 - focus * 0.7;
          const x = LEFT + slot * i + (slot - barW) / 2;
          const rows = Math.floor(h / 6);
          return (
            <g key={s.name} opacity={o}>
              {Array.from({length: rows}, (_, r) => (
                <rect key={r} x={x} y={top + height - (r + 1) * 6} width={barW} height={4} fill={isFirst ? accent : C.mid} />
              ))}
            </g>
          );
        })}
        {threshold && threshold.o > 0 ? (
          <g opacity={threshold.o}>
            <line x1={LEFT - 22} x2={RIGHT} y1={y(threshold.value)} y2={y(threshold.value)} stroke={C.ink} strokeWidth={2} strokeDasharray="10 8" />
          </g>
        ) : null}
      </svg>
      {bands.map((b) => (
        <div key={b.label} style={{position: 'absolute', left: 40, width: LEFT - 74, top: y((b.from + Math.min(b.to, max)) / 2) - 26, textAlign: 'right', fontFamily: MONO, fontSize: 17, lineHeight: 1.3, color: C.mid}}>
          <div style={{color: C.ink}}>{b.label}</div>
          <div>{b.to > max ? `${b.from}+` : `${b.from} hingga ${b.to}`}</div>
        </div>
      ))}
      {threshold && threshold.o > 0 ? (
        <div style={{position: 'absolute', left: LEFT, top: y(threshold.value) - 40, fontFamily: MONO, fontSize: 19, color: C.ink, opacity: threshold.o}}>{threshold.label}</div>
      ) : null}
      {stations.map((s, i) => {
        const x = LEFT + slot * i + (slot - barW) / 2;
        const o = (i === 0 ? 1 : 1 - focus * 0.7) * Math.min(1, grow * 1.5);
        return (
          <div key={s.name} style={{position: 'absolute', left: x - 20, width: barW + 40, top: top + height + 16, textAlign: 'center', opacity: o}}>
            <div style={{fontFamily: MONO, fontSize: 30, color: i === 0 ? accent : C.ink}}>{Math.round(s.value * Math.min(1, grow * 1.1))}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 20, color: C.ink, marginTop: 4}}>{s.name}</div>
          </div>
        );
      })}
    </div>
  );
};
