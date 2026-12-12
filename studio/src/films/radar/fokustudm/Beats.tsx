// FOKUS fokustudm (post Sabtu 28 Nov 2026): TUDM case, 18 ditahan, 8 didakwa. Strings trace to research/radar_tudm2_facts.md,
// research/fokus_tudm_facts_A.md, research/fokus_tudm_facts_B.md. Plan + advisor: research/plan_fokustudm*.md.
// Flag-safe drug rules: "dadah" once on screen (headline), no drugs, weights, values, section numbers, no suspects' names or pictures.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../../lib/motion';
import {RollingNumber} from '../../../components/motion/RollingNumber';
import {Cite} from '../../pelajarmotor/Parts';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';
import {Proj} from '../Radar';

export const SUBANG: [number, number] = [3.1385, 101.5516];
export const LABUAN: [number, number] = [5.2831, 115.2308];
export const TAWAU: [number, number] = [4.2448, 117.8911];
export const PH_PT: [number, number] = [5.6, 120.0]; // toward Tawi-Tawi, arrow end only // Sulu side of the Philippines, arrow end only (no place claimed)
export const ID_PT: [number, number] = [3.25, 117.0]; // Kalimantan, arrow end only

export const S = {
  // open pins (place names only; dates live on the roster)
  pinSubang: 'PANGKALAN UDARA SUBANG',
  pinLabuan: '',
  pinTawau: '',
  // route (map)
  rt1Kick: 'MENTERI DALAM NEGERI, 26 NOV',
  rt1: '21 transaksi dikenal pasti sejak Ogos 2024, melalui pangkalan TUDM di Labuan dan Tawau.',
  rt1Src: 'SUMBER: MENTERI DALAM NEGERI VIA BERNAMA, 26 NOV',
  rt2Kick: 'KATA POLIS, 27 NOV',
  rt2: 'Dari Semenanjung ke Sabah, kemudian dipercayai ke Filipina dan Indonesia.',
  rt2Src: 'SUMBER: POLIS (BUKIT AMAN) VIA BERNAMA, 27 NOV',
  believed: 'DIPERCAYAI',
  labuanN: '14 KALI',
  tawauN: '7 KALI',
  // roster (hero)
  r1Kick: '17 NOV',
  r1: 'Pada 17 Nov, 11 orang ditahan.',
  r1Src: 'SUMBER: POLIS (JSJN), 19 NOV',
  r2Kick: '20 NOV, TAWAU',
  r2: 'Pada 20 Nov, 2 lagi anggota TUDM ditahan di Tawau.',
  r2Src: 'SUMBER: SINAR HARIAN 20 NOV, MENTERI DALAM NEGERI 24 NOV',
  r3Kick: '26 NOV, SUBANG DAN LEMBAH KLANG',
  r3: 'Pada 26 Nov, 5 lagi ditahan, termasuk seorang pegawai TUDM.',
  r3Src: 'SUMBER: POLIS (BUKIT AMAN) VIA BERNAMA, 27 NOV',
  r4Kick: 'JUMAAT, 27 NOV, KATA POLIS',
  r4: '8 orang didakwa di mahkamah di KL dan Selangor. 5 lagi masih direman.',
  r4Src: 'SUMBER: POLIS (BUKIT AMAN) VIA BERNAMA, 27 NOV',
  rowTudm: 'PEGAWAI DAN ANGGOTA TUDM',
  rowAwam: 'ORANG AWAM',
  total: 'JUMLAH DITAHAN',
  stamp: '8 DIDAKWA',
  stampSub: 'KATA POLIS',
  // court card
  cKick: 'MAHKAMAH MAJISTRET SHAH ALAM, 27 NOV',
  c1: '6 didakwa bersama: 2 leftenan, 1 kapten, 3 orang awam.',
  c2: 'Pertuduhan mengedar. Hukuman jika sabit: mati atau penjara seumur hidup.',
  c3: 'Tiada jamin. Sebutan semula 23 Feb 2027.',
  c4: '2 lagi: butiran mahkamah belum dilaporkan.',
  cStamp: 'DIDAKWA, BELUM DIBUKTIKAN BERSALAH',
  cSrc: 'SUMBER: BERNAMA; PANGKAT: UTUSAN, KOSMO; 27 NOV',
  // reactions (two walls of two rows)
  wKick: 'REAKSI',
  aName: 'PERDANA MENTERI, 27 NOV',
  aLine: '“Ini khianat kepada negara dan bahayanya besar.”',
  aSrc: 'SUMBER: BERNAMA, 27 NOV',
  bName: 'R SRI SANJEEVAN, KETUA SAYAP BERSEKUTU BERSATU',
  bLine: 'Gesa Menteri Pertahanan letak jawatan atas tanggungjawab politik.',
  bNote: 'Katanya, bukan menghukum sebelum keputusan mahkamah.',
  bSrc: 'SUMBER: FMT, 27 NOV',
  kName: 'KHALED NORDIN, MENTERI PERTAHANAN, 22 NOV',
  kLine: 'Jawatankuasa khas akan ditubuhkan selepas siasatan polis.',
  kNote: '“…sama ada ini kes terpencil ataupun sudah menjadi budaya.”',
  kSrc: 'SUMBER: SINAR HARIAN, 22 NOV',
  fName: 'KABINET, 27 NOV (JURUCAKAP KERAJAAN)',
  fLine: '17 langkah keselamatan lapangan terbang diperluas ke pangkalan udara MINDEF.',
  fNote: 'Tarikh belum ditetapkan.',
  fSrc: 'SUMBER: THE STAR, FMT, 27 NOV',
  sources:
    'SUMBER: BERNAMA (26, 27 NOV), FMT, THE STAR, UTUSAN, KOSMO (27 NOV), SINAR HARIAN (20, 22, 24 NOV). FOTO: SINAR HARIAN, BERNAMA, THE STAR. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
};

