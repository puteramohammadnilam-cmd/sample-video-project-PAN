// RADAR, 11 Nov 2026: 1,180 schools in six states (Kelantan, Terengganu, Pahang, Kedah, Sabah, Sarawak) still have no fibre
// internet, 22% of 5,362; Sarawak 759 (52% of its schools) because of its size and the logistics of the interior. Deputy Education
// Minister Wong Kah Woh in the Dewan Rakyat, Wed 11 Nov, answering Nurul Amin Hamid (PN-Padang Terap). The schools use wireless
// broadband or satellite; no target date for fibre was given. Facts: research/radar_fibre_facts.md.
// No single site, so no dive and no mission layer (as stories_hujan). Open: whole Malaysia with the six states lit, then the four
// peninsula states with seals and counts, then Sarawak and Sabah, then Wong's own words (Parlimen feed, RTM) with word-timed subs.
// Summary: known. Cover C. Kit: stealth (policy).
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {statePatch} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

type LL = [number, number];
const MY = MY_VIEW;
const PEN = {lat: 5.3, lon: 102.0, alt: 3000, tilt: 0, head: 0}; // ~140 px/deg: Kedah top at y 460, Pahang south at y 1020
const BOR = {lat: 5.0, lon: 114.45, alt: 5300, tilt: 0, head: 0}; // ~95 px/deg: Sarawak's west tip to Sabah's east coast in x 80 to 1000
const HOP = {lat: 5.6, lon: 108.2, alt: 6400, tilt: 0, head: 0}; // the pan to Borneo climbs, so it reads as a hop, not a smear

// Every camera segment runs ≥ 2 s (slow-camera rule); the holds are slow drifts, which the calm rule counts as still.
const MOVE1: [number, number] = [2.2, 4.6];
const PAN: [number, number] = [7.2, 11.3]; // peninsula hold 4.6 to 7.2: four seals, four chips (8 words); each hop leg ≥ 2 s
const CLIP_AT = 13.9; // Borneo hold 11.3 to 13.9: two seals, two chips
const CLIP_LEN = 5.6; // set from the cut file (public/radar/fibre/wong.mp4)
const SUM_FROM = CLIP_AT + CLIP_LEN + 0.1;

const ASK = 'Bila patut 1,180 sekolah ini dapat fiber?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Sekolah ini guna internet tanpa wayar atau satelit.', src: 'WONG KAH WOH, DEWAN RAKYAT 11 NOV'}],
  unknown: ['Tarikh sasaran fiber untuk sekolah ini.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 1.0; // the question stays ≥ 6 s after it finishes typing (reading-time rule)
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ORBIT-style label: white name box over a yellow note, with a dashed leader to the land it names.
// tier sizes the chip by its count, so 759 outweighs 181 and 177, which outweigh 45, 14 and 4.
type Tier = 1 | 2 | 3;
const NAME_PX: Record<Tier, number> = {1: 26, 2: 28, 3: 34};
const NOTE_PX: Record<Tier, number> = {1: 24, 2: 30, 3: 42};
const Chip: React.FC<{name: string; note: string; tier: Tier}> = ({name, note, tier}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: NAME_PX[tier], letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: NOTE_PX[tier], padding: '3px 10px'}}>{note}</div>
  </div>
);
type Label = {name: string; note: string; at: LL; x: number; y: number; t0: number; tier: Tier; sub?: string};
const Labels: React.FC<OverlayProps & {items: Label[]; from: number; to: number; head: string}> = ({t, proj, cover, items, from, to, head}) => {
  const k = life(t, from, to) * (1 - cover);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, top: 392, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,0.86)', padding: '8px 14px', ...rise(prog(s, 0.1, 0.4, ARRIVE), 8)}}>
        <span style={{width: 18, height: 18, borderRadius: 9, background: AMBER}} />
        <span style={{...kick, color: INK, fontSize: 24}}>{head}</span>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {items.map((it) => {
          const p = proj(it.at[0], it.at[1]);
          const a = prog(s, it.t0, it.t0 + 0.4, ARRIVE);
          return (
            <g key={it.name} opacity={a}>
              <line x1={it.x + 20} y1={it.y + 22} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
              <circle cx={p.x} cy={p.y} r={6} fill="#fff" />
            </g>
          );
        })}
      </svg>
      {items.map((it) => (
        <div key={it.name} style={{position: 'absolute', left: it.x, top: it.y, ...rise(prog(s, it.t0, it.t0 + 0.4, ARRIVE), 10)}}>
          <Chip name={it.name} note={it.note} tier={it.tier} />
          {it.sub ? <div style={{marginTop: 6, background: 'rgba(5,5,5,0.86)', padding: '4px 10px', fontFamily: SANS, fontWeight: 700, fontSize: 30, color: INK, ...rise(prog(s, it.t0 + 0.5, it.t0 + 0.9, ARRIVE), 6)}}>{it.sub}</div> : null}
        </div>
      ))}
    </div>
  );
};

