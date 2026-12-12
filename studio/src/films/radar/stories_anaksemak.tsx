// RADAR, Sat 21 Nov 2026: Nancy Shukri launched the upgraded Anak system; taska operators can screen job applicants online against eDKK
// (court convictions only). Facts: research/radar_anaksistem_facts.md (+ gaps closed 21 Nov). Spec: plan_21nov_batch.md section 4 + v2.
// National story: whole Malaysia lit as one, slow push-in; the hero is the 2D gate. Kit stealth 209, cover A.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BeatA, BeatB, BeatC, BeatD} from './anaksemak/Beats';
import * as T from './anaksemak/timeline';
import {life} from './sbpkk/Beats';

const MY = MY_VIEW;
const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN, head: 'DILAPORKAN'};
const SUM_TO = T.SUM_FROM + Math.ceil((minSOf(STATUS, T.ASK) + 0.8) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const BEATS_END = T.D_FROM + T.D_S;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, T.HERO_FROM - 0.1, BEATS_END, 0.5, 0.4) * 0.8;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: scrim}} />
      <BeatA t={t} from={T.A_FROM} to={T.B_FROM} />
      <BeatB t={t} from={T.B_FROM} to={T.C_FROM} />
      <BeatC t={t} from={T.C_FROM} to={T.D_FROM} />
      <BeatD t={t} from={T.D_FROM} to={BEATS_END} />
    </>
  );
};
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={T.HERO_FROM - 0.6} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, T.HERO_FROM - 0.3, T.HERO_FROM + 0.4, LEAVE)) + 0.15 * prog(t, T.HERO_FROM, T.HERO_FROM + 0.5, ARRIVE);

export const anaksemak: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 209},
  label: {series: 'RADAR', topic: 'Taska'},
  coverCard: {
    layout: 'A',
    kicker: 'SISTEM ANAK DINAIK TARAF, 21 NOV',
    big: [{w: 'SEMAK PEMOHON', s: 'a'}, {w: 'KERJA TASKA'}],
    bigSize: 130,
    sub: 'Hanya sabitan mahkamah dipaparkan. Kes siasatan tidak.',
    hero: {kind: 'map', pose: {...MY}, hl: {'seasia_malaysia.png': 1}},
  },
  dur: DUR,
  date: '21//NOV//2026',
  tag: 'SABTU 21 NOV',
  headSize: 52,
  head: [[{w: 'Taska kini boleh semak', s: 'b'}], [{w: 'pemohon kerja dalam talian.', s: 'a'}]],
  brief: 'Hanya sabitan mahkamah dipaparkan. Kes siasatan tidak.',
  pill: 'THE STAR',
  sources: [
    'thestar.com.my/news/nation/2026/11/21 (12.29 tgh)',
    'thestar.com.my/news/nation/2026/08/17 (Call for background checks)',
    'utusan.com.my/nasional/2026/02 (11 Feb, jawapan bertulis Parlimen)',
  ],
  barcode: ['PAKSI\\RADAR', '21.11.2026', 'TASKA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: T.HOLD, ...MY},
    {t: DUR, ...MY, alt: MY.alt * 0.86},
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
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: T.A_FROM, sfx: 'cut', vol: 0.22},
    {at: T.A_FROM + 2.0, sfx: 'whoosh', vol: 0.22},
    {at: T.B_FROM, sfx: 'cut', vol: 0.22},
    {at: T.B_FROM + 0.9, sfx: 'tick', vol: 0.18},
    {at: T.B_FROM + 4.0, sfx: 'tick', vol: 0.18},
    {at: T.C_FROM, sfx: 'cut', vol: 0.22},
    {at: T.C_FROM + 0.4, sfx: 'tick', vol: 0.18},
    {at: T.D_FROM, sfx: 'blip', vol: 0.2},
    {at: T.SUM_FROM + 0.3, sfx: 'blip', vol: 0.18},
  ],
};

export const RadarAnakSemak = makeRadar(anaksemak);
