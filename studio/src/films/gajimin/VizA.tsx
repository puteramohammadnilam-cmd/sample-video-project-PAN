import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, StampBox, Tag, VIZ, ease, pop} from './style';
import {ClipCard, PhotoCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';

type VizProps = {id: string};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** L02: TIDAK SEMUA stamp under the hook. */
export const NotAll: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return <StampBox frame={frame} fps={fps} at={at(id, 1.4)} text="TIDAK SEMUA" x={W / 2 - 290} y={1180} size={64} />;
};

const DIGIT_H = 210;

/** One odometer column; `v` may run past 9 (e.g. 7 → 10 shows 7, 8, 9, 0). */
const Digit: React.FC<{v: number}> = ({v}) => (
  <div style={{height: DIGIT_H, overflow: 'hidden'}}>
    <div style={{transform: `translateY(${-v * DIGIT_H}px)`}}>
      {Array.from({length: 20}, (_, i) => (
        <div key={i} style={{height: DIGIT_H, lineHeight: `${DIGIT_H}px`}}>{i % 10}</div>
      ))}
    </div>
  </div>
);

/** L03: RM1,700 rolls to RM2,000. */
export const Odometer: React.FC<VizProps> = ({id}) => {
  const {frame, at} = useBeat();
  const roll = ease(frame, at(id, 0.7), at(id, 2.0));
  const thousands = 1 + ease(frame, at(id, 1.4), at(id, 2.0));
  const hundreds = 7 + 3 * roll;
  const locked = frame >= at(id, 2.0);
  const meta = ease(frame, at(id, 2.3), at(id, 2.8));
  const color = locked ? ACCENT : C.ink;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top + 20, display: 'flex', alignItems: 'flex-start', fontFamily: SANS, fontWeight: 800, fontSize: 200, color, fontVariantNumeric: 'tabular-nums', letterSpacing: -4}}>
        <div style={{height: DIGIT_H, lineHeight: `${DIGIT_H}px`, marginRight: 10}}>RM</div>
        <Digit v={thousands} />
        <div style={{height: DIGIT_H, lineHeight: `${DIGIT_H}px`}}>,</div>
        <Digit v={hundreds} />
        <Digit v={0} />
        <Digit v={0} />
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top + 260, opacity: meta, transform: `translateY(${(1 - meta) * 20}px)`, display: 'flex', gap: 18, alignItems: 'center'}}>
        <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 30, padding: '8px 16px'}}>+RM300</div>
        <Tag color={C.ink} size={26}>sebulan · berkuat kuasa Jun 2027</Tag>
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top + 340, opacity: meta}}>
        <Tag size={22}>Sebelum: RM1,700 (sejak 1 Ogos 2025)</Tag>
      </div>
      <ClipCard outlet="Berita Harian" when="9 Okt 2026, 4.03 ptg" headline="Belanjawan 2027: Gaji minimum dinaikkan kepada RM2,000 berkuat kuasa Jun 2027" highlight="RM2,000" k={ease(frame, at(id, 3.0), at(id, 3.5))} x={VIZ.left + 20} y={VIZ.top + 420} w={760} />
    </AbsoluteFill>
  );
};

