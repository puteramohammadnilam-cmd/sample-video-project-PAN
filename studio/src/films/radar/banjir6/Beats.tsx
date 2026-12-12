// Beats for RADAR 'PPS Kerian: 51 jadi 133 orang dalam tiga hari' (6 Dis 2026). Facts: research/banjir_6dis_official.md,
// banjir_6dis_news.md, banjir_6dis_perak_pps.md; JKM InfoBencana (Banjir) 12.31 tgh, JPS Public Infobanjir 12.30 tgh.
// Advisor (Fable) MUSTs: only the shelter COUNT rose (no "banjir makin teruk", no cause, no river); Manjung gap 17 Nov to
// 3 Dis drawn dashed (no "stabil 20 hari"); every point chipped with its source; "dibuka sejak", never "tinggal selama".
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {RollingNumber} from '../../../components/motion/RollingNumber';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

export {life, readS, wordsOf};
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 820;
const kick = (s: string, top = 412) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>{s}</div>;
const src = (s: string, top: number) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const line = (size = 46): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.6, color: INK});

// ---------- hero: two shelter counts, one panel each. Real counts only at dated points (no invented in-between values). ----------
type Pt = {d: number; n: number; date: string; lbl?: 'up' | 'down' | 'none'};
const KERIAN: Pt[] = [
  {d: 3, n: 51, date: '3 DIS'},
  {d: 4, n: 75, date: '4 DIS'},
  {d: 5, n: 126, date: '5 DIS'},
  {d: 6, n: 133, date: '6 DIS'},
];
// Manjung, day 0 = 16 Nov: 16-17 Nov solid, no figures 18 Nov to 2 Dis (dashed), 3-6 Dis solid.
const MANJUNG_A: Pt[] = [
  {d: 0, n: 50, date: '16 NOV', lbl: 'down'},
  {d: 1, n: 117, date: '17 NOV', lbl: 'up'},
];
const MANJUNG_B: Pt[] = [
  {d: 17, n: 129, date: '3 DIS', lbl: 'down'},
  {d: 19, n: 128, date: '5 DIS', lbl: 'none'},
  {d: 20, n: 128, date: '6 DIS', lbl: 'up'},
];
export const C_LINES = {
  a: 'PPS Alor Pongsu, Kerian: 51 orang pada 3 Dis. Hari ini 133.',
  b: 'PPS Padang Serai, Manjung: dibuka 16 Nov. Masih 128 orang.',
};
const A_DRAW: [number, number] = [0.8, 3.0];
const B_AT = Math.max(A_DRAW[1] + 1.2, 0.4 + readS(wordsOf(C_LINES.a)) + 0.5);
const B_DRAW: [number, number] = [B_AT + 0.5, B_AT + 2.7];
export const CHART_S = Math.round((B_AT + Math.max(readS(wordsOf(C_LINES.b)), B_DRAW[1] - B_AT) + 1.2) * 20) / 20;
export const CHART_CUES = {a: A_DRAW[0], aPts: KERIAN.map((_, i) => A_DRAW[0] + ((A_DRAW[1] - A_DRAW[0]) * i) / (KERIAN.length - 1)), b: B_AT};
const SRC_A = 'SUMBER: JPBN PERAK VIA BERNAMA (3 HINGGA 5 DIS), JKM (6 DIS, 12.31 TGH)';
const SRC_B = 'SUMBER: JPBN PERAK VIA BERNAMA (16, 17 NOV, 3, 5 DIS), JKM (6 DIS, 12.31 TGH)';

const PX0 = 150;
const PX1 = 850;
const BASE = 990;
const TOP = 760;
const NMAX = 140;
const yOf = (n: number) => BASE - (n / NMAX) * (BASE - TOP);
const scaleX = (d0: number, d1: number) => (d: number) => PX0 + ((d - d0) / (d1 - d0)) * (PX1 - PX0);
const xK = scaleX(3, 6);
const xM = scaleX(0, 20);
const pathOf = (pts: Pt[], xOf: (d: number) => number) => pts.map((p, i) => `${i ? 'L' : 'M'}${xOf(p.d).toFixed(1)} ${yOf(p.n).toFixed(1)}`).join(' ');
/** Draw fraction at which point i is reached (points evenly spaced in time along the draw). */
const atK = (i: number, len: number) => i / (len - 1);

