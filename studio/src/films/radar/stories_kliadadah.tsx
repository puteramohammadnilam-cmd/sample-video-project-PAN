// RADAR, Thu 26 Nov 2026: KLIA's "Task Force Saringan 100 Peratus" (10 Ogos to 13 Nov) foiled 16 drug-smuggling cases, 436.66 kg,
// RM34.89 juta, after full baggage screening and body checks on targeted flights to 10 destinations (Home Minister's written reply
// to Rodziah Ismail, PH-Ampang, Wed 25 Nov; The Star 26 Nov 10:08, DagangNews 10:00). Plan research/plan_kliadadah.md, advisor
// research/plan_kliadadah_advisor.md. Whole-Selangor open, one dive to KLIA (akpsklia dive), agencies, then a climb out to the
// hero fan (family GLOBE FLIGHT) and the count board; summary 'known' with the phase-2 scanners and three unknowns. Cover B. Kit tactical 231.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD, ASIA} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './akpsklia/dive.json';
import {AG_WORDS, AgencyBeat, BOARD_HIT, BOARD_WORDS, BoardBeat, DEC_WORDS, FAN_WORDS, FanBeat, GROUPS, GROUP_GAP, KLIA, life, wordsOf} from './kliadadah/Beats';

const OPEN = stateView('Selangor');
const LANDED = {lat: KLIA[0] + 0.0027, lon: KLIA[1], alt: 10, tilt: 30, head: 0}; // akps: 300 m north keeps the dark apron patch under the text
const WIDE = {lat: 13, lon: 96, alt: 25000, tilt: 0, head: 0}; // Doha to Hong Kong, KLIA in frame (probe from a still)
const PIN_FROM = 2.8;
const DIVE_FROM = 4.9;
const LAND = DIVE_FROM + 3.6; // diveRule
const TITLE_END = LAND + 2.4; // mission title card
const AG_S = Math.max(4.5, Math.round((AG_WORDS / 3 + 0.6) * 10) / 10);
const CLIMB_FROM = TITLE_END + 0.8; // stills review 6: the agency card rides over the climb
const CLIMB_MID = CLIMB_FROM + 4.8; // straight up over KLIA (500x: diveRule 4.66 s), so the dive stack stays under the centre (mapRule)
const CLIMB_TO = CLIMB_MID + 2.5; // then slide to the wide view
const FAN_FROM = CLIMB_TO - 2.0; // routes start while the camera settles (top layer: never blurred)
const DEC_AT = 0.4 + GROUPS.length * GROUP_GAP + 1.2; // stills review 5: the last group reads before it dims // decision line after the last group's labels
const FAN_S = Math.round((DEC_AT + DEC_WORDS / 3 + 0.4) * 10) / 10;
const BOARD_FROM = FAN_FROM + FAN_S;
const BOARD_S = Math.max(BOARD_HIT + 4.4, Math.round((BOARD_WORDS / 3 + 0.4) * 10) / 10);
const SUM_FROM = BOARD_FROM + BOARD_S;

export const ASK = 'Berapa lama saringan penuh di KLIA patut diteruskan?'; // advisor F; user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'DALAM PELAN KERAJAAN',
  known: [{text: 'Pengimbas beg dan badan berkuasa tinggi, dalam fasa 6 hingga 24 bulan.', src: 'JAWAPAN BERTULIS KDN, 25 NOV'}],
  unknown: ['Jenis dadah, ditemui dalam apa, berapa ditahan.', 'Operasi diteruskan selepas 13 Nov?'], // advisor A7 folded into one row; stills review 2
};
const SUM_WORDS = wordsOf('DALAM PELAN KERAJAAN', KNOWN.kind === 'known' ? KNOWN.known[0].text : '', 'BELUM DIKETAHUI', ...(KNOWN.kind === 'known' ? KNOWN.unknown : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
// stills review 8: the finer dive squares fade out on the way up (the Selangor patch stays sharp under the centre)
const PATCHES = divePatches(DIVE as DiveSpec).map((p) => ({...p, show: 'diveFade'})); // the Selangor patch keeps a hole at the dive box, so the whole stack fades together

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 3, ARRIVE) * (1 - prog(t, CLIMB_FROM, CLIMB_FROM + 1.5, LEAVE))}} />
);

