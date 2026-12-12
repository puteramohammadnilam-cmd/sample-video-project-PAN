// RADAR, 5 Nov 2026: Bank Negara holds the OPR at 2.75%, eighth hold since the July 2025 cut; the ringgit is up on the day but still weaker than its February high. What it means for a
// floating-rate loan, using BNM's own 3.50% to 3.75% example. Facts: research/radar_opr_facts.md. Real data: BNM's decision table on a split-flap board, BNM's 11:30 ringgit rates plotted.
// Whole-KL opening, one dive to Bank Negara at Jalan Dato' Onn, full tone (an institution, not a victim). Summary: known. Cover C. Kit: stealth.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {FlapBoard, FlapRow} from './fxBold';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './opr/dive.json';
import FX from './opr/fx.json';

type LL = [number, number];
const BNM: LL = [3.1531984, 101.6926849]; // OSM, Bank Negara, Jalan Dato' Onn
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: BNM[0], lon: BNM[1], alt: 6.5, tilt: 30, head: 0};
const DIVE_FROM = 3.2;
const LAND = DIVE_FROM + 2.5; // diveRule: 139 km to 6.5 km is 21x, needs 2.3 s; the slow-camera rule wants 2.4 s or more

// Scene lengths: at most 3 words a second, counted over every line of the scene.
const BOARD_AT = LAND + 1.6; // the head plus brief (19 words) get 7.3 s
const BOARD_S = 8.4; // the board locks by 4 s, then 11 words
const LOAN_AT = BOARD_AT + BOARD_S;
const LOAN_S = 16.2; // 49 words
const FX_AT = LOAN_AT + LOAN_S;
const FX_S = 9.2; // 27 words
const SUM_FROM = FX_AT + FX_S;

const ASK = 'Apa patut dibuat kalau ansuran naik RM42 sebulan?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Inflasi keseluruhan purata 1.8% setakat ini tahun ini.', src: 'BNM, 5 NOV'}],
  unknown: ['Keputusan OPR 21 Januari 2027', 'Sejauh mana inflasi naik pada 2027'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color});
const KICK_Y = 456;
const BODY_Y = 494;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.88), rgba(5,5,5,0))', opacity: prog(t, LAND, LAND + 0.6, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- 1. BNM's own decision table since the cut, on a split-flap board ----------
const ROWS: FlapRow[] = [
  {from: '09 JUL 2025', to: '2.75', status: 'TURUN', ok: false},
  {from: '04 SEP 2025', to: '2.75', status: 'KEKAL', ok: true},
  {from: '06 NOV 2025', to: '2.75', status: 'KEKAL', ok: true},
  {from: '22 JAN 2026', to: '2.75', status: 'KEKAL', ok: true},
  {from: '05 MAC 2026', to: '2.75', status: 'KEKAL', ok: true},
  {from: '07 MEI 2026', to: '2.75', status: 'KEKAL', ok: true},
  {from: '09 JUL 2026', to: '2.75', status: 'KEKAL', ok: true},
  {from: '03 SEP 2026', to: '2.75', status: 'KEKAL', ok: true},
  {from: '05 NOV 2026', to: '2.75', status: 'KEKAL', ok: true},
];
const BOARD_SCALE = 0.86;
const BoardScene: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, BOARD_AT, LOAN_AT);
  if (k <= 0) return null;
  const s = t - BOARD_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>KEPUTUSAN OPR BANK NEGARA</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, transformOrigin: '0 0', transform: `scale(${BOARD_SCALE})`, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>
        <FlapBoard rows={ROWS} t={s} frame={frame} cols={[11, 4, 5]} heads={['TARIKH', 'OPR %', 'KEPUTUSAN']} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 958, width: W0, ...said(40), fontWeight: 700, lineHeight: 1.1, textWrap: 'balance', ...rise(prog(s, 4.2, 4.6, ARRIVE), 10)}}>Dikekalkan 8 kali sejak turun daripada 3.00% pada 9 Julai 2025.</div>
    </div>
  );
};

