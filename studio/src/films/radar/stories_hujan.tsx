// RADAR, 8 Nov 2026 (for ~22:45): MetMalaysia continuous-rain warning, alert level (Amaran Hujan Berterusan, Waspada), issued
// 4.30 pm Sun 8 Nov: Kelantan (9 districts, all but Gua Musang), all of Terengganu and Pahang (Kuantan, Pekan, Rompin) until Wed
// 11 Nov; Sabah (Kudat; Sandakan: Paitan, Telupid, Labuk & Sugut, Sandakan, Kinabatangan) Mon 9 to Wed 11 Nov. Criteria page:
// Waspada under 150 mm in 24 h (low ground may flood), Buruk over 150 mm, Bahaya over 250 mm. Facts: research/radar_hujan9nov_facts.md.
// No single site, so no dive and no mission layer (as stories_scamsarawak). Open: whole Malaysia with the warned districts lit,
// then the east coast, then Sabah, each with its seals. Hero: the three levels on a true-scale 24-hour gauge, under the real
// warning page (met.gov.my screenshot, Jata Negara cropped off). Summary: known. Cover A. Kit: tactical.
import React from 'react';
import {Img, staticFile} from 'remotion';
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
const EAST = {lat: 4.6, lon: 103.35, alt: 2600, tilt: 0, head: 0};
const SAB = {lat: 6.2, lon: 117.45, alt: 1750, tilt: 0, head: 0};
const HOP = {lat: 6.0, lon: 110.4, alt: 6200, tilt: 0, head: 0}; // the pan to Sabah climbs, so it reads as a hop, not a smear

// Every camera segment runs ≥ 2 s (slow-camera rule); the holds are slow drifts, which the calm rule counts as still.
const MOVE1: [number, number] = [2.2, 4.65];
const EAST_TO = 9.0; // east-coast drift: seals 4.6 to 7.4, three labels (14 words) to 9.2
const PAN: [number, number] = [9.0, 13.0];
const SAB_TO = 15.6; // Sabah drift: seal 13.0 to 15.6, label from 12.2 (8 words)
const GAUGE_AT = 15.6;
const GAUGE_S = 6.4; // the closing line (9 words) is up for 3.2 s
const SUM_FROM = GAUGE_AT + GAUGE_S;

const ASK = 'Siapa patut pastikan penduduk kawasan rendah bersedia?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Hujan dijangka hingga Rabu, 11 Nov.', src: 'METMALAYSIA, AHAD 4.30 PTG'}],
  unknown: ['Sama ada naik ke tahap buruk.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ORBIT-style label: white name box over a yellow note, with a dashed leader to the land it names
const Chip: React.FC<{name: string; note: string}> = ({name, note}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '3px 10px'}}>{note}</div>
  </div>
);
type Label = {name: string; note: string; at: LL; x: number; y: number; t0: number};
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
              <line x1={it.x} y1={it.y + 22} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" />
              <circle cx={p.x} cy={p.y} r={6} fill="#fff" />
            </g>
          );
        })}
      </svg>
      {items.map((it) => (
        <div key={it.name} style={{position: 'absolute', left: it.x, top: it.y, ...rise(prog(s, it.t0, it.t0 + 0.4, ARRIVE), 10)}}>
          <Chip name={it.name} note={it.note} />
        </div>
      ))}
    </div>
  );
};

const EAST_LABELS: Label[] = [
  {name: 'KELANTAN', note: '9 JAJAHAN', at: [5.75, 102.35], x: 640, y: 500, t0: 0.6},
  {name: 'TERENGGANU', note: 'SELURUH NEGERI', at: [5.0, 103.05], x: 660, y: 660, t0: 1.1},
  {name: 'PAHANG', note: 'KUANTAN, PEKAN, ROMPIN', at: [3.6, 103.25], x: 640, y: 810, t0: 1.6},
];
const SAB_LABELS: Label[] = [{name: 'SABAH', note: 'KUDAT DAN SANDAKAN', at: [6.35, 117.45], x: 112, y: 500, t0: 0.6}];

