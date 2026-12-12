// Beats for RADAR 'Ops Angsa: pejabat 8 pagi–5 petang dipercayai bangunkan aplikasi judi' (Rabu 9 Dis 2026, user pick #9).
// Sources: Bernama BM 8 Dis 8.33 ptg (id 2645626) + Kosmo 8 Dis 6.20 ptg; Datuk M. Kumar, sidang media khas Menara 2 Bukit Aman,
// Isnin 8 Dis. Plan research/plan_opangsa.md (Fable plan notes folded in: no punch-card machine, no conveyor, no 'kilang',
// 'dipercayai' + 'menurut polis', no exact-count roll on ~383, roles not detailed, money tied to Ops Angsa nationwide).
// Kept OFF: phone-credit mechanic, MCMC ads, 73 Indonesians (separate Penang raid), 'peranan tidak diperincikan' (unsourced absence).
// Fable stills pass: Kumar's own words for the split ('supaya pekerja tidak mengetahui'), ditahan (Bernama verb), cash folded into money.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
const chip = (s: string, k: number): React.ReactNode => (
  <div style={{position: 'absolute', left: X + 576, top: 552, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: '#050505', background: LBL, padding: '4px 10px', opacity: k}}>{s}</div>
);

export const S = {
  head1: 'Syarikat 8 pagi hingga 5 petang',
  head2: 'dipercayai membangunkan',
  head2b: 'aplikasi judi.',
  head3: 'Kira-kira 383 individu ditahan.',
  brief: 'Serbuan serentak di Kuala Lumpur, Selangor dan Pulau Pinang di bawah Ops Angsa.',
};
export const SRC_BOTH = 'SUMBER: SIDANG MEDIA BUKIT AMAN, 8 DIS (BERNAMA, KOSMO)';

// ---------- 1. the target + who said it ----------
export const TARGET = {
  kick: 'SIDANG MEDIA BUKIT AMAN, 8 DIS 2026',
  a: 'Polis menyerbu sebuah syarikat tempatan yang dipercayai membangunkan aplikasi judi dalam talian.',
};
const TA = 0.6;
const TB = r20(TA + readS(wordsOf(TARGET.a)));
export const TARGET_S = r20(TB + 1.2);
export const TARGET_CUES = {a: TA, b: TB};
export const TargetBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TARGET_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TARGET.kick)}
      <div style={{position: 'absolute', left: X, top: 470, width: 560, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: INK, ...rise(inK(T, 0.2))}}>
        Datuk M. Kumar
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL, marginTop: 10, lineHeight: 1.3}}>PENGARAH JABATAN SIASATAN JENAYAH, BUKIT AMAN</div>
      </div>
      <div style={{position: 'absolute', left: X + W - 240, top: 462, width: 240, ...rise(inK(T, 0.1))}}>
        <Img src={staticFile('radar/opangsa/kumar_kosmo.jpg')} style={{display: 'block', width: 240, height: 270, objectFit: 'cover', objectPosition: '34% 30%', border: `2px solid ${EDGE}`}} />
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 0.5, color: LBL, marginTop: 4}}>FOTO: KOSMO</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 790, width: W, ...big(inK(T, TA), INK, 44)}}>{TARGET.a}</div>
      {src(SRC_BOTH, 960, inK(T, TB - 1.5))}
    </div>
  );
};

// ---------- 2. HERO, NEW FAMILY "split desks": office hours, two departments, fragments complete one phone screen ----------
export const OFFICE = {
  kick: 'MENURUT POLIS',
  l1: 'Syarikat itu beroperasi seperti syarikat biasa, dari 8 pagi hingga 5 petang.',
  l2: 'Tugasan dipecahkan mengikut jabatan.',
  l3: 'Tujuannya supaya pekerja tidak mengetahui keseluruhan operasi aplikasi judi itu.',
};
const L1 = 0.3;
const CLOCK = [0.9, 3.6] as const; // hour hand 8 -> 5
const L2 = r20(L1 + readS(wordsOf(OFFICE.l1)) + 0.2);
const PASS = [L2 + 0.6, L2 + 1.4] as const; // A's fragment slides to desk B
const FLY0 = r20(L2 + Math.max(readS(wordsOf(OFFICE.l2)), 1.6) + 0.3);
const FLY = [FLY0, r20(FLY0 + 0.8)] as const;
const REVEAL = r20(FLY[1] + 0.15);
const STAMP = r20(REVEAL + 0.6);
const L3 = r20(STAMP + 0.5);
export const OFFICE_S = r20(L3 + readS(wordsOf(OFFICE.l3)) + 0.9);
export const OFFICE_CUES = {clock: CLOCK[0], pass: PASS[0], fly: FLY[0], reveal: REVEAL, stamp: STAMP, l2: L2, l3: L3};