const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const W0 = 818; // X0..930, clear of TikTok's right rail
const LINE_TOP = 412;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rs = (...s: string[]) => readS(wordsOf(...s));

const Line: React.FC<{T: number; a: number; b: number; k: string; line: React.ReactNode; box?: boolean}> = ({T, a, b, k, line, box}) => {
  const v = life(T, a, b, 0.35, 0.28);
  if (v <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0 - (box ? 18 : 0), top: LINE_TOP - (box ? 14 : 0), width: W0 + (box ? -24 : 0), padding: box ? '14px 18px 18px' : 0, background: box ? 'rgba(5,5,5,0.82)' : 'transparent', borderRadius: 10, boxSizing: 'border-box', opacity: v}}>
      <div style={{...kick}}>{k}</div>
      <div style={{marginTop: 10, ...said, ...rise(v)}}>{line}</div>
    </div>
  );
};

// ---------- 2. route over the map: count chips on Labuan / Tawau, dashed arrows to Filipina / Indonesia (DIPERCAYAI) ----------
export const RT_ZOOM = [4.2, 6.8]; // flights on the wide map, then a slow move to the Sabah view
export const RT_COUNT_AT = RT_ZOOM[1] + 0.2;
const RT2_AT = Math.max(0.2 + rs(S.rt1Kick, S.rt1) + 0.4, RT_COUNT_AT + 1.4);
export const RT_S = r20(RT2_AT + rs(S.rt2Kick, S.rt2) + 1.6);
export const RT_ARROW_AT = RT2_AT + 0.4;
const Arrow: React.FC<{proj: Proj; a: [number, number]; b: [number, number]; d: number; head: number; label: string; left?: boolean}> = ({proj, a, b, d, head, label, left}) => {
  const p = proj(a[0], a[1], 0);
  const q = proj(b[0], b[1], 0);
  const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
  const ux = (q.x - p.x) / len;
  const uy = (q.y - p.y) / len;
  const s0 = {x: p.x + ux * 20, y: p.y + uy * 20};
  const e = {x: q.x - ux * 10, y: q.y - uy * 10};
  const ex = s0.x + (e.x - s0.x) * d;
  const ey = s0.y + (e.y - s0.y) * d;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={s0.x} y1={s0.y} x2={ex} y2={ey} stroke={AMBER} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
        <polygon points={`${e.x},${e.y} ${e.x - ux * 24 - uy * 13},${e.y - uy * 24 + ux * 13} ${e.x - ux * 24 + uy * 13},${e.y - uy * 24 - ux * 13}`} fill={AMBER} opacity={head} />
      </svg>
      <div style={{position: 'absolute', left: left ? e.x - 330 : e.x - 150, top: left ? e.y - 44 : e.y + 22, width: 300, textAlign: left ? 'right' : 'center', opacity: head}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: INK, background: 'rgba(5,5,5,0.78)', padding: '2px 12px'}}>{label}</span>
        <div style={{marginTop: 6}}>
          <span style={{...kick, fontSize: 22, color: '#050505', background: AMBER, padding: '3px 10px'}}>{S.believed}</span>
        </div>
      </div>
    </>
  );
};
const Count: React.FC<{proj: Proj; at: [number, number]; k: number; text: string; dx: number; dy: number}> = ({proj, at, k, text, dx, dy}) => {
  if (k <= 0) return null;
  const p = proj(at[0], at[1], 0);
  return (
    <div style={{position: 'absolute', left: p.x + dx, top: p.y + dy, padding: '6px 14px', background: '#050505', border: `3px solid ${AMBER}`, borderRadius: 8, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER, opacity: Math.min(1, k * 1.4), transform: `scale(${0.8 + 0.2 * k})`, transformOrigin: '0% 50%', whiteSpace: 'nowrap'}}>{text}</div>
  );
};
export const Route: React.FC<{t: number; proj: Proj; from: number}> = ({t, proj, from}) => {
  const T = t - from;
  const k = life(T, 0, RT_S, 0.4, 0.4);
  if (k <= 0) return null;
  const d1 = prog(T, RT_ARROW_AT, RT_ARROW_AT + 1.3, CAMERA);
  const d2 = prog(T, RT_ARROW_AT + 0.5, RT_ARROW_AT + 1.8, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arrow proj={proj} a={TAWAU} b={PH_PT} d={d1} head={prog(T, RT_ARROW_AT + 1.1, RT_ARROW_AT + 1.4, ARRIVE)} label="FILIPINA" />
      <Arrow proj={proj} a={TAWAU} b={ID_PT} d={d2} head={prog(T, RT_ARROW_AT + 1.6, RT_ARROW_AT + 1.9, ARRIVE)} label="INDONESIA" left />
      <Count proj={proj} at={LABUAN} k={prog(T, RT_COUNT_AT, RT_COUNT_AT + 0.4, STAMP) * (1 - prog(T, RT2_AT - 0.2, RT2_AT + 0.3))} text={S.labuanN} dx={22} dy={24} />
      <Count proj={proj} at={TAWAU} k={prog(T, RT_COUNT_AT + 0.5, RT_COUNT_AT + 0.9, STAMP) * (1 - prog(T, RT2_AT - 0.2, RT2_AT + 0.3))} text={S.tawauN} dx={30} dy={18} />
      <Line T={T} a={0.2} b={RT2_AT} k={S.rt1Kick} line={<><span style={{color: AMBER}}>21 transaksi</span>{S.rt1.replace('21 transaksi', '')}</>} box />
      <Line T={T} a={RT2_AT} b={RT_S} k={S.rt2Kick} line={S.rt2} box />
      <Cite text={S.rt1Src} top={1000} left={X0} width={W0} o={life(T, 0.6, RT2_AT, 0.35, 0.3)} />
      <Cite text={S.rt2Src} top={1000} left={X0} width={W0} o={life(T, RT2_AT + 0.3, RT_S, 0.35, 0.3)} />
    </div>
  );
};

