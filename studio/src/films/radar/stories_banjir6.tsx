// RADAR, Sun 6 Dis 2026 (post ~2.30 pm): shelter counts in Perak. SK Alor Pongsu, Kerian: 51 (3 Dis), 75 (4 Dis), 126 (5 Dis)
// via JPBN Perak/Bernama, 133 today (JKM 12.31 tgh). SRA Padang Serai, Manjung: opened 16 Nov (50, then 117 on 17 Nov), 129 on
// 3 Dis, 128 today. New flood: Raub, Pahang, 17 at Balairaya Kg Sega Lama (opened 6 Dis). Kelantan: no PPS in the JKM list;
// Sg Golok at Rantau Panjang 7.73 m, alert level (JPS 12.30). Angle, words and question: Fable (user: "ask fable for all
// decisions"). Hero: count lines over dates (banjir6/Beats.tsx). Template stories_banjir28.tsx (region hops). Cover C.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASK, CHART_CUES, CHART_S, ChartBeat, DOC_S, DocBeat, life} from './banjir6/Beats';
import {SANS} from '../../lib/fonts';

type LL = [number, number];
const MY = MY_VIEW;
const PRK = stateView('Perak');
const KERIAN: LL = [5.0525, 100.5887]; // OSM: Alor Pongsu, Beriah, Kerian
const MANJUNG: LL = [4.4745, 100.6345]; // OSM: Pengkalan Baharu, Manjung (mukim of the PPS; school point not mapped)

// Fable cut (13:00): one map move only (Malaysia -> Perak), one chip; Raub to the board, Kelantan/Golok to the caption.
const MOVE1: [number, number] = [2.6, 6.4];
const CHIPS_AFTER = 2.4; // chips come in once the state seal (2.6 s) has gone, so they never sit on it
const PRK_TO = MOVE1[1] + CHIPS_AFTER + 3.0; // one chip, 6 words
const CHART_AT = PRK_TO;
const DOC_AT = CHART_AT + CHART_S;
const SUM_FROM = DOC_AT + DOC_S;

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Banjir baharu: Raub, Pahang, 17 mangsa malam tadi.', src: 'JKM, 6 DIS, 12.31 TGH'}],
  unknown: [],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 4.8) * 10) / 10; // + typing time: the question sits whole about 4.5 s
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {MOVE1, CHART_AT, DOC_AT, SUM_FROM, DUR};

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Chip: React.FC<{name: string; note: string; sub?: string}> = ({name, note, sub}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, maxWidth: 560}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 24, padding: '3px 10px'}}>{note}</div>
    {sub ? <div style={{background: 'rgba(5,5,5,0.86)', color: INK, fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.2, padding: '6px 12px'}}>{sub}</div> : null}
  </div>
);
type Label = {name: string; note: string; sub?: string; at: LL; x: number; y: number; t0: number};
const PRK_CHIP: Label[] = [{name: 'PERAK', note: '296 MANGSA DI 7 PPS', at: KERIAN, x: 520, y: 520, t0: 0.2}];
const PRK_PINS: LL[] = [KERIAN, MANJUNG];

