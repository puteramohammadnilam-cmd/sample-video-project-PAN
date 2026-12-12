// Beats for RADAR 'Sungai Damansara atas paras bahaya lagi, Kampung Melayu Subang' (1 Dis 2026). Facts: research/kmsubang_facts.md
// (JPS station 3115084_ JSON pulled 22:40, Sinar Harian 8.35 pm for the MBSA road list, The Star 2 Nov for 18.88 m).
// Advisor (Fable) MUSTs: roads only (no "banjir rumah"), no flood count, no river-over-bund visual, Damansara (gauge) and Pelempas (bund)
// named apart, the Klang 1 m figure and MySiren kept out.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {RIVER, ROADS} from '../subang/geo';

export {life, readS, wordsOf};
export type LL = [number, number];
export const VILLAGE: LL = [3.1565, 101.5345]; // OSM: Jalan Jati, Jalan Merbau (subang/geo.ts)
export const GAUGE_LL: LL = [3.150055, 101.540944]; // JPS station 3115084_, Sg. Damansara di Kg. Melayu Subang
const GROUND_KM = 0.023; // subang dive, ground at target
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const WATER = '#9DB2BA';
const X = 112;
const W = 856;
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});

export const S = {
  head1: 'Sungai Damansara naik',
  head2: 'hampir 1 meter atas paras bahaya',
  head3: 'di Kampung Melayu Subang.',
  brief: 'Tiga kerja segera diumumkan November. Tiada tarikh siap diumumkan.',
};

// ---------- 1. on the landed map: the river, the two roads MBSA named, the JPS station ----------
export const ROADS_LINE = 'Jalan Jati dan Jalan Merbau di sini dinaiki air pada Selasa petang, kata MBSA.';
export const ROADS_SRC = 'SUMBER: MBSA VIA SINAR HARIAN, 1 DIS, 8.35 MLM. PETA: OPENSTREETMAP';
export const ROADS_S = Math.round((readS(wordsOf(ROADS_LINE)) + 1.6) * 20) / 20;
const pathOf = (proj: OverlayProps['proj'], seg: [number, number][]) =>
  seg
    .map(([la, lo], i) => {
      const p = proj(la, lo, GROUND_KM);
      return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    })
    .join(' ');
const NAMED = ['Jalan Jati', 'Jalan Merbau'] as const;
const ROAD_TAGS: {name: string; at: LL; side: 'left' | 'right'}[] = [
  {name: 'JALAN MERBAU', at: [3.153, 101.5329], side: 'left'},
  {name: 'JALAN JATI', at: [3.1535, 101.5364], side: 'right'},
];
const tagCss: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, padding: '3px 10px', whiteSpace: 'nowrap'};
/** Underlay (drawn with the map projection). `at` = beat start in story seconds, `to` = beat end. */
export const RoadsMap: React.FC<OverlayProps & {at: number; to: number}> = ({t, proj, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  const river = prog(t, at + 0.2, at + 1.6, CAMERA);
  const roads = prog(t, at + 0.8, at + 2.0, CAMERA);
  const tag = prog(t, at + 1.8, at + 2.2, ARRIVE);
  const g = proj(GAUGE_LL[0], GAUGE_LL[1], GROUND_KM);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, clipPath: 'inset(716px 0 770px 0)'}}>
        {river > 0 && RIVER.map((seg, i) => <path key={i} d={pathOf(proj, seg)} fill="none" stroke={WATER} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${river} 1`} />)}
        {roads > 0 && NAMED.flatMap((n) => ROADS[n].map((seg, j) => <path key={`${n}${j}`} d={pathOf(proj, seg)} fill="none" stroke={AMBER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${roads} 1`} />))}
        {g.visible ? <circle cx={g.x} cy={g.y} r={10 * tag} fill={INK} stroke="#050505" strokeWidth={3} /> : null}
      </svg>
      {ROAD_TAGS.map((r) => {
        const p = proj(r.at[0], r.at[1], GROUND_KM);
        return p.visible ? <div key={r.name} style={{position: 'absolute', ...(r.side === 'right' ? {left: p.x + 16} : {right: 1080 - p.x + 16}), top: p.y - 18, ...tagCss, color: '#050505', background: AMBER, opacity: tag}}>{r.name}</div> : null;
      })}
      {g.visible ? <div style={{position: 'absolute', left: g.x + 18, top: g.y - 16, ...tagCss, color: INK, background: 'rgba(5,5,5,0.85)', opacity: tag}}>STESEN PARAS AIR JPS</div> : null}
    </div>
  );
};
export const RoadsText: React.FC<{t: number; at: number; to: number}> = ({t, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('SELASA 1 DIS, PETANG')}
      <div style={{position: 'absolute', left: X, top: 466, width: 840, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.12, letterSpacing: -0.6, color: INK, ...rise(prog(t, at + 0.1, at + 0.5, ARRIVE))}}>{ROADS_LINE}</div>
      {src(ROADS_SRC, 660)}
    </div>
  );
};

