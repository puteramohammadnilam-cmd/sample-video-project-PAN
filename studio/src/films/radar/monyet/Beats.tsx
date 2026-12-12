// On-screen layers for RADAR monyet (Wed 25 Nov 2026): floor plan hero (ILUSTRASI: window, buaian, dapur, a dot labelled MONYET
// on a dashed LALUAN DIPERCAYAI path in and out the same window), the hospital line over the map, the Perhilitan operation strip
// (DICADANG, Rabu 25 Nov to Selasa 1 Dis) with the real Sinar quote crop, and the sign-off (status + Perhilitan hotline).
// SENSITIVE (minor): no name, no parents' details, no photo, no house, no figure of the baby or mother, no wound description
// beyond "cedera di muka". Allegation wording: dipercayai, kata polis. Kampung named once only, as the operation area (Q1).
// Every string traces to research/plan_monyet.md (verbatim quotes); advisor fixes M1 to M20 in plan_monyet_wargasiku_advisor.md bind.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {FPS} from '../../../lib/theme';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {Cite} from '../../pelajarmotor/Parts';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

// Re-checked right before render (B2): baby's condition, whether the operation started, any capture.
export const STATUS = 'Keadaan terkini bayi itu belum dimaklumkan.';

export const S = {
  illus: 'ILUSTRASI, BUKAN RUMAH SEBENAR',
  src: 'SUMBER: KETUA POLIS DAERAH SUNGAI BULOH, 24 NOV',
  // Sinar 805881 / Utusan (police): "ketika ibu mangsa berada di dapur, manakala bayi berkenaan sedang tidur di dalam buaian di ruang tamu"
  l1: 'Bayi tidur dalam buaian di ruang tamu, ibunya di dapur.',
  // police: "Monyet berkenaan dipercayai memasuki rumah melalui tingkap yang terbuka"
  l2: 'Seekor monyet dipercayai masuk melalui tingkap yang terbuka.',
  // police: "ibu mangsa terdengar jeritan sebelum mendapati seekor monyet berada berhampiran bayinya"
  l3: 'Ibu terdengar jeritan dan dapati seekor monyet dekat bayinya.',
  // police: "sebelum melarikan diri menerusi laluan sama" (M4)
  l4: 'Ia dipercayai lari melalui tingkap yang sama.',
  // police: "dibawa ke Hospital Sungai Buloh"; "diklasifikasikan sebagai Rujuk Lain Agensi (ROA) kepada ... Perhilitan" (M17)
  h1: 'Bayi itu dibawa ke Hospital Sungai Buloh.',
  h2: 'Polis rujuk kes ini kepada Perhilitan.',
  opKick: 'OPERASI PERHILITAN',
  // KP Perhilitan (Sinar 806023): "operasi dicadang digerakkan bermula Rabu sehingga Selasa depan" + "di sekitar Kampung Paya Jaras Tengah" (M5)
  o1: 'Perhilitan cadang jalankan operasi tangkap monyet liar di sekitar Kampung Paya Jaras Tengah, Rabu hingga Selasa depan.',
  // KP: "dijalankan secara berterusan sebelum dilepaskan ke habitat asalnya nanti"
  o2: 'Monyet yang ditangkap akan dilepaskan ke habitat asal.',
  opSrc: 'SUMBER: PERHILITAN, MELALUI SINAR HARIAN, 24 NOV', // M6: single source
  unknownHead: 'BELUM DIKETAHUI',
  appeal: 'Nampak monyet liar dekat rumah? Hubungi Perhilitan:', // M16, PAKSI's pairing (M9)
  hotline: '1-800-88-5151',
  hotSrc: 'SUMBER: WILDLIFE.GOV.MY',
  sources: 'SUMBER: KETUA POLIS DAERAH SUNGAI BULOH (SINAR HARIAN, UTUSAN, 24 NOV), KETUA PENGARAH PERHILITAN (SINAR HARIAN, 24 NOV), WILDLIFE.GOV.MY.',
};

