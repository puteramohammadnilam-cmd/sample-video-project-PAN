// RADAR, 2 Nov 2026: PRN Melaka, who is contesting where after nomination day (Sat 31 Okt). Facts:
// research/radar_prnmelaka_calon_facts.md (28-seat list, five outlets agree; totals SPR chairman via Bernama 31 Okt) and
// research/radar_prnmelaka_geo_facts.md (DOSM seat boundaries, 2021 result). Key line: BN and PH, partners in Putrajaya,
// both stand in 20 of 28 seats; BN fields no one in the 5 seats PN contests; Zahid (Bernama, 1 Nov): BN will invite PN into
// the state government if it wins. Closing (user pick 2 Nov): 'Dengan siapa patut BN bentuk kerajaan Melaka?'.
// Hero device: seat map (the 28 DOSM seats fill one by one, BN-vs-PH seats amber, PN-without-BN seats paper), none in the
// last 5. Then the mission dive into the Chief Minister's seat (Tanjung Bidara, straight fight with PKR) and a known/unknown
// board. Cover A, seat-map still (the post before was B). Hero SFX: tally.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {SeatMap} from './prnmelaka/SeatMap';
import DIVE from './prnmelaka/dive.json';

type LL = [number, number];
const BIDARA: LL = [2.3443, 102.0833]; // N02 Tanjung Bidara, DOSM representative point (inside the seat)

// Seats from the nomination lists (research/prnmelaka_calon.csv): BN and PH both on the ballot / PN logo with no BN candidate.
const BN_PH = ['N01', 'N02', 'N03', 'N05', 'N06', 'N07', 'N08', 'N09', 'N10', 'N14', 'N15', 'N18', 'N20', 'N21', 'N22', 'N23', 'N25', 'N26', 'N27', 'N28'];
const PN_NO_BN = ['N13', 'N16', 'N17', 'N19', 'N24'];
const BN_BERSATU = ['N04', 'N11', 'N12']; // no PH: UMNO v Bersatu (Lendu, Pantai Kundor), UMNO v Bersama v Bersatu (Sungai Udang)

// Whole Melaka, set low in the stage so the count chips sit clear above it (probe: seats span x ~200-880, y ~580-1030)
const STATE = {...stateView('Melaka'), lat: stateView('Melaka').lat + 0.14, alt: 380, tilt: 10};
const PUSH = {...STATE, alt: 362};
const LANDED = {lat: BIDARA[0] - 0.012, lon: BIDARA[1], alt: 38, tilt: 32, head: 0};
const FILL: [number, number] = [3.9, 6.3]; // seats fill one by one as the series tag settles into its chip
const CHIP_A = 4.4;
const PN_AT = 6.2;
const CHIP_B = 6.4;
const BERSATU_AT = 7.7; // v2 (double check): the 3 grey seats were never named, so 20 + 5 did not reach 28
const CHIP_C = 7.9;
const DIVE_FROM = 9.8;
const LAND = DIVE_FROM + 2.6; // camRule: a 4x+ dive takes ≥ 2.4 s (235 km to 38 km is 6.2x; diveRule needs 1.4 s)
const SUM_FROM = LAND + 3.0; // landing title (mission keeps y 900-1060 clear to land + 2.3), then the Chief Minister's pin reads

const ASK = 'Dengan siapa patut BN bentuk kerajaan Melaka?';
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'BN lawan PH di 20 kerusi', src: 'SPR, 31 OKT'},
    {text: 'PN bertanding di 5 kerusi tanpa calon BN', src: 'SPR, 31 OKT'},
    {text: 'Zahid kata BN sedia ajak PN jika menang', src: 'BERNAMA, 1 NOV'}, // a stated plan, worded as his words; Bernama: 'ready to invite'
  ],
  unknown: ['Rakan BN selepas 14 Nov'],
};
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const readS = (KNOWN.kind === 'known' ? [...KNOWN.known.map((r) => r.text), ...KNOWN.unknown].reduce((n, x) => n + words(x), 0) : 0) / 3 + words(ASK) / 3 + 0.6;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), readS) * 10) / 10;
const DUR = SUM_TO + 0.4;

const PATCHES = divePatches(DIVE as DiveSpec);
const PAPER = '#F2F0E8';
const GREY = '#8A8984';

/** Seat count chip: big number, plain sentence under it. */
const Chip: React.FC<{t: number; at: number; out: number; x: number; y: number; n: string; text: string; tone: string}> = ({t, at, out, x, y, n, text, tone}) => {
  const k = prog(t, at, at + 0.45, ARRIVE) * (1 - prog(t, out - 0.35, out, LEAVE));
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y + 16 * (1 - k), opacity: k, background: 'rgba(5,5,5,0.82)', borderLeft: `8px solid ${tone}`, padding: '12px 20px 14px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: tone, letterSpacing: -2}}>{n}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: PAPER, marginTop: 6, letterSpacing: 1}}>{text}</div>
    </div>
  );
};