// ---------- 3. roster board: 18 person tokens, three dated waves, total, 8 DIDAKWA stamp ----------
const TOK = 64;
const GAP = 14;
const ROW1 = 634;
const ROW2 = 804;
const xAt = (i: number) => X0 + i * (TOK + GAP);
const L2 = 0.2 + rs(S.r1) + 1.6;
const L3 = L2 + rs(S.r2) + 0.6;
const L4 = L3 + rs(S.r3) + 0.6;
export const HERO_S = r20(L4 + rs(S.r4) + 1.6);
export const STAMP_AT = L4 + 0.5;
export const WAVE_AT = [0.3, L2 + 0.5, L3 + 0.5];
export const TALLY_SFX = 'bil/sfxn/tally.mp3';

type Tone = 'old' | 'awam' | 'new';
const Person: React.FC<{x: number; y: number; k: number; tone: Tone}> = ({x, y, k, tone}) => {
  const col = tone === 'new' ? AMBER : tone === 'old' ? INK : '#8C8C88';
  const drop = (1 - prog(k, 0, 1, STAMP)) * -40;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: TOK, height: TOK, borderRadius: 14, opacity: Math.min(1, k * 1.5), transform: `translateY(${drop}px)`, background: tone === 'new' ? 'rgba(255,176,0,0.16)' : 'rgba(18,18,17,0.92)', border: `3px solid ${col}`, boxSizing: 'border-box'}}>
      <svg width={TOK - 6} height={TOK - 6} viewBox="0 0 86 86" style={{display: 'block'}}>
        <circle cx={43} cy={31} r={14} fill={col} />
        <path d="M17 76 C17 56 29 49 43 49 C57 49 69 56 69 76 Z" fill={col} />
      </svg>
    </div>
  );
};
const Bracket: React.FC<{i0: number; i1: number; y: number; k: number; label: string; color: string}> = ({i0, i1, y, k, label, color}) => (
  <div style={{position: 'absolute', left: xAt(i0), top: y, width: xAt(i1) + TOK - xAt(i0), opacity: k}}>
    <div style={{height: 10, borderLeft: `3px solid ${color}`, borderRight: `3px solid ${color}`, borderBottom: `3px solid ${color}`}} />
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color, marginTop: 4, textAlign: 'center', whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);
// waves: [row, first index, last index, wave]
const TUDM_W = [[0, 4, 0], [5, 6, 1], [7, 7, 2]] as const;
const AWAM_W = [[0, 5, 0], [6, 9, 2]] as const;
const WAVE_LBL = ['17 NOV', '20 NOV', '26 NOV'];