const Num: React.FC<{x: number; y: number; n: number; k: number; color: string; up?: boolean; size?: number}> = ({x, y, n, k, color, up = true, size = 32}) => (
  <div style={{position: 'absolute', left: x - 70, width: 140, top: up ? y - size - 18 : y + 14, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: size, color, opacity: k}}>{n}</div>
);
const Axis: React.FC<{ticks: [number, string][]; k: number}> = ({ticks, k}) => (
  <>
    <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
      <line x1={PX0 - 20} x2={PX1 + 20} y1={BASE} y2={BASE} stroke="#6E6D68" strokeWidth={2} />
      {ticks.map(([x]) => <line key={x} x1={x} x2={x} y1={BASE} y2={BASE + 12} stroke="#6E6D68" strokeWidth={2} />)}
    </svg>
    {ticks.map(([x, s]) => <div key={s} style={{position: 'absolute', left: x - 80, width: 160, top: BASE + 18, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL, opacity: k}}>{s}</div>)}
  </>
);
const Big: React.FC<{k: number; children: React.ReactNode; label: string; color: string}> = ({k, children, label, color}) => (
  <div style={{position: 'absolute', left: X, top: 610, display: 'flex', alignItems: 'flex-end', gap: 18, opacity: k}}>
    {children}
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.25, color, paddingBottom: 10}}>{label}</div>
  </div>
);

