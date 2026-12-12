// RADAR, Jumaat 11 Dis 2026 (user pick #8 from the 18:10 recent-news list): Johor Bahru High Court, 11 Dis. M. Naresh, 37,
// tried for murdering S. Mathi Alagan (Jalan Siu Chin, 15 Apr 2021, 3-3.30 pagi). Judge: murder not proven, accused exceeded
// the limits of private defence. Convicted s.304(b), 7 years from arrest. The Star: expected released Fri 11 Dis after
// remission. A plain one-third of 7 years would have ended ~Dis 2025, so PAKSI never does that sum on screen: the release is
// only ever "menurut The Star". Facts: research/jbbebas_facts.md (single source, The Star 11 Dis 5.10 ptg).
// Fable reviews 11 Dis (user: "ask fable for all questions"): hook says convicted before "bebas"; judge's findings only as
// "Hakim: ..."; no night reconstruction, weapon or victim photo; victim named once as "mendiang"; road outlined, no pin;
// cover C; law crop labelled as the 1 Jan 2015 reprint text; no s.302 penalty anywhere.
// Hero: NEW FAMILY sentence meter (7-year bar, fill = held since arrest, remainder hatched, remission rule, Star's tag).
// Kit stealth 287; hero SFX paper_slide + tick (2 posts before: stamp, hit/lock).
import React from 'react';
import {Img, staticFile} from 'remotion';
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
import DIVE from './jbbebas/dive.json';
import ROAD from './jbbebas/road.json';

type LL = [number, number];
const SC: LL = ROAD.center as LL; // Jalan Siu Chin, Johor Bahru (OSM)
const OPEN = stateView('Johor');
const LANDED = {lat: SC[0], lon: SC[1], alt: 6.2, tilt: 0, head: 0}; // lowest sharp height for the z16 patch (mapRule); street outlined, no building singled out

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (...s: string[]) => Math.round((wordsOf(...s) / 3 + 0.5) * 10) / 10;
const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number, d = 0.4) => (t >= a ? prog(t, a, a + d, ARRIVE) : 0);
const r1 = (n: number) => Math.round(n * 10) / 10;

// ---------- the words ----------
const SRC = 'THE STAR, 11 DIS 2026';
type Row = {kick: string; text: string; src: string};
const ROWS: Row[] = [
  {kick: 'JALAN SIU CHIN, JOHOR BAHRU', text: 'Mendiang S. Mathi Alagan maut dalam kejadian di Jalan Siu Chin pada 15 April 2021.', src: SRC},
  {kick: 'MAHKAMAH TINGGI JOHOR BAHRU', text: 'M. Naresh, 37 tahun, didakwa membunuh di bawah Seksyen 302 Kanun Keseksaan.', src: SRC},
  {kick: 'KEPUTUSAN, 11 DIS 2026', text: 'Hakim: pendakwaan gagal membuktikan kesalahan membunuh.', src: SRC},
  {kick: 'KEPUTUSAN, 11 DIS 2026', text: 'Hakim: tertuduh melampaui had hak mempertahankan diri.', src: SRC},
];
const LAW = 'Seksyen 300, Pengecualian 2: melampaui had hak mempertahankan diri dengan suci hati dan tanpa rancangan bukan kesalahan membunuh.';
const LAW_NOTE = 'PADANAN OLEH PAKSI, TIADA DALAM LAPORAN';
const LAW_SRC = 'AKTA 574, S.300 PENGECUALIAN 2 (TEKS 1 JAN 2015)';
const LAW_IMG = 'jbbebas/s300_exc2_hl.png'; // 2015 AGC-format reprint (Cornell copy), phrase highlighted
const VERDICT = 'Dia disabitkan di bawah Seksyen 304(b), kesalahan yang lebih ringan, dan dipenjara 7 tahun dari tarikh tangkapan, 15 April 2021.';
const VERDICT_SRC = 'THE STAR, 11 DIS 2026';
const RULE = 'Banduan boleh diberi remisi, iaitu pengurangan satu pertiga daripada tempoh hukuman.'; // reg 43(1)(a): "may be granted as remission one-third", no "up to" (Fable)
const RULE_SRC = 'PERATURAN-PERATURAN PENJARA 2000, PERATURAN 43';

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.ceil(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10 + 0.1); // diveRule
const ROW_AT: number[] = [];
let cur = LAND + 1.5; // hold on the outlined road before the scrim (Fable)
ROWS.forEach((r) => {
  ROW_AT.push(r1(cur));
  cur += readS(r.text);
});
const ROWSB: [number, number] = [ROW_AT[0], r1(cur)];
const LAWB: [number, number] = [ROWSB[1], r1(ROWSB[1] + readS(LAW) + 1.6)]; // + time on the page crop
// sentence meter: one move at a time, each label held >= 1.2 s (Fable)
const M0 = LAWB[1];
const M_LINE = readS(VERDICT); // verdict line reads first, bar outline draws under it
const M_FILL = r1(M0 + M_LINE); // fill grows to 11 Dis 2026 (held since arrest)
const M_REST = r1(M_FILL + 2.2); // remainder hatches (static), BAKI label + DIKIRA PAKSI
const M_RULE = r1(M_REST + 2.0); // remission rule line
const M_TAG = r1(M_RULE + readS(RULE)); // The Star's release line slides in (tick)
const METER: [number, number] = [M0, r1(M_TAG + 2.8)]; // Star tag held >= 2.5 s
const SUM_FROM = METER[1] + 0.2;

