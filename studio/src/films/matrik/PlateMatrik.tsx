import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {AMBER, GREY} from '../waze/VizA';

// Backdrop for FOKUS Matrikulasi vs STPM: real college photos (Wikimedia Commons) in slow continuous motion under every beat,
// and the hero device, a two-lane route map drawn to scale in months (official durations: Tingkatan 6 1.5 tahun, matrikulasi
// program setahun dua semester), which stays on screen across the 'Dua laluan' chapter while the lines step over it.

const IMG_W = 2934; // plates are resized to 2200 px tall (public/matrik/plate_*.jpg)
const IMG_H = 2200;

type Seg = {from: string; src: string; fx0: number; fx1: number; s0: number; s1: number};
/** One plate per stretch of lines; each pans and pushes slowly from its start to the next stretch. */
const SEGS: Seg[] = [
  {from: 'M01', src: 'matrik/plate_matrik.jpg', fx0: 1500, fx1: 1700, s0: 0.92, s1: 1.0},
  {from: 'M03', src: 'matrik/plate_matrik2.jpg', fx0: 1900, fx1: 1600, s0: 0.9, s1: 0.98},
  {from: 'M05', src: 'matrik/plate_f6.jpg', fx0: 1650, fx1: 1950, s0: 0.92, s1: 1.0},
  {from: 'M07', src: 'matrik/plate_matrik.jpg', fx0: 1200, fx1: 1450, s0: 0.95, s1: 1.04},
  {from: 'M08', src: 'matrik/plate_f6.jpg', fx0: 2100, fx1: 1800, s0: 0.95, s1: 1.02},
  {from: 'M10', src: 'matrik/plate_matrik2.jpg', fx0: 1300, fx1: 1700, s0: 0.92, s1: 1.0},
  {from: 'M12', src: 'matrik/plate_matrik.jpg', fx0: 1600, fx1: 1500, s0: 1.0, s1: 1.05},
];
const FADE_S = 0.6;

export const PlateMatrik: React.FC = () => {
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
        const fx = s.fx0 + (s.fx1 - s.fx0) * k;
        const sc = s.s0 + (s.s1 - s.s0) * k;
        const left = W / 2 - fx * sc;
        const top = 960 - (IMG_H / 2) * sc;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: o}}>
            <Img src={staticFile(s.src)} style={{position: 'absolute', left, top, width: IMG_W * sc, height: IMG_H * sc, filter: 'grayscale(1) contrast(1.12) brightness(0.86)'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.72)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,5,0.85) 0px, rgba(5,5,5,0.55) 560px, rgba(5,5,5,0.1) 760px, rgba(5,5,5,0.1) 1480px, rgba(5,5,5,0.7) 1700px)'}} />
      <RouteMap />
    </div>
  );
};

// ---------- the route map: SPM, then two lanes to scale (40 px per month), kept left of the TikTok rail (x 930) ----------
const X0 = 176;
const PXM = 40;
const L1 = 880; // matrikulasi lane
const L2 = 1150; // Tingkatan 6 lane
const NODE: [number, number] = [96, (L1 + L2) / 2];
const AXIS_Y = 1400;
const xm = (months: number): number => X0 + months * PXM;

const Chip: React.FC<{x: number; y: number; text: string; k: number; solid?: boolean; color?: string; right?: boolean}> = ({x, y, text, k, solid, color = AMBER, right}) => (
  <div
    style={{
      position: 'absolute',
      left: right ? undefined : x,
      right: right ? W - x : undefined,
      top: y,
      fontFamily: MONO,
      fontWeight: 800,
      fontSize: 24,
      letterSpacing: 1.5,
      color: solid ? C.bg : color,
      background: solid ? color : 'rgba(5,5,5,0.85)',
      border: `2px solid ${color}`,
      padding: '4px 12px',
      whiteSpace: 'nowrap',
      opacity: k,
      transform: `scale(${1.25 - 0.25 * k})`,
      transformOrigin: right ? '100% 50%' : '0 50%',
    }}
  >
    {text}
  </div>
);

const SemLabels: React.FC<{y: number; n: number; k: number}> = ({y, n, k}) => (
  <>
    {Array.from({length: n}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: xm(i * 6 + 3) - 60, top: y + 24, width: 120, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: GREY, opacity: prog(k, (i * 6) / (n * 6), (i * 6 + 3) / (n * 6))}}>
        SEM {i + 1}
      </div>
    ))}
  </>
);

const Lane: React.FC<{y: number; months: number; k: number; color: string}> = ({y, months, k, color}) => {
  const xe = xm(months * k);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: y - 7, width: Math.max(0, xe - X0), height: 14, background: color, borderRadius: 7}} />
      {Array.from({length: months / 6 + 1}, (_, i) => {
        const on = months * k >= i * 6 - 0.01;
        return on ? <div key={i} style={{position: 'absolute', left: xm(i * 6) - 13, top: y - 13, width: 26, height: 26, borderRadius: 13, background: C.bg, border: `5px solid ${color}`, boxSizing: 'border-box'}} /> : null;
      })}
      {k > 0 && k < 1 ? <div style={{position: 'absolute', left: xe - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, background: color, boxShadow: `0 0 0 6px rgba(5,5,5,0.9)`}} /> : null}
    </>
  );
};