const DESK = {w: 230, h: 150, top: 800, gap: 30};
const PH = {x: X + 576, top: 600, w: 260, h: 440};
const Fragment: React.FC<{kind: 'a' | 'b'}> = ({kind}) => (
  <div style={{width: 150, height: 74, boxSizing: 'border-box', border: `3px solid ${AMBER}`, background: '#2A2A27', borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', gap: 8}}>
    {(kind === 'a' ? [90, 60] : [70, 85]).map((w, i) => <div key={i} style={{height: 12, width: `${w}%`, background: '#6B6A65', borderRadius: 3}} />)}
  </div>
);
const Desk: React.FC<{x: number; name: string; k: number}> = ({x, name, k}) => (
  <div style={{position: 'absolute', left: x, top: DESK.top, width: DESK.w, ...rise(k)}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: INK, marginBottom: 8}}>{name}</div>
    <div style={{width: DESK.w, height: DESK.h, boxSizing: 'border-box', border: `4px solid ${EDGE}`, background: '#121211', borderRadius: 6}} />
    <div style={{width: 40, height: 22, background: EDGE, margin: '0 auto'}} />
    <div style={{width: DESK.w + 30, height: 12, background: '#2A2A27', marginLeft: -15}} />
  </div>
);
const Clock: React.FC<{T: number; k: number}> = ({T, k}) => {
  const h = 240 + 270 * prog(T, CLOCK[0], CLOCK[1], ARRIVE); // 8 o'clock (240 deg) to 5 o'clock (150 + 360)
  const late = prog(T, CLOCK[1] - 0.2, CLOCK[1] + 0.1);
  return (
    <div style={{position: 'absolute', left: X, top: 600, display: 'flex', alignItems: 'center', gap: 26, ...rise(k)}}>
      <div style={{position: 'relative', width: 130, height: 130, borderRadius: '50%', border: `5px solid ${INK}`, boxSizing: 'border-box'}}>
        {Array.from({length: 12}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 60, top: 6, width: 4, height: i % 3 ? 8 : 14, background: LBL, transformOrigin: '2px 54px', transform: `rotate(${i * 30}deg)`}} />
        ))}
        <div style={{position: 'absolute', left: 61, top: 30, width: 6, height: 36, background: AMBER, borderRadius: 3, transformOrigin: '3px 34px', transform: `rotate(${h}deg)`}} />
        <div style={{position: 'absolute', left: 62, top: 18, width: 4, height: 48, background: INK, borderRadius: 2, transformOrigin: '2px 46px', transform: `rotate(${h * 12}deg)`}} />
        <div style={{position: 'absolute', left: 57, top: 57, width: 14, height: 14, borderRadius: '50%', background: INK}} />
      </div>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: INK, lineHeight: 1.35}}>
        <div>8.00 PAGI</div>
        <div style={{color: late > 0 ? AMBER : EDGE, opacity: 0.3 + 0.7 * late}}>5.00 PETANG</div>
      </div>
    </div>
  );
};
const Phone: React.FC<{T: number; k: number}> = ({T, k}) => {
  const full = prog(T, REVEAL, REVEAL + 0.4, ARRIVE);
  const st = prog(T, STAMP, STAMP + 0.25, ARRIVE);
  return (
    <div style={{position: 'absolute', left: PH.x, top: PH.top, width: PH.w, height: PH.h, ...rise(k)}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', border: `6px solid ${INK}`, borderRadius: 34, background: '#0B0B0A'}} />
      <div style={{position: 'absolute', left: PH.w / 2 - 30, top: 14, width: 60, height: 8, borderRadius: 4, background: EDGE}} />
      {/* empty slots until the fragments land */}
      {[110, 250].map((y, i) => (
        <div key={i} style={{position: 'absolute', left: (PH.w - 170) / 2, top: y, width: 170, height: 94, boxSizing: 'border-box', border: `3px dashed ${EDGE}`, borderRadius: 10, opacity: 1 - full}} />
      ))}
      {/* the completed screen: three reels and a spin button, no brand */}
      <div style={{position: 'absolute', left: 22, right: 22, top: 70, bottom: 40, opacity: full}}>
        <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 40}}>
          {['7', '7', '7'].map((c, i) => (
            <div key={i} style={{width: 62, height: 92, borderRadius: 8, background: INK, color: '#050505', fontFamily: SANS, fontWeight: 900, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c}</div>
          ))}
        </div>
        <div style={{margin: '36px auto 0', width: 170, height: 60, borderRadius: 30, background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 900, fontSize: 28, letterSpacing: 2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PUTAR</div>
      </div>
      <div style={{position: 'absolute', left: -30, top: PH.h - 110, width: PH.w + 60, textAlign: 'center', boxSizing: 'border-box', border: `5px solid ${AMBER}`, background: 'rgba(5,5,5,0.9)', padding: '8px 0', fontFamily: MONO, fontWeight: 900, fontSize: 40, letterSpacing: 3, color: AMBER, opacity: st, transform: `rotate(-6deg) scale(${1.25 - 0.25 * st})`}}>APLIKASI JUDI</div>
    </div>
  );
};
export const OfficeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, OFFICE_S);
  if (k <= 0) return null;
  const line = (s: string, a: number, b: number) => {
    const kk = prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b));
    return kk > 0 ? <div style={{position: 'absolute', left: X, top: 458, width: W, ...big(kk, INK, 42)}}>{s}</div> : null;
  };
  const deskK = inK(T, 0.6);
  const ax = X;
  const bx = X + DESK.w + DESK.gap;
  const slotY = DESK.top + 40 + (DESK.h - 74) / 2;
  const pass = prog(T, PASS[0], PASS[1], ARRIVE);
  const fly = prog(T, FLY[0], FLY[1], ARRIVE);
  const landed = prog(T, REVEAL - 0.05, REVEAL + 0.2);
  // fragment A: desk A -> desk B (stacked above B's) -> phone top slot; fragment B: desk B -> phone lower slot
  const aStart = {x: ax + (DESK.w - 150) / 2, y: slotY};
  const aMid = {x: bx + (DESK.w - 150) / 2, y: slotY - 84};
  const bStart = {x: bx + (DESK.w - 150) / 2, y: slotY};
  const slotA = {x: PH.x + (PH.w - 150) / 2, y: PH.top + 120};
  const slotB = {x: PH.x + (PH.w - 150) / 2, y: PH.top + 260};
  const lerp = (p: {x: number; y: number}, q: {x: number; y: number}, u: number) => ({x: p.x + (q.x - p.x) * u, y: p.y + (q.y - p.y) * u});
  const aPos = lerp(lerp(aStart, aMid, pass), slotA, fly);
  const bPos = lerp(bStart, slotB, fly);
  const fragK = inK(T, 1.0) * (1 - landed);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(OFFICE.kick)}
      {chip('ILUSTRASI', inK(T, FLY0 - 0.6))}
      {line(OFFICE.l1, L1, L2)}
      {line(OFFICE.l2, L2, L3)}
      {line(OFFICE.l3, L3, OFFICE_S + 1)}
      <Clock T={T} k={inK(T, 0.5) * (1 - prog(T, FLY[0], FLY[0] + 0.4))} />
      <Desk x={ax} name="JABATAN A" k={deskK} />
      <Desk x={bx} name="JABATAN B" k={deskK} />
      <Phone T={T} k={inK(T, FLY[0] - 0.6)} />
      {[{p: aPos, kind: 'a' as const}, {p: bPos, kind: 'b' as const}].map(({p, kind}) => (
        <div key={kind} style={{position: 'absolute', left: p.x, top: p.y, opacity: fragK}}><Fragment kind={kind} /></div>
      ))}
      {src('SUMBER: KATA M. KUMAR (BERNAMA, 8 DIS). SKRIN: ILUSTRASI', 1084, inK(T, L3))}
    </div>
  );
};

