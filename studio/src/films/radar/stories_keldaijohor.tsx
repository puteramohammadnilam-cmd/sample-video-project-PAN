// RADAR, built Fri 4 Dis 2026 midday (user pick from the morning recent-news list; Fable plan, user: "Yes, build it"). Johor police
// chief Comm Datuk Ab Rahaman Arsad via The Star 4 Dis 10:14 (single source): 13 suspected mule account holders arrested 1 Dis in 7
// locations, all charged in JB 2 Dis; 12 cases (Batu Pahat 6, Muar 2, Seri Alam, JB Selatan, Kulai, Segamat 1 each), RM66,819; 10
// cases s.424C Penal Code, 2 cases s.29(1) Minor Offences Act. Facts research/radar_sextortkeldai_facts.md.
// No single site, so no dive: whole-Johor open (seal), the 12 cases as district circles, then a slow push under the beats.
// Hero: arrest sheet (new family), 13 ORANG tiles stamped DIDAKWA. Cover B (post before: C). Kit stealth 264.
import React from 'react';
import {LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './bpahat/dive.json';
import {ADV_CUES, ADV_S, ASK, AdviceBeat, DIST_S, Districts, METHOD_CUES, METHOD_S, MethodBeat, S, SHEET_CUES, SHEET_S, SheetBeat} from './keldaijohor/Beats';

const OPEN = stateView('Johor');
const DIST_AT = 2.85; // seal 0.15 to 2.75 on the still whole-Johor view (calm intro)
const METHOD_AT = DIST_AT + DIST_S;
const SHEET_AT = METHOD_AT + METHOD_S;
const ADV_AT = SHEET_AT + SHEET_S;
const SUM_FROM = ADV_AT + ADV_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '13 orang didakwa di mahkamah Johor Bahru, 2 Dis.', src: 'POLIS JOHOR VIA THE STAR'}],
  unknown: ['Siapa yang membuat panggilan video itu.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.8, 7) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {DIST_AT, METHOD_AT, SHEET_AT, ADV_AT, SUM_FROM, DUR};

// moving background under every beat: a slow push toward the case cluster in the south-west, never a big move
const push = (k: number) => ({...OPEN, lat: OPEN.lat - 0.06 * k, lon: OPEN.lon - 0.05 * k, alt: OPEN.alt * (1 - 0.18 * k)});

const Over: React.FC<OverlayProps> = (p) => <Districts {...p} from={DIST_AT} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, METHOD_AT - 0.3, METHOD_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <MethodBeat T={t - METHOD_AT} />
      <SheetBeat T={t - SHEET_AT} />
      <AdviceBeat T={t - ADV_AT} />
    </>
  );
};

export const keldaijohor: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 264},
  label: {series: 'RADAR', topic: 'Scam'},
  coverCard: {
    layout: 'B',
    kicker: 'POLIS JOHOR, 4 DIS',
    big: [{w: 'AKAUN KELDAI:', s: 'a'}, {w: '\n13 DIDAKWA'}],
    bigSize: 118,
    sub: 'Kes ugut sebar gambar peribadi di Johor, rugi RM66,819.',
    hero: {kind: 'map', pose: {...OPEN, lat: OPEN.lat + 1.0, alt: OPEN.alt * 0.85}, hl: Object.fromEntries(PATCHES.flatMap((p) => (p.maskA ? [[p.maskA, 0.6]] : []))), marks: [{lat: 1.8548, lon: 102.9325, label: 'Batu Pahat, 6 kes', side: 'right'}]},
  },
  dur: DUR,
  date: '04//DIS//2026',
  tag: 'POLIS JOHOR, JUMAAT 4 DIS',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'POLIS',
  sources: [
    'thestar.com.my (4 Dis, 10.14 pg): kenyataan Ketua Polis Johor Comm Datuk Ab Rahaman Arsad',
  ],
  barcode: ['PAKSI\\RADAR', '04.12.2026', 'JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, METHOD_AT, METHOD_AT + 0.6, LEAVE))),
  cam: [
    {t: 0, ...OPEN},
    {t: DIST_AT, ...OPEN},
    {t: METHOD_AT, ...push(0.35)},
    {t: SUM_FROM, ...push(0.85)},
    {t: DUR, ...push(1)},
  ],
  seals: [{place: 'Johor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [{name: 'JOHOR', at: 0.3}],
    anchors: [],
    until: METHOD_AT,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS JOHOR MELALUI THE STAR (4 DIS). IKON: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI, MAXAR',
  },
  cues: [
    ...[0, 1, 2, 3, 4, 5].map((i) => ({at: DIST_AT + 0.4 + i * 0.3, sfx: 'tick', vol: 0.14})),
    {at: METHOD_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...METHOD_CUES.map((a) => ({at: METHOD_AT + a, sfx: 'tick', vol: 0.14})),
    {at: SHEET_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: SHEET_AT + SHEET_CUES.tiles, sfx: 'type', vol: 0.18},
    {at: SHEET_AT + SHEET_CUES.stamp, sfx: 'hit', vol: 0.22},
    {at: SHEET_AT + SHEET_CUES.a, sfx: 'tick', vol: 0.14},
    {at: ADV_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: ADV_AT + ADV_CUES.b, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarKeldaiJohor = makeRadar(keldaijohor);
