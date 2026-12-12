// Beats for FOKUS '2,965 kes jenayah seksual terhadap kanak-kanak masih menunggu di mahkamah' (post Thu 3 Dis 2026).
// Facts research/fokus_kesseksual_facts.md, re-checked verbatim: FMT 2 Dis 13.19 (Elill Easwaran) and Bernama via Media Selangor
// (2 Dis 8.03 UTC). Syerleena Abdul Rashid (PH-Bukit Bendera), member of the Women, Children and Community Development select
// committee, winding up the debate on its report (chair Yeo Bee Yin), Dewan Rakyat Rabu 2 Dis pagi. 2,965 pending as of August
// 2026, some since 2019 (FMT); Johor 430, Selangor 425, Perak 414 (both). Sabah 308: Naim Kurniawan Moktar (BN-Kinabatangan), FMT only.
// Fable MUSTs: no 2,195 comparison, no rolling counter, "belum selesai / masih menunggu" (never "tertunggak"), a case is not a child,
// figure attributed to the MP, only states with figures, calm tone, no child imagery. SUMBER chip under every claim.
import React from 'react';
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
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const BOTH = 'SUMBER: SYERLEENA ABDUL RASHID, DEWAN RAKYAT 2 DIS, VIA FMT DAN BERNAMA';

export const S = {
  head1: '2,965 kes jenayah seksual terhadap kanak-kanak',
  head2: 'masih menunggu di mahkamah.',
  head3: 'Ada yang sejak 2019.',
  brief: 'Setakat Ogos 2026, kata Ahli Parlimen Bukit Bendera di Dewan Rakyat.',
};

// ---------- 1. who said it (clip slot handled in Clip.tsx when found) ----------
export const WHO = {
  kick: 'DEWAN RAKYAT, RABU 2 DIS',
  a: 'Syerleena Abdul Rashid, Ahli Parlimen Bukit Bendera, ahli jawatankuasa pilihan khas wanita, kanak-kanak dan pembangunan masyarakat.',
  b: 'Dia menggulung perbahasan laporan jawatankuasa itu.',
};
const HB = 0.5 + readS(wordsOf(WHO.a)) + 0.2;
export const WHO_S = r20(HB + readS(wordsOf(WHO.b)) + 1.2);
export const WhoBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WHO_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WHO.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 42)}}>{WHO.a}</div>
      <div style={{position: 'absolute', left: X, top: 740, width: W, ...big(prog(T, HB, HB + 0.4, ARRIVE), LBL, 38)}}>{WHO.b}</div>
      {src('SUMBER: BERNAMA, 2 DIS', 860, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 2. hero: the waiting rail, 2019 to Ogos 2026 (time waited, not a trend) ----------
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
export const RAIL = {
  kick: 'BERAPA LAMA MENUNGGU',
  left: 'Ada kes bermula sejak 2019.',
  right: '2,965 kes belum selesai, setakat Ogos 2026.',
  span: 'Lebih 6 tahun menunggu bagi kes paling lama.',
  spanNote: 'DIKIRA PAKSI: 2019 HINGGA OGOS 2026',
};
const RA = 0.6;
const RB = RA + 2.8; // playhead reaches Ogos 2026
const RC = RB + readS(wordsOf(RAIL.right)) + 0.2;
export const RAIL_S = r20(RC + readS(wordsOf(RAIL.span)) + 1.6);
export const RAIL_CUES = {start: RA, end: RB, span: RC};
const RX0 = 150;
const RX1 = 930;
const RY = 760;
const xOf = (y: number) => RX0 + ((y - 2019) / (2026 + 7 / 12 - 2019)) * (RX1 - RX0);
export const RailBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RAIL_S, 0.35, 0.3);
  if (k <= 0) return null;
  const head = prog(T, RA, RB, CAMERA);
  const px = RX0 + (RX1 - RX0) * head;
  const end = prog(T, RB - 0.1, RB + 0.4, ARRIVE);
  const sp = prog(T, RC, RC + 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RAIL.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.3, 0.7, ARRIVE), INK, 40)}}>{RAIL.left}</div>
      <div style={{position: 'absolute', left: RX0, top: RY, width: RX1 - RX0, height: 4, background: EDGE}} />
      <div style={{position: 'absolute', left: RX0, top: RY, width: px - RX0, height: 4, background: AMBER}} />
      {YEARS.map((y) => {
        const x = xOf(y);
        const on = px >= x - 2;
        return (
          <React.Fragment key={y}>
            <div style={{position: 'absolute', left: x - 1, top: RY - 14, width: 3, height: 32, background: on ? AMBER : EDGE}} />
            <div style={{position: 'absolute', left: x - 40, top: RY + 28, width: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: on ? INK : LBL}}>{y}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: px - 9, top: RY - 7, width: 18, height: 18, borderRadius: 9, background: AMBER, boxShadow: `0 0 18px ${AMBER}`}} />
      <div style={{position: 'absolute', left: RX1 - 120, top: RY - 70, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: AMBER, opacity: end}}>OGOS 2026</div>
      <div style={{position: 'absolute', left: X, top: 860, width: W, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(end)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 1, letterSpacing: -3, color: AMBER}}>2,965</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: INK}}>kes belum selesai</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 990, width: W, ...big(sp, INK, 36)}}>{RAIL.span}</div>
      {src(`${RAIL.spanNote}. ${BOTH}`, 1040, sp)}
    </div>
  );
};

