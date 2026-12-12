// FOKUS, post Sabtu 28 Nov 2026 (user pick #5, option B): kes dadah disyaki guna aset TUDM, 18 ditahan, 8 didakwa.
// Follows the 20 Nov RADAR (stories_seludup.tsx) and the held 24 Nov tudm13 build. Facts: research/radar_tudm2_facts.md,
// research/fokus_tudm_facts_A.md, research/fokus_tudm_facts_B.md. Plan + Fable MUST fixes: research/plan_fokustudm*.md.
// Beats: open (Malaysia lit, 3 bases) -> route (21 penghantaran, Labuan 14 / Tawau 7, dashed DIPERCAYAI to Filipina, Indonesia)
// -> roster hero (11 -> 13 -> 18, 8 DIDAKWA KATA POLIS) -> court card -> two reaction walls -> known/unknown + question.
// Cover B (last post C). Kit tactical 240; hero SFX impact on the 8 DIDAKWA stamp (last two: decode, ping).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {life} from './sbpkk/Beats';
import {
  COURT_S, COURT_STAMP_AT, Court, HERO_S, ID_PT, LABUAN, PH_PT, RT_ARROW_AT, RT_COUNT_AT, RT_S, RT_ZOOM, Roster, Route, S, STAMP_AT, SUBANG,
  TAWAU, WALL1, WALL1_T, WALL2, WALL2_T, WAVE_AT, Wall,
} from './fokustudm/Beats';