export const Roster: React.FC<{T: number; from: number}> = ({T, from}) => {
  const k = life(T, 0, HERO_S, 0.4, 0.3);
  if (k <= 0) return null;
  const tokK = (i: number, w: number) => prog(T, WAVE_AT[w] + i * 0.1, WAVE_AT[w] + i * 0.1 + 0.45);
  const latest = T < L2 ? 0 : T < L3 ? 1 : 2;
  const tone = (w: number, awam: boolean): Tone => (w === latest && w > 0 ? 'new' : awam ? 'awam' : 'old');
  const waveN = (w: number) => prog(T, WAVE_AT[w] + 0.2, WAVE_AT[w] + 1.2, ARRIVE);
  const tudm = 5 * waveN(0) + 2 * waveN(1) + 1 * waveN(2);
  const awam = 6 * waveN(0) + 4 * waveN(2);
  const total = 11 * waveN(0) + 2 * waveN(1) + 5 * waveN(2);
  const st = prog(T, STAMP_AT, STAMP_AT + 0.45, STAMP);
  const head = (y: number, label: string, n: number, col: string) => (
    <div style={{position: 'absolute', left: X0, top: y, display: 'flex', alignItems: 'baseline', gap: 16}}>
      <div style={{...kick, fontSize: 24, color: col}}>{label}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: col, fontVariantNumeric: 'tabular-nums'}}>{n > 0.4 ? Math.round(n) : ''}</div>
    </div>
  );
  const row = (waves: readonly (readonly [number, number, number])[], y: number, awamRow: boolean) =>
    waves.flatMap(([a, b, w]) => {
      const toks = Array.from({length: b - a + 1}, (_, j) => <Person key={`${y}-${a + j}`} x={xAt(a + j)} y={y} k={tokK(j, w)} tone={tone(w, awamRow)} />);
      const br = <Bracket key={`b${y}-${a}`} i0={a} i1={b} y={y + TOK + 6} k={prog(T, WAVE_AT[w] + 0.6, WAVE_AT[w] + 1.1, ARRIVE)} label={WAVE_LBL[w]} color={w === latest && w > 0 ? AMBER : LBL} />;
      return [...toks, br];
    });
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Line T={T} a={0.1} b={L2} k={S.r1Kick} line={S.r1} />
      <Line T={T} a={L2} b={L3} k={S.r2Kick} line={S.r2} />
      <Line T={T} a={L3} b={L4} k={S.r3Kick} line={S.r3} />
      <Line T={T} a={L4} b={HERO_S} k={S.r4Kick} line={<><span style={{color: AMBER}}>8 orang didakwa</span>{S.r4.replace('8 orang didakwa', '')}</>} />
      {head(ROW1 - 44, S.rowTudm, tudm, INK)}
      {row(TUDM_W, ROW1, false)}
      {head(ROW2 - 44, S.rowAwam, awam, '#B9B7AF')}
      {row(AWAM_W, ROW2, true)}
      <div style={{position: 'absolute', left: X0, top: ROW2 + TOK + 50, display: 'flex', alignItems: 'center', gap: 18, opacity: prog(T, 0.9, 1.4, ARRIVE)}}>
        <div style={{...kick, fontSize: 24, color: INK}}>{S.total}</div>
        <RollingNumber value={total} digits={2} size={64} />
      </div>
      {st > 0 ? (
        <div style={{position: 'absolute', left: X0 + 380, top: ROW2 + TOK + 22, padding: '6px 20px', border: `6px solid ${AMBER}`, borderRadius: 10, background: 'rgba(5,5,5,0.86)', fontFamily: SANS, fontWeight: 800, fontSize: 60, letterSpacing: 2, color: AMBER, opacity: Math.min(1, st * 1.4), transform: `rotate(-6deg) scale(${1.5 - 0.5 * st})`, transformOrigin: '50% 50%', textAlign: 'center'}}>{S.stamp}<div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, marginTop: -4}}>{S.stampSub}</div></div>
      ) : null}
      <Cite text={S.r1Src} top={1000} left={X0} width={W0} o={life(T, 0.6, L2, 0.35, 0.25)} />
      <Cite text={S.r2Src} top={1000} left={X0} width={W0} o={life(T, L2 + 0.3, L3, 0.35, 0.25)} />
      <Cite text={S.r3Src} top={1000} left={X0} width={W0} o={life(T, L3 + 0.3, L4, 0.35, 0.25)} />
      <Cite text={S.r4Src} top={1000} left={X0} width={W0} o={life(T, L4 + 0.3, HERO_S, 0.35, 0.25)} />
      {[[1, 0], [1, 1], [2, 0], [2, 1], [2, 2]].map(([w, i]) => (
        <Sequence key={`${w}${i}`} from={Math.round((from + WAVE_AT[w] + i * 0.1 + 0.3) * FPS)} durationInFrames={FPS}>
          <Audio src={staticFile(TALLY_SFX)} volume={0.22} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- 4. court card (typographic, not a document) ----------
const C1 = 0.9;
const C2 = C1 + rs(S.c1) + 0.3;
const C3 = C2 + rs(S.c2) + 0.3;
const C4 = C3 + rs(S.c3) + 0.3;
const CST = C2 + 0.6; // the not-guilty-yet stamp lands with the charge line and stays
export const COURT_S = r20(C4 + rs(S.c4) + 1.4);
export const COURT_STAMP_AT = CST;
export const Court: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, COURT_S, 0.4, 0.3);
  if (k <= 0) return null;
  const rowS = (at: number): React.CSSProperties => ({...said, fontSize: 38, ...rise(prog(T, at, at + 0.45, ARRIVE), 10)});
  const st = prog(T, CST, CST + 0.4, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0 - 24, top: 448, width: W0 + 48, height: 560, border: `3px solid #3A3A37`, borderRadius: 14, background: 'rgba(14,14,13,0.92)'}} />
      <div style={{position: 'absolute', left: X0, top: 470, width: W0, ...kick, color: AMBER, ...rise(prog(T, 0.2, 0.6, ARRIVE), 8)}}>{S.cKick}</div>
      <div style={{position: 'absolute', left: X0, top: 516, width: W0, ...rowS(C1)}}>{S.c1}</div>
      <div style={{position: 'absolute', left: X0, top: 626, width: W0, ...rowS(C2), color: '#E4E2DA'}}>{S.c2}</div>
      <div style={{position: 'absolute', left: X0, top: 736, width: W0, ...rowS(C3)}}>{S.c3}</div>
      <div style={{position: 'absolute', left: X0, top: 816, width: W0, ...rowS(C4), color: '#B9B7AF'}}>{S.c4}</div>
      {st > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 900, padding: '6px 14px', border: `4px solid ${AMBER}`, borderRadius: 8, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: AMBER, opacity: Math.min(1, st * 1.4), transform: `scale(${1.25 - 0.25 * st})`, transformOrigin: '0% 50%'}}>{S.cStamp}</div>
      ) : null}
      <Cite text={S.cSrc} top={1018} left={X0} width={W0} o={life(T, 0.6, COURT_S, 0.35, 0.25)} />
    </div>
  );
};

