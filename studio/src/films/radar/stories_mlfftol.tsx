// RADAR, built Isnin 7 Dis 2026 (user pick #7 from the 21:15 recent-news list). Ahmad Maslan, Dewan Negara 7 Dis (Supply Bill
// 2027 winding-up, Bernama copy): KKR drafting a Bill for MLFF; one provision under consideration lets non-payers be detained and
// face legal action because barriers will be gone. Proposal, not law; no MLFF date announced. Facts research/radar_mlfftol_facts.md,
// plan + Fable MUSTs research/plan_mlfftol.md. Nationwide: whole Malaysia lit as one, one chip, slow push toward Putrajaya.
// Hero: NEW FAMILY barrier vs gantry (real Batu plaza photo, then MLFF ILUSTRASI). Cover A (post before: C). Kit stealth 274 (policy story);
// hero SFX scan on the gantry (2 posts before: stamp, stamp).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ASK, GANTRY_CUES, GANTRY_S, GantryBeat, LAW_CUES, LAW_S, LawBeat, RAIL_CUES, RAIL_S, RailBeat, S, SAID_CUES, SAID_S, SaidBeat,
  TIPS_CUES, TIPS_S, TipsBeat, TODAY_CUES, TODAY_S, TodayBeat,
} from './mlfftol/Beats';

const HOLD = 2.9;
const SAID_AT = 5.8; // head (10 words) + brief (6) read over the map from frame 0; Fable: no dead air before the first card
const TODAY_AT = SAID_AT + SAID_S;
const GANTRY_AT = TODAY_AT + TODAY_S;
const RAIL_AT = GANTRY_AT + GANTRY_S;
const LAW_AT = RAIL_AT + RAIL_S;
const TIPS_AT = LAW_AT + LAW_S;
const SUM_FROM = TIPS_AT + TIPS_S;
const MY_CHIP: [number, number] = [3.4, 108.2];
const PUTRAJAYA = {lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Draf rang undang-undang untuk MLFF sedang disediakan.', src: 'BERNAMA, 7 DIS'}],
  unknown: ['Bilakah rang undang-undang itu dibentangkan di Parlimen?', 'Apakah hukuman di bawah MLFF?'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, 8) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {SAID_AT, TODAY_AT, GANTRY_AT, RAIL_AT, LAW_AT, TIPS_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, SAID_AT - 0.3, SAID_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <SaidBeat T={t - SAID_AT} />
      <TodayBeat T={t - TODAY_AT} />
      <GantryBeat T={t - GANTRY_AT} />
      <RailBeat T={t - RAIL_AT} />
      <LawBeat T={t - LAW_AT} />
      <TipsBeat T={t - TIPS_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);

export const mlfftol: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 274},
  label: {series: 'RADAR', topic: 'Lebuh Raya'},
  coverCard: {
    layout: 'A',
    kicker: 'DEWAN NEGARA, 7 DIS',
    big: [{w: 'TIDAK BAYAR TOL MLFF'}, {w: '\nBOLEH DITAHAN', s: 'a'}, {w: '\nMASIH CADANGAN'}],
    bigSize: 78,
    sub: 'Draf RUU masih disediakan. Tarikh MLFF belum diumumkan.',
    hero: {kind: 'image', src: 'radar/mlff/cover_hero.jpg', w: 1700, top: 160},
  },
  dur: DUR,
  date: '07//DIS//2026',
  tag: 'DEWAN NEGARA, ISNIN 7 DIS',
  headSize: 56,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'BERNAMA',
  sources: [
    'sinarharian.com.my (7 Dis, Bernama): Individu tidak bayar tol bakal ditahan, dikenakan tindakan perundangan',
    'thestar.com.my (7 Dis, Bernama): Toll evaders face arrest, legal action under MLFF system, Senate told',
    'thestar.com.my (30 Sep): More time needed to implement MLFF system, says Works Minister',
    'bernama.com (23 Okt): Seksyen 8 Akta 306',
  ],
  barcode: ['PAKSI\\RADAR', '07.12.2026', 'DEWAN NEGARA'],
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
    credit: 'SUMBER: BERNAMA VIA SINAR HARIAN DAN THE STAR (7 DIS 2026); AKTA 306 SEKSYEN 8, BERNAMA (23 OKT 2026). GANTRI MLFF: ILUSTRASI PAKSI. FOTO: SHARON HAHN DARLIN, CC BY 2.0; DELAWAREMATT, CC BY-SA 4.0. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: SAID_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: SAID_AT + SAID_CUES.q, sfx: 'type', vol: 0.14},
    {at: TODAY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: TODAY_AT + TODAY_CUES.arms, sfx: 'tick', vol: 0.18},
    {at: GANTRY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: GANTRY_AT + GANTRY_CUES.car, sfx: 'engine_passby', vol: 0.2},
    {at: GANTRY_AT + GANTRY_CUES.scan, sfx: 'scan', vol: 0.28},
    {at: GANTRY_AT + GANTRY_CUES.rows[0], sfx: 'tick', vol: 0.16},
    {at: GANTRY_AT + GANTRY_CUES.rows[1], sfx: 'blip', vol: 0.18},
    {at: GANTRY_AT + GANTRY_CUES.prop, sfx: 'tick', vol: 0.2},
    {at: RAIL_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...RAIL_CUES.stops.map((s) => ({at: RAIL_AT + s, sfx: 'tick', vol: 0.15})),
    {at: LAW_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: LAW_AT + LAW_CUES.big, sfx: 'tick', vol: 0.18},
    {at: LAW_AT + LAW_CUES.bridge, sfx: 'tick', vol: 0.15},
    {at: TIPS_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: TIPS_AT + TIPS_CUES.t1, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarMlffTol = makeRadar(mlfftol);
