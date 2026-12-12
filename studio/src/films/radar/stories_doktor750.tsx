// RADAR, 2 Nov 2026: 750 permanent doctor posts for Sabah and Sarawak open 9 to 15 Nov at entry grade UD10; in the Dewan Rakyat today
// Ramkarpal asked if pay would be reviewed and Dzulkefly said "kita sedia mempertimbangkan". Follow-up to FOKUS Ranau, post as a reply.
// Facts: research/radar_doktor750_facts.md. No site, so no close dive and no mission layer: Sabah and Sarawak lit, Ranau pinned, the
// application window on a date bar, then the real exchange (Parliament feed via ELC Media Malaysia, YouTube rx3tTTjg1_4 at 7:10 and
// 10:15) with word-timed subtitles, the real pay table from UiTM's 2026 ad, and a pay scale that says who gave each number. Hero device:
// real footage (once in the last 5, a different clip). Cover A (the post before was C). Hero SFX: chart. Whisper large-v3 timings; clips cut inside pauses.
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {emblem} from './emblems';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

const RANAU: [number, number] = [5.9542, 116.6709];
const OPEN = {lat: 4.2, lon: 114.4, alt: 3800, tilt: 0, head: 0};
const INTRO_END = 5.1;
const MOHON: [number, number] = [INTRO_END, 13.7]; // 26 words
const A_AT = MOHON[1] + 0.1;
const A_LEN = 8.5;
const B_AT = A_AT + A_LEN + 0.1;
const B_LEN = 6.3;
const DOC: [number, number] = [B_AT + B_LEN + 0.1, B_AT + B_LEN + 4.0]; // the real ad: KKM's statement gives no pay figure
const SUM_FROM = DOC[1];

const ASK = 'Berapa patut KKM bayar doktor ke Sabah dan Sarawak?';
const SCALE: SummaryBeat = {
  kind: 'scale',
  from: 0,
  to: 0,
  rows: [
    {value: 3840, big: 'RM3,840', text: 'Gaji mula UD10, iklan UiTM', hot: true},
    {value: 5530, big: 'RM5,530', text: 'Gaji mula UD12, gred Hartal minta'},
    {value: 8000, big: 'RM8,000 hingga RM10,000', text: 'Swasta, kata bekas doktor KKM'}, // the rail stops at the low end of the range
  ],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(SCALE, ASK), 9.8) * 10) / 10;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- 750, on the map ----------
const Count: React.FC<{t: number}> = ({t}) => {
  const k = life(t, 0.5, INTRO_END);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: 880, opacity: k, background: 'rgba(5,5,5,0.88)', padding: '8px 20px 12px', borderLeft: `5px solid ${AMBER}`, display: 'flex', alignItems: 'baseline', gap: 16}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER}}>750</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.1, color: INK}}>jawatan doktor tetap,<br />Sabah dan Sarawak</div>
    </div>
  );
};

// ---------- who can apply, on a date bar ----------
const BAR_W = 800;
const yearX = (y: number) => ((y - 2016) / 9) * BAR_W;
const FROM = yearX(2016 + 339 / 366); // 5 Dis 2016
const TO = yearX(2024 + 287 / 366); // 14 Okt 2024
const Mohon: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MOHON[0], MOHON[1]);
  if (k <= 0) return null;
  const draw = prog(t, MOHON[0] + 2.8, MOHON[0] + 4.0, CAMERA);
  const words = prog(t, MOHON[0] + 4.0, MOHON[0] + 4.4, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: 470, width: 818, opacity: k}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: LBL}}>KENYATAAN KKM, 29 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1.04, letterSpacing: -1.5, color: AMBER, marginTop: 8}}>Mohon 9 hingga 15 Nov</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.14, color: INK, marginTop: 10}}>Gred UD10. Lapor diri dicadang 15 Feb 2027.</div>
        <div style={{position: 'relative', height: 132, marginTop: 34, opacity: prog(t, MOHON[0] + 2.4, MOHON[0] + 2.7, ARRIVE)}}>
          <div style={{position: 'absolute', left: 0, top: 44, width: BAR_W, height: 26, background: 'rgba(255,255,255,0.14)'}} />
          <div style={{position: 'absolute', left: FROM, top: 44, width: (TO - FROM) * draw, height: 26, background: AMBER}} />
          <div style={{position: 'absolute', left: FROM, top: 0, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK}}>5 DIS 2016</div>
          <div style={{position: 'absolute', left: TO - 220, width: 220, top: 0, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK, opacity: prog(draw, 0.8, 1)}}>14 OKT 2024</div>
          {[2018, 2020, 2022].map((y) => (
            <div key={y} style={{position: 'absolute', left: yearX(y) - 40, width: 80, top: 80, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: LBL}}>{y}</div>
          ))}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.14, color: INK, opacity: words}}>Doktor kontrak yang mula housemanship dalam tempoh ini, termasuk yang kontrak sudah tamat.</div>
      </div>
    </>
  );
};

