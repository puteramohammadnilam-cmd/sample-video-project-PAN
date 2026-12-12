// RADAR, post Sabtu 28 Nov 2026 (user pick 11 + 12): two separate Kuala Lipis incidents from JBPM Pahang statements (Sinar Harian).
// Fire: Perumahan Kilang Sawit Kechau 6, Jumaat 27 Nov, call 3.20 pm, controlled 4 pm, Sungai Koyan CFRT 4.26 pm, ended 5.36 pm;
// 4 semi-permanent houses (2 fully, 90%, 80%), 11 occupants safe, 5 vehicles burnt. Crash: Jalan Utama Kampung Berchang, ~9.56 pm
// ("malam Jumaat", weekday kept off), car into a ravine, 1 trapped and confirmed dead by KKM, 2 hurt; Bomba moved 26 km.
// Facts: research/radar_lipis_facts.md. Plan + advisor: research/plan_lipis*.md. Hero NEW family: dispatch log.
// Cover C (last B). Kit tactical 245; hero SFX type per log row.
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {life, wordsOf} from './sbpkk/Beats';
import {BBP_LIPIS, BERCHANG, KECHAU6, LogRow, LogSheet, SIGN_CUES, SIGN_S, SignOffCard, Tally, TALLY_S, logS, rowTimes} from './lipis/Beats';
import DIVE from './lipis/dive.json';

/** ENDING: sign-off (Fable pick C), no question. User OK needed. Fallback question: 'Macam mana anda bersedia kalau rumah anda terbakar?' */
export const SIGN_OFF = true;

const FIRE: LogRow[] = [
  {time: '3.20 PTG', text: 'Bomba terima panggilan kecemasan.'},
  {time: '4.00 PTG', text: 'Api berjaya dikawal.'},
  {time: '4.26 PTG', text: 'Bantuan dari Balai Sungai Koyan tiba untuk padam saki-baki api.'},
  {time: '5.36 PTG', text: 'Operasi tamat.'},
];
const CRASH: LogRow[] = [
  {time: '~9.56 MLM', text: 'Kira-kira 9.56 malam Jumaat, kereta terbabas dan terbalik masuk gaung.'},
  {time: 'TERSEPIT', text: 'Seorang mangsa tersepit, dikeluarkan oleh bomba.'},
  {time: '', text: 'Kementerian Kesihatan sahkan dia meninggal dunia.'},
  {time: 'CEDERA', text: 'Dua lagi cedera, dibawa ke hospital.'},
];
const DEATH_ROW = 2; // hush: no type sound on this row

const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Pahang');
const MID: [number, number] = [4.205, 102.01];
const CLOSE = pose(MID[0], MID[1], 26, 700);

const SEAL_TO = 3.0;
const DIVE_FROM = SEAL_TO;
const LAND = DIVE_FROM + 3.4;
const HERO_FROM = LAND + 2.8; // three pins, each held >= 1.2 s
const FIRE_S = logS(FIRE);
const TALLY_FROM = HERO_FROM + FIRE_S;
const CRASH_FROM = TALLY_FROM + TALLY_S;
const CRASH_S = logS(CRASH);
const SUM_FROM = CRASH_FROM + CRASH_S;

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'KATA BOMBA PAHANG, SETAKAT SABTU 28 NOV',
  known: [{text: 'Dua kejadian berasingan, kedua-duanya dijawab Balai Bomba Kuala Lipis.', src: 'BOMBA PAHANG, LAPORAN SINAR HARIAN'}],
  unknown: ['Punca kedua-dua kejadian: bomba tidak nyatakan.', 'Kenyataan polis: belum ada.'],
};
const KNOWN_S = Math.ceil(Math.max(minSOf(KNOWN, '.') + 0.4, wordsOf(...KNOWN.known.map((k) => k.text), ...KNOWN.unknown) / 3 + 0.8) * 10) / 10;
export const TIMES = {HERO_FROM, FIRE_S, TALLY_S, CRASH_S, KNOWN_S, SIGN_S};
const SIGN_FROM = SUM_FROM - 0.35; // sign-off covers the summary card (as in beradikpasirmas)
const DUR = Math.round((SIGN_FROM + Math.max(SIGN_S, KNOWN_S - 0.35)) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SIGN_FROM} to={DUR} />;

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: life(t, HERO_FROM - 0.3, SUM_FROM, 0.4, 0.5)}} />
    <LogSheet T={t - HERO_FROM} kick="KEJADIAN 1: KECHAU 6, 27 NOV" photo="radar/lipis_img/3725430.jpg" credit="FOTO: BOMBA PAHANG. SUMBER: BOMBA PAHANG, LAPORAN SINAR HARIAN" pos="50% 60%" rows={FIRE} note="2 JAM 16 MINIT, PANGGILAN HINGGA TAMAT (DIKIRA PAKSI)" />
    <Tally T={t - TALLY_FROM} />
    <LogSheet T={t - CRASH_FROM} kick="KEJADIAN 2: KAMPUNG BERCHANG" photo="radar/lipis_img/3725441.jpg" credit="FOTO: BOMBA PAHANG. SUMBER: BOMBA PAHANG, LAPORAN SINAR HARIAN" pos="40% 45%" rows={CRASH} slideAt={1} />
  </>
);

