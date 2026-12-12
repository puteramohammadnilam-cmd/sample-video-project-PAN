// RADAR, Sun 22 Nov 2026: Hospital Ampang (public, KKM), emergency department Zon Kuning. JKNS statement Sat 21 Nov (Harian Metro 5.37 pm):
// up to 25 percent more patients than the daily average, congestion and slower admission to wards; JKNS tightens admission and discharge flow,
// discharge lounge, manpower. No counts, no wait time, no bed number, no advice to patients in the reported statement.
// Facts: research/radar_ampang_facts.md (VERIFIED body read). Spec: research/plan_22nov_batch.md section 2 + advisor FIX (binding):
// ratio 4 to 5 not 100 to 125, one ZON KUNING plate only, ILUSTRASI floor, two empty slots for what JKNS did not say, national 8 h line with
// "Angka Hospital Ampang tidak diumumkan" and its month, minister's HTAR remark DROPPED (weekday conflict in The Star, no second source).
// Open: whole Selangor orbit seal, one dive to Hospital Ampang (ampang dive, mission calm). Hero: lanes. Real artifact: Harian Metro screenshot.
// Kit stealth 212, cover C. Hero sound g_hit_case (stealth hit, outside the seed's own picks) at the stalled arrow.
import React from 'react';
import {Story, OverlayProps, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {TextBeat, TextBeats, readS, wordsOf} from './sbpkk/Beats';
import {HERO_S, L_AT, Lanes, S_AT, SHOT_S, ShotCard} from './ampang/Scenes';
import DIVE from './ampang/dive.json';

/** The closing question: ONE constant (user OK pending). */
export const ASK = 'Bila patut KKM umum masa menunggu katil di Hospital Ampang?';

export const L = {
  m1: 'JKNS: aliran kemasukan dan discaj diperkukuh, ruang menunggu discaj ditambah baik.',
  n1: '28 daripada 39 hospital besar, purata tunggu katil bawah 8 jam.',
  n2: 'Angka Hospital Ampang tidak diumumkan.',
  known1: 'Sehingga 25 peratus lebih pesakit di Zon Kuning, kata JKNS.',
  known2: 'JKNS perkukuh aliran kemasukan dan discaj.',
  unk1: 'Berapa jam menunggu? Tidak dinyatakan JKNS.',
  unk2: 'Berapa katil? Tidak dinyatakan JKNS.',
};

const OPEN = stateView('Selangor');
const HOSP: [number, number] = [3.12811, 101.76395];
const LANDED = {lat: HOSP[0], lon: HOSP[1], alt: 86, tilt: 0, head: 0};

const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + 2.45;
const HERO_FROM = LAND + 1.55;
const HERO_END = HERO_FROM + HERO_S;
const SHOT_FROM = HERO_END - 0.25; // the screenshot rises while the lanes fade (no blank frame)
const MEAS_A = SHOT_FROM + SHOT_S;
const MEAS_B = MEAS_A + readS(wordsOf(L.m1)) - 0.05;
const NAT_A = MEAS_B;
const NAT_B = NAT_A + readS(wordsOf(L.n1)) + readS(wordsOf(L.n2)) + 0.1;
const SUM_FROM = NAT_B;

const amber = (s: string) => <span style={{color: '#FFB000'}}>{s}</span>;
const src = (s: string) => <div style={{fontFamily: 'Menlo, monospace', fontWeight: 600, fontSize: 22, letterSpacing: 1, color: '#A9A8A2', marginTop: 8}}>{s}</div>;
const BEATS: TextBeat[] = [
  {
    a: MEAS_A,
    b: MEAS_B,
    kicker: 'LANGKAH JKNS',
    paras: [{at: 0.05, node: <>JKNS: {amber('aliran kemasukan dan discaj')} diperkukuh, {amber('ruang menunggu discaj')} ditambah baik.{src('HARIAN METRO, 21 NOV')}</>}],
  },
  {
    a: NAT_A,
    b: NAT_B,
    kicker: 'JAWAPAN DEWAN RAKYAT, DATA JUN 2026',
    paras: [
      {at: 0.05, node: <>{amber('28 daripada 39')} hospital besar, purata tunggu katil bawah 8 jam.{src('THE STAR, 27 OKT')}</>},
      {at: readS(wordsOf(L.n1)) - 0.3, node: <>{amber('Angka Hospital Ampang')} tidak diumumkan.</>},
    ],
  },
];

const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: L.known1, src: 'HARIAN METRO, 21 NOV'},
  ],
  unknown: [L.unk1, L.unk2],
  head: 'KATA JKNS',
};
const SUM_WORDS = wordsOf(L.known1, L.unk1, L.unk2, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

const Top: React.FC<OverlayProps> = ({t}) => {
  const heroK = t < HERO_END + 0.05 ? 1 : 0;
  const shotK = life(t, SHOT_FROM, MEAS_A, 0.35, 0.3);
  return (
    <>
      {/* lanes and screenshot: heavy scrim; text beats: lighter scrim and a block shade behind the text only */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: life(t, HERO_FROM - 0.3, MEAS_A, 0.4, 0.5)}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 520, background: 'linear-gradient(180deg, rgba(5,5,5,0.78) 0px, rgba(5,5,5,0.5) 300px, rgba(5,5,5,0) 520px)', opacity: life(t, SUM_FROM - 0.4, 999, 0.5, 0.01)}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.3)', opacity: life(t, MEAS_A - 0.5, SUM_FROM, 0.5, 0.35)}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, height: 700, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0.8) 70px, rgba(5,5,5,0.8) 620px, rgba(5,5,5,0) 700px)', opacity: life(t, MEAS_A - 0.3, SUM_FROM, 0.5, 0.35)}} />
      {heroK > 0 ? <Lanes T={t - HERO_FROM} /> : null}
      {shotK > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: shotK}}>
          <ShotCard s={t - SHOT_FROM} />
        </div>
      ) : null}
      <TextBeats t={t} beats={BEATS} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const TIP = orbit(LANDED, HERO_FROM, MEAS_A, -12, 30);
