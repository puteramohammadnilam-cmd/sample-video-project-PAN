// On-screen layers for RADAR wargasiku (Tue 24 Nov 2026 police statement, Kuala Terengganu): the road diagram drawn on the real map
// (hero, family "diagram: road on the real map"), the arrest card with the real Sinar police-quote crop, and the law card with the
// real AGC Akta 574 s.325 crop.
// Facts: research/plan_wargasiku.md (verbatim police quotes are the source of truth). Fixes in research/plan_monyet_wargasiku_advisor.md
// section WARGASIKU (W1 to W19) and "Both" are BINDING.
// SENSITIVE (violence allegation, nobody charged): allegation language only (disyaki, dipercayai, kata polis), "BELUM DIDAKWA" on the
// arrest beat, never three attackers (police: "individu yang berada di dalam Perodua Alza"), never "kemalangan kecil", never "cedera
// parah" for the victim (only as the name of the offence), no "hidung patah", no attacker dots, no contact animation, no video frame,
// no son's appeal, no suspect ages on screen, no gavel.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import type {Proj} from '../Radar';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

export const ASK = 'Apa patut pemandu buat dahulu selepas berlaku kemalangan?'; // advisor section 5; still needs the user's OK

// One constant for the remand line, re-checked against the result right before render (advisor W6): swap it here.
export const REMAND_STATUS = 'Polis mohon reman mereka di mahkamah pada Rabu, 25 Nov.';

export const S = {
  stamp: 'ILUSTRASI SAHAJA: BUKAN KEDUDUKAN SEBENAR KERETA', // T3
  cite: 'SUMBER: KETUA POLIS DAERAH KUALA TERENGGANU, 24 NOV',
  a: 'Sebuah Perodua Alza dipercayai melanggar belakang sebuah Skoda.', // police: "dipercayai melanggar bahagian belakang"
  b1: 'Skoda itu dipandu seorang wanita.',
  b2: 'Suaminya, 62 tahun, keluar untuk memeriksa kereta.',
  c1: 'Polis kata dia diserang individu dari Alza itu, dengan tumbukan, siku dan tendangan.', // police: "diserang ... individu yang berada di dalam Perodua Alza ... tumbukan, siku dan tendangan"
  c2: 'Dia cedera di muka dan dirawat di hospital.', // Sinar police text: injuries at face/nose/mouth, taken to HSNZ
  husband: 'SUAMI, 62 TAHUN',
  alza: 'PERODUA ALZA',
  skoda: 'SKODA',
  alzaTag: 'INDIVIDU DARI ALZA',
  katapolis: 'KATA POLIS',
  lorong: 'LORONG IKHWAN', // T3: the police's name (the '2' is OSM's)
  jalan: 'JALAN PASIR PANJANG',
  arrestKick: 'KENYATAAN POLIS, 24 NOV',
  arrest: 'Tiga lelaki ditahan.',
  belum: 'BELUM DIDAKWA',
  quoteCredit: 'TANGKAPAN SKRIN SINAR HARIAN, 24 NOV',
  law1: 'Kes disiasat bawah Seksyen 325 Kanun Keseksaan: sengaja menyebabkan kecederaan parah.',
  law2: 'Jika sabit kesalahan, penjara sehingga 7 tahun dan boleh didenda.',
  lawChip: 'AKTA 574, KANUN KESEKSAAN, S.325 (AGC)',
  known: 'Polis minta orang ramai jangan bertindak sendiri selepas kemalangan, dan serahkan pertikaian kepada pihak berkuasa.', // T6 // police: "tidak mengambil tindakan sendiri ... kemalangan" + "diserahkan kepada pihak berkuasa"
  knownSrc: 'KETUA POLIS DAERAH KUALA TERENGGANU, 24 NOV',
};

// ---------- shared looks ----------
export const WPS = 3; // house rule: 3 words a second; the user prefers a longer video over rushed text
export const rs = (words: number) => words / WPS;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number, i = 0.4) => life(s, at, 999, i, 0.01);
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));