const MY = {...MY_VIEW, lat: 7.8, lon: 110.9, alt: MY_VIEW.alt * 0.75}; // Malaysia between the route box (y 630) and the cite (y 1000)
const SABAH = {...MY_VIEW, lat: 5.9, lon: 117.4, alt: MY_VIEW.alt * 0.3}; // Labuan, Tawau, Sulu side and Kalimantan Utara under the line box
const HOLD = 2.9;
const PIN_AT = [3.0, 3.4, 3.8];
const ROUTE_FROM = 7.4;
const HERO_FROM = ROUTE_FROM + RT_S;
const COURT_FROM = HERO_FROM + HERO_S;
const W1_FROM = COURT_FROM + COURT_S;
const W2_FROM = W1_FROM + WALL1_T.len;
const SUM_FROM = W2_FROM + WALL2_T.len;
export const ASK = 'Bila jawatankuasa khas MINDEF perlu mula bekerja?'; // Fable alt; user OK needed before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '18 ditahan (8 TUDM, 10 orang awam). Kata polis, 8 sudah didakwa.', src: 'POLIS VIA BERNAMA, 27 NOV'},
    {text: 'Kata menteri: ketua sindiket sudah dikenal pasti, masih bebas.', src: 'MENTERI DALAM NEGERI, 26 NOV'},
  ],
  unknown: ['Status tahanan yang lain: polis tidak nyatakan.', 'Bila jawatankuasa khas MINDEF bermula.'],
};
const SUM_S = Math.ceil((minSOf(KNOWN, ASK) + 0.6) * 10) / 10;
const DUR = Math.round((SUM_FROM + SUM_S) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, DUR + 1, 0.5, 0.01);
  const deep = 0.8 + 0.12 * prog(t, SUM_FROM - 0.6, SUM_FROM, ARRIVE); // darker under the summary panels // stays through the summary: the lit Sabah fought the panels
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${deep})`, opacity: scrim}} />
      <Roster T={t - HERO_FROM} from={HERO_FROM} />
      <Court T={t - COURT_FROM} />
      <Wall T={t - W1_FROM} rows={WALL1} times={WALL1_T} />
      <Wall T={t - W2_FROM} rows={WALL2} times={WALL2_T} />
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={[6.9, 108.6]} />
    <Route t={p.t} proj={p.proj} from={ROUTE_FROM} />
  </>
);
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE) * (1 - prog(t, SUM_FROM - 0.8, SUM_FROM - 0.2, LEAVE));

export const fokustudm: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 240},
  label: {series: 'FOKUS', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'KATA POLIS, JUMAAT 27 NOV',
    big: [{w: '18 DITAHAN', s: 'a'}, {w: '8 DIDAKWA'}],
    bigSize: 150,
    sub: 'Kes disyaki guna aset TUDM.',
    hero: {
      kind: 'map',
      pose: {...MY_VIEW, lat: 15.7, lon: 111.3, alt: MY_VIEW.alt * 0.75},
      hl: {'seasia_malaysia.png': 0.6},
      marks: [
        {lat: SUBANG[0], lon: SUBANG[1], label: 'SUBANG', sub: 'PANGKALAN UDARA', side: 'right'},
        {lat: LABUAN[0], lon: LABUAN[1], label: 'LABUAN', sub: 'PANGKALAN TUDM', side: 'left'},
      ],
    },
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'SETAKAT JUMAAT 27 NOV',
  headSize: 52,
  head: [[{w: 'Kes dadah disyaki guna', s: 'b'}], [{w: 'aset TUDM:', s: 'b'}], [{w: '18 ditahan, 8 didakwa.', s: 'a'}]],
  brief: 'Kata polis, Jumaat 27 Nov.',
  pill: 'POLIS',
  sources: ['bernama.com (26, 27 Nov)', 'freemalaysiatoday.com, thestar.com.my, utusan.com.my, kosmo.com.my (27 Nov)', 'sinarharian.com.my (20, 22, 24 Nov)'],
  barcode: ['PAKSI\\FOKUS', '28.11.2026', 'TUDM'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: ROUTE_FROM + RT_ZOOM[0], ...MY, alt: MY.alt * 0.96},
    {t: ROUTE_FROM + RT_ZOOM[1], ...SABAH},
    {t: HERO_FROM, ...SABAH, alt: SABAH.alt * 0.97},
    {t: DUR, ...SABAH, alt: SABAH.alt * 0.95},
  ],
  seals: [], // country names ride on the arrow labels: seals had no clear spot beside the line box (Sabah view)
  badges: [],
  pins: [
    {lat: SUBANG[0], lon: SUBANG[1], from: PIN_AT[0], to: HERO_FROM - 0.4, label: 'SUBANG', sub: S.pinSubang, tone: 'amber', side: 'right'},
    {lat: LABUAN[0], lon: LABUAN[1], from: PIN_AT[1], to: HERO_FROM - 0.4, label: 'LABUAN', ...(S.pinLabuan ? {sub: S.pinLabuan} : {}), tone: 'amber', side: 'left'},
    {lat: TAWAU[0], lon: TAWAU[1], from: PIN_AT[2], to: HERO_FROM - 0.4, label: 'TAWAU', ...(S.pinTawau ? {sub: S.pinTawau} : {}), tone: 'amber', side: 'left'},
  ],
  flights: [
    {path: [SUBANG, [5.8, 103.6], [6.0, 109.0], LABUAN], from: ROUTE_FROM + 0.4, to: ROUTE_FROM + 3.4, note: 'LALUAN ILUSTRASI', hero: true, hold: 0.4},
    {path: [SUBANG, [5.4, 103.8], [4.6, 111.0], TAWAU], from: ROUTE_FROM + 0.9, to: ROUTE_FROM + 4.0, hold: 0.4},
  ],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_FROM + SUM_S}],
    ask: ASK,
    credit: S.sources,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: 0.9, sfx: 'ping', vol: 0.22},
    ...PIN_AT.map((at) => ({at, sfx: 'tick', vol: 0.2})),
    {at: ROUTE_FROM, sfx: 'whoosh', vol: 0.26},
    {at: ROUTE_FROM + RT_COUNT_AT, sfx: 'blip', vol: 0.22},
    {at: ROUTE_FROM + RT_COUNT_AT + 0.5, sfx: 'blip', vol: 0.2},
    {at: ROUTE_FROM + RT_ARROW_AT, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + WAVE_AT[0] + 0.3, sfx: 'tick', vol: 0.16},
    {at: HERO_FROM + STAMP_AT, sfx: 'impact', vol: 0.34},
    {at: COURT_FROM, sfx: 'cut', vol: 0.24},
    {at: COURT_FROM + COURT_STAMP_AT, sfx: 'blip', vol: 0.2},
    {at: W1_FROM, sfx: 'cut', vol: 0.24},
    {at: W1_FROM + WALL1_T.at[1], sfx: 'tick', vol: 0.18},
    {at: W2_FROM, sfx: 'cut', vol: 0.24},
    {at: W2_FROM + WALL2_T.at[1], sfx: 'tick', vol: 0.18},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
  hits: [HERO_FROM + STAMP_AT],
};

export const FokusTudm = makeRadar(fokustudm);
export const FOKUSTUDM_TIMES = {ROUTE_FROM, HERO_FROM, COURT_FROM, W1_FROM, W2_FROM, SUM_FROM, DUR, PH_PT, ID_PT, TAWAU};
