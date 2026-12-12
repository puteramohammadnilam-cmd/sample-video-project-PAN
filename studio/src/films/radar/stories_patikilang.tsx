// RADAR, 20 Nov 2026: Imigresen's 3-day nationwide factory raids (Rabu 18 to Jumaat 20 Nov): 34 kilang, 1,702 diperiksa, 519 ditahan, 42 saman saksi.
// Speaker Datuk Lokman Effendi Ramli (TKP Imigresen Operasi), Sinar Harian 805514 + 805515 (national figure single-sourced, attributed on screen).
// Facts + claim table: research/radar_patikilang_facts.md. Spec: plan_20nov_batch3.md section 1 + v2. Kit tactical 201, cover A.
// Hero family: CROWD GRID of ink figures (1 = 10 orang). Never on screen: depot 21,610, six nationalities, 46,426 / 52,743, factory conditions.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {Hero} from './patikilang/Beats';
import * as T from './patikilang/timeline';

const MY = MY_VIEW;
const MY_CHIP: [number, number] = [0.6, 106.8];
const MERU: [number, number] = [3.10, 101.43]; // approximate (Meru, Klang)

const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), T.ASK);
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => <Hero t={t} />;
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={T.HERO_FROM - 0.6} chipAt={MY_CHIP} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, T.HERO_FROM - 0.3, T.HERO_FROM + 0.4, LEAVE)) + 0.2 * prog(t, T.HERO_FROM, T.HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const patikilang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 201},
  label: {series: 'RADAR', topic: 'PATI'},
  coverCard: {
    layout: 'A',
    kicker: 'KATA TIMBALAN KP IMIGRESEN, LAPOR SINAR HARIAN',
    big: [{w: '519 DITAHAN,', s: 'a'}, {w: '34 KILANG'}],
    bigSize: 140,
    sub: 'Rabu 18 hingga Jumaat 20 Nov. 42 saman saksi kepada majikan dan pemilik premis.',
    hero: {kind: 'image', src: 'radar/patikilang/raid.jpg', w: 600, top: 300},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'JUMAAT 20 NOV',
  headSize: 52,
  head: [
    [{w: '34 kilang. 3 hari.', s: 'b'}],
    [{w: '519 ditahan.', s: 'a'}],
  ],
  brief: 'Operasi bersepadu Imigresen, Rabu hingga Jumaat.',
  pill: 'SINAR HARIAN',
  sources: [
    'sinarharian.com.my (20 Nov, 10.05 mlm, artikel 805514)',
    'sinarharian.com.my (20 Nov, 10.05 mlm, artikel 805515)',
  ],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'PATI'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: T.HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [{lat: MERU[0], lon: MERU[1], from: 1.6, to: T.HERO_FROM, label: T.PIN_LABEL, sub: T.PIN_SUB, tone: 'amber', side: 'right'}],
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

export const RadarPatiKilang = makeRadar(patikilang);