// ---------- the real exchange ----------
type W = [string, number, boolean?];
const SUBS_A: W[][] = [
  [['Kaji', 0.36], ['semula', 0.92], ['gaji', 1.34, true], ['dan', 1.82], ['imbuhan', 2.02, true]],
  [['untuk', 2.64], ['doktor-doktor', 2.94], ['kanan,', 3.46]],
  [['untuk', 4.0], ['mengisi', 4.08], ['sebanyak', 4.94], ['750', 5.54, true], ['jawatan', 6.52]],
  [['di', 7.25], ['Sabah', 7.69], ['dan', 7.95], ['Sarawak?', 8.09]],
];
const SUBS_B: W[][] = [
  [['Saya', 0.1], ['rasa', 0.46], ['untuk', 1.21], ['permohonan', 1.83]],
  [['ataupun', 2.19], ['cadangan', 2.69], ['yang', 3.09], ['dibuat', 3.31]],
  [['oleh', 3.45], ['Bukit', 3.73], ['Gelugor', 4.09], ['itu,', 4.35]],
  [['kita', 4.88], ['sedia', 5.13, true], ['mempertimbangkan.', 5.41, true]],
];
const Subs: React.FC<{lines: W[][]; ct: number}> = ({lines, ct}) => {
  const line = lines.filter((l) => ct >= l[0][1] - 0.08).pop();
  if (!line) return null;
  return (
    <>
      {line.map(([w, at, hl], i) => (
        <span key={w + at} style={{opacity: ct >= at - 0.05 ? 1 : 0.55, color: hl && ct >= at - 0.05 ? AMBER : INK}}>
          {w}
          {i < line.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};
const Clip: React.FC<{t: number; at: number; len: number; src: string; who: string; note: string; lines: W[][]; origin: string; zoom: number}> = ({t, at, len, src, who, note, lines, origin, zoom}) => {
  const k = life(t, at, at + len, 0.25, 0.25);
  return (
    <>
      <div style={{position: 'absolute', left: 112, top: 492, width: 818, opacity: k, fontFamily: MONO, fontWeight: 700, fontSize: 26, lineHeight: 1.2, color: INK}}>{k > 0 ? note : null}</div>
      <div style={{position: 'absolute', left: 112, top: 536, width: 818, height: 460, opacity: k, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`, visibility: k > 0 ? 'visible' : 'hidden'}}>
        <Sequence from={Math.round(at * FPS)} durationInFrames={Math.round(len * FPS)} layout="none">
          <OffthreadVideo src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: origin}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs lines={lines} ct={t - at} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>{who}</div>
      </div>
    </>
  );
};
const Footage: React.FC<{t: number}> = ({t}) => {
  const bg = life(t, A_AT, B_AT + B_LEN, 0.25, 0.25) * 0.97;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.92)', opacity: bg}} />
      <Clip t={t} at={A_AT} len={A_LEN} src="radar/doktor750/ramkarpal.mp4" who="RAMKARPAL SINGH, BUKIT GELUGOR" note="CADANGAN HARTAL DOKTOR KONTRAK DAN YAYASAN ABIMEDIK" lines={SUBS_A} origin="60% 22%" zoom={1.4} />
      <Clip t={t} at={B_AT} len={B_LEN} src="radar/doktor750/dzulkefly.mp4" who="DZULKEFLY AHMAD, MENTERI KESIHATAN" note="DEWAN RAKYAT, 2 NOV. VIDEO: SIARAN PARLIMEN, RTM" lines={SUBS_B} origin="52% 12%" zoom={1.28} />
    </>
  );
};

// ---------- the real pay table: UiTM's 2026 ad, because KKM's statement gives no figure ----------
const Doc: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DOC[0], DOC[1]);
  if (k <= 0) return null;
  const mark = prog(t, DOC[0] + 0.5, DOC[0] + 0.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: 500, width: 818, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: LBL}}>IKLAN JAWATAN UITM, BIL 3/2026, GAJI MINIMUM</div>
        <div style={{position: 'relative', marginTop: 10, background: '#FFF', boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
          <Img src={staticFile('radar/doktor750/uitm_row.png')} style={{width: '100%', display: 'block'}} />
          <div style={{position: 'absolute', left: '64%', right: 0, top: '2%', height: '47%', background: AMBER, mixBlendMode: 'multiply', opacity: mark}} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.1, color: INK, marginTop: 22}}>Kenyataan KKM tidak sebut gaji. Ini iklan hospital UiTM, gred sama.</div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Count t={t} />
    <Mohon t={t} />
    <Footage t={t} />
    <Doc t={t} />
  </>
);

export const doktor750: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'KESIHATAN'},
  coverCard: {
    layout: 'A',
    kicker: 'DEWAN RAKYAT, 2 NOV',
    big: [{w: '750', s: 'a'}, {w: 'JAWATAN DOKTOR'}],
    bigSize: 118,
    sub: 'Mohon 9 hingga 15 Nov. Menteri sedia pertimbang cadangan kaji gaji',
    hero: {kind: 'image', src: 'radar/doktor750/cover.jpg', w: 2000, top: 0},
  },
  dur: DUR,
  date: '02//NOV//2026',
  tag: 'TERKINI',
  headSize: 58,
  head: [
    [{w: '750 jawatan Sabah, Sarawak,', s: 'b'}],
    [{w: 'gaji doktor dipersoal,', s: 'a'}],
    [{w: 'Menteri sedia pertimbang', s: 'b'}],
  ],
  brief: 'Itu cadangan kaji gaji doktor kanan. Belum ada tawaran baharu.',
  pill: 'RTM',
  sources: ['Siaran Parlimen, RTM (2 Nov)', 'malaysiakini.com (2 Nov)', 'iklan UiTM Bil 3/2026'],
  barcode: ['PAKSI\\RADAR', '02.11.2026', 'DEWAN RAKYAT'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sabah.png', maskB: 'seasia_sarawak.png', colB: [1, 0.69, 0]}],
  hl: {
    'seasia_sabah.png': (t) => 0.8 * prog(t, 0.2, 1.0, ARRIVE),
    'seasia_sarawak.png': (t) => 0.8 * prog(t, 0.2, 1.0, ARRIVE),
  },
  cam: [
    {t: 0, ...OPEN},
    {t: INTRO_END, ...OPEN},
    {t: DUR, lat: 4.9, lon: 115.6, alt: 3000, tilt: 0, head: 0},
  ],
  seals: [
    {place: 'Sabah', from: 0.15, to: 2.75, style: 'seal', lat: 5.6, lon: 117, size: 170},
    {place: 'Sarawak', from: 0.15, to: 2.75, style: 'seal', lat: 2.6, lon: 113.2, size: 170},
  ],
  badges: [],
  pins: [{lat: RANAU[0], lon: RANAU[1], from: 2.8, to: INTRO_END, label: 'Hospital Ranau', sub: 'MMA SABAH: 9 DOKTOR, 31 OKT', side: 'left', icon: emblem('Sabah').file}],
  top: Top,
  summary: {
    beats: [{...SCALE, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SIARAN PARLIMEN RTM VIA ELC MEDIA MALAYSIA, MALAYSIAKINI (2 NOV); KKM VIA MALAY MAIL, NST (29 OKT); IKLAN UITM BIL 3/2026. GAJI POKOK, BELUM ELAUN. ANGKA SWASTA BUKAN RASMI',
  },
  cues: [
    {at: 2.8, sfx: 'ping', vol: 0.3},
    {at: MOHON[0] + 0.1, sfx: 'whoosh', vol: 0.26},
    {at: MOHON[0] + 2.6, sfx: 'chart', vol: 0.3},
    {at: A_AT, sfx: 'ping', vol: 0.18},
    {at: B_AT, sfx: 'ping', vol: 0.18},
    {at: DOC[0], sfx: 'tear', vol: 0.26},
    {at: DOC[0] + 0.5, sfx: 'blip', vol: 0.26},
  ],
};

export const RadarDoktor750 = makeRadar(doktor750);