const RouteMap: React.FC = () => {
  const {frame, fps, at, end} = useBeat();
  const t = frame / fps;
  const s3 = at('M03') / fps;
  const s4 = at('M04') / fps;
  const s5 = at('M05') / fps;
  const s6 = at('M06') / fps;
  const e6 = end('M06') / fps;
  const vis = prog(t, s3 + 0.5, s3 + 1.0) * (1 - prog(t, e6 - 0.35, e6));
  if (vis <= 0) return null;
  const fork = prog(t, s3 + 1.2, s3 + 2.4, CAMERA);
  const k1 = prog(t, s4 + 0.8, s4 + 3.2, CAMERA);
  const k2 = prog(t, s5 + 0.8, s5 + 4.0, CAMERA);
  const retire = 1 - prog(t, s6 + 0.1, s6 + 0.4); // M05's extra chips leave before the allowance chips take their rows
  const gap = prog(t, s5 + 4.2, s5 + 4.7, ARRIVE) * retire;
  const [nx, ny] = NODE;
  const forkPath = (ly: number): string => `M ${nx} ${ny} C ${nx + 50} ${ny}, ${X0 - 50} ${ly}, ${X0} ${ly}`;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <div style={{position: 'absolute', left: 0, top: 740, width: W, height: 760, background: 'rgba(5,5,5,0.55)'}} />
      {/* months axis, to scale */}
      <div style={{position: 'absolute', left: X0, top: AXIS_Y, width: xm(18) - X0, height: 2, background: C.dim, opacity: fork}} />
      {[0, 6, 12, 18].map((m) => (
        <div key={m} style={{position: 'absolute', left: m === 18 ? undefined : xm(m) - (m === 0 ? 0 : 70), right: m === 18 ? W - xm(18) : undefined, top: AXIS_Y + 12, width: m === 0 || m === 18 ? undefined : 140, textAlign: m === 0 ? 'left' : m === 18 ? 'right' : 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: GREY, opacity: fork}}>
          {m === 0 ? 'MULA' : `${m} BULAN`}
        </div>
      ))}
      {[0, 6, 12, 18].map((m) => (
        <div key={`t${m}`} style={{position: 'absolute', left: xm(m) - 1, top: AXIS_Y - 8, width: 2, height: 16, background: C.dim, opacity: fork}} />
      ))}
      {/* SPM node and the fork */}
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={forkPath(L1)} fill="none" stroke={AMBER} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - fork} />
        <path d={forkPath(L2)} fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - fork} />
      </svg>
      <div style={{position: 'absolute', left: nx - 34, top: ny - 34, width: 68, height: 68, borderRadius: 34, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.bg, transform: `scale(${prog(t, s3 + 0.6, s3 + 1.1, STAMP)})`}}>SPM</div>
      {/* lane titles */}
      <div style={{position: 'absolute', left: X0, top: L1 - 66, fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: AMBER, opacity: fork}}>MATRIKULASI</div>
      <div style={{position: 'absolute', left: X0, top: L2 - 66, fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: C.ink, opacity: fork}}>TINGKATAN 6, STPM</div>
      {/* lane 1: matrikulasi, program setahun (two semesters) */}
      <Lane y={L1} months={12} k={k1} color={AMBER} />
      <SemLabels y={L1} n={2} k={k1} />
      <Chip x={xm(12) + 30} y={L1 - 22} text="SETAHUN" k={prog(t, s4 + 3.2, s4 + 3.6, STAMP)} solid />
      <Chip x={X0} y={L1 + 70} text="ADA JUGA PROGRAM 2 TAHUN" k={prog(t, s4 + 3.8, s4 + 4.2, ARRIVE) * retire} color={GREY} />
      {/* lane 2: Tingkatan 6, three semesters */}
      <Lane y={L2} months={18} k={k2} color={C.ink} />
      <SemLabels y={L2} n={3} k={k2} />
      <Chip x={xm(18)} y={L2 - 66} text="SETAHUN SETENGAH" k={prog(t, s5 + 4.0, s5 + 4.4, STAMP)} solid color={C.ink} right />
      {/* the six-month difference, to scale: 18 minus 12 */}
      <div style={{position: 'absolute', left: xm(12), top: L2 + 64, width: (xm(18) - xm(12)) * gap, height: 2, background: AMBER}} />
      <div style={{position: 'absolute', left: xm(12), top: L2 + 56, width: 2, height: 18, background: AMBER, opacity: gap}} />
      <div style={{position: 'absolute', left: xm(18) - 2, top: L2 + 56, width: 2, height: 18, background: AMBER, opacity: gap}} />
      <div style={{position: 'absolute', left: xm(12), top: L2 + 76, width: xm(18) - xm(12), textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: AMBER, opacity: gap}}>BEZA 6 BULAN</div>
      <Chip x={X0} y={L2 + 130} text="STPM DIIKTIRAF DI DALAM DAN LUAR NEGARA" k={prog(t, s5 + 4.8, s5 + 5.2, ARRIVE) * retire} color={GREY} />
      {/* M06: the allowance, now on both lanes, in the rows the M05 chips just left */}
      <Chip x={X0} y={L1 + 70} text="ELAUN SARA HIDUP" k={prog(t, s6 + 0.9, s6 + 1.3, STAMP)} solid />
      <Chip x={X0} y={L2 + 70} text="ELAUN SARA HIDUP, MULAI 2027" k={prog(t, s6 + 1.6, s6 + 2.0, STAMP)} solid color={C.ink} />
    </div>
  );
};