/** L04: 12 × RM300 → RM3,600 setahun. */
export const Multiply: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const CELL = 58;
  const GAP = 10;
  const result = pop(frame, at(id, 2.3), at(id, 2.3) + 0.3 * fps);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top}}>
        <Tag color={C.ink}>RM300 × 12 bulan</Tag>
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top + 50, display: 'flex', gap: GAP}}>
        {Array.from({length: 12}, (_, i) => {
          const k = pop(frame, at(id, 0.5 + i * 0.12), at(id, 0.5 + i * 0.12) + 0.2 * fps);
          return (
            <div key={i} style={{width: CELL, height: CELL * 1.6, background: ACCENT, transform: `scaleY(${k})`, transformOrigin: '50% 100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, fontFamily: MONO, fontSize: 14, color: C.bg}}>
              {i + 1}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top + 190, transform: `scale(${0.6 + 0.4 * result})`, transformOrigin: '0 50%', opacity: Math.min(1, result * 2)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, color: ACCENT, letterSpacing: -4, lineHeight: 1}}>RM3,600</div>
        <div style={{marginTop: 14}}>
          <Tag color={C.ink} size={28}>setahun · bagi setiap pekerja</Tag>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** One simple person icon. */
const Person: React.FC<{x: number; y: number; k: number; color: string}> = ({x, y, k, color}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <circle cx={0} cy={-26} r={12} fill={color} />
    <rect x={-17} y={-10} width={34} height={36} rx={12} fill={color} />
  </g>
);

/** L05: 40 icons, 1 = 100,000 workers. */
const PM = licenses['anwar_2023-02_dfat.jpg'];
export const WORKERS_START_S = 3.0;
export const WORKERS_TOTAL_S = 5.2;

export const Workers: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const COLS = 10;
  const SP = 80;
  const total = pop(frame, at(id, WORKERS_TOTAL_S), at(id, WORKERS_TOTAL_S) + 0.3 * fps);
  const card = Math.min(ease(frame, at(id, 0.2), at(id, 0.8)), 1 - ease(frame, at(id, 2.6), at(id, 3.0)));
  const gridO = ease(frame, at(id, WORKERS_START_S - 0.2), at(id, WORKERS_START_S));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - card) * -60}px)`, opacity: card}}>
        <PhotoCard src="shared/assets/anwar_2023-02_dfat.jpg" credit={PM.credit} name="Anwar Ibrahim" role="Perdana Menteri merangkap Menteri Kewangan" tag="Bentang Belanjawan 2027" k={card} x={VIZ.left} y={VIZ.top} w={300} ratio={815 / 646} />
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top, opacity: gridO}}>
        <Tag>1 ikon = 100,000 pekerja</Tag>
      </div>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 40}, (_, i) => {
          const k = pop(frame, at(id, WORKERS_START_S + i * 0.04), at(id, WORKERS_START_S + i * 0.04) + 0.18 * fps);
          return <Person key={i} x={VIZ.left + 40 + (i % COLS) * SP} y={VIZ.top + 110 + Math.floor(i / COLS) * 96} k={k} color={C.ink} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top + 500, opacity: Math.min(1, total * 2), transform: `scale(${0.7 + 0.3 * total})`, transformOrigin: '0 50%', display: 'flex', alignItems: 'baseline', gap: 18}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, color: ACCENT, letterSpacing: -2}}>4 juta+</div>
        <Tag color={C.ink} size={26}>pekerja</Tag>
      </div>
    </AbsoluteFill>
  );
};

/** L06: sales axis with the RM50 juta line; everything left of it is exempt. */
export const Exempt: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const x0 = VIZ.left;
  const x1 = VIZ.right;
  const AXIS_MAX = 90; // RM juta shown on the axis
  const xAt = (rm: number) => x0 + ((x1 - x0) * rm) / AXIS_MAX;
  const axisY = 1250;
  const axis = ease(frame, at(id, 0.3), at(id, 0.9));
  const left = ease(frame, at(id, 0.9), at(id, 1.7));
  const right = ease(frame, at(id, 1.5), at(id, 2.1));
  const mark = xAt(50);
  return (
    <AbsoluteFill>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="14" height="14" fill={ACCENT} opacity={0.18} />
            <rect width="5" height="14" fill={ACCENT} opacity={0.7} />
          </pattern>
        </defs>
        <rect x={x0} y={axisY - 230} width={(mark - x0) * left} height={230} fill="url(#hatch)" />
        <rect x={mark} y={axisY - 230} width={(x1 - mark) * right} height={230} fill="none" stroke={C.mid} strokeWidth={2} strokeDasharray="8 6" />
        <line x1={x0} y1={axisY} x2={x0 + (x1 - x0) * axis} y2={axisY} stroke={C.ink} strokeWidth={4} />
        <line x1={mark} y1={axisY - 260} x2={mark} y2={axisY + 20} stroke={ACCENT} strokeWidth={5} opacity={left} />
      </svg>
      <div style={{position: 'absolute', left: mark - 120, top: axisY + 30, width: 240, textAlign: 'center', opacity: left}}>
        <Tag color={ACCENT} size={26}>RM50 juta</Tag>
      </div>
      <div style={{position: 'absolute', left: x0, top: axisY + 30, opacity: axis}}>
        <Tag size={20}>RM0</Tag>
      </div>
      <div style={{position: 'absolute', left: x0, top: axisY + 80, opacity: axis}}>
        <Tag size={20}>Hasil jualan syarikat →</Tag>
      </div>
      <div style={{position: 'absolute', left: x0 + 20, top: axisY - 215, opacity: left}}>
        <Tag color={C.ink} size={24}>PMKS</Tag>
      </div>
      <div style={{position: 'absolute', left: mark + 20, top: axisY - 215, opacity: right, width: x1 - mark - 30}}>
        <Tag color={C.ink} size={22}>Wajib RM2,000</Tag>
      </div>
      <StampBox frame={frame} fps={fps} at={at(id, 2.3)} text="DIKECUALIKAN" x={x0 + 10} y={axisY - 140} size={44} rotate={-4} />
    </AbsoluteFill>
  );
};

/** L07: 10×10 grid, 48.7 cells = PMKS share of all workers. */
export const Share: React.FC<VizProps> = ({id}) => {
  const {frame, at} = useBeat();
  const CELL = 46;
  const GAP = 6;
  const fill = ease(frame, at(id, 0.6), at(id, 2.6));
  const shown = 48.7 * fill;
  const pct = interpolate(fill, [0, 1], [0, 48.7], clamp);
  return (
    <AbsoluteFill>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 100}, (_, i) => {
          const x = VIZ.left + (i % 10) * (CELL + GAP);
          const y = VIZ.top + 40 + Math.floor(i / 10) * (CELL + GAP);
          const part = Math.max(0, Math.min(1, shown - i));
          return (
            <g key={i}>
              <rect x={x + 0.5} y={y + 0.5} width={CELL - 1} height={CELL - 1} fill="none" stroke={C.line} />
              {part > 0 ? <rect x={x} y={y} width={CELL * part} height={CELL} fill={ACCENT} /> : null}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top - 64, display: 'flex', alignItems: 'center', gap: 12, opacity: ease(frame, at(id, 0.2), at(id, 0.6))}}>
        <div style={{width: 14, height: 14, background: ACCENT}} />
        <Tag color={C.ink} size={20}>Data rasmi · Jabatan Perangkaan Malaysia (DOSM)</Tag>
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top}}>
        <Tag>1 petak = 1% semua pekerja</Tag>
      </div>
      <div style={{position: 'absolute', left: VIZ.left + 10 * (CELL + GAP) + 24, top: VIZ.top + 40}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 76, color: ACCENT, letterSpacing: -2}}>{pct.toFixed(1)}%</div>
        <div style={{marginTop: 10, opacity: ease(frame, at(id, 2.4), at(id, 2.9))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink}}>8.09 juta</div>
          <Tag size={20}>pekerja PMKS, 2025</Tag>
        </div>
      </div>
    </AbsoluteFill>
  );
};
