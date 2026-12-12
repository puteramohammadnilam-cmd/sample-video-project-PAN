// RADAR, 2 Nov 2026: Johari Ghani in the Dewan Rakyat: firms with profit of 'beratus juta' still start locals on RM1,700, and
// 100,000 people cross to Singapore every morning, so "rakyat malas" is wrong. Facts: research/radar_gaji_kilang_facts.md.
// Hero device: real footage, his own answer (RTM feed via ELC Media Malaysia, YouTube ohZbI7m4YGM at 9:24 and 8:03) with
// word-timed subtitles and two rolling figures; his second answer then runs as voice over one seamless dive through whole
// Johor, landing on "Singapura" at the two crossings. Illustrative dots ride real OSRM routes. v2 (double check): speaker labels
// (the 'malas' line is the claim he rejects), and a wage ladder drawn to scale replaces the known board, which ticked a
// minister's claims as 'disahkan'. His filler 'and some of them are' and two pauses are cut from the voice over the map.
// Cover C (the post before was a FOKUS photo cover). Hero SFX: counter_roll. Whisper medium timings. Utusan wrote RM100 juta and The Star 'hundreds of millions'; the recording favours 'beratus juta' (research file).
import React from 'react';
import {Audio, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './gajikilang/dive.json';
import ROUTES from './gajikilang/routes.json';

type LL = [number, number];
const CAUSEWAY: LL = [1.4545, 103.7687];
const SECOND_LINK: LL = [1.351, 103.633];
const SINGAPORE: LL = [1.37, 103.8];

const CLIP_A = 0.15; // story time of johari_a.mp4 (file 0 = 9.02 s of the working cut)
const CLIP_A_LEN = 9.6;
const B_AT = 9.8; // story time of johari_b2.m4a
const B_LEN = 11.32;
const DIVE_FROM = 13.4; // after "tak betul", as "Tiap-tiap pagi" starts
const LAND = B_AT + 7.43; // on "Singapura"
const RAIL_AT = B_AT + 11.25; // his last word ends at 11.19 in the file

const STATE = stateView('Johor');
const LANDED = {lat: 1.418, lon: 103.7, alt: 110, tilt: 28, head: 0}; // both crossings clear of the subtitle band, tag chip and landing title

const ASK = 'Sebelum Jun 2027, siapa patut naikkan gaji ini?'; // user pick, 2 Nov
const LADDER: SummaryBeat = {
  kind: 'scale',
  from: 0,
  to: 0,
  rows: [
    {value: 1700, big: 'RM1,700', text: 'Gaji minimum sekarang'},
    {value: 2000, big: 'RM2,000', text: 'Mulai Jun 2027, kecuali syarikat jualan bawah RM50 juta', hot: true},
    {value: 2775, big: 'RM2,775', text: 'Gaji median kilang sekarang'},
    {value: 4510, big: 'RM4,510', text: 'Sasaran median, 2030'},
  ],
};
const SUM_TO = RAIL_AT + Math.ceil(minSOf(LADDER, ASK) * 10) / 10;
const DUR = SUM_TO + 0.4;

const PATCHES = divePatches(DIVE as DiveSpec);

// ---------- subtitles: [word, seconds in the clip file, amber?] per line ----------
type W = [string, number, boolean?];
const SUBS_A: W[][] = [
  [['Dia', 0.16], ['(syarikat)', 0.16], ['punya', 0.26], ['keuntungan', 0.44], ['beratus', 0.96, true], ['juta', 1.42, true], ['ada.', 1.78]],
  [['Tapi', 2.63], ['bila', 2.84], ['nak', 3.06], ['bayar', 3.2], ['kepada', 3.62], ['local', 3.92], ['workers,', 5.26]],
  [['dia', 6.31], ['masih', 6.42], ['nak', 7.48], ['start', 7.76], ['RM1,700.', 8.22, true]],
];
const SUBS_B: W[][] = [ // johari_b2.m4a: three pieces of the cut, see the header
  [['"Banyak', 0.1], ['rakyat', 0.56], ['kita', 0.94], ['ni', 1.18], ['malas,', 1.5, true]],
  [['tak', 2.15], ['mahu', 2.28], ['dapat', 2.42], ['kerja."', 2.64]],
  [['Saya', 3.02], ['kira', 3.1], ['tak', 3.16], ['betul.', 3.34, true]],
  [['Tiap-tiap', 4.11], ['pagi', 4.35], ['100,000', 4.67, true], ['orang', 5.41]],
  [['cross', 5.71], ['kepada', 6.69], ['Singapura', 7.43, true]],
  [['untuk', 8.43], ['take', 8.73], ['up', 9.03], ['job.', 9.21]],
  [['Diploma,', 9.51, true], ['degree,', 10.11, true], ['master', 10.43, true]],
  [['pun', 10.81], ['ada.', 11.01]],
];
const JOHARI_FROM = 3.0; // file seconds: before this he is quoting the claim he rejects

const Subs: React.FC<{lines: W[][]; ct: number}> = ({lines, ct}) => {
  const line = lines.filter((l) => ct >= l[0][1] - 0.08).pop();
  if (!line) return null;
  return (
    <>
      {line.map(([w, at, hl], i) => (
        <span key={w + at} style={{opacity: ct >= at - 0.05 ? 1 : 0.28, color: hl && ct >= at - 0.05 ? AMBER : '#F2F0E8'}}>
          {w}
          {i < line.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};

// ---------- rolling figures above the footage ----------
const Figure: React.FC<{t: number; at: number; x: number; label: string; children: React.ReactNode}> = ({t, at, x, label, children}) => {
  const k = prog(t, at, at + 0.35, ARRIVE) * (1 - prog(t, CLIP_A + CLIP_A_LEN - 0.3, CLIP_A + CLIP_A_LEN, LEAVE));
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: 430 + 8 * (1 - k), opacity: k, background: 'rgba(5,5,5,0.86)', borderLeft: `8px solid ${AMBER}`, padding: '8px 18px 8px'}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: '#F2F0E8'}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'flex-start', marginTop: 4, fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1, letterSpacing: -2, color: AMBER}}>{children}</div>
    </div>
  );
};

const PROFIT_AT = CLIP_A + 0.8;
const PAY_AT = CLIP_A + 7.6;

const Footage: React.FC<OverlayProps> = ({t}) => {
  const k = prog(t, 0, 0.25, ARRIVE) * (1 - prog(t, CLIP_A + CLIP_A_LEN - 0.3, CLIP_A + CLIP_A_LEN, LEAVE));
  const bK = prog(t, B_AT, B_AT + 0.3, ARRIVE) * (1 - prog(t, RAIL_AT - 0.3, RAIL_AT, LEAVE));
  const manyK = prog(t, LAND + 0.2, LAND + 0.6, ARRIVE) * (1 - prog(t, RAIL_AT - 0.3, RAIL_AT, LEAVE));
  return (
    <>
      <Sequence from={Math.round(B_AT * FPS)} durationInFrames={Math.round(B_LEN * FPS)} layout="none">
        <Audio src={staticFile('radar/gajikilang/johari_b2.m4a')} />
      </Sequence>
      {k > 0 ? (
        <div style={{position: 'absolute', left: 64, top: 540, width: 952, height: 536, opacity: k, overflow: 'hidden', background: '#000', outline: '3px solid #F2F0E8'}}>
          <Sequence from={Math.round(CLIP_A * FPS)} durationInFrames={Math.round(CLIP_A_LEN * FPS)} layout="none">
            <OffthreadVideo src={staticFile('radar/gajikilang/johari_a.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.34)', transformOrigin: '64% 10%'}} />
          </Sequence>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 26px 20px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.92) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.12, letterSpacing: -1}}>
            <Subs lines={SUBS_A} ct={t - CLIP_A} />
          </div>
          <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>JOHARI GHANI, MENTERI PELABURAN</div>
          <div style={{position: 'absolute', right: 12, top: 10, background: 'rgba(5,5,5,0.7)', padding: '2px 8px', fontFamily: MONO, fontSize: 22, color: '#F2F0E8'}}>VIDEO: SIARAN PARLIMEN, RTM</div>
        </div>
      ) : null}
      <Figure t={t} at={PROFIT_AT} x={64} label="UNTUNG SYARIKAT, KATA JOHARI">
        BERATUS JUTA
      </Figure>
      <Figure t={t} at={PAY_AT} x={566} label="GAJI MULA DITAWAR">
        {t < PAY_AT + 0.7 ? <>RM1,<RollingNumber value={400 + 300 * prog(t, PAY_AT, PAY_AT + 0.7, CAMERA)} digits={3} size={58} color={AMBER} /></> : 'RM1,700'}
      </Figure>
      {bK > 0 ? (
        <div style={{position: 'absolute', left: 64, top: 318, width: 760, opacity: bK, background: 'rgba(5,5,5,0.86)', padding: '14px 22px 16px', boxSizing: 'border-box', minHeight: 92, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.12, letterSpacing: -1}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, lineHeight: 1.2, marginBottom: 4, color: t - B_AT < JOHARI_FROM ? '#F2F0E8' : AMBER}}>{t - B_AT < JOHARI_FROM ? 'DAKWAAN YANG JOHARI TOLAK' : 'JAWAPAN JOHARI'}</div>
          <Subs lines={SUBS_B} ct={t - B_AT} />
        </div>
      ) : null}
      {manyK > 0 ? (
        <div style={{position: 'absolute', left: 64, top: 556, opacity: manyK, fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.3, color: '#F2F0E8', background: 'rgba(5,5,5,0.86)', padding: '6px 14px'}}>
          KIRA-KIRA 100,000 ORANG, KATA JOHARI
          <br />
          TITIK DI PETA ILUSTRASI
        </div>
      ) : null}
    </>
  );
};

