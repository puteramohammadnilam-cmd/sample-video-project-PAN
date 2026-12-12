// RADAR, 15 Nov 2026: Gua Musang police found a black plastic bag in a motorcycle's basket holding 2,000 pills suspected to be
// yaba, Saturday 14 Nov about 5.30 pm, in front of the toilet at Lapang Sasar Rantau Manis (Op Tapis, IPD Gua Musang narcotics).
// OCPD Supt Sik Choon Foo, statement Sun 15 Nov (Kosmo 8.36 am, Sinar Harian 8.49 am): suspect 33, blue Yamaha Y15ZR; several
// plastic packets inside the bag, about 200 g (Kosmo); urine screen positive for methamphetamine; five past drug records;
// investigated under s.39B and s.15(1)(a) Dangerous Drugs Act 1952; police are tracing others involved and the supply source;
// the motorcycle was seized (Sinar). Sinar's "cubaan mengedar" is the outlet's framing: the screen keeps the police wording.
// Flag-safe on purpose (drug topic; user 15 Nov: "try to minimize the violation community guideline"; memory
// paksi-flagged-posts): no picture of the seizure, no value (a figure was given; it stays off screen and caption), nothing
// on use, effects or hiding; plain spelling; the AADK line on screen and in the caption (aadk.gov.my footer).
// Kosmo alone says the bike had no registration number: not drawn, not said. The range's exact spot was not found in OSM:
// the pin marks the Rantau Manis area (Taman Agropolitan Rantau Manis node), labelled as an area.
// Facts and claim table: research/radar_yaba_facts.md. Sources saved: research/yaba_src/.
// Open: whole Kelantan with the orbit seal, one dive to Rantau Manis (mission calm: an area, not an address). Hero: the bike
// rolls in and stops, push-in to the basket, a BARANG KES tag swings on. Then five record folders and the AADK line.
// Summary: panel (police's own words). Cover B with the drawn bike. Kit: stealth.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BIKE_AT, Bike, RECORDS, REC_AT, Records} from './yaba/Scenes';
import DIVE from './yaba/dive.json';

type LL = [number, number];
const RANTAU_MANIS: LL = [4.9563, 102.0917]; // Taman Agropolitan Rantau Manis (OSM via Nominatim): the area, not the range itself
const OPEN = stateView('Kelantan');
const LANDED = {lat: RANTAU_MANIS[0] - 0.012, lon: RANTAU_MANIS[1], alt: 40, tilt: 0, head: 0}; // pin above centre, clear of the landing title

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time at 3 words a second.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Kelantan view (calm intro)
const LAND = DIVE_FROM + 2.5; // 1,112.7 km to 40 km is 27.8x: 0.75 · ln = 2.5 s
const HERO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then; the pin holds on a still map
const HERO_S = 5.25; // line 8 words from +0.35, tag 7 short words from +2.6 held 2.35 s (the bike's roll and push carry no words)
const REC_FROM = HERO_FROM + HERO_S;
const REC_S = 7.4; // line 17 words from +0.25, the help card 5 from +4.0: 22 words in 7.1 s (the blank folders carry no words)
const SUM_FROM = REC_FROM + REC_S;

