// RADAR, 2 Nov 2026: the Home Ministry decided to send AKPS chief Shuhaily back to the police, and today he chaired AKPS's meeting:
// the handover waits on the Agong's consent and no successor has been discussed. Facts: research/radar_akps_shuhaily_facts.md.
// Sub judice: charge-sheet facts only, nothing on guilt. No source says he was told to stop, so nothing here says he defied anyone; his formal status is the open question. No line puts timing on the palace.
// Whole-Selangor opening, one dive to KLIA Terminal 1 (where the charge places it), then the hero: a day strip from 21 Okt to 2 Nov
// where each official's line lands on its date, with AKPS's own photo on the last day. Summary: known/unknown.
// Hero device: calendar (none in the last 5). Cover C (the post before was B). Hero SFX: gavel.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './akpsklia/dive.json';

type LL = [number, number];
const KLIA: LL = [2.7527, 101.7055]; // KLIA Terminal 1 Main Building (OSM); v2: the first target was 800 m south on the apron
const PUTRAJAYA: LL = [2.9264, 101.6964];
const OPEN = stateView('Selangor');
const LANDED = {lat: KLIA[0] + 0.0027, lon: KLIA[1], alt: 8, tilt: 30, head: 0}; // 300 m north: a black patch in the imagery south of the terminal falls under the text block
const DIVE_FROM = 4.9;
const LAND = DIVE_FROM + 3.6; // diveRule: 105x needs 3.5 s
const TITLE_END = LAND + 2.4;
const CHARGE: [number, number] = [TITLE_END, TITLE_END + 4.6]; // 13 words
const STRIP_FROM = CHARGE[1];

type Beat = {day: number; who: string; line: string; s: number; photo?: boolean; hit?: boolean};
// strip days count from 21 Okt = 0; 2 Nov = 12
const BEATS: Beat[] = [
  {day: 8, who: 'SAIFUDDIN, 29 OKT', line: 'Dipulangkan kepada polis.\nSiapa ketuai AKPS?\n\u201CThe police.\u201D', s: 3.4},
  {day: 9, who: 'KETUA POLIS NEGARA, 30 OKT', line: 'Tunggu nasihat\nJabatan Peguam Negara,\nkemudian perkenan\nYang di-Pertuan Agong.', s: 3.6},
  {day: 10, who: 'PEGUAM NEGARA, 31 OKT', line: 'Belum dirujuk kepada kami.\nTindakan pentadbiran KDN,\nkami tidak campur.', s: 3.8},
  {day: 12, who: 'AKPS, 2 NOV', line: 'Dilaporkan bercuti minggu lepas,\nkini pengerusikan mesyuarat.', s: 3.2, photo: true},
  {day: 12, who: 'SAIFUDDIN, 2 NOV', line: 'Pengganti?\n\u201CBelum, kita\nbelum bincang.\u201D', s: 2.8, hit: true},
];
const beatAt = (i: number) => STRIP_FROM + BEATS.slice(0, i).reduce((a, b) => a + b.s, 0);
const SUM_FROM = beatAt(BEATS.length);

const ASK = 'Siapa patut ketuai AKPS sekarang?';
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'KDN putuskan dia pulang ke polis', src: 'Menteri Dalam Negeri'},
    {text: 'Kes disebut semula 25 Nov', src: 'Mahkamah Sepang, via Bernama'},
  ],
  unknown: ['Status rasminya di AKPS', 'Siapa pengganti'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), 7.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 3, ARRIVE)}} />; // the apron is bright under the date stamp

// ---------- what the charge says ----------
const Charge: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CHARGE[0], CHARGE[1]);
  if (k <= 0) return null;
  const lawyer = prog(t, CHARGE[0] + 2.0, CHARGE[0] + 2.4, ARRIVE);
  return (
    <div style={{position: 'absolute', left: 112, right: 112, top: 690, display: 'flex', gap: 20, opacity: k, background: 'rgba(5,5,5,0.92)', padding: 16, transform: `translateY(${(1 - k) * 12}px)`}}>
      <div style={{flex: '0 0 230px'}}>
        <Img src={staticFile('radar/akpsklia/shuhaily.jpg')} style={{width: 230, height: 270, objectFit: 'cover', objectPosition: '50% 12%', display: 'block', filter: 'saturate(0.6) brightness(0.92)'}} />
        <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 4}}>FOTO: THE STAR</div>
      </div>
      <div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL}}>MAHKAMAH SEPANG, 21 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.08, color: INK, marginTop: 6}}>Mengaku tidak bersalah atas 2 pertuduhan.</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.14, color: INK, marginTop: 12, opacity: lawyer}}>Peguam: terus bertugas kecuali ada arahan pentadbiran.</div>
      </div>
    </div>
  );
};

