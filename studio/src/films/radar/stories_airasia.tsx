// RADAR, 17 Nov 2026: MAHB is negotiating a structured repayment plan with AirAsia Group Bhd to recover RM500 juta in outstanding debt
// (Bloomberg, via Malay Mail 17 Nov 10:29). MAHB's MD told PAC in Oct the talks "have been progressing well" and the priority is to settle the debt.
// No AirAsia comment in the report. Spec: research/build_17nov_batch2.md section 4 (advisor said HOLD: this is the short honest cut).
// Never on screen: the 2019 court case, MAG, bankrupt/bailout words, fare claims, what the debt is for.
// Open: whole Selangor (orbit seal), calm dive to klia2. Hero (family: split-flap): a klia2-style board, four rows flip in turn.
// Summary: known/unknown. Cover C. Kit: tactical.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {FlapT, flapDone} from './flapT';
import DIVE from './airasia/dive.json';

type LL = [number, number];
const KLIA2: LL = [2.74416, 101.68544]; // Gateway@klia2 (dive.json target)
const OPEN = stateView('Selangor');
const LANDED = {lat: KLIA2[0] + 0.002, lon: KLIA2[1], alt: 8, tilt: 0, head: 0};

const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Selangor view (calm intro)
const LAND = DIVE_FROM + 3.6; // diveRule: a big dive needs about 3.5 s
const HERO_FROM = LAND + 2.0; // the mission title keeps y 900 to 1060 until then

// The board: 4 rows, one flips every ROW_GAP s. Row text is plain words; the quote and the no-comment line come under/over it.
type Row = {label: string; flap: string};
const ROWS: Row[] = [
  {label: 'SIAPA BERHUTANG', flap: 'AIRASIA GROUP BHD'},
  {label: 'KEPADA, PENGENDALI LAPANGAN TERBANG', flap: 'MAHB'},
  {label: 'BERAPA (LAPORAN BLOOMBERG)', flap: 'RM500 JUTA'},
  {label: 'STATUS, OKT (KATA MD MAHB)', flap: 'RUNDINGAN BERJALAN BAIK'},
];
const ROW_GAP = 1.1;
const ROW_AT = (i: number) => 0.15 + i * ROW_GAP;
const QUOTE: [number, number] = [3.4, 7.4]; // 12 words incl. kicker, 4.0 s
const NOCOM: [number, number] = [5.9, 8.4]; // 6 words, 2.5 s, under the board while the quote is still up
const HERO_S = 8.4;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Bila patut MAHB umumkan syarat bayaran balik ini?'; // draft, user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'RM500 juta, rundingan pelan bayar balik', src: 'Bloomberg, via Malay Mail'},
    {text: 'Rundingan "berjalan baik" pada Okt', src: 'MD MAHB, kepada PAC'},
  ],
  unknown: ['Syarat dan tarikh akhir', 'Kesan pada tiket atau penerbangan'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(ASK, ...(KNOWN.kind === 'known' ? [...KNOWN.known.flatMap((k) => [k.text, k.src]), ...KNOWN.unknown] : []));
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};

// ---------- the board ----------
const BOARD = {x: X0 - 24, y: 598, w: 830, rowH: 112};
const BOARD_H = ROWS.length * BOARD.rowH + 28;
const CELL = {w: 32, h: 62, gap: 3};

const Board: React.FC<{T: number}> = ({T}) => (
  <div style={{position: 'absolute', left: BOARD.x, top: BOARD.y, width: BOARD.w, height: BOARD_H, background: 'rgba(12,12,11,0.94)', borderTop: `4px solid ${AMBER}`, boxShadow: '0 24px 60px rgba(0,0,0,0.6)', padding: '14px 24px'}}>
    {ROWS.map((r, i) => {
      const live = flapDone(r.flap, ROW_AT(i)) <= T;
      return (
        <div key={i} style={{height: BOARD.rowH, borderBottom: i < ROWS.length - 1 ? '1px solid rgba(242,240,232,0.14)' : 'none', paddingTop: 6}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: live ? AMBER : LBL, marginBottom: 6}}>{r.label}</div>
          <FlapT text={r.flap} t={T} at={ROW_AT(i)} w={CELL.w} h={CELL.h} gap={CELL.gap} color={i === 2 ? AMBER : INK} />
        </div>
      );
    })}
  </div>
);

