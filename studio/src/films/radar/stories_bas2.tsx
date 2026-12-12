// RADAR, built Thu 3 Dis 2026 morning (user pick #13 + #14 from the 06:50 recent-news list, "with 3d elements"): two bus crashes on
// Wed 2 Dis. Perak 3.20 am, KM201 PLUS northbound near Simpang Empat Semanggol: KL-Hatyai express bus believed to have skidded and
// overturned into a drain; a female Indonesian passenger trapped under it died (JBPM Perak). Johor 7.25 pm near GP Mall, Gelang Patah:
// coaster bus and sand trailer collided; driver (31) trapped, 11 passengers lightly hurt (JBPM Johor). Useful part: JPJ seat belt rule
// for express and tour buses since 1 Jul 2025. Facts research/radar_bas2_*_facts.md. Hero: two ink-line 3D crash plates (3D set, 1 in
// the last 5). Pins are approximate (KM201 and GP Mall not geocoded). Cover B. Kit stealth 258.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, maskHl} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE_P from './bas2perak/dive.json';
import DIVE_J from './bas2johor/dive.json';
import {JOHOR_LEN, JohorStage, PERAK_LEN, PerakStage} from './bas2/Crash3D';
import {ASK, BELT_CUES, BELT_S, BeltBeat, HOP_S, HopNote, JOHOR, PERAK, S} from './bas2/Beats';

const KM201: [number, number] = [4.955, 100.664];
const GELANG: [number, number] = [1.4494, 103.5873];
const OPEN = {lat: 3.3, lon: 102.1, alt: 3300, tilt: 0, head: 0};
const LAND_P = {lat: KM201[0] - 0.03, lon: KM201[1], alt: 30, tilt: 28, head: 0};
const LAND_J = {lat: GELANG[0] - 0.03, lon: GELANG[1], alt: 30, tilt: 28, head: 0};
const PIN_FROM = 0.5;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.6;
const P_AT = LAND + 2.6; // after the KM201 landing title clears
const P_S = Math.max(PERAK_LEN, PERAK.len);
const HOP_AT = P_AT + P_S;
const UP = HOP_AT + 2.6;
const J_DIVE = UP + 2.75; // map holds still under the Johor seal and pin
const J_LAND = J_DIVE + 3.0;
const J_AT = J_LAND + 0.3;
const J_S = Math.max(JOHOR_LEN, JOHOR.len);
const BELT_AT = J_AT + J_S;
const SUM_FROM = BELT_AT + BELT_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Perak: seorang penumpang maut, 11 lagi terselamat.', src: 'BOMBA PERAK, 2 DIS'},
    {text: 'Johor: pemandu tersepit, 11 penumpang cedera ringan, tiada kematian.', src: 'BOMBA JOHOR, 2 DIS'},
  ],
  unknown: ['Punca kemalangan dan kenyataan polis.', 'Nama syarikat bas.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES_P = divePatches(DIVE_P as DiveSpec);
const PATCHES_J = divePatches(DIVE_J as DiveSpec);
export const TIMES = {P_AT, HOP_AT, J_AT, BELT_AT, SUM_FROM, DUR};

const stageK = (t: number, a: number, b: number) => prog(t, a - 0.2, a + 0.3, ARRIVE) * (1 - prog(t, b - 0.3, b + 0.1, LEAVE));
const Top: React.FC<OverlayProps> = ({t}) => {
  const card = (a: number, b: number) => prog(t, a - 0.3, a + 0.1, ARRIVE) * (1 - prog(t, b - 0.2, b + 0.3, LEAVE));
  const shade = Math.max(card(P_AT, HOP_AT), card(J_AT, SUM_FROM));
  return (
    <>
      {/* the map keeps moving under the plates (moving background); it shows through during the hop */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: shade}} />
      <PerakStage T={t - P_AT} k={stageK(t, P_AT, HOP_AT)} chips={PERAK.chips} />
      <HopNote T={t - HOP_AT} />
      <JohorStage T={t - J_AT} k={stageK(t, J_AT, BELT_AT)} chips={JOHOR.chips} />
      <BeltBeat T={t - BELT_AT} />
    </>
  );
};

