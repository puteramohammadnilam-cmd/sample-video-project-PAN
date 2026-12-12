// Beats for FOKUS 'EV terpakai: nilai jual semula' (Selasa 8 Dis 2026, user pick #24).
// Peg: MITI reply to Ismail Sabri (BN-Bera) on the Parliament website (Bernama BM 7 Dis 9.35 ptg; Harian Metro 8 Dis names Johari).
// Facts research/fokus_evresale_primary.md, _verify.md, _qa.md; plan + Fable notes research/plan_evresale.md, plan_evresale_fable.md.
// New families: "price tag: cut ladder" (real Atto 3 photo) and "battery gauge: SoH report" (ILUSTRASI).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const DIM = '#5E5D58';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.14, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const at2 = (a: number, ...s: string[]) => r20(a + readS(wordsOf(...s)) + 0.1);
const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
const box: React.CSSProperties = {boxSizing: 'border-box', border: `2px solid ${EDGE}`, background: 'rgba(5,5,5,0.92)', padding: '14px 24px'};
const rm = (n: number) => 'RM' + Math.round(n).toLocaleString('en-US');

export const S = {
  head1: 'Selepas tiga tahun, dua model EV kekal 47.4% hingga 63.3% nilainya.',
  head2: 'Dua model petrol: 68.5% hingga 72.2%.',
  brief: 'MITI mengkaji harga mengikut kesihatan bateri. Belum ada tarikh.',
};

// ---------- 1. HERO A, NEW FAMILY "price tag: cut ladder" (real Atto 3 photo, CC BY-SA 4.0 Ethan Llamas) ----------
export const TAG = {
  kick: 'CONTOH: HARGA BYD ATTO 3',
  steps: [
    {d: 'DIS 2022', p: 167800, n: 'EXTENDED RANGE, SEMASA DILANCARKAN'},
    {d: 'MAC 2025', p: 123800, n: 'MODEL 2025'},
    {d: 'JUN 2026', p: 125800, n: 'MODEL 2026, VARIAN ULTRA'},
  ],
  used: {d: 'UNIT 2023 TERPAKAI, EXTENDED RANGE', p: 76800, n: 'HARGA DIMINTA, BUKAN HARGA JUALAN'},
  a: 'Sejak 2022, harga Atto 3 baharu pernah turun sehingga RM44,000.',
  b: 'Laporan bateri tidak dapat mengubah penurunan harga ini.',
  src: 'SUMBER: PAULTAN. FOTO: ETHAN LLAMAS, CC BY-SA 4.0',
};
const STEP0 = 0.9;
const STEP_DT = 1.5;
const USED_AT = STEP0 + STEP_DT * TAG.steps.length + 0.3;
const TA = r20(USED_AT + 1.6);
const TB = at2(TA, TAG.a);
export const TAG_S = r20(TB + readS(wordsOf(TAG.b)) + 1.2);
export const TAG_CUES = {steps: TAG.steps.map((_, i) => STEP0 + i * STEP_DT), used: USED_AT, b: TB};
export const TagBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TAG_S);
  if (k <= 0) return null;
  const photoTop = 462;
  const photoH = 330;
  const listTop = photoTop + photoH + 26;
  const kl = 1 - prog(T, TA - 0.35, TA, ARRIVE); // the price list gives way to the two lines
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TAG.kick)}
      <div style={{position: 'absolute', left: X, top: photoTop, width: W, height: photoH, overflow: 'hidden', borderRadius: 6, boxShadow: '0 16px 36px rgba(0,0,0,0.6)', ...rise(prog(T, 0.1, 0.7, ARRIVE))}}>
        <Img src={staticFile('radar/evresale/atto3.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 60%', transform: `scale(${1.03 + 0.05 * prog(T, 0, TAG_S)})`}} />
        {/* the used tag lands on the car like a windscreen tag */}
        <div style={{position: 'absolute', right: 28, top: 26, background: AMBER, padding: '10px 20px', transform: `rotate(-3deg) scale(${0.6 + 0.4 * prog(T, USED_AT, USED_AT + 0.35, STAMP)})`, opacity: prog(T, USED_AT, USED_AT + 0.2), boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: '#050505'}}>{TAG.used.d}</div>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, lineHeight: 1, color: '#050505'}}>{rm(TAG.used.p)}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#050505'}}>{TAG.used.n}</div>
        </div>
      </div>
      {TAG.steps.map((s, i) => {
        const a = STEP0 + i * STEP_DT;
        const c = inK(T, a);
        const struck = i === 0 ? prog(T, a + STEP_DT - 0.3, a + STEP_DT, ARRIVE) : 0;
        return (
          <div key={s.d} style={{position: 'absolute', left: X, top: listTop + i * 74, width: W, display: 'flex', alignItems: 'baseline', gap: 26, ...rise(c * kl, 10)}}>
            <div style={{width: 170, flex: 'none', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: LBL}}>{s.d}</div>
            <div style={{position: 'relative', fontFamily: SANS, fontWeight: 900, fontSize: 50, lineHeight: 1, color: struck > 0.5 ? DIM : INK}}>
              {rm(s.p)}
              <div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 5, background: AMBER, transform: `scaleX(${struck})`, transformOrigin: 'left'}} />
            </div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: LBL, lineHeight: 1.15}}>{s.n}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X, top: listTop + 4, width: W, ...big(inK(T, TA), AMBER, 46)}}>{TAG.a}</div>
      <div style={{position: 'absolute', left: X, top: listTop + 136, width: W, ...big(inK(T, TB), INK, 40)}}>{TAG.b}</div>
      {src(TAG.src, listTop + 236, inK(T, 0.6))}
    </div>
  );
};