// ---------- 3. arrests by year, Ops Angsa nationwide (Bernama: 'setakat semalam' = up to 7 Dis) ----------
export const BARS = {
  kick: 'TANGKAPAN JUDI, SELURUH NEGARA',
  a: 'Tahun ini, tangkapan menerusi Ops Angsa meningkat lebih dua kali ganda berbanding tahun lalu.',
  rows: [
    {y: '2024', v: 8000, t: '8,000'},
    {y: '2025', v: 7304, t: '7,304'},
    {y: '2026', v: 18991, t: '18,991', note: 'HINGGA 7 DIS', hot: true},
  ],
  src: 'SUMBER: PDRM, DIPETIK BERNAMA (8 DIS 2026)',
};
const BA = 0.4;
const BR = r20(BA + readS(wordsOf(BARS.a)));
export const BARS_S = r20(BR + 3.0);
export const BARS_CUES = {rows: [0, 1, 2].map((i) => r20(BR - 1.6 + i * 0.5))};
export const BarsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, BARS_S);
  if (k <= 0) return null;
  const MAXW = 560;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(BARS.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(inK(T, BA), INK, 46)}}>{BARS.a}</div>
      {BARS.rows.map((r, i) => {
        const a = BARS_CUES.rows[i];
        const g = prog(T, a, a + 0.6, ARRIVE);
        const top = 690 + i * 120;
        const color = r.hot ? AMBER : LBL;
        return (
          <div key={r.y} style={{position: 'absolute', left: X, top, width: W, height: 96, opacity: prog(T, a - 0.1, a + 0.2)}}>
            <div style={{position: 'absolute', left: 0, top: 20, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK}}>{r.y}</div>
            <div style={{position: 'absolute', left: 120, top: 14, height: 56, width: (MAXW * r.v / 18991) * g, background: color}} />
            <div style={{position: 'absolute', left: 120 + (MAXW * r.v / 18991) * g + 18, top: 10, fontFamily: SANS, fontWeight: 900, fontSize: 52, color, fontVariantNumeric: 'tabular-nums'}}>{r.t}</div>
            {r.note ? <div style={{position: 'absolute', left: 120, top: 76, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: LBL}}>{r.note}</div> : null}
          </div>
        );
      })}
      {src(BARS.src, 1060, inK(T, BR - 0.4))}
    </div>
  );
};