// ---------- dots crossing the two links, on real road routes ----------
const toPath = (pts: number[][]) => {
  const d = pts.map((p, i) => (i ? Math.hypot(p[0] - pts[i - 1][0], (p[1] - pts[i - 1][1]) * Math.cos(1.4 * (Math.PI / 180))) : 0));
  const cum = d.reduce<number[]>((acc, x) => [...acc, (acc[acc.length - 1] ?? 0) + x], []);
  const total = cum[cum.length - 1];
  return (q: number): LL => {
    const at = q * total;
    const i = Math.max(1, cum.findIndex((c) => c >= at));
    const f = (at - cum[i - 1]) / Math.max(1e-9, cum[i] - cum[i - 1]);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
  };
};
const LINKS = [
  {at: toPath(ROUTES.causeway), n: 22, speed: 0.11},
  {at: toPath(ROUTES.second), n: 30, speed: 0.06},
];

const Crossing: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = span(t, DIVE_FROM + 2.4, RAIL_AT, 0.5) * (1 - cover);
  if (k <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {LINKS.flatMap((l, li) =>
        Array.from({length: l.n}, (_, i) => {
          const q = (i / l.n + t * l.speed) % 1;
          const [la, lo] = l.at(q);
          const p = proj(la, lo);
          return <circle key={`${li}${i}`} cx={p.x} cy={p.y} r={5.5} fill={AMBER} stroke="#050505" strokeWidth={1.5} />;
        }),
      )}
    </svg>
  );
};

