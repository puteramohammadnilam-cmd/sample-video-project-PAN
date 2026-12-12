import React from 'react';

// Seven-segment digits like a petrol-pump display. Segments: a top, b top-right, c bottom-right, d bottom, e bottom-left, f top-left, g middle.
const MAP: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcfgd', '-': 'g', ' ': '',
};
const W = 60;
const H = 100;
const T = 11; // segment thickness
const SEGS: Record<string, string> = {
  a: `${T},${T / 2} ${W - T},${T / 2} ${W - T * 1.5},${T * 1.5} ${T * 1.5},${T * 1.5}`,
  d: `${T * 1.5},${H - T * 1.5} ${W - T * 1.5},${H - T * 1.5} ${W - T},${H - T / 2} ${T},${H - T / 2}`,
  g: `${T},${H / 2} ${T * 1.5},${H / 2 - T / 2} ${W - T * 1.5},${H / 2 - T / 2} ${W - T},${H / 2} ${W - T * 1.5},${H / 2 + T / 2} ${T * 1.5},${H / 2 + T / 2}`,
  f: `${T / 2},${T} ${T * 1.5},${T * 1.5} ${T * 1.5},${H / 2 - T / 2} ${T / 2},${H / 2 - T / 4}`,
  b: `${W - T / 2},${T} ${W - T * 1.5},${T * 1.5} ${W - T * 1.5},${H / 2 - T / 2} ${W - T / 2},${H / 2 - T / 4}`,
  e: `${T / 2},${H / 2 + T / 4} ${T * 1.5},${H / 2 + T / 2} ${T * 1.5},${H - T * 1.5} ${T / 2},${H - T}`,
  c: `${W - T / 2},${H / 2 + T / 4} ${W - T * 1.5},${H / 2 + T / 2} ${W - T * 1.5},${H - T * 1.5} ${W - T / 2},${H - T}`,
};

/** A string of 7-segment digits; '.' and ',' attach to the previous digit. Unlit segments stay faintly visible like a real LCD. */
export const Seg7: React.FC<{text: string; h: number; color?: string; off?: string; glow?: boolean}> = ({text, h, color = '#FFB000', off = 'rgba(255,176,0,0.07)', glow = true}) => {
  const cells: {ch: string; dot: boolean; comma: boolean}[] = [];
  for (const ch of text) {
    if ((ch === '.' || ch === ',') && cells.length) cells[cells.length - 1] = {...cells[cells.length - 1], dot: ch === '.', comma: ch === ','};
    else cells.push({ch, dot: false, comma: false});
  }
  const s = h / H;
  const cw = (W + 18) * s;
  return (
    <svg width={cells.length * cw} height={h} viewBox={`0 0 ${cells.length * (W + 18)} ${H}`} style={{display: 'block', overflow: 'visible', filter: glow ? `drop-shadow(0 0 ${6 * s}px ${color})` : undefined}}>
      {cells.map((c, i) => {
        const on = MAP[c.ch] ?? '';
        return (
          <g key={i} transform={`translate(${i * (W + 18)}, 0) skewX(-6)`}>
            {Object.entries(SEGS).map(([k, pts]) => (
              <polygon key={k} points={pts} fill={on.includes(k) ? color : off} />
            ))}
            {c.dot || c.comma ? <rect x={W + 3} y={H - T * 1.4} width={T} height={T} fill={color} /> : null}
            {c.comma ? <rect x={W + 3} y={H - T * 0.4} width={T * 0.6} height={T} fill={color} /> : null}
          </g>
        );
      })}
    </svg>
  );
};

/** Fixed-width money/litre formatting for the displays (leading blanks so digits do not jump around). */
export const pad = (n: number, decimals: number, width: number) => {
  const s = n.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
  const digits = s.replace(/[.,]/g, '').length;
  return ' '.repeat(Math.max(0, width - digits)) + s;
};
