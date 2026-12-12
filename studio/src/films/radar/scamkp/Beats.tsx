// RADAR scamkp (10 Dis 2026): two online investment scam cases, Kuantan and Pekan. Facts: research/scamkp_facts.md.
// Only source: Sinar Harian 10 Dis (police district chiefs). Not invented: Kuantan account count, per-day split in Pekan,
// app name, which transfer went to which account. The phone is ILUSTRASI; its numbers are the police figures.
import React from 'react';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';

export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
export const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number) => (t >= a ? prog(t, a, a + 0.4, ARRIVE) : 0);
const r10 = (s: number) => Math.round(s * 10) / 10;

export type LL = [number, number];
export const KUANTAN: LL = [3.8077, 103.326]; // town centre (OSM)
export const PEKAN: LL = [3.4925, 103.3897]; // town centre (OSM)

const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const APP = '#3DDC84'; // the fake app's own green: inside the ILUSTRASI phone only
const X0 = 64;
const TOP = 400;
const am: React.CSSProperties = {color: AMBER};

const Src: React.FC<{text: string; k?: number}> = ({text, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 14, opacity: k}}>SUMBER: {text}</div>
);
const Kick: React.FC<{children: React.ReactNode; k?: number}> = ({children, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, marginBottom: 12, opacity: k}}>{children}</div>
);

