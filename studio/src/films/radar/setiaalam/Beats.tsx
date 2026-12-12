// Beats for RADAR 'Murid SK Setia Alam terkandas banjir hingga 11 malam' (Tue 1 Dis 2026, post Wed 2 Dis morning).
// Facts: research/radar_setiaalam_facts.md, plan + claim table research/plan_setiaalam.md.
// Number rules: the 80/60 (viral) and 631/65 (Utusan narration) counts are NOT shown; "20 murid ... 4x4" is the confirmed JBPM line
// (no clock time on it); 4.30 / 9 / 11 and 0.6 m are Hamdan Hamzah (JBPM Selangor) via Utusan, labelled as such. No faces of children.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';

export {life, readS, wordsOf};
export type LL = [number, number];
export const SCHOOL: LL = [3.0939, 101.4543]; // OSM: SK Setia Alam, Seksyen U13
export const IKN: LL = [3.1088, 101.4507]; // OSM: Institut Kesihatan Negara, Persiaran Setia Murni
const GROUND_KM = 0.02;
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const WATER = '#9DB2BA';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 50): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.6, color, ...rise(k)});

export const S = {
  head1: 'Banjir kilat: sebahagian murid',
  head2: 'SK Setia Alam terkandas di sekolah',
  head3: 'hingga kira-kira 11 malam.',
  brief: 'Bomba bawa keluar 20 murid yang masih tinggal dengan 4x4.',
};

// ---------- 1. landed map: the school and where parents were told to park ----------
export const PARK_LINE = 'Poster tular minta ibu bapa letak kereta dekat Institut Kesihatan Negara. Ramai berjalan meredah air ke sekolah.';
export const PARK_SRC = 'SUMBER: BERITA HARIAN, BERNAMA VIA MEDIA SELANGOR, 1 DIS. PETA: OPENSTREETMAP';
export const PARK_S = r20(readS(wordsOf(PARK_LINE)) + 1.8);
const tagCss: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, padding: '3px 10px', whiteSpace: 'nowrap'};
export const ParkMap: React.FC<OverlayProps & {at: number; to: number}> = ({t, proj, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = proj(SCHOOL[0], SCHOOL[1], GROUND_KM);
  const p = proj(IKN[0], IKN[1], GROUND_KM);
  const kS = prog(t, at + 0.2, at + 0.6, ARRIVE);
  const kP = prog(t, at + 1.0, at + 1.4, ARRIVE);
  const walk = prog(t, at + 1.5, at + 3.0, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {p.visible && s.visible ? (
          <line x1={p.x} y1={p.y} x2={s.x} y2={s.y} stroke={INK} strokeWidth={5} strokeDasharray="10 12" opacity={0.9 * kP} strokeLinecap="round" />
        ) : null}
        {p.visible && s.visible ? <line x1={p.x} y1={p.y} x2={p.x + (s.x - p.x) * walk} y2={p.y + (s.y - p.y) * walk} stroke={AMBER} strokeWidth={6} strokeLinecap="round" /> : null}
        {s.visible ? <circle cx={s.x} cy={s.y} r={14 * kS} fill={AMBER} stroke="#050505" strokeWidth={4} /> : null}
        {p.visible ? <circle cx={p.x} cy={p.y} r={11 * kP} fill={INK} stroke="#050505" strokeWidth={4} /> : null}
      </svg>
      {s.visible ? <div style={{position: 'absolute', left: s.x + 22, top: s.y - 18, ...tagCss, color: '#050505', background: AMBER, opacity: kS}}>SK SETIA ALAM</div> : null}
      {p.visible ? <div style={{position: 'absolute', left: p.x + 20, top: p.y - 18, ...tagCss, color: INK, background: 'rgba(5,5,5,0.86)', opacity: kP}}>INSTITUT KESIHATAN NEGARA</div> : null}
    </div>
  );
};
export const ParkText: React.FC<{t: number; at: number; to: number}> = ({t, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('SELASA 1 DIS, PETANG')}
      <div style={{position: 'absolute', left: X, top: 466, width: 840, ...big(prog(t, at + 0.1, at + 0.5, ARRIVE), INK, 42)}}>{PARK_LINE}</div>
      {src(PARK_SRC, 650)}
    </div>
  );
};

