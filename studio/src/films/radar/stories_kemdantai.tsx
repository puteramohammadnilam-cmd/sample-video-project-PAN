// RADAR, Rabu 9 Dis 2026 (user pick from the 06:47 recent-news list): a 12-year-old Year 6 pupil died during a camp at Pantai
// Dantai, Kampung Lok Nunuk, Tuaran, Sabah, Selasa 8 Dis. Only official voice: a written statement by the Ketua BBP Tuaran
// (Kurong Anak Beki), via Sinar Harian 8 Dis 5.14 ptg and Borneo Post 8 Dis 1.34 ptg. Facts: research/kemdantai_facts.md.
// Fable plan review applied (9 Dis): no mission layer, no route line, no 8.05 to arrival arithmetic, no dots for pupils, no
// child or water imagery, "hilang" always attributed, the missing time goes to the unknowns (not the hero), no school type,
// no "tidak sedarkan diri", no CPR, no body handover. 9.50 (Sinar photo caption only) and 9.23 arrival left out.
// Hero: NEW FAMILY time rail (the Bomba statement as dated nodes on one vertical rail; untimed entries get a hollow node).
// Cover A (post before: B). Kit stealth 279 (victims); hero SFX paper_slide (2 posts before: stamp, decode).
import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './kemdantai/dive.json';

type LL = [number, number];
const VILLAGE: LL = [6.29746, 116.28148]; // Kampung Lok Nunuk (OSM node); the beach site itself is not pinned: KAWASAN, ANGGARAN
const OPEN = stateView('Sabah');
const LANDED = {lat: VILLAGE[0], lon: VILLAGE[1], alt: 7.0, tilt: 0, head: 0}; // HD stretch ≤1.5 at 7 km on dive4 (2.4 m)

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number) => prog(t, a, a + 0.4, ARRIVE);

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.round(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10); // diveRule
const CAMP: [number, number] = [LAND + 2.3, LAND + 2.3 + 4.4];
type Row = {time?: string; text: string; amber?: boolean};
const ROWS: Row[] = [
  {time: '8.05 PAGI', text: 'Bapa murid itu menghubungi Bomba dan melaporkan dia hilang.'},
  {text: 'Orang awam menemui murid itu di pantai.'},
  {text: 'Pasukan perubatan di lokasi mengesahkan dia meninggal dunia akibat lemas.', amber: true},
  {time: '10.15 PAGI', text: 'Operasi Bomba ditamatkan.'},
];
const RAIL0 = CAMP[1];
const ROW_AT = ROWS.reduce<number[]>((acc, r, i) => [...acc, i === 0 ? RAIL0 + 0.7 : acc[i - 1] + Math.max(2.0, wordsOf(ROWS[i - 1].text) / 3 + 0.5)], []);
const NOTE_AT = ROW_AT[ROWS.length - 1] + 1.5; // 10.15 row: 3 words
const RAIL: [number, number] = [RAIL0, NOTE_AT + 3.0]; // takziah, 8 words
const SUM_FROM = RAIL[1] + 0.2;

// ---------- closing summary ----------
export const ASK = 'Apakah yang patut disemak sebelum murid berkhemah di pantai?'; // Fable pick, user OK 9 Dis
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Murid itu disahkan meninggal dunia akibat lemas.', src: 'BOMBA TUARAN, 8 DIS'},
  ],
  unknown: ['Bilakah murid itu mula hilang?', 'Apakah kenyataan polis tentang kejadian ini?'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, CAMP, RAIL, ROW_AT, NOTE_AT, SUM_FROM, DUR};

// ---------- shared bits ----------
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const X0 = 64;
const TOP = 470;
const SRC = 'BOMBA TUARAN VIA SINAR HARIAN, BORNEO POST, 8 DIS';
const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);
const Src: React.FC<{text: string}> = ({text}) => <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 14}}>SUMBER: {text}</div>;
const Kick: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, opacity: k, marginBottom: 14}}>{children}</div>
);
const Line: React.FC<{k: number; size?: number; children: React.ReactNode}> = ({k, size = 46, children}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>{children}</div>
);
const am: React.CSSProperties = {color: AMBER};

// ---------- the camp ----------
const CampBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CAMP[0], CAMP[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP + 40}}>
        <Kick k={1}>MENURUT BOMBA TUARAN</Kick>
        <Line k={inK(t, CAMP[0] + 0.2)} size={56}>
          Murid Tahun 6 itu menyertai aktiviti perkhemahan bersama <span style={am}>18 murid lain.</span>
        </Line>
        <Src text={SRC} />
      </div>
    </div>
  );
};