// ---------- 3. which states (only those with figures) ----------
export const STATES = {
  kick: 'NEGERI PALING BANYAK',
  rows: [
    {name: 'Johor', n: '430'},
    {name: 'Selangor', n: '425'},
    {name: 'Perak', n: '414'},
  ],
  note: 'Tiga negeri ini kira-kira 43% daripada 2,965.',
  sabah: 'Sabah: 308 kes, kata Ahli Parlimen Kinabatangan, Naim Kurniawan Moktar, dalam perbahasan sama.',
  other: 'Pecahan negeri lain tidak dinyatakan.',
};
const SB = 1.6;
const SC = SB + readS(wordsOf(STATES.note)) + 0.2;
export const STATES_S = r20(SC + readS(wordsOf(STATES.sabah, STATES.other)) + 1.3);
export const STATES_CUES = {rows: [0.4, 0.75, 1.1]};
export const StatesBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, STATES_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(STATES.kick)}
      {STATES.rows.map((r, i) => (
        <div key={r.name} style={{position: 'absolute', left: X, top: 466 + i * 86, width: W, display: 'flex', justifyContent: 'space-between', borderBottom: `2px solid ${EDGE}`, paddingBottom: 8, ...rise(prog(T, STATES_CUES.rows[i], STATES_CUES.rows[i] + 0.4, ARRIVE))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: INK}}>{r.name}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: AMBER}}>{r.n} kes</div>
        </div>
      ))}
      <div style={{position: 'absolute', left: X, top: 740, width: W, ...big(prog(T, SB, SB + 0.4, ARRIVE), INK, 36)}}>{STATES.note} <span style={{fontFamily: MONO, fontSize: 22, color: LBL}}>DIKIRA PAKSI</span></div>
      {src(BOTH, 850, prog(T, SB, SB + 0.4, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 920, width: W, boxSizing: 'border-box', border: `2px dashed ${LBL}`, padding: '12px 18px', ...rise(prog(T, SC, SC + 0.4, ARRIVE))}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: INK}}>{STATES.sabah}</div>
        <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 700, fontSize: 28, color: LBL}}>{STATES.other}</div>
        <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 600, fontSize: 22, color: LBL}}>SUMBER SABAH: FMT SAHAJA, 2 DIS</div>
      </div>
    </div>
  );
};

// ---------- 4. why the wait matters + what the committee found ----------
export const WHY = {
  kick: 'KENAPA MENUNGGU LAMA ITU PENTING',
  a: 'Bagi kanak-kanak, menunggu lama boleh jejaskan ingatan, emosi dan kesanggupan memberi keterangan, kata Syerleena.',
  aSrc: 'SUMBER: BERNAMA, 2 DIS (TERJEMAHAN)',
  b: 'Antara punca kelewatan yang dikenal pasti jawatankuasa: saksi kanak-kanak tidak hadir, sukar selaras tarikh bicara, dan gangguan teknikal.',
  bSrc: 'SUMBER: LAPORAN JAWATANKUASA, VIA BERNAMA',
};
const YB = 0.5 + readS(wordsOf(WHY.a)) + 0.3;
export const WHY_S = r20(YB + readS(wordsOf(WHY.b)) + 1.3);
export const WHY_CUES = {b: YB};
export const WhyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WHY_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WHY.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 42)}}>{WHY.a}</div>
      {src(WHY.aSrc, 690, prog(T, 0.6, 1.0, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 760, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '16px 22px', ...big(prog(T, YB, YB + 0.4, ARRIVE), INK, 36)}}>{WHY.b}</div>
      {src(WHY.bSrc, 1010, prog(T, YB, YB + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- 5. what she asked for + a useful line ----------
export const ASKS = {
  kick: 'APA YANG DIMINTA',
  a: 'Syerleena minta kes yang lama menunggu diutamakan, punca kelewatan dikenal pasti dan tindakan susulan diambil.',
  aSrc: 'SUMBER: BERNAMA, 2 DIS',
  b: 'Setakat September, 67 hakim Mahkamah Sesyen mengendalikan kes jenayah seksual melibatkan kanak-kanak.',
  bSrc: 'SUMBER: BERNAMA, 2 DIS',
  help: 'Ada maklumat penderaan kanak-kanak? Talian Kasih 15999, WhatsApp 019-261 5999.',
  helpSrc: 'SUMBER: JKM',
};
const AB = 0.5 + readS(wordsOf(ASKS.a)) + 0.2;
const AC = AB + readS(wordsOf(ASKS.b)) + 0.3;
export const ASKS_S = r20(AC + readS(wordsOf(ASKS.help)) + 1.4);
export const ASKS_CUES = {help: AC};
export const AsksBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ASKS_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(ASKS.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 40)}}>{ASKS.a}</div>
      {src(ASKS.aSrc, 650, prog(T, 0.6, 1.0, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 710, width: W, ...big(prog(T, AB, AB + 0.4, ARRIVE), LBL, 34)}}>{ASKS.b}</div>
      {src(ASKS.bSrc, 830, prog(T, AB, AB + 0.4, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 900, width: W, boxSizing: 'border-box', border: `2px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '14px 20px', ...rise(prog(T, AC, AC + 0.4, ARRIVE))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: INK}}>{ASKS.help}</div>
        <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 600, fontSize: 22, color: LBL}}>{ASKS.helpSrc}</div>
      </div>
    </div>
  );
};

// ---------- ending (Fable pick; user: follow Fable) ----------
export const ASK = 'Bila patut kes yang menunggu sejak 2019 ini selesai?';