// ---------- 2. race bars: paultan 3-year value retention (paultan's own figure, from asking prices) ----------
export const RACE = {
  kick: 'NILAI YANG KEKAL SELEPAS 3 TAHUN',
  rows: [
    {n: 'BYD ATTO 3', v: 47.4, ev: true, c: '64 IKLAN'},
    {n: 'TESLA MODEL 3', v: 63.3, ev: true, c: '84 IKLAN'},
    {n: 'PROTON X50', v: 68.5, ev: false, c: '2,701 IKLAN'},
    {n: 'HONDA CITY', v: 72.2, ev: false, c: '2,663 IKLAN'},
  ],
  a: 'Dua model EV ini hilang lebih banyak nilai daripada dua model petrol ini.',
  note: 'ANGGARAN PAULTAN DARIPADA HARGA IKLAN, 8 DIS 2026. KAEDAH TIDAK DIDEDAHKAN.',
};
const BARS0 = 0.5;
const BAR_DT = 0.45;
const RA = r20(BARS0 + BAR_DT * RACE.rows.length + 2.7); // +1.5 s: the uncounted note reads first
export const RACE_S = r20(RA + readS(wordsOf(RACE.a)) + 1.2);
export const RACE_CUES = {bars: RACE.rows.map((_, i) => BARS0 + i * BAR_DT)};
export const RaceBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RACE_S);
  if (k <= 0) return null;
  const top = 462;
  const gap = 104;
  const barW = W - 190;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RACE.kick)}
      <div style={{position: 'absolute', left: X, top: top - 8, display: 'flex', gap: 28, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, opacity: prog(T, 0.2, 0.6)}}>
        <span><span style={{display: 'inline-block', width: 22, height: 22, background: AMBER, verticalAlign: -3, marginRight: 8}} />ELEKTRIK</span>
        <span><span style={{display: 'inline-block', width: 22, height: 22, background: INK, verticalAlign: -3, marginRight: 8}} />PETROL</span>
      </div>
      {RACE.rows.map((r, i) => {
        const a = BARS0 + i * BAR_DT;
        const g = prog(T, a, a + 1.1, ARRIVE);
        const y = top + 50 + i * gap;
        return (
          <div key={r.n} style={{position: 'absolute', left: X, top: y, width: W, opacity: Math.min(1, g * 2)}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: r.ev ? AMBER : INK}}>{r.n}<span style={{marginLeft: 16, fontWeight: 600, fontSize: 22, color: LBL}}>{r.c}</span></div>
            <div style={{position: 'relative', marginTop: 8, height: 56, width: barW, background: '#151514', border: `2px solid ${EDGE}`}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${r.v * g}%`, background: r.ev ? AMBER : INK}} />
              {/* 100% end mark so the bar reads as a share of the price */}
            </div>
            <div style={{position: 'absolute', left: barW + 22, top: 40, fontFamily: SANS, fontWeight: 900, fontSize: 52, lineHeight: 1, color: r.ev ? AMBER : INK}}>{(r.v * g).toFixed(1)}%</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X + barW - 60, top: top + 30, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: DIM, opacity: prog(T, 0.3, 0.7)}}>100%</div>
      <div style={{position: 'absolute', left: X, top: top + 50 + RACE.rows.length * gap + 4, width: W, ...big(inK(T, RA), INK, 40)}}>{RACE.a}</div>
      {src(RACE.note, top + 50 + RACE.rows.length * gap + 112, prog(T, 0.6, 1.0))}
    </div>
  );
};

// ---------- 3. HERO B, NEW FAMILY "battery gauge: SoH report" (ILUSTRASI, no reading shown, 70% line = warranty only) ----------
export const GAUGE = {
  kick: 'LIMA MAKLUMAT YANG DISEBUT MITI',
  rows: ['KESIHATAN BATERI', 'BAKI JAMINAN PENGELUAR', 'JARAK PERBATUAN', 'SEJARAH KEMALANGAN', 'REKOD PENYELENGGARAAN'],
  warr: 'HAD JAMINAN BATERI, CONTOH: 70%',
  a: 'Menurut MITI, lima maklumat ini perlu lebih telus.',
  note: 'ILUSTRASI',
  src: 'SUMBER: MITI (BERNAMA, 7 DIS). 70%: TERMA JAMINAN PENGELUAR',
};
const LINE70 = 0.6;
const ROW0 = 1.3;
const ROW_DT = 0.55;
const GA = r20(ROW0 + ROW_DT * GAUGE.rows.length + 0.2);
export const GAUGE_S = r20(GA + readS(wordsOf(GAUGE.a)) + 1.3);
export const GAUGE_CUES = {line: LINE70, rows: GAUGE.rows.map((_, i) => ROW0 + i * ROW_DT)};
const QHATCH = 'repeating-linear-gradient(45deg, rgba(255,176,0,0.08) 0 12px, rgba(255,176,0,0.32) 12px 16px)';
export const GaugeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, GAUGE_S);
  if (k <= 0) return null;
  const card = {left: X, top: 462, w: W, h: 486};
  const barL = 36;
  const barW = card.w - 72;
  const k70 = prog(T, LINE70, LINE70 + 0.5, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(GAUGE.kick)}
      <div style={{position: 'absolute', left: card.left, top: card.top, width: card.w, height: card.h, background: '#0E0E0D', border: `2px solid ${EDGE}`, borderRadius: 18, boxShadow: '0 18px 40px rgba(0,0,0,0.6)', ...rise(prog(T, 0.05, 0.5, ARRIVE), 14)}}>
        <div style={{position: 'absolute', left: barL, top: 26, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: LBL}}>LAPORAN KESIHATAN BATERI</div>
        {/* battery body: unknown fill (hatched, '?'), never a made-up reading */}
        <div style={{position: 'absolute', left: barL, top: 66, width: barW - 18, height: 84, border: `4px solid ${INK}`, borderRadius: 10, boxSizing: 'border-box', padding: 6}}>
          <div style={{width: '100%', height: '100%', background: QHATCH, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 52, color: AMBER}}>?</div>
          <div style={{position: 'absolute', left: '70%', top: -16, bottom: -16, borderLeft: `4px dashed ${AMBER}`, opacity: k70}} />
        </div>
        <div style={{position: 'absolute', left: barL + barW - 16, top: 88, width: 14, height: 40, background: INK, borderRadius: 3}} />
        <div style={{position: 'absolute', left: barL + (barW - 18) * 0.7 - 230, top: 168, width: 460, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1, color: AMBER, ...rise(k70, 6)}}>{GAUGE.warr}</div>
        {GAUGE.rows.map((r, i) => {
          const c = inK(T, ROW0 + i * ROW_DT);
          return (
            <div key={r} style={{position: 'absolute', left: barL, top: 214 + i * 54, width: barW, display: 'flex', alignItems: 'center', gap: 22, borderBottom: `2px solid ${EDGE}`, paddingBottom: 10, ...rise(c, 8)}}>
              <span style={{width: 34, height: 34, flex: 'none', border: `4px solid ${AMBER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{width: 10, height: 18, marginTop: -4, borderRight: `4px solid ${AMBER}`, borderBottom: `4px solid ${AMBER}`, transform: `rotate(45deg) scale(${prog(c, 0.5, 1)})`}} /></span>
              <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 1, color: INK}}>{r}</span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: X + W - 420, top: card.top + 30, width: 390, textAlign: 'right', fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: AMBER, opacity: prog(T, 0.3, 0.8)}}>{GAUGE.note}</div>
      <div style={{position: 'absolute', left: X, top: card.top + card.h + 18, width: W, ...big(inK(T, GA), INK, 40)}}>{GAUGE.a}</div>
      {src(GAUGE.src, card.top + card.h + 122, inK(T, GA))}
    </div>
  );
};