// ---------- HERO: the time rail, the Bomba statement entry by entry ----------
const NODE_X = 40; // rail x inside the block
const RailBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RAIL[0], RAIL[1], 0.5, 0.35);
  if (k <= 0) return null;
  // the rail segment under entry i grows in the half second before entry i + 1 lands
  const fill = (i: number) => (i + 1 < ROW_AT.length ? prog(t, ROW_AT[i + 1] - 0.5, ROW_AT[i + 1], ARRIVE) : 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 60}}>
        <Kick k={1}>KENYATAAN BOMBA TUARAN, SELASA 8 DIS</Kick>
        <div style={{position: 'relative', marginTop: 10}}>
          {ROWS.map((r, i) => {
            const on = t >= ROW_AT[i] ? inK(t, ROW_AT[i]) : 0;
            const last = i === ROWS.length - 1;
            return (
              <div key={r.text} style={{position: 'relative', display: 'flex', gap: 30, paddingBottom: last ? 0 : 24, opacity: on, transform: `translateY(${(1 - on) * 12}px)`}}>
                {/* rail segment down to the next node: drawn once the next entry lands */}
                {!last ? <div style={{position: 'absolute', left: NODE_X - 3, top: 44, width: 6, height: `calc(100% - 44px)`, background: DIM}} /> : null}
                {!last ? <div style={{position: 'absolute', left: NODE_X - 3, top: 44, width: 6, height: `calc((100% - 44px) * ${fill(i)})`, background: AMBER}} /> : null}
                <div style={{flex: 'none', width: NODE_X * 2, display: 'flex', justifyContent: 'center', paddingTop: 10}}>
                  <div style={{width: 30, height: 30, borderRadius: 15, boxSizing: 'border-box', border: `5px solid ${r.time ? AMBER : LBL}`, background: r.time ? AMBER : 'transparent'}} />
                </div>
                <div style={{flex: 1}}>
                  {r.time ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: AMBER, marginBottom: 4}}>{r.time}</div> : null}
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: r.amber ? 46 : 42, lineHeight: 1.12, color: r.amber ? AMBER : C.ink}}>{r.text}</div>
                </div>
              </div>
            );
          })}
        </div>
        <Src text={SRC} />
        {/* PAKSI's own line, set apart from the Bomba statement */}
        <div style={{marginTop: 26, opacity: t >= NOTE_AT ? inK(t, NOTE_AT) : 0}}>
          <div style={{width: 80, height: 4, background: DIM, marginBottom: 16}} />
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: LBL}}>PAKSI mengucapkan takziah kepada keluarga murid itu.</div>
        </div>
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    {/* one scrim across both card scenes, so the map never flashes between them */}
    <Scrim k={life(p.t, CAMP[0], RAIL[1], 0.4, 0.35)} a={0.84} />
    <CampBeat t={p.t} />
    <RailBeat t={p.t} />
  </div>
);

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, CAMP[0], SUM_FROM, 30, 26); // slow orbit over the village under the cards
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const kemdantai: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 279},
  label: {series: 'RADAR', topic: 'Sabah'},
  coverCard: {
    layout: 'A',
    kicker: 'KENYATAAN BOMBA TUARAN, SELASA 8 DIS',
    big: [{w: 'MURID 12 TAHUN'}, {w: '\nMENINGGAL DUNIA', s: 'a'}, {w: '\nKETIKA BERKHEMAH', s: 'a'}, {w: '\nDI PANTAI DANTAI, TUARAN'}],
    bigSize: 70,
    sub: 'Dia berkhemah bersama 18 murid lain, kata Bomba.',
    hero: {kind: 'map', pose: {...LANDED, alt: 8.0}, marks: [{lat: VILLAGE[0], lon: VILLAGE[1], label: 'Kampung Lok Nunuk', sub: 'LOKASI ANGGARAN', side: 'left'}]},
  },
  dur: DUR,
  date: '08//DIS//2026',
  tag: 'SELASA 8 DIS',
  headSize: 52,
  head: [
    [{w: 'Murid 12 tahun meninggal dunia', s: 'a'}],
    [{w: 'ketika berkhemah di pantai', s: 'b'}],
    [{w: 'di Tuaran, Sabah.', s: 'b'}],
  ],
  brief: 'Kata Bomba, kejadian berlaku di Pantai Dantai, Kampung Lok Nunuk.',
  pill: 'KENYATAAN BOMBA TUARAN',
  sources: [
    'sinarharian.com.my (8 Dis, kenyataan BBP Tuaran)',
    'theborneopost.com (8 Dis, kenyataan BBP Tuaran)',
  ],
  barcode: ['PAKSI\\RADAR', '08.12.2026', 'TUARAN, SABAH'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CAMP[0], ...LANDED}, // village pin held on a still map
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Sabah', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'PERKHEMAHAN MURID, TUARAN'}],
  badges: [],
  pins: [{lat: VILLAGE[0], lon: VILLAGE[1], from: LAND - 0.3, to: CAMP[0] + 0.2, label: 'Kampung Lok Nunuk', sub: 'LOKASI ANGGARAN', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'SABAH', at: 0.3},
      {name: 'TUARAN', at: DIVE_FROM + 1.0},
      {name: 'KAMPUNG LOK NUNUK', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    box: {at: VILLAGE, km: 1.5, from: 0.4, to: LAND + 0.4}, // village area, on land
    until: CAMP[0],
  },
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN BBP TUARAN VIA SINAR HARIAN DAN BORNEO POST (8 DIS). LOKASI ANGGARAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: CAMP[0], sfx: 'cut', vol: 0.18},
    {at: RAIL[0], sfx: 'paper_slide', vol: 0.24},
    ...ROW_AT.map((a) => ({at: a, sfx: 'tick' as const, vol: 0.18})),
  ],
};

export const RadarKemDantai = makeRadar(kemdantai);
