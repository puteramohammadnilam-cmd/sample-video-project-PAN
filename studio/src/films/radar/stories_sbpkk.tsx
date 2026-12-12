// RADAR, 20 Nov 2026: a Form 3 student at an SBP in the Kuala Kangsar district, Perak, died (found Wed 18 Nov afternoon). Perak police
// chief Mohd Alwi Zainal Abidin (19 Nov): in the school sick bay since Mon 16 Nov, CCTV in the room shows no crime or bullying, case
// classified sudden death, cause still being investigated. KPM (Fadhlina, 19 Nov): some administrators and teachers released from duty
// for the probe; Jemaah Nazir at the school Fri 20 Nov. Father: wants a transparent, thorough probe. Facts: research/sbpkk_facts.md.
// Spec: research/plan_20nov_batch.md section 3 + "v2 after Fable advisor review" (binding).
// SENSITIVE (minor, possible self-harm): no method or cause words beyond the police classification, no name, no photo, the school is
// NOT named and NOT pinned (district only), no clock, no ticking, no arc, no impact sound. Helplines card at the end of both endings.
// Open: whole Perak with the orbit seal, one slow push to the Kuala Kangsar district lit (maskB from research/geo/mys_adm2.geojson via
// sbpkk/make_dist.py). Hero: static day rail. Summary: known (premise on screen). Kit: stealth 194, soft cues. Cover C (Perak map, district lit).
// ENDING: ASK (one constant) or SIGN_OFF (no question). RadarSbpKk follows SIGN_OFF; RadarSbpKkAsk / RadarSbpKkSignoff are always one each.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, stateView} from './states';
import {Patch} from './globe';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './sbpkk/dive.json';
import {KK_RING} from './sbpkk/ring';
import {HERO_S, HelplinesCard, HeroLines, DayRail, S, ClosingBoard, TextBeat, TextBeats, life, readS, wordsOf} from './sbpkk/Beats';

export const ASK = 'Siapa patut pantau pelajar di bilik sakit sekolah?'; // draft: the user decides at audit (or flips SIGN_OFF)
export const SIGN_OFF = true; // true = no closing question: the helplines card ends with "Takziah kepada keluarga."

const KK: [number, number] = [4.80, 101.10]; // centre of the Kuala Kangsar district (ADM2 bounding box); NOT the school
const TAN15 = Math.tan((15 * Math.PI) / 180);
const pose = (lat: number, lon: number, mpp: number, yPin: number) => ({lat: lat + ((yPin - 634) * mpp) / 110574, lon, alt: (mpp * 1920) / (2000 * TAN15), tilt: 0, head: 0});
const OPEN = stateView('Perak');
const DIST = pose(KK[0], KK[1], 108, 640);
const drift = (k: number) => ({...DIST, lat: DIST.lat + 0.006 * k, alt: DIST.alt * (1 - 0.035 * k)});

// ---------- timeline (story seconds) ----------
const SEAL_TO = 2.75;
const DIVE_FROM = 2.75;
const DIVE_TO = 5.3; // 2.55 s, sine easing in the engine
const HERO_FROM = DIVE_TO;
const P_A = HERO_FROM + HERO_S;
const P_B = P_A + readS(wordsOf(S.policeLine));
const K_A = P_B;
const K_B = K_A + readS(wordsOf(S.kpm1, S.kpm2));
const F_A = K_B;
const F_B = F_A + readS(wordsOf(S.father));
const SUM_FROM = F_B;
const HELP_S = 2.9;

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: S.classLine, src: 'KETUA POLIS PERAK, 19 NOV'}],
  unknown: [S.unknown],
};
const sumMin = (signOff: boolean) => Math.max(Math.ceil((minSOf(KNOWN, '.') + 0.3) * 10) / 10, signOff ? 3.6 : 5.4); // ClosingBoard: statement, gap, then the question (ASK) held ~1.6 s

// ---------- map patches: whole state, three dive levels; each also carries the Kuala Kangsar district (maskB) ----------
const flat = ({height: _h, reliefKm: _r, ...p}: Patch & {height?: string}): Patch => p;
const DIST_COL: [number, number, number] = [1, 0.72, 0.1];
const NAMES = ['state', 'd1', 'd2', 'd3'];
const PATCHES: Patch[] = divePatches(DIVE as DiveSpec).map((p, i) => ({...flat(p), maskB: `sbpkk/dist_${NAMES[i]}.png`, colB: DIST_COL}));
const stateLit = (t: number) => 0.2 * (1 - prog(t, DIVE_FROM + 0.4, DIVE_FROM + 2.0, LEAVE));
const distLit = (t: number) => 0.85 * prog(t, 2.9, 3.9, ARRIVE);
const HL: Record<string, (t: number) => number> = Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, stateLit]] : []), ...(p.maskB ? [[p.maskB, distLit]] : [])]));

const amber = (s: string) => <span style={{color: '#FFB000'}}>{s}</span>;
const BEATS: TextBeat[] = [
  {a: P_A, b: P_B, kicker: 'KETUA POLIS PERAK, 19 NOV', paras: [{at: 0.05, node: <>{amber('Polis:')} setakat ini, rakaman CCTV tidak tunjuk unsur jenayah atau buli.</>}]},
  {
    a: K_A,
    b: K_B,
    kicker: 'MENTERI PENDIDIKAN, 19 NOV',
    paras: [
      {at: 0.05, node: <>Beberapa pentadbir dan guru {amber('dilepaskan tugas sementara,')} bagi membantu siasatan.</>},
      {at: readS(wordsOf(S.kpm1)) - 0.3, node: <>KPM: {amber('Jemaah Nazir')} ditugaskan ke sekolah itu mulai 20 Nov.</>},
    ],
  },
  {a: F_A, b: F_B, kicker: 'BAPA PELAJAR', paras: [{at: 0.05, node: <>Perlu ada siasatan yang {amber('telus dan menyeluruh.')}</>}]},
];