const Lines: React.FC<{T: number}> = ({T}) => {
  const q = life(T, QUOTE[0], QUOTE[1], 0.35, 0.3);
  const n = life(T, NOCOM[0], NOCOM[1], 0.35, 0.3);
  const y0 = BOARD.y + BOARD_H + 28;
  return (
    <>
      {q > 0 ? (
        <>
          <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: q}}>MD MAHB KEPADA PAC, OKT (TERJEMAHAN)</div>
          <div style={{position: 'absolute', left: X0, top: 452, width: 860, ...said, ...rise(q)}}>
            &ldquo;Keutamaan kami ialah <span style={{color: AMBER}}>memastikan hutang ini dijelaskan.</span>&rdquo;
          </div>
        </>
      ) : null}
      {n > 0 ? <div style={{position: 'absolute', left: X0, top: y0, width: 800, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: INK, ...rise(n)}}>Tiada ulasan AirAsia dalam laporan ini.</div> : null}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <Board T={T} />
      </div>
      <Lines T={T} />
    </>
  );
};

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HERO_FROM, SUM_FROM, 30, 30);
const ORBIT_END = ORBIT[ORBIT.length - 1];
const STAGE_RECT: [number, number, number, number] = [BOARD.x, BOARD.y, BOARD.x + BOARD.w, BOARD.y + BOARD_H];

export const airasia: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 170},
  label: {series: 'RADAR', topic: 'Penerbangan'},
  coverCard: {
    layout: 'C',
    kicker: 'DILAPORKAN 17 NOV, BLOOMBERG',
    big: [{w: 'RM500 JUTA', s: 'a'}, {w: 'HUTANG', s: 'b'}],
    sub: 'MAHB berunding dengan AirAsia, pelan bayar balik.',
    hero: {kind: 'image', src: 'radar/airasia/klia2_exterior_2023-03.jpg', w: 1800, top: 520},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'MAHB berunding dengan AirAsia,', s: 'b'}],
    [{w: 'pelan bayar balik hutang ', s: 'b'}, {w: 'RM500 juta.', s: 'a'}],
  ],
  brief: 'Laporan Bloomberg yang dipetik Malay Mail. Syarat belum didedahkan.',
  pill: 'Malay Mail',
  sources: ['malaymail.com (17 Nov, memetik Bloomberg)', 'Laporan PAC, Okt'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'KLIA2'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: KLIA2, land: LAND, place: 'KLIA2', region: 'SEPANG, SELANGOR', time: 'DILAPORKAN 17 NOV', plain: true},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HERO_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'DILAPORKAN 17 NOV'}],
  badges: [],
  pins: [{lat: KLIA2[0], lon: KLIA2[1], from: LAND - 0.3, to: HERO_FROM - 0.1, label: 'klia2', sub: 'LAPANGAN TERBANG', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'SEPANG', at: DIVE_FROM + 1.4},
      {name: 'KLIA2', at: DIVE_FROM + 2.6},
    ],
    anchors: [],
    box: {at: KLIA2, km: 0.5, from: LAND - 0.2, to: HERO_FROM + 0.45, into: {at: HERO_FROM - 0.45, rect: STAGE_RECT}},
    until: HERO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: MALAY MAIL (17 NOV), MEMETIK BLOOMBERG. FOTO KLIA2: PANGALAU, WIKIMEDIA COMMONS (CC BY-SA 4.0). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    ...ROWS.map((_, i) => ({at: HERO_FROM + ROW_AT(i), sfx: 'splitflap', vol: 0.26})),
    {at: HERO_FROM + QUOTE[0], sfx: 'ping', vol: 0.2},
    {at: HERO_FROM + NOCOM[0], sfx: 'stamp', vol: 0.22},
  ],
};

export const RadarAirAsia = makeRadar(airasia);