// held fraction: 15 Apr 2021 -> 11 Dec 2026 over 7 years (15 Apr 2021 -> 15 Apr 2028). Remainder ~1 y 4 m.
const SERVED = (Date.UTC(2026, 11, 11) - Date.UTC(2021, 3, 15)) / (Date.UTC(2028, 3, 15) - Date.UTC(2021, 3, 15));
if (!(SERVED > 0.8 && SERVED < 0.82)) throw new Error(`jbbebas: held fraction ${SERVED} off`);

// ---------- closing summary ----------
export const ASK = 'Siapakah yang patut menerangkan had hak mempertahankan diri kepada orang ramai?'; // Fable pick
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Disabitkan di bawah Seksyen 304(b) dan dipenjara 7 tahun.', src: SRC}],
  unknown: ['Adakah pendakwaan akan merayu?', 'Bagaimanakah remisi dikira dalam kes ini?'],
  head: 'DILAPORKAN', // single source: not DISAHKAN (Fable)
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, ROW_AT, ROWSB, LAWB, M_FILL, M_REST, M_RULE, M_TAG, METER, SUM_FROM, DUR};

// ---------- shared bits ----------
const LBL = '#A9A8A2';
const X0 = 64;
const TOP = 560; // below the RADAR tag (x 840-1020, y 450-540); everything ends above the text block (~y 1190)
const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);
const Src: React.FC<{text: string; k?: number; paksi?: boolean}> = ({text, k = 1, paksi}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, letterSpacing: 1.2, color: LBL, marginTop: 16, opacity: k, ...(paksi ? {border: `2px dashed ${LBL}`, padding: '4px 10px'} : {})}}>
    {paksi ? text : `SUMBER: ${text}`}
  </div>
);
const Kick: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, marginBottom: 16}}>{children}</div>
);
const big = (size = 56): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: C.ink});

// ---------- rows: one fact at a time ----------
const rowOf = (t: number) => ROW_AT.reduce((n, a, i) => (t >= a ? i : n), 0);
const RowsBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ROWSB[0], ROWSB[1], 0.45, 0.3);
  if (k <= 0) return null;
  const i = rowOf(t);
  const r = ROWS[i];
  const rk = inK(t, ROW_AT[i], 0.45);
  const out = i < ROWS.length - 1 ? 1 - prog(t, ROW_AT[i + 1] - 0.25, ROW_AT[i + 1], LEAVE) : 1;
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k}}>
      <div style={{opacity: rk * out, transform: `translateY(${(1 - rk) * 22}px)`}}>
        <Kick>{r.kick}</Kick>
        <div style={big(r.text.length > 70 ? 54 : 62)}>{r.text}</div>
        <Src text={r.src} />
      </div>
    </div>
  );
};

// ---------- the law: plain line, then the real page crop ----------
const LawBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LAWB[0], LAWB[1]);
  if (k <= 0) return null;
  const ik = inK(t, LAWB[0] + 0.8, 0.6);
  const nk = inK(t, LAWB[0] + 1.6);
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 40, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
      <Kick>APA KATA UNDANG-UNDANG</Kick>
      <div style={big(40)}>{LAW}</div>
      <div style={{marginTop: 20, opacity: ik, transform: `translateY(${(1 - ik) * 18}px)`, background: '#F2F0E8', borderRadius: 6, padding: 14, boxShadow: '0 24px 40px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile(LAW_IMG)} style={{width: '100%', display: 'block'}} />
      </div>
      <Src text={LAW_SRC} />
      <div style={{marginTop: 2, opacity: nk}}>
        <Src text={LAW_NOTE} paksi />
      </div>
    </div>
  );
};