/** SUMBER chip (pelajarmotor Cite style). */
const Chip: React.FC<{text: string; left: number; top: number; o: number; amber?: boolean; wrap?: boolean}> = ({text, left, top, o, amber, wrap}) => (
  <div style={{position: 'absolute', left, top, opacity: o, transform: `translateY(${(1 - o) * 8}px)`}}>
    <span style={{display: 'inline-block', whiteSpace: wrap ? 'normal' : 'nowrap', width: wrap ? 380 : undefined, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '30px', letterSpacing: 0.5, color: amber ? AMBER : '#d6d3ca', background: 'rgba(22,22,21,0.94)', border: `2px solid ${amber ? AMBER : '#4A4944'}`, padding: '3px 12px'}}>{text}</span>
  </div>
);

/** Outlined stamp that lands with a small scale-down (soft, no shake). */
const Stamp: React.FC<{text: string; k: number; left: number; top: number; rot?: number; size?: number}> = ({text, k, left, top, rot = -3, size = 34}) => (
  <div style={{position: 'absolute', left, top, opacity: Math.min(1, k * 2), transform: `rotate(${rot}deg) scale(${1.28 - 0.28 * k})`, transformOrigin: 'left center'}}>
    <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 3, color: AMBER, border: `4px solid ${AMBER}`, padding: '6px 18px', background: 'rgba(5,5,5,0.7)'}}>{text}</span>
  </div>
);

// ---------- hero: road diagram on the real map ----------
const JN: [number, number] = [5.3014, 103.1383]; // Lorong Ikhwan 2 west end meets Jalan Pasir Panjang (OSM)
const ROAD_DLON = 0.15; // Jalan Pasir Panjang drifts 0.15 deg lon per deg lat here (about 8.5 deg east of north)
const BAND_A = 0.9;
const BAND_W = 164;
const LANE = -36; // lateral offset of both cars (left lane)
const CAR_W = 60;
const CAR_L = 124;
const S_SKODA = 140;
const S_ALZA0 = -105;
const S_ALZA1 = S_SKODA - CAR_L; // front bumper touches the Skoda's rear: 140 - 62 - 62 = 16
const BAND_S0 = -175;
const BAND_S1 = 290;
export const SLOT = 885; // caption slot under the diagram

// timeline inside the hero (seconds after HERO_FROM)
const A_AT = 0.55;
const GLIDE = [1.0, 2.6];
export const CONTACT_AT = GLIDE[1];
const B1_AT = A_AT + rs(wordsOf(S.a)) + 0.1;
const B2_AT = B1_AT + rs(wordsOf(S.b1)) + 0.1;
const DOT_AT = B2_AT + 0.1;
export const COVER_AT = B2_AT + rs(wordsOf(S.b2)) - 0.4; // still of the hero for the cover is taken inside beat (b)
const C1_AT = B2_AT + rs(wordsOf(S.b2)) + 0.1;
const C2_AT = C1_AT + rs(wordsOf(S.c1)) - 0.05;
export const HERO_S = Math.round((C2_AT + rs(wordsOf(S.c2)) + 0.5) * 20) / 20;
export const HERO_AT = {A_AT, B1_AT, B2_AT, DOT_AT, C1_AT, C2_AT};

type Frame = {J: {x: number; y: number}; theta: number; at: (s: number, l: number) => {x: number; y: number}};
const frameOf = (proj: Proj): Frame => {
  const J = proj(JN[0], JN[1]);
  const P = proj(JN[0] + 0.003, JN[1] + ROAD_DLON * 0.003);
  const dx = P.x - J.x;
  const dy = P.y - J.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  return {J, theta: (Math.atan2(ux, -uy) * 180) / Math.PI, at: (s, l) => ({x: J.x + ux * s + nx * l, y: J.y + uy * s + ny * l})};
};

