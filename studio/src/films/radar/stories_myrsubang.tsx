// RADAR, Sun 6 Dis 2026: Polis Sungai Buloh hunt a Myanmar national, Maung San Shwe, the main suspect after a man (warga asing,
// identity not released) was believed killed at a factory workers' dormitory in Kampung Baru Subang; report ~11.45 pm Fri 4 Dis.
// 5 men held to assist (1 local, 4 foreign, 29-52). S.302. Single source: Kosmo 6 Dis 10.13 am quoting the OCPD statement.
// Facts research/myrsubang_facts.md. Angle, words, question: Fable (user: "ask fable for all decisions"). Real artifact: the PDRM
// ORANG DIKEHENDAKI notice as published by Kosmo (shown as is, no sharpening). Template stories_kepong.tsx (Selangor night dive).
// Myanmar stance: one man, police nouns only, no nationality marks on the four held, tense Tactical kit, no hit on the death line.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './myrsubang/dive.json';

type LL = [number, number];
const TARGET: LL = [3.1382, 101.5362]; // Kampung Baru Subang (OSM Nominatim); the dormitory itself is not identified
const OPEN = stateView('Selangor');
const LANDED = {lat: TARGET[0] - 0.0015, lon: TARGET[1] - 0.0035, alt: 9, tilt: 0, head: 0}; // pin right of centre so its left-side label fits

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (n: number) => n / 3 + 0.35;
const r20 = (s: number) => Math.round(s * 20) / 20;

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Selangor view (calm intro)
const LAND = DIVE_FROM + 3.45; // same scale as Kepong: state to 9 km (diveRule)
const HERO_AT = LAND + 2.4; // landing title (land to land + 2.3) gone

// ---------- hero: the police notice, then BELUM DITAHAN, then the tip line ----------
const L = {
  stab: 'Dia disyaki menikam mangsa, kemudian melarikan diri.',
  tip: 'Anda kenal lelaki ini? Jangan bertindak sendiri. Hubungi polis di talian ini.',
  phone: '03-6156 1222',
};
const H_STAB = 1.0;
const H_STAMP = H_STAB + readS(wordsOf(L.stab)) + 0.15;
const H_TIP = H_STAMP + 0.7; // Fable 14:15: the stamp says it, no separate 'masih mengesan' line
const HERO_S = r20(H_TIP + readS(wordsOf(L.tip)) + 1.2);
const COUNT_AT = HERO_AT + HERO_S;

// ---------- count: five men held to assist ----------
const C = {big: '5 lelaki ditahan', tag: 'UNTUK MEMBANTU SIASATAN. BUKAN SUSPEK UTAMA.', one: '1 WARGA TEMPATAN', four: '4 WARGA ASING', age: 'Mereka berumur 29 hingga 52 tahun.'};
const COUNT_S = r20(1.3 + readS(wordsOf(C.big, C.tag, C.age)) + 1.2); // figure labels are read at a glance; the age line lands at +1.3
const SUM_FROM = COUNT_AT + COUNT_S;

const ASK = 'Bila polis dapat menahan suspek utama ini?';
const SRC = 'SUMBER: KENYATAAN KETUA POLIS DAERAH SUNGAI BULOH, 6 DIS (MELALUI KOSMO)';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Siasatan awal polis: dipercayai berpunca daripada perselisihan faham.', src: 'POLIS SUNGAI BULOH, 6 DIS'},
    {text: 'Disiasat sebagai kes bunuh, Seksyen 302 Kanun Keseksaan.', src: 'POLIS SUNGAI BULOH, 6 DIS'},
    {text: 'Suspek utama belum ditahan.', src: 'POLIS SUNGAI BULOH, 6 DIS'},
  ],
  unknown: ['Identiti mangsa dan motif sebenar.'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 4.0) * 10) / 10; // + typing: the question sits whole ~4 s
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {LAND, HERO_AT, COUNT_AT, SUM_FROM, DUR};

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: AMBER};
const srcS: React.CSSProperties = {fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL};
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

const POSTER_W = 330;
const POSTER_H = Math.round((POSTER_W * 654) / 716); // public/radar/myrsubang/wanted_crop.jpg (Kosmo's image, cropped to the notice)
const POSTER_Y = 486;
const COL_X = X0 + POSTER_W + 34;
const COL_W = W0 - POSTER_W - 34;
const LINE_Y = POSTER_Y + POSTER_H + 100; // clear of the phone number in the name column