export const gajiKilang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'GAJI'},
  coverCard: {
    layout: 'C',
    kicker: 'DEWAN RAKYAT, 2 NOV',
    big: [{w: 'UNTUNG BERATUS JUTA', s: 'a'}],
    sub: 'Gaji mula pekerja tempatan RM1,700, kata Menteri Johari',
    hero: {kind: 'image', src: 'radar/gajikilang/cover.jpg', w: 1140, top: 110},
  },
  dur: DUR,
  date: '02//NOV//2026',
  tag: 'DEWAN RAKYAT',
  headSize: 60,
  head: [
    [{w: 'Syarikat untung beratus juta,', s: 'b'}],
    [{w: 'gaji mula RM1,700,', s: 'a'}],
    [{w: 'kata Menteri Johari', s: 'b'}],
  ],
  brief: 'Johari jawab soalan pekerja asing di Dewan Rakyat, Isnin. Ada 2.6 juta pekerja asing sah.',
  pill: 'RTM',
  sources: ['Siaran Parlimen, RTM (2 Nov)', 'utusan.com.my (2 Nov)', 'thestar.com.my (2 Nov)'],
  barcode: ['PAKSI\\RADAR', '02.11.2026', 'DEWAN RAKYAT'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, (t) => 0.3 * span(t, B_AT, DIVE_FROM + 2.2, 0.4)), // the state border follows rivers at close range, so it leaves mid-dive
  mission: {tone: 'full', target: CAUSEWAY, land: LAND, place: 'TAMBAK JOHOR', region: 'JOHOR KE SINGAPURA', time: 'SETIAP PAGI', hud: [DIVE_FROM, LAND + 0.6]},
  cam: [
    {t: 0, ...STATE},
    {t: DIVE_FROM, ...STATE, alt: STATE.alt * 0.97},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: RAIL_AT, ...LANDED, alt: LANDED.alt * 0.96},
    {t: DUR, lat: CAUSEWAY[0], lon: CAUSEWAY[1], alt: 62, tilt: 28, head: 0}, // keeps moving under the ladder
  ],
  seals: [
    {place: 'Johor', from: B_AT + 0.05, to: DIVE_FROM - 0.05, style: 'fill', lat: 2.05, lon: 103.3, size: 240},
    {place: 'Singapura', from: B_AT + 0.05, to: DIVE_FROM - 0.05, style: 'fill', lat: 1.05, lon: 104.1, size: 170}, // offshore, clear of the Johor seal
  ],
  badges: [],
  pins: [
    {lat: CAUSEWAY[0], lon: CAUSEWAY[1], from: LAND - 0.1, to: RAIL_AT, label: 'Tambak Johor', side: 'left', tone: 'ink'},
    {lat: SECOND_LINK[0], lon: SECOND_LINK[1], from: LAND - 0.1, to: RAIL_AT, label: 'Laluan Kedua', side: 'right', tone: 'ink'},
    {lat: SINGAPORE[0], lon: SINGAPORE[1], from: LAND - 0.1, to: RAIL_AT, label: 'Singapura', side: 'left', tone: 'ink'},
  ],
  locator: {
    ladder: [
      {name: 'JOHOR', at: DIVE_FROM + 0.6},
      {name: 'JOHOR BAHRU', at: DIVE_FROM + 2.2},
      {name: 'SELAT TEBRAU', at: DIVE_FROM + 3.4},
    ],
    anchors: [],
    until: RAIL_AT,
  },
  top: Footage,
  overlay: Crossing,
  summary: {
    beats: [{...LADDER, from: RAIL_AT, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SIARAN PARLIMEN RTM VIA ELC MEDIA MALAYSIA, UTUSAN, THE STAR (2 NOV); R. RAMANAN VIA RTM (16 OKT). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: PROFIT_AT, sfx: 'ping', vol: 0.24},
    {at: PAY_AT, sfx: 'counter_roll', vol: 0.34},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.22},
    {at: LAND, sfx: 'ping', vol: 0.22},
  ],
};

export const RadarGajiKilang = makeRadar(gajiKilang);
