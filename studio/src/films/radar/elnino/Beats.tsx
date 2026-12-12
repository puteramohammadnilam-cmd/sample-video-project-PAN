// Beats for FOKUS 'El Nino terkuat sejak 1950' (built Fri 4 Dis 2026 morning, user pick #21 from the 07:31 recent-news list,
// closing question C from Fable). Facts research/fokus_elnino_facts.md + research/elnino_src/ (MET PDFs read in full).
// Fable MUSTs: MET's 'sangat kuat' and WMO's 'terkuat sejak 1950' are two stamps with their own sources and dates; WMO's
// 100/90/80 is the chance El Nino continues, not the chance of drought; the national strip uses MET dates only (Johor's dates stay
// in the Johor beat, labelled Johor); no floods hook; no rider/worker point, no Thai consultancy, no 1997-98.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1, left = X, width = W) => <div style={{position: 'absolute', left, top, width, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const stamp = (s: string, k: number, left: number, top: number, rot = -4) => (
  <div style={{position: 'absolute', left, top, transform: `rotate(${rot}deg) scale(${1.25 - 0.25 * k})`, opacity: k, border: `4px solid ${AMBER}`, padding: '4px 14px', background: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: AMBER, whiteSpace: 'nowrap'}}>{s}</div>
);

export const S = {
  head1: 'WMO: El Nino terkuat',
  head2: 'sejak rekod moden 1950.',
  head3: 'MET: Malaysia rasa seawal Januari.',
  brief: 'WMO, Khamis 3 Dis. MET Malaysia, 17 Nov.',
};

