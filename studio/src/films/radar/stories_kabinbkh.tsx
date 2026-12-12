// RADAR, Rabu 9 Dis 2026 (user pick): a police officer (41) and a customs officer (38), both serving at the Malaysia-Thailand
// border, among 9 held in a raid on a converted container cabin (private karaoke) near a cattle pen, Bukit Kayu Hitam,
// Kubang Pasu, Kedah, Ahad 6 Dis about 2.30 pagi. Only voice: Ketua Polis Kedah Datuk Adzli Abu Shah, sidang media IPK Kedah,
// Alor Setar, Rabu 9 Dis (Sinar 1.58 ptg, Utusan 2.44 ptg, RTM 3.10 ptg). Facts: research/kabinbkh_facts.md.
// Hero: NEW FAMILY seizure list (rows land one by one, police total stamped last, no own ratio line).
// Cover B (post before: C). Kit tactical 281 (crime); hero SFX receipt + stamp (2 posts before: lock, paper_slide).
import React from 'react';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {prog, LEAVE} from '../../lib/motion';
import {ASK, CABIN_S, CabinBeat, LEDGER_CUES, LEDGER_S, LedgerBeat, PROBE_2_AT, PROBE_S, ProbeBeat, WHO_S, WhoBeat, life, wordsOf} from './kabinbkh/Beats';
import DIVE from './kabinbkh/dive.json';

type LL = [number, number];
const BKH: LL = [6.50534, 100.42077]; // Bukit Kayu Hitam town (OSM); the cabin itself is not located: KAWASAN, ANGGARAN
const OPEN = stateView('Kedah');
const LANDED = {lat: BKH[0], lon: BKH[1], alt: 7.0, tilt: 0, head: 0};

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.round(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10); // diveRule
const CABIN = LAND + 2.3;
const WHO = CABIN + CABIN_S + 0.1;
const LEDG = WHO + WHO_S + 0.1;
const PROBE = LEDG + LEDGER_S + 0.1;
const SUM_FROM = PROBE + PROBE_S + 0.2;

// ---------- closing summary ----------
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Kata polis, kesemua 9 orang positif dadah dalam ujian saringan air kencing.', src: 'POLIS KEDAH, 9 DIS'}],
  unknown: ['Adakah dua pegawai itu masih bertugas sementara siasatan berjalan?'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, CABIN, WHO, LEDG, PROBE, SUM_FROM, DUR};

const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Scrim k={life(p.t, CABIN, SUM_FROM, 0.4, 0.35)} a={0.84} />
    <CabinBeat t={p.t} a={CABIN} />
    <WhoBeat t={p.t} a={WHO} />
    <LedgerBeat t={p.t} a={LEDG} />
    <ProbeBeat t={p.t} a={PROBE} />
  </div>
);

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, CABIN, SUM_FROM, 30, 26);
const ORBIT_END = ORBIT[ORBIT.length - 1];
const SITE = {lat: BKH[0], lon: BKH[1], label: 'Bukit Kayu Hitam', sub: 'KAWASAN SEMPADAN, ANGGARAN', side: 'left' as const};

export const kabinbkh: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 281},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'POLIS KEDAH, SIDANG MEDIA 9 DIS',
    big: [{w: 'PEGAWAI POLIS'}, {w: '\nDAN KASTAM', s: 'a'}, {w: '\nANTARA 9 DITAHAN'}, {w: '\nDI KABIN KARAOKE', s: 'a'}, {w: '\nBUKIT KAYU HITAM'}],
    bigSize: 66,
    sub: 'Kedua-duanya bertugas di kawasan sempadan, kata polis.',
    hero: {kind: 'image', src: 'radar/kabinbkh/adzli_solo_utusan.jpg', w: 860, top: 830, tag: {text: 'KETUA POLIS KEDAH, 9 DIS. FOTO: UTUSAN', x: 110, y: 860}},
  },
  dur: DUR,
  date: '06//DIS//2026',
  tag: 'SERBUAN AHAD 6 DIS, SIDANG MEDIA 9 DIS',
  headSize: 52,
  head: [
    [{w: 'Pegawai polis dan kastam', s: 'a'}],
    [{w: 'antara 9 ditahan di kabin karaoke', s: 'b'}],
    [{w: 'di Bukit Kayu Hitam, Kedah.', s: 'b'}],
  ],
  brief: 'Kes disiasat di bawah Seksyen 39B Akta Dadah Berbahaya 1952, kata polis.',
  pill: 'POLIS KEDAH',
  sources: [
    'sinarharian.com.my (9 Dis, Ketua Polis Kedah)',
    'utusan.com.my (9 Dis, Ketua Polis Kedah)',
    'berita.rtm.gov.my (9 Dis, Ketua Polis Kedah)',
  ],
  barcode: ['PAKSI\\RADAR', '09.12.2026', 'BUKIT KAYU HITAM, KEDAH'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CABIN, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Kedah', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'SERBUAN POLIS, BUKIT KAYU HITAM'}],
  badges: [],
  pins: [{...SITE, from: LAND - 0.3, to: CABIN + 0.2, tone: 'amber'}],
  locator: {
    ladder: [
      {name: 'KEDAH', at: 0.3},
      {name: 'KUBANG PASU', at: DIVE_FROM + 1.0},
      {name: 'BUKIT KAYU HITAM', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    box: {at: BKH, km: 1.5, from: 0.4, to: LAND + 0.4},
    until: CABIN,
  },
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KETUA POLIS KEDAH VIA SINAR HARIAN, UTUSAN, RTM (9 DIS). FOTO: UTUSAN. LOKASI ANGGARAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: CABIN, sfx: 'cut', vol: 0.18},
    {at: WHO + 4.2, sfx: 'pin', vol: 0.2},
    ...LEDGER_CUES(LEDG),
    {at: PROBE, sfx: 'cut', vol: 0.18},
    {at: PROBE + PROBE_2_AT, sfx: 'tick', vol: 0.18},
  ],
};

export const RadarKabinBkh = makeRadar(kabinbkh);
