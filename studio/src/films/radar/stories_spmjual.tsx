// RADAR, built Thu 3 Dis 2026 afternoon (user pick #1 from the 13:25 recent-news list): follow-up to FOKUS spmbocor2. Ketua Polis
// Perak in Sungkai, asked whether leaked SPM papers were sold: "Kita tidak menafikan kemungkinan itu (dijual)" (FMT), "Sebarang
// keputusan kena tunggu siasatan nanti" (Sinar). RM500 = two anonymous Threads claims via Kosmo, shown only as REAKSI NETIZEN, BUKAN
// BUKTI. Facts research/radar_spmjual_facts.md; Fable plan MUSTs applied (no RM500 in head or cover, no minor in the chain, no unproven
// links, no penalty figures). Hero: trade chain with confirmation stamps (new family). Reuses the spmbocor2 Perak -> Ipoh dive.
// Cover A (presser photo). Kit stealth 260.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './spmbocor2/dive.json';
import {ASK, CHAIN_CUES, CHAIN_S, ChainBeat, COP_CUES, COP_S, CopBeat, NET_CUES, NET_S, NetBeat, S, WARN_S, WarnBeat} from './spmjual/Beats';

const IPOH: [number, number] = [4.5975, 101.0901];
const OPEN = stateView('Perak');
const LANDED = {lat: IPOH[0] - 0.02, lon: IPOH[1], alt: 40, tilt: 28, head: 0};
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.2;
const COP_AT = LAND + 2.6; // after the IPOH landing title clears
const CHAIN_AT = COP_AT + COP_S;
const NET_AT = CHAIN_AT + CHAIN_S;
const WARN_AT = NET_AT + NET_S;
const SUM_FROM = WARN_AT + WARN_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Tiga lelaki direman hingga 5 Dis. Tiada tangkapan baharu setakat 3 Dis.', src: 'POLIS PERAK VIA FMT, 3 DIS'},
    {text: 'Calon subjek terjejas ambil semula 11 hingga 21 Jan 2027.', src: 'LEMBAGA PEPERIKSAAN, 2 DIS'},
  ],
  unknown: ['Sama ada kertas itu memang dijual.', 'Siapa yang mula hantar kertas ke Threads.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {COP_AT, CHAIN_AT, NET_AT, WARN_AT, SUM_FROM, DUR};

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, COP_AT - 0.3, COP_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <CopBeat T={t - COP_AT} />
      <ChainBeat T={t - CHAIN_AT} />
      <NetBeat T={t - NET_AT} />
      <WarnBeat T={t - WARN_AT} />
    </>
  );
};

export const spmjual: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 260},
  label: {series: 'RADAR', topic: 'Sekolah'},
  coverCard: {
    layout: 'A',
    kicker: 'SPM BOCOR, SUSULAN. KHAMIS 3 DIS',
    big: [{w: 'POLIS TAK TOLAK', s: 'a'}, {w: '\nKERTAS SPM'}, {w: '\nDIJUAL'}],
    bigSize: 118,
    sub: 'Ketua Polis Perak: keputusan tunggu siasatan.',
    hero: {kind: 'image', src: 'radar/spmjual/cover_src.jpg', w: 1080, top: 300},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'POLIS PERAK, KHAMIS 3 DIS',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'POLIS',
  sources: [
    'freemalaysiatoday.com, sinarharian.com.my, thestar.com.my (3 Dis): Mohd Alwi Zainal Abidin, Sungkai',
    'kosmo.com.my (3 Dis, 1.32 ptg): dakwaan RM500, dua akaun Threads',
    'kosmo.com.my (1 Dis, 3.04 ptg): kenyataan KPM, Akta Rahsia Rasmi 1972',
    'Astro AWANI (YouTube, 2 Dis): gambar sidang media IPK Perak',
  ],
  barcode: ['PAKSI\\RADAR', '03.12.2026', 'SPM'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: IPOH, land: LAND, place: 'IPOH', region: 'PERAK', time: 'KHAMIS 3 DIS'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: COP_AT, ...LANDED},
    ...orbit(LANDED, COP_AT, DUR, 36),
  ],
  seals: [{place: 'Perak', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: IPOH[0], lon: IPOH[1], from: PIN_FROM, to: DIVE_FROM, label: 'Bilik kebal peperiksaan', sub: 'IPOH. LOKASI TEPAT TIDAK DIDEDAHKAN', side: 'right'}],
  locator: {
    ladder: [
      {name: 'PERAK', at: DIVE_FROM + 0.4},
      {name: 'IPOH', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: COP_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS PERAK VIA FMT, SINAR HARIAN, THE STAR. LEMBAGA PEPERIKSAAN. KPM VIA KOSMO. GAMBAR: ASTRO AWANI. IMEJ SATELIT: ESRI, MAXAR',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: COP_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: COP_AT + COP_CUES.q2, sfx: 'tick', vol: 0.14},
    ...CHAIN_CUES.map((a, i) => ({at: CHAIN_AT + a + 0.55, sfx: i === CHAIN_CUES.length - 1 ? 'hit' : 'tick', vol: i === CHAIN_CUES.length - 1 ? 0.2 : 0.14})),
    {at: NET_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: NET_AT + NET_CUES.c, sfx: 'tick', vol: 0.14},
    {at: WARN_AT + 0.1, sfx: 'cut', vol: 0.16},
  ],
};

export const RadarSpmJual = makeRadar(spmjual);