// ---------- 1. two official verdicts: MET's category, WMO's ranking ----------
export const RANK = {
  kick: 'DUA PENILAIAN RASMI',
  a: 'MET Malaysia: El Nino kini di tahap sangat kuat, dan dijangka berterusan hingga Mei 2027.',
  b: 'WMO: El Nino ini paling kuat sejak rekod moden bermula 1950.',
  srcA: 'SUMBER: MET MALAYSIA, STATUS ENSO, KEMAS KINI 17 NOV',
  srcB: 'SUMBER: WMO, KENYATAAN 3 DIS',
};
const RB = 0.7 + readS(wordsOf(RANK.a)) + 0.3;
export const RANK_S = r20(RB + readS(wordsOf(RANK.b)) + 1.4);
export const RANK_CUES = {a: 1.0, b: RB};
// met_text.png: 1200x675 crop of the MET PDF's bullets (Jata Negara left out); highlight boxes in crop px (pdfium search)
const HL = [
  {x: 431, y: 26, w: 293, h: 30},
  {x: 21, y: 64, w: 287, h: 30},
];
const DOC_W = 820;
const DOC_K = DOC_W / 1200;
export const RankBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RANK_S, 0.35, 0.3);
  if (k <= 0) return null;
  const doc = prog(T, 0.2, 0.6, ARRIVE);
  const z = prog(T, 0.4, RB, CAMERA); // slow push toward the first line
  const hl = prog(T, 0.8, 1.3, CAMERA);
  const a = prog(T, 0.7, 1.1, ARRIVE);
  const b = prog(T, RB, RB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RANK.kick)}
      <div style={{position: 'absolute', left: X, top: 456, width: DOC_W, height: 112, overflow: 'hidden', background: '#F4F6FB', outline: `3px solid ${INK}`, ...rise(doc)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1200 * DOC_K, height: 675 * DOC_K, transform: `scale(${1 + 0.18 * z})`, transformOrigin: '50% 0%'}}>
          <Img src={staticFile('radar/elnino/met_text.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
          {HL.map((h, i) => (
            <div key={i} style={{position: 'absolute', left: h.x * DOC_K - 2, top: h.y * DOC_K - 2, width: (h.w * hl) * DOC_K + 4, height: h.h * DOC_K + 4, background: 'rgba(255,176,0,0.38)'}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, background: 'linear-gradient(180deg, rgba(244,246,251,0), #F4F6FB)'}} />
      </div>
      <div style={{position: 'absolute', left: X, top: 590, fontFamily: MONO, fontWeight: 600, fontSize: 22, color: LBL, opacity: doc}}>DOKUMEN: MET MALAYSIA, STATUS ENSO, 17 NOV</div>
      {stamp('SANGAT KUAT', prog(T, 1.0, 1.3, ARRIVE), X + W - 300, 548, -4)}
      <div style={{position: 'absolute', left: X, top: 660, width: W, ...big(a * (1 - prog(T, RB - 0.3, RB, ARRIVE)), INK, 36)}}>{RANK.a}</div>
      {src(RANK.srcA, 800, a * (1 - prog(T, RB - 0.3, RB, ARRIVE)))}
      <div style={{position: 'absolute', left: X, top: 660, width: W, ...big(b, AMBER, 40)}}>{RANK.b}</div>
      {src(RANK.srcB, 800, b)}
      {stamp('TERKUAT SEJAK 1950', prog(T, RB + 0.5, RB + 0.8, ARRIVE), X + 10, 860, 3)}
    </div>
  );
};

// ---------- 2. hero: the season strip, Dis 2026 to Mei 2027 (MET dates only) ----------
const MONTHS = ['DIS', 'JAN', 'FEB', 'MAC', 'APR', 'MEI'];
type Bar = {m: number; p: number; label: string; val: string};
const BARS: Bar[] = [
  {m: 3, p: 1, label: 'HINGGA MAC', val: 'HAMPIR\n100%'},
  {m: 4, p: 0.9, label: 'FEB HINGGA APR', val: '90%'},
  {m: 5, p: 0.8, label: 'MAC HINGGA MEI', val: '80%'},
];
export const STRIP = {
  kick: 'BILA MALAYSIA RASA?',
  a: 'MET: kesan El Nino mula terasa seawal Januari, mungkin hingga Mei. Risikonya cuaca panas, kemarau dan jerebu.',
  b: 'Januari hingga Mac paling kering, terutama di utara Semenanjung dan Sabah.',
  c: 'Peluang El Nino masih berterusan:',
  srcA: 'SUMBER: MET MALAYSIA, STATUS ENSO, 17 NOV',
  srcB: 'SUMBER: MET MALAYSIA, TINJAUAN CUACA JANGKA PANJANG, 5 NOV',
  srcC: 'SUMBER: WMO, 3 DIS. INI PELUANG EL NINO BERTERUSAN, BUKAN PELUANG KEMARAU.',
};
const SB = 0.9 + readS(wordsOf(STRIP.a)) + 0.3;
const SC = SB + readS(wordsOf(STRIP.b)) + 0.3;
export const STRIP_S = r20(SC + readS(wordsOf(STRIP.c, ...BARS.map((b) => b.val))) + 2.2);
export const STRIP_CUES = {band: 0.9, b: SB, c: SC};
const COLW = W / MONTHS.length;
export const StripBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, STRIP_S, 0.35, 0.3);
  if (k <= 0) return null;
  const grid = prog(T, 0.2, 0.7, ARRIVE);
  const band = prog(T, 0.9, 2.2, CAMERA); // amber band grows Jan -> Mei
  const dry = prog(T, SB, SB + 0.8, CAMERA);
  const a = prog(T, 0.9, 1.3, ARRIVE) * (1 - prog(T, SB - 0.3, SB, ARRIVE));
  const b = prog(T, SB, SB + 0.4, ARRIVE) * (1 - prog(T, SC - 0.3, SC, ARRIVE));
  const c = prog(T, SC, SC + 0.4, ARRIVE);
  const top = 470;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(STRIP.kick)}
      {MONTHS.map((m, i) => (
        <div key={m} style={{position: 'absolute', left: X + i * COLW, top, width: COLW - 6, height: 72, boxSizing: 'border-box', borderTop: `3px solid ${i === 0 ? LBL : INK}`, paddingTop: 8, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: i === 0 ? LBL : INK, ...rise(prog(T, 0.2 + i * 0.06, 0.6 + i * 0.06, ARRIVE) * grid)}}>
          {m}
          <div style={{fontSize: 22, color: LBL, fontWeight: 600}}>{i === 0 ? '2026' : '2027'}</div>
        </div>
      ))}
      {/* MET: effects from Jan, possibly to Mei */}
      <div style={{position: 'absolute', left: X + COLW, top: top + 84, width: (W - COLW) * band, height: 54, background: AMBER, opacity: 0.92}} />
      <div style={{position: 'absolute', left: X + COLW + 14, top: top + 94, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: '#050505', opacity: prog(T, 1.6, 2.0, ARRIVE), whiteSpace: 'nowrap'}}>KESAN EL NINO DIJANGKA (MET)</div>
      {/* MET outlook: Jan-Mac driest, north Peninsula and Sabah */}
      <div style={{position: 'absolute', left: X + COLW, top: top + 146, width: 3 * COLW * dry, height: 10, background: INK}} />
      <div style={{position: 'absolute', left: X + COLW, top: top + 162, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, opacity: dry}}>JAN HINGGA MAC: PALING KERING</div>
      {/* WMO: chance El Nino continues */}
      {BARS.map((br, i) => {
        const g = prog(T, SC + 0.5 + i * 0.35, SC + 1.1 + i * 0.35, CAMERA);
        const h = 100 * br.p * g;
        return (
          <div key={br.label} style={{position: 'absolute', left: X + br.m * COLW + 8, top: top + 360 - h, width: COLW - 22, height: h, background: AMBER, opacity: c}}>
            <div style={{position: 'absolute', left: -6, bottom: '100%', marginBottom: 6, width: COLW + 10, fontFamily: MONO, fontWeight: 800, fontSize: 30, lineHeight: 1, color: AMBER, opacity: g, whiteSpace: 'pre-line'}}>{br.val}</div>
          </div>
        );
      })}
      {BARS.map((br) => (
        <div key={`${br.label}-l`} style={{position: 'absolute', left: X + br.m * COLW + 4, top: top + 368, width: COLW + 4, fontFamily: MONO, fontWeight: 600, fontSize: 22, lineHeight: 1.15, color: LBL, opacity: c}}>{br.label}</div>
      ))}
      <div style={{position: 'absolute', left: X, top: top + 250, width: 3 * COLW - 20, ...big(c, INK, 34)}}>{STRIP.c}</div>
      <div style={{position: 'absolute', left: X, top: top + 230, width: W, ...big(a, INK, 36)}}>{STRIP.a}</div>
      {src(STRIP.srcA, top + 366, a)}
      <div style={{position: 'absolute', left: X, top: top + 230, width: W, ...big(b, INK, 36)}}>{STRIP.b}</div>
      {src(STRIP.srcB, top + 366, b)}
      {src(STRIP.srcC, top + 430, c)}
    </div>
  );
};

