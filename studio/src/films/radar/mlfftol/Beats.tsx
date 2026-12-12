// Beats for RADAR 'Pengelak tol MLFF boleh ditahan: masih cadangan' (Isnin 7 Dis 2026, user pick #7 from the 21:15 list).
// Facts research/radar_mlfftol_facts.md, plan + Fable notes research/plan_mlfftol.md. One primary source for the 7 Dis line:
// Bernama copy (Sinar, FMT, Star, Kosmo). It is a provision under consideration in a draft Bill, not law; no MLFF date announced.
// Kept OFF screen: Kosmo's "didakwa", Hussin Ismail, 34 highways, 93 plazas, the Nov 2025 three-act list, the Karak 27/44 pair.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const RED = '#E0533A';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const at2 = (a: number, ...s: string[]) => r20(a + readS(wordsOf(...s)) + 0.1);
const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
const box: React.CSSProperties = {boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.92)', padding: '14px 24px'};

export const S = {
  head1: 'Pemandu tidak membayar',
  head2: 'tol MLFF boleh ditahan.',
  head3: 'Itu masih cadangan.',
  brief: 'MLFF ialah sistem tol tanpa palang.',
};

// ---------- 1. what was said (Bernama copy, Sinar Harian verbatim) ----------
export const SAID = {
  kick: 'PETIKAN UCAPAN',
  q: '“…menahan dan mengambil tindakan kepada mereka yang tidak membayar tol sebab sudah tidak ada lagi palang tol.”',
  who: 'DATUK SERI AHMAD MASLAN, TIMBALAN MENTERI KERJA RAYA',
  src: 'SUMBER: BERNAMA, DIPETIK SINAR HARIAN, 7 DIS 2026',
};
const SQ = 0.6; // the draft-Bill line lives on the rail (beat 3); this card is the quote only
export const SAID_S = r20(SQ + readS(wordsOf(SAID.q)) + 1.0);
export const SAID_CUES = {q: SQ};
export const SaidBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SAID_S);
  if (k <= 0) return null;
  const kq = inK(T, SQ);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(SAID.kick)}
      <div style={{position: 'absolute', left: X, top: 470, width: 600, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: INK, ...rise(inK(T, 0.2))}}>Ahmad Maslan<div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL, marginTop: 10, lineHeight: 1.3}}>TIMBALAN MENTERI KERJA RAYA, SEMASA MENGGULUNG PERBAHASAN RUU PERBEKALAN 2027</div></div>
      <div style={{position: 'absolute', left: X + W - 220, top: 462, width: 220, ...rise(inK(T, 0.1))}}>
        <Img src={staticFile('radar/mlff/maslan_crop.jpg')} style={{display: 'block', width: 220, height: 261, objectFit: 'cover', border: `2px solid ${EDGE}`}} />
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 16, letterSpacing: 0.5, color: LBL, marginTop: 4, lineHeight: 1.2}}>FOTO: DELAWAREMATT, CC BY-SA 4.0 (2024)</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 800, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(kq)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: INK}}>{SAID.q}</div>
      </div>
      {src(SAID.src, 1080, kq)}
    </div>
  );
};