export const STEP_SFX = 'bil/sfxn/step.mp3'; // hero sound (M11): one soft step as the path enters, one as it leaves; nothing at the buaian

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const rs = (s: string, min = 0) => Math.max(min, wordsOf(s) / 3); // reading seconds at 3 words a second
const GAP = 0.25;

// ---------- hero: floor plan ----------
const PX0 = X0;
const PX1 = 880;
const PY0 = 500;
const PY1 = 830;
const WALL_X = 600; // ruang tamu | dapur
const WIN: [number, number] = [205, 325]; // gap in the top wall
const CRADLE = {x: 390, y: 612, w: 120, h: 62};
// dashed path: outside, through the window, stops with a clear gap before the buaian (M13)
const PATH: [number, number][] = [[265, 418], [265, 500], [288, 546], [326, 580]];
export const PLAN_CX = (PX0 + PX1) / 2;
export const PLAN_CY = (PY0 + PY1) / 2;

const L_AT = [0.5];
L_AT.push(L_AT[0] + rs(S.l1) + GAP);
L_AT.push(L_AT[1] + rs(S.l2) + GAP);
L_AT.push(L_AT[2] + rs(S.l3) + GAP);
const L_END = L_AT[3] + rs(S.l4) + 0.55;
const SHRINK = 0.9;
export const PLAN_S = Math.round((L_END + SHRINK) * 20) / 20;
const PATH_IN: [number, number] = [L_AT[1] + 0.25, L_AT[1] + 1.85];
const PATH_OUT: [number, number] = [L_AT[3] + 0.2, L_AT[3] + 1.6];

const segLen = (a: [number, number], b: [number, number]) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const PATH_LEN = PATH.slice(1).reduce((s, p, i) => s + segLen(PATH[i], p), 0);
/** Polyline from the start up to fraction k of its length, and the end point. */
const partial = (k: number): {pts: [number, number][]; end: [number, number]} => {
  let left = Math.max(0, Math.min(1, k)) * PATH_LEN;
  const pts: [number, number][] = [PATH[0]];
  for (let i = 1; i < PATH.length; i++) {
    const L = segLen(PATH[i - 1], PATH[i]);
    if (left >= L) {
      pts.push(PATH[i]);
      left -= L;
      continue;
    }
    const f = L === 0 ? 0 : left / L;
    const p: [number, number] = [PATH[i - 1][0] + (PATH[i][0] - PATH[i - 1][0]) * f, PATH[i - 1][1] + (PATH[i][1] - PATH[i - 1][1]) * f];
    pts.push(p);
    return {pts, end: p};
  }
  return {pts, end: PATH[PATH.length - 1]};
};

