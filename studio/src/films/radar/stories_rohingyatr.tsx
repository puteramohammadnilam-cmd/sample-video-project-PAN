// RADAR, 20 Nov 2026: Deputy PM Ahmad Zahid (chair, Cabinet Committee on Foreign Workers) says in a statement that the Cabinet agreed and
// Turkiye agreed to receive 10,000 Rohingya refugees from Malaysia through a 3 to 6 month TVET programme (Bernama BM 20 Nov 3.59 pm,
// "dalam kenyataan hari ini"; Kosmo 20 Nov 2.30 pm; The Star 20 Nov 2.34 pm says the statement was issued Wed 18 Nov: outlets differ, Bernama's
// own wire date is used). Not stated anywhere: cost and who pays, first departure date, selection criteria, Turkiye's own statement.
// Context (Malaysia first, no sympathy framing): IGP, The Star 15 Jun 2026: 7,000 to 8,000 refugees a year used to move to third countries,
// the movement of Rohingya refugees to receiving countries has stopped or is very slow. Government figure 219,472, as of April 2026 (The Sun, Zahid's written reply 13 Jul); UNHCR's own page sits behind a Cloudflare check and could not be read.
// Never on screen: the ICJ ruling, the 10,000 sent back to Myanmar, "pindah" or "penempatan semula", any crying-refugee picture.
// Open: world view, Malaysia and Turkiye lit (orbit seals), dashed line BELUM BERMULA (no arc, no plane). Hero (family split-flap): the
// departure board. Summary: known / unknown. Cover B. Kit: stealth 196. Facts: research/radar_rohingyatr_facts.md.
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, WORLD} from './card';
import {SummaryLayer, minSOf} from './summary/fxSummary';
import {prog, ARRIVE} from '../../lib/motion';
import {SummaryBeat} from './summary/types';
import {Board, Igp, Route, Share, Statement, boardDone, rowStarts} from './rohingyatr/Beats';
import * as T from './rohingyatr/timeline';

const WORLD_VIEW = {lat: 22, lon: 68, alt: 32000, tilt: 0, head: 0}; // Kuala Lumpur and Ankara in one frame

const STATUS: SummaryBeat = {kind: 'known', from: 0, to: 0, known: T.SUM_KNOWN, unknown: T.SUM_UNKNOWN};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), T.ASK);
const SUM_TO = T.SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, T.ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const Overlay: React.FC<OverlayProps> = ({t, proj, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    <Route proj={proj} t={t} />
    <Statement t={t} />
    <Igp t={t} />
    <Board t={t} />
    <Share t={t} />
  </div>
);

// The engine fades a summary beat over its last 0.35 s (the loop). The question must hold to the true last frame, so from DUR - HOLD_S
// this front layer draws the same beat, never fading, over a dark floor that keeps the headline and the bright map from coming back.
const HOLD_S = 0.36;
const SUMMARY = {beats: [{...STATUS, from: T.SUM_FROM, to: DUR + 100}], ask: T.ASK, credit: T.CREDIT};
const Front: React.FC<OverlayProps> = ({t, proj}) => {
  if (t < DUR - HOLD_S) return null;
  const k = prog(t, DUR - HOLD_S, DUR - 0.04, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: `rgba(5,5,5,${0.55 * k})`}} />
      <div style={{position: 'absolute', left: 0, top: 1100, width: 1080, height: 380, background: `rgba(5,5,5,${k})`}} />
      <SummaryLayer sm={SUMMARY} t={t} proj={proj} />
    </div>
  );
};

export const rohingyatr: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 196},
  label: {series: 'RADAR', topic: 'Pelarian'},
  coverCard: {
    layout: 'B',
    kicker: 'KATA ZAHID, DILAPORKAN 20 NOV',
    big: [{w: '10,000 ROHINGYA', s: 'a'}, {w: 'TURKIYE SETUJU TERIMA'}],
    bigSize: 92,
    sub: 'Kos dan tarikh: belum diumumkan.',
    hero: {kind: 'image', src: 'radar/rohingyatr/zahid_turkiye_6nov.jpg', w: 900, top: 730},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'JUMAAT 20 NOV',
  headSize: 52,
  head: [
    [{w: 'Kata Zahid, Turkiye', s: 'b'}],
    [{w: 'setuju terima', s: 'b'}, {w: '10,000', s: 'a'}],
    [{w: 'pelarian Rohingya.', s: 'b'}],
  ],
  brief: 'Cadangan ini dibuat selepas lawatan kerja Zahid ke Turkiye.',
  pill: 'BERNAMA',
  sources: [
    'bernama.com (20 Nov, 3.59 ptg, kenyataan Zahid)',
    'thestar.com.my (15 Jun; 20 Nov)',
    'kosmo.com.my (20 Nov, 2.30 ptg)',
  ],
  barcode: ['PAKSI\\RADAR', '20.11.2026', 'ROHINGYA'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}],
  hl: {},
  cam: [
    {t: 0, ...WORLD_VIEW},
    {t: T.SEAL_TO, ...WORLD_VIEW},
    {t: T.I_FROM, lat: 25, lon: 64, alt: 30000, tilt: 0, head: 0},
    {t: T.H_FROM, lat: 27, lon: 61, alt: 28000, tilt: 0, head: 0},
    {t: DUR, lat: 28, lon: 59, alt: 27000, tilt: 0, head: 0},
  ],
  seals: [
    {place: 'Malaysia', from: 0.15, to: T.SEAL_TO, style: 'orbit', tag: 'PELARIAN DI SINI'},
    {place: 'Turkiye', from: 0.15, to: T.SEAL_TO, style: 'orbit', tag: 'LATIHAN TVET', lat: 39.2, lon: 34.5},
  ],
  badges: [],
  pins: [],
  locator: undefined,
  overlay: Overlay,
  front: Front,
  summary: {
    beats: [{...STATUS, from: T.SUM_FROM, to: DUR}],
    ask: T.ASK,
    credit: T.CREDIT,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: T.LINE_AT[0], sfx: 'scan', vol: 0.22},
    {at: T.S_FROM, sfx: 'cut', vol: 0.28},
    {at: T.S_FROM + 1.3, sfx: 'type', vol: 0.22},
    {at: T.I_FROM, sfx: 'cut', vol: 0.26},
    {at: T.I_FROM + 0.8, sfx: 'tick', vol: 0.18},
    {at: T.I_FROM + 3.0, sfx: 'impact', vol: 0.22},
    {at: T.B_FROM, sfx: 'cut', vol: 0.26},
    ...rowStarts().flatMap((a) => [{at: a, sfx: 'splitflap', vol: 0.26}, {at: a + 0.3, sfx: 'splitflap', vol: 0.18}]),
    {at: T.B_FROM + boardDone() + 0.05, sfx: 'impact', vol: 0.2},
    {at: T.H_FROM, sfx: 'cut', vol: 0.26},
    ...Array.from({length: 10}, (_, i) => ({at: T.H_FROM + 1.6 + i * 0.16, sfx: 'tick', vol: 0.15})),
    {at: T.H_FROM + 1.0, sfx: 'impact', vol: 0.22},
  ],
};

export const RadarRohingyaTr = makeRadar(rohingyatr);