const ASK = 'Siapa patut pantau bekas pesalah dadah selepas dibebaskan?'; // the user's pick, 15 Nov
// a panel, not the known board: every row is the police's own statement
const STATUS: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  rows: [
    // both sections the police cited, each with its plain scope, so the heavier one does not stand alone (fact-check 15 Nov)
    {k: 'SIASATAN', v: 'Seksyen 39B (pengedaran) dan 15(1)(a) (penggunaan).', src: 'POLIS GUA MUSANG, 15 NOV'},
    {k: 'POLIS KESAN', v: 'Individu lain yang terlibat dan sumber bekalan.', src: 'POLIS GUA MUSANG, 15 NOV'},
    // no charge row: time is short, and the caption says "Ini siasatan polis, belum pertuduhan.
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'panel' ? STATUS.rows.flatMap((r) => [r.k, r.v]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => {
  const bike = life(t, HERO_FROM, REC_FROM, 0.3, 0.3);
  const rec = life(t, REC_FROM + 0.05, SUM_FROM, 0.35, 0.3);
  return (
    <>
      {/* one scrim across both scenes: per-scene scrims dip between scenes and the map flashes */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: life(t, HERO_FROM, SUM_FROM, 0.4, 0.35)}} />
      {bike > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: bike}}>
          <Bike s={t - HERO_FROM} />
        </div>
      ) : null}
      {rec > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: rec}}>
          <Records s={t - REC_FROM} />
        </div>
      ) : null}
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// the camera tips over behind the bike and keeps turning under the records (no static frame)
const TIP = orbit(LANDED, HERO_FROM, REC_FROM, -12, 38);
const ROUND = orbit(TIP[TIP.length - 1], REC_FROM, SUM_FROM, 24, 42);
const ROUND_END = ROUND[ROUND.length - 1];
const PIN_TO = HERO_FROM - 0.05;

export const yaba: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 153},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'OP TAPIS, GUA MUSANG, 14 NOV',
    big: [{w: '2,000 PIL', s: 'a'}, {w: 'DISYAKI YABA', s: 'b'}], // the hedge stays in the big line (fact-check 15 Nov)
    bigSize: 128,
    sub: 'Polis kata lelaki 33 tahun ini ada lima rekod lampau berkaitan dadah.',
    hero: {kind: 'image', src: 'radar/yaba/cover_bike.png', w: 1080, top: 840}, // the drawn bike, basket lit, no tag (the number is already in the big line); ends y 1332, above the series tag (top 1400)
  },
  dur: DUR,
  date: '15//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: '2,000 biji pil', s: 'a'}],
    [{w: 'disyaki yaba dalam raga,', s: 'b'}],
    [{w: 'lelaki 33 tahun ditahan.', s: 'b'}],
  ],
  brief: 'Dia ditahan di Rantau Manis, Gua Musang, pada Sabtu petang, 14 November, kata polis.',
  pill: 'POLIS',
  sources: ['kosmo.com.my (15 Nov, 8.36 pg)', 'sinarharian.com.my (15 Nov, 8.49 pg)', 'aadk.gov.my (talian AADK)'],
  barcode: ['PAKSI\\RADAR', '15.11.2026', 'GUA MUSANG'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: RANTAU_MANIS, land: LAND, area: 'GUA MUSANG', place: 'RANTAU MANIS', region: 'GUA MUSANG, KELANTAN', time: 'SABTU 14 NOV, 5.30 PTG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 12, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Kelantan', from: 0.15, to: 2.75, style: 'orbit', tag: 'OP TAPIS POLIS, 14 NOV'}],
  badges: [],
  pins: [{lat: RANTAU_MANIS[0], lon: RANTAU_MANIS[1], from: LAND - 0.3, to: PIN_TO, label: 'Rantau Manis', sub: 'KAWASAN KEJADIAN', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'KELANTAN', at: 0.3},
      {name: 'GUA MUSANG', at: DIVE_FROM + 1.3},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KETUA POLIS DAERAH GUA MUSANG (15 NOV) VIA KOSMO DAN SINAR HARIAN. TALIAN: AADK.GOV.MY. LUKISAN MOTOSIKAL: PAKSI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + BIKE_AT.roll + 0.05, sfx: 'whoosh', vol: 0.2},
    {at: HERO_FROM + BIKE_AT.bag, sfx: 'tick', vol: 0.22},
    {at: HERO_FROM + BIKE_AT.tag, sfx: 'impact', vol: 0.24},
    {at: REC_FROM + 0.05, sfx: 'cut', vol: 0.26},
    ...Array.from({length: RECORDS}, (_, i) => ({at: REC_FROM + REC_AT.cards + i * REC_AT.step + 0.2, sfx: 'tick', vol: 0.18})),
    {at: REC_FROM + REC_AT.help, sfx: 'ping', vol: 0.24},
  ],
};

export const RadarYaba = makeRadar(yaba);