// the two regions on the whole-Malaysia opening
const Regions: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, 0.9, MOVE1[0] + 0.3) * (1 - cover);
  if (k <= 0) return null;
  const tags: {txt: string; at: LL}[] = [
    {txt: 'PANTAI TIMUR', at: [4.3, 104.4]},
    {txt: 'SABAH', at: [7.75, 117.2]},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {tags.map((g) => {
        const p = proj(g.at[0], g.at[1]);
        return (
          <div key={g.txt} style={{position: 'absolute', left: p.x - 120, width: 240, top: p.y - 16, textAlign: 'center'}}>
            <span style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '3px 10px'}}>{g.txt}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- hero: MetMalaysia's three levels on a true-scale 24-hour bar, under the real warning page ----------
const DOC_Y = 492;
const DOC_W = W0;
const DOC_SC = DOC_W / 693; // met_card.png (693 x 151): the page's title and issue line, re-set from the screenshot crop
const DOC_H = Math.round(151 * DOC_SC);
const DOC_MARK = {left: 299, top: 86, width: 361, height: 39}; // "4:30 petang, 8 November 2026", card pixels
const BAR_Y = 800;
const BAR_H = 66;
const MM_MAX = 300;
const xMm = (mm: number) => X0 + (mm / MM_MAX) * W0;
const BANDS = [
  {name: 'WASPADA', lo: 0, hi: 150, now: true},
  {name: 'BURUK', lo: 150, hi: 250},
  {name: 'BAHAYA', lo: 250, hi: MM_MAX},
];
const GaugeScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, GAUGE_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - GAUGE_AT;
  const fill = prog(s, 1.6, 2.6, ARRIVE);
  const lines = prog(s, 1.0, 1.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: DOC_Y, width: DOC_W, height: DOC_H, overflow: 'hidden', borderRadius: 4, background: '#fff', boxShadow: '0 14px 30px rgba(0,0,0,0.5)', ...rise(prog(s, 0.2, 0.6, ARRIVE), 14)}}>
        <Img src={staticFile('radar/hujan9nov/met_card.png')} style={{width: DOC_W, height: DOC_H, display: 'block'}} />
        <div style={{position: 'absolute', left: DOC_MARK.left * DOC_SC, top: DOC_MARK.top * DOC_SC, height: DOC_MARK.height * DOC_SC, width: DOC_MARK.width * DOC_SC * prog(s, 0.8, 1.3, ARRIVE), background: 'rgba(255,176,0,0.45)', mixBlendMode: 'multiply'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: DOC_Y + DOC_H + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.5, 0.8)}}>TANGKAPAN SKRIN MET.GOV.MY</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {BANDS.map((b) => (
          <rect key={b.name} x={xMm(b.lo)} y={BAR_Y} width={xMm(b.hi) - xMm(b.lo)} height={BAR_H} fill={DIM} fillOpacity={0.5} stroke={LBL} strokeWidth={2} opacity={lines} />
        ))}
        <rect x={xMm(0) + 2} y={BAR_Y + 2} width={(xMm(150) - xMm(0) - 4) * fill} height={BAR_H - 4} fill={AMBER} />
        <path d={`M${xMm(MM_MAX) + 6} ${BAR_Y + 10} l20 ${BAR_H / 2 - 10} l-20 ${BAR_H / 2 - 10} Z`} fill={LBL} opacity={lines} />
        {[150, 250].map((mm) => (
          <line key={mm} x1={xMm(mm)} y1={BAR_Y - 8} x2={xMm(mm)} y2={BAR_Y + BAR_H + 8} stroke={INK} strokeWidth={4} opacity={lines} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: X0 + 18, top: BAR_Y + 18, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: '#050505', opacity: prog(s, 2.4, 2.7)}}>SEKARANG</div>
      {[150, 250].map((mm) => (
        <div key={mm} style={{position: 'absolute', left: xMm(mm) - 70, width: 140, top: BAR_Y + BAR_H + 12, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, color: INK, opacity: lines}}>{mm} mm</div>
      ))}
      <div style={{position: 'absolute', left: X0, top: BAR_Y + BAR_H + 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: lines}}>HUJAN 24 JAM</div>
      {BANDS.map((b, i) => (
        <div key={b.name} style={{position: 'absolute', left: (xMm(b.lo) + xMm(b.hi)) / 2 - 150, width: 300, top: BAR_Y - (b.now ? 62 : 52), textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: b.now ? 46 : 36, lineHeight: 1, color: b.now ? AMBER : LBL, ...rise(prog(s, 1.3 + i * 0.25, 1.7 + i * 0.25, ARRIVE), 8)}}>{b.name}</div>
      ))}
      <div style={{position: 'absolute', left: X0, top: BAR_Y + BAR_H + 60, width: W0, ...said(36), ...rise(prog(s, 3.2, 3.6, ARRIVE), 10)}}>
        Kawasan rendah boleh banjir. Pantau <span style={{color: AMBER}}>myCuaca</span> atau talian <span style={{color: AMBER}}>1-300-22-1638</span>.
      </div>
    </div>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={MOVE1[0]} />
    <Regions {...p} />
    <Labels {...p} items={EAST_LABELS} from={MOVE1[1]} to={PAN[0] + 0.2} head="HINGGA RABU, 11 NOV" />
    <Labels {...p} items={SAB_LABELS} from={PAN[1] - 0.8} to={GAUGE_AT} head="MULA ISNIN, HINGGA RABU" />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, GAUGE_AT, SUM_FROM)} />
    <GaugeScene t={t} />
  </>
);

