// FOKUS on the RADAR engine, built Sabtu 12 Dis 2026 (user pick #5 of the 24 h list): NEP 30% Bumiputera corporate equity target
// still not reached, 18.4% in 2020 (Economy Minister's written reply to Lim Lip Eng, FMT 12 Dis 09.30). 3R: official figures and
// statements only; no inter-ethnic ratios. Facts research/fokus_ekuiti_facts.md, research/fokus_ekuiti_verify.md.
// Nationwide: Malaysia lit as one, one chip (feedback-national-map-one-country). Hero: NEW FAMILY "data chart" (ekuiti/Beats.tsx).
// Real artifact: Kementerian Ekonomi KEB 2024 slide p11 push-in. Cover A (post before: C). Kit stealth 293; hero SFX 'scan' on the flag slide.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASK, CHART_CUES, CHART_S, ChartBeat, S, SLIDE_CUES, SLIDE_S, SlideBeat, VIEWS_CUES, VIEWS_S, ViewsBeat} from './ekuiti/Beats';

const MY = MY_VIEW;
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country
const HOLD = 2.9;
const HERO_FROM = 7.2; // head (8 words) + brief (11) read over Malaysia
const CHART_AT = HERO_FROM;
const VIEWS_AT = CHART_AT + CHART_S;
const SLIDE_AT = VIEWS_AT + VIEWS_S;
const SUM_FROM = SLIDE_AT + SLIDE_S;

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Pemilikan ekuiti korporat Bumiputera 18.4% pada 2020. Sasarannya 30%.', src: 'JAWAPAN BERTULIS MENTERI, MELALUI FMT 12 DIS'},
    {text: 'Tarikh sasaran terkini ialah 2035, di bawah PuTERA35.', src: 'TERAJU, 19 OGOS 2024'},
  ],
  unknown: ['Angka selepas 2020 tidak disebut dalam jawapan menteri.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.8) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {CHART_AT, VIEWS_AT, SLIDE_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 1.2} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CHART_AT - 0.3, CHART_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: cards}} />
      <ChartBeat T={t - CHART_AT} />
      <ViewsBeat T={t - VIEWS_AT} />
      <SlideBeat T={t - SLIDE_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);

export const ekuiti: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 293},
  label: {series: 'FOKUS', topic: 'Ekonomi'},
  coverCard: {
    layout: 'A',
    kicker: 'JAWAPAN BERTULIS MENTERI EKONOMI',
    big: [{w: 'EKUITI BUMIPUTERA'}, {w: '\n18.4%', s: 'a'}, {w: '\nSASARAN 30%'}],
    bigSize: 84,
    sub: 'Angka bagi 2020. Sasaran Dasar Ekonomi Baru 1971 belum tercapai.',
    hero: {kind: 'map', pose: MY, hl: {'seasia_malaysia.png': 0.3}, marks: []},
  },
  dur: DUR,
  date: '12//DIS//2026',
  tag: 'MALAYSIA, SABTU 12 DIS',
  headSize: 54,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}]],
  brief: S.brief,
  pill: 'FMT',
  sources: [
    'freemalaysiatoday.com (12 Dis 2026): Sasaran ekuiti Bumiputera 30% di bawah DEB masih belum tercapai',
    'ekonomi.gov.my: Rangka Rancangan Jangka Panjang Kedua (RRJP2), perenggan 2.08 dan 2.45',
    'keb.ekonomi.gov.my: Pembentangan Kementerian Ekonomi, Kongres Ekonomi Bumiputera 2024',
    'teraju.gov.my (19 Ogos 2024): PuTERA35, 30% ekuiti menjelang 2035',
    'freemalaysiatoday.com (2 Mac 2024): Rafizi, nilai semula sasaran 30%',
  ],
  barcode: ['PAKSI\\FOKUS', '12.12.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...MY, alt: MY.alt * 0.86},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    lift: 60,
    credit: 'SUMBER: FMT (12 DIS 2026, 2 MAC 2024), RRJP2, KEMENTERIAN EKONOMI (KEB 2024), TERAJU. FOTO: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.24},
    {at: CHART_AT, sfx: 'cut', vol: 0.26},
    ...CHART_CUES.pts.map((s) => ({at: CHART_AT + s, sfx: 'tick', vol: 0.15})),
    {at: CHART_AT + CHART_CUES.flag[0], sfx: 'scan', vol: 0.22},
    {at: CHART_AT + CHART_CUES.flag[1], sfx: 'scan', vol: 0.22},
    {at: CHART_AT + CHART_CUES.gap, sfx: 'pin', vol: 0.24},
    {at: VIEWS_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...VIEWS_CUES.rows.map((s) => ({at: VIEWS_AT + s, sfx: 'tick', vol: 0.13})),
    {at: VIEWS_AT + VIEWS_CUES.last, sfx: 'blip', vol: 0.16},
    {at: SLIDE_AT + 0.1, sfx: 'cut', vol: 0.18},
    {at: SLIDE_AT + SLIDE_CUES.push, sfx: 'whoosh', vol: 0.16},
    {at: SLIDE_AT + SLIDE_CUES.pan, sfx: 'whoosh', vol: 0.14},
  ],
};

export const FokusEkuiti = makeRadar(ekuiti);