// ---------- 5. reactions: two walls of two rows (photo or name tile, line, small note, source) ----------
export type RowSpec = {img?: string; pos?: string; tile?: string; name: string; line: string; note?: string; cite: string};
const PHW = 170;
const Reaction: React.FC<{T: number; at: number; y: number; r: RowSpec}> = ({T, at, y, r}) => {
  const v = prog(T, at, at + 0.5, ARRIVE);
  if (v <= 0) return null;
  const tx = X0 + PHW + 28;
  const tw = W0 - PHW - 28;
  return (
    <div style={{position: 'absolute', inset: 0, ...rise(v, 16)}}>
      <div style={{position: 'absolute', left: X0, top: y, width: PHW, height: PHW, borderRadius: 10, overflow: 'hidden', border: '3px solid #3A3A37', boxSizing: 'border-box', background: '#141413', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {r.img ? <Img src={staticFile(r.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: r.pos ?? '50% 30%'}} /> : <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 1, color: INK}}>{r.tile}</span>}
      </div>
      <div style={{position: 'absolute', left: tx, top: y - 4, width: Math.min(tw, 520), ...kick, fontSize: 22, lineHeight: 1.25}}>{r.name}</div>
      <div style={{position: 'absolute', left: tx, top: y + 60, width: tw, ...said, fontSize: 38}}>{r.line}</div>
      {r.note ? <div style={{position: 'absolute', left: tx, top: y + 200, width: tw, fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.2, color: '#CFCDC5'}}>{r.note}</div> : null}
      <div style={{position: 'absolute', left: X0, top: y + 282, width: W0, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#9A988F'}}>{r.cite}</div>
    </div>
  );
};
const wallTimes = (rows: RowSpec[]) => {
  const at2 = 0.3 + rs(rows[0].name, rows[0].line, rows[0].note ?? '') + 0.3;
  const len = r20(at2 + rs(rows[1].name, rows[1].line, rows[1].note ?? '') + 1.4);
  return {at: [0.3, at2], len};
};
export const WALL1: RowSpec[] = [
  {img: 'radar/fokustudm/3725358_anwar_madani.webp', name: S.aName, line: S.aLine, cite: S.aSrc},
  {tile: 'BERSATU', name: S.bName, line: S.bLine, note: S.bNote, cite: S.bSrc},
];
export const WALL2: RowSpec[] = [
  {img: 'radar/fokustudm/khaled_bernama_140626.webp', name: S.kName, line: S.kLine, note: S.kNote, cite: S.kSrc},
  {img: 'radar/fokustudm/star_4234738_cabinet_1127.jpg', pos: '58% 45%', name: S.fName, line: S.fLine, note: S.fNote, cite: S.fSrc},
];
export const WALL1_T = wallTimes(WALL1);
export const WALL2_T = wallTimes(WALL2);
export const Wall: React.FC<{T: number; rows: RowSpec[]; times: {at: number[]; len: number}}> = ({T, rows, times}) => {
  const k = life(T, 0, times.len, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Reaction T={T} at={times.at[0]} y={410} r={rows[0]} />
      <Reaction T={T} at={times.at[1]} y={740} r={rows[1]} />
    </div>
  );
};
