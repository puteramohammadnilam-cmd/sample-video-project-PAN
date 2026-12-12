// RADAR, Tue 24 Nov 2026: Sasterawan Negara A. Samad Said (Pak Samad) died at 6.10 pm while being treated for a lung infection at
// Hospital Kuala Lumpur, aged 91 (FMT 19:10; Kosmo 7.02 pm via his eldest son; RTM). Facts: research/radar_samad_facts.md.
// Plan: research/plan_samad.md; Fable fixes binding: research/plan_samad_advisor.md (no pin, 1979 cut, verbatim Malay quote only,
// no title on screen, quiet 1985 line, funeral line re-checked before render).
// National story: whole Malaysia lit as one, slow push-in, no seal. Hero = bookshelf on a year rail with three real covers.
// Somber: kit stealth 224, no phonk, sign-off ending (needs the user's OK), cover A portrait (Commons CC0, Jul 2025).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {HERO_S, PAPER_SFX, PORTRAIT_S, PortraitCard, S, SIGN_S, Shelf, SignOffCard, TRIBUTE_S, TributeCard} from './samad/Beats';
import {life} from './sbpkk/Beats';

export const SIGN_OFF = true;
export const HERO_SFX = PAPER_SFX;

const MY = MY_VIEW;

// ---------- timeline (story seconds) ----------
const HOLD = 3.2; // calm intro: whole Malaysia lit, still
const OPEN_TO = 6.6; // head (11 words) + brief (8 words) at 3 a second
const P_FROM = OPEN_TO;
const P_TO = P_FROM + PORTRAIT_S;
const H_FROM = P_TO;
const H_TO = H_FROM + HERO_S;
const T_FROM = H_TO;
const T_TO = T_FROM + TRIBUTE_S;
const SUM_FROM = T_TO;
const KNOWN: SummaryBeat = {kind: 'known', from: 0, to: 0, known: [{text: 'Pak Samad meninggal dunia, 24 Nov.', src: 'FMT, 24 NOV'}], unknown: []};
const SUM_S = Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, SIGN_S);
const SUM_TO = SUM_FROM + SUM_S;
const DUR = Math.round(SUM_TO * 20) / 20;

const Top: React.FC<OverlayProps> = ({t}) => {
  const scrim = life(t, P_FROM - 0.1, T_TO, 0.5, 0.35) * 0.82;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: scrim}} />
      <PortraitCard t={t} from={P_FROM} to={P_TO} />
      <Shelf t={t} from={H_FROM} to={H_TO} />
      <TributeCard t={t} from={T_FROM} to={T_TO} />
    </>
  );
};
// the card goes opaque 0.35 s before the summary starts, so the engine's summary wipe never shows through
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SUM_FROM - 0.35} to={DUR} />;
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={P_FROM - 0.6} />;

const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, P_FROM - 0.3, P_FROM + 0.4, LEAVE)) + 0.12 * prog(t, P_FROM, P_FROM + 0.5, ARRIVE);

export const samad: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 224},
  label: {series: 'RADAR', topic: 'Sastera'},
  coverCard: {
    layout: 'A',
    kicker: 'SASTERAWAN NEGARA, 24 NOV',
    big: [{w: 'PAK SAMAD', s: 'a'}, {w: 'MENINGGAL DUNIA'}],
    bigSize: 128,
    sub: 'A. Samad Said, 91 tahun.',
    hero: {kind: 'image', src: 'radar/samad/portrait_cover.jpg', w: 1080, top: 230}, // face below the series tag (Fable stills fix 1)
  },
  dur: DUR,
  date: '24//NOV//2026',
  tag: 'SASTERAWAN NEGARA, 24 NOV',
  headSize: 52,
  head: [[{w: 'Sasterawan Negara', s: 'b'}], [{w: 'A. Samad Said meninggal dunia', s: 'b'}], [{w: 'pada usia', s: 'b'}, {w: '91 tahun.', s: 'a'}]],
  brief: 'Selasa 24 Nov, 6.10 petang, di Hospital Kuala Lumpur.',
  pill: 'FMT',
  sources: ['freemalaysiatoday.com (24 Nov 2026, 7.10 mlm)', 'kosmo.com.my (24 Nov 2026, 7.02 mlm)', 'berita.rtm.gov.my (24 Nov 2026)'],
  barcode: ['PAKSI\\RADAR', '24.11.2026', 'SASTERA'],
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
  front: Front,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: '.', // placeholder: the engine needs a non-empty ask; SignOffCard draws the real card over an opaque screen
    credit: S.sources,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.18},
    {at: P_FROM, sfx: 'cut', vol: 0.14},
    {at: H_FROM, sfx: 'cut', vol: 0.14},
    {at: T_FROM, sfx: 'cut', vol: 0.14},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.12},
  ],
};

export const RadarSamad = makeRadar(samad);