const Top: React.FC<OverlayProps> = ({t, proj}) => {
  const fanScrim = life(t, FAN_FROM - 0.6, BOARD_FROM + 0.4, 0.8, 0.3) * 0.25;
  return (
    <>
      {fanScrim > 0 ? <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: fanScrim}} /> : null}
      <AgencyBeat T={t - TITLE_END} len={AG_S} />
      <FanBeat T={t - FAN_FROM} len={FAN_S + 0.3} decAt={DEC_AT} ringAt={CLIMB_TO + 1.3 - FAN_FROM} proj={proj} />
      <BoardBeat T={t - BOARD_FROM} len={BOARD_S - 0.05} />
    </>
  );
};

export const kliadadah: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 231},
  label: {series: 'RADAR', topic: 'KLIA'},
  coverCard: {
    layout: 'B',
    kicker: 'KLIA, 10 OGOS HINGGA 13 NOV',
    big: [{w: '16 KES'}, {w: 'SELUDUP', s: 'a'}, {w: 'DADAH', s: 'a'}],
    bigSize: 128,
    sub: 'Ditumpaskan di KLIA. 436.66 kg, RM34.89 juta, kata Menteri Dalam Negeri.',
    hero: {kind: 'map', pose: {...LANDED, lat: LANDED.lat - 0.006, alt: 14}, hl: {diveFade: 1}}, // stills review 9: the dark imagery blot south of the terminal off the sub
  },
  dur: DUR,
  date: '26//NOV//2026',
  tag: '10 OGOS HINGGA 13 NOV',
  headSize: 58,
  head: [
    [{w: '16 kes seludup dadah', s: 'a'}],
    [{w: 'ditumpaskan di KLIA', s: 'b'}],
  ],
  brief: 'Jawapan bertulis Menteri Dalam Negeri di Dewan Rakyat, 25 Nov.',
  pill: 'KDN',
  sources: ['thestar.com.my (26 Nov, 10.08 pagi dan 9.57 pagi)', 'dagangnews.com (26 Nov, 10.00 pagi)'],
  barcode: ['PAKSI\\RADAR', '26.11.2026', 'KLIA'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png'}, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: {
    ...maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
    diveFade: (t) => 1 - prog(t, CLIMB_MID - 0.6, CLIMB_MID + 0.2, LEAVE), // mapRule: seasia.jpg holds from ~1,750 km up
    'seasia_idn.png': (t) => 0.32 * life(t, FAN_FROM + 0.6, BOARD_FROM + 0.3, 0.5, 0.4),
  },
  mission: {tone: 'full', target: KLIA, land: LAND, place: 'KLIA', region: 'SEPANG, SELANGOR', time: 'OPERASI 10 OGOS HINGGA 13 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CLIMB_FROM, ...LANDED, alt: LANDED.alt * 0.95},
    {t: CLIMB_MID, lat: KLIA[0], lon: KLIA[1], alt: 5000, tilt: 0, head: 0},
    {t: CLIMB_TO, ...WIDE},
    {t: DUR, ...WIDE, alt: 24500}, // mapRule: asia.jpg on a still view needs alt ≥ ~11,050 km
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [
    {lat: KLIA[0], lon: KLIA[1], from: PIN_FROM, to: DIVE_FROM, label: 'KLIA', sub: 'SEPANG', side: 'right'},
    {lat: KLIA[0], lon: KLIA[1], from: CLIMB_FROM, to: CLIMB_TO + 1.5, label: 'KLIA', sub: 'OPERASI SARINGAN', side: 'right'}, // moveRule: the climb carries a mark; the fan ring takes over at CLIMB_TO
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: DIVE_FROM + 0.4},
      {name: 'SEPANG', at: DIVE_FROM + 1.6},
      {name: 'KLIA', at: DIVE_FROM + 2.7},
    ],
    anchors: [],
    until: TITLE_END,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JAWAPAN BERTULIS MENTERI DALAM NEGERI, 25 NOV, MELALUI THE STAR DAN DAGANGNEWS (26 NOV). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.28},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    ...[0, 1, 2, 3, 4].map((i) => ({at: TITLE_END + 0.9 + i * 0.25, sfx: 'tick', vol: 0.16})),
    {at: CLIMB_FROM + 0.2, sfx: 'whoosh', vol: 0.22},
    ...GROUPS.map((_, gi) => ({at: FAN_FROM + 0.4 + gi * GROUP_GAP, sfx: 'blip', vol: 0.18})),
    {at: FAN_FROM + DEC_AT, sfx: 'cut', vol: 0.2},
    {at: BOARD_FROM, sfx: 'cut', vol: 0.22},
    ...[0, 1, 2].map((i) => ({at: BOARD_FROM + 0.3 + i * 0.6, sfx: 'tick', vol: 0.16})),
    {at: BOARD_FROM + BOARD_HIT, sfx: 'impact', vol: 0.34},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarKliaDadah = makeRadar(kliadadah);