export const ChartBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CHART_S, 0.4, 0.35);
  if (k <= 0) return null;
  const kA = life(T, 0.1, B_AT + 0.1, 0.4, 0.35); // panel 1: Kerian
  const kB = prog(T, B_AT, B_AT + 0.4, ARRIVE); // panel 2: Manjung
  const a = prog(T, A_DRAW[0], A_DRAW[1]); // linear, so the dated points arrive on known beats for the counter
  const b = prog(T, B_DRAW[0], B_DRAW[1], CAMERA);
  const ptA = (i: number) => prog(a, atK(i, KERIAN.length) - 0.02, atK(i, KERIAN.length) + 0.08, ARRIVE);
  // the big Kerian number rolls from one dated value to the next as the line reaches each point (0.3 s odometer turn after the point lands)
  const dT = (A_DRAW[1] - A_DRAW[0]) / (KERIAN.length - 1);
  const roll = KERIAN.slice(1).reduce((v, p, i) => v + (p.n - KERIAN[i].n) * prog(T, A_DRAW[0] + dT * (i + 1), A_DRAW[0] + dT * (i + 1) + 0.3, CAMERA), KERIAN[0].n);
  const bA = prog(b, 0, 0.15);
  const bGap = prog(b, 0.15, 0.7);
  const bB = prog(b, 0.7, 1);
  const mAt = [0, 0.15, 0.7, 0.85, 1];
  const gapD = `M${xM(1)} ${yOf(117)} L${xM(17)} ${yOf(129)}`;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('ORANG DI DUA PPS DI PERAK')}
      {/* panel 1: Kerian, 3 to 6 Dis */}
      <div style={{position: 'absolute', inset: 0, opacity: kA}}>
        <div style={{position: 'absolute', left: X, top: 462, width: W, ...line(), ...rise(prog(T, 0.3, 0.7, ARRIVE))}}>{C_LINES.a}</div>
        <Big k={prog(T, 0.5, 0.9, ARRIVE)} label="ORANG DI PPS SK ALOR PONGSU" color={AMBER}>
          {Math.abs(roll - Math.round(roll)) < 1e-6 ? (
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: -2, color: AMBER}}>{Math.round(roll)}</div>
          ) : (
            <RollingNumber value={roll} digits={3} size={110} color={AMBER} />
          )}
        </Big>
        <Axis k={prog(T, 0.3, 0.7, ARRIVE)} ticks={KERIAN.map((p) => [xK(p.d), p.date] as [number, string])} />
        <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={pathOf(KERIAN, xK)} fill="none" stroke={AMBER} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${a} 1`} />
          {KERIAN.map((p, i) => <circle key={p.date} cx={xK(p.d)} cy={yOf(p.n)} r={10 * ptA(i)} fill={AMBER} />)}
        </svg>
        {KERIAN.map((p, i) => <Num key={p.date} x={xK(p.d)} y={yOf(p.n)} n={p.n} k={ptA(i)} color={AMBER} />)}
        {src(SRC_A, BASE + 64)}
      </div>
      {/* panel 2: Manjung, 16 Nov to 6 Dis */}
      <div style={{position: 'absolute', inset: 0, opacity: kB}}>
        <div style={{position: 'absolute', left: X, top: 462, width: W, ...line(), ...rise(kB)}}>{C_LINES.b}</div>
        <Big k={prog(T, B_AT + 0.2, B_AT + 0.6, ARRIVE)} label="ORANG DI PPS SRA PADANG SERAI" color={INK}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: -2, color: INK}}>128</div>
        </Big>
        <Axis k={kB} ticks={[[xM(0), '16 NOV'], [xM(17), '3 DIS'], [xM(20), '6 DIS']]} />
        <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={pathOf(MANJUNG_A, xM)} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${bA} 1`} />
          <path d={gapD} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="6 12" opacity={0.7} style={{clipPath: `inset(0 ${(1 - bGap) * 100}% 0 0)`}} />
          <path d={pathOf(MANJUNG_B, xM)} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${bB} 1`} />
          {[...MANJUNG_A, ...MANJUNG_B].map((p, i) => <circle key={p.date} cx={xM(p.d)} cy={yOf(p.n)} r={8 * prog(b, mAt[i] - 0.02, mAt[i] + 0.06, ARRIVE)} fill={INK} />)}
        </svg>
        {[...MANJUNG_A, ...MANJUNG_B].map((p, i) => (p.lbl === 'none' ? null : <Num key={p.date} x={xM(p.d)} y={yOf(p.n)} n={p.n} k={prog(b, mAt[i] - 0.02, mAt[i] + 0.06, ARRIVE)} color={INK} up={p.lbl === 'up'} size={30} />))}
        <div style={{position: 'absolute', left: xM(3), top: yOf(123) - 50, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(b, 0.3, 0.45)}}>TIADA ANGKA 18 NOV HINGGA 2 DIS</div>
        {src(SRC_B, BASE + 64)}
      </div>
    </div>
  );
};

// ---------- real artifact: the two JKM rows with their open dates ----------
export const DOC_LINE = '261 daripada 296 mangsa banjir di Perak berada di dua PPS ini.';
export const DOC_S = Math.round((readS(wordsOf(DOC_LINE)) + 1.3) * 20) / 20;
const DOC_W = 856;
const DOC_H = Math.round((477 / 1330) * DOC_W);
export const DocBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, DOC_S, 0.4, 0.35);
  if (k <= 0) return null;
  const kImg = prog(T, 0.15, 0.6, ARRIVE);
  const hi = prog(T, 0.9, 1.3, ARRIVE);
  const rowY = (i: number) => Math.round(DOC_H * ([265, 370][i] / 477)); // jkm_rows.png: stamp 120 + gap 30, header 115, rows 105 + 107
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('TANGKAPAN SKRIN, INFOBENCANA JKM')}
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...line(), ...rise(prog(T, 0.1, 0.5, ARRIVE))}}>{DOC_LINE}</div>
      <div style={{position: 'absolute', left: X - 2, top: 600, width: DOC_W, height: DOC_H, boxShadow: '0 10px 40px rgba(0,0,0,0.7)', opacity: kImg, transform: `scale(${0.97 + 0.03 * kImg + 0.02 * prog(T, 0.6, DOC_S, CAMERA)})`, transformOrigin: '50% 30%'}}>
        <Img src={staticFile('radar/banjir6/jkm_rows.png')} style={{width: DOC_W, height: DOC_H, display: 'block'}} />
        {[0, 1].map((i) => (
          <div key={i} style={{position: 'absolute', left: -6, top: rowY(i), width: DOC_W + 12, height: Math.round(DOC_H * (105 / 477)), border: `4px solid ${AMBER}`, opacity: hi}} />
        ))}
      </div>
      {src('SUMBER: INFOBENCANA JKM (BANJIR), DIKEMASKINI 6 DIS 2026, 12.31 TGH. 261 DIKIRA PAKSI (133 + 128)', 600 + DOC_H + 30)}
    </div>
  );
};

export const ASK = 'Bila penduduk Manjung dan Kerian boleh pulang ke rumah?';