// ---------- 2. depth: about 0.6 m of water against a faceless Year 1 outline (about 1.2 m, ANGGARAN) ----------
export const DEPTH = {
  a: 'Air di kawasan sekolah kira-kira 0.6 meter.',
  b: 'Kira-kira separuh tinggi murid tahun satu.',
};
const B_AT = 1.2 + readS(wordsOf(DEPTH.a));
export const DEPTH_S = r20(B_AT + readS(wordsOf(DEPTH.b)) + 1.5);
export const DEPTH_CUES = {water: 0.5, b: B_AT};
const FLOOR = 1080;
const PXM = 290; // px per metre (stage 'tall': the v2 head block starts ~1130)
/** Faceless child outline, 1.2 m tall, feet on FLOOR. Head is a plain circle (no face), bag on the back. */
const Pupil: React.FC<{x: number}> = ({x}) => {
  const h = 1.2 * PXM;
  const top = FLOOR - h;
  const head = h * 0.13;
  return (
    <g fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={x} cy={top + head} r={head} />
      <path d={`M${x - h * 0.13} ${top + head * 2.3} L${x + h * 0.13} ${top + head * 2.3} L${x + h * 0.15} ${top + h * 0.55} L${x - h * 0.15} ${top + h * 0.55} Z`} />
      <rect x={x + h * 0.15} y={top + head * 2.5} width={h * 0.09} height={h * 0.22} rx={8} />
      <path d={`M${x - h * 0.07} ${top + h * 0.55} L${x - h * 0.08} ${FLOOR} M${x + h * 0.07} ${top + h * 0.55} L${x + h * 0.08} ${FLOOR}`} />
      <path d={`M${x - h * 0.13} ${top + head * 2.4} L${x - h * 0.2} ${top + h * 0.5} M${x + h * 0.13} ${top + head * 2.4} L${x + h * 0.2} ${top + h * 0.5}`} />
    </g>
  );
};
export const DepthBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, DEPTH_S, 0.4, 0.35);
  if (k <= 0) return null;
  const kFig = prog(T, 0.1, 0.5, ARRIVE);
  const water = prog(T, DEPTH_CUES.water, DEPTH_CUES.water + 1.4, CAMERA);
  const kA = prog(T, 0.8, 1.2, ARRIVE);
  const kB = prog(T, B_AT, B_AT + 0.4, ARRIVE);
  const wy = FLOOR - 0.6 * PXM * water;
  const RX = 250;
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('KEDALAMAN AIR')}
      <div style={{position: 'absolute', left: X, top: 466, width: 840}}>
        <div style={big(kA, INK, 46)}>{DEPTH.a}</div>
        <div style={{...big(kB, AMBER, 42), marginTop: 12}}>{DEPTH.b}</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: kFig}}>
        <line x1={120} x2={960} y1={FLOOR} y2={FLOOR} stroke="#6E6D68" strokeWidth={3} />
        {ticks.map((m) => (
          <g key={m}>
            <line x1={RX} x2={RX + (m * 10) % 4 === 0 ? RX + 26 : RX + 14} y1={FLOOR - m * PXM} y2={FLOOR - m * PXM} stroke="#8C8B84" strokeWidth={3} />
            <text x={RX - 16} y={FLOOR - m * PXM + 8} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#8C8B84">{m.toFixed(1)} M</text>
          </g>
        ))}
        <line x1={RX} x2={RX} y1={FLOOR} y2={FLOOR - 1.25 * PXM} stroke="#8C8B84" strokeWidth={3} />
        {/* advisor MUST 5: the water is a measurement beside the ruler; the outline stands apart on dry ground, never in water */}
        <rect x={RX} y={wy} width={300} height={FLOOR - wy} fill={WATER} opacity={0.45} />
        <line x1={RX} x2={RX + 300} y1={wy} y2={wy} stroke={WATER} strokeWidth={5} />
        <line x1={RX + 300} x2={880} y1={FLOOR - 0.6 * PXM} y2={FLOOR - 0.6 * PXM} stroke={AMBER} strokeWidth={4} strokeDasharray="8 10" opacity={kB} />
        <g opacity={kB}>
          <Pupil x={700} />
        </g>
        <line x1={790} x2={840} y1={FLOOR - 1.2 * PXM} y2={FLOOR - 1.2 * PXM} stroke={INK} strokeWidth={3} opacity={kB} />
      </svg>
      <div style={{position: 'absolute', left: 850, top: FLOOR - 1.2 * PXM - 16, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, opacity: kB, whiteSpace: 'nowrap'}}>~1.2 M</div>
      <div style={{position: 'absolute', left: RX + 20, top: FLOOR - 0.6 * PXM - 46, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: AMBER, opacity: water, whiteSpace: 'nowrap'}}>0.6 M</div>
      <div style={{position: 'absolute', left: RX - 20, top: FLOOR + 10, width: 340, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, opacity: water}}>PARAS AIR, KATA BOMBA</div>
      <div style={{position: 'absolute', left: 560, top: FLOOR + 10, width: 340, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, opacity: kB}}>TINGGI MURID: ANGGARAN</div>
    </div>
  );
};

