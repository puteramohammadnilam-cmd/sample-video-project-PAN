import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {AMBER, GREY} from '../waze/VizA';

// Backdrop for FOKUS AFA: real photos (a TNB meter, Hezery99, public domain; a TNB substation, Wiki Farazi, CC0) in slow continuous
// motion under every beat, and the hero device: the household AFA rate for each month of 2026 as real bars (Energy Commission and
// Single Buyer figures), the November cost behind the 3.60 sen, and the Dec to Feb outlook band. It stays on screen across A05 to A07.

const IMG_W = 2934; // plates resized to 2200 px tall (public/afa/plate_*.jpg)
const IMG_H = 2200;

type Seg = {from: string; src: string; f0: [number, number]; f1: [number, number]; s0: number; s1: number};
const SEGS: Seg[] = [
  {from: 'A01', src: 'afa/plate_meter.jpg', f0: [1500, 1100], f1: [1700, 1150], s0: 0.9, s1: 1.05},
  {from: 'A03', src: 'afa/plate_meter.jpg', f0: [1740, 1170], f1: [1740, 1170], s0: 1.4, s1: 1.7}, // into the meter's kWh display
  {from: 'A05', src: 'afa/plate_substation.jpg', f0: [1800, 1100], f1: [2100, 1050], s0: 0.9, s1: 1.0},
  {from: 'A08', src: 'afa/plate_meter.jpg', f0: [1300, 1000], f1: [1600, 1100], s0: 0.95, s1: 1.05},
  {from: 'A10', src: 'afa/plate_substation.jpg', f0: [2100, 1000], f1: [1700, 1150], s0: 0.92, s1: 1.02},
  {from: 'A12', src: 'afa/plate_meter.jpg', f0: [1740, 1170], f1: [1740, 1170], s0: 1.2, s1: 1.35},
];
const FADE_S = 0.6;

export const PlateAfa: React.FC = () => {
  const {frame, fps, at, slots} = useBeat();
  const t = frame / fps;
  const fin = slots[slots.length - 1].end / fps;
  const starts = SEGS.map((s, i) => (i === 0 ? 0 : at(s.from) / fps));
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
      {SEGS.map((s, i) => {
        const a = starts[i];
        const b = i + 1 < SEGS.length ? starts[i + 1] : fin;
        const o = (i === 0 ? 1 : prog(t, a - FADE_S / 2, a + FADE_S / 2)) * (i + 1 < SEGS.length ? 1 - prog(t, b - FADE_S / 2, b + FADE_S / 2) : 1);
        if (o <= 0) return null;
        const k = prog(t, a - FADE_S, b + FADE_S, CAMERA);
        const fx = s.f0[0] + (s.f1[0] - s.f0[0]) * k;
        const fy = s.f0[1] + (s.f1[1] - s.f0[1]) * k;
        const sc = s.s0 + (s.s1 - s.s0) * k;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: o}}>
            <Img src={staticFile(s.src)} style={{position: 'absolute', left: W / 2 - fx * sc, top: 960 - fy * sc, width: IMG_W * sc, height: IMG_H * sc, filter: 'grayscale(1) contrast(1.12) brightness(0.86)'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.74)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.85) 0px, rgba(5,5,5,0.55) 560px, rgba(5,5,5,0.1) 760px, rgba(5,5,5,0.1) 1480px, rgba(5,5,5,0.7) 1700px)'}} />
      <AfaChart />
    </div>
  );
};

