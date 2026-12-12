// RADAR, 20 Nov 2026: KDN's written reply in the Dewan Rakyat (Khlir Mohd Nor, PN-Ketereh), reported by Kosmo (Bernama, 20 Nov 11.37 pg) and
// Media Selangor (20 Nov): more former PLKN camps to be used as penjara kluster dadah, penjara satelit and pusat reintegrasi, by lease or purchase.
// Prisons held 88,609 against an actual capacity of 74,751 on 23 Sept (13,858 over, 18.54%). Camps already used: 10 penjara kemasukan + 6 pusat
// reintegrasi (The Star, 16 May 2025). Facts: research/radar_plknpenjara_facts.md. Spec: plan_20nov_batch2.md section 3 + v2.
// Never on screen: camp names for the new plan (none given), five-prison pins, a cost, a timeline, "first time", the 4,650 / 2,880 figures.
// Open: whole Malaysia as one country (national story, no state seal, no zoom). Hero (family DATA COLUMNS: capacity overflow), then 16 camp icons,
// a real credited photo of an ex-PLKN camp, staff numbers. Summary: known/unknown. Cover C. Kit: tactical 197.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Hero} from './plknpenjara/Beats';
import * as T from './plknpenjara/timeline';

const MY = MY_VIEW;
const MY_CHIP: [number, number] = [3.4, 108.2];

const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), T.ASK);
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => <Hero t={t} />;
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={T.HERO_FROM - 0.6} chipAt={MY_CHIP} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, T.HERO_FROM - 0.3, T.HERO_FROM + 0.4, LEAVE)) + 0.2 * prog(t, T.HERO_FROM, T.HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const plknpenjara: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 197},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'C',
    kicker: 'JAWAPAN BERTULIS KDN, DILAPORKAN 20 NOV',
    big: [{w: 'KEM PLKN'}, {w: 'JADI PENJARA', s: 'a'}],
    bigSize: 150,
    sub: 'Penjara terlebih 13,858 banduan. KDN mahu guna lebih banyak kem.',
    hero: {kind: 'image', src: 'radar/plknpenjara/cover_hero2.jpg', w: 1080, top: 640},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'JUMAAT 20 NOV',
  headSize: 52,
  head: [
    [{w: 'KDN mahu guna lebih', s: 'a'}],
    [{w: 'banyak bekas kem PLKN', s: 'b'}],
    [{w: 'sebagai penjara.', s: 'b'}],
  ],
  brief: 'Jawapan bertulis KDN di Dewan Rakyat.',
  pill: 'BERNAMA',
  sources: [
    'kosmo.com.my (20 Nov, 11.37 pg, Bernama)',
    'mediaselangor.com (20 Nov)',
    'freemalaysiatoday.com (20 Nov)',
    'thestar.com.my (16 Mei 2025)',
  ],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'PENJARA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: T.HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: T.SUM_FROM, to: SUM_TO}],
    ask: T.ASK,
    credit: T.CREDIT,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.26},
    {at: T.A_FROM, sfx: 'cut', vol: 0.28},
    {at: T.A_FROM + 1.6, sfx: 'tick', vol: 0.2},
    {at: T.A_FROM + 3.0, sfx: 'whoosh', vol: 0.26},
    {at: T.A_FROM + 5.4, sfx: 'impact', vol: 0.26},
    {at: T.B_FROM, sfx: 'cut', vol: 0.26},
    {at: T.B_FROM + 0.8, sfx: 'tick', vol: 0.18},
    {at: T.B_FROM + 2.5, sfx: 'tick', vol: 0.18},
    {at: T.C_FROM, sfx: 'cut', vol: 0.26},
    {at: T.C_FROM + 1.4, sfx: 'blip', vol: 0.22},
  ],
};

export const RadarPlknPenjara = makeRadar(plknpenjara);
