// RADAR SPM Moral didakwa bocor (25 Nov 2026) hero beats. Facts: research/radar_spmbocor_facts.md; plan research/plan_spmbocor.md;
// advisor fixes research/plan_spmbocor_advisor.md (S-numbers below).
// Beat 1: the real Kosmo report (headline strip, a visible gap, LP's reply paragraph). Beat 2, hero family CLAIMS BOARD: four
// earlier SPM leak claims by report date, each DINAFIKAN with who denied it and the outlet; then today's Moral card, larger, dashed,
// BELUM ADA KEPUTUSAN, held over 4 s with "rekod lama bukan jawapan kes ini" (S-board: a record, not a prediction).
// Never on screen: the viral screenshots, the poster's handle, exam times, "bocor" as fact, any OSA penalty (Akta beat cut, S3).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';

export const X0 = 112;
export const W0 = 818; // clear of TikTok's right rail
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const PAPER = '#EDE7D3';
const DARK = '#26241C';
const SUB = '#6E6856';

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};

// Scene lengths: about 3 words a second over everything new on screen in the scene.
export const KOSMO_S = 7.0; // 3 kicker + 9 line + 7 label words; the crop proves LP's reply
export const PAST_S = 13.0; // 4 kicker + 8 line + 2 header + 4 cards x ~9 words (same layout each row, stamp repeats)
export const NOW_S = 5.6; // 7 kicker + 7 line + 8 card words; today's card held > 4 s (Fable)
export const BOARD_S = PAST_S + NOW_S;
export const HERO_S = KOSMO_S + BOARD_S;

// ---------- beat 1: the real Kosmo report ----------
type Crop = {src: string; w: number; h: number; hl: [number, number, number, number][]}; // hl: [x0, x1, y0, y1] in image px
/** kosmo_lp_card.png (1040x644): headline strip (0-240), grey gap band "[ ... ] PERENGGAN SELEPASNYA" (240-284), LP paragraph + quote. */
const KOSMO_LP: Crop = {src: 'radar/spmbocor/kosmo_lp_card.png', w: 1040, h: 644, hl: [[16, 1014, 534, 582], [16, 549, 583, 630]]}; // V10: stop after 'lanjut,"' (word gap 512-525)
const CARD = {x: X0, y: 600, w: 680}; // ends ~1021: above most of the head block's shade (V3; shade starts y 970)

const Highlight: React.FC<{crop: Crop; k: number}> = ({crop, k}) => (
  <>
    {crop.hl.map(([x0, x1, y0, y1], i) => {
      const ki = prog(k * crop.hl.length, i, i + 1);
      return <div key={i} style={{position: 'absolute', left: `${(x0 / crop.w) * 100}%`, width: `${((x1 - x0) / crop.w) * 100 * ki}%`, top: `${(y0 / crop.h) * 100}%`, height: `${((y1 - y0) / crop.h) * 100}%`, background: 'rgba(255,176,0,0.3)', borderBottom: `4px solid ${AMBER}`}} />;
    })}
  </>
);

export const KosmoBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, KOSMO_S, 0.4, 0.3);
  if (k <= 0) return null;
  const crop = KOSMO_LP;
  const h = (CARD.w / crop.w) * crop.h;
  const zoom = 1 + 0.03 * prog(T, 0, KOSMO_S);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: h, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,0.6)', ...rise(prog(T, 0.1, 0.6, ARRIVE), 16)}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 80%'}}>
          <Img src={staticFile(crop.src)} style={{width: '100%', height: '100%', display: 'block'}} />
          <Highlight crop={crop} k={prog(T, 1.0, 3.4)} />
        </div>
      </div>
      {/* S2: not "tangkap layar", which reads as the leaked screenshot */}
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y + h + 10, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>LAPORAN KOSMO, 25 NOV 2026, 3.49 PTG</div>
    </div>
  );
};

// ---------- beat 2 (hero): claims board ----------
type Claim = {when: string; what: string; who: string};
const PAST: Claim[] = [
  {when: '19 DIS 2024', what: 'Ujian Bertutur BI', who: 'OLEH MENTERI (THE STAR)'},
  {when: '9 JAN 2025', what: 'Kertas Sejarah', who: 'OLEH KPM (THE STAR)'},
  {when: '11 NOV 2025', what: 'Ujian Bertutur BM dan BI', who: 'OLEH KPM (MALAYSIA GAZETTE)'},
  {when: '3 NOV 2026', what: 'Ujian Bertutur BI', who: 'OLEH LP (KOSMO)'},
];
const ROW = {y0: 598, h: 72, gap: 6};
const NOW = {y: ROW.y0 + 4 * (ROW.h + ROW.gap) + 6, h: 92}; // ends ~1008: clear of the head block's shade (V3)
const LAND = [0.5, 1.9, 3.3, 4.7]; // card i slides in; its stamp hits STAMP_AFTER later
export const STAMP_AFTER = 0.6;
const DATE_W = 200;
const TX = DATE_W + 22;

