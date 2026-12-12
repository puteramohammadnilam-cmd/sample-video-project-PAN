// FOKUS, built Thu 3 Dis 2026 (user pick #7 from the Parliament-news list): 2,965 child sexual crime cases pending in courts as of
// August 2026, some since 2019 (Syerleena Abdul Rashid, PH-Bukit Bendera, winding up the select committee report debate, Dewan Rakyat
// Rabu 2 Dis pagi; FMT + Bernama). Johor 430, Selangor 425, Perak 414; Sabah 308 (Naim Kurniawan Moktar, FMT only). Facts
// research/fokus_kesseksual_facts.md; Fable plan MUSTs applied. Hero: waiting rail 2019 -> Ogos 2026 (calendar family, not in the
// last 5). Calm tone, no child imagery. Cover B. Kit stealth 261.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {CLIP_S, ClipBeat} from './kesseksual/Clip';
import {ASK, ASKS_CUES, ASKS_S, AsksBeat, RAIL_CUES, RAIL_S, RailBeat, S, STATES_S, StatesBeat, WHY_CUES, WHY_S, WhyBeat} from './kesseksual/Beats';

const JOHOR: [number, number] = [1.95, 103.4];
const SELANGOR: [number, number] = [3.3, 101.45];
const PERAK: [number, number] = [4.65, 101.05];
const OPEN = {lat: 3.3, lon: 102.1, alt: 3300, tilt: 0, head: 0};
const PIN_FROM = 0.6;
const MAP_S = 4.2;
const WHO_AT = MAP_S + 0.2;
const CLIP_AT = WHO_AT; // the clip carries her name and seat, so the separate who-card is dropped
const RAIL_AT = CLIP_AT + CLIP_S;
const STATES_AT = RAIL_AT + RAIL_S;
const WHY_AT = STATES_AT + STATES_S;
const ASKS_AT = WHY_AT + WHY_S;
const SUM_FROM = ASKS_AT + ASKS_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '2,965 kes belum selesai setakat Ogos 2026. Ada yang sejak 2019.', src: 'PEJABAT KETUA PENDAFTAR MAHKAMAH PERSEKUTUAN, KATA SYERLEENA'},
    {text: 'Johor 430, Selangor 425, Perak 414.', src: 'SYERLEENA, VIA FMT, BERNAMA'},
  ],
  unknown: ['Berapa kes ikut tahun daftar, sejak 2019.', 'Jawapan menteri, setakat 3 Dis.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {WHO_AT, CLIP_AT, RAIL_AT, STATES_AT, WHY_AT, ASKS_AT, SUM_FROM, DUR};

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, WHO_AT - 0.3, WHO_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <ClipBeat t={t} at={CLIP_AT} />
      <RailBeat T={t - RAIL_AT} />
      <StatesBeat T={t - STATES_AT} />
      <WhyBeat T={t - WHY_AT} />
      <AsksBeat T={t - ASKS_AT} />
    </>
  );
};

export const kesseksual: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 261},
  label: {series: 'FOKUS', topic: 'Mahkamah'},
  coverCard: {
    layout: 'B',
    kicker: 'SETAKAT OGOS 2026. DEWAN RAKYAT, 2 DIS',
    big: [{w: '2,965 KES', s: 'a'}, {w: '\nKANAK-KANAK'}, {w: '\nMASIH TUNGGU'}, {w: '\nMAHKAMAH'}],
    bigSize: 96,
    sub: 'Kes jenayah seksual terhadap kanak-kanak. Ada yang sejak 2019.',
    hero: {kind: 'map', pose: {...OPEN, alt: 2600}, marks: []},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'DEWAN RAKYAT, 2 DIS',
  headSize: 48,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'DEWAN RAKYAT',
  sources: [
    'freemalaysiatoday.com (2 Dis, 1.19 ptg): Syerleena Abdul Rashid, Naim Kurniawan Moktar',
    'mediaselangor.com / Bernama (2 Dis): Syerleena, laporan jawatankuasa pilihan khas',
    'jkm.gov.my: Talian Kasih 15999',
  ],
  barcode: ['PAKSI\\FOKUS', '03.12.2026', 'MAHKAMAH'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': (t) => 0.25 * prog(t, 0.4, 1.2, ARRIVE) * (1 - prog(t, WHO_AT - 0.3, WHO_AT + 0.4, LEAVE))},
  cam: [
    {t: 0, ...OPEN},
    {t: MAP_S, ...OPEN},
    {t: DUR, ...OPEN, lon: OPEN.lon + 0.6, alt: OPEN.alt * 0.92},
  ],
  seals: [],
  badges: [],
  pins: [
    {lat: JOHOR[0], lon: JOHOR[1], from: PIN_FROM, to: WHO_AT, label: 'Johor', sub: '430 KES', side: 'right'},
    {lat: SELANGOR[0], lon: SELANGOR[1], from: PIN_FROM + 0.3, to: WHO_AT, label: 'Selangor', sub: '425 KES', side: 'left'},
    {lat: PERAK[0], lon: PERAK[1], from: PIN_FROM + 0.6, to: WHO_AT, label: 'Perak', sub: '414 KES', side: 'left'},
  ],
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SYERLEENA ABDUL RASHID DAN NAIM KURNIAWAN MOKTAR, DEWAN RAKYAT 2 DIS, VIA FMT DAN BERNAMA. TALIAN KASIH: JKM. VIDEO: SIARAN PARLIMEN',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.16},
    {at: PIN_FROM + 0.3, sfx: 'ping', vol: 0.14},
    {at: PIN_FROM + 0.6, sfx: 'ping', vol: 0.14},
    {at: CLIP_AT + 0.1, sfx: 'cut', vol: 0.12},
    {at: RAIL_AT + RAIL_CUES.start, sfx: 'whoosh', vol: 0.14},
    {at: RAIL_AT + RAIL_CUES.end, sfx: 'tick', vol: 0.14},
    {at: STATES_AT + 0.1, sfx: 'cut', vol: 0.14},
    {at: WHY_AT + 0.1, sfx: 'cut', vol: 0.14},
    {at: WHY_AT + WHY_CUES.b, sfx: 'tick', vol: 0.12},
    {at: ASKS_AT + 0.1, sfx: 'cut', vol: 0.14},
    {at: ASKS_AT + ASKS_CUES.help, sfx: 'tick', vol: 0.12},
  ],
};

export const FokusKesSeksual = makeRadar(kesseksual);