/** One line at a time in a fixed slot: each line replaces the one before (one idea on screen). */
type Say = {at: number; to: number; node: React.ReactNode};
const Slot: React.FC<{t: number; a: number; lines: Say[]; h?: number; size?: number}> = ({t, a, lines, h = 150, size = 42}) => (
  <div style={{position: 'relative', height: h, marginRight: 250}}>
    {lines.map((l, i) => {
      const k = life(t, a + l.at, a + l.to, 0.35, 0.25);
      if (k <= 0) return null;
      return (
        <div key={i} style={{position: 'absolute', inset: 0, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
          {l.node}
        </div>
      );
    })}
  </div>
);
/** Lines timed by reading speed (3 words/s) plus a hold for the motion that goes with each. */
const timeLines = (texts: string[], holds: number[], start = 0.3): {at: number[]; end: number} => {
  let at = start;
  const out = texts.map((s, i) => {
    const a = at;
    at += Math.max(wordsOf(s) / 3 + 0.5, holds[i] ?? 0);
    return r10(a);
  });
  return {at: out, end: r10(at)};
};

// ---------- 1. HERO: Kuantan. On the screen vs out of her account ----------
const K_TXT = [
  'Dia melihat iklan pelaburan saham di Facebook.',
  'Dia membuat 26 pemindahan wang, berjumlah RM254,015.',
  'Aplikasi itu menunjukkan untung RM1.15 juta.',
  'Untuk mengeluarkan wang, dia disuruh membayar RM185,092 lagi.',
];
const K = timeLines(K_TXT, [2.4, 4.2, 3.0, 3.4]);
export const KUANTAN_S = r10(K.end + 0.6);
const TICK_AT = K.at[1] + 0.2;
const TICK_GAP = 0.1;
const TOTAL_K_AT = r10(TICK_AT + 26 * TICK_GAP + 0.3);
const TAP_AT = K.at[3] + 0.5;
const POP_AT = TAP_AT + 0.45;
export const KUANTAN_CUES = (a: number) => [
  {at: a + 0.2, sfx: 'cut' as const, vol: 0.18},
  ...Array.from({length: 26}, (_, i) => ({at: a + TICK_AT + i * TICK_GAP, sfx: 'tick' as const, vol: i % 2 ? 0.08 : 0.12})),
  {at: a + TOTAL_K_AT, sfx: 'stamp' as const, vol: 0.2},
  {at: a + K.at[2] + 0.2, sfx: 'decode' as const, vol: 0.16},
  {at: a + TAP_AT, sfx: 'tap' as const, vol: 0.2},
  {at: a + POP_AT, sfx: 'alert' as const, vol: 0.2},
];

const PH_W = 320;
const PH_H = 520;
/** ILUSTRASI phone: a generic trading app. Profit shows at line 3, the locked button is tapped at line 4. */
const Phone: React.FC<{t: number; a: number}> = ({t, a}) => {
  const on = inK(t, a + K.at[2] - 0.3);
  const draw = prog(t, a + K.at[2], a + K.at[2] + 1.4, ARRIVE);
  const profit = prog(t, a + K.at[2] + 0.6, a + K.at[2] + 1.0, STAMP);
  const tap = t >= a + TAP_AT ? prog(t, a + TAP_AT, a + TAP_AT + 0.5) : 0;
  const pop = t >= a + POP_AT ? prog(t, a + POP_AT, a + POP_AT + 0.45, STAMP) : 0;
  const pts = [0, 6, 4, 12, 10, 18, 15, 26, 22, 34, 31, 44, 40, 58, 70].map((v, i, arr) => [(i / (arr.length - 1)) * 210, 110 - v * 1.5]);
  const n = Math.max(2, Math.round(draw * pts.length));
  return (
    <div style={{position: 'relative', width: PH_W, height: PH_H, opacity: on, transform: `translateY(${(1 - on) * 20}px) rotate(-2deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 54, background: '#0d0f0e', border: '6px solid #2a2c2b', boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}} />
      <div style={{position: 'absolute', left: 22, right: 22, top: 26, bottom: 26, borderRadius: 38, background: '#070908', overflow: 'hidden', padding: '26px 20px'}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: '#6b706d'}}>PORTFOLIO SAHAM</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: '#6b706d', marginTop: 18}}>UNTUNG</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, whiteSpace: 'nowrap', color: APP, opacity: profit, transform: `scale(${0.8 + 0.2 * profit})`, transformOrigin: 'left center'}}>RM1.15 JUTA</div>
        <svg width={210} height={115} style={{marginTop: 14, overflow: 'visible'}}>
          <polyline points={pts.slice(0, n).map((p) => p.join(',')).join(' ')} fill="none" stroke={APP} strokeWidth={5} strokeLinejoin="round" />
        </svg>
        <div style={{position: 'absolute', left: 26, right: 26, bottom: 22, height: 64, borderRadius: 18, background: tap > 0 ? '#2c2f2d' : '#1b1d1c', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 26, color: '#c9ccca', letterSpacing: 1}}>KELUARKAN</span>
          {tap > 0 && tap < 1 ? <div style={{position: 'absolute', width: 40 + 120 * tap, height: 40 + 120 * tap, borderRadius: '50%', border: `4px solid ${C.ink}`, opacity: 1 - tap}} /> : null}
        </div>
        {pop > 0 ? (
          <div style={{position: 'absolute', left: 12, right: 12, top: 215, background: '#111', border: `4px solid ${AMBER}`, borderRadius: 18, padding: '22px 20px', transform: `scale(${0.85 + 0.15 * pop})`, opacity: Math.min(1, pop * 1.4), boxShadow: '0 20px 40px rgba(0,0,0,0.8)'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: AMBER, textAlign: 'center'}}>RM185,092</div>
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: -6, top: -40, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: '#050505', background: C.ink, padding: '3px 10px'}}>ILUSTRASI</div>
    </div>
  );
};
/** Real money out: 26 transfer marks (equal marks: the amounts of each transfer were not given), then the total. */
const Transfers: React.FC<{t: number; a: number}> = ({t, a}) => {
  const head = inK(t, a + K.at[1]);
  const tot = t >= a + TOTAL_K_AT ? prog(t, a + TOTAL_K_AT, a + TOTAL_K_AT + 0.45, STAMP) : 0;
  return (
    <div style={{opacity: head}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>WANG DIPINDAHKAN MANGSA</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(9, 86px)', gap: 12, marginTop: 14}}>
        {Array.from({length: 26}, (_, i) => {
          const k = inK(t, a + TICK_AT + i * TICK_GAP);
          return (
            <div key={i} style={{width: 86, height: 56, border: `3px solid ${k > 0.5 ? AMBER : DIM}`, background: `rgba(255,176,0,${0.25 * k})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, color: k > 0.5 ? C.ink : LBL}}>
              {i + 1}
            </div>
          );
        })}
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 10}}>26 PEMINDAHAN KE BEBERAPA AKAUN BANK</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, color: AMBER, marginTop: 18, opacity: tot, transform: `scale(${0.8 + 0.2 * tot})`, transformOrigin: 'left center'}}>RM254,015</div>
    </div>
  );
};
export const KuantanBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + KUANTAN_S);
  if (k <= 0) return null;
  const lines: Say[] = [
    {at: K.at[0], to: K.at[1], node: <>Dia melihat iklan pelaburan saham di <span style={am}>Facebook</span>.</>},
    {at: K.at[1], to: K.at[2], node: <>Dia membuat <span style={am}>26 pemindahan wang</span>, berjumlah RM254,015.</>},
    {at: K.at[2], to: K.at[3], node: <>Aplikasi itu menunjukkan untung <span style={{color: APP}}>RM1.15 juta</span>.</>},
    {at: K.at[3], to: KUANTAN_S, node: <>Untuk mengeluarkan wang, dia disuruh membayar <span style={am}>RM185,092 lagi</span>.</>},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 40}}>
        <Kick>KES 1 DI KUANTAN, EJEN INSURANS WANITA</Kick>
        <Slot t={t} a={a} lines={lines} />
        <Src text="KETUA POLIS DAERAH KUANTAN VIA SINAR HARIAN, 10 DIS" k={inK(t, a + 0.6)} />
        {/* one picture at a time: the 26 transfers with line 2, then the app with lines 3 and 4 */}
        <div style={{position: 'relative', height: 580, marginTop: 6}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 30, opacity: life(t, a + K.at[1], a + K.at[2], 0.4, 0.3)}}>
            <Transfers t={t} a={a} />
          </div>
          <div style={{position: 'absolute', left: (952 - PH_W) / 2, top: 44, opacity: life(t, a + K.at[2] - 0.3, a + KUANTAN_S, 0.4, 0.3)}}>
            <Phone t={t} a={a} />
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- 2. Pekan: 14 ATM transfers in five days, into six accounts ----------
const P_TXT = [
  'Selepas iklan pelaburan, dia menerima pautan kumpulan WhatsApp.',
  'Dia memindahkan RM78,863 di ATM, 14 kali, ke enam akaun bank.',
  'Dia diminta membayar RM46,000 lagi, lalu membuat laporan polis.',
];
const P = timeLines(P_TXT, [2.4, 4.8, 3.6]);
export const PEKAN_S = r10(P.end + 0.5);
const ATM_AT = P.at[1] + 0.2;
const ATM_GAP = 0.16;
const FLOW_AT = r10(ATM_AT + 14 * ATM_GAP + 0.2);
export const PEKAN_CUES = (a: number) => [
  {at: a + 0.2, sfx: 'cut' as const, vol: 0.18},
  ...Array.from({length: 14}, (_, i) => ({at: a + ATM_AT + i * ATM_GAP, sfx: 'tick' as const, vol: 0.12})),
  {at: a + FLOW_AT, sfx: 'whoosh' as const, vol: 0.16},
  {at: a + FLOW_AT + 1.1, sfx: 'stamp' as const, vol: 0.2},
  {at: a + P.at[2] + 0.3, sfx: 'tick' as const, vol: 0.16},
];
const AcctFlow: React.FC<{t: number; a: number}> = ({t, a}) => {
  const head = inK(t, a + P.at[1]);
  const flow = prog(t, a + FLOW_AT, a + FLOW_AT + 0.9, ARRIVE);
  const TOT_P = FLOW_AT + 1.1;
  const tot = t >= a + TOT_P ? prog(t, a + TOT_P, a + TOT_P + 0.45, STAMP) : 0;
  const ask = inK(t, a + P.at[2] + 0.3);
  const ACC_Y = [0, 1, 2, 3, 4, 5].map((i) => 14 + i * 52);
  return (
    <div style={{opacity: head}}>
      <div style={{display: 'flex', gap: 24}}>
        <div style={{width: 430}}>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>14 PEMINDAHAN DI ATM</div>
          <div style={{borderTop: `3px solid ${LBL}`, marginTop: 10, paddingTop: 6, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>1 HINGGA 5 DIS</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 48px)', gap: 10, marginTop: 12}}>
            {Array.from({length: 14}, (_, i) => {
              const k = inK(t, a + ATM_AT + i * ATM_GAP);
              return <div key={i} style={{width: 48, height: 64, border: `3px solid ${k > 0.5 ? AMBER : DIM}`, background: `rgba(255,176,0,${0.22 * k})`, borderRadius: 4}} />;
            })}
          </div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 10}}>JUMLAH SETIAP PEMINDAHAN TIDAK DINYATAKAN</div>
        </div>
        <svg width={110} height={330} style={{overflow: 'visible', opacity: flow}}>
          {ACC_Y.map((y, i) => (
            <path key={i} d={`M0 120 C 55 120, 55 ${y + 20}, ${110 * flow} ${y + 20}`} fill="none" stroke={AMBER} strokeWidth={3} opacity={0.8} />
          ))}
        </svg>
        <div style={{position: 'relative', width: 200, height: 330}}>
          {ACC_Y.map((y, i) => {
            const k = prog(t, a + FLOW_AT + 0.5 + i * 0.08, a + FLOW_AT + 0.9 + i * 0.08, ARRIVE);
            return (
              <div key={i} style={{position: 'absolute', top: y, left: 0, width: 200, height: 40, border: `3px solid ${k > 0.5 ? AMBER : DIM}`, display: 'flex', alignItems: 'center', paddingLeft: 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: C.ink, opacity: k}}>
                AKAUN {i + 1}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 18}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: AMBER, opacity: tot, transform: `scale(${0.8 + 0.2 * tot})`, transformOrigin: 'left center'}}>RM78,863</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink, border: `3px solid ${AMBER}`, padding: '6px 14px', opacity: ask}}>DIMINTA MEMBAYAR RM46,000 LAGI</div>
      </div>
    </div>
  );
};
export const PekanBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + PEKAN_S);
  if (k <= 0) return null;
  const lines: Say[] = [
    {at: P.at[0], to: P.at[1], node: <>Selepas iklan pelaburan, dia menerima pautan kumpulan <span style={am}>WhatsApp</span>.</>},
    {at: P.at[1], to: P.at[2], node: <>Dia memindahkan RM78,863 di ATM, <span style={am}>14 kali</span>, ke enam akaun bank.</>},
    {at: P.at[2], to: PEKAN_S, node: <>Dia diminta membayar <span style={am}>RM46,000 lagi</span>, lalu membuat laporan polis.</>},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP - 40}}>
        <Kick>KES 2 DI PEKAN, PESARA GURU, 67 TAHUN</Kick>
        <Slot t={t} a={a} lines={lines} />
        <div style={{marginTop: 30}}>
          <AcctFlow t={t} a={a} />
        </div>
        <Src text="KETUA POLIS DAERAH PEKAN VIA SINAR HARIAN, 10 DIS" k={inK(t, a + 0.6)} />
      </div>
    </div>
  );
};