// ---------- 3. the evening dial: 4.30 PTG to 11 MLM ----------
// advisor MUST 3: the 4.30 -> 9 gap is filled with sourced rows (jam, teachers + food), no "baru"/"hanya" on the 9 pm call.
type Row = {h: number | null; clock: string; text: string; src: string; amber?: boolean};
export const ROWS: Row[] = [
  {h: 4.5, clock: '4.30 PTG', text: 'Murid sesi petang mula terperangkap di sekolah.', src: 'HAMDAN HAMZAH, JBPM SELANGOR, VIA UTUSAN'},
  {h: 5, clock: '5 PTG', text: 'Jalan sesak dari Plaza Tol Setia Alam.', src: 'BAPA MURID VIA BERNAMA'},
  {h: null, clock: 'SEMENTARA ITU', text: 'Guru jaga murid. Makanan diagihkan.', src: 'SINAR HARIAN, KOSMO'},
  {h: 9, clock: '9 MLM', text: 'Bomba terima panggilan tentang sekolah ini.', src: 'BOMBA VIA UTUSAN'},
  {h: null, clock: 'KEMUDIAN', text: 'Bomba bawa keluar 20 murid yang masih tinggal dengan 4x4.', src: 'JBPM SELANGOR VIA SINAR, KOSMO, BERNAMA'},
  {h: 11, clock: 'MENJELANG 11 MLM', text: 'Semua murid dan guru sudah keluar.', src: 'BOMBA VIA UTUSAN', amber: true},
];
const MARKS = ROWS.filter((r) => r.h !== null) as (Row & {h: number})[];
const rs = (s: string) => readS(wordsOf(s));
// row starts (beat seconds): each row is held long enough to read before the next arrives
// a row with a clock time gets 0.8 s for the hand to sweep there first
const AT: number[] = ROWS.reduce<number[]>((acc, r, i) => [...acc, i === 0 ? 0.9 : acc[i - 1] + rs(ROWS[i - 1].text) + (r.h !== null ? 0.8 : 0.3)], []);
export const CLOCK_S = r20(AT[AT.length - 1] + rs(ROWS[ROWS.length - 1].text) + 1.6);
export const CLOCK_CUES = {rows: AT};
const polar = (cx: number, cy: number, r: number, h: number): [number, number] => {
  const a = ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
const arc = (cx: number, cy: number, r: number, h0: number, h1: number) => {
  if (h1 - h0 < 0.01) return '';
  const [x0, y0] = polar(cx, cy, r, h0);
  const [x1, y1] = polar(cx, cy, r, h1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${h1 - h0 > 6 ? 1 : 0} 1 ${x1} ${y1}`;
};
/** clock time h (hours, pm) at beat second T: rests on each mark while its row is read, sweeps between marks */
const hourAt = (T: number) => {
  let h = 3.0;
  let from = 3.0;
  ROWS.forEach((r, i) => {
    if (r.h === null) return;
    const a = i === 0 ? 0.1 : AT[i] - 0.8;
    if (T >= a) h = from + (r.h - from) * prog(T, a, AT[i], CAMERA);
    from = r.h;
  });
  return h;
};
const Dial: React.FC<{cx: number; cy: number; r: number; h: number; lit: number[]}> = ({cx, cy, r, h, lit}) => {
  const [hx, hy] = polar(cx, cy, r * 0.5, h);
  const [mx, my] = polar(cx, cy, r * 0.8, (h % 1) * 12);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={cx} cy={cy} r={r} fill="rgba(12,12,11,0.92)" stroke="#6A6963" strokeWidth={3} />
      {Array.from({length: 12}, (_, i) => {
        const [x0, y0] = polar(cx, cy, r * (i % 3 === 0 ? 0.84 : 0.9), i);
        const [x1, y1] = polar(cx, cy, r * 0.97, i);
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#8C8B84" strokeWidth={i % 3 === 0 ? 4 : 2} />;
      })}
      {[12, 3, 6, 9].map((n) => {
        const [x, y] = polar(cx, cy, r * 0.68, n);
        return <text key={n} x={x} y={y + r * 0.06} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={r * 0.16} fill="#8C8B84">{n}</text>;
      })}
      <path d={arc(cx, cy, r * 1.09, 4.5, Math.max(4.5, h))} stroke={AMBER} strokeWidth={Math.max(6, r * 0.05)} fill="none" strokeLinecap="round" opacity={0.9} />
      {MARKS.map((m, i) => {
        const [x, y] = polar(cx, cy, r * 1.09, m.h);
        return <circle key={i} cx={x} cy={y} r={Math.max(10, r * 0.07) * (0.6 + 0.4 * lit[i])} fill={m.amber ? AMBER : INK} stroke="#050505" strokeWidth={3} opacity={lit[i]} />;
      })}
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={INK} strokeWidth={Math.max(7, r * 0.055)} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={INK} strokeWidth={Math.max(4, r * 0.03)} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={Math.max(8, r * 0.06)} fill={AMBER} />
    </svg>
  );
};
export const ClockBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CLOCK_S, 0.4, 0.35);
  if (k <= 0) return null;
  const h = hourAt(T);
  const lit = MARKS.map((m) => {
    const i = ROWS.indexOf(m);
    return prog(T, AT[i] - 0.1, AT[i] + 0.3, ARRIVE);
  });
  const push = 1 + 0.03 * prog(T, 0, CLOCK_S, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick('SELASA 1 DIS, PETANG HINGGA MALAM')}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '540px 610px', opacity: prog(T, 0.05, 0.45, ARRIVE)}}>
        <Dial cx={540} cy={610} r={135} h={h} lit={lit} />
      </div>
      {/* rolling pair: the newest row at y 945, the one before it slides up to 790 and dims, older rows leave */}
      {ROWS.map((r, i) => {
        const kr = prog(T, AT[i], AT[i] + 0.4, ARRIVE);
        if (kr <= 0) return null;
        const up = ROWS.reduce((acc, _, j) => (j > i ? acc + prog(T, AT[j], AT[j] + 0.45, CAMERA) : acc), 0);
        if (up >= 2) return null;
        const o = kr * (up < 1 ? 1 - 0.5 * up : 0.5 * (2 - up));
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 945 - 155 * up + (1 - kr) * 14, width: W, display: 'flex', gap: 20, opacity: o}}>
            <div style={{width: 230, flex: 'none', fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: r.amber ? AMBER : INK, paddingTop: 6}}>{r.clock}</div>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.14, color: r.amber ? AMBER : INK}}>{r.text}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 4}}>SUMBER: {r.src}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 4. ending ----------
export const ASK = 'Siapa patut maklumkan ibu bapa dahulu bila murid terkandas di sekolah?';