// ---------- 4. what to do now: three cards ----------
export const TIPS = {
  kick: 'SEBELUM MENJUAL ATAU MEMBELI EV TERPAKAI',
  tips: [
    {t: 'Minta laporan kesihatan bateri.', s: 'UJIAN BEBAS DARI RM320 SEBELUM SST (PAULTAN, 16 NOV)'},
    {t: 'Tanya pengedar: adakah jaminan bateri berpindah kepada pemilik baharu?', s: 'TERMA BERBEZA MENGIKUT JENAMA'},
    {t: 'Simpan rekod servis dan pengecasan.', s: ''},
  ],
};
const TP = [0.4];
TIPS.tips.slice(1).forEach((x, i) => TP.push(at2(TP[i] + 0.4, TIPS.tips[i].t)));
export const TIPS_S = r20(TP[TP.length - 1] + readS(wordsOf(TIPS.tips[TIPS.tips.length - 1].t)) + 3.1);
export const TIPS_CUES = {t: TP};
export const TipsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TIPS_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TIPS.kick)}
      {TIPS.tips.map((x, i) => (
        <div key={x.t} style={{position: 'absolute', left: X, top: [466, 630, 866][i], width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, TP[i]))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.14, color: INK, textWrap: 'balance'}}>{x.t}</div>
          {x.s ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, marginTop: 8}}>{x.s}</div> : null}
        </div>
      ))}
    </div>
  );
};

