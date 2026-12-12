// RADAR, Khamis 10 Dis 2026 (user pick #6): 2 wanita rugi RM332,878 akibat pelaburan palsu dalam talian, Kuantan dan Pekan.
// Two separate cases (KPD Kuantan, KPD Pekan) via Sinar Harian 10 Dis 9.37 pagi, the only source. Facts: research/scamkp_facts.md.
// Hero: on the screen vs out of her account (26 transfer marks, then the ILUSTRASI app with RM1.15 juta and the RM185,092 demand).
// Fable plan review applied (wang not untung, DIKIRA PAKSI from frame 0, two separate cases, no padlock, DBP wording).
// Cover C (last two: A, B). Kit stealth 283 (last post tactical).
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {prog, ARRIVE, LEAVE} from '../../lib/motion';
import {KUANTAN, KUANTAN_CUES, KUANTAN_S, KuantanBeat, PATTERN_2_AT, PATTERN_S, PEKAN, PEKAN_CUES, PEKAN_S, PatternBeat, PekanBeat, wordsOf} from './scamkp/Beats';
import DIVE from './scamkp/dive.json';

const MID: [number, number] = [3.651, 103.36]; // camera target: Kuantan lands ~y 420 (below the ladder), Pekan ~y 850 (above the mission title band)
export const ASK = 'Siapakah patut menapis iklan pelaburan di media sosial?';

const OPEN = stateView('Pahang');
const LANDED = {lat: MID[0], lon: MID[1], alt: 290, tilt: 0, head: 0};

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.round(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10) + 0.2; // diveRule + float margin
const CARDS_AT = LAND + 2.4; // headline (13 words) read through the dive; mission title card clear by LAND + 2.3
const KUANTAN_AT = CARDS_AT;
const PEKAN_AT = KUANTAN_AT + KUANTAN_S + 0.1;
const PATTERN_AT = PEKAN_AT + PEKAN_S + 0.1;
const SUM_FROM = PATTERN_AT + PATTERN_S + 0.2;

// ---------- closing summary: what police advise, then what is still open ----------
const ADVICE: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Semak akaun bank penerima di portal Semak Mule PDRM.', src: 'NASIHAT POLIS VIA SINAR HARIAN, 10 DIS'},
    {text: 'Jika tertipu, hubungi NSRC di talian 997.', src: 'NASIHAT POLIS VIA SINAR HARIAN, 10 DIS'},
  ],
  unknown: [],
  head: 'NASIHAT POLIS',
};
const SUM_WORDS = wordsOf(...ADVICE.known.map((k) => k.text), ...ADVICE.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(ADVICE, ASK) + 0.5, SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, KUANTAN_AT, PEKAN_AT, PATTERN_AT, SUM_FROM, DUR};

/** Cards sit above the text block (top layer) on a dark scrim; the map keeps moving under it. */
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CARDS_AT - 0.3, CARDS_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM - 0.2, SUM_FROM + 0.2, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: cards}} />
      <KuantanBeat t={t} a={KUANTAN_AT} />
      <PekanBeat t={t} a={PEKAN_AT} />
      <PatternBeat t={t} a={PATTERN_AT} />
    </>
  );
};

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));

export const scamkp: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 283},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'C',
    kicker: 'KUANTAN DAN PEKAN, PAHANG',
    big: [{w: 'RM332,878', s: 'a'}, {w: '\nRUGI'}],
    bigSize: 120,
    sub: 'Dua kes pelaburan palsu dalam talian. Jumlah dikira PAKSI.',
    hero: {kind: 'image', src: 'radar/scamkp/cover_plate2.png', w: 1080, top: 300, tag: {text: 'ILUSTRASI', x: 40, y: 330}},
  },
  dur: DUR,
  date: '10//DIS//2026',
  tag: 'DUA KES BERASINGAN, JUMLAH DIKIRA PAKSI',
  headSize: 54,
  head: [
    [{w: '2 wanita di Kuantan dan Pekan', s: 'a'}],
    [{w: 'rugi RM332,878 akibat pelaburan palsu dalam talian.', s: 'b'}],
  ],
  brief: 'Seorang mangsa melihat untung RM1.15 juta dalam aplikasi, tetapi disuruh membayar lagi.',
  pill: 'POLIS DAERAH KUANTAN, PEKAN',
  sources: ['sinarharian.com.my (10 Dis 9.37 pagi): Dua wanita rugi lebih RM332,000 terpedaya tawaran pelaburan online'],
  barcode: ['PAKSI\\RADAR', '10.12.2026', 'KUANTAN DAN PEKAN'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CARDS_AT, ...LANDED},
    {t: SUM_FROM, ...LANDED, alt: 245}, // slow push under the cards (no pan: nothing on the map changes)
    {t: DUR, ...LANDED, alt: 252},
  ],
  seals: [{place: 'Pahang', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'KUANTAN DAN PEKAN'}],
  badges: [],
  pins: [
    {lat: KUANTAN[0], lon: KUANTAN[1], label: 'Kuantan', sub: 'KES 1, EJEN INSURANS', side: 'left', from: LAND - 0.3, to: CARDS_AT, tone: 'amber'},
    {lat: PEKAN[0], lon: PEKAN[1], label: 'Pekan', sub: 'KES 2, PESARA GURU', side: 'right', from: LAND - 0.1, to: CARDS_AT, tone: 'amber'},
  ],
  locator: {
    ladder: [
      {name: 'PAHANG', at: 0.3},
      {name: 'KUANTAN DAN PEKAN', at: DIVE_FROM + 1.6},
    ],
    anchors: [],
    box: {at: MID, km: 45, from: 0.4, to: LAND + 0.4},
    until: CARDS_AT,
  },
  mission: {tone: 'calm', target: MID, land: LAND, area: 'DAERAH KUANTAN DAN PEKAN', place: 'KUANTAN DAN PEKAN', region: 'PAHANG', time: 'DUA KES BERASINGAN'},
  top: Top,
  hits: [],
  summary: {
    beats: [{...ADVICE, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SINAR HARIAN (10 DIS), MEMETIK KETUA POLIS DAERAH KUANTAN DAN PEKAN. JUMLAH DIKIRA PAKSI. TELEFON DAN APLIKASI: ILUSTRASI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    ...KUANTAN_CUES(KUANTAN_AT),
    ...PEKAN_CUES(PEKAN_AT),
    {at: PATTERN_AT + 0.2, sfx: 'cut', vol: 0.18},
    {at: PATTERN_AT + PATTERN_2_AT, sfx: 'stamp', vol: 0.22},
  ],
};

export const RadarScamKP = makeRadar(scamkp);