const StateChip: React.FC<OverlayProps & {from: number; to: number}> = ({t, proj, cover, from, to}) => {
  const k = life(t, from, to) * (1 - cover);
  if (k <= 0) return null;
  const s = t - from;
  const c = PRK_CHIP[0];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {PRK_PINS.map((ll, i) => {
          const p = proj(ll[0], ll[1]);
          return <circle key={i} cx={p.x} cy={p.y} r={9 * prog(s, 0.5 + i * 0.25, 0.9 + i * 0.25, ARRIVE)} fill={AMBER} stroke="#fff" strokeWidth={2} />;
        })}
      </svg>
      {PRK_PINS.map((ll, i) => {
        const p = proj(ll[0], ll[1]);
        return <div key={i} style={{position: 'absolute', right: 1080 - p.x + 16, top: p.y - 16, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505', background: AMBER, padding: '2px 8px', opacity: prog(s, 0.6 + i * 0.25, 1.0 + i * 0.25, ARRIVE)}}>{['KERIAN', 'MANJUNG'][i]}</div>;
      })}
      <div style={{position: 'absolute', left: c.x, top: c.y, ...rise(prog(s, c.t0, c.t0 + 0.4, ARRIVE), 10)}}>
        <Chip name={c.name} note={c.note} sub="Lokasi PPS anggaran." />
      </div>
    </div>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={MOVE1[0]} />
    <StateChip {...p} from={MOVE1[1] + CHIPS_AFTER} to={PRK_TO} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    {/* the Perak map keeps drifting under a near-opaque scrim (moving background) */}
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.88)', opacity: life(t, CHART_AT - 0.2, SUM_FROM + 0.4)}} />
    <ChartBeat T={t - CHART_AT} />
    <DocBeat T={t - DOC_AT} />
  </>
);

export const banjir6: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  kit: {style: 'stealth', seed: 270},
  label: {series: 'RADAR', topic: 'Banjir'},
  coverCard: {
    layout: 'C',
    kicker: 'BANJIR PERAK, AHAD 6 DIS',
    big: [{w: 'KERIAN: 51 JADI'}, {w: '133 ORANG', s: 'a'}],
    bigSize: 120,
    sub: 'PPS SK Alor Pongsu, Kerian, 3 hingga 6 Dis. Rekod JPBN Perak dan JKM.',
    hero: {kind: 'map', pose: {...PRK, lat: PRK.lat + 0.2, alt: PRK.alt * 1.1}, hl: {'states/perak_mask.png': 0.16}},
  },
  dur: DUR,
  date: '06//DIS//2026',
  tag: 'AHAD 6 DIS',
  headSize: 52,
  head: [[{w: 'PPS Kerian: 51 jadi 133 orang', s: 'a'}], [{w: 'dalam tiga hari.', s: 'b'}]],
  brief: 'Banjir baharu di Raub, Pahang. PPS di Manjung pula sudah dibuka 20 hari.',
  pill: 'DATA JKM, JPS',
  sources: [
    'infobencanajkmv2.jkm.gov.my (Banjir, 6 Dis, 12.31 tgh)',
    
    'thestar.com.my, kosmo.com.my, RTM (JPBN Perak via Bernama, 16 Nov hingga 5 Dis)',
    'kosmo.com.my, sinarharian.com.my (Raub, 6 Dis)',
  ],
  barcode: ['PAKSI\\RADAR', '06.12.2026', 'PERAK, PAHANG'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}, statePatch('Perak')],
  hl: {
    'seasia_malaysia.png': (t) => 0.3 * prog(t, 0.1, 0.8, ARRIVE) * (1 - prog(t, MOVE1[0], MOVE1[1], LEAVE)),
    'states/perak_mask.png': (t) => 0.16 * prog(t, MOVE1[1], MOVE1[1] + 0.6, ARRIVE),
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE1[0], ...MY},
    {t: MOVE1[1], ...PRK},
    {t: PRK_TO, ...PRK, alt: PRK.alt * 0.94},
    {t: DUR, ...PRK, lon: PRK.lon + 0.08, alt: PRK.alt * 0.86},
  ],
  seals: [
    {place: 'Perak', from: MOVE1[1], to: MOVE1[1] + 2.6},
  ],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JKM INFOBENCANA (6 DIS, 12.31 TGH), JPBN PERAK VIA BERNAMA (THE STAR, KOSMO, RTM). LAMBANG: WIKIMEDIA COMMONS. PETA: OPENSTREETMAP. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: MOVE1[0] + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: MOVE1[1], sfx: 'ping', vol: 0.26},
    {at: MOVE1[1] + CHIPS_AFTER + PRK_CHIP[0].t0, sfx: 'tick', vol: 0.24},
    {at: CHART_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: CHART_AT + CHART_CUES.a, sfx: 'riser', vol: 0.26},
    ...CHART_CUES.aPts.map((at) => ({at: CHART_AT + at, sfx: 'tick', vol: 0.22})),
    {at: CHART_AT + CHART_CUES.b, sfx: 'blip', vol: 0.18},
    {at: DOC_AT + 0.15, sfx: 'whoosh', vol: 0.16},
    {at: DOC_AT + 0.9, sfx: 'type', vol: 0.18},
  ],
};

export const RadarBanjir6 = makeRadar(banjir6);
