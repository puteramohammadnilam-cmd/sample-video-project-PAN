import React from 'react';
import {C} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';

type Props = {
  count: number; // number of blocks to draw
  fill: number; // 0..1 how many are revealed
  cols: number;
  cell: number;
  gap?: number;
  color: string;
  x: number;
  y: number; // bottom edge; blocks stack upward
  title: string;
  value: string;
  note?: string;
  titleColor?: string;
  opacity?: number;
};

/** A bar built from countable cells: "1 block = N things". Stacks bottom-up, row by row. */
export const UnitBlocks: React.FC<Props> = ({count, fill, cols, cell, gap = 3, color, x, y, title, value, note, titleColor = C.ink, opacity = 1}) => {
  const shown = Math.round(count * fill);
  const rows = Math.ceil(count / cols);
  const step = cell + gap;
  return (
    <div style={{position: 'absolute', left: x, top: 0, opacity}}>
      <svg width={cols * step} height={y + 4} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {Array.from({length: shown}, (_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          return <rect key={i} x={c * step} y={y - (r + 1) * step} width={cell} height={cell} fill={color} />;
        })}
        {Array.from({length: count - shown}, (_, j) => {
          const i = shown + j;
          const r = Math.floor(i / cols);
          const c = i % cols;
          return <rect key={`o${i}`} x={c * step + 0.5} y={y - (r + 1) * step + 0.5} width={cell - 1} height={cell - 1} fill="none" stroke={C.line} strokeWidth={1} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, top: y + 26, width: Math.max(cols * step, 260)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: titleColor}}>{title}</div>
        <div style={{fontFamily: MONO, fontSize: 30, color: C.ink, marginTop: 6}}>{value}</div>
        {note ? <div style={{fontFamily: MONO, fontSize: 19, lineHeight: 1.45, color: C.mid, marginTop: 6, whiteSpace: 'pre-line'}}>{note}</div> : null}
      </div>
      <div style={{position: 'absolute', left: 0, top: y - rows * step - 4}} />
    </div>
  );
};
