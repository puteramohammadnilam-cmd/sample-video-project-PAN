// Beats for RADAR 'Kenaikan gaji tahunan tidak automatik, kata Mahkamah Rayuan' (Sat 5 Dis 2026, user pick #12, "ask fable").
// Facts research/radar_gaji_facts.md + FMT EN/BM (K. Parkaran, 3 Dis 2026), re-fetched verbatim 5 Dis 12:20. Plan + Fable MUSTs
// research/plan_gaji.md. Written judgment 6 Nov, Hakim Ahmad Kamal Md Shahid (with Ismail Ibrahim, Latifah Tahar), unanimous.
// Kept OFF screen (Fable): RM1,700, "semua pekerja", Akta Kerja 1955 / s.30(5), counsel names, MTUC. DBP standard Malay.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const PAPER = '#EDE7D3';
const PINK = '#26241C';
const RED = '#B45309';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const SRC = 'SUMBER: FMT, 3 DIS 2026';
const at2 = (a: number, ...s: string[]) => r20(a + readS(wordsOf(...s)) + 0.1);

export const S = {
  head1: 'Kenaikan gaji tahunan',
  head2: 'tidak automatik,',
  head3: 'kata Mahkamah Rayuan.',
  brief: 'Tiga hakim sebulat suara menolak rayuan kesatuan pekerja hotel. Penghakiman bertulis 6 November.',
};

// ---------- 1. the case: real CC0 photo of Istana Kehakiman (Aug 2026, crest cropped out) ----------
export const CASE = {
  kick: 'KES PEKERJA HOTEL',
  a: 'Kesatuan pekerja hotel membawa pengendali Hotel Grand Millennium ke Mahkamah Rayuan.',
  b: 'Kesatuan mahu gaji naik setiap tahun pada kadar tetap, tanpa mengira prestasi.',
};
const CA = 0.5;
const CB = at2(CA, CASE.a);
export const CASE_S = r20(CB + readS(wordsOf(CASE.b)) + 0.8);
export const CASE_CUES = {b: CB};
export const CaseBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CASE_S);
  if (k <= 0) return null;
  const ph = prog(T, 0.05, 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(CASE.kick)}
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...rise(ph)}}>
        <div style={{border: `2px solid ${EDGE}`, background: '#050505', padding: 6, overflow: 'hidden'}}>
          <Img src={staticFile('radar/gaji/istana_crop.jpg')} style={{display: 'block', width: '100%', height: 250, objectFit: 'cover', objectPosition: '50% 45%', transform: `scale(${1.04 + 0.04 * prog(T, 0, CASE_S)})`}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 6}}>FOTO: WOLFIEWHITE, WIKIMEDIA COMMONS, CC0</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 770, width: W, ...big(prog(T, CA, CA + 0.4, ARRIVE), INK, 40)}}>{CASE.a}</div>
      <div style={{position: 'absolute', left: X, top: 900, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '10px 22px', ...big(prog(T, CB, CB + 0.4, ARRIVE), INK, 36)}}>{CASE.b}</div>
      {src(SRC, 1048, prog(T, CA, CA + 0.4))}
    </div>
  );
};

