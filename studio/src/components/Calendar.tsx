import React from 'react';
import {C} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';

export type Mark = {day: number; note?: string; accent?: boolean; o: number}; // day 0 = legend only, no date known

type Props = {
  x: number;
  y: number;
  year: number;
  month: number; // 1..12
  title: string;
  marks: Mark[];
  range?: {from: number; to: number; o: number; label?: string}; // shaded span of days
  accent: string;
  opacity: number;
};

const DAYS = ['I', 'S', 'R', 'K', 'J', 'S', 'A']; // Isnin..Ahad
const CELL = 112;
const GAP = 10;

/** Month grid, Monday first. Marked days get an outline; a range gets a soft fill. */
export const Calendar: React.FC<Props> = ({x, y, year, month, title, marks, range, accent, opacity}) => {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay(); // 0 = Sunday
  const offset = (first + 6) % 7;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const pos = (d: number) => {
    const i = offset + d - 1;
    return {cx: (i % 7) * (CELL + GAP), cy: Math.floor(i / 7) * (CELL + GAP) + 60};
  };
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, marginBottom: 14}}>{title}</div>
      <div style={{position: 'relative'}}>
        {DAYS.map((d, i) => (
          <div key={i} style={{position: 'absolute', left: i * (CELL + GAP) + 8, top: 18, fontFamily: MONO, fontSize: 18, color: C.mid}}>{d}</div>
        ))}
        {Array.from({length: days}, (_, k) => {
          const d = k + 1;
          const {cx, cy} = pos(d);
          const inRange = range && d >= range.from && d <= range.to ? range.o : 0;
          const m = marks.find((mm) => mm.day === d);
          const color = m?.accent ? accent : C.ink;
          return (
            <div key={d} style={{position: 'absolute', left: cx, top: cy, width: CELL, height: CELL, borderRadius: 8, border: `1px solid ${C.line}`, background: `rgba(255,255,255,${0.07 * inRange})`}}>
              <div style={{position: 'absolute', left: 10, top: 8, fontFamily: MONO, fontSize: 20, color: C.mid}}>{d}</div>
              {m ? <div style={{position: 'absolute', inset: -2, borderRadius: 9, border: `2px solid ${color}`, opacity: m.o}} /> : null}
            </div>
          );
        })}
        {marks.filter((m) => m.note).map((m, i) => (
          <div key={`n${m.day}`} style={{position: 'absolute', left: 0, top: 60 + Math.ceil((offset + days) / 7) * (CELL + GAP) + 18 + i * 40, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap', opacity: m.o}}>
            <div style={{width: 22, height: 22, borderRadius: 4, border: `2px solid ${m.accent ? accent : C.ink}`}} />
            <div style={{fontFamily: MONO, fontSize: 21, color: m.accent ? accent : C.ink}}>{m.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
