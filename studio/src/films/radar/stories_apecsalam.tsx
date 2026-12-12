// RADAR, Mon 23 Nov 2026: video of Anwar greeting Japan's PM Sanae Takaichi at APEC, Shenzhen (19 Nov); she replied with a smile and
// stuck out her tongue. The Star 23 Nov (viral report, reactions), Reuters 19 Nov (context), CNBC-TV18 (clip, credited).
// Editorial notes (binding): research/plan_apecsalam_advisor.md. Light story: no mission layer, no flights, no arcs.
// Open: still map with Malaysia and Jepun seals, text pin Shenzhen. Sign-off (no question) over an opaque card, like budakkrai. Kit tactical 219, cover C.
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, SEASIA, WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BeatA, BeatB, BeatC, BeatD, SIGN_S, SignOffCard} from './apecsalam/Beats';
import * as T from './apecsalam/timeline';
import {life} from './sbpkk/Beats';

export const ASK = '';
export const SIGN_OFF = true;

const SHENZHEN: [number, number] = [22.543, 114.058];
const VIEW = {lat: 32, lon: 128, alt: 33000, tilt: 0, head: 0}; // Japan clear of the series tag, Malaysia lower left
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: T.SIGN, src: T.KNOWN_SRC}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = T.SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;
const BEATS_END = T.SUM_FROM;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, T.A_FROM - 0.1, BEATS_END, 0.5, 0.4) * 0.8;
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
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={T.SUM_FROM - 0.35} to={DUR} />;

export const apecsalam: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 219},
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'C',
    kicker: 'SIDANG APEC, SHENZHEN, 19 NOV',
    big: [{w: 'ANWAR SALAM,'}, {w: 'TAKAICHI JELIR LIDAH', s: 'a'}],
    bigSize: 96,
    sub: 'Beliau balas sambil senyum. Video saat santai ini kini tular.',
    hero: {kind: 'image', src: 'radar/apecsalam/salam.jpg', w: 1200, top: 330}, // both faces below the series tag
  },
  dur: DUR,
  date: '19//NOV//2026',
  tag: 'SIDANG APEC, 18 HINGGA 20 NOV',
  headSize: 52,
  head: [[{w: 'Anwar salam,', s: 'b'}], [{w: 'Takaichi', s: 'b'}, {w: 'jelir lidah.', s: 'a'}]],
  brief: 'Video saat santai dua pemimpin di Sidang APEC, Shenzhen, kini tular.',
  pill: 'THE STAR',
  sources: ['thestar.com.my (23 Nov 2026, 10.23 mlm)', 'reuters.com (19 Nov 2026)', 'CNBC-TV18 (video)'],
  barcode: ['PAKSI\\RADAR', '23.11.2026', 'APEC'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA}],
  hl: {},
  cam: [
    {t: 0, ...VIEW},
    {t: T.INTRO_S, ...VIEW},
    {t: DUR, ...VIEW, alt: VIEW.alt * 0.93},
  ],
  seals: [
    {place: 'Malaysia', from: 0.15, to: 2.85, style: 'orbit', tag: 'PM ANWAR'},
  ],
  badges: [],
  pins: [
    {lat: SHENZHEN[0], lon: SHENZHEN[1], from: 0.5, to: 2.95, label: 'SHENZHEN, CHINA', tone: 'amber', side: 'right'},
    {lat: 35.68, lon: 139.69, from: 0.3, to: 2.95, label: 'JEPUN', sub: 'PM TAKAICHI', tone: 'ink', side: 'left', subPx: 24}, // Tokyo; the Jepun orbit seal landed on the sea, so a plain pin
  ],
  top: Top,
  front: Front,
  summary: {
    beats: [{...KNOWN, from: T.SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard draws the real card over an opaque screen
    credit: T.CREDIT,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.2},
    {at: T.A_FROM, sfx: 'cut', vol: 0.16},
    {at: T.B_FROM, sfx: 'cut', vol: 0.16},
    {at: T.C_FROM, sfx: 'cut', vol: 0.16},
    {at: T.C_FROM + 2.1, sfx: 'tick', vol: 0.14},
    {at: T.D_FROM, sfx: 'cut', vol: 0.16},
    {at: T.SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarApecSalam = makeRadar(apecsalam);
