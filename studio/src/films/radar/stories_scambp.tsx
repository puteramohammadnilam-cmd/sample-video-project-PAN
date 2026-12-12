// RADAR, 11 Nov 2026: a 75-year-old man in Batu Pahat, Johor lost RM325,951.33. In early May an unknown woman phoned him, said
// Bank Negara had frozen his bank account, told him to transfer money to free it, promised it back and threatened that Bank Negara
// would track him down; May to November he made staged transfers to eight different bank accounts; after the last one she
// blocked his number. Section 420. Batu Pahat OCPD ACP Shahrulanuar Mushaddat Abdullah, statement Wed 11 Nov (The Star 3.30 pm,
// Harian Metro). The Star's headline says "JB"; its own dateline and the police statement say Batu Pahat.
// Facts: research/radar_scamjb_facts.md. Open: whole Johor (fill seal), calm dive to Batu Pahat (mission calm, area, IPD pin).
// Hero: the May to November rail with the eight accounts and the total. Then the viewer's check: the police Semak Mule portal
// (real screenshot) and NSRC 997. Summary known/unknown. Cover C (the post before was B). Kit: stealth (money, victims).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './bpahat/dive.json';

type LL = [number, number];
const IPD: LL = [1.8574, 102.9399]; // Ibu Pejabat Polis Daerah Batu Pahat, Jalan Bakau Condong (OSM); the victim's home is not shown
const OPEN = stateView('Johor');
const LANDED = {lat: IPD[0], lon: IPD[1], alt: 20, tilt: 0, head: 0}; // Batu Pahat town in frame; 2.4 m patch ≤ 1.5 px

const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-Johor view (calm intro)
const LAND = DIVE_FROM + 3.1; // 1092 km to 20 km: 0.75 · ln(55) = 3.0 s
const TL_AT = LAND + 2.4; // after the calm title card (y 900+, up to land + 2.3)
const TL_S = 7.0; // two dated lines (16 words) + the eight accounts + the total + the block tag
const DEC_AT = TL_AT + TL_S + 0.1;
const DEC_S = 4.4; // the real Semak Mule form + 2 lines (11 words)
const SUM_FROM = DEC_AT + DEC_S + 0.1;