// ---------- the AFA chart: sen per kWh, households, 2026 (14 slots: Jan 2026 to Feb 2027), kept left of the TikTok rail ----------
type Month = {m: string; v: number | null};
/** Jan to Sep: Energy Commission notices as reported by paultan.org; Oct and Nov: the Energy Commission's own notices (RM0.0361, RM0.0360). */
const AFA: Month[] = [
  {m: 'JAN', v: -4.99},
  {m: 'FEB', v: -2.77},
  {m: 'MAC', v: -2.15},
  {m: 'APR', v: -0.47},
  {m: 'MEI', v: 1.38},
  {m: 'JUN', v: 2.59},
  {m: 'JUL', v: 3.59},
  {m: 'OGO', v: 3.8},
  {m: 'SEP', v: 3.67},
  {m: 'OKT', v: 3.61},
  {m: 'NOV', v: 3.6},
  {m: 'DIS', v: null},
  {m: 'JAN', v: null},
  {m: 'FEB', v: null},
];
const NOV_COST = 5.47; // Single Buyer: November surcharge equivalent to 5.47 sen/kWh, 1.87 sen of it covered by July's ECTUA savings
/** TNB's three-month outlook, updated 30 Oct (paultan.org, 2 Nov; Single Buyer gives the same 6.23 to 7.98 range): an estimate, not a set rate. */
const OUTLOOK: {i: number; v: number}[] = [
  {i: 11, v: 7.98},
  {i: 12, v: 6.23},
  {i: 13, v: 6.27},
];
const CX0 = 150;
const CX1 = 900;
const SLOT = (CX1 - CX0) / AFA.length;
const BAR = 32;
const ZERO = 1130;
const PXS = 46; // px per sen
const yOf = (v: number): number => ZERO - v * PXS;

const Tag: React.FC<{x: number; y: number; text: string; k: number; color?: string; align?: 'left' | 'center' | 'right'; size?: number}> = ({x, y, text, k, color = AMBER, align = 'center', size = 24}) => (
  <div style={{position: 'absolute', left: align === 'left' ? x : align === 'center' ? x - 200 : x - 400, top: y, width: align === 'center' ? 400 : 400, textAlign: align, fontFamily: MONO, fontWeight: 800, fontSize: size, letterSpacing: 1, color, opacity: k, whiteSpace: 'nowrap'}}>{text}</div>
);