// ---------- 2. if the OPR does go up: BNM's own example, worked out on a sample loan ----------
const PAY_LOW = 1347; // RM300,000, 30 years, 3.50%: RM1,347.13 a month
const PAY_HIGH = 1389; // same loan at 3.75%: RM1,389.35; the difference is RM42.21
const ROLL: [number, number] = [9.2, 10.6];
const LoanScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LOAN_AT, FX_AT);
  if (k <= 0) return null;
  const s = t - LOAN_AT;
  const m = prog(s, ROLL[0], ROLL[1], CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>LEPAS INI BAGAIMANA?</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0}}>
        <div style={{...said(38), fontWeight: 700, lineHeight: 1.1, textWrap: 'balance', ...rise(prog(s, 0.4, 0.8, ARRIVE), 10)}}>Bank Negara jangka inflasi 2027 naik sedikit. Kenyataannya tak sebut naikkan OPR.</div>
        <div style={{...said(38), fontWeight: 700, lineHeight: 1.1, marginTop: 10, textWrap: 'balance', ...rise(prog(s, 4.2, 4.6, ARRIVE), 10)}}>Ketua ekonomi Bank Muamalat: OPR naik 0.25 mata peratus pada 2027 tak mustahil.</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 196, width: W0, background: '#E9E6DC', padding: '20px 26px 18px', boxSizing: 'border-box', ...rise(prog(s, 8.0, 8.4, ARRIVE), 12)}}>
        <div style={{...kick, fontSize: 22, color: '#444'}}>CONTOH BNM, BUKAN RAMALAN: PINJAMAN 3.50% JADI 3.75%</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 6, color: '#141414'}}>
          <span style={{display: 'inline-flex', alignItems: 'baseline'}}>
            <span style={{...said(92, '#141414'), letterSpacing: 0}}>RM1,</span>
            <RollingNumber value={PAY_LOW - 1000 + (PAY_HIGH - PAY_LOW) * m} digits={3} size={92} color="#141414" />
          </span>
          <span style={{...said(38, '#141414'), fontWeight: 700}}>sebulan</span>
          <span style={{...said(50, '#141414'), marginLeft: 'auto', background: AMBER, padding: '2px 12px', opacity: prog(s, ROLL[1], ROLL[1] + 0.3, ARRIVE)}}>+RM42</span>
        </div>
        <div style={{...kick, fontSize: 22, color: '#444', marginTop: 6}}>KIRAAN PAKSI: KADAR TERAPUNG, RM300,000, 30 TAHUN</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 430, width: W0, ...said(38), fontWeight: 700, ...rise(prog(s, 13.2, 13.6, ARRIVE), 10)}}>Pinjaman kadar tetap tak terjejas.</div>
    </div>
  );
};

