// RADAR, Rabu 9 Dis 2026 (user pick #1, build for 00:15): 7 warga Filipina bersenjata ditahan di Lahad Datu, Sabah.
// Bot pancung dikesan ~8.40 mlm Selasa 8 Dis berhampiran pos keselamatan, pantai Tanjung Batu (Menteri Pertahanan, Panglima ATM).
// PRO BAR: 2 polis Tawi-Tawi + 5 orang awam, Sitangkai ke Bongao, enjin didakwa rosak, 4 senjata api. Facts: research/lahaddatu_facts.md.
// Hero: claims board 'DUA VERSI' (family claims board, not in last 5). Route beat: named route only, no drift line, no km.
// Cover A (post before: B). Kit tactical 282; hero SFX marker on the board (2 posts before: receipt+stamp, lock).
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {prog, LEAVE} from '../../lib/motion';
import {ARMS_CUES, ARMS_S, ASK, ArmsBeat, BONGAO, BOARD_CUES, BOARD_S, BoardBeat, LAHAD_DATU, ROUTE_2_AT, ROUTE_S, RouteMap, RouteText, SITANGKAI, STATUS_2_AT, STATUS_S, StatusBeat, life, wordsOf} from './lahaddatu/Beats';
import DIVE from './lahaddatu/dive.json';

const OPEN = stateView('Sabah');
const LANDED = {lat: LAHAD_DATU[0], lon: LAHAD_DATU[1], alt: 9.0, tilt: 0, head: 0};
const WIDE = {lat: 5.35, lon: 119.05, alt: 900, tilt: 0, head: 0};

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.round(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10) + 0.2; // diveRule + float margin
const PHOTO = LAND + 2.4; // mission title card keeps y 900-1060 free until LAND + 2.3
const ARMS = PHOTO + 3.8;
const BOARD = ARMS + ARMS_S + 0.1;
const ROUTE = BOARD + BOARD_S + 0.1;
const STATUS = ROUTE + ROUTE_S + 0.1;
const SUM_FROM = STATUS + STATUS_S + 0.2;

// ---------- closing summary: the official word to residents, then what is still open ----------
const CALM: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'ESSCOM: penduduk pantai timur Sabah tidak perlu bimbang.', src: 'ESSCOM VIA BERNAMA, FMT, 9 DIS'},
    {text: 'Maritim Malaysia menambah rondaan. Talian 016-9305727 atau 999.', src: 'MARITIM MALAYSIA VIA THE STAR, 9 DIS'},
  ],
  unknown: ['Tujuan sebenar mereka masih disiasat polis.'],
};
const SUM_WORDS = wordsOf(...CALM.known.map((k) => k.text), ...CALM.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(CALM, ASK) + 0.5, SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, PHOTO, ARMS, BOARD, ROUTE, STATUS, SUM_FROM, DUR};

const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Scrim k={life(p.t, ARMS, ROUTE + 0.3, 0.4, 0.5)} a={0.86} />
    <Scrim k={life(p.t, STATUS, SUM_FROM, 0.4, 0.35)} a={0.84} />
    <RouteMap {...p} a={ROUTE} />
    <ArmsBeat t={p.t} a={ARMS} />
    <BoardBeat t={p.t} a={BOARD} />
    <RouteText t={p.t} a={ROUTE} />
    <StatusBeat t={p.t} a={STATUS} />
  </div>
);

// ---------- map ----------
const DPATCH = divePatches(DIVE as DiveSpec);
const WIDE_PATCH = {tex: 'lahaddatu/wide.jpg', box: [118.15, 4.4, 120.05, 5.5] as [number, number, number, number], hole: DPATCH[1].box};
const PATCHES = [DPATCH[0], WIDE_PATCH, ...DPATCH.slice(1)];
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, PHOTO, ROUTE - 0.2, 30, 26);
const ORBIT_END = ORBIT[ORBIT.length - 1];
const UP = {...LANDED, alt: 240};
const UP_AT = ROUTE + 2.7; // climb in place first (stays on sharp dive patches), then pan east at height
const WIDE_AT = UP_AT + 2.1;

