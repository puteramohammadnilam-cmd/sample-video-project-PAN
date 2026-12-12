import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen, Seg} from '../../components/lab/FloatScreen';

// Official video "Lawatan Presiden Myanmar, Min Aung Hlaing ke Malaysia 8 Oktober 2026" (Anwar Ibrahim channel, wQiqgboToB4).
// Words checked against the video's own burned-in English subtitles; those subtitles and the podium crest are cropped out by zooming each shot.
const LABEL = 'Putrajaya · 8 Okt 2026';
const CREDIT = 'Video: saluran YouTube rasmi Anwar Ibrahim';
const TOP = {s: 1.3, ox: '50%', oy: '0%'}; // hides the burned-in subtitles

/** Malay translation of the chunk currently on screen. */
const Translation: React.FC<{t: number; chunks: Sub[][]; lines: string[]}> = ({t, chunks, lines}) => {
  const i = chunks.map((c, k) => (t >= c[0][1] - 0.1 ? k : -1)).filter((k) => k >= 0).pop();
  if (i === undefined) return null;
  return (
    <div style={{position: 'absolute', left: 72, top: 1418, width: W - 144, display: 'flex', gap: 12, alignItems: 'baseline'}}>
      <div style={{flex: 'none', background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 16, padding: '2px 8px'}}>BM</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.25, color: ACCENT}}>{lines[i]}</div>
    </div>
  );
};

// ---------- L01: at the arrival, Anwar to Min Aung Hlaing ----------
export const DEPOT_AT = 2.6;
export const K34_AT = 3.06;
const HAND_SUBS: Sub[][] = [
  [['You', 0.1], ['mentioned', 0.58], ['immediately', 0.86], ['those', 1.56], ['in', 2.28], ['the', 2.46], ['depot,', DEPOT_AT, true]],
  [['3,000–4,000', K34_AT, true], ['will', 3.88], ['be', 4.12], ['repatriated.', 4.24, true]],
];
const HAND_BM = ['Tuan sebut, mereka yang di depoh…', '…3,000 hingga 4,000 akan dihantar pulang serta-merta.'];
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Lawatan Presiden Myanmar ke Malaysia" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.5, 0.8)} top={378} text="Anwar kepada Min Aung Hlaing" />
      <BigNum k={pop(t, K34_AT, K34_AT + 0.25)} top={448} text="3,000–4,000" size={150} />
      <Chip k={pop(t, 4.24, 4.5)} top={612} text="dari depoh imigresen" outline />
      <FloatScreen id={id} segs={[{file: 'myanmar/clips/handshake.mp4', src: 0, dur: 5.4, tc: 10.1, zoom: TOP}]} chunks={HAND_SUBS} label={LABEL} credit={CREDIT} />
      <Translation t={t} chunks={HAND_SUBS} lines={HAND_BM} />
    </AbsoluteFill>
  );
};

// ---------- L06: Anwar at the joint press conference ----------
// Shots of the official edit (clip-relative seconds) and a zoom per shot that keeps the crest and subtitles out of frame.
const SHOTS: [number, number, {s: number; ox: string; oy: string}][] = [
  [0, 3.93, {s: 1.45, ox: '50%', oy: '0%'}],
  [3.93, 6.4, {s: 3.0, ox: '53%', oy: '0%'}],
  [6.4, 7.4, TOP],
  [7.4, 8.33, {s: 3.0, ox: '60%', oy: '10%'}],
  [8.33, 9.17, TOP],
  [9.17, 10.7, {s: 2.4, ox: '38%', oy: '0%'}],
  [10.7, 13.96, {s: 1.45, ox: '50%', oy: '0%'}],
  [13.96, 14.97, TOP],
  [14.97, 16.31, TOP],
  [16.31, 18.2, {s: 1.45, ox: '50%', oy: '0%'}],
];
const ASEAN_SEGS: Seg[] = SHOTS.map(([a, b, zoom]) => ({file: 'myanmar/clips/asean.mp4', src: a, dur: +(b - a).toFixed(2), tc: 58.6 + a, zoom}));
export const POSSIBLE_AT = 4.6;
const ASEAN_AT = 17.68;
const ASEAN_SUBS: Sub[][] = [
  [['I', 0.05], ['would', 0.36], ['say', 0.5], ['that', 0.76], ['we', 1.06], ['and', 1.54], ['our', 1.72], ['part', 1.92], ['in', 2.6], ['Malaysia,', 2.94]],
  [['will', 3.38], ['do', 4.32], ['whatever', POSSIBLE_AT, true], ['is', 4.94, true], ['possible', 5.24, true]],
  [['to', 6.3], ['make', 6.54], ['sure', 6.74], ['that', 7.02], ['we', 7.28], ['enhance', 7.46], ['this', 7.9], ['collaboration', 8.1]],
  [['and', 9.1], ['ultimately', 9.42], ['take', 10.5], ['Myanmar', 10.96, true]],
  [['as', 11.9], ['part', 12.3], ['of', 12.62], ['our', 12.94], ['community', 13.66, true], ['of', 13.98, true], ['nations', 14.28, true]],
  [['without', 14.72], ['prejudice', 15.34], ['and', 15.96], ['particularly', 16.48], ['in', 16.82], ['the', 17.0], ['context', 17.08], ['of', 17.42], ['ASEAN.', ASEAN_AT, true]],
];
const ASEAN_BM = [
  'Saya ingin katakan bahawa kami di pihak Malaysia,',
  'akan melakukan apa sahaja yang mungkin',
  'untuk memastikan kita perkukuh kerjasama ini',
  'dan akhirnya menerima Myanmar',
  'sebagai sebahagian daripada komuniti negara-negara kita,',
  'tanpa prasangka, khususnya dalam konteks ASEAN.',
];
export const ClipAsean: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Sidang media bersama · Anwar Ibrahim" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, POSSIBLE_AT, POSSIBLE_AT + 0.25)} top={378} text="“whatever is possible”" />
      <BigNum k={pop(t, 13.66, 13.9)} top={448} text="Myanmar → ASEAN" size={110} />
      <FloatScreen id={id} segs={ASEAN_SEGS} chunks={ASEAN_SUBS} label={LABEL} credit={CREDIT} audio="myanmar/clips/asean.mp4" />
      <Translation t={t} chunks={ASEAN_SUBS} lines={ASEAN_BM} />
    </AbsoluteFill>
  );
};
