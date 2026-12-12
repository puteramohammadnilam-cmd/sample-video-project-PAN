// RADAR, Sun 29 Nov 2026 (user pick #1 from the 11:20 recent-news list): a Nepali man (50) climbed the steel frame of the glass wall at the
// KLIA satellite building on Sat 28 Nov; the incident was at 4.56 pm near the international departure gates and he was due to fly home at
// 6 pm (police). Terminal security calmed him and took him to the Terminal 1 police station; he was then admitted to the psychiatric ward at
// Hospital Kajang; the Nepal embassy was told; police asked the public not to speculate (ACP M. Ravi, IPD KLIA, statement 29 Nov via
// Kosmo/FMT/The Star). Friend's account of mental health problems = attributed, not a diagnosis. Facts research/radar_kliaclimb_facts.md,
// plan research/plan_kliapanjat.md, advisor research/plan_kliapanjat_advisor.md (12 MUST applied).
// Whole-Selangor open, dive to the satellite building (akpsklia patches), mission calm (no lock-on). Real still (head blurred), hero NEW
// family for the last 5: ink-line 3D set (kliapanjat/Glass3D.tsx, crane up), time rail, police card, friend card, sign-off with HEAL 15555.
// Cover C (3D still, no real person). Kit stealth 248.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {SummaryBeat} from './summary/types';
import DIVE from './akpsklia/dive.json';
import {GlassStage, HERO_LEN, T_UP, T_WALK} from './kliapanjat/Glass3D';
import {AFTER_CUES, AFTER_S, AfterBeat, FRIEND_S, FriendBeat, RAIL_CUES, RAIL_S, RailBeat, S, SATELIT, SIGN_CUES, SIGN_S, STILL_S, SignOffCard, StillBeat, life} from './kliapanjat/Beats';

export const SIGN_OFF = true; // no question (advisor pick B); user OK needed before final render
const OPEN = stateView('Selangor');
const LANDED = {lat: SATELIT[0] + 0.0022, lon: SATELIT[1], alt: 8, tilt: 30, head: 0};
const PIN_FROM = 2.8;
const DIVE_FROM = 4.9;
const LAND = DIVE_FROM + 3.6; // diveRule (as kliadadah)
const TITLE_END = LAND + 2.4; // mission title card
const STILL_FROM = TITLE_END + 0.2;
const HERO_FROM = STILL_FROM + STILL_S;
const RAIL_FROM = HERO_FROM + HERO_LEN;
const AFTER_FROM = RAIL_FROM + RAIL_S;
const FRIEND_FROM = AFTER_FROM + AFTER_S;
const SIGN_FROM = FRIEND_FROM + FRIEND_S;
const DUR = Math.round((SIGN_FROM + SIGN_S) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {STILL_FROM, HERO_FROM, RAIL_FROM, AFTER_FROM, FRIEND_FROM, SIGN_FROM, DUR};

const KNOWN: SummaryBeat = {kind: 'known', from: SIGN_FROM, to: DUR, known: [{text: 'Dia dibawa ke Hospital Kajang.', src: 'IPD KLIA, 29 NOV'}], unknown: ['.']};

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.72), rgba(5,5,5,0))', opacity: prog(t, DIVE_FROM + 1.5, DIVE_FROM + 3, ARRIVE) * (1 - prog(t, STILL_FROM, STILL_FROM + 1, LEAVE))}} />
);

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = life(t, STILL_FROM - 0.3, SIGN_FROM + 0.4, 0.4, 0.3);
  const hk = life(t, HERO_FROM, RAIL_FROM, 0.5, 0.4);
  return (
    <>
      {/* the landed map keeps drifting under the cards (moving background), heavy scrim; the 3D take gets a near-opaque one */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.9)', opacity: cards}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,1)', opacity: hk * 0.92}} />
      <StillBeat T={t - STILL_FROM} />
      <GlassStage T={t - HERO_FROM} k={hk} />
      <RailBeat T={t - RAIL_FROM} />
      <AfterBeat T={t - AFTER_FROM} />
      <FriendBeat T={t - FRIEND_FROM} />
    </>
  );
};
const Front: React.FC<OverlayProps> = ({t}) => <SignOffCard t={t} from={SIGN_FROM} to={DUR} />;