const Stamp: React.FC<{k: number}> = ({k}) => (
  <div style={{display: 'inline-block', marginTop: 12, opacity: k, transform: `rotate(-4deg) scale(${1.25 - 0.25 * k})`, transformOrigin: 'left center', border: `5px solid ${AMBER}`, background: 'rgba(5,5,5,0.82)', color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 1, padding: '4px 14px', whiteSpace: 'nowrap'}}>
    BELUM DITAHAN
  </div>
);

/** one text slot under the poster: each line fully replaces the one before */
const Slot: React.FC<{s: number; from: number; to: number; children: React.ReactNode}> = ({s, from, to, children}) => {
  const k = life(s, from, to, 0.35, 0.25);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', left: X0, top: LINE_Y, width: W0, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.14, letterSpacing: -0.5, color: INK, ...rise(k, 10)}}>{children}</div>;
};

const HeroScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HERO_AT, COUNT_AT);
  if (k <= 0) return null;
  const s = t - HERO_AT;
  const tip = prog(s, H_TIP, H_TIP + 0.35, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 436, width: W0, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>NOTIS POLIS: ORANG DIKEHENDAKI</div>
      <div style={{position: 'absolute', left: X0, top: POSTER_Y, width: POSTER_W, height: POSTER_H, outline: `3px solid ${INK}`, overflow: 'hidden', boxShadow: '0 16px 32px rgba(0,0,0,0.7)', ...rise(prog(s, 0.05, 0.4, ARRIVE), 18)}}>
        <Img src={staticFile('radar/myrsubang/wanted_crop.jpg')} style={{width: POSTER_W, height: POSTER_H, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: POSTER_Y + POSTER_H + 14, ...srcS, opacity: prog(s, 0.4, 0.7)}}>FOTO: PDRM MELALUI KOSMO</div>
      <div style={{position: 'absolute', left: COL_X, top: POSTER_Y + 10, width: COL_W, ...rise(prog(s, 0.25, 0.6, ARRIVE), 10)}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>NAMA: KENYATAAN POLIS</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.05, color: INK}}>Maung San Shwe</div>
        <div style={{marginTop: 14, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: AMBER}}>WARGA MYANMAR</div>
        <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: INK}}>SUSPEK UTAMA</div>
        <Stamp k={prog(s, H_STAMP, H_STAMP + 0.25, ARRIVE)} />
        <div style={{marginTop: 12, opacity: tip}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>IPD SUNGAI BULOH</div>
          <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 800, fontSize: 46, color: AMBER, whiteSpace: 'nowrap'}}>{L.phone}</div>
        </div>
      </div>
      <Slot s={s} from={H_STAB} to={H_TIP}>{L.stab}</Slot>
      <Slot s={s} from={H_TIP} to={HERO_S + 1}>
        {L.tip}
      </Slot>
      <div style={{position: 'absolute', left: X0, top: 1040, width: W0, ...srcS, opacity: prog(s, 0.6, 1.0)}}>{SRC}</div>
    </div>
  );
};