// ---------- 2. the JPS gauge: real readings, 3.20 to 4.30 pm, against the danger line ----------
const READS: {at: number; m: number; clock: string}[] = [
  {at: 0.6, m: 14.58, clock: '3.20 PTG'},
  {at: 1.5, m: 16.71, clock: '3.45 PTG'},
  {at: 2.5, m: 18.25, clock: '4.15 PTG'},
  {at: 3.0, m: 18.39, clock: '4.30 PTG'},
];
const DANGER = 17.4;
const ALERT = 16.4;
const NOV2 = 18.88;
export const G_LINES = {
  a: 'Paras Sungai Damansara naik 3.8 meter dalam 70 minit.',
  b: 'Pada 2 Nov, paras di sini 18.88 meter.',
};
const B_AT = READS[3].at + 1.0 + Math.max(0, readS(wordsOf(G_LINES.a)) - 3.4);
export const GAUGE_S = Math.round((B_AT + readS(wordsOf(G_LINES.b)) + 1.4) * 20) / 20;
export const GAUGE_CUES = {rise: READS[0].at, over: READS[3].at, b: B_AT};
const GAUGE_SRC = 'SUMBER: JPS, STESEN SG. DAMANSARA DI KG. MELAYU SUBANG, 1 DIS. 2 NOV: THE STAR, 2 NOV. 3.8 M DAN 70 MINIT DIKIRA PAKSI';
const Y0 = 1000; // 14.0 m
const PX = 98.2; // px per metre
const yOf = (m: number) => Y0 - (m - 14) * PX;
const STAFF_X = 150;
/** Only real readings are ever shown: the number and clock jump from reading to reading; the column eases between them (0.35 s). */
const levelAt = (T: number): {m: number; col: number; clock: string} => {
  const i = Math.max(0, READS.filter((r) => r.at <= T).length - 1);
  const r = READS[i];
  const prev = READS[Math.max(0, i - 1)];
  const col = i === 0 ? r.m : prev.m + (r.m - prev.m) * prog(T, r.at, r.at + 0.35, CAMERA);
  return {m: r.m, col, clock: r.clock};
};
export const GaugeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, GAUGE_S, 0.4, 0.35);
  if (k <= 0) return null;
  const lv = levelAt(T);
  const kStaff = prog(T, 0.1, 0.5, ARRIVE);
  const kA = prog(T, 0.8, 1.2, ARRIVE);
  const kOver = prog(T, READS[3].at + 0.2, READS[3].at + 0.7, ARRIVE);
  const kB = prog(T, B_AT, B_AT + 0.4, ARRIVE);
  const kNov = prog(T, B_AT, B_AT + 0.4, ARRIVE);
  const ticks = Array.from({length: 12}, (_, i) => 14 + i * 0.5);
  const line = (m: number, color: string, w: number, dash?: string, o = 1) => <line x1={STAFF_X - 30} x2={STAFF_X + 70} y1={yOf(m)} y2={yOf(m)} stroke={color} strokeWidth={w} strokeDasharray={dash} opacity={o} />;
  const tag = (m: number, text: string, color: string, o: number) => <div style={{position: 'absolute', left: STAFF_X + 84, top: yOf(m) - 16, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color, opacity: o, whiteSpace: 'nowrap'}}>{text}</div>;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('PARAS AIR, DATA JPS')}
      <svg width={1080} height={1200} style={{position: 'absolute', left: 0, top: 0, opacity: kStaff}}>
        <rect x={STAFF_X - 22} y={yOf(19.5)} width={44} height={Y0 - yOf(19.5)} fill="#111110" stroke="#3A3A37" strokeWidth={2} />
        <rect x={STAFF_X - 22} y={yOf(lv.col)} width={44} height={Y0 - yOf(lv.col)} fill={WATER} opacity={0.55} />
        {ticks.map((m) => <line key={m} x1={STAFF_X - 22} x2={STAFF_X + (m % 1 === 0 ? 22 : 4)} y1={yOf(m)} y2={yOf(m)} stroke="#6E6D68" strokeWidth={2} />)}
        {line(ALERT, '#8C8B85', 2, '6 6')}
        {line(DANGER, AMBER, 5)}
        {line(NOV2, INK, 2, '4 8', kNov)}
        <line x1={STAFF_X - 30} x2={STAFF_X + 30} y1={yOf(lv.col)} y2={yOf(lv.col)} stroke={WATER} strokeWidth={4} />
        <path d={`M${STAFF_X - 40} ${yOf(DANGER)} L${STAFF_X - 52} ${yOf(DANGER)} L${STAFF_X - 52} ${yOf(18.39)} L${STAFF_X - 40} ${yOf(18.39)}`} fill="none" stroke={AMBER} strokeWidth={3} opacity={kOver} />
      </svg>
      {tag(ALERT, 'AMARAN 16.4 M', '#8C8B85', kStaff)}
      {tag(DANGER, 'BAHAYA 17.4 M', AMBER, kStaff)}
      {tag(NOV2, '2 NOV: 18.88 M', INK, kNov)}
      <div style={{position: 'absolute', left: 24, top: yOf(18.39) - 44, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: AMBER, opacity: kOver, whiteSpace: 'nowrap'}}>+0.99 M</div>
      <div style={{position: 'absolute', left: 470, top: 470, width: 500}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, letterSpacing: 1, color: AMBER, opacity: kStaff}}>{lv.clock}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 112, lineHeight: 1, letterSpacing: -2, color: lv.m >= DANGER ? AMBER : INK, opacity: kStaff, fontVariantNumeric: 'tabular-nums'}}>
          {lv.m.toFixed(2)}
          <span style={{fontSize: 56}}> M</span>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, color: INK, marginTop: 30, ...rise(kA)}}>{G_LINES.a}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, color: AMBER, marginTop: 22, ...rise(kB)}}>{G_LINES.b}</div>
      </div>
      {src(GAUGE_SRC, 1040)}
    </div>
  );
};

// ---------- 3. ending: what we know + the question ----------
export const ASK = 'Kerja mana patut siap dulu: ban, sungai atau kolam?';