// ---------- 3. the pattern: both were told to pay more; the total is PAKSI's own sum ----------
const S_1 = 'Dalam kedua-dua kes, mangsa diminta membayar lagi.';
const S_2_AT = r10(wordsOf(S_1) / 3 + 2.0);
const S_2 = 'Jumlah rugi dua kes ini RM332,878.';
export const PATTERN_S = r10(S_2_AT + wordsOf(S_2) / 3 + 1.6);
export const PATTERN_2_AT = S_2_AT;
export const PatternBeat: React.FC<{t: number; a: number}> = ({t, a}) => {
  const k = life(t, a, a + PATTERN_S);
  if (k <= 0) return null;
  const k2 = inK(t, a + S_2_AT);
  const cols: [string, string][] = [
    ['KUANTAN', 'RM185,092'],
    ['PEKAN', 'RM46,000'],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.12, color: C.ink, marginRight: 250, opacity: inK(t, a + 0.2)}}>
          Dalam kedua-dua kes, mangsa <span style={am}>diminta membayar lagi</span>.
        </div>
        <div style={{display: 'flex', gap: 18, marginTop: 28}}>
          {cols.map(([p, v], i) => {
            const on = inK(t, a + 0.9 + i * 0.5);
            return (
              <div key={p} style={{flex: 1, border: `4px solid ${AMBER}`, background: 'rgba(255,176,0,0.08)', padding: '18px 22px', opacity: on, transform: `translateY(${(1 - on) * 14}px)`}}>
                <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>{p}</div>
                <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>DIMINTA MEMBAYAR LAGI</div>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.ink, marginTop: 6}}>{v}</div>
              </div>
            );
          })}
        </div>
        <div style={{width: 80, height: 4, background: DIM, margin: '36px 0 22px', opacity: k2}} />
        <div style={{opacity: k2, transform: `translateY(${(1 - k2) * 12}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>JUMLAH RUGI DUA KES</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, color: AMBER, lineHeight: 1.05}}>RM332,878</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 14, opacity: k2}}>DIKIRA PAKSI: RM254,015 + RM78,863</div>
        <Src text="KETUA POLIS DAERAH KUANTAN DAN PEKAN VIA SINAR HARIAN, 10 DIS. DISIASAT DI BAWAH SEKSYEN 420 KANUN KESEKSAAN (MENIPU)" k={k2} />
      </div>
    </div>
  );
};