/** a plain standing figure: no flag, no colour code beyond outline (local) vs filled */
const Figure: React.FC<{x: number; y: number; outline?: boolean; k: number}> = ({x, y, outline, k}) => (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <circle cx={0} cy={-118} r={24} fill={outline ? 'none' : '#8E8C85'} stroke={outline ? INK : 'none'} strokeWidth={4} />
    <path d="M -40 0 L -40 -62 Q -40 -88 -14 -88 L 14 -88 Q 40 -88 40 -62 L 40 0 Z" fill={outline ? 'none' : '#8E8C85'} stroke={outline ? INK : 'none'} strokeWidth={4} />
  </g>
);
const FIG_X = [X0 + 60, X0 + 260, X0 + 380, X0 + 500, X0 + 620];
const FIG_Y = 790;
const CountScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, COUNT_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - COUNT_AT;
  const lab = prog(s, 1.0, 1.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 436, width: W0, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>KATA POLIS SUNGAI BULOH</div>
      <div style={{position: 'absolute', left: X0, top: 478, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -1, color: AMBER, ...rise(prog(s, 0.2, 0.55, ARRIVE), 12)}}>{C.big}</div>
      <div style={{position: 'absolute', left: X0, top: 584, width: W0, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: INK, ...rise(prog(s, 0.45, 0.8, ARRIVE), 8)}}>{C.tag}</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {FIG_X.map((x, i) => <Figure key={i} x={x} y={FIG_Y} outline={i === 0} k={prog(s, 0.6 + i * 0.08, 0.9 + i * 0.08, ARRIVE)} />)}
        <path d={`M ${FIG_X[1] - 44} ${FIG_Y + 22} L ${FIG_X[1] - 44} ${FIG_Y + 34} L ${FIG_X[4] + 44} ${FIG_Y + 34} L ${FIG_X[4] + 44} ${FIG_Y + 22}`} fill="none" stroke={LBL} strokeWidth={3} opacity={lab} />
      </svg>
      <div style={{position: 'absolute', left: FIG_X[0] - 70, top: FIG_Y + 48, width: 170, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.2, color: INK, opacity: lab}}>{C.one}</div>
      <div style={{position: 'absolute', left: FIG_X[1] - 44, top: FIG_Y + 48, width: FIG_X[4] - FIG_X[1] + 88, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, opacity: lab}}>{C.four}</div>
      <div style={{position: 'absolute', left: X0, top: FIG_Y + 140, width: W0, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK, ...rise(prog(s, 1.3, 1.7, ARRIVE), 10)}}>{C.age}</div>
      <div style={{position: 'absolute', left: X0, top: 1040, width: W0, ...srcS, opacity: prog(s, 0.6, 1.0)}}>{SRC}</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, HERO_AT - 0.2, SUM_FROM + 0.3)} />
    <HeroScene t={t} />
    <CountScene t={t} />
  </>
);

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_AT, SUM_FROM, 30, 30); // slow orbit under the scenes (moving background)
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const myrsubang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 271},
  label: {series: 'RADAR', topic: 'Jenayah'},
  night: () => 1,
  coverCard: {
    layout: 'A',
    kicker: 'KAMPUNG BARU SUBANG, JUMAAT 4 DIS',
    big: [{w: 'SUSPEK KES BUNUH'}, {w: '\nMASIH DIBURU POLIS', s: 'a'}],
    bigSize: 104,
    sub: 'Polis menamakan suspek utama, warga Myanmar. Lima lelaki ditahan untuk membantu siasatan.',
    hero: {kind: 'image', src: 'radar/myrsubang/wanted_crop.jpg', w: 440, top: 545}, // ends y 947: below the series tag (to y 510), above the kicker
  },
  dur: DUR,
  date: '06//DIS//2026',
  tag: 'AHAD 6 DIS',
  headSize: 50,
  head: [
    [{w: 'Seorang warga Myanmar diburu,', s: 'b'}],
    [{w: 'suspek utama kes bunuh', s: 'a'}],
    [{w: 'di Kampung Baru Subang.', s: 'a'}],
  ],
  brief: 'Seorang lelaki dipercayai dibunuh di asrama pekerja kilang, Jumaat 4 Dis.',
  pill: 'KENYATAAN POLIS',
  sources: ['kosmo.com.my (6 Dis, 10.13 pg): kenyataan Ketua Polis Daerah Sungai Buloh, Supt Mohd Hafiz Muhammad Nor'],
  barcode: ['PAKSI\\RADAR', '06.12.2026', 'KG BARU SUBANG'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'KAMPUNG BARU SUBANG', place: 'KAMPUNG BARU SUBANG', region: 'PETALING, SELANGOR', time: 'JUMAAT 4 DIS, LAPORAN 11.45 MALAM'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_AT, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.12},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'KAMPUNG BARU SUBANG, JUMAAT MALAM'}],
  badges: [],
  pins: [{lat: TARGET[0], lon: TARGET[1], from: LAND - 0.3, to: HERO_AT - 0.4, label: 'ASRAMA PEKERJA KILANG', sub: 'KAMPUNG BARU SUBANG. LOKASI ANGGARAN', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'PETALING', at: DIVE_FROM + 1.5},
    ],
    anchors: [],
    box: {at: TARGET, km: 2.5, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KETUA POLIS DAERAH SUNGAI BULOH, 6 DIS (KOSMO). FOTO NOTIS: PDRM MELALUI KOSMO. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. CAHAYA MALAM: NASA GIBS (VIIRS BLACK MARBLE)',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_AT, sfx: 'cut', vol: 0.24},
    {at: HERO_AT + H_STAMP, sfx: 'hit', vol: 0.24},
    {at: HERO_AT + H_TIP, sfx: 'blip', vol: 0.18},
    {at: COUNT_AT + 0.1, sfx: 'cut', vol: 0.18},
    {at: COUNT_AT + 0.6, sfx: 'tick', vol: 0.18},
  ],
};

export const RadarMyrSubang = makeRadar(myrsubang);