// ---------- 4. assets frozen and seized (Bernama: 'menerusi operasi itu'; Kosmo rounds to RM35.5 / RM46 juta) ----------
export const MONEY = {
  kick: 'ASET DIBEKUKAN DAN DISITA, OPS ANGSA',
  big: 'RM82.05 juta',
  rows: [
    {v: 'RM35.65 juta', t: 'disita dan dilucuthakkan.'},
    {v: 'RM46.39 juta', t: 'dibekukan, masih disiasat.'},
    {v: 'RM197,700', t: 'wang tunai dirampas.'},
  ],
};
const MR = [1.4, 2.6, 3.8];
export const MONEY_S = r20(MR[2] + readS(wordsOf(MONEY.rows[2].v, MONEY.rows[2].t)) + 1.6);
export const MONEY_CUES = {big: 0.3, rows: MR};
export const MoneyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, MONEY_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(MONEY.kick)}
      <div style={{position: 'absolute', left: X, top: 470, fontFamily: SANS, fontWeight: 900, fontSize: 120, letterSpacing: -2, color: AMBER, lineHeight: 1, fontVariantNumeric: 'tabular-nums', ...rise(inK(T, 0.3))}}>{MONEY.big}</div>
      {MONEY.rows.map((r, i) => (
        <div key={r.v} style={{position: 'absolute', left: X, top: 640 + i * 125, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${i === 0 ? AMBER : LBL}`, paddingLeft: 24, ...rise(inK(T, MR[i]))}}>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 60, color: INK, fontVariantNumeric: 'tabular-nums', lineHeight: 1.05}}>{r.v}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, color: LBL}}>{r.t}</div>
        </div>
      ))}
      {src('SUMBER: KATA M. KUMAR, DIPETIK BERNAMA (8 DIS 2026)', 1020, inK(T, MR[2]))}
    </div>
  );
};

export const ASK = 'Bilakah pindaan Akta Rumah Judi Terbuka 1953 patut dibentangkan di Parlimen?'; // Fable pick, user OK 9 Dis
