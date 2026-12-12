// RADAR, post Sabtu 28 Nov 2026 (user pick #11): two track incidents on Friday 27 Nov. Pandan Jaya (Ampang line, morning):
// police say a man entered the track from outside, from the Maluri side; Rapid KL cut power to detain him safely. Kerinchi
// (Kelana Jaya line, 4.40 pm): a passenger reported to have fainted fell onto the track; PIES, power cut, emergency brake.
// Facts: research/radar_lrt2_facts.md. Plan + advisor: research/plan_lrt2*.md (Fable 9 MUST applied).
// Open: Kuala Lumpur state view, seals KL + Selangor, two pins; slide to Pandan Jaya (card + Maluri arrow, ILUSTRASI);
// dive to Kerinchi (calm mission). Hero NEW family: platform section (lrt2/Beats.tsx). Cover A (last C). Kit tactical 243.
import React from 'react';
import {ARRIVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {life, readS, wordsOf} from './sbpkk/Beats';
import {GROUP, HERO_S, KERINCHI, MALURI, PANDAN, Platform, ROW3, S, StageCard} from './lrt2/Beats';
import DIVE from './lrt2/dive.json';

/** The closing question: ONE constant (Fable pick A, user OK needed). */
export const ASK = 'Stesen mana yang patut dapat penghadang platform dulu selepas Putra Heights?';

const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Kuala Lumpur');
const PJ_VIEW = pose(PANDAN[0], PANDAN[1] - 0.006, 14, 960); // state patch 19.4 m/px: hold at 14 m per screen pixel (mapRule 1.5x)
const CLOSE = pose(KERINCHI[0], KERINCHI[1], 5, 760);

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.9;
const SLIDE_FROM = 5.4; // head (8 words) + brief (10 words) read over the two pins first
const SLIDE_TO = SLIDE_FROM + 2.4;
const PJ_FROM = SLIDE_FROM + 1.4;
const PJ_S = readS(wordsOf(S.pj1, S.pjFine, S.pj2)) + 1.2;
const DIVE_FROM = PJ_FROM + PJ_S;
const LAND = DIVE_FROM + 3.0;
const HERO_FROM = LAND + 1.6;
const HERO_END = HERO_FROM + HERO_S;
const ADV_FROM = HERO_END;
const ADV_S = readS(wordsOf(S.adv1, S.adv2, S.adv3)) + 0.6;
const SUM_FROM = ADV_FROM + ADV_S;

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'PENGHADANG PLATFORM',
  known: [{text: 'Rapid KL mula pasang penghadang platform di Putra Heights pada 1 Ogos. Setakat 26 Sep, 85% siap.', src: 'THE STAR, 26 SEP'}],
  unknown: ['Jadual untuk Kerinchi dan stesen lain: tidak dinyatakan.', 'Berapa lama tren lewat Jumaat lalu: tidak dinyatakan.'],
};
const SUM_S = Math.ceil(Math.max(minSOf(KNOWN, ASK) + 0.6, wordsOf(KNOWN.known[0].text, ...KNOWN.unknown, ASK) / 3 + 0.8) * 10) / 10;
const DUR = Math.round((SUM_FROM + SUM_S + 0.2) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const src = (s: string) => <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: '#A9A8A2', marginTop: 8}}>{s}</div>;
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const PJ_ROWS = [
  {at: 0.1, node: <>{S.pj1} Denda {amber('sehingga RM500')} jika sabit kesalahan.{src(S.pjSrc1)}</>},
  {at: readS(wordsOf(S.pj1, S.pjFine)) - 0.2, node: <>{S.pj2}{src(S.pjSrc2)}</>},
];
const ADV_ROWS = [
  {at: 0.1, node: <>{S.adv1}</>},
  {at: readS(wordsOf(S.adv1)) - 0.2, node: <>Sentiasa berdiri di belakang {amber('garisan kuning')}.</>},
  {at: readS(wordsOf(S.adv1, S.adv2)) - 0.4, node: <>{S.adv3}{src('SUMBER: RAPID KL, 27 NOV (KOSMO, THE STAR)')}</>},
];
const TimeChip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PJ_FROM + readS(wordsOf(S.pj1, S.pjFine, S.pj2)) - 0.6, DIVE_FROM, 0.4, 0.35);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', left: 112, top: 1060, opacity: k, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#CFCDC5', background: 'rgba(5,5,5,0.86)', border: '2px dashed #8C8C88', padding: '6px 12px'}}>{S.pjTime}</div>;
};