export const lipis: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 245},
  label: {series: 'RADAR', topic: 'Bomba'},
  coverCard: {
    layout: 'C',
    kicker: 'KENYATAAN BOMBA PAHANG',
    big: [{w: 'RUMAH TERBAKAR:'}, {w: '\n11 SELAMAT', s: 'a'}, {w: '\nKERETA MASUK GAUNG:'}, {w: '\nSEORANG MAUT'}],
    bigSize: 78,
    sub: 'Dua kejadian berasingan di Kuala Lipis.',
    hero: {kind: 'image', src: 'radar/lipis_img/3725430.jpg', w: 1500, top: 560},
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'KUALA LIPIS',
  headSize: 56,
  head: [[{w: 'Dua kejadian berasingan', s: 'b'}], [{w: 'di Kuala Lipis.', s: 'a'}]],
  brief: 'Balai Bomba Kuala Lipis terima dua panggilan: rumah pekerja terbakar, kereta masuk gaung.',
  pill: 'Bomba',
  sources: ['sinarharian.com.my (28 Nov): kenyataan Bomba Pahang, kebakaran Kechau 6', 'sinarharian.com.my (28 Nov): kenyataan Bomba Pahang, Kampung Berchang'],
  barcode: ['PAKSI\\RADAR', '28.11.2026', 'KUALA LIPIS'],
  patches: [WORLD, ...PATCHES],
  hl: {},
  mission: {tone: 'calm', target: MID, land: LAND, area: 'KAWASAN ANGGARAN', place: 'KUALA LIPIS', region: 'DAERAH LIPIS, PAHANG', time: 'DUA KEJADIAN BERASINGAN', hud: [DIVE_FROM + 0.3, LAND + 0.6], plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...CLOSE, pan: 0.35},
    {t: HERO_FROM, ...CLOSE},
    {t: DUR, ...CLOSE, alt: CLOSE.alt * 1.1},
  ],
  seals: [{place: 'Pahang', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'KUALA LIPIS, PAHANG'}],
  badges: [],
  pins: [
    {lat: KECHAU6[0], lon: KECHAU6[1], from: LAND + 0.05, to: HERO_FROM + 0.75, label: 'Kechau 6', sub: 'RUMAH TERBAKAR, LOKASI ANGGARAN', side: 'right', tone: 'ink'},
    {lat: BERCHANG[0], lon: BERCHANG[1], from: LAND + 0.9, to: HERO_FROM + 0.75, label: 'Kg Berchang', sub: 'KERETA MASUK GAUNG, ANGGARAN', side: 'right'},
    {lat: BBP_LIPIS[0], lon: BBP_LIPIS[1], from: LAND + 1.6, to: HERO_FROM + 0.75, label: 'Balai Bomba', sub: 'KUALA LIPIS', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'PAHANG', at: 0.3},
      {name: 'DAERAH LIPIS', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: DUR}],
    ask: '.', // placeholder: SignOffCard draws the ending over an opaque screen
    credit: 'SUMBER: BOMBA PAHANG VIA SINAR HARIAN (28 NOV). FOTO: BOMBA PAHANG. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.28},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND, sfx: 'ping', vol: 0.22},
    {at: HERO_FROM, sfx: 'cut', vol: 0.24},
    ...rowTimes(FIRE).map((a) => ({at: HERO_FROM + a, sfx: 'type', vol: 0.2})),
    {at: TALLY_FROM, sfx: 'cut', vol: 0.22},
    {at: CRASH_FROM, sfx: 'cut', vol: 0.22},
    ...rowTimes(CRASH).filter((_, i) => i !== DEATH_ROW).map((a) => ({at: CRASH_FROM + a, sfx: 'type', vol: 0.2})),
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
    {at: SIGN_FROM + SIGN_CUES.end2, sfx: 'blip', vol: 0.1},
  ],
};

export const RadarLipis = makeRadar(lipis);
