// FOKUS on the RADAR engine, built Selasa 8 Dis 2026 (user pick #24). Peg: MITI reply to Ismail Sabri (BN-Bera) on the Parliament
// website, Bernama BM 7 Dis 9.35 ptg, Harian Metro 8 Dis (names Johari), Malay Mail 8 Dis. Facts research/fokus_evresale_*.md,
// plan + Fable MUSTs research/plan_evresale.md, plan_evresale_fable.md. Nationwide: whole Malaysia lit as one, one chip, slow push.
// Heroes: NEW FAMILIES "price tag: cut ladder" (real Atto 3 photo) and "battery gauge: SoH report" (ILUSTRASI). Cover C (post before: B).
// Kit stealth 277; hero SFX 'stamp' on the used tag (2 posts before: receipt, paper_slide).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ASK, GAUGE_CUES, GAUGE_S, GaugeBeat, RACE_CUES, RACE_S, RaceBeat, S, STUDY_CUES, STUDY_S, StudyBeat, TAG_CUES, TAG_S, TagBeat,
  TIPS_CUES, TIPS_S, TipsBeat, WHO_CUES, WHO_S, WHY_CUES, WHY_S, WhoBeat, WhyBeat,
} from './evresale/Beats';

const HOLD = 2.9;
const RACE_AT = 8.8; // head (17 words) + brief (9) read over the map from frame 0
const TAG_AT = RACE_AT + RACE_S;
const GAUGE_AT = TAG_AT + TAG_S;
const TIPS_AT = GAUGE_AT + GAUGE_S;
const WHY_AT = TIPS_AT + TIPS_S;
const STUDY_AT = WHY_AT + WHY_S;
const WHO_AT = STUDY_AT + STUDY_S;
const SUM_FROM = WHO_AT + WHO_S;
const MY_CHIP: [number, number] = [3.4, 108.2];
const PUTRAJAYA = {lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'MITI mengkaji laporan kesihatan bateri sebagai asas harga.', src: 'BERNAMA, 7 DIS'},
    {text: 'Menurut MITI, standard rekod digital bateri (MS 2818) dilancarkan pada 14 Nov 2025.', src: 'BERNAMA, 7 DIS'},
  ],
  unknown: ['Adakah pemeriksaan seragam akan dilaksanakan, dan bila?', 'Siapakah yang akan menguji bateri?'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, 9) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {RACE_AT, TAG_AT, GAUGE_AT, TIPS_AT, WHY_AT, STUDY_AT, WHO_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, RACE_AT - 0.3, RACE_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <RaceBeat T={t - RACE_AT} />
      <TagBeat T={t - TAG_AT} />
      <GaugeBeat T={t - GAUGE_AT} />
      <TipsBeat T={t - TIPS_AT} />
      <WhyBeat T={t - WHY_AT} />
      <StudyBeat T={t - STUDY_AT} />
      <WhoBeat T={t - WHO_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);

export const evresale: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 277},
  label: {series: 'FOKUS', topic: 'Ekonomi'},
  coverCard: {
    layout: 'C',
    kicker: 'MITI, DILAPORKAN 7 DIS',
    big: [{w: 'EV TERPAKAI', s: 'a'}, {w: '\nHARGA IKUT'}, {w: '\nBATERI?'}],
    bigSize: 96,
    sub: 'MITI mengkaji laporan kesihatan bateri.',
    hero: {kind: 'image', src: 'radar/evresale/lot.jpg', w: 1440, top: 0, tag: {text: 'ILUSTRASI', x: 112, y: 1590}},
  },
  dur: DUR,
  date: '08//DIS//2026',
  tag: 'MALAYSIA, SELASA 8 DIS',
  headSize: 54,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}]],
  brief: S.brief,
  pill: 'PAULTAN',
  sources: [
    'bernama.com/bm (7 Dis): jawapan MITI kepada Ismail Sabri, nilai jual semula EV dan kesihatan bateri',
    'hmetro.com.my (8 Dis): Kerajaan akan perkenal pemeriksaan tahap kesihatan bateri lebih seragam',
    'malaymail.com (8 Dis): Govt moves to protect used EV resale values as battery lifespan worries grow',
    'paultan.org/used-cars (8 Dis): BYD Atto 3, Tesla Model 3, Proton X50, Honda City',
    'paultan.org (8 Dis 2022, 14 Mac 2025, 5 Jun 2026): harga BYD Atto 3',
    'paultan.org (16 Nov 2026): ujian bateri EV di Malaysia',
  ],
  barcode: ['PAKSI\\FOKUS', '08.12.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: HOLD, ...MY_VIEW},
    {t: DUR, ...PUTRAJAYA},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA (7 DIS 2026); HARIAN METRO, MALAY MAIL (8 DIS 2026); PAULTAN. FOTO: ETHAN LLAMAS (CC BY-SA 4.0), BERNAMA. LAPORAN BATERI: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: RACE_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...RACE_CUES.bars.map((s) => ({at: RACE_AT + s, sfx: 'tick', vol: 0.15})),
    {at: TAG_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...TAG_CUES.steps.map((s) => ({at: TAG_AT + s, sfx: 'tick', vol: 0.15})),
    {at: TAG_AT + TAG_CUES.used, sfx: 'stamp', vol: 0.26},
    {at: GAUGE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: GAUGE_AT + GAUGE_CUES.line, sfx: 'blip', vol: 0.16},
    ...GAUGE_CUES.rows.map((s) => ({at: GAUGE_AT + s, sfx: 'tick', vol: 0.14})),
    {at: TIPS_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...TIPS_CUES.t.map((s) => ({at: TIPS_AT + s, sfx: 'tick', vol: 0.14})),
    {at: WHY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: WHY_AT + WHY_CUES.q, sfx: 'tick', vol: 0.15},
    {at: STUDY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: STUDY_AT + STUDY_CUES.b, sfx: 'tick', vol: 0.14},
    {at: WHO_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...WHO_CUES.chips.map((s) => ({at: WHO_AT + s, sfx: 'tick', vol: 0.13})),
  ],
};

export const FokusEvResale = makeRadar(evresale);
