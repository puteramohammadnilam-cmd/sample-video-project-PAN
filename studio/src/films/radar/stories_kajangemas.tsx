// RADAR, post Sabtu 28 Nov 2026 (user pick #7): gold shop robbery in a supermarket at Bandar Teknologi Kajang, Fri 27 Nov.
// Police (Kajang OCPD ACP Naazron Abdul Yusof via Kosmo): report ~2.23 pm, three men with a parang and hammers, fled on two
// motorcycles, loss under investigation, s.395/397 Penal Code, tips Insp Muhammad Nabil Aizat 013-6232713. CCTV (Kosmo):
// rushed in 2.21 pm, left about 30 s later. Facts: research/radar_kajangemas_facts.md. Plan + advisor: research/plan_kajangemas*.md.
// Open: Selangor orbit seal, dive to Bandar Teknologi Kajang (KAWASAN ANGGARAN). Hero NEW family: CCTV timecode strip.
// Cover B (last A). Kit tactical 244; hero SFX counter on the strip.
import React from 'react';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {life, readS, wordsOf} from './sbpkk/Beats';
import {StageCard} from './lrt2/Beats';
import {BTK, HERO_S, STRIP, Strip} from './kajangemas/Beats';
import DIVE from './kajangemas/dive.json';

/** The closing question: ONE constant (user OK needed). */
export const ASK = 'Apa patut kedai emas buat untuk lindungi pekerja mereka?';

export const S = {
  f1: 'Mereka pakai topi keledar, dan lari dengan dua motosikal.',
  f2: 'Polis siasat kes ini ikut Seksyen 395/397 Kanun Keseksaan.',
  t1: 'Anda ada maklumat? Telefon Pegawai Penyiasat, Inspektor Muhammad Nabil Aizat,',
  t2: '013-6232713',
  t3: 'atau mana-mana balai polis berhampiran.',
};

const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Selangor');
const CLOSE = pose(BTK[0], BTK[1] + 0.004, 5, 760); // pin ~90 px left of centre so its label fits

const SEAL_TO = 3.0;
const DIVE_FROM = SEAL_TO;
const LAND = DIVE_FROM + 3.4; // diveRule: 47x needs 0.75 ln 47 = 2.9 s
const HERO_FROM = LAND + 1.3;
const HERO_END = HERO_FROM + HERO_S;
const FACT_FROM = HERO_END;
const FACT_S = readS(wordsOf(S.f1, S.f2)) + 0.6;
const TIP_FROM = FACT_FROM + FACT_S;
const TIP_S = readS(wordsOf(S.t1, S.t3)) + 1.2;
const SUM_FROM = TIP_FROM + TIP_S;

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'KATA POLIS KAJANG',
  known: [{text: 'Polis masih memburu tiga suspek, setakat Sabtu 28 Nov.', src: 'POLIS KAJANG, KOSMO'}],
  unknown: ['Jumlah kerugian: polis masih siasat.', 'Ada yang cedera: polis tidak nyatakan.'],
};
const SUM_S = Math.ceil(Math.max(minSOf(KNOWN, ASK) + 0.6, wordsOf(KNOWN.known[0].text, ...KNOWN.unknown, ASK) / 3 + 0.8) * 10) / 10;
const DUR = Math.round((SUM_FROM + SUM_S + 0.2) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const src = (s: string) => <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: '#A9A8A2', marginTop: 8}}>{s}</div>;
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const FACT_ROWS = [
  {at: 0.1, node: <>Mereka pakai {amber('topi keledar')}, dan lari dengan {amber('dua motosikal')}.{src('SUMBER: KOSMO (CCTV); POLIS KAJANG (KOSMO, 27 NOV)')}</>},
  {at: readS(wordsOf(S.f1)) - 0.2, node: <>{S.f2}{src('SUMBER: POLIS KAJANG (KOSMO, 27 NOV)')}</>},
];
const TIP_ROWS = [
  {at: 0.1, node: <>{S.t1}</>},
  {at: 0.6, node: <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 76, letterSpacing: 2, color: AMBER}}>{S.t2}</div>},
  {at: 1.4, node: <>{S.t3}{src('SUMBER: POLIS KAJANG (KOSMO, 27 NOV)')}</>},
];

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: life(t, HERO_FROM - 0.3, SUM_FROM, 0.4, 0.5)}} />
    <Strip T={t - HERO_FROM} />
    <StageCard T={t - FACT_FROM} dur={FACT_S} kick="KATA POLIS KAJANG" rows={FACT_ROWS} />
    <StageCard T={t - TIP_FROM} dur={TIP_S} kick="BANTU SIASATAN" rows={TIP_ROWS} />
  </>
);