const makeStory = (signOff: boolean): Story => {
  const SUM_TO = SUM_FROM + sumMin(signOff);
  const HELP_FROM = SUM_TO - 0.2;
  const DUR = Math.round((SUM_TO + HELP_S) * 20) / 20;
  const Top: React.FC<OverlayProps> = ({t}) => {
    const T = t - HERO_FROM;
    const scrim = life(t, HERO_FROM - 0.1, F_B, 0.5, 0.35);
    return (
      <>
        <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.7)', opacity: scrim}} />
        <DayRail t={t} r={{from: HERO_FROM + 0.05, to: SUM_FROM - 0.1, heroFrom: HERO_FROM, khamis: P_A, jumaat: K_A + readS(wordsOf(S.kpm1)) - 0.3}} />
        <HeroLines T={T} />
        <TextBeats t={t} beats={BEATS} />
      </>
    );
  };
  const Front: React.FC<OverlayProps> = ({t}) => (
    <>
      <ClosingBoard t={t} from={SUM_FROM} to={SUM_TO} ask={signOff ? undefined : ASK} />
      <HelplinesCard t={t} from={HELP_FROM} to={DUR} signOff={signOff} followAt={DUR - 4.1} />
    </>
  );
  return {
    motion: 'grammar',
    look: 'v2',
    stage: 'tall',
    intro: 'calm',
    map: 'hd',
    floor: true,
    kit: {style: 'stealth', seed: 194},
    label: {series: 'RADAR', topic: 'Sekolah'},
    coverCard: {
      layout: 'C',
      kicker: 'POLIS DAN KPM, 19 NOV',
      big: [{w: 'PELAJAR SBP KUALA KANGSAR'}, {w: 'MENINGGAL', s: 'a'}],
      bigSize: 96,
      sub: 'Apa yang polis dan KPM sahkan',
      hero: {kind: 'map', pose: pose(KK[0], KK[1], 340, 690), hl: Object.fromEntries(PATCHES.flatMap((p) => [...(p.maskA ? [[p.maskA, 0.2]] : []), ...(p.maskB ? [[p.maskB, 1]] : [])]))},
    },
    dur: DUR,
    date: '20//NOV//2026',
    tag: 'KENYATAAN POLIS, 19 NOV',
    headSize: 52,
    head: [[{w: 'Pelajar SBP', s: 'b'}, {w: 'Kuala Kangsar', s: 'a'}, {w: 'meninggal.', s: 'b'}], [{w: 'Ini yang polis dan KPM sahkan.', s: 'b'}]],
    brief: 'Polis klasifikasikan kes ini mati mengejut. Siasatan masih berjalan.',
    pill: 'POLIS DAN KPM',
    sources: [
      'freemalaysiatoday.com (19 Nov 2026)',
      'berita.rtm.gov.my (19 Nov, 5.42 ptg)',
      'themalaysiapress.com (19 Nov)',
      'buletintv3.my (19 Nov)',
      'utusanmelayuplus.com (19 Nov)',
    ],
    barcode: ['PAKSI\\RADAR', '20.11.2026', 'PERAK'],
    patches: [WORLD, ...PATCHES],
    hl: HL,
    cam: [
      {t: 0, ...OPEN},
      {t: DIVE_FROM, ...OPEN},
      {t: DIVE_TO, ...DIST},
      {t: DUR, ...drift(1)},
    ],
    seals: [{place: 'Perak', from: 0.15, to: SEAL_TO, style: 'seal', tag: 'KES PELAJAR, 18 NOV'}],
    badges: [],
    pins: [],
    locator: {
      ladder: [
        {name: 'PERAK', at: 0.3},
        {name: 'KUALA KANGSAR', at: DIVE_FROM + 1.0},
      ],
      ring: {pts: KK_RING, from: DIVE_FROM + 0.1, to: HERO_FROM + 0.4},
      anchors: [],
      until: HERO_FROM + 0.8,
    },
    top: Top,
    front: Front,
    summary: {
      beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
      ask: '.', // placeholder: the engine needs a non-empty ask; ClosingBoard (Beats.tsx) draws the real board over an opaque band
      credit: 'SUMBER: KETUA POLIS PERAK (19 NOV) VIA FMT, RTM, THE MALAYSIA PRESS, CERITERA. KPM DAN BAPA PELAJAR VIA BULETIN TV3. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
    },
    cues: [
      {at: 0.4, sfx: 'ping', vol: 0.2},
      {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
      {at: HERO_FROM, sfx: 'cut', vol: 0.16},
      {at: P_A, sfx: 'cut', vol: 0.16},
      {at: K_A, sfx: 'cut', vol: 0.16},
      {at: F_A, sfx: 'cut', vol: 0.14},
      {at: HELP_FROM + 0.3, sfx: 'blip', vol: 0.16},
    ],
  };
};

export const sbpkkAsk = makeStory(false);
export const sbpkkSignoff = makeStory(true);
export const sbpkk = SIGN_OFF ? sbpkkSignoff : sbpkkAsk;
export const RadarSbpKkAsk = makeRadar(sbpkkAsk);
export const RadarSbpKkSignoff = makeRadar(sbpkkSignoff);
export const RadarSbpKk = SIGN_OFF ? RadarSbpKkSignoff : RadarSbpKkAsk;
