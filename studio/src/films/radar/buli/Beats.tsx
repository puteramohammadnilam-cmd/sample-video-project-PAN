// Beats for FOKUS 'Aduan buli tanpa nama: tiada kebocoran dilaporkan, kata KPM' (Rabu 9 Dis 2026, user pick #16).
// Peg: two KPM written Dewan Rakyat replies dated Selasa 8 Dis (The Star 9 Dis 1.16 ptg + 1.33 ptg, Divya Theresa Ravi; no Malay text found).
// Plan + Fable MUSTs research/plan_buli.md: 'dilaporkan', never 'tidak pernah bocor'; '100 peratus' attributed, no quote marks;
// envelope name line BLANK (not blacked out); no verdict stamp, a KPM speech chip instead; third hollow gate 'SEMAKAN BEBAS'.
// Counter-voice: Yeo Bee Yin, select committee chair, The Star 21 Nov 2025 (verbatim EN, shown as TERJEMAHAN PAKSI).
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

export const INK = '#F2F0E8';
export const LBL = '#A9A8A2';
export const EDGE = '#3A3A37';
export const X = 112;
export const W = 856;
export const r20 = (s: number) => Math.round(s * 20) / 20;
export const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
export const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
export const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
export const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
/** Start of the next line: this one's reading time plus a breath. */
export const after = (a: number, ...s: string[]) => r20(a + readS(wordsOf(...s)) + 0.2);
/** One line at a time in the text slot: fades in at a, out just before b. */
export const slot = (T: number, s: string, a: number, b: number, top = 458, size = 42) => {
  const k = prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b));
  return k > 0 ? <div style={{position: 'absolute', left: X, top, width: W, ...big(k, INK, size)}}>{s}</div> : null;
};
export const SRC_KPM = 'SUMBER: JAWAPAN BERTULIS KPM, DEWAN RAKYAT, 8 DIS (THE STAR, 9 DIS)';

export const S = {
  head1: 'Aduan buli tanpa nama:',
  head2: 'tiada kebocoran dilaporkan,',
  head3: 'kata KPM.',
  brief: 'Jawapan bertulis di Dewan Rakyat, Selasa, 8 Disember 2026.',
};

// ---------- 1. who asked ----------
export const ASKED = {
  kick: 'JAWAPAN BERTULIS, 8 DIS 2026',
  who: 'Dr Ahmad Fakhruddin Fakhrurazi',
  seat: 'AHLI PARLIMEN KUALA KEDAH (PN)',
  a: 'Beliau bertanya sejauh mana saksi dan mangsa buli dilindungi.',
};
const AA = 0.9;
export const ASKED_S = r20(AA + readS(wordsOf(ASKED.who, ASKED.a)) + 0.9);
export const AskedBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ASKED_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(ASKED.kick)}
      <div style={{position: 'absolute', left: X, top: 480, width: W, ...rise(inK(T, 0.2))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1, color: INK}}>{ASKED.who}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.5, color: LBL, marginTop: 10}}>{ASKED.seat}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 680, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, paddingLeft: 28, ...big(inK(T, AA), INK, 50)}}>{ASKED.a}</div>
      {src(SRC_KPM, 960, inK(T, AA + 0.6))}
    </div>
  );
};

// ---------- 2. HERO, NEW FAMILY "envelope: sealed complaint" (ILUSTRASI) ----------
export const ENV = {
  kick: 'MENURUT KPM',
  l1: 'Pengadu, saksi dan pemberi maklumat tidak perlu mendedahkan identiti mereka.',
  l2: 'Kerahsiaan saluran aduan tanpa nama dikatakan kekal 100 peratus.',
  l3: 'Tiada kebocoran maklumat dilaporkan pada peringkat aduan atau siasatan.',
  l4: 'Laporan tentang jawapan itu tidak menyebut sebarang semakan bebas.',
  chip: 'KPM: TIADA KEBOCORAN DILAPORKAN',
};
const E1 = 0.4;
const E2 = after(E1, ENV.l1);
const E3 = after(E2, ENV.l2);
const E4 = r20(after(E3, ENV.l3) + 0.3);
export const ENV_S = r20(after(E4, ENV.l4) + 1.0);
const MOVE1 = [E2 + 0.2, E2 + 1.1] as const; // to ADUAN
const MOVE2 = [E3 + 0.2, E3 + 1.1] as const; // to SIASATAN
const MOVE3 = [E4 - 0.1, E4 + 0.7] as const; // toward SEMAKAN BEBAS, stops short
export const ENV_CUES = {in: 0.2, lock1: MOVE1[1], lock2: MOVE2[1], gap: E4 + 0.6, l2: E2, l3: E3, l4: E4};