export const lahaddatu: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 282},
  label: {series: 'RADAR', topic: 'Keselamatan'},
  coverCard: {
    layout: 'A',
    kicker: 'SABAH, DIREMAN 10 HINGGA 13 DIS',
    big: [{w: '7 WARGA FILIPINA'}, {w: '\nBERSENJATA', s: 'a'}, {w: '\nDITAHAN DI'}, {w: '\nLAHAD DATU', s: 'a'}],
    bigSize: 72,
    sub: 'Polis Filipina mengesahkan dua orang daripadanya ialah anggota mereka.',
    hero: {kind: 'map', pose: {lat: 5.2, lon: 118.9, alt: 600, tilt: 0, head: 0}, marks: [{lat: LAHAD_DATU[0], lon: LAHAD_DATU[1], label: 'Lahad Datu', sub: 'DAERAH BOT DIKESAN', side: 'right'}]},
  },
  dur: DUR,
  date: '10//DIS//2026',
  tag: 'DITAHAN SELASA 8 DIS, KIRA-KIRA 8.40 MALAM',
  headSize: 54,
  head: [
    [{w: '7 warga Filipina bersenjata', s: 'a'}],
    [{w: 'ditahan di Lahad Datu, Sabah.', s: 'b'}],
  ],
  brief: 'Polis Filipina mengesahkan dua orang daripadanya ialah anggota mereka.',
  pill: 'ATM, POLIS SABAH',
  sources: [
    'freemalaysiatoday.com (9 Dis, Menteri Pertahanan; Fahmi Fadzil; ESSCOM)',
    'thestar.com.my (9 Dis, Pesuruhjaya Polis Sabah; PRO BAR; Maritim Malaysia)',
    'sinarharian.com.my (9 Dis, Panglima ATM; Pesuruhjaya Polis Sabah)',
    'kosmo.com.my (9 Dis, PRO BAR)',
  ],
  barcode: ['PAKSI\\RADAR', '09.12.2026', 'LAHAD DATU, SABAH'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(DPATCH, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: PHOTO, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: ROUTE},
    {t: UP_AT, ...UP},
    {t: WIDE_AT, ...WIDE},
    {t: STATUS + 0.3, ...WIDE}, // held still under the Filipina seal (calm-intro rule)
    {t: DUR, ...WIDE, alt: WIDE.alt * 1.06},
  ],
  seals: [
    {place: 'Sabah', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'DITAHAN DI LAHAD DATU'},
    {place: 'Filipina', from: WIDE_AT + 0.05, to: STATUS + 0.2, lat: 4.55, lon: 120.1, size: 170, style: 'seal', name: 'FILIPINA'},
  ],
  badges: [],
  pins: [
    {lat: LAHAD_DATU[0], lon: LAHAD_DATU[1], label: 'Lahad Datu', sub: 'LOKASI ANGGARAN', side: 'right', from: LAND - 0.3, to: PHOTO + 0.2, tone: 'amber'},
    {lat: LAHAD_DATU[0], lon: LAHAD_DATU[1], label: 'Lahad Datu', sub: 'DAERAH BOT DIKESAN', side: 'right', from: ROUTE, to: STATUS + 0.2, tone: 'amber'},
    {lat: SITANGKAI[0], lon: SITANGKAI[1], label: 'Sitangkai', sub: 'TAWI-TAWI', side: 'left', from: WIDE_AT - 0.4, to: STATUS + 0.2, tone: 'ink'},
    {lat: BONGAO[0], lon: BONGAO[1], label: 'Bongao', sub: 'TAWI-TAWI', side: 'left', from: WIDE_AT - 0.2, to: STATUS + 0.2, tone: 'ink'},
  ],
  locator: {
    ladder: [
      {name: 'SABAH', at: 0.3},
      {name: 'BAHAGIAN TAWAU', at: DIVE_FROM + 1.0},
      {name: 'LAHAD DATU', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    box: {at: LAHAD_DATU, km: 4, from: 0.4, to: LAND + 0.4},
    until: PHOTO,
  },
  mission: {tone: 'full', target: LAHAD_DATU, land: LAND, area: 'DAERAH LAHAD DATU', place: 'LAHAD DATU', region: 'SABAH', time: '8 DIS, KIRA-KIRA 8.40 MALAM'},
  photo: {from: PHOTO, to: ARMS, src: 'lahaddatu_pdrm_fmt.jpg', tag: 'KETUJUH-TUJUH WARGA FILIPINA DAN SENJATA YANG DIRAMPAS', credit: 'GAMBAR: PDRM, MELALUI FMT. WAJAH DIKABURKAN OLEH SUMBER', h: 800},
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...CALM, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT, THE STAR, SINAR HARIAN, KOSMO (9 DIS). LALUAN DAN LOKASI ANGGARAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    ...ARMS_CUES(ARMS),
    ...BOARD_CUES(BOARD),
    {at: ROUTE + 0.2, sfx: 'whoosh', vol: 0.22},
    {at: ROUTE + ROUTE_2_AT, sfx: 'pin', vol: 0.2},
    {at: STATUS, sfx: 'cut', vol: 0.18},
    {at: STATUS + STATUS_2_AT, sfx: 'tick', vol: 0.18},
  ],
};

export const RadarLahadDatu = makeRadar(lahaddatu);
