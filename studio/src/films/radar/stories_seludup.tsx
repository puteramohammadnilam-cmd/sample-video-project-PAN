// RADAR, 20 Nov 2026: five bags and a box were found in a routine luggage check at Pangkalan Udara Subang on Tue 17 Nov (RMAF Air Movement
// Section; Khaled Nordin statement 19 Nov, Star + Bernama); police (Bukit Aman NCID) arrested 11, 5 TUDM officers and 6 civilians, in the
// Klang Valley and Labuan on 17 Nov, 96.64 kg methamphetamine, estimated RM4.83 million over the whole operation (Star, Bernama BM), the
// syndicate believed active since July (preliminary intelligence), Peninsula -> Sabah -> Philippines and Indonesia (NCID director Hussein
// Omar Khan). Facts: research/radar_seludup_facts.md. Spec: research/plan_20nov_batch.md section 1 + v2 (Fable review).
// Never on screen: a weight on the bags (no source ties 96.64 kg to them), ranks or "juruterbang" for all five (Anwar only, unattributed per
// person), a flight route or aircraft type, any destination inside Sabah, the 6.98 kg liquid, any image of drugs, the 483,000 figure.
// Open: whole Selangor (orbit seal) -> calm dive to the base. Hero: ILUSTRASI of the bags, then the custody rail, the operation's figures, and a 2D
// map panel (Peninsula, Sabah lit, Labuan, onward arrows) over the dark scrim: a camera pull-out to Borneo would need new intermediate satellite patches.
// Cover A (ink plate of the bags). Kit: tactical 192.
import React from 'react';
import {prog, LEAVE} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {Patch} from './globe';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './seludup/dive.json';
import {Hero, MapText, SUBANG} from './seludup/Beats';
import * as T from './seludup/timeline';

type LL = [number, number];
const BASE: LL = SUBANG; // OSM / Nominatim: Pangkalan Udara Wilayah Tengah, Jalan Lapangan Terbang Subang, Shah Alam
const OPEN = stateView('Selangor');
const LANDED = {lat: BASE[0] - 0.0015, lon: BASE[1], alt: 8, tilt: 0, head: 0}; // pin above centre, clear of the landing title

const ORBIT = orbit(LANDED, T.HERO_FROM, T.SUM_FROM, 30, 30); // the map keeps turning slowly under the scrim
const ORBIT_END = ORBIT[ORBIT.length - 1];

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: T.SUM_KNOWN,
  unknown: T.SUM_UNKNOWN, // the question's premise, on screen
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), T.ASK);
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const DIVE_P = divePatches(DIVE as DiveSpec);
const PATCHES: Patch[] = DIVE_P;

const lit = (t: number) => 0.3 * (1 - prog(t, T.DIVE_FROM + 0.6, T.DIVE_FROM + 2.0, LEAVE));
const HL: Record<string, (t: number) => number> = maskHl(DIVE_P, lit);

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Hero t={t} />
    <MapText t={t} />
  </>
);

export const seludup: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 192},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'A',
    kicker: 'POLIS: DITAHAN 17 NOV',
    big: [{w: '5 PEGAWAI', s: 'a'}, {w: 'TUDM DITAHAN'}],
    bigSize: 150,
    sub: 'Bagasi dijumpai di Pangkalan Udara Subang.',
    hero: {kind: 'image', src: 'radar/seludup/cover_table.svg', w: 880, top: 478},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: '5 pegawai TUDM ditahan,', s: 'a'}],
    [{w: 'bagasi dijumpai di', s: 'b'}],
    [{w: 'Pangkalan Udara Subang.', s: 'b'}],
  ],
  brief: 'Polis: sindiket dipercayai guna pesawat tentera. 11 ditahan, termasuk 6 orang awam.',
  pill: 'POLIS',
  sources: [
    'thestar.com.my (19 Nov, 10.28 mlm; 10.58 mlm)',
    'bernama.com (19 Nov, 11.46 mlm)',
    'freemalaysiatoday.com (19 Nov, 11.06 mlm)',
    'siakapkeli.my / Bernama BM (20 Nov, 12.02 pg)',
  ],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'SUBANG'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: HL,
  mission: {tone: 'calm', target: BASE, land: T.LAND, area: 'SHAH ALAM', place: 'PANGKALAN UDARA SUBANG', region: 'SELANGOR', time: 'SELASA 17 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: T.DIVE_FROM, ...OPEN},
    {t: T.LAND, ...LANDED, pan: 0.35},
    {t: T.HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'KES TUDM, 17 NOV'}],
  badges: [],
  pins: [{lat: BASE[0], lon: BASE[1], from: T.LAND - 0.3, to: T.HERO_FROM - 0.45, label: 'Subang', sub: 'PANGKALAN UDARA TUDM', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'PETALING', at: T.DIVE_FROM + 1.4},
      {name: 'SHAH ALAM', at: T.DIVE_FROM + 2.6},
    ],
    anchors: [],
    box: {at: BASE, km: 0.4, from: T.LAND - 0.2, to: T.HERO_FROM + 0.45},
    until: T.HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: T.SUM_FROM, to: SUM_TO}],
    ask: T.ASK,
    credit: T.CREDIT,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: T.DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: T.LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: T.A_FROM, sfx: 'cut', vol: 0.28},
    {at: T.A_FROM + 1.0, sfx: 'tick', vol: 0.2},
    {at: T.B_FROM, sfx: 'cut', vol: 0.26},
    {at: T.B_FROM + 0.7, sfx: 'tick', vol: 0.2},
    {at: T.B_FROM + 3.2, sfx: 'tick', vol: 0.2},
    {at: T.B_FROM + 6.5, sfx: 'impact', vol: 0.22},
    {at: T.H_FROM, sfx: 'cut', vol: 0.26},
    {at: T.H_FROM + 0.5, sfx: 'impact', vol: 0.24},
    {at: T.MAP_FROM + 0.4, sfx: 'ping', vol: 0.28},
    {at: T.MAP_FROM + 5.2, sfx: 'whoosh', vol: 0.26},
  ],
};

export const RadarSeludup = makeRadar(seludup);