const ST = {top: 880, w: 250, h: 96, gap: 53};
const stX = (i: number) => X + i * (ST.w + ST.gap);
const EN = {w: 250, h: 160, top: 690};
const Lock: React.FC<{shut: number}> = ({shut}) => (
  <svg width={46} height={56} viewBox="0 0 46 56" style={{display: 'block'}}>
    <path d={`M11 ${26 - 8 * (1 - shut)} V16 a12 12 0 0 1 24 0 V26`} fill="none" stroke={AMBER} strokeWidth={6} />
    <rect x={3} y={24} width={40} height={30} rx={5} fill={AMBER} />
    <rect x={20} y={33} width={6} height={11} rx={3} fill="#050505" />
  </svg>
);
const Envelope: React.FC<{shut: number}> = ({shut}) => (
  <div style={{position: 'relative', width: EN.w, height: EN.h}}>
    <svg width={EN.w} height={EN.h} viewBox={`0 0 ${EN.w} ${EN.h}`} style={{position: 'absolute', inset: 0}}>
      <rect x={2} y={2} width={EN.w - 4} height={EN.h - 4} rx={6} fill="#ECE8DC" stroke="#BDB8AA" strokeWidth={3} />
      <polyline points={`4,6 ${EN.w / 2},${EN.h * 0.55} ${EN.w - 4},6`} fill="none" stroke="#BDB8AA" strokeWidth={3} />
    </svg>
    <div style={{position: 'absolute', left: 18, top: EN.h - 44, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: '#3A3A37', letterSpacing: 1}}>
      NAMA: <span style={{display: 'inline-block', width: 120, borderBottom: '3px solid #8A867A', transform: 'translateY(-4px)'}} />
    </div>
    <div style={{position: 'absolute', left: EN.w / 2 - 23, top: EN.h * 0.55 - 34}}><Lock shut={shut} /></div>
  </div>
);
const Station: React.FC<{i: number; name: string; note?: string; hollow?: boolean; k: number; lit: number}> = ({i, name, note, hollow, k, lit}) => (
  <div style={{position: 'absolute', left: stX(i), top: ST.top, width: ST.w, height: ST.h, boxSizing: 'border-box', border: `4px ${hollow ? 'dashed' : 'solid'} ${lit > 0 ? AMBER : EDGE}`, background: hollow ? 'transparent' : 'rgba(20,20,18,0.95)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', ...rise(k)}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: hollow ? LBL : INK}}>{name}</div>
    {note ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 6}}>{note}</div> : null}
  </div>
);
export const EnvelopeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ENV_S);
  if (k <= 0) return null;
  const m1 = prog(T, MOVE1[0], MOVE1[1], ARRIVE);
  const m2 = prog(T, MOVE2[0], MOVE2[1], ARRIVE);
  const m3 = prog(T, MOVE3[0], MOVE3[1], ARRIVE);
  // envelope rides above the stations: start left of ADUAN, then ADUAN, SIASATAN, and only half way to SEMAKAN BEBAS
  const cx = (i: number) => stX(i) + (ST.w - EN.w) / 2;
  const x = cx(0) - 60 * (1 - m1) + (cx(1) - cx(0)) * m2 + (cx(2) - cx(1)) * 0.45 * m3;
  const shut = prog(T, MOVE1[1] - 0.15, MOVE1[1] + 0.1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {T < E4 - 0.2 ? kick(ENV.kick) : kick('SEMAKAN PAKSI', 412, LBL)}
      <div style={{position: 'absolute', left: X + 600, top: 614, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: '#050505', background: LBL, padding: '4px 10px', opacity: inK(T, 0.6)}}>ILUSTRASI</div>
      {slot(T, ENV.l1, E1, E2)}
      {slot(T, ENV.l2, E2, E3)}
      {slot(T, ENV.l3, E3, E4)}
      {slot(T, ENV.l4, E4, ENV_S + 1)}
      <div style={{position: 'absolute', left: X, top: 610, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: '#050505', background: AMBER, padding: '8px 14px', opacity: inK(T, E2 - 0.2)}}>{ENV.chip}</div>
      <div style={{position: 'absolute', left: x, top: EN.top, ...rise(inK(T, 0.2))}}><Envelope shut={shut} /></div>
      <div style={{position: 'absolute', left: x + EN.w + 14, top: EN.top + EN.h - 40, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL, opacity: inK(T, 0.8) * (1 - m2)}}>TIDAK PERLU DIISI</div>
      <Station i={0} name="ADUAN" k={inK(T, E2 - 0.3)} lit={m1 > 0.98 ? 1 : 0} />
      <Station i={1} name="SIASATAN" k={inK(T, E3 - 0.3)} lit={m2 > 0.98 ? 1 : 0} />
      <Station i={2} name="SEMAKAN BEBAS" note="TIDAK DINYATAKAN" hollow k={inK(T, E4 - 0.2)} lit={0} />
      {src(`${SRC_KPM}. GAMBARAN: ILUSTRASI`, 1000, inK(T, E2))}
    </div>
  );
};

// ---------- 3. counter-voice: select committee chair, town hall, 21 Nov 2025 (The Star, verbatim EN) ----------
export const CTR = {
  kick: 'SEBELUM INI, NOVEMBER 2025',
  who: 'Yeo Bee Yin',
  role: 'PENGERUSI JAWATANKUASA PILIHAN KHAS PARLIMEN, KETIKA ITU',
  q: 'Walaupun peti aduan di sekolah sepatutnya tanpa nama, peti itu diletakkan di lokasi yang terlalu terdedah.',
  src: 'SUMBER: THE STAR, 21 NOV 2025. TERJEMAHAN PAKSI',
};
const CQ = 1.0;
export const CTR_S = r20(CQ + readS(wordsOf(CTR.q)) + 1.4);
export const CounterBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CTR_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(CTR.kick, 412, LBL)}
      <div style={{position: 'absolute', left: X, top: 470, width: W, ...rise(inK(T, 0.2))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, color: INK}}>{CTR.who}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, lineHeight: 1.35, color: LBL, marginTop: 8}}>{CTR.role}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 690, width: W, boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.92)', padding: '26px 30px', ...rise(inK(T, CQ))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.16, color: INK, textWrap: 'balance'}}>{CTR.q}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: '#050505', background: LBL, padding: '3px 8px', display: 'inline-block', marginTop: 18}}>TERJEMAHAN</div>
      </div>
      {src(CTR.src, 1000, inK(T, CQ + 0.6))}
    </div>
  );
};