// ---------- 3. the ringgit: BNM's 11:30 middle rates, drawn to scale, up means a stronger ringgit ----------
const CHART_W = W0;
const CHART_H = 230;
const CHART_TOP = BODY_Y + 44;
const Y_HI = 3.84; // top of the chart: the stronger ringgit
const Y_LO = 4.3;
const POINTS = (FX.usd as [string, number][]).filter(([d]) => d >= '2025-07-09');
const T0 = Date.parse(POINTS[0][0]);
const T1 = Date.parse(POINTS[POINTS.length - 1][0]);
const xOf = (d: string) => ((Date.parse(d) - T0) / (T1 - T0)) * CHART_W;
const yOf = (v: number) => ((v - Y_HI) / (Y_LO - Y_HI)) * CHART_H;
const LINE = POINTS.map(([d, v]) => `${xOf(d).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
const FEB: [string, number] = ['2026-02-26', 3.8775];
const FxScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FX_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - FX_AT;
  const draw = prog(s, 0.4, 2.6, CAMERA);
  const end = prog(s, 2.5, 2.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>RINGGIT LAWAN DOLAR AS</div>
      <div style={{position: 'absolute', left: X0, top: CHART_TOP, width: CHART_W, height: CHART_H}}>
        <svg width={CHART_W} height={CHART_H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs>
            <clipPath id="opr-draw"><rect x={-4} y={-20} width={(CHART_W + 8) * draw} height={CHART_H + 40} /></clipPath>
          </defs>
          <line x1={0} x2={CHART_W} y1={CHART_H} y2={CHART_H} stroke="#3A3936" strokeWidth={2} />
          <polyline points={LINE} fill="none" stroke={AMBER} strokeWidth={5} strokeLinejoin="round" clipPath="url(#opr-draw)" />
          <circle cx={xOf(FEB[0])} cy={yOf(FEB[1])} r={9} fill={INK} opacity={prog(s, 1.5, 1.8, ARRIVE)} />
          <circle cx={CHART_W} cy={yOf(4.0455)} r={10} fill={AMBER} opacity={end} />
        </svg>
        <span style={{position: 'absolute', left: 0, top: yOf(4.2425) - 48, ...kick, fontSize: 24, color: INK, opacity: prog(s, 0.5, 0.8, ARRIVE)}}>4.24</span>
        <span style={{position: 'absolute', left: 0, top: CHART_H + 6, ...kick, fontSize: 22}}>9 JUL 2025</span>
        <span style={{position: 'absolute', left: xOf(FEB[0]) + 16, top: yOf(FEB[1]) - 40, ...kick, fontSize: 24, color: INK, whiteSpace: 'nowrap', opacity: prog(s, 1.5, 1.8, ARRIVE)}}>3.88, FEB 2026</span>
        <span style={{position: 'absolute', right: 0, top: CHART_H + 6, ...kick, fontSize: 22}}>5 NOV 2026</span>
        <span style={{position: 'absolute', right: 0, top: yOf(4.0455) - 66, ...said(50, AMBER), opacity: end}}>4.04</span>
        <span style={{position: 'absolute', left: 0, top: -8, ...kick, fontSize: 24, color: INK, opacity: prog(s, 0.3, 0.6, ARRIVE)}}>▲ RINGGIT LEBIH KUAT</span>
        <span style={{position: 'absolute', left: 0, top: CHART_H + 34, ...kick, fontSize: 22, opacity: prog(s, 0.5, 0.8, ARRIVE)}}>GARIS: KADAR BNM 11:30 PAGI. 4.04: BERNAMA, 6 PETANG</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: CHART_TOP + CHART_H + 70, width: W0}}>
        <div style={{...said(38), fontWeight: 700, lineHeight: 1.1, textWrap: 'balance', ...rise(prog(s, 2.9, 3.3, ARRIVE), 10)}}>Lebih kuat daripada 4.06 pada Rabu, tapi lebih lemah daripada Februari.</div>
        <div style={{...said(38, AMBER), fontWeight: 700, lineHeight: 1.1, marginTop: 8, textWrap: 'balance', ...rise(prog(s, 5.9, 6.3, ARRIVE), 10)}}>Penganalisis SPI Asset Management kata ringgit lebih ikut perkembangan luar, bukan OPR.</div>
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t, frame}) => (
  <>
    <Scrim k={life(t, BOARD_AT, SUM_FROM)} />
    <BoardScene t={t} frame={frame} />
    <LoanScene t={t} />
    <FxScene t={t} />
  </>
);

export const opr: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 116},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'C',
    kicker: 'OPR BANK NEGARA',
    big: [{w: 'KEKAL 2.75%', s: 'a'}],
    bigSize: 150,
    sub: 'Ansuran kadar terapung tak berubah sebab keputusan ini. Ringgit 4.04 sedolar.',
    hero: {kind: 'image', src: 'radar/opr/bnm.jpg', w: 2560, top: 240},
  },
  dur: DUR,
  date: '05//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'OPR kekal 2.75%, kata Bank Negara.', s: 'a'}],
    [{w: 'Ansuran pinjaman kadar terapung', s: 'b'}],
    [{w: 'tak berubah sebab keputusan ini.', s: 'b'}],
    [{w: 'Ringgit mengukuh ke 4.04 sedolar.', s: 'a'}],
  ],
  brief: 'Keputusan seterusnya 21 Januari 2027.',
  pill: 'BNM',
  sources: ['bnm.gov.my, Kenyataan Dasar Monetari (5 Nov)', 'bnm.gov.my, keputusan OPR', 'bnm.gov.my, soalan lazim OPR', 'api.bnm.gov.my, kadar pertukaran', 'thestar.com.my, Bernama (5 Nov)', 'kosmo.com.my (5 Nov)'],
  barcode: ['PAKSI\\RADAR', '05.11.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'full', target: BNM, land: LAND, place: 'BANK NEGARA', region: 'KUALA LUMPUR', time: 'KEPUTUSAN 3 PETANG, 5 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: BOARD_AT, ...LANDED},
    ...orbit(LANDED, BOARD_AT, DUR, 60),
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'seal', lat: 3.24, lon: 101.53, size: 170}],
  badges: [],
  pins: [{lat: BNM[0], lon: BNM[1], from: 1.0, to: DIVE_FROM, label: 'Bank Negara', sub: 'JALAN DATO\' ONN', side: 'left'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.4},
      {name: 'JALAN DATO\' ONN', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: BOARD_AT,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BANK NEGARA MALAYSIA, BERNAMA, THE STAR. FOTO: WEE HONG, CC BY-SA 4.0. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 1.0, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...ROWS.map((_, i) => ({at: BOARD_AT + 0.5 + i * 0.32, sfx: 'tick', vol: 0.24})),
    {at: BOARD_AT + 4.2, sfx: 'tick', vol: 0.3},
    {at: LOAN_AT + 0.4, sfx: 'whoosh', vol: 0.3},
    {at: LOAN_AT + 4.2, sfx: 'tick', vol: 0.3},
    {at: LOAN_AT + 8.0, sfx: 'paper_slide', vol: 0.36},
    {at: LOAN_AT + ROLL[1], sfx: 'impact', vol: 0.45},
    {at: LOAN_AT + 13.2, sfx: 'tick', vol: 0.3},
    {at: FX_AT + 0.4, sfx: 'whoosh', vol: 0.3},
    {at: FX_AT + 2.5, sfx: 'impact', vol: 0.4},
    {at: FX_AT + 5.9, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarOpr = makeRadar(opr);