// ---------- 5. MITI in its own words ----------
export const WHY = {
  kick: 'JAWAPAN MITI, DILAPORKAN 7 DIS',
  q: 'Menurut MITI, penilaian tahap kesihatan bateri merupakan faktor penentu utama dalam menetapkan nilai EV terpakai.',
  who: 'Johari Abdul Ghani',
  role: 'MENTERI PELABURAN, PERDAGANGAN DAN INDUSTRI',
  photo: 'GAMBAR FAIL: BERNAMA',
  b: 'Jawapan kepada soalan Ismail Sabri Yaakob (BN-Bera).',
  src: 'SUMBER: BERNAMA (7 DIS); HARIAN METRO (8 DIS)',
};
const WQ = 0.9;
const WB2 = at2(WQ, WHY.q);
export const WHY_S = r20(WB2 + readS(wordsOf(WHY.b)) + 1.2);
export const WHY_CUES = {q: WQ};
export const WhyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WHY_S);
  if (k <= 0) return null;
  const photo = prog(T, 0.1, 0.7, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WHY.kick)}
      <div style={{position: 'absolute', left: X, top: 470, width: 300, height: 208, overflow: 'hidden', borderRadius: 6, boxShadow: '0 12px 28px rgba(0,0,0,0.6)', ...rise(photo, 12)}}>
        <Img src={staticFile('radar/evresale/johari.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% 20%', transform: `scale(${1.04 + 0.04 * prog(T, 0, WHY_S)})`}} />
      </div>
      <div style={{position: 'absolute', left: X + 324, top: 492, width: W - 324, ...rise(photo, 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK, lineHeight: 1.05}}>{WHY.who}</div>
        <div style={{marginTop: 10, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, lineHeight: 1.35, color: LBL}}>{WHY.role}</div>
        <div style={{marginTop: 8, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>{WHY.photo}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 720, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, WQ))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.14, color: INK, textWrap: 'balance'}}>{WHY.q}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1010, width: W, ...big(inK(T, WB2), LBL, 34)}}>{WHY.b}</div>
      {src(WHY.src, 1076, inK(T, WQ))}
    </div>
  );
};