// ---------- 3. Johor: 13 water treatment plants, cloud seeding worry (Johor's own dates) ----------
const DISTRICTS = ['JOHOR BAHRU', 'KULAI', 'KOTA TINGGI', 'KLUANG', 'SEGAMAT'];
export const JOHOR = {
  kick: 'JOHOR',
  a: '13 loji rawatan air di 5 daerah berisiko kurang air mentah ketika musim kering.',
  b: 'Exco Johor bimbang mungkin tiada awan cukup untuk pembenihan awan ketika musim kering, pertengahan Januari hingga pertengahan Mac.',
  srcA: 'SUMBER: EXCO JOHOR MOHAMAD FAZLI MOHAMAD SALLEH, DUN JOHOR, VIA BERNAMA 23 NOV',
  srcB: 'SUMBER: MOHAMAD FAZLI VIA THE STAR, 4 DIS. TARIKH MUSIM KERING: UNJURAN MET, DIPETIK EXCO JOHOR.',
};
const JB = 1.4 + readS(wordsOf(JOHOR.a)) + 0.3;
export const JOHOR_S = r20(JB + readS(wordsOf(JOHOR.b)) + 1.3);
export const JOHOR_CUES = {chips: 0.5, b: JB};
export const JohorBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, JOHOR_S, 0.35, 0.3);
  if (k <= 0) return null;
  const a = prog(T, 1.4, 1.8, ARRIVE);
  const b = prog(T, JB, JB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(JOHOR.kick)}
      <div style={{position: 'absolute', left: X, top: 454, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(T, 0.3, 0.7, ARRIVE))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: 1, color: AMBER, letterSpacing: -3}}>13</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.2}}>LOJI RAWATAN AIR<br /><span style={{color: LBL}}>5 DAERAH</span></div>
      </div>
      <div style={{position: 'absolute', left: X, top: 612, width: W, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {DISTRICTS.map((d, i) => (
          <div key={d} style={{border: `2px solid ${INK}`, padding: '6px 14px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, background: '#050505', ...rise(prog(T, 0.5 + i * 0.15, 0.9 + i * 0.15, ARRIVE))}}>{d}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X, top: 740, width: W, ...big(a * (1 - prog(T, JB - 0.3, JB, ARRIVE)), INK, 36)}}>{JOHOR.a}</div>
      {src(JOHOR.srcA, 880, a * (1 - prog(T, JB - 0.3, JB, ARRIVE)))}
      <div style={{position: 'absolute', left: X, top: 740, width: W, ...big(b, INK, 36)}}>{JOHOR.b}</div>
      {src(JOHOR.srcB, 880, b)}
    </div>
  );
};

// ---------- 4. Selangor and padi, one short card ----------
export const OTHER = {
  kick: 'SELANGOR DAN PADI',
  a: 'Selangor kata empangannya selamat hingga April 2027.',
  b: 'Untuk pengairan padi: RM19 juta tahun ini, RM20 juta lagi tahun depan.',
  srcA: 'SUMBER: EXCO SELANGOR IZHAM HASHIM VIA BUSINESS TODAY, 20 NOV',
  srcB: 'SUMBER: KSU KEMENTERIAN PERTANIAN, ISHAM ISHAK, VIA THE STAR, 4 DIS',
};
const OB = 0.6 + readS(wordsOf(OTHER.a)) + 0.3;
export const OTHER_S = r20(OB + readS(wordsOf(OTHER.b)) + 1.3);
export const OTHER_CUES = {b: OB};
export const OtherBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, OTHER_S, 0.35, 0.3);
  if (k <= 0) return null;
  const a = prog(T, 0.6, 1.0, ARRIVE);
  const b = prog(T, OB, OB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(OTHER.kick)}
      <div style={{position: 'absolute', left: X, top: 470, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${INK}`, padding: '6px 20px', ...big(a, INK, 38)}}>{OTHER.a}</div>
      {src(OTHER.srcA, 590, a, X + 28)}
      <div style={{position: 'absolute', left: X, top: 680, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, padding: '6px 20px', ...big(b, INK, 38)}}>{OTHER.b}</div>
      {src(OTHER.srcB, 840, b, X + 28)}
    </div>
  );
};

// ---------- 5. what to do (MET's advice, 3 rows + myCuaca) ----------
const DO = ['Kurangkan aktiviti luar dari tengah hari hingga awal petang.', 'Minum air secukupnya.', 'Pakai pelitup muka bila berjerebu.'];
export const ACT = {
  kick: 'APA ANDA BOLEH BUAT',
  app: 'Ikuti amaran MET di aplikasi myCuaca.',
  src: 'SUMBER: MET MALAYSIA, STATUS ENSO, 17 NOV',
};
const ROW_AT = DO.reduce<number[]>((acc, d, i) => [...acc, i === 0 ? 0.6 : acc[i - 1] + readS(wordsOf(DO[i - 1])) + 0.15], []);
const APP_AT = ROW_AT[DO.length - 1] + readS(wordsOf(DO[DO.length - 1])) + 0.15;
export const ACT_S = r20(APP_AT + readS(wordsOf(ACT.app)) + 1.3);
export const ACT_CUES = [...ROW_AT, APP_AT];
export const ActBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ACT_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(ACT.kick)}
      {DO.map((d, i) => {
        const p = prog(T, ROW_AT[i], ROW_AT[i] + 0.4, ARRIVE);
        const tick = prog(T, ROW_AT[i] + 0.3, ROW_AT[i] + 0.6, CAMERA);
        return (
          <div key={d} style={{position: 'absolute', left: X, top: 470 + i * 120, width: W, display: 'flex', gap: 22, alignItems: 'flex-start', ...rise(p)}}>
            <div style={{width: 52, height: 52, flex: '0 0 auto', border: `3px solid ${AMBER}`, boxSizing: 'border-box', position: 'relative'}}>
              <svg width={46} height={46} style={{position: 'absolute', left: 0, top: 0}}>
                <path d="M10 24 L20 34 L37 13" fill="none" stroke={AMBER} strokeWidth={6} strokeDasharray={44} strokeDashoffset={44 * (1 - tick)} />
              </svg>
            </div>
            <div style={{...big(1, INK, 36), width: W - 80}}>{d}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: 840, border: `3px solid ${INK}`, padding: '8px 18px', fontFamily: SANS, fontWeight: 800, fontSize: 32, color: INK, background: '#050505', ...rise(prog(T, APP_AT, APP_AT + 0.4, ARRIVE))}}>
        {ACT.app}
      </div>
      {src(ACT.src, 920, prog(T, APP_AT, APP_AT + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- ending (user OK, 4 Dis: option C, Fable's) ----------
export const ASK = 'Bila patut setiap negeri umumkan pelan air untuk musim kering ini?';
