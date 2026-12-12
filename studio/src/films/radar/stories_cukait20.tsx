// RADAR, built Thu 3 Dis 2026 (user pick #21 from the 06:50 recent-news list, "make it bold, with 3d elements"): Hansard DR 30.11.2026
// m.s. 148, Deputy Finance Minister Liew Chin Tong: average 2021-2025, 89.53% of individual income tax came from "kumpulan pembayar
// cukai berpendapatan tertinggi iaitu T20", M40 10.2%, B40 "tidak melebihi satu peratus"; used to reject GST (m.s. 150). Facts
// research/fokus_cukait20_statement.md + _context.md + the Hansard PDF itself. Hero: 3D coin stacks (data columns family, 1 in the
// last 5; 3D set is off after SPM + bas2). Real artifact: Hansard page zoom. Cover C. Kit stealth 259. Fable plan MUSTs applied.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {COINS_LEN, COIN_CUES, CoinsStage} from './cukait20/Coins3D';
import {CLIP_S, ClipBeat} from './cukait20/Clip';
import {ASK, ASKED_S, AskedBeat, COINS_TEXT_S, COIN_CHIPS, DOC_CUES, DOC_S, DocBeat, S, WHY_CUES, WHY_S, WhyBeat} from './cukait20/Beats';

const MY = {...MY_VIEW, lat: 5.2, lon: 109.0, alt: MY_VIEW.alt * 0.8};
const DOC_AT = 3.2;
const CLIP_AT = DOC_AT + DOC_S;
const COINS_AT = CLIP_AT + CLIP_S;
const COINS_S = Math.max(COINS_LEN, COINS_TEXT_S);
const WHY_AT = COINS_AT + COINS_S;
const ASKED_AT = WHY_AT + WHY_S;
const SUM_FROM = ASKED_AT + ASKED_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '89.53% cukai pendapatan individu datang daripada kumpulan T20, purata 2021 hingga 2025.', src: 'HANSARD, 30 NOV 2026'},
    {text: 'Ukuran lain, arah sama: pendapatan bercukai atas RM100,000 bayar 86% pada 2023.', src: 'MOF, JAWAPAN BERTULIS, OGOS 2025'},
  ],
  unknown: ['Cara kumpulan T20, M40 dan B40 ini dikira.', 'Berapa peratus rakyat bayar cukai pendapatan.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {DOC_AT, CLIP_AT, COINS_AT, WHY_AT, ASKED_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={DOC_AT - 0.4} />;
const stageK = (t: number, a: number, b: number) => prog(t, a - 0.2, a + 0.3, ARRIVE) * (1 - prog(t, b - 0.3, b + 0.1, LEAVE));
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, DOC_AT - 0.3, DOC_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <DocBeat T={t - DOC_AT} />
      <ClipBeat t={t} at={CLIP_AT} />
      <CoinsStage T={t - COINS_AT} k={stageK(t, COINS_AT, WHY_AT)} chips={COIN_CHIPS} />
      <WhyBeat T={t - WHY_AT} />
      <AskedBeat T={t - ASKED_AT} />
    </>
  );
};

export const cukait20: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 259},
  label: {series: 'RADAR', topic: 'Cukai'},
  coverCard: {
    layout: 'C',
    kicker: 'HANSARD DEWAN RAKYAT, 30 NOV. PURATA 2021 HINGGA 2025',
    big: [{w: 'RM89.53', s: 'a'}, {w: '\nDARIPADA RM100'}, {w: '\nCUKAI PENDAPATAN:'}, {w: '\nSIAPA BAYAR?'}],
    bigSize: 112,
    sub: 'Kumpulan T20 RM89.53. M40 RM10.20. B40 tak lebih RM1.',
    hero: {kind: 'image', src: 'radar/cukait20/cover3d.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'DEWAN RAKYAT, 30 NOV',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'HANSARD',
  sources: [
    'parlimen.gov.my: Hansard DR 30.11.2026, m.s. 148 dan 150 (Liew Chin Tong)',
    'thestar.com.my (11 Ogos 2025): MOF, 86% cukai pendapatan individu 2023',
    'thestar.com.my (23 Nov 2026), sinarharian.com.my: Ahmad Zahid Hamidi, GST',
  ],
  barcode: ['PAKSI\\RADAR', '03.12.2026', 'CUKAI'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': (t) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, DOC_AT - 0.3, DOC_AT + 0.4, LEAVE))},
  cam: [
    {t: 0, ...MY},
    {t: DUR, ...MY, lon: MY.lon + 1.2, alt: MY.alt * 0.9},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: HANSARD DEWAN RAKYAT 30 NOV 2026, MOF VIA THE STAR, THE STAR, SINAR HARIAN. VIDEO: SIARAN PARLIMEN VIA KINITV. GRAFIK 3D: ILUSTRASI DATA PAKSI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DOC_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: DOC_AT + DOC_CUES.mark, sfx: 'tick', vol: 0.14},
    {at: CLIP_AT + 0.1, sfx: 'cut', vol: 0.14},
    {at: COINS_AT + COIN_CUES.b40, sfx: 'tick', vol: 0.14},
    {at: COINS_AT + COIN_CUES.t20start, sfx: 'whoosh', vol: 0.16},
    {at: COINS_AT + COIN_CUES.t20top, sfx: 'hit', vol: 0.2},
    {at: WHY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: WHY_AT + WHY_CUES.b, sfx: 'tick', vol: 0.14},
    {at: ASKED_AT + 0.1, sfx: 'cut', vol: 0.16},
  ],
};

export const RadarCukaiT20 = makeRadar(cukait20);