export const FloorPlan: React.FC<{t: number; from: number; to: number; target: [number, number]}> = ({t, from, to, target}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.25);
  if (k <= 0) return null;
  const T = t - from;
  const draw = prog(T, 0.05, 0.6, ARRIVE);
  const shrink = prog(T, L_END, L_END + SHRINK, CAMERA);
  const words = 1 - prog(T, L_END - 0.3, L_END + 0.05, LEAVE); // text and chips leave before the plan flies into the ring
  const lit1 = life(T, L_AT[0], L_AT[1] + 0.3, 0.4, 0.4); // amber budget (S8): back to ink when the route starts
  const winLit = life(T, L_AT[1], 999, 0.4, 0.01);
  const inK = prog(T, PATH_IN[0], PATH_IN[1], CAMERA);
  const outK = prog(T, PATH_OUT[0], PATH_OUT[1], CAMERA);
  // the dot rides in to the stop point, then back out along the same path; the trail stays (it is the believed route)
  const trail = partial(inK);
  const dotAt = outK > 0 ? partial(1 - outK).end : trail.end;
  const dotK = inK > 0 ? 1 - prog(T, PATH_OUT[1] - 0.25, PATH_OUT[1] + 0.1, LEAVE) : 0;
  const line = (i: number) => life(T, L_AT[i], i < 3 ? L_AT[i + 1] + 0.05 : 999, 0.4, 0.3);
  const dx = (target[0] - PLAN_CX) * shrink;
  const dy = (target[1] - PLAN_CY) * shrink;
  const sc = 1 - 0.96 * shrink;
  const wall = {stroke: INK, strokeWidth: 5, strokeLinecap: 'square' as const, opacity: 0.9};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${PLAN_CX}px ${PLAN_CY}px`, transform: `translate(${dx}px, ${dy}px) scale(${sc})`, opacity: 1 - 0.85 * shrink}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}} opacity={draw}>
          {/* opaque floor: the map ring under the plan never shows through */}
          <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} fill="rgb(9,9,8)" />
          {/* dapur lights with the first line */}
          <rect x={WALL_X} y={PY0} width={PX1 - WALL_X} height={PY1 - PY0} fill={AMBER} opacity={0.1 * lit1} />
          {/* outer walls, top wall broken by the window */}
          <line x1={PX0} y1={PY0} x2={WIN[0]} y2={PY0} {...wall} />
          <line x1={WIN[1]} y1={PY0} x2={PX1} y2={PY0} {...wall} />
          <line x1={PX1} y1={PY0} x2={PX1} y2={PY1} {...wall} />
          <line x1={PX1} y1={PY1} x2={PX0} y2={PY1} {...wall} />
          <line x1={PX0} y1={PY1} x2={PX0} y2={PY0} {...wall} />
          {/* inner wall with a doorway */}
          <line x1={WALL_X} y1={PY0} x2={WALL_X} y2={640} {...wall} />
          <line x1={WALL_X} y1={722} x2={WALL_X} y2={PY1} {...wall} />
          {/* open casement: two panes swung outward */}
          <line x1={WIN[0]} y1={PY0} x2={WIN[0] + 32} y2={PY0 - 34} stroke={winLit > 0 ? AMBER : INK} strokeWidth={4} />
          <line x1={WIN[1]} y1={PY0} x2={WIN[1] - 32} y2={PY0 - 34} stroke={winLit > 0 ? AMBER : INK} strokeWidth={4} />
          {/* buaian: empty outline, no figure */}
          <rect x={CRADLE.x} y={CRADLE.y} width={CRADLE.w} height={CRADLE.h} rx={30} fill="rgba(12,12,10,0.9)" stroke={lit1 > 0.5 ? AMBER : '#8C8C88'} strokeWidth={4} />
          {/* believed route, dashed */}
          {inK > 0 ? <polyline points={trail.pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={AMBER} strokeWidth={5} strokeDasharray="12 9" opacity={0.95} /> : null}
          {dotK > 0 ? <circle cx={dotAt[0]} cy={dotAt[1]} r={12} fill={AMBER} opacity={dotK} /> : null}
        </svg>
        <div style={{position: 'absolute', left: CRADLE.x, top: CRADLE.y, width: CRADLE.w, height: CRADLE.h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: lit1 > 0.5 ? AMBER : LBL, opacity: draw}}>BUAIAN</div>
        <div style={{position: 'absolute', left: PX0 + 26, top: PY1 - 46, ...kick, opacity: draw}}>RUANG TAMU</div>
        <div style={{position: 'absolute', left: WALL_X + 26, top: PY1 - 46, ...kick, color: lit1 > 0.5 ? AMBER : LBL, opacity: draw}}>DAPUR</div>
        <div style={{position: 'absolute', left: WIN[1] + 22, top: PY0 - 48, ...kick, color: winLit > 0 ? AMBER : LBL, opacity: draw}}>TINGKAP TERBUKA</div>
        <div style={{position: 'absolute', left: 330, top: 528, ...kick, fontSize: 22, color: AMBER, opacity: prog(T, PATH_IN[1] - 0.4, PATH_IN[1], ARRIVE) * words}}>LALUAN DIPERCAYAI</div>
        {dotK > 0 ? (
          <div style={{position: 'absolute', left: dotAt[1] < PY0 + 6 ? dotAt[0] - 52 : dotAt[0] - 136, top: dotAt[1] < PY0 + 6 ? dotAt[1] - 52 : dotAt[1] - 18, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#050505', background: AMBER, padding: '2px 10px', opacity: dotK * words}}>MONYET</div>
        ) : null}
      </div>
      <div style={{opacity: words}}>
        <Cite text={S.illus} top={PY1 + 16} o={draw} left={X0} calc />
        {[S.l1, S.l2, S.l3, S.l4].map((s, i) => (
          <div key={i} style={{position: 'absolute', left: X0, top: 912, width: 800, ...said, ...rise(line(i), 10)}}>{s}</div>
        ))}
        <Cite text={S.src} top={1036} o={draw} left={X0} />
      </div>
      {[PATH_IN[0], PATH_OUT[0]].map((s, i) => (
        <Sequence key={i} from={Math.round((from + s) * FPS)} durationInFrames={FPS}>
          <Audio src={staticFile(STEP_SFX)} volume={0.18} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- hospital + police referral, over the map with the area ring ----------
const H2_AT = 0.3 + rs(S.h1) + 0.1;
export const HOSP_S = Math.round((H2_AT + rs(S.h2) + 0.5) * 20) / 20;

export const HospCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.05, to, 0.4, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', left: X0 - 24, top: 820, width: 848, padding: '22px 24px 20px', boxSizing: 'border-box', background: 'rgba(8,8,7,0.9)', borderLeft: `6px solid ${AMBER}`, opacity: k}}>
      <div style={{...said, fontSize: 40, ...rise(life(T, 0.3, 99, 0.4, 0.01), 10)}}>{S.h1}</div>
      <div style={{...said, fontSize: 40, marginTop: 10, ...rise(life(T, H2_AT, 99, 0.4, 0.01), 10)}}>{S.h2}</div>
      <div style={{position: 'relative', height: 44}}>
        <Cite text={S.src} top={12} o={life(T, 0.5, 99, 0.4, 0.01)} left={0} />
      </div>
    </div>
  );
};

// ---------- Perhilitan operation strip (DICADANG) ----------
const DAYS: {d: number; m: string}[] = [{d: 25, m: 'NOV'}, {d: 26, m: 'NOV'}, {d: 27, m: 'NOV'}, {d: 28, m: 'NOV'}, {d: 29, m: 'NOV'}, {d: 30, m: 'NOV'}, {d: 1, m: 'DIS'}];
const CELL_W = 110;
const CELL_GAP = 6;
const STRIP_TOP = 456;
const CELL_H = 86;
const cellX = (i: number) => X0 + i * CELL_W;
const O1_AT = 0.6;
const O2_AT = O1_AT + rs(S.o1) - 0.2;
export const OP_S = Math.round((O2_AT + rs(S.o2) + 0.6) * 20) / 20;
const CROP_W = 800;
const CROP_H = Math.round((184 * CROP_W) / 966);

export const OpCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const strip = prog(T, 0.1, 0.5, ARRIVE);
  const bar = prog(T, 0.5, 1.5, CAMERA);
  const c0 = cellX(0) + (CELL_W - CELL_GAP) / 2;
  const c6 = cellX(6) + (CELL_W - CELL_GAP) / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 408, ...kick, color: AMBER, ...rise(strip, 8)}}>{S.opKick}</div>
      {DAYS.map((c, i) => {
        const end = i === 0 || i === 6;
        return (
          <div key={i} style={{position: 'absolute', left: cellX(i), top: STRIP_TOP, width: CELL_W - CELL_GAP, height: CELL_H, boxSizing: 'border-box', border: `3px solid ${end ? AMBER : '#4A4944'}`, background: 'rgba(12,12,10,0.9)', opacity: strip, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: -1, color: end ? AMBER : INK}}>{c.d}</span>
            <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>{c.m}</span>
          </div>
        );
      })}
      {/* dashed bar: proposed, not confirmed (M5) */}
      <div style={{position: 'absolute', left: c0, top: STRIP_TOP + CELL_H + 12, width: (c6 - c0) * bar, height: 10, backgroundImage: `repeating-linear-gradient(90deg, ${AMBER} 0 18px, transparent 18px 28px)`}} />
      <div style={{position: 'absolute', left: X0, top: STRIP_TOP + CELL_H + 30, ...kick, fontSize: 22, color: INK, opacity: bar}}>RABU</div>
      <div style={{position: 'absolute', left: cellX(5), width: 2 * CELL_W - CELL_GAP, top: STRIP_TOP + CELL_H + 30, textAlign: 'right', ...kick, fontSize: 22, color: INK, opacity: bar}}>SELASA</div>
      <div style={{position: 'absolute', left: (c0 + c6) / 2 - 80, width: 160, top: STRIP_TOP + CELL_H + 28, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: '#050505', background: AMBER, padding: '2px 0', opacity: prog(T, 1.4, 1.8, ARRIVE)}}>DICADANG</div>
      <div style={{position: 'absolute', left: X0, top: 628, width: 820, ...said, fontSize: 40, ...rise(life(T, O1_AT, 99, 0.4, 0.01))}}>{S.o1}</div>
      <div style={{position: 'absolute', left: X0, top: 790, width: 820, ...said, fontSize: 38, color: '#D6D4CB', ...rise(life(T, O2_AT, 99, 0.4, 0.01))}}>{S.o2}</div>
      <div style={{position: 'absolute', left: X0, top: 912, width: CROP_W, height: CROP_H, ...rise(life(T, O1_AT + 0.5, 99, 0.4, 0.01), 10)}}>
        <Img src={staticFile('radar/monyet/sinar_quote.png')} style={{width: '100%', height: '100%', display: 'block', border: '3px solid #8C9690', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, top: -30, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#050505', background: '#D6D3CA', padding: '1px 10px'}}>TANGKAPAN SKRIN SINAR HARIAN, 24 NOV, 11.09 MLM</div>
      </div>
      <Cite text={S.opSrc} top={912 + CROP_H + 12} o={life(T, O1_AT + 0.5, 99, 0.4, 0.01)} left={X0} />
    </div>
  );
};

// ---------- sign-off: status + hotline (M16) ----------
const K_AT = 0.25;
const A_AT = K_AT + rs(STATUS) + 0.15;
const FOLLOW_AT = A_AT + 0.9;
export const SIGN_S = Math.round(Math.max(FOLLOW_AT + 3.3, A_AT + rs(`${S.appeal} ${S.hotline}`) + 1.4) * 20) / 20;

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k, transformOrigin: '112px 700px', transform: `scale(${1 + 0.02 * prog(T, 0, SIGN_S, CAMERA)})`}}>
        <div style={{position: 'absolute', left: X0, top: 452, ...kick, fontSize: 22, opacity: life(T, K_AT, 99, 0.5, 0.01)}}>{S.unknownHead}</div>
        <div style={{position: 'absolute', left: X0, top: 492, width: 800, ...said, ...rise(life(T, K_AT, 99, 0.5, 0.01))}}>{STATUS}</div>
        <div style={{position: 'absolute', left: X0, top: 680, width: 800, ...said, fontSize: 46, ...rise(life(T, A_AT, 99, 0.5, 0.01))}}>{S.appeal}</div>
        <div style={{position: 'absolute', left: X0, top: 812, fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -2, color: AMBER, ...rise(life(T, A_AT + 0.4, 99, 0.5, 0.01))}}>{S.hotline}</div>
        <Cite text={S.hotSrc} top={934} o={life(T, A_AT + 0.7, 99, 0.5, 0.01)} left={X0} />
        <div style={{position: 'absolute', left: X0, top: 1150, width: 820, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, ...rise(life(T, 0.6, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