// ---------- HERO: the sentence meter ----------
const BAR_W = 952;
const BAR_H = 64;
const Lab: React.FC<{x: number; y: number; k: number; align?: 'left' | 'right' | 'center'; color?: string; size?: number; children: React.ReactNode}> = ({x, y, k, align = 'left', color = LBL, size = 26, children}) => (
  <div
    style={{
      position: 'absolute',
      left: align === 'left' ? x : undefined,
      right: align === 'right' ? BAR_W - x : undefined,
      top: y,
      ...(align === 'center' ? {left: x, transform: 'translateX(-50%)'} : {}),
      fontFamily: MONO,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: 1.5,
      color,
      opacity: k,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);
const MeterBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, METER[0], METER[1], 0.45, 0.35);
  if (k <= 0) return null;
  const barK = inK(t, METER[0] + 1.2, 0.6); // outline + ends after the verdict line starts reading
  const fill = SERVED * prog(t, M_FILL, M_FILL + 1.4, ARRIVE);
  const restK = inK(t, M_REST, 0.5);
  const ruleK = inK(t, M_RULE);
  const tagK = inK(t, M_TAG, 0.35);
  const vOut = 1 - prog(t, M_RULE - 0.3, M_RULE, LEAVE); // verdict text hands its place to the rule
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k}}>
      {/* text slot: verdict, then the remission rule + The Star's line (one block at a time) */}
      <div style={{position: 'relative', height: 250}}>
        <div style={{position: 'absolute', inset: 0, opacity: vOut}}>
          <Kick>HUKUMAN</Kick>
          <div style={big(44)}>{VERDICT}</div>
          <Src text={VERDICT_SRC} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: ruleK, transform: `translateY(${(1 - ruleK) * 12}px)`}}>
          <Kick>REMISI</Kick>
          <div style={big(42)}>{RULE}</div>
          <Src text={RULE_SRC} />
          <br />
          {/* The Star's line: tag slides in with a tick, no stamp (stamp used 2 posts back) */}
          <div
            style={{
              display: 'inline-block',
              marginTop: 18,
              opacity: tagK,
              transform: `translateX(${(1 - tagK) * -30}px)`,
              background: AMBER,
              color: '#050505',
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 27,
              letterSpacing: 1,
              padding: '8px 14px 6px',
              whiteSpace: 'nowrap',
            }}
          >
            DIJANGKA DIBEBASKAN SELEPAS REMISI, MENURUT THE STAR
          </div>
        </div>
      </div>
      <div style={{position: 'relative', width: BAR_W, height: 260, marginTop: 24, opacity: barK}}>
        <Lab x={0} y={0} k={barK} color={C.ink} size={30}>HUKUMAN: 7 TAHUN</Lab>
        <div style={{position: 'absolute', left: 0, top: 50, width: BAR_W, height: BAR_H, border: `3px solid ${LBL}`, borderRadius: 6, overflow: 'hidden', background: '#121211'}}>
          {/* remainder hatched (static, no arithmetic on remission) */}
          <div
            style={{
              position: 'absolute',
              left: BAR_W * SERVED,
              top: 0,
              bottom: 0,
              right: 0,
              opacity: restK,
              background: 'repeating-linear-gradient(135deg, rgba(169,168,162,0.6) 0 6px, transparent 6px 18px)',
            }}
          />
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: BAR_W * fill, background: AMBER}} />
        </div>
        <Lab x={0} y={128} k={barK}>15 APR 2021 (DITANGKAP)</Lab>
        <Lab x={BAR_W} y={128} k={barK} align="right">15 APR 2028 (TAMAT 7 TAHUN)</Lab>
        {/* today: tick + label at the fill edge, right-aligned to it */}
        <Lab x={BAR_W * SERVED} y={0} k={inK(t, M_FILL + 1.2)} align="right" color={AMBER} size={26}>HARI INI: 11 DIS 2026</Lab>
        <div style={{position: 'absolute', left: BAR_W * SERVED - 2, top: 36, width: 4, height: BAR_H + 24, background: C.ink, opacity: inK(t, M_FILL + 1.2)}} />
        <Lab x={0} y={176} k={inK(t, M_FILL + 0.4)} color={AMBER} size={27}>DALAM TAHANAN SEJAK DITANGKAP: HAMPIR 5 TAHUN 8 BULAN</Lab>
        {/* PAKSI's own sum: the whole line sits in the dashed DIKIRA PAKSI box */}
        <div style={{position: 'absolute', left: 0, top: 212, opacity: restK, border: `2px dashed ${LBL}`, padding: '5px 10px 3px', fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.2, color: LBL, whiteSpace: 'nowrap'}}>
          BAKI HUKUMAN: KIRA-KIRA 1 TAHUN 4 BULAN, DIKIRA PAKSI
        </div>
      </div>
    </div>
  );
};

