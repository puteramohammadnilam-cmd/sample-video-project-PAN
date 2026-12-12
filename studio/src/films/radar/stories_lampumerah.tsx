// RADAR, Sat 21 Nov 2026: two cases of a driver believed to run a red light less than 10 hours apart. Kampar, Perak (Fri 20 Nov ~3.45 pm,
// trailer, student 19 dragged, left leg broken, s.43) and Jalan Jelatek, KL (Sat 21 Nov ~1 am, rider 43 died, s.41(1)). Facts and gaps:
// research/radar_lampumerah_facts.md. Spec: research/plan_21nov_batch.md section 3 + v2 + User re-OK (binding).
// Open: whole Malaysia as one (no seal), a slow push-in to the peninsula, two pins. Hero: two signal heads. Summary: known + the user's question.
// No penalty figure on screen (AGC unreachable). No dashcam (none public), no photo. Cover C. Kit tactical 208.
import React from 'react';
import {ARRIVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASK, HERO_S, HeroBeat, PREMISE, PREMISE_SRC, UNKNOWN, life} from './lampumerah/Beats';

export {ASK};
const MY = MY_VIEW;
const MY_CHIP: [number, number] = [3.4, 108.2];
const KAMPAR: [number, number] = [4.3, 101.15];
const JELATEK: [number, number] = [3.17, 101.74];
const PENINSULA = {lat: 3.4, lon: 101.5, alt: 3100, tilt: 0, head: 0};

const HOLD = 2.0;
const PUSH_TO = 4.5; // 2.5 s straight push, calm
const PIN_FROM = PUSH_TO + 0.1;
const HERO_FROM = PUSH_TO + 1.8; // pins held >= 1.2 s over a still map
const SUM_FROM = HERO_FROM + HERO_S;
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: PREMISE.map((text) => ({text, src: PREMISE_SRC})),
  unknown: [UNKNOWN],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...KNOWN.known.map((k) => (k as {text: string}).text), ...(KNOWN as {unknown: string[]}).unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, HERO_FROM - 0.1, HERO_FROM + HERO_S, 0.5, 0.3) * 0.88;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: scrim, WebkitMaskImage: 'linear-gradient(180deg, #000 0, #000 72%, transparent 82%)'}} />
      <HeroBeat T={t - HERO_FROM} />
    </>
  );
};
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - 0.6 * prog(t, HOLD + 0.5, PUSH_TO, ARRIVE));

export const lampumerah: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 208},
  label: {series: 'RADAR', topic: 'JalanRaya'},
  coverCard: {
    layout: 'C',
    kicker: 'KAMPAR DAN JELATEK, 20 DAN 21 NOV',
    big: [{w: '2 KES LANGGAR'}, {w: 'LAMPU MERAH', s: 'a'}],
    bigSize: 112,
    sub: 'Kurang 10 jam. Seorang maut.',
    hero: {kind: 'map', pose: {...PENINSULA}, hl: {'seasia_malaysia.png': 0.3}, marks: [{lat: KAMPAR[0], lon: KAMPAR[1], label: 'Kampar', side: 'left'}, {lat: JELATEK[0], lon: JELATEK[1], label: 'Jelatek', side: 'right'}]},
  },
  dur: DUR,
  date: '21//NOV//2026',
  tag: 'SABTU 21 NOV',
  headSize: 56,
  head: [[{w: '2 kes langgar lampu merah.', s: 'a'}], [{w: 'Kurang 10 jam.', s: 'b'}]],
  brief: 'Treler di Kampar dan kereta di Jelatek dipercayai langgar lampu merah, kata polis.',
  pill: 'POLIS',
  sources: [
    'sinarharian.com.my/article/805522 (Kampar) dan 805551 (Jelatek), 21 Nov',
    'kosmo.com.my (21 Nov, Kampar)',
    'thestar.com.my (21 Nov, Jelatek)',
  ],
  barcode: ['PAKSI\\RADAR', '21.11.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: PUSH_TO, ...PENINSULA},
    {t: DUR, ...PENINSULA, alt: 3000},
  ],
  seals: [],
  badges: [],
  pins: [
    {lat: KAMPAR[0], lon: KAMPAR[1], from: PIN_FROM, to: HERO_FROM + 0.4, label: 'Kampar', sub: 'Perak', side: 'left'},
    {lat: JELATEK[0], lon: JELATEK[1], from: PIN_FROM, to: HERO_FROM + 0.4, label: 'Jelatek', sub: 'Kuala Lumpur', side: 'right'},
  ],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS KAMPAR DAN JSPT KL VIA SINAR HARIAN, KOSMO, THE STAR (21 NOV). IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: PIN_FROM, sfx: 'blip', vol: 0.16},
    {at: HERO_FROM, sfx: 'cut', vol: 0.16},
    {at: HERO_FROM + 0.3, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM + 1.5, sfx: 'tick', vol: 0.18},
    {at: SUM_FROM + 0.3, sfx: 'cut', vol: 0.14},
  ],
};

export const RadarLampuMerah = makeRadar(lampumerah);