// ---------- the day strip: 21 Okt to 2 Nov ----------
const DAYS = Array.from({length: 13}, (_, i) => (i <= 10 ? `${21 + i}` : `${i - 10}`));
const MARKED = [0, 8, 9, 10, 12]; // court, Saifuddin, IGP, AG, today
const CELL = 63;
const Strip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, STRIP_FROM, SUM_FROM);
  if (k <= 0) return null;
  const i = BEATS.reduce((cur, _, j) => (t >= beatAt(j) ? j : cur), 0);
  const b = BEATS[i];
  const u = prog(t, beatAt(i), beatAt(i) + 0.35, ARRIVE);
  const out = 1 - prog(t, beatAt(i) + b.s - 0.2, beatAt(i) + b.s, LEAVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: 480, width: 818, opacity: k}}>
        <div style={{display: 'flex', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL}}>
          <div style={{width: CELL * 11}}>OKT</div>
          <div>NOV</div>
        </div>
        <div style={{display: 'flex', marginTop: 6}}>
          {DAYS.map((d, n) => {
            const live = n === b.day;
            const past = MARKED.includes(n) && n <= b.day;
            return (
              <div key={n} style={{width: CELL - 4, height: 72, marginRight: 4, background: live ? AMBER : past ? '#4A4A46' : 'rgba(255,255,255,0.08)', color: live ? '#0A0A09' : past ? INK : '#9A9994', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30}}>{d}</div>
            );
          })}
        </div>
        <div style={{marginTop: 28, opacity: u * out, transform: `translateY(${(1 - u) * 14}px)`}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: AMBER}}>{b.who}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: b.photo ? 42 : 60, lineHeight: 1.1, color: INK, marginTop: 8, whiteSpace: 'pre-line'}}>{b.line}</div>
          {b.photo ? (
            <div style={{marginTop: 18}}>
              <Img src={staticFile('radar/akpsklia/akps_meeting_2nov.jpg')} style={{width: 640, height: 290, objectFit: 'cover', objectPosition: '62% 10%', display: 'block', filter: 'saturate(0.6) brightness(0.86)'}} />
              <div style={{fontFamily: MONO, fontSize: 22, color: INK, marginTop: 4}}>FOTO: AKPS, VIA SINAR HARIAN</div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Charge t={t} />
    <Strip t={t} />
  </>
);

export const akps: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'SEMPADAN'},
  coverCard: {
    layout: 'C',
    kicker: 'PUTRAJAYA, 2 NOV',
    big: [{w: 'KEMBALI KE', s: 'b'}, {w: 'AKPS', s: 'a'}],
    sub: 'KDN putuskan pulang ke polis, pengganti belum dibincang',
    hero: {kind: 'image', src: 'radar/akpsklia/akps_meeting_2nov.jpg', w: 1800, top: 520},
  },
  dur: DUR,
  date: '02//NOV//2026',
  tag: 'TERKINI',
  headSize: 58,
  head: [
    [{w: 'KDN putuskan pulang ke polis,', s: 'b'}],
    [{w: 'Shuhaily kembali ke AKPS,', s: 'a'}],
    [{w: 'pengganti belum dibincang', s: 'b'}],
  ],
  brief: 'Ketua agensi sempadan itu dituduh cederakan 2 polis di KLIA, mengaku tidak bersalah.',
  pill: 'Bernama',
  sources: ['bernama.com (21, 29, 30 Okt)', 'sinarharian.com.my (2 Nov)', 'thestar.com.my (31 Okt)'],
  barcode: ['PAKSI\\RADAR', '02.11.2026', 'PUTRAJAYA'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'full', target: KLIA, land: LAND, place: 'KLIA TERMINAL 1', region: 'SEPANG', time: 'KATA PERTUDUHAN: 28 SEP, 1.27 HINGGA 1.35 PTG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: STRIP_FROM, ...LANDED, alt: LANDED.alt * 0.94},
    {t: DUR, ...LANDED, alt: LANDED.alt * 1.15},
  ],
  seals: [
    {place: 'Selangor', from: 0.15, to: 2.75, style: 'fill'},
    {place: 'Putrajaya', from: 0.15, to: 2.75, style: 'seal', lat: 2.93, lon: 102.12, size: 110},
  ],
  badges: [],
  pins: [
    {lat: PUTRAJAYA[0], lon: PUTRAJAYA[1], from: 2.8, to: DIVE_FROM, label: 'Putrajaya', sub: 'MESYUARAT HARI INI', side: 'left', tone: 'ink'},
    {lat: KLIA[0], lon: KLIA[1], from: 2.8, to: DIVE_FROM, label: 'KLIA', sub: 'KATA PERTUDUHAN', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: DIVE_FROM + 0.4},
      {name: 'SEPANG', at: DIVE_FROM + 1.6},
      {name: 'KLIA', at: DIVE_FROM + 2.7},
    ],
    anchors: [],
    until: STRIP_FROM,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, THE STAR, SINAR HARIAN. FOTO: AKPS, THE STAR. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 2.8, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: CHARGE[0] + 0.05, sfx: 'gavel', vol: 0.42},
    ...BEATS.map((_, i) => ({at: beatAt(i) + 0.05, sfx: i === 4 ? 'stamp' : 'splitflap', vol: 0.26})),
  ],
};

export const RadarAkps = makeRadar(akps);