export const kliapanjat: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 248},
  label: {series: 'RADAR', topic: 'KLIA'},
  coverCard: {
    layout: 'C',
    kicker: 'ILUSTRASI. KLIA, SABTU 28 NOV',
    big: [{w: 'PANJAT RANGKA'}, {w: 'CERMIN KLIA', s: 'a'}],
    bigSize: 128,
    sub: 'Lelaki warga Nepal, kira-kira sejam sebelum jadual penerbangan pulangnya, kata polis.',
    hero: {kind: 'image', src: 'kliapanjat/cover3d.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '29//NOV//2026',
  tag: 'SABTU 28 NOV',
  headSize: 52,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'IPD KLIA',
  sources: ['kosmo.com.my (29 Nov, 1.39 pagi): kenyataan Ketua Polis Daerah KLIA', 'freemalaysiatoday.com (29 Nov, 9.35 pagi)', 'thestar.com.my (29 Nov, 9.11 pagi, QuickCheck)', 'thestar.com.my (22 Okt 2026): Talian HEAL 15555'],
  barcode: ['PAKSI\\RADAR', '29.11.2026', 'KLIA'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: {
    ...maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  },
  mission: {tone: 'calm', target: SATELIT, land: LAND, place: 'BANGUNAN SATELIT KLIA', region: 'TERMINAL 1, SEPANG, SELANGOR', time: 'SABTU 28 NOV, 4.56 PTG', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: STILL_FROM, ...LANDED, alt: LANDED.alt * 1.03},
    {t: DUR, ...LANDED, lat: LANDED.lat + 0.006, alt: LANDED.alt * 1.12}, // stills review 5: drift north so the dark imagery blot leaves the card band
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: SATELIT[0], lon: SATELIT[1], from: PIN_FROM, to: DIVE_FROM, label: 'KLIA', sub: 'BANGUNAN SATELIT', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: DIVE_FROM + 0.4},
      {name: 'SEPANG', at: DIVE_FROM + 1.6},
      {name: 'KLIA', at: DIVE_FROM + 2.7},
    ],
    anchors: [],
    until: TITLE_END,
  },
  underlay: TopShade,
  top: Top,
  front: Front,
  summary: {
    beats: [KNOWN],
    ask: '.', // placeholder: SignOffCard draws the ending over an opaque screen
    credit: 'SUMBER: KETUA POLIS DAERAH KLIA (29 NOV) VIA KOSMO, FMT, THE STAR. VIDEO: THREADS (SYAMDUT) VIA FMT. TALIAN HEAL: KKM VIA THE STAR (22 OKT 2026). ILUSTRASI: LUKISAN PAKSI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: STILL_FROM + 0.1, sfx: 'cut', vol: 0.18},
    {at: HERO_FROM + 0.2, sfx: 'whoosh', vol: 0.16},
    {at: HERO_FROM + T_UP - 0.2, sfx: 'blip', vol: 0.14},
    {at: HERO_FROM + T_WALK + 4.0, sfx: 'tick', vol: 0.14},
    {at: RAIL_FROM + 0.2, sfx: 'blip', vol: 0.16},
    {at: RAIL_FROM + RAIL_CUES.b, sfx: 'blip', vol: 0.16},
    ...AFTER_CUES.map((a) => ({at: AFTER_FROM + a, sfx: 'tick', vol: 0.12})),
    {at: FRIEND_FROM + 0.1, sfx: 'cut', vol: 0.14},
    {at: SIGN_FROM + 0.3, sfx: 'cut', vol: 0.14},
    {at: SIGN_FROM + SIGN_CUES.end2, sfx: 'blip', vol: 0.1},
  ],
};

export const RadarKliaPanjat = makeRadar(kliapanjat);