const ROUND = orbit(TIP[TIP.length - 1], MEAS_A, SUM_FROM, 18, 36);
const ROUND_END = ROUND[ROUND.length - 1];

export const ampang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 212},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'C',
    kicker: 'HOSPITAL AMPANG, SABTU 21 NOV',
    big: [{w: 'SEHINGGA 25%'}, {w: 'LEBIH PESAKIT', s: 'a'}],
    bigSize: 112,
    sub: 'Zon Kuning, jabatan kecemasan. Tunggu katil wad lama.',
    hero: {
      kind: 'map',
      pose: {lat: HOSP[0], lon: HOSP[1], alt: 520, tilt: 0, head: 0},
      hl: Object.fromEntries(PATCHES.filter((p) => p.maskA).map((p) => [p.maskA as string, 0.35])),
      marks: [{lat: HOSP[0], lon: HOSP[1], label: 'Hospital Ampang', side: 'right'}],
    },
  },
  dur: DUR,
  date: '22//NOV//2026',
  tag: 'KESESAKAN WAD',
  headSize: 52,
  head: [
    [{w: 'Hospital Ampang:', s: 'a'}],
    [{w: 'sehingga 25% lebih pesakit', s: 'b'}],
    [{w: 'di Zon Kuning.', s: 'b'}],
  ],
  brief: '',
  pill: 'JKNS',
  sources: [
    'hmetro.com.my (21 Nov, 5.37 ptg): kenyataan JKNS',
    'thestar.com.my (27 Okt): jawapan Dewan Rakyat',
  ],
  barcode: ['PAKSI\\RADAR', '22.11.2026', 'AMPANG'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: [LANDED.lat, LANDED.lon], land: LAND, area: 'AMPANG', place: 'HOSPITAL AMPANG', region: 'SELANGOR', time: 'KENYATAAN JKNS 21 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 10, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.8, style: 'orbit', tag: 'KESESAKAN, SABTU 21 NOV'}],
  badges: [],
  pins: [{lat: HOSP[0], lon: HOSP[1], from: LAND + 0.05, to: HERO_FROM + 0.4, label: 'Hospital Ampang', sub: 'Selangor', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'AMPANG', at: DIVE_FROM + 1.2},
    ],
    anchors: [],
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JKNS VIA HARIAN METRO (21 NOV), THE STAR (27 OKT). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + L_AT.blocks[0], sfx: 'tick', vol: 0.16},
    {at: HERO_FROM + L_AT.blocks[3], sfx: 'tick', vol: 0.16},
    {at: HERO_FROM + L_AT.fifth, sfx: 'tick', vol: 0.22},
    {at: HERO_FROM + L_AT.stall, sfx: 'g_hit_case', vol: 0.3},
    {at: SHOT_FROM, sfx: 'cut', vol: 0.24},
    {at: SHOT_FROM + S_AT.mark, sfx: 'tick', vol: 0.2},
    {at: MEAS_A, sfx: 'cut', vol: 0.22},
    {at: NAT_A, sfx: 'cut', vol: 0.2},
  ],
};

export const RadarAmpang = makeRadar(ampang);