// ---------- 2a. HERO part 1: today, a real plaza with barriers (Batu, DUKE; Sharon Hahn Darlin, CC BY 2.0, Mac 2025) ----------
export const TODAY = {
  kick: 'HARI INI',
  a: 'Hari ini, palang menahan kenderaan sehingga tol dibayar.',
  credit: 'GAMBAR HIASAN: PLAZA TOL BATU. FOTO: S. H. DARLIN, CC BY 2.0',
};
const PH = {top: 462, h: 440, s: W / 1280, y0: 300}; // y0 300: the ministry banner (crest, 2025 date) stays out of frame // photo shows source rows y0 .. y0 + h / s
const ARMS = [
  [785, 588, 1015, 614],
  [1108, 586, 1280, 612],
]; // lowered boom arms in the 1280x960 source
const ARMS_AT = 0.9;
export const TODAY_S = r20(ARMS_AT + 0.6 + readS(wordsOf(TODAY.a)) + 0.6);
export const TODAY_CUES = {arms: ARMS_AT};
export const TodayBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TODAY_S);
  if (k <= 0) return null;
  const ph = prog(T, 0.05, 0.6, ARRIVE);
  const arms = prog(T, ARMS_AT, ARMS_AT + 0.4, ARRIVE);
  const pulse = 0.75 + 0.25 * Math.sin((T - ARMS_AT) * 5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TODAY.kick)}
      <div style={{position: 'absolute', left: X, top: PH.top, width: W, height: PH.h, overflow: 'hidden', border: `2px solid ${EDGE}`, ...rise(ph)}}>
        <div style={{position: 'absolute', left: 0, top: -PH.y0 * PH.s, width: W, height: 960 * PH.s, transform: `scale(${1.02 + 0.03 * prog(T, 0, TODAY_S)})`, transformOrigin: '70% 60%'}}>
          <Img src={staticFile('radar/mlff/batu.jpg')} style={{display: 'block', width: W, height: 960 * PH.s}} />
          {ARMS.map(([x0, y0, x1, y1], i) => (
            <div key={i} style={{position: 'absolute', left: x0 * PH.s - 6, top: y0 * PH.s - 6, width: (x1 - x0) * PH.s + 12, height: (y1 - y0) * PH.s + 12, border: `4px solid ${AMBER}`, boxShadow: '0 0 0 3px rgba(0,0,0,0.6)', opacity: arms * pulse}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: (ARMS[0][0] * PH.s), top: (ARMS[0][1] - PH.y0) * PH.s + 34, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: '#050505', background: AMBER, padding: '4px 14px', opacity: arms}}>PALANG</div>
      </div>
      <div style={{position: 'absolute', left: X, top: PH.top + PH.h + 6, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 20, letterSpacing: 1, color: LBL, opacity: ph}}>{TODAY.credit}</div>
      <div style={{position: 'absolute', left: X, top: PH.top + PH.h + 64, width: W, ...big(inK(T, ARMS_AT + 0.6), INK, 42)}}>{TODAY.a}</div>
    </div>
  );
};