const EAST_PATCH = {tex: 'hujan9nov/east_z9.jpg', box: [99.2, 0.9, 107.4, 8.0] as [number, number, number, number], maskA: 'hujan9nov/east_mask.png', maskB: 'hujan9nov/east_states.png', show: 'east_show'};
const SAB_PATCH = {...statePatch('Sabah'), maskA: 'states/hujan9nov_sabah_mask.png', maskB: 'states/sabah_mask.png', show: 'sab_show'};
const lit = 0.85;

export const hujan: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 128},
  label: {series: 'RADAR', topic: 'Cuaca'},
  coverCard: {
    layout: 'A',
    kicker: 'AMARAN HUJAN BERTERUSAN, METMALAYSIA',
    big: [{w: 'HUJAN', s: 'b'}, {w: 'SAMPAI RABU', s: 'a'}],
    sub: 'Kelantan, Terengganu, Pahang dan Sabah. Tahap waspada.',
    hero: {kind: 'map', pose: {...MY, lat: 5.0, lon: 109.6, alt: 8200}, hl: {'seasia_hujan9nov.png': 0.95}},
  },
  dur: DUR,
  date: '08//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Hujan berterusan dijangka', s: 'b'}],
    [{w: 'sampai Rabu di 4 negeri,', s: 'a'}],
    [{w: 'kata MetMalaysia.', s: 'b'}],
  ],
  brief: 'Amaran tahap waspada, dikeluarkan Ahad 4.30 petang.',
  pill: 'METMALAYSIA',
  sources: ['met.gov.my (amaran 8 Nov, 4.30 ptg)', 'met.gov.my/ramalan/hujan-lebat (kriteria)', 'utusan.com.my (8 Nov, 5.32 ptg)', 'kosmo.com.my (8 Nov, 5.15 ptg)'],
  barcode: ['PAKSI\\RADAR', '08.11.2026', 'PANTAI TIMUR, SABAH'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_hujan9nov.png'}, EAST_PATCH, SAB_PATCH],
  hl: {
    'seasia_hujan9nov.png': (t) => 0.95 * prog(t, 0.6, 1.4, ARRIVE),
    east_show: (t) => prog(t, MOVE1[1] - 0.5, MOVE1[1], ARRIVE) * (1 - prog(t, PAN[1], PAN[1] + 0.5, LEAVE)),
    'hujan9nov/east_mask.png': () => lit,
    'hujan9nov/east_states.png': () => 0.3,
    sab_show: (t) => prog(t, PAN[1] - 0.5, PAN[1], ARRIVE),
    'states/hujan9nov_sabah_mask.png': () => lit,
    'states/sabah_mask.png': () => 0.3,
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE1[0], ...MY},
    {t: MOVE1[1], ...EAST},
    {t: EAST_TO, ...EAST, lat: EAST.lat + 0.05, alt: EAST.alt * 0.94},
    {t: (PAN[0] + PAN[1]) / 2, ...HOP},
    {t: PAN[1], ...SAB},
    {t: SAB_TO, ...SAB, lon: SAB.lon + 0.08, alt: SAB.alt * 0.95},
    {t: DUR, ...SAB, lon: SAB.lon + 0.25, alt: SAB.alt * 0.82},
  ],
  seals: [
    {place: 'Kelantan', from: MOVE1[1], to: MOVE1[1] + 2.8, lat: 5.4, lon: 101.9, size: 150},
    {place: 'Terengganu', from: MOVE1[1], to: MOVE1[1] + 2.8, lat: 4.7, lon: 102.7, size: 150},
    {place: 'Pahang', from: MOVE1[1], to: MOVE1[1] + 2.8, lat: 3.55, lon: 102.5, size: 150},
    {place: 'Sabah', from: PAN[1], to: PAN[1] + 2.6, lat: 5.75, lon: 117.0},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: METMALAYSIA (AMARAN HUJAN BERTERUSAN 8 NOV, 4.30 PTG; KRITERIA AMARAN), UTUSAN, KOSMO. SEMPADAN DAERAH: GEOBOUNDARIES, ANGGARAN. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: 0.95, sfx: 'tick', vol: 0.26},
    {at: MOVE1[0] + 0.1, sfx: 'whoosh', vol: 0.4},
    {at: MOVE1[1], sfx: 'ping', vol: 0.3},
    ...EAST_LABELS.map((l) => ({at: MOVE1[1] + l.t0, sfx: 'tick', vol: 0.26})),
    {at: PAN[0] + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: PAN[1], sfx: 'ping', vol: 0.3},
    {at: PAN[1] + 0.6, sfx: 'tick', vol: 0.26},
    {at: GAUGE_AT + 0.2, sfx: 'type', vol: 0.24},
    {at: GAUGE_AT + 1.6, sfx: 'impact', vol: 0.36},
    {at: GAUGE_AT + 2.4, sfx: 'tick', vol: 0.28},
  ],
};

export const RadarHujan = makeRadar(hujan);
