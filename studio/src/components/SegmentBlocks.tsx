import React from 'react';
import {C} from '../lib/theme';

export type Segment = {count: number; color: string; hollow?: boolean};

type Props = {
  segments: Segment[];
  fill: number; // 0..1 of the total, revealed in segment order
  cols: number;
  cell: number;
  gap?: number;
  x: number;
  bottom: number; // stacks upward from here
  opacity?: number;
  placeholder?: number; // draw this many empty outlines when segments are unknown
};

/** One cell per unit, coloured by segment, filled bottom-up. Hollow segments draw outlines (money that is counted but not voted). */
export const SegmentBlocks: React.FC<Props> = ({segments, fill, cols, cell, gap = 3, x, bottom, opacity = 1, placeholder = 0}) => {
  const step = cell + gap;
  const total = segments.reduce((a, s) => a + Math.round(s.count), 0);
  const shown = Math.round(total * fill);
  const cells: React.ReactNode[] = [];
  let i = 0;
  for (const s of segments) {
    for (let k = 0; k < Math.round(s.count); k++, i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const cx = x + c * step;
      const cy = bottom - (r + 1) * step;
      if (i >= shown) {
        cells.push(<rect key={i} x={cx + 0.5} y={cy + 0.5} width={cell - 1} height={cell - 1} fill="none" stroke={C.line} />);
      } else if (s.hollow) {
        cells.push(<rect key={i} x={cx + 1} y={cy + 1} width={cell - 2} height={cell - 2} fill="none" stroke={s.color} strokeWidth={1.5} />);
      } else {
        cells.push(<rect key={i} x={cx} y={cy} width={cell} height={cell} fill={s.color} />);
      }
    }
  }
  for (let k = 0; k < placeholder; k++) {
    const r = Math.floor(k / cols);
    const c = k % cols;
    cells.push(<rect key={`p${k}`} x={x + c * step + 0.5} y={bottom - (r + 1) * step + 0.5} width={cell - 1} height={cell - 1} fill="none" stroke={C.line} strokeDasharray="3 3" />);
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity}}>
      {cells}
    </svg>
  );
};
