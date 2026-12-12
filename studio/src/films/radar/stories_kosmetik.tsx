// RADAR, Mon 23 Nov 2026: KKM orders sellers to stop selling two cosmetics (Toporin-Hydra Sensitive Cream: miconazole; Wan Fu Shuang
// Lotion: imazalil), and in a separate case reported the same day a man in Ipoh pleaded guilty to possessing Retatrutide, an unregistered
// slimming product (RM10,000 or 3 months; his 4th conviction for similar offences, JKN Perak via The Star).
// Facts: research/radar_kosmetik_facts.md, plan_kosmetik.md. Fable fixes binding: research/plan_kosmetik_advisor.md.
// National story: whole Malaysia lit as one, slow push-in (no Ipoh pin: it would sit in the text column). Hero family LABEL. Cover C. Kit tactical 216.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BeatAction, BeatCourt, BeatPlates, BeatRecord} from './kosmetik/Beats';
import * as T from './kosmetik/timeline';
import {life} from './sbpkk/Beats';

const MY = MY_VIEW;
const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN};
const SUM_WORDS = [...T.SUM_KNOWN.map((k) => k.text), ...T.SUM_UNKNOWN, T.ASK].join(' ').split(/\s+/).length;
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
export const ASK = T.ASK;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, T.A_FROM - 0.1, T.SUM_FROM, 0.5, 0.4) * 0.72;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: scrim, WebkitMaskImage: 'linear-gradient(180deg, #000 0, #000 74%, transparent 84%)'}} />
      <BeatPlates t={t} from={T.A_FROM} to={T.C_FROM} />
      <BeatCourt t={t} from={T.C_FROM} to={T.D_FROM} />
      <BeatRecord t={t} from={T.D_FROM} to={T.F_FROM} />
      <BeatAction t={t} from={T.F_FROM} to={T.SUM_FROM} />
    </>
  );
};
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={T.A_FROM - 0.9} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, T.A_FROM - 0.3, T.A_FROM + 0.4, LEAVE)) + 0.15 * prog(t, T.A_FROM, T.A_FROM + 0.5, ARRIVE);

export const kosmetik: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 216},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'C',
    kicker: 'KKM, 23 NOV',
    big: [{w: '2 KOSMETIK', s: 'a'}, {w: 'DILARANG DIJUAL'}],
    bigSize: 120,
    sub: 'Kes lain di Ipoh: lelaki didenda RM10,000 kerana produk pelangsing tidak berdaftar.',
    hero: {kind: 'map', pose: {...MY}, hl: {'seasia_malaysia.png': 1}},
  },
  dur: DUR,
  date: '23//NOV//2026',
  tag: 'ISNIN 23 NOV',
  headSize: 52,
  head: [[{w: 'KKM larang jualan', s: 'b'}], [{w: 'dua produk kosmetik.', s: 'a'}]],
  brief: 'Kes lain di Ipoh: seorang lelaki mengaku salah memiliki produk pelangsing tidak berdaftar.',
  pill: 'KKM',
  sources: [
    'freemalaysiatoday.com (23 Nov, kenyataan KKM via Bernama)',
    'thestar.com.my/news/nation/2026/11/23 (6.18 ptg, JKN Perak)',
  ],
  barcode: ['PAKSI\\RADAR', '23.11.2026', 'KESIHATAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: T.HOLD, ...MY},
    {t: DUR, ...MY, alt: MY.alt * 0.86},
  ],
  seals: [],
  badges: [],
  pins: [], // Ipoh pin dropped: at the national view it lands inside the text column (stills 24.5, 34); the court kicker names Ipoh
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: T.SUM_FROM, to: SUM_TO}],
    ask: T.ASK,
    credit: T.CREDIT,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: T.A_FROM, sfx: 'cut', vol: 0.22},
    {at: T.A_FROM + 0.95, sfx: 'tick', vol: 0.16},
    {at: T.A_FROM + 2.05, sfx: 'tick', vol: 0.16},
    {at: T.C_FROM, sfx: 'cut', vol: 0.22},
    {at: T.D_FROM + 0.2, sfx: 'tick', vol: 0.16},
    {at: T.D_FROM + 0.5, sfx: 'tick', vol: 0.16},
    {at: T.D_FROM + 0.8, sfx: 'tick', vol: 0.16},
    {at: T.D_FROM + 1.2, sfx: 'tick', vol: 0.2},
    {at: T.F_FROM, sfx: 'tick', vol: 0.2},
    {at: T.SUM_FROM + 0.3, sfx: 'cut', vol: 0.18},
  ],
};

export const RadarKosmetik = makeRadar(kosmetik);