export const bas2: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 258},
  label: {series: 'RADAR', topic: 'JalanRaya'},
  coverCard: {
    layout: 'B',
    kicker: 'RABU 2 DIS. PERAK DAN JOHOR',
    big: [{w: 'DUA KEMALANGAN', s: 'a'}, {w: '\nBAS DALAM'}, {w: '\nSEHARI'}],
    bigSize: 118,
    sub: 'Perak: bas ekspres terbalik, seorang maut. Johor: bas coaster bertembung treler, 11 cedera ringan.',
    hero: {kind: 'image', src: 'radar/bas2/cover3d.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'RABU 2 DIS, KATA BOMBA',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'BOMBA',
  sources: [
    'sinarharian.com.my (2 Dis, 8.33 pg): JBPM Perak, Sabarodzi Nor Ahmad',
    'freemalaysiatoday.com, berita.rtm.gov.my (2 Dis): bas ekspres terbalik, Bagan Serai',
    'hmetro.com.my (3 Dis, 8.20 pg), nst.com.my: JBPM Johor, Gelang Patah',
    'paultan.org (30 Jun 2025), thestar.com.my (3 Jul 2025): JPJ tali pinggang keledar bas',
  ],
  barcode: ['PAKSI\\RADAR', '03.12.2026', 'BAS'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}, ...PATCHES_P, ...PATCHES_J],
  hl: {
    ...maskHl(PATCHES_P, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
    ...maskHl(PATCHES_J, (t) => 0.3 * prog(t, UP - 0.6, UP, ARRIVE) * (1 - prog(t, J_LAND - 1.2, J_LAND, LEAVE))),
  },
  mission: {tone: 'calm', target: KM201, land: LAND, place: 'KM201 PLUS', region: 'KERIAN, PERAK', time: 'RABU 2 DIS, 3.20 PAGI'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LAND_P, pan: 0.35},
    {t: P_AT, ...LAND_P},
    ...orbit(LAND_P, P_AT, HOP_AT, 24),
    {t: UP, ...OPEN},
    {t: J_DIVE, ...OPEN},
    {t: J_LAND, ...LAND_J, pan: 0.35},
    {t: J_AT, ...LAND_J},
    ...orbit(LAND_J, J_AT, DUR, 30),
  ],
  seals: [
    {place: 'Perak', from: 0.15, to: DIVE_FROM - 0.05, style: 'fill'},
    {place: 'Johor', from: UP + 0.05, to: J_DIVE - 0.05, style: 'fill'},
  ],
  badges: [],
  pins: [
    {lat: KM201[0], lon: KM201[1], from: PIN_FROM, to: DIVE_FROM, label: 'KM201 PLUS', sub: 'PERAK, 3.20 PAGI. ANGGARAN', side: 'left'},
    {lat: GELANG[0], lon: GELANG[1], from: PIN_FROM + 0.1, to: DIVE_FROM, label: 'Gelang Patah', sub: 'JOHOR, 7.25 MALAM. ANGGARAN', side: 'right'},
    {lat: GELANG[0], lon: GELANG[1], from: HOP_AT + 0.2, to: J_LAND, label: 'Dekat GP Mall, Gelang Patah', sub: 'LOKASI ANGGARAN', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'PERAK', at: DIVE_FROM + 0.4},
      {name: 'KERIAN', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: P_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BOMBA PERAK DAN JOHOR VIA SINAR HARIAN, FMT, RTM, HARIAN METRO, NST. JPJ VIA PAULTAN, THE STAR. GRAFIK 3D: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI, MAXAR',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: PIN_FROM + 0.1, sfx: 'ping', vol: 0.18},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: P_AT + 0.3, sfx: 'whoosh', vol: 0.16},
    {at: HOP_AT + 0.2, sfx: 'whoosh', vol: 0.2},
    {at: J_LAND, sfx: 'ping', vol: 0.18},
    {at: J_AT + 0.3, sfx: 'whoosh', vol: 0.16},
    {at: J_AT + JOHOR.chips[2].from, sfx: 'tick', vol: 0.14},
    {at: BELT_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: BELT_AT + BELT_CUES.b, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarBas2 = makeRadar(bas2);