const AfaChart: React.FC = () => {
  const {frame, fps, at, end} = useBeat();
  const t = frame / fps;
  const s6 = at('A05') / fps; // bars
  const s7 = at('A06') / fps; // November's real cost
  const s8 = at('A07') / fps; // outlook
  const e8 = end('A07') / fps;
  const vis = prog(t, s6 + 0.3, s6 + 0.8) * (1 - prog(t, e8 - 0.35, e8));
  if (vis <= 0) return null;
  const cost = prog(t, s7 + 1.0, s7 + 2.4, CAMERA);
  const xs = (i: number): number => CX0 + i * SLOT + SLOT / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <div style={{position: 'absolute', left: 0, top: 680, width: W, height: 820, background: 'rgba(5,5,5,0.55)'}} />
      {/* axis: zero line and sen ticks */}
      <div style={{position: 'absolute', left: CX0, top: ZERO - 1, width: CX1 - CX0, height: 2, background: C.ink, opacity: 0.6}} />
      {[-4, 4, 8].map((v) => (
        <React.Fragment key={v}>
          <div style={{position: 'absolute', left: CX0, top: yOf(v), width: CX1 - CX0, height: 1, background: C.dim, opacity: 0.6}} />
          <div style={{position: 'absolute', left: 60, top: yOf(v) - 14, width: 80, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: GREY}}>{v > 0 ? `+${v}` : v}</div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 60, top: ZERO - 14, width: 80, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.ink}}>0</div>
      <div style={{position: 'absolute', left: 72, top: 700, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.ink}}>SEN SETIAP KWJ, RUMAH</div>
      <div style={{position: 'absolute', left: CX0 + 8, top: yOf(7.4), fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: AMBER, opacity: prog(t, s6 + 2.6, s6 + 3.0)}}>SURCAJ</div>
      <div style={{position: 'absolute', left: CX0 + 4 * SLOT + 8, top: yOf(-3.6), fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: C.ink, opacity: prog(t, s6 + 1.4, s6 + 1.8)}}>REBAT</div>
      {/* month labels, with the year under each January */}
      {AFA.map((d, i) => (
        <div key={i} style={{position: 'absolute', left: xs(i) - SLOT / 2, top: 1404, width: SLOT, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: d.v === null ? GREY : C.ink}}>{d.m}</div>
      ))}
      <div style={{position: 'absolute', left: xs(0) - SLOT / 2, top: 1432, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: GREY}}>2026</div>
      <div style={{position: 'absolute', left: xs(12) - SLOT / 2, top: 1432, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: GREY}}>2027</div>
      {/* A06: the bars, January to November, grown in order */}
      {AFA.map((d, i) => {
        if (d.v === null) return null;
        const k = prog(t, s6 + 0.9 + i * 0.22, s6 + 1.3 + i * 0.22, ARRIVE);
        const v = d.v * k;
        const top = v >= 0 ? yOf(v) : ZERO;
        return <div key={i} style={{position: 'absolute', left: xs(i) - BAR / 2, top, width: BAR, height: Math.abs(v) * PXS, background: d.v >= 0 ? AMBER : C.ink}} />;
      })}
      <Tag x={xs(0)} y={yOf(-4.99) + 8} text="-4.99" k={prog(t, s6 + 1.4, s6 + 1.8)} color={C.ink} />
      <Tag x={xs(10)} y={yOf(3.6) - 34} text="3.60" k={prog(t, s6 + 3.4, s6 + 3.8) * (1 - cost)} />
      {/* A07: what November really cost, and the part covered by July's savings */}
      <div style={{position: 'absolute', left: xs(10) - BAR / 2, top: yOf(3.6 + (NOV_COST - 3.6) * cost), width: BAR, height: (NOV_COST - 3.6) * PXS * cost, boxSizing: 'border-box', border: `3px solid ${AMBER}`, backgroundImage: `repeating-linear-gradient(135deg, rgba(255,176,0,0.55) 0 4px, transparent 4px 10px)`}} />
      {/* stacked above the Jul to Oct bars (tops at y 955), right-aligned next to the November bar */}
      <Tag x={xs(10) - 30} y={818} text="5.47 KOS SEBENAR" k={prog(t, s7 + 2.4, s7 + 2.8)} align="right" />
      <Tag x={xs(10) - 30} y={856} text="1.87 DITAMPUNG" k={prog(t, s7 + 3.0, s7 + 3.4)} align="right" color={C.ink} />
      <Tag x={xs(10) - 30} y={894} text="3.60 DIKENAKAN" k={prog(t, s7 + 3.6, s7 + 4.0)} align="right" color={C.ink} />
      {/* A07: the outlook, one dashed bar per month (an estimate, drawn hollow so it never reads as a charged rate) */}
      {OUTLOOK.map((o, j) => {
        const kb = prog(t, s8 + 1.0 + j * 0.3, s8 + 1.6 + j * 0.3, ARRIVE);
        if (kb <= 0) return null;
        return (
          <React.Fragment key={o.i}>
            <div style={{position: 'absolute', left: xs(o.i) - BAR / 2, top: yOf(o.v * kb), width: BAR, height: o.v * kb * PXS, boxSizing: 'border-box', border: `3px dashed ${AMBER}`, background: 'rgba(255,176,0,0.14)'}} />

          </React.Fragment>
        );
      })}
      {/* values over each bar; February's sits one row higher so neighbouring 53 px labels never touch */}
      <Tag x={xs(11)} y={yOf(7.98) - 32} text="7.98" k={prog(t, s8 + 2.0, s8 + 2.4)} size={22} />
      <Tag x={xs(12)} y={yOf(6.23) - 34} text="6.23" k={prog(t, s8 + 2.3, s8 + 2.7)} size={22} />
      <Tag x={xs(13)} y={yOf(6.27) - 64} text="6.27" k={prog(t, s8 + 2.6, s8 + 3.0)} size={22} />
      <Tag x={CX1} y={684} text="UNJURAN, BOLEH BERUBAH" k={prog(t, s8 + 2.8, s8 + 3.2)} color={C.ink} size={22} align="right" />
      <div style={{position: 'absolute', left: 72, top: 1474, width: 860, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', opacity: prog(t, s6 + 0.8, s6 + 1.2)}}>
        {t < s8 ? 'Suruhanjaya Tenaga dan Single Buyer; Jan hingga Sep dilapor paultan.org' : 'Unjuran TNB, dikemas kini 30 Okt (paultan.org); julat sama di laman Single Buyer'}
      </div>
    </div>
  );
};