const RoadMark: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, LAND - 0.6, ROWSB[0] + 0.6, 0.6, 0.5);
  if (k <= 0) return null;
  const pts = (ROAD.pts as LL[]).map((q) => proj(q[0], q[1]));
  const d = `M${pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L')}`;
  const pulse = 1 + 0.6 * Math.sin(Math.PI * prog(t, LAND, LAND + 1.0, ARRIVE)); // one slow pulse on landing
  const end = pts.reduce((a, q) => (q.x > a.x ? q : a), pts[0]);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
        <path d={d} fill="none" stroke="rgba(5,5,5,0.9)" strokeWidth={20 * pulse} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={AMBER} strokeWidth={9 * pulse} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: end.x + 24, top: end.y - 22, opacity: k, background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 12px 4px', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: C.ink}}>
        JALAN SIU CHIN
      </div>
    </>
  );
};
// dark band under the date + ladder while the bright city is on screen (date washed out at landing, Fable)
const TopBand: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DIVE_FROM + 1.0, ROWSB[0] + 0.4, 0.8, 0.4);
  return k > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 620, background: 'linear-gradient(180deg, rgba(5,5,5,0.78) 0px, rgba(5,5,5,0.55) 360px, rgba(5,5,5,0) 620px)', opacity: k}} /> : null;
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <TopBand t={p.t} />
    <RoadMark {...p} />
    <Scrim k={life(p.t, ROWSB[0], METER[1], 0.4, 0.35)} a={0.8} />
    <RowsBeat t={p.t} />
    <LawBeat t={p.t} />
    <MeterBeat t={p.t} />
  </div>
);

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, ROWSB[0], SUM_FROM, 30, 26);
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const jbbebas: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 287},
  label: {series: 'RADAR', topic: 'Johor'},
  coverCard: {
    layout: 'C',
    kicker: 'MAHKAMAH TINGGI JOHOR BAHRU, 11 DIS 2026',
    kickerChip: true,
    big: [{w: 'DITUDUH MEMBUNUH'}, {w: '\nDIPENJARA 7 TAHUN', s: 'a'}, {w: '\nDIJANGKA DIBEBASKAN'}],
    bigSize: 80,
    sub: 'Hakim: tertuduh melampaui had hak mempertahankan diri. Menurut The Star, dia dijangka dibebaskan selepas remisi.',
    hero: {kind: 'map', pose: {...LANDED, alt: LANDED.alt * 1.3}, marks: []},
  },
  dur: DUR,
  date: '11//DIS//2026',
  tag: 'JUMAAT 11 DIS',
  headSize: 44,
  head: [
    [{w: 'Dituduh membunuh.', s: 'b'}],
    [{w: 'Disabitkan atas kesalahan ', s: 'b'}, {w: 'lebih ringan.', s: 'a'}],
    [{w: 'Menurut The Star, dia dijangka dibebaskan pada 11 Disember.', s: 'b'}],
  ],
  brief: 'Keputusan Mahkamah Tinggi Johor Bahru pada Jumaat, 11 Disember, menurut The Star.',
  pill: 'LAPORAN THE STAR, 11 DIS',
  sources: ['thestar.com.my (11 Dis, 5.10 ptg)', 'Kanun Keseksaan (Akta 574), teks cetakan semula 1 Jan 2015', 'Peraturan-Peraturan Penjara 2000'],
  barcode: ['PAKSI\\RADAR', '11.12.2026', 'JOHOR BAHRU, JOHOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ROWSB[0], ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Johor', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'MAHKAMAH TINGGI, JOHOR BAHRU'}],
  badges: [],
  pins: [], // the exact spot is not reported: the road is outlined, no point pin (Fable)
  locator: {
    ladder: [
      {name: 'JOHOR', at: 0.3},
      {name: 'JOHOR BAHRU', at: DIVE_FROM + 1.2},
      {name: 'JALAN SIU CHIN', at: LAND - 0.6},
    ],
    anchors: [],
    box: {at: SC, km: 3, from: 0.4, to: LAND - 0.3},
    until: ROW_AT[1],
    top: 290,
  },
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: THE STAR (11 DIS 2026), KANUN KESEKSAAN (AKTA 574), PERATURAN-PERATURAN PENJARA 2000. LOKASI: JALAN, BUKAN TITIK KEJADIAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: ROWSB[0], sfx: 'cut', vol: 0.2},
    ...ROW_AT.slice(1).map((a) => ({at: a - 0.1, sfx: 'tick' as const, vol: 0.16})),
    {at: LAWB[0], sfx: 'page_turn', vol: 0.22},
    {at: METER[0], sfx: 'cut', vol: 0.18},
    {at: M_FILL, sfx: 'counter_roll', vol: 0.16},
    {at: M_REST, sfx: 'paper_slide', vol: 0.24},
    {at: M_TAG, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarJbBebas = makeRadar(jbbebas);