const Row: React.FC<{i: number; c: Claim; T: number}> = ({i, c, T}) => {
  const a = LAND[i];
  const k = prog(T, a, a + 0.45, ARRIVE);
  if (k <= 0) return null;
  const s = prog(T, a + STAMP_AFTER, a + STAMP_AFTER + 0.35, STAMP);
  return (
    <div style={{position: 'absolute', left: X0, top: ROW.y0 + i * (ROW.h + ROW.gap), width: W0, height: ROW.h, borderRadius: 6, background: PAPER, boxShadow: '0 10px 22px rgba(0,0,0,0.5)', opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: DATE_W, borderRight: '2px dashed #B9B29C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 0.5, color: DARK, whiteSpace: 'nowrap'}}>{c.when}</div>
      <div style={{position: 'absolute', left: TX, top: 3, fontFamily: SANS, fontWeight: 800, fontSize: 27, lineHeight: 1.05, letterSpacing: -0.3, color: DARK, whiteSpace: 'nowrap'}}>{c.what}</div>
      <div style={{position: 'absolute', left: TX, bottom: 5, display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap'}}>
        <div style={{padding: '1px 8px', border: `3px solid ${s > 0 ? '#C98A00' : 'transparent'}`, borderRadius: 4, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: '#A86F00', opacity: Math.min(1, s * 1.6), transform: `rotate(-3deg) scale(${1.5 - 0.5 * s})`}}>DINAFIKAN</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.3, color: SUB, opacity: s}}>{c.who}</div>
      </div>
    </div>
  );
};

const Now: React.FC<{T: number}> = ({T}) => {
  const k = prog(T, PAST_S, PAST_S + 0.5, ARRIVE);
  if (k <= 0) return null;
  const chip = prog(T, PAST_S + 0.7, PAST_S + 1.1, STAMP);
  const pulse = 0.85 + 0.15 * Math.abs(Math.sin((T - PAST_S) * 2.2));
  return (
    <div style={{position: 'absolute', left: X0, top: NOW.y, width: W0, height: NOW.h, borderRadius: 8, border: `4px dashed ${AMBER}`, background: 'rgba(5,5,5,0.7)', opacity: k, transform: `scale(${0.92 + 0.08 * k})`, transformOrigin: '50% 50%', boxShadow: `0 0 ${28 * k}px rgba(255,176,0,0.25)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: DATE_W, borderRight: `2px dashed ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 0.5, color: AMBER, whiteSpace: 'nowrap'}}>25 NOV 2026</div>
      <div style={{position: 'absolute', left: TX, top: 8, fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.05, color: INK, whiteSpace: 'nowrap'}}>Kertas Pendidikan Moral</div>
      <div style={{position: 'absolute', left: TX, bottom: 9, display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap'}}>
        <div style={{padding: '3px 10px', background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, borderRadius: 4, opacity: Math.min(1, chip * 1.5) * (T > PAST_S + 1.3 ? pulse : 1), transform: `scale(${0.7 + 0.3 * chip})`}}>BELUM ADA KEPUTUSAN</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.3, color: LBL, opacity: chip}}>SUMBER: KOSMO</div>
      </div>
    </div>
  );
};

export const BoardBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, BOARD_S, 0.3, 0.35);
  if (k <= 0) return null;
  const drift = 1 + 0.012 * prog(T, 0, BOARD_S);
  const dim = 1 - 0.25 * prog(T, PAST_S, PAST_S + 0.6); // the old rows step back when today's card lands
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${drift})`, transformOrigin: '50% 45%'}}>
      <div style={{position: 'absolute', left: X0, top: ROW.y0 - 30, width: DATE_W, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, opacity: prog(T, 0.3, 0.7)}}>TARIKH LAPORAN</div>
      <div style={{opacity: dim}}>
        {PAST.map((c, i) => <Row key={i} i={i} c={c} T={T} />)}
      </div>
      <Now T={T} />
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
export const Lines: React.FC<{T: number}> = ({T}) => {
  const B = KOSMO_S;
  const N = KOSMO_S + PAST_S;
  const items: [number, number, string, React.ReactNode][] = [
    [0.1, B, 'JAWAPAN LEMBAGA PEPERIKSAAN', <>LP minta individu itu {amber('hantar maklumat')} untuk siasatan lanjut.</>],
    [B + 0.1, N - 0.1, 'SEKURANG-KURANGNYA 4, BUKAN SENARAI PENUH', <>Sejak Dis 2024, {amber('4 dakwaan')} bocor soalan SPM dinafikan.</>],
    [N, HERO_S, 'REKOD LAMA BUKAN JAWAPAN KES INI', <>Dakwaan kali ini {amber('belum ada keputusan rasmi.')}</>],
  ];
  return (
    <>
      {items.map(([a, b, kk, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{kk}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

export const CUE_AT = {
  kosmo: 0,
  board: KOSMO_S,
  land: LAND.map((a) => KOSMO_S + a),
  stamp: LAND.map((a) => KOSMO_S + a + STAMP_AFTER),
  now: KOSMO_S + PAST_S,
};