// ---------- 2. hero, NEW FAMILY payslip: generic slip (ILUSTRASI, no hotel, no ringgit), KADAR TETAP struck, IKUT PRESTASI stamp ----------
export const PAY = {
  kick: 'KEPUTUSAN MAHKAMAH',
  line: 'Mahkamah menerima sistem penilaian prestasi hotel itu.',
};
const STRIKE_AT = 1.5;
const STAMP_AT = 2.2;
const LINE_AT = 2.8;
export const PAY_S = r20(LINE_AT + readS(wordsOf(PAY.line)) + 1.0);
export const PAY_CUES = {strike: STRIKE_AT, stamp: STAMP_AT};
const SLIP = {top: 462, h: 390};
export const Payslip: React.FC<{T: number; still?: boolean}> = ({T, still}) => {
  const arrive = still ? 1 : prog(T, 0.15, 0.75, ARRIVE);
  const cut = prog(T, STRIKE_AT, STRIKE_AT + 0.35, ARRIVE);
  const st = prog(T, STAMP_AT, STAMP_AT + 0.25, STAMP);
  const drift = still ? 1 : 1 + 0.02 * prog(T, 0, PAY_S);
  const rows = [
    {l: 'GAJI POKOK', v: '••••••'},
  ];
  return (
    <div style={{position: 'absolute', left: X, top: SLIP.top, width: W, height: SLIP.h, transform: `translateY(${(1 - arrive) * 40}px) rotate(${-1.2 + 1.2 * arrive}deg) scale(${drift})`, opacity: arrive}}>
      <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 10, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <div style={{height: 74, background: '#1B1B19', borderBottom: `6px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px'}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: 3, color: INK}}>SLIP GAJI</span>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: LBL}}>ILUSTRASI</span>
        </div>
        {rows.map((r) => (
          <div key={r.l} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 74, margin: '0 30px', borderBottom: '2px solid #D3CBB2'}}>
            <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: '#5E584A'}}>{r.l}</span>
            <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: '#9A937E'}}>{r.v}</span>
          </div>
        ))}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 110, margin: '0 30px', borderBottom: '2px solid #D3CBB2'}}>
          <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: PINK, width: 300, lineHeight: 1.2}}>KENAIKAN TAHUNAN</span>
          <span style={{position: 'relative', fontFamily: SANS, fontWeight: 900, fontSize: 52, color: cut > 0.5 ? '#77715F' : PINK}}>
            KADAR TETAP
            <span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 7, background: '#C2410C', transformOrigin: '0 50%', transform: `scaleX(${cut}) rotate(-5deg)`}} />
          </span>
        </div>
      </div>
      <div style={{position: 'absolute', right: 40, top: SLIP.h - 104, transform: `rotate(-4deg) scale(${1.35 - 0.35 * st})`, opacity: st, border: `6px solid ${RED}`, borderRadius: 8, padding: '6px 20px', fontFamily: MONO, fontWeight: 800, fontSize: 50, letterSpacing: 2, color: RED, background: 'rgba(237,231,211,0.9)'}}>IKUT PRESTASI</div>
    </div>
  );
};
export const PayBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, PAY_S);
  if (k <= 0) return null;
  const kl = prog(T, LINE_AT, LINE_AT + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(PAY.kick)}
      <Payslip T={T} />
      <div style={{position: 'absolute', left: X, top: 890, width: W, ...big(kl, INK, 42)}}>{PAY.line}</div>
      {src(SRC, 1048, kl)}
    </div>
  );
};

// ---------- 3. 10 vs 5 years: two service bars, both 'PRESTASI BELUM DINILAI', then the judge's line (FMT BM, verbatim) ----------
export const QUOTE = {
  kick: '10 TAHUN ATAU 5 TAHUN',
  q: '“Tidak boleh dianggap secara automatik bahawa seorang pekerja hotel yang mempunyai tempoh perkhidmatan 10 tahun lebih mahir berbanding pekerja dengan pengalaman lima tahun, tanpa terlebih dahulu menilai prestasi mereka.”',
  who: 'HAKIM AHMAD KAMAL MD SHAHID, PENGHAKIMAN BERTULIS 6 NOV. TERJEMAHAN LAPORAN FMT, 3 DIS 2026',
};
const BARS = [
  {l: '10 TAHUN', w: 1},
  {l: '5 TAHUN', w: 0.5},
];
const Q_AT = 1.6;
export const QUOTE_S = r20(Q_AT + readS(wordsOf(QUOTE.q)) + 1.0);
export const QUOTE_CUES = {q: Q_AT};
export const QuoteBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, QUOTE_S);
  if (k <= 0) return null;
  const kq = prog(T, Q_AT, Q_AT + 0.45, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(QUOTE.kick)}
      {BARS.map((b, i) => {
        const g = prog(T, 0.2 + i * 0.35, 0.9 + i * 0.35, ARRIVE);
        const q = prog(T, 1.0 + i * 0.15, 1.3 + i * 0.15, ARRIVE);
        return (
          <div key={b.l} style={{position: 'absolute', left: X, top: 462 + i * 84, width: W, height: 66, display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{position: 'relative', width: 560 * b.w, height: 62, background: '#1B1B19', border: `2px solid ${EDGE}`, transformOrigin: '0 50%', transform: `scaleX(${g})`, display: 'flex', alignItems: 'center', padding: '0 18px', boxSizing: 'border-box'}}>
              <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1, color: INK, whiteSpace: 'nowrap'}}>{b.l}</span>
            </div>
            <span style={{fontFamily: SANS, fontWeight: 900, fontSize: 52, color: AMBER, ...rise(q, 8)}}>?</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X + 340, top: 562, width: 400, fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.25, letterSpacing: 1, color: LBL, opacity: prog(T, 1.3, 1.7, ARRIVE)}}>KEDUA-DUANYA BELUM DINILAI</div>
      <div style={{position: 'absolute', left: X, top: 650, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '14px 24px', fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.22, color: INK, ...rise(kq)}}>{QUOTE.q}</div>
      {src(QUOTE.who, 900, kq)}
    </div>
  );
};

// ---------- 4. seniority (no pay figures): two court lines, FMT BM wording ----------
export const SEN = {
  kick: 'KEKANANAN DAN PRESTASI',
  a: 'Menurut mahkamah, kekananan ditentukan berdasarkan tempoh perkhidmatan, bukannya gaji.',
  b: '“Prestasi adalah perkara yang benar-benar penting.”',
};
const SB = at2(0.4, SEN.a);
export const SEN_S = r20(SB + readS(wordsOf(SEN.b)) + 1.0);
export const SEN_CUES = {b: SB};
export const SenBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SEN_S);
  if (k <= 0) return null;
  const kb = prog(T, SB, SB + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(SEN.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 50)}}>{SEN.a}</div>
      <div style={{position: 'absolute', left: X, top: 760, width: W, ...big(kb, AMBER, 58)}}>{SEN.b}</div>
      {src('SUMBER: PENGHAKIMAN 6 NOV, PETIKAN LAPORAN FMT, 3 DIS 2026', 1010, kb)}
    </div>
  );
};

// ---------- 5. scope + what to do (CADANGAN PAKSI, two cards, one idea each) ----------
export const SCOPE = {
  kick: 'APA MAKSUDNYA UNTUK ANDA',
  a: 'Keputusan ini tentang perjanjian kolektif satu hotel bagi tahun 2015 hingga 2018.',
  tips: ['Semak kontrak atau perjanjian kolektif anda. Adakah kenaikan gaji tahunan dijanjikan?', 'Tanya majikan bagaimana prestasi anda dinilai.'],
};
const T1 = at2(0.4, SCOPE.a);
const T2 = at2(T1, SCOPE.tips[0]);
export const SCOPE_S = r20(T2 + readS(wordsOf(SCOPE.tips[1])) + 1.0);
export const SCOPE_CUES = {t1: T1, t2: T2};
export const ScopeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SCOPE_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(SCOPE.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 42)}}>{SCOPE.a}</div>
      {src(SRC, 590, prog(T, 0.4, 0.8))}
      {SCOPE.tips.map((s, i) => {
        const c = prog(T, i ? T2 : T1, (i ? T2 : T1) + 0.4, ARRIVE);
        return (
          <div key={s} style={{position: 'absolute', left: X, top: 664 + i * 186, width: W, minHeight: 110, boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.92)', padding: '14px 24px', ...rise(c)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: AMBER, marginBottom: 6}}>CADANGAN PAKSI {i + 1}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.14, color: INK, textWrap: 'balance'}}>{s}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- ending (Fable pick B) ----------
export const ASK = 'Bagaimana prestasi pekerja patut dinilai sebelum gaji dinaikkan?';