// ---------- 2b. HERO part 2, NEW FAMILY "barrier vs gantry": MLFF, side view, ILUSTRASI ----------
export const GANTRY = {
  kick: 'MLFF: TOL TANPA PALANG',
  a: 'Tanpa palang, kenderaan tidak perlu berhenti.',
  rows: ['KENDERAAN DIKESAN', 'JIKA TOL TIDAK DIBAYAR'],
  prop: 'CADANGAN: PEMANDU BOLEH DITAHAN',
  note: 'ILUSTRASI. MLFF BELUM BERMULA',
};
const G = {top: 580, h: 320, groundY: 270, gx: 470}; // gantry x inside the W-wide stage
const CAR_IN = 0.3;
const CAR_OUT = 3.4; // the car keeps moving: it never stops under the gantry
const SCAN_AT = 2.3; // the car is under the gantry at ~2.6 s
const ROW_AT = [2.9, 3.5];
const PROP_AT = 4.2;
const GA_AT = 0.6; // the no-stop line reads while the car rolls through
export const GANTRY_S = r20(PROP_AT + 2.0);
export const GANTRY_CUES = {car: CAR_IN, scan: SCAN_AT, rows: ROW_AT, prop: PROP_AT};
const carX = (T: number) => -220 + (W + 260) * prog(T, CAR_IN, CAR_OUT + 1.2, (x) => x); // constant speed, no stop
const Car: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x} ${G.groundY - 74})`}>
    <path d="M10 58 L22 30 Q30 14 52 12 L128 12 Q148 12 160 30 L182 40 Q198 44 198 58 L198 66 L10 66 Z" fill="#D9D5C8" />
    <path d="M44 30 L58 18 L92 18 L92 32 Z M100 18 L128 18 Q140 18 150 32 L100 32 Z" fill="#2A2A27" />
    <circle cx={52} cy={68} r={15} fill="#111" stroke="#666" strokeWidth={4} />
    <circle cx={156} cy={68} r={15} fill="#111" stroke="#666" strokeWidth={4} />
    <rect x={186} y={50} width={14} height={10} fill={AMBER} />
  </g>
);
export const GantryBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, GANTRY_S);
  if (k <= 0) return null;
  const x = carX(T);
  const scan = prog(T, SCAN_AT, SCAN_AT + 0.25, ARRIVE) * (1 - prog(T, SCAN_AT + 1.0, SCAN_AT + 1.3, LEAVE));
  const pr = prog(T, PROP_AT, PROP_AT + 0.35, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(GANTRY.kick)}
      <div style={{position: 'absolute', left: X, top: 458, width: W, ...big(inK(T, GA_AT), INK, 42)}}>{GANTRY.a}</div>
      <div style={{position: 'absolute', left: X, top: G.top, width: W, height: G.h, overflow: 'hidden', border: `2px solid ${EDGE}`, background: '#0B0B0A'}}>
        <svg width={W} height={G.h} style={{position: 'absolute', left: 0, top: 0}}>
          {/* road */}
          <rect x={0} y={G.groundY} width={W} height={G.h - G.groundY} fill="#1B1B19" />
          {Array.from({length: 9}).map((_, i) => (
            <rect key={i} x={i * 120 - 40} y={G.groundY + 24} width={60} height={6} fill="#4A4945" />
          ))}
          {/* gantry: post behind the car, beam across, camera box */}
          <rect x={G.gx - 190} y={40} width={14} height={G.groundY - 40} fill="#2E2E2B" />
          <rect x={G.gx + 176} y={40} width={14} height={G.groundY - 40} fill="#3A3A37" />
          <rect x={G.gx - 200} y={34} width={400} height={22} fill="#55544F" />
          <text x={G.gx + 36} y={78} fill={AMBER} fontFamily={MONO} fontWeight={700} fontSize={20} letterSpacing={2}>KAMERA</text>
          <rect x={G.gx - 26} y={56} width={52} height={30} rx={4} fill="#2A2A27" stroke={AMBER} strokeWidth={3} />
          <circle cx={G.gx} cy={74} r={7} fill={scan > 0 ? AMBER : '#555'} />
          {/* scan cone */}
          <path d={`M${G.gx} 80 L${G.gx - 120} ${G.groundY} L${G.gx + 120} ${G.groundY} Z`} fill="rgba(255,176,0,0.22)" stroke={AMBER} strokeWidth={2} opacity={scan} />
          <Car x={x} />
          {/* no barrier: an empty dashed slot where a boom would be */}
          <line x1={G.gx + 200} y1={G.groundY - 40} x2={G.gx + 340} y2={G.groundY - 40} stroke={LBL} strokeWidth={4} strokeDasharray="10 8" />
          <text x={G.gx + 196} y={G.groundY - 56} fill={LBL} fontFamily={MONO} fontWeight={700} fontSize={22} letterSpacing={2}>TIADA PALANG</text>
        </svg>
        <div style={{position: 'absolute', left: 14, bottom: 8, fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: LBL}}>{GANTRY.note}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: G.top + G.h + 20, width: W}}>
        {GANTRY.rows.map((r, i) => {
          const c = inK(T, ROW_AT[i]);
          return (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10, ...rise(c, 8)}}>
              <div style={{width: 30, height: 30, background: i ? RED : AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 24, color: '#050505'}}>{i ? '!' : '✓'}</div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: i ? RED : INK}}>{r}</div>
            </div>
          );
        })}
        <div style={{display: 'inline-block', marginTop: 8, border: `4px solid ${AMBER}`, padding: '8px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: AMBER, transform: `scale(${1.15 - 0.15 * pr})`, transformOrigin: '0 50%', opacity: pr}}>{GANTRY.prop}</div>
      </div>
    </div>
  );
};

// ---------- 3. status: a dated rail, open end ----------
export const RAIL = {
  kick: 'BELUM MENJADI UNDANG-UNDANG',
  stops: [
    {d: '7 DIS 2026', t: 'Draf rang undang-undang sedang disediakan.', src: 'BERNAMA'},
    {d: 'MLFF BERMULA', t: 'Tarikh belum diumumkan.', src: ''},
  ],
};
const RAIL_AT = [0.4];
RAIL.stops.slice(1).forEach((s, i) => RAIL_AT.push(at2(RAIL_AT[i], RAIL.stops[i].t)));
export const RAIL_S = r20(RAIL_AT[RAIL_AT.length - 1] + readS(wordsOf(RAIL.stops[RAIL.stops.length - 1].t)) + 1.2);
export const RAIL_CUES = {stops: RAIL_AT};
export const RailBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RAIL_S);
  if (k <= 0) return null;
  const top = 480;
  const gap = 190;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RAIL.kick)}
      <div style={{position: 'absolute', left: X + 14, top: top + 10, width: 6, height: gap * (RAIL.stops.length - 1) * prog(T, 0.3, RAIL_AT[RAIL_AT.length - 1] + 0.3, (x) => x), background: AMBER}} />
      {RAIL.stops.map((s, i) => {
        const c = inK(T, RAIL_AT[i]);
        const last = i === RAIL.stops.length - 1;
        return (
          <div key={s.d} style={{position: 'absolute', left: X, top: top + i * gap, width: W, display: 'flex', gap: 30, ...rise(c, 10)}}>
            <div style={{width: 34, height: 34, flex: 'none', borderRadius: 17, border: `5px solid ${AMBER}`, background: last ? 'repeating-linear-gradient(45deg, #050505 0 5px, #FFB000 5px 8px)' : AMBER, boxSizing: 'border-box'}} />
            <div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: last ? AMBER : LBL}}>{s.d}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: last ? 52 : 40, lineHeight: 1.14, color: last ? AMBER : INK, textWrap: 'balance'}}>{s.t}</div>
              {s.src ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 20, letterSpacing: 1, color: LBL, marginTop: 4}}>SUMBER: {s.src}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 4. the law today (one idea) ----------
export const LAW = {
  kick: 'UNDANG-UNDANG SEDIA ADA',
  a: 'Hari ini pun, mengelak daripada membayar tol sudah menjadi kesalahan.',
  big: 'Jika disabitkan kesalahan: denda RM2,000 hingga RM5,000.',
  src: 'SUMBER: SEKSYEN 8, AKTA JALAN PERSEKUTUAN (PENGURUSAN SWASTA) 1984 (AKTA 306); BERNAMA, 23 OKT 2026',
  bridge: 'Yang dicadangkan: kuasa untuk menahan, kerana palang tiada lagi.',
};
const LB = at2(0.4, LAW.a);
const LN = at2(LB, LAW.big);
export const LAW_S = r20(LN + readS(wordsOf(LAW.bridge)) + 1.0);
export const LAW_CUES = {big: LB, bridge: LN};
export const LawBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, LAW_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(LAW.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(inK(T, 0.4), INK, 46)}}>{LAW.a}</div>
      <div style={{position: 'absolute', left: X, top: 640, width: W, ...big(inK(T, LB), AMBER, 64)}}>{LAW.big}</div>
      {src(LAW.src, 880, inK(T, LB))}
      <div style={{position: 'absolute', left: X, top: 990, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...big(inK(T, LN), INK, 40)}}>{LAW.bridge}</div>
    </div>
  );
};

// ---------- 6. what to do now (CADANGAN PAKSI, two cards) ----------
export const TIPS = {
  kick: 'APA MAKSUDNYA UNTUK PEMANDU',
  tips: ['MLFF belum bermula. Cara membayar tol hari ini tidak berubah.'],
};
const T1 = 0.4;
export const TIPS_S = r20(T1 + readS(wordsOf(TIPS.tips[0])) + 1.0);
export const TIPS_CUES = {t1: T1};
export const TipsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TIPS_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TIPS.kick)}
      {TIPS.tips.map((s, i) => (
        <div key={s} style={{position: 'absolute', left: X, top: 470 + i * 220, width: W, minHeight: 150, ...box, ...rise(inK(T, T1))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.14, color: INK, textWrap: 'balance'}}>{s}</div>
        </div>
      ))}
    </div>
  );
};

export const ASK = 'Berapakah denda yang patut dikenakan kepada pemandu yang tidak membayar tol MLFF?'; // Fable pick; needs user OK
