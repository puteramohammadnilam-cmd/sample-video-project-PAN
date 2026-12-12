// RADAR, 20 Nov 2026: JPA circular of 17 Nov 2026 (surat edaran, Ketua Pengarah Perkhidmatan Awam, docs.jpa.gov.my/docs/se/2026/se17112026.pdf)
// on the one-off promotion of Management and Professional officers in Gred 9, 10 and 12 "bagi tahun 2027"; Kosmo 20 Nov (Mohd Ridzauddin
// Roslan) reported it; Bernama 9 Okt (Budget 2027, 12,000 pegawai). Facts: research/radar_gred_facts.md. Spec: research/plan_20nov_batch2.md
// section 1 + v2. Never on screen: a salary figure (none exists), a headcount tied to the circular (the circular gives none), the 2024 round.
// Open (no line, hero from 4.0 s): whole Malaysia as one (no seal, no pin, still 2.9 s then a slow straight push-in), as stories_sarakredit.tsx. Hero (family LADDER:
// three grade lanes) between two beats of the real circular pushed in inside a paper frame. Summary: known + the question. Cover A. Kit stealth 195.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Hero} from './gred/Beats';
import * as T from './gred/timeline';

const MY = MY_VIEW;
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country

const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), T.ASK);
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Hero t={t} />
  </>
);
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={T.HERO_FROM - 0.6} chipAt={MY_CHIP} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, T.HERO_FROM - 0.3, T.HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, T.HERO_FROM, T.HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const gred: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 195},
  label: {series: 'RADAR', topic: 'Penjawat Awam'},
  coverCard: {
    layout: 'A',
    kicker: 'SURAT EDARAN JPA, 17 NOV',
    big: [{w: 'NAIK PANGKAT'}, {w: 'ONE-OFF', s: 'a'}],
    bigSize: 150,
    sub: 'Gred 9, 10 dan 12. Tidak automatik.',
    hero: {kind: 'image', src: 'radar/gred/cover_hero.jpg', w: 830, top: 540},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'Gred 9, 10 dan 12', s: 'a'}],
    [{w: 'boleh naik pangkat.', s: 'b'}],
    [{w: 'Tidak automatik.', s: 'b'}],
  ],
  brief: 'Urusan bermula 1 Januari 2027.',
  pill: 'JPA',
  sources: ['jpa.gov.my (surat edaran, 17 Nov)', 'bernama.com (9 Okt)'],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'JPA'],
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
    {at: T.A_FROM + 1.4, sfx: 'tick', vol: 0.2},
    {at: T.B_FROM, sfx: 'cut', vol: 0.26},
    {at: T.B_FROM + 1.4, sfx: 'blip', vol: 0.22},
    {at: T.B_FROM + 3.1, sfx: 'blip', vol: 0.22},
    {at: T.B_FROM + 4.8, sfx: 'impact', vol: 0.24},
    {at: T.C_FROM, sfx: 'cut', vol: 0.26},
    {at: T.C_FROM + 2.1, sfx: 'tick', vol: 0.2},
    {at: T.C_FROM + 3.4, sfx: 'tick', vol: 0.2},
    {at: T.C_FROM + 4.7, sfx: 'tick', vol: 0.2},
    {at: T.C_FROM + 6.0, sfx: 'tick', vol: 0.2},
  ],
};

export const RadarGred = makeRadar(gred);