const ASK = 'Apa patut bank buat bila warga emas pindah wang besar?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Polis siasat ikut Seksyen 420 Kanun Keseksaan.', src: 'POLIS BATU PAHAT, 11 NOV'}],
  unknown: ['Pemilik 8 akaun bank itu.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 1.0; // the question stays ≥ 6 s after it finishes typing (reading-time rule)
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- hero: May to November on one rail, the eight accounts, the total ----------
const MONTHS = ['MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV'];
const RAIL_Y = 640;
const mx = (i: number) => X0 + (i / (MONTHS.length - 1)) * W0;
const TOTAL = 325951.33;
const rm = (v: number) => `RM${v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
const TimelineScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TL_AT, DEC_AT);
  if (k <= 0) return null;
  const s = t - TL_AT;
  const draw = prog(s, 0.3, 0.9, ARRIVE);
  const fill = prog(s, 2.4, 4.6);
  const acc = (i: number) => prog(s, 2.6 + i * 0.25, 2.85 + i * 0.25, ARRIVE);
  const total = TOTAL * prog(s, 2.6, 4.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 450, width: W0, ...rise(prog(s, 0.5, 0.9, ARRIVE), 10)}}>
        <div style={{...kick, color: AMBER}}>AWAL MEI</div>
        <div style={{...said(38), marginTop: 6}}>Wanita telefon, kata akaun banknya dibekukan Bank Negara.</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <line x1={X0} y1={RAIL_Y} x2={X0 + W0 * draw} y2={RAIL_Y} stroke={DIM} strokeWidth={10} strokeLinecap="round" />
        <line x1={X0} y1={RAIL_Y} x2={X0 + W0 * fill} y2={RAIL_Y} stroke={AMBER} strokeWidth={10} strokeLinecap="round" />
        {MONTHS.map((m, i) => (
          <line key={m} x1={mx(i)} y1={RAIL_Y - 14} x2={mx(i)} y2={RAIL_Y + 14} stroke={INK} strokeWidth={3} opacity={draw} />
        ))}
      </svg>
      {MONTHS.map((m, i) => (
        <div key={m} style={{position: 'absolute', left: mx(i) - 50, width: 100, top: RAIL_Y + 22, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, opacity: draw}}>{m}</div>
      ))}
      <div style={{position: 'absolute', left: X0, top: 715, width: W0, ...rise(prog(s, 2.2, 2.6, ARRIVE), 10)}}>
        <div style={{...kick, color: AMBER}}>MEI HINGGA NOVEMBER</div>
        <div style={{...said(38), marginTop: 6}}>Dia pindah wang ke 8 akaun bank berbeza.</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 838, display: 'flex', gap: 14}}>
        {Array.from({length: 8}, (_, i) => (
          <div key={i} style={{width: 72, height: 50, border: `3px solid ${INK}`, background: `rgba(255,176,0,${0.9 * acc(i)})`, opacity: 0.3 + 0.7 * acc(i), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, color: '#050505'}}>{i + 1}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: 906, fontFamily: SANS, fontWeight: 800, fontSize: 76, letterSpacing: -2, color: AMBER, fontVariantNumeric: 'tabular-nums', opacity: prog(s, 2.6, 2.75)}}>{rm(total)}</div>
      <div style={{position: 'absolute', left: X0 + W0 - 400, width: 400, top: RAIL_Y + 64, // under NOV, clear of the first line above the rail
 textAlign: 'right', ...rise(prog(s, 4.9, 5.3, ARRIVE), 8)}}>
        <span style={{background: INK, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, padding: '4px 10px'}}>SUSPEK SEKAT NOMBORNYA</span>
      </div>
    </div>
  );
};

// ---------- the viewer's check: the police's own account search, and the scam hotline ----------
const DOC_W = W0;
const DOC_H = Math.round((430 / 1040) * DOC_W); // semak_form.png is 1040 x 430
const CheckScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DEC_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - DEC_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 452, width: DOC_W, height: DOC_H, overflow: 'hidden', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', outline: `2px solid ${DIM}`, ...rise(prog(s, 0.1, 0.5, ARRIVE), 14)}}>
        <Img src={staticFile('radar/scambp/semak_form.png')} style={{width: DOC_W, height: DOC_H, display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 452 + DOC_H + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(s, 0.4, 0.7)}}>TANGKAPAN SKRIN SEMAKMULE.RMP.GOV.MY, 11 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 452 + DOC_H + 56, width: W0, ...said(40), ...rise(prog(s, 0.8, 1.2, ARRIVE), 10)}}>
        Semak akaun penerima di <span style={{color: AMBER}}>Semak Mule</span> PDRM.
      </div>
      <div style={{position: 'absolute', left: X0, top: 452 + DOC_H + 160, width: W0, ...said(40), ...rise(prog(s, 2.2, 2.6, ARRIVE), 10)}}>
        Tertipu? Telefon <span style={{color: AMBER}}>997</span> segera.
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, TL_AT, SUM_FROM)} />
    <TimelineScene t={t} />
    <CheckScene t={t} />
  </>
);

const klLit = (t: number) => 0.35 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// moving background under every beat: a slow drift south-east over the town, never a big move (moveRule)
const DRIFT_1 = {...LANDED, lat: IPD[0] - 0.004, lon: IPD[1] + 0.004, alt: 18.5};
const DRIFT_2 = {...LANDED, lat: IPD[0] - 0.008, lon: IPD[1] + 0.008, alt: 17};
const DRIFT_3 = {...LANDED, lat: IPD[0] - 0.012, lon: IPD[1] + 0.012, alt: 15.5};

export const scambp: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 137},
  label: {series: 'RADAR', topic: 'Scam'},
  coverCard: {
    layout: 'C',
    kicker: 'BATU PAHAT, JOHOR',
    big: [{w: 'RM325,951', s: 'a'}, {w: 'LESAP', s: 'b'}],
    bigSize: 150,
    sub: 'Lelaki 75 tahun. Pemanggil kata akaunnya dibekukan Bank Negara.',
    hero: {kind: 'map', pose: {lat: IPD[0] + 0.03, lon: IPD[1], alt: 40, tilt: 0, head: 0}, hl: {}}, // no map label: it showed through the big number
  },
  dur: DUR,
  date: '11//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Lelaki 75 tahun di Batu Pahat', s: 'b'}],
    [{w: 'hilang RM325,951', s: 'a'}],
    [{w: 'selepas ditipu melalui telefon.', s: 'b'}],
  ],
  brief: 'Pemanggil kata akaun banknya dibekukan Bank Negara.',
  pill: 'POLIS BATU PAHAT',
  sources: ['thestar.com.my (11 Nov, 3.30 ptg)', 'hmetro.com.my (11 Nov)', 'semakmule.rmp.gov.my (dibaca 11 Nov)'],
  barcode: ['PAKSI\\RADAR', '11.11.2026', 'BATU PAHAT, JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, klLit),
  mission: {tone: 'calm', target: IPD, land: LAND, place: 'BATU PAHAT', region: 'JOHOR', area: 'BANDAR BATU PAHAT', time: 'KENYATAAN POLIS, RABU 11 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: TL_AT, ...LANDED}, // still under the pin and the title card
    {t: DEC_AT, ...DRIFT_1},
    {t: SUM_FROM, ...DRIFT_2},
    {t: DUR, ...DRIFT_3},
  ],
  seals: [{place: 'Johor', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: IPD[0], lon: IPD[1], from: LAND - 0.3, to: TL_AT + 0.1, label: 'IPD Batu Pahat', sub: 'SIASAT SEKSYEN 420', side: 'right'}],
  locator: {
    ladder: [
      {name: 'JOHOR', at: 0.3},
      {name: 'BATU PAHAT', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: IPD, km: 4, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: POLIS BATU PAHAT MELALUI THE STAR DAN HARIAN METRO (11 NOV), SEMAKMULE.RMP.GOV.MY. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  // cue levels x1.7 (11 Nov): sparse cues and long quiet holds left the finish at -15.7 LUFS
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.48},
    {at: DIVE_FROM + 0.1, sfx: 'dive', vol: 0.54},
    {at: LAND - 0.3, sfx: 'pin', vol: 0.41},
    {at: TL_AT + 0.1, sfx: 'cut', vol: 0.41},
    {at: TL_AT + 0.5, sfx: 'type', vol: 0.34},
    {at: TL_AT + 2.2, sfx: 'type', vol: 0.34},
    {at: TL_AT + 2.6, sfx: 'tick', vol: 0.37},
    {at: TL_AT + 4.6, sfx: 'hit', vol: 0.51},
    {at: DEC_AT + 0.1, sfx: 'cut', vol: 0.41},
    {at: DEC_AT + 0.8, sfx: 'type', vol: 0.34},
  ],
};

export const RadarScamBp = makeRadar(scambp);