// ---------- 6. what MITI is studying (Harian Metro only; all 'meneliti') ----------
export const STUDY = {
  kick: 'KERAJAAN MENELITI KEPERLUAN',
  a: 'Pemeriksaan kesihatan bateri yang lebih seragam.',
  b: 'Pemeriksaan itu mungkin dibuat oleh penguji bertauliah yang bebas daripada pengeluar.',
  src: 'SUMBER: HARIAN METRO (8 DIS), JAWAPAN MITI',
};
const SA = 0.4;
const SB = at2(SA, STUDY.a);
export const STUDY_S = r20(SB + readS(wordsOf(STUDY.b)) + 1.2);
export const STUDY_CUES = {a: SA, b: SB};
export const StudyBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, STUDY_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(STUDY.kick)}
      <div style={{position: 'absolute', left: X, top: 470, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, SA))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.12, color: INK, textWrap: 'balance'}}>{STUDY.a}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 690, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, SB))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.12, color: INK, textWrap: 'balance'}}>{STUDY.b}</div>
      </div>
      {src(STUDY.src, 1000, inK(T, SA))}
    </div>
  );
};

// ---------- 7. who MITI is talking to: four dashed chips (no partner named, no date) ----------
export const WHO = {
  kick: 'KERJASAMA YANG SEDANG DITELITI MITI',
  chips: ['PEMAIN INDUSTRI AUTOMOTIF', 'SYARIKAT INSURANS', 'INSTITUSI PEMBIAYAAN', 'PLATFORM JUAL BELI'],
  a: 'Tujuannya: menggalakkan laporan kesihatan bateri dijadikan asas harga.',
  b: 'Tiada syarikat dinamakan, tiada tarikh, tiada kewajipan diumumkan.',
  src: 'SUMBER: JAWAPAN MITI (BERNAMA, 7 DIS)',
};
const CH0 = 0.4;
const CH_DT = 0.5;
const WA = r20(CH0 + CH_DT * WHO.chips.length + 0.3);
const WB = at2(WA, WHO.a);
export const WHO_S = r20(WB + readS(wordsOf(WHO.b)) + 1.2);
export const WHO_CUES = {chips: WHO.chips.map((_, i) => CH0 + i * CH_DT), b: WB};
export const WhoBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, WHO_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(WHO.kick)}
      {WHO.chips.map((c, i) => (
        <div key={c} style={{position: 'absolute', left: X, top: 466 + i * 90, width: W, boxSizing: 'border-box', border: `4px dashed ${AMBER}`, padding: '12px 24px', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: INK, background: 'rgba(5,5,5,0.9)', ...rise(inK(T, CH0 + i * CH_DT), 10)}}>{c}</div>
      ))}
      <div style={{position: 'absolute', left: X, top: 836, width: W, ...big(inK(T, WA), INK, 42)}}>{WHO.a}</div>
      <div style={{position: 'absolute', left: X, top: 944, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, WB))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.16, color: AMBER}}>{WHO.b}</div>
      </div>
      {src(WHO.src, 1064, inK(T, WA))}
    </div>
  );
};

export const ASK = 'Bilakah penjual EV terpakai patut diwajibkan menunjukkan laporan kesihatan bateri?'; // Fable stills pass; needs user OK