/** Maluri -> Pandan Jaya, the direction police gave (illustrative: no track geometry claimed). */
const Arrow: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, PJ_FROM + 0.6, DIVE_FROM, 0.5, 0.4);
  if (k <= 0) return null;
  const a = proj(MALURI[0], MALURI[1]);
  const b = proj(PANDAN[0], PANDAN[1]);
  const d = prog(t, PJ_FROM + 0.6, PJ_FROM + 2.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * d} y2={a.y + (b.y - a.y) * d} stroke={AMBER} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
        <circle cx={a.x} cy={a.y} r={9} fill="#F2F0E8" />
      </svg>
      <div style={{position: 'absolute', left: a.x - 60, top: a.y + 18, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: '#F2F0E8', background: 'rgba(5,5,5,0.8)', padding: '2px 8px'}}>MALURI</div>
      <div style={{position: 'absolute', left: Math.min(a.x, b.x) - 40, top: Math.max(a.y, b.y) + 70, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#CFCDC5', background: 'rgba(5,5,5,0.8)', padding: '2px 8px', opacity: d}}>ARAH IKUT POLIS, LALUAN ILUSTRASI</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    {/* Pandan Jaya card: shade over the top of the stage only (pin and arrow stay clear below); hero + advice: heavy scrim */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 360, height: 520, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0.86) 60px, rgba(5,5,5,0.86) 440px, rgba(5,5,5,0) 520px)', opacity: life(t, PJ_FROM - 0.3, DIVE_FROM, 0.5, 0.4)}} />
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: life(t, HERO_FROM - 0.3, SUM_FROM, 0.4, 0.5)}} />
    <Platform T={t - HERO_FROM} />
    <StageCard T={t - PJ_FROM} dur={PJ_S} kick={S.pjKick} rows={PJ_ROWS} />
    <TimeChip t={t} />
    <StageCard T={t - ADV_FROM} dur={ADV_S} kick={S.advKick} rows={ADV_ROWS} />
  </>
);

export const lrt2: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 243},
  label: {series: 'RADAR', topic: 'Pengangkutan'},
  coverCard: {
    layout: 'A',
    kicker: 'RAPID KL, JUMAAT 27 NOV',
    big: [{w: '2 KALI SEHARI,', s: 'a'}, {w: 'KUASA LANDASAN LRT DIPUTUSKAN'}],
    bigSize: 104,
    sub: 'Ada orang di atas landasan. Pandan Jaya pagi, Kerinchi petang.',
    hero: {
      kind: 'map',
      pose: OPEN,
      marks: [
        {lat: PANDAN[0], lon: PANDAN[1], label: 'Pandan Jaya', sub: 'LALUAN AMPANG', side: 'right'},
        {lat: KERINCHI[0], lon: KERINCHI[1], label: 'Kerinchi', sub: 'LALUAN KELANA JAYA', side: 'left'},
      ],
    },
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'LRT',
  headSize: 54,
  head: [[{w: '2 kali dalam sehari,', s: 'a'}], [{w: 'bekalan kuasa landasan', s: 'b'}], [{w: 'LRT diputuskan.', s: 'b'}]],
  brief: 'Sebab ada orang di atas landasan. Pandan Jaya pagi, Kerinchi petang.',
  pill: 'Rapid KL',
  sources: ['kosmo.com.my (27 Nov): kenyataan Rapid KL', 'thestar.com.my (27 Nov): polis Ampang Jaya, Rapid KL', 'thestar.com.my (26 Sep): penghadang platform'],
  barcode: ['PAKSI\\RADAR', '28.11.2026', 'KERINCHI'],
  patches: [WORLD, ...PATCHES],
  hl: {},
  mission: {tone: 'calm', target: KERINCHI, land: LAND, area: 'STESEN KERINCHI', place: 'STESEN LRT KERINCHI', region: 'LALUAN KELANA JAYA, KUALA LUMPUR', time: 'JUMAAT 27 NOV, 4.40 PTG', hud: [DIVE_FROM + 0.3, LAND + 0.6], plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: SLIDE_FROM, ...OPEN},
    {t: SLIDE_TO, ...PJ_VIEW},
    {t: DIVE_FROM, ...PJ_VIEW, alt: PJ_VIEW.alt * 0.97},
    {t: LAND, ...CLOSE, pan: 0.35},
    {t: HERO_FROM, ...CLOSE},
    {t: DUR, ...CLOSE, alt: CLOSE.alt * 1.12},
  ],
  seals: [
    {place: 'Kuala Lumpur', from: 0.15, to: SEAL_TO, lat: 3.17, lon: 101.66, size: 150},
    {place: 'Selangor', from: 0.15, to: SEAL_TO, lat: 3.17, lon: 101.775, size: 150},
  ],
  badges: [],
  pins: [
    {lat: PANDAN[0], lon: PANDAN[1], from: SEAL_TO - 0.2, to: DIVE_FROM, label: 'Pandan Jaya', sub: 'LALUAN AMPANG, PAGI', side: 'right'},
    {lat: KERINCHI[0], lon: KERINCHI[1], from: SEAL_TO - 0.2, to: SLIDE_FROM + 1.0, label: 'Kerinchi', sub: 'KELANA JAYA, 4.40 PTG', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.6},
      {name: 'PANTAI DALAM', at: DIVE_FROM + 1.9},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  overlay: Arrow,
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_FROM + SUM_S}],
    ask: ASK,
    credit: 'SUMBER: RAPID KL VIA KOSMO DAN THE STAR (27 NOV), POLIS AMPANG JAYA VIA THE STAR (27 NOV), THE STAR (26 SEP). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.28},
    {at: SEAL_TO - 0.1, sfx: 'blip', vol: 0.2},
    {at: SLIDE_FROM + 0.1, sfx: 'whoosh', vol: 0.22},
    {at: PJ_FROM + 0.1, sfx: 'cut', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: LAND, sfx: 'ping', vol: 0.22},
    {at: HERO_FROM, sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + 1.3, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + GROUP.at, sfx: 'alert', vol: 0.32},
    {at: HERO_FROM + ROW3.at, sfx: 'tick', vol: 0.18},
    {at: ADV_FROM, sfx: 'cut', vol: 0.22},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.14},
  ],
};

export const RadarLrt2 = makeRadar(lrt2);