const Seats: React.FC<OverlayProps> = ({t, proj, cover}) => (
  <>
    <SeatMap
      t={t}
      proj={proj}
      cover={cover}
      win={[0.6, DUR + 1]}
      reveal={FILL}
      paint={(c) => {
        const thin = 1 - 0.7 * prog(t, DIVE_FROM, DIVE_FROM + 1.2); // the dive's satellite shows through after the hero beat
        if (BN_PH.includes(c)) return {fill: AMBER, alpha: 0.62 * thin};
        if (PN_NO_BN.includes(c)) return {fill: PAPER, alpha: 0.55 * thin * prog(t, PN_AT, PN_AT + 0.5, ARRIVE)};
        return {fill: GREY, alpha: (BN_BERSATU.includes(c) ? 0.18 + 0.4 * prog(t, BERSATU_AT, BERSATU_AT + 0.5, ARRIVE) : 0.18) * thin};
      }}
      focus={{codes: ['N02'], at: DIVE_FROM + 0.4}}
    />
    <Chip t={t} at={CHIP_A} out={DIVE_FROM} x={64} y={330} n="20 KERUSI" text="BN LAWAN PH" tone={AMBER} />
    <Chip t={t} at={CHIP_B} out={DIVE_FROM} x={64} y={460} n="5 KERUSI" text="PN BERTANDING, BN TIADA CALON" tone={PAPER} />
    <Chip t={t} at={CHIP_C} out={DIVE_FROM} x={64} y={850} n="3 KERUSI" text="BN LAWAN BERSATU" tone={GREY} />
  </>
);

export const prnMelaka: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'PRN'},
  coverCard: {
    layout: 'A',
    kicker: 'PRN MELAKA, 31 OKT',
    big: [{w: '20 KERUSI', s: 'a'}, {w: 'BN LAWAN PH'}],
    sub: 'Rakan di Putrajaya, bertembung di Melaka. Mengundi 14 Nov.',
    hero: {kind: 'image', src: 'radar/prnmelaka/cover_map.jpg', w: 1080, top: 420}, // the seat map still from 9.2 s (map hero covers skip overlays)
  },
  dur: DUR,
  date: '31//OKT//2026',
  tag: 'PRN MELAKA',
  headSize: 60,
  head: [
    [{w: 'BN dan PH bertembung', s: 'b'}],
    [{w: 'di 20 kerusi Melaka,', s: 'a'}],
    [{w: 'rakan di Putrajaya', s: 'b'}],
  ],
  brief: '79 calon, 28 kerusi. Di 5 kerusi, PN bertanding tanpa calon BN. Mengundi 14 Nov.', // v1 'kerusi PN' read as seats PN holds
  pill: 'SPR',
  sources: ['bernama.com/bm (31 Okt)', 'sinarharian.com.my (31 Okt)', 'bernama.com/en (1 Nov)'],
  barcode: ['PAKSI\\RADAR', '31.10.2026', 'MELAKA'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, (t) => 0.25 * span(t, DIVE_FROM + 0.6, LAND + 0.4, 0.4)),
  mission: {tone: 'full', target: BIDARA, land: LAND, place: 'TANJUNG BIDARA', region: 'MELAKA', time: 'MENGUNDI 14 NOV', hud: [DIVE_FROM, LAND + 0.6]}, // default window started at the 3.6 s push
  cam: [
    {t: 0, ...STATE},
    {t: 3.6, ...STATE},
    {t: DIVE_FROM, ...PUSH},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: DUR, ...LANDED, alt: LANDED.alt * 0.9},
  ],
  seals: [{place: 'Melaka', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [
    {lat: BIDARA[0], lon: BIDARA[1], from: LAND + 0.2, to: SUM_FROM + 0.2, label: 'Ab Rauf Yusoh', sub: 'KETUA MENTERI (BN) LAWAN PKR', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'MELAKA', at: DIVE_FROM + 0.6},
      {name: 'TANJUNG BIDARA', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: DUR,
  },
  overlay: Seats,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SPR VIA BERNAMA, SINAR HARIAN (31 OKT); ZAHID VIA BERNAMA (1 NOV). PETA KAWASAN: DOSM OPEN DATA. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: FILL[0], sfx: 'tally', vol: 0.42},
    {at: PN_AT, sfx: 'ping', vol: 0.3},
    {at: BERSATU_AT, sfx: 'ping', vol: 0.26},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
  ],
};

export const RadarPrnMelaka = makeRadar(prnMelaka);