export const kajangemas: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 244},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'RAKAMAN CCTV, LAPORAN KOSMO',
    big: [{w: 'KIRA-KIRA 30 SAAT,', s: 'a'}, {w: 'KEDAI EMAS DIROMPAK'}],
    bigSize: 104,
    sub: 'Bandar Teknologi Kajang. Polis masih memburu tiga lelaki, setakat Sabtu.',
    hero: {kind: 'image', src: 'radar/kajangemas_img/cctv_cover.jpg', w: 1080, top: 840},
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'JENAYAH',
  headSize: 56,
  head: [[{w: 'Kira-kira 30 saat,', s: 'a'}], [{w: 'kedai emas di Kajang', s: 'b'}], [{w: 'dirompak.', s: 'b'}]],
  brief: 'Polis: tiga lelaki bawa parang dan tukul besi. Tempoh 30 saat ikut CCTV, laporan Kosmo.',
  pill: 'Polis',
  sources: ['kosmo.com.my (27 Nov): kenyataan Polis Kajang', 'kosmo.com.my (27 Nov): rakaman CCTV', 'freemalaysiatoday.com (27 Nov, Bernama)'],
  barcode: ['PAKSI\\RADAR', '28.11.2026', 'KAJANG'],
  patches: [WORLD, ...PATCHES],
  hl: {},
  mission: {tone: 'calm', target: BTK, land: LAND, area: 'KAWASAN ANGGARAN', place: 'BANDAR TEKNOLOGI KAJANG', region: 'HULU LANGAT, SELANGOR', time: 'JUMAAT 27 NOV, PETANG', hud: [DIVE_FROM + 0.3, LAND + 0.6], plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...CLOSE, pan: 0.35},
    {t: HERO_FROM, ...CLOSE},
    {t: DUR, ...CLOSE, alt: CLOSE.alt * 1.12},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: SEAL_TO, style: 'orbit', tag: 'JUMAAT 27 NOV, PETANG'}],
  badges: [],
  pins: [{lat: BTK[0], lon: BTK[1], from: LAND + 0.05, to: HERO_FROM + 0.75, label: 'Bandar Teknologi Kajang', sub: 'KAWASAN ANGGARAN', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'HULU LANGAT', at: DIVE_FROM + 1.2},
      {name: 'BANDAR TEKNOLOGI KAJANG', at: DIVE_FROM + 2.4},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_FROM + SUM_S}],
    ask: ASK,
    credit: 'SUMBER: POLIS KAJANG VIA KOSMO (27 NOV), KOSMO (27 NOV, RAKAMAN CCTV), FMT (BERNAMA). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.28},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND, sfx: 'ping', vol: 0.22},
    {at: HERO_FROM, sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + STRIP.rollFrom, sfx: 'counter', vol: 0.3},
    {at: HERO_FROM + STRIP.reportAt, sfx: 'tick', vol: 0.2},
    {at: FACT_FROM, sfx: 'cut', vol: 0.22},
    {at: TIP_FROM, sfx: 'cut', vol: 0.22},
    {at: TIP_FROM + 0.6, sfx: 'tick', vol: 0.22},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarKajangemas = makeRadar(kajangemas);