const Car: React.FC<{f: Frame; s: number; fill: string; edge: string; outline?: boolean; o: number}> = ({f, s, fill, edge, outline, o}) => {
  const c = f.at(s, LANE);
  return (
    <div style={{position: 'absolute', left: c.x - CAR_W / 2, top: c.y - CAR_L / 2, width: CAR_W, height: CAR_L, boxSizing: 'border-box', borderRadius: 14, background: fill, border: `4px solid ${edge}`, transform: `rotate(${f.theta}deg)`, opacity: o, boxShadow: outline ? `0 0 0 6px rgba(255,176,0,0.28), 0 0 0 9px ${AMBER}` : 'none'}}>
      <div style={{position: 'absolute', left: 8, right: 8, top: 22, height: 26, borderRadius: 6, background: 'rgba(5,5,5,0.55)'}} />
      <div style={{position: 'absolute', left: 8, right: 8, top: 78, height: 20, borderRadius: 6, background: 'rgba(5,5,5,0.4)'}} />
    </div>
  );
};

const SideLabel: React.FC<{x: number; y: number; text: string; o: number; amber?: boolean; right?: boolean; fill?: boolean}> = ({x, y, text, o, amber, right, fill = true}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${right ? '0' : '-100%'}, -50%)`, opacity: o}}>
    <span style={{display: 'inline-block', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.2, color: amber ? AMBER : INK, background: fill ? 'rgba(5,5,5,0.88)' : 'transparent', border: `2px solid ${amber ? AMBER : '#6A6963'}`, padding: '2px 10px'}}>{text}</span>
  </div>
);

export const HeroBeat: React.FC<{t: number; from: number; to: number; proj: Proj}> = ({t, from, to, proj}) => {
  const k = life(t, from - 0.1, to, 0.3, 0.45);
  if (k <= 0) return null;
  const T = t - from;
  const f = frameOf(proj);
  const band = ease(prog(T, 0.05, 0.9, CAMERA));
  const carsIn = prog(T, 0.5, 0.95, ARRIVE);
  const glide = ease((T - GLIDE[0]) / (GLIDE[1] - GLIDE[0]));
  const sAlza = S_ALZA0 + (S_ALZA1 - S_ALZA0) * glide;
  const dim = 1 - 0.45 * prog(T, C1_AT - 0.2, C1_AT + 0.4, CAMERA);
  const outline = prog(T, C1_AT + 0.2, C1_AT + 0.6, ARRIVE);
  const mid = f.at((BAND_S0 + BAND_S1) / 2, 0);
  const bandH = BAND_S1 - BAND_S0;
  const lane = f.at(0, 0);
  const dotK = prog(T, DOT_AT, DOT_AT + 0.6, ARRIVE);
  const dot = f.at(S_SKODA - CAR_L / 2 + 14, LANE - (CAR_W / 2 + 10) * dotK - 8 * (1 - dotK)); // T4: passenger side (left, RHD)
  const lab = (s: number, l: number) => f.at(s, l);
  const aPos = lab(sAlza, LANE - CAR_W / 2 - 14);
  const kPos = lab(S_SKODA, LANE - CAR_W / 2 - 14);
  const cite = (at: number) => on(T, at, 0.4);
  // caption slot
  const slot = (at: number, to2: number) => life(T, at, to2, 0.4, 0.3);
  const textLine: React.CSSProperties = {...said, fontSize: 40, width: 768};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        {/* ink road band on the real bearing, drawn once from the south end */}
        <div style={{position: 'absolute', left: mid.x - BAND_W / 2, top: mid.y - bandH / 2, width: BAND_W, height: bandH, transform: `rotate(${f.theta}deg)`, clipPath: `inset(${(1 - band) * 100}% 0 0 0)`, background: `rgba(8,8,7,${BAND_A})`, borderLeft: '4px solid #8C8C88', borderRight: '4px solid #8C8C88', boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: BAND_W / 2 - 2, top: 0, bottom: 0, width: 4, backgroundImage: 'repeating-linear-gradient(180deg, #6A6963 0 22px, transparent 22px 44px)'}} />
        </div>
        {/* Lorong Ikhwan 2: due east from the junction */}
        <div style={{position: 'absolute', left: lane.x + BAND_W / 2 - 2, top: lane.y - 5, width: 250 * band, height: 10, background: 'rgba(8,8,7,0.9)', borderTop: '3px solid #8C8C88', borderBottom: '3px solid #8C8C88', boxSizing: 'border-box'}} />
        <SideLabel x={lane.x + BAND_W / 2 + 70} y={lane.y + 30} text={S.lorong} o={prog(T, 0.7, 1.1, ARRIVE)} right fill={false} />
        <div style={{position: 'absolute', left: lab(212, BAND_W / 2 + 36).x, top: lab(212, BAND_W / 2 + 36).y, transform: `translate(-50%, -50%) rotate(${f.theta - 90}deg)`, opacity: prog(T, 0.8, 1.2, ARRIVE) * 0.9}}>
          <span style={{whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: LBL}}>{S.jalan}</span>
        </div>
        <Car f={f} s={S_SKODA} fill="#D6D4CB" edge="#F2F0E8" o={carsIn} />
        <Car f={f} s={sAlza} fill="#3A3935" edge="#A9A8A2" outline={outline > 0.5} o={carsIn} />
        <SideLabel x={kPos.x} y={kPos.y} text={S.skoda} o={carsIn} />
        <SideLabel x={aPos.x} y={aPos.y} text={S.alza} o={carsIn} />
        <div style={{position: 'absolute', left: aPos.x, top: aPos.y + 44, transform: 'translate(-100%, -50%)', opacity: outline}}>
          <span style={{display: 'inline-block', whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.2, color: '#050505', background: AMBER, padding: '3px 10px'}}>{S.alzaTag}</span>
        </div>
        {dotK > 0 ? (
          <>
            <div style={{position: 'absolute', left: dot.x - 15, top: dot.y - 15, width: 30, height: 30, borderRadius: 15, background: AMBER, border: '4px solid #050505', boxSizing: 'border-box', opacity: dotK}} />
            <SideLabel x={dot.x - 34} y={dot.y} text={S.husband} o={dotK} amber />
          </>
        ) : null}
      </div>
      <Chip text={S.stamp} left={X0} top={412} o={prog(T, 0.3, 0.7, ARRIVE)} wrap />
      {/* caption slot: one set of lines at a time */}
      <div style={{position: 'absolute', left: X0, top: SLOT, ...textLine, ...rise(slot(A_AT, B1_AT + 0.2), 10)}}>{S.a}</div>
      <div style={{position: 'absolute', left: X0, top: SLOT, ...textLine, ...rise(slot(B1_AT, C1_AT - 0.1), 10)}}>{S.b1}</div>
      <div style={{position: 'absolute', left: X0, top: SLOT + 52, ...textLine, ...rise(slot(B2_AT, C1_AT - 0.1), 10)}}>{S.b2}</div>
      <Chip text={S.cite} left={X0} top={SLOT + 160} o={life(T, A_AT + 0.4, C1_AT - 0.1, 0.4, 0.3)} />
      <Stamp text={S.katapolis} k={prog(T, C1_AT, C1_AT + 0.45, ARRIVE)} left={X0} top={SLOT - 6} rot={-2} size={28} />
      <div style={{position: 'absolute', left: X0, top: SLOT + 56, ...textLine, width: 840, ...rise(slot(C1_AT + 0.05, C2_AT + 0.1), 10)}}>{S.c1}</div>
      <div style={{position: 'absolute', left: X0, top: SLOT + 56, ...textLine, width: 840, ...rise(slot(C2_AT, 999), 10)}}>{S.c2}</div>
      <Chip text={S.cite} left={X0} top={SLOT + 170} o={cite(C1_AT + 0.5)} />
    </div>
  );
};

// ---------- arrest card: arrests, remand status, BELUM DIDAKWA, real Sinar police-quote crop ----------
const AR_AT = [0.2, 0.2 + rs(wordsOf(S.arrest)) + 0.15];
const STAMP_AT = AR_AT[1] + 1.0; // T1: BELUM DIDAKWA holds 3 s or more
export const STAMP_CUE = STAMP_AT;
const QUOTE_AT = AR_AT[1] + 0.9;
export const ARREST_S = Math.round((AR_AT[1] + rs(wordsOf(REMAND_STATUS)) + 1.6) * 20) / 20;
const QW = 640;
const QH = Math.round((275 * QW) / 900);
const QK = QW / 900;
// T2: 'individu yang berada di dalam Perodua Alza' on the quote's 2nd line, x 110 to 866, y 52 to 104 (pixel scan)
const QBOX = {x: 108, y: 52, w: 760, h: 54};

export const ArrestCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.4, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 452, width: 768, ...said, fontSize: 62, ...rise(on(T, AR_AT[0]))}}>{S.arrest}</div>
      <div style={{position: 'absolute', left: X0, top: 540, width: 768, ...said, fontSize: 40, ...rise(on(T, AR_AT[1]))}}>{REMAND_STATUS}</div>
      <Stamp text={S.belum} k={prog(T, STAMP_AT, STAMP_AT + 0.45, ARRIVE)} left={X0} top={650} />
      <Chip text={S.cite} left={X0} top={738} o={on(T, AR_AT[0] + 0.5)} />
      <div style={{position: 'absolute', left: X0, top: 796, width: QW, height: QH, ...rise(on(T, QUOTE_AT), 10)}}>
        <Img src={staticFile('radar/wargasiku/sinar_quote.png')} style={{width: '100%', height: '100%', display: 'block', border: '3px solid #8C9690', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: QBOX.x * QK, top: QBOX.y * QK, width: QBOX.w * QK, height: QBOX.h * QK, boxSizing: 'border-box', border: `3px solid ${AMBER}`, background: 'rgba(255,176,0,0.18)', opacity: prog(T, QUOTE_AT + 0.6, QUOTE_AT + 1.0, ARRIVE)}} />
        <div style={{position: 'absolute', left: 0, top: QH + 8, ...kick, fontSize: 22, whiteSpace: 'nowrap'}}>{S.quoteCredit}</div>
      </div>
    </div>
  );
};

// ---------- law card: two lines + the real AGC crop as a still strip, one amber box over "seven years" ----------
const L_AT = [0.2, 0.2 + rs(wordsOf(S.law1)) + 0.1];
const STRIP_AT = 0.7;
const BOX_AT = L_AT[1] + 0.2;
export const LAW_S = Math.round((L_AT[1] + rs(wordsOf(S.law2)) + 0.6) * 20) / 20;
const AW = 768;
const AH = Math.round((340 * AW) / 1402);
const AK = AW / 1402;
// "seven years," sits on the clause's third text line: x 609 to 860, y 244 to 287 in the 1402 x 340 crop (found by scanning the pixels)
const BOX = {x: 598, y: 236, w: 274, h: 60};

export const LawCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.4, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const box = prog(T, BOX_AT, BOX_AT + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, width: 768, ...said, fontSize: 40, ...rise(on(T, L_AT[0]))}}>{S.law1}</div>
      <div style={{position: 'absolute', left: X0, top: 596, width: AW, height: AH, ...rise(on(T, STRIP_AT), 10)}}>
        <Img src={staticFile('radar/wargasiku/akta574_s325.png')} style={{width: '100%', height: '100%', display: 'block', border: '3px solid #8C9690', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: BOX.x * AK, top: BOX.y * AK, width: BOX.w * AK, height: BOX.h * AK, boxSizing: 'border-box', border: `4px solid ${AMBER}`, background: 'rgba(255,176,0,0.18)', opacity: box, transform: `scale(${1.15 - 0.15 * box})`}} />
      </div>
      <Chip text={S.lawChip} left={X0} top={596 + AH + 14} o={on(T, STRIP_AT + 0.3)} />
      <div style={{position: 'absolute', left: X0, top: 596 + AH + 76, width: 768, ...said, fontSize: 40, ...rise(on(T, L_AT[1]))}}>{S.law2}</div>
    </div>
  );
};