const PEN_LABELS: Label[] = [
  {name: 'KEDAH', note: '14 SEKOLAH', at: [5.95, 100.7], x: 112, y: 650, t0: 0.5, tier: 1},
  {name: 'KELANTAN', note: '45 SEKOLAH', at: [5.25, 102.0], x: 430, y: 470, t0: 0.8, tier: 1},
  {name: 'TERENGGANU', note: '4 SEKOLAH', at: [4.95, 103.0], x: 760, y: 580, t0: 1.1, tier: 1},
  {name: 'PAHANG', note: '181 SEKOLAH', at: [3.7, 102.6], x: 700, y: 830, t0: 1.4, tier: 2},
];
const BOR_LABELS: Label[] = [
  {name: 'SARAWAK', note: '759 SEKOLAH', at: [2.9, 113.3], x: 112, y: 480, t0: 0.5, tier: 3, sub: 'Itu 52% sekolah di Sarawak.'},
  {name: 'SABAH', note: '177 SEKOLAH', at: [5.6, 116.5], x: 500, y: 452, t0: 1.0, tier: 2},
];

// six states on the whole-Malaysia opening: one tag per region, so the viewer sees where the 1,180 are before the counts
const Regions: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, 0.9, MOVE1[0] + 0.3) * (1 - cover);
  if (k <= 0) return null;
  const tags: {txt: string; at: LL}[] = [
    {txt: '4 NEGERI', at: [7.4, 101.6]},
    {txt: 'SABAH, SARAWAK', at: [6.6, 113.4]},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {tags.map((g) => {
        const p = proj(g.at[0], g.at[1]);
        return (
          <div key={g.txt} style={{position: 'absolute', left: p.x - 150, width: 300, top: p.y - 16, textAlign: 'center'}}>
            <span style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '3px 10px'}}>{g.txt}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Wong's own words: RTM's Dewan Rakyat feed, word-timed (Whisper on the cut file) ----------
type W = [string, number, boolean?];
const SUBS: W[][] = [
  [['Ekoran', 0.35], ['faktor', 0.7], ['keluasan', 1.1, true], ['geografi', 1.58, true]],
  [['dan', 2.16], ['juga', 2.38], ['cabaran', 2.58], ['logistik', 2.98, true]],
  [['kawasan', 3.99], ['pedalaman.', 4.5, true]], // he says "berdalaman" (captions and Whisper agree); Bernama prints "pedalaman"
];
const Subs: React.FC<{lines: W[][]; ct: number}> = ({lines, ct}) => {
  const line = lines.filter((l) => ct >= l[0][1] - 0.08).pop();
  if (!line) return null;
  return (
    <>
      {line.map(([w, at, hl], i) => (
        <span key={w + at} style={{opacity: ct >= at - 0.05 ? 1 : 0.55, color: hl && ct >= at - 0.05 ? AMBER : INK}}>
          {w}
          {i < line.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};
const CARD_Y = 536;
const CARD_H = 460;
const Clip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLIP_AT, CLIP_AT + CLIP_LEN, 0.25, 0.25);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: CARD_Y - 92, width: 818, opacity: k}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: INK}}>
          Kenapa <span style={{color: AMBER}}>Sarawak</span> paling banyak?
        </div>
        <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>DEWAN RAKYAT, 11 NOV. VIDEO: SIARAN PARLIMEN, RTM</div>
      </div>
      <div style={{position: 'absolute', left: 112, top: CARD_Y, width: 818, height: CARD_H, opacity: k, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        <Sequence from={Math.round(CLIP_AT * FPS)} durationInFrames={Math.round(CLIP_LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/fibre/wong.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.3)', transformOrigin: '50% 30%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs lines={SUBS} ct={t - CLIP_AT} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>WONG KAH WOH, TIMBALAN MENTERI PENDIDIKAN</div>
      </div>
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={MOVE1[0]} />
    <Regions {...p} />
    <Labels {...p} items={PEN_LABELS} from={MOVE1[1]} to={PAN[0] + 0.2} head="SEKOLAH BELUM ADA FIBER" />
    <Labels {...p} items={BOR_LABELS} from={PAN[1] - 0.2} to={CLIP_AT + 0.2} head="SEKOLAH BELUM ADA FIBER" />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => <Clip t={t} />;

const PEN_PATCH = {tex: 'hujan9nov/east_z9.jpg', box: [99.2, 0.9, 107.4, 8.0] as [number, number, number, number], maskA: 'fibre/pen_mask.png', maskB: 'hujan9nov/east_states.png', show: 'pen_show'};
// both Borneo textures overlap, so each one carries a mask of BOTH states (the later one would hide the other's fill)
const SAR_PATCH = {...statePatch('Sarawak'), maskA: 'fibre/sar_both.png', show: 'bor_show'};
const SAB_PATCH = {...statePatch('Sabah'), maskA: 'fibre/sab_both.png', show: 'bor_show'};
const lit = 0.85;

export const fibre: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 134},
  label: {series: 'RADAR', topic: 'Sekolah'},
  coverCard: {
    layout: 'C',
    kicker: 'DEWAN RAKYAT, 11 NOV',
    big: [{w: '1,180', s: 'a'}, {w: 'SEKOLAH TANPA FIBER', s: 'b'}],
    bigSize: 118,
    sub: 'Di 6 negeri. Sarawak paling banyak, 759 sekolah.',
    hero: {kind: 'map', pose: {...MY, lat: 4.6, lon: 109.5, alt: 9600}, hl: {'seasia_fibre.png': 0.95}},
  },
  dur: DUR,
  date: '11//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: '1,180 sekolah di 6 negeri', s: 'b'}],
    [{w: 'belum ada internet fiber,', s: 'a'}],
    [{w: 'kata Timbalan Menteri Pendidikan.', s: 'b'}],
  ],
  brief: 'Sarawak paling banyak, 759 sekolah.',
  pill: 'DEWAN RAKYAT',
  sources: ['youtu.be/tEHhaQkxDh0 (Dewan Rakyat, 11 Nov)', 'freemalaysiatoday.com (Bernama, 11 Nov)', 'berita.rtm.gov.my (11 Nov, 1.26 ptg)'],
  barcode: ['PAKSI\\RADAR', '11.11.2026', 'SEKOLAH, 6 NEGERI'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_fibre.png'}, PEN_PATCH, SAR_PATCH, SAB_PATCH],
  hl: {
    'seasia_fibre.png': (t) => 0.95 * prog(t, 0.6, 1.4, ARRIVE),
    // out early in the hop: its dark sea showed as a box over seasia.jpg mid-hop (seasia passes mapRule there)
    pen_show: (t) => prog(t, MOVE1[1] - 0.5, MOVE1[1], ARRIVE) * (1 - prog(t, PAN[0] + 0.3, PAN[0] + 1.1, LEAVE)),
    'fibre/pen_mask.png': () => lit,
    'hujan9nov/east_states.png': () => 0.3,
    bor_show: (t) => prog(t, PAN[1] - 0.5, PAN[1], ARRIVE),
    'fibre/sar_both.png': () => lit,
    'fibre/sab_both.png': () => lit,
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE1[0], ...MY},
    {t: MOVE1[1], ...PEN},
    {t: PAN[0], ...PEN, lat: PEN.lat + 0.05, alt: PEN.alt * 0.94},
    {t: (PAN[0] + PAN[1]) / 2, ...HOP},
    {t: PAN[1], ...BOR},
    {t: CLIP_AT, ...BOR, lon: BOR.lon + 0.1, alt: BOR.alt * 0.95},
    {t: DUR, ...BOR, lon: BOR.lon + 0.45, alt: BOR.alt * 0.8},
  ],
  seals: [
    {place: 'Kedah', from: MOVE1[1], to: MOVE1[1] + 2.6, lat: 5.95, lon: 100.7, size: 110},
    {place: 'Kelantan', from: MOVE1[1], to: MOVE1[1] + 2.6, lat: 5.25, lon: 102.0, size: 110},
    {place: 'Terengganu', from: MOVE1[1], to: MOVE1[1] + 2.6, lat: 4.95, lon: 103.0, size: 110},
    {place: 'Pahang', from: MOVE1[1], to: MOVE1[1] + 2.6, lat: 3.7, lon: 102.6, size: 110},
    {place: 'Sarawak', from: PAN[1], to: PAN[1] + 2.6, lat: 2.2, lon: 112.6, size: 150},
    {place: 'Sabah', from: PAN[1], to: PAN[1] + 2.6, lat: 5.25, lon: 117.4, size: 150},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SIARAN DEWAN RAKYAT 11 NOV (PARLIMEN MALAYSIA, RTM), BERNAMA, FMT, RTM. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: 0.95, sfx: 'tick', vol: 0.26},
    {at: MOVE1[0] + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: MOVE1[1], sfx: 'ping', vol: 0.3},
    ...PEN_LABELS.map((l) => ({at: MOVE1[1] + l.t0, sfx: 'tick', vol: 0.26})),
    {at: PAN[0] + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: PAN[1], sfx: 'ping', vol: 0.3},
    ...BOR_LABELS.map((l) => ({at: PAN[1] - 0.2 + l.t0, sfx: 'tick', vol: 0.26})),
    {at: CLIP_AT, sfx: 'cut', vol: 0.28},
  ],
};

export const RadarFibre = makeRadar(fibre);
