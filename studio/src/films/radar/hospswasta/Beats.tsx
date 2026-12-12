// Beats for FOKUS 'Caj hospital swasta' (Isnin 7 Dis 2026, user pick #17 from the 21:15 list).
// Facts research/fokus_hospswasta_facts.md + _qa.md; plan + Fable MUSTs research/plan_hospswasta.md.
// Fable MUSTs applied: "minta ... pantau" (not "arah kekang"); law scope attributed to KKM (deputy minister, Dewan Negara 8 Dis 2025);
// 60-70% from ONE source (Dr Zainal Ariffin Omar, FMT 7 Dis) as share of COSTS, no BNM chip; PAC 300% with "dalam sesetengah kes"
// inside the big line; Amir Hamzah = 2 Dis (event date); 817/188 dropped; MediAsas dropped; no real hospital named or shown.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const PAPER = '#ECE8DC';
const PINK = '#1C1B19';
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
const HATCH = 'repeating-linear-gradient(45deg, rgba(255,176,0,0.0) 0 9px, rgba(255,176,0,0.55) 9px 13px)';

export const S = {
  head1: 'Anwar minta KKM pantau',
  head2: 'caj hospital swasta.',
  head3: 'Yang dikawal hanya yuran doktor.',
  brief: 'Menurut KKM, harga ubat, wad dan peralatan tidak dikawal.',
};

// ---------- 1. HERO, NEW FAMILY "receipt: itemised bill" (ILUSTRASI, no amounts: no per-item breakdown exists) ----------
export const BILL = {
  kick: 'BIL HOSPITAL SWASTA',
  doc: [
    ['YURAN KONSULTASI DOKTOR', true],
    ['YURAN PROSEDUR DOKTOR', true],
    ['UBAT', false],
    ['BEKALAN PERUBATAN', false],
    ['BILIK WAD', false],
    ['UJIAN MAKMAL', false],
    ['PERALATAN', false],
  ] as [string, boolean][],
  inTag: 'DIKAWAL: JADUAL YURAN AKTA 586',
  outTag: 'TIADA HAD HARGA DALAM AKTA 586',
  note: 'ILUSTRASI. BUKAN BIL SEBENAR',
  a: 'Menurut KKM, Akta 586 hanya mengawal yuran konsultasi dan prosedur doktor.',
  src: 'SUMBER: TIMBALAN MENTERI KESIHATAN, DEWAN NEGARA, 8 DIS 2025 (CODEBLUE)',
};
const B = {top: 462, rowH: 48, padT: 70, w: 580};
const ROW0 = 0.4;
const ROW_DT = 0.28;
const BR_IN = ROW0 + ROW_DT * BILL.doc.length + 0.3; // doctor bracket, after the bill has printed
const BR_OUT = BR_IN + 1.0;
const BA = BR_OUT + 0.8;
export const BILL_S = r20(BA + readS(wordsOf(BILL.a)) + 1.0);
export const BILL_CUES = {print: ROW0, inB: BR_IN, outB: BR_OUT};
export const BillBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, BILL_S);
  if (k <= 0) return null;
  const rows = BILL.doc.length;
  const paperH = B.padT + rows * B.rowH + 40;
  const shown = (i: number) => prog(T, ROW0 + i * ROW_DT, ROW0 + i * ROW_DT + 0.22, ARRIVE);
  const kin = inK(T, BR_IN);
  const kout = inK(T, BR_OUT);
  const yOf = (i: number) => B.padT + i * B.rowH;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(BILL.kick)}
      <div style={{position: 'absolute', left: X, top: B.top, width: B.w, height: paperH, background: PAPER, boxShadow: '0 18px 40px rgba(0,0,0,0.55)', clipPath: `inset(0 0 ${(1 - prog(T, 0.1, ROW0 + ROW_DT * rows, (x) => x)) * 100}% 0)`}}>
        <div style={{position: 'absolute', left: 28, top: 22, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: PINK}}>BIL PESAKIT DALAM</div>
        <div style={{position: 'absolute', left: 28, right: 28, top: 58, borderTop: `3px dashed ${PINK}`}} />
        {BILL.doc.map(([name], i) => (
          <div key={name} style={{position: 'absolute', left: 28, right: 28, top: yOf(i) + 10, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: PINK, opacity: shown(i)}}>
            <span>{name}</span>
            <span style={{letterSpacing: 2, opacity: 0.45}}>RM ......</span>
          </div>
        ))}
        {/* doctor lines get an amber wash once the bracket lands */}
        <div style={{position: 'absolute', left: 14, right: 14, top: yOf(0) + 4, height: B.rowH * 2, background: 'rgba(255,176,0,0.32)', opacity: kin}} />
        <div style={{position: 'absolute', left: 14, right: 14, top: yOf(2) + 4, height: B.rowH * (rows - 2), background: HATCH, opacity: kout * 0.7}} />
      </div>
      {/* brackets on the right edge of the paper */}
      <div style={{position: 'absolute', left: X + B.w + 16, top: B.top + yOf(0) + 6, width: 18, height: B.rowH * 2 - 10, borderTop: `5px solid ${AMBER}`, borderRight: `5px solid ${AMBER}`, borderBottom: `5px solid ${AMBER}`, opacity: kin}} />
      <div style={{position: 'absolute', left: X + B.w + 46, top: B.top + yOf(0) + 8, width: W - B.w - 46, fontFamily: MONO, fontWeight: 800, fontSize: 24, lineHeight: 1.2, letterSpacing: 1, color: AMBER, ...rise(kin, 8)}}>{BILL.inTag}</div>
      <div style={{position: 'absolute', left: X + B.w + 16, top: B.top + yOf(2) + 6, width: 18, height: B.rowH * (rows - 2) - 10, borderTop: `5px dashed ${LBL}`, borderRight: `5px dashed ${LBL}`, borderBottom: `5px dashed ${LBL}`, opacity: kout}} />
      <div style={{position: 'absolute', left: X + B.w + 46, top: B.top + yOf(3) + 20, width: W - B.w - 46, fontFamily: MONO, fontWeight: 800, fontSize: 24, lineHeight: 1.2, letterSpacing: 1, color: INK, ...rise(kout, 8)}}>{BILL.outTag}</div>
      <div style={{position: 'absolute', left: X, top: B.top + paperH + 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: LBL, opacity: prog(T, 0.3, 0.8)}}>{BILL.note}</div>
      <div style={{position: 'absolute', left: X, top: B.top + paperH + 48, width: W, ...big(inK(T, BA), INK, 40)}}>{BILL.a}</div>
      {src(BILL.src, B.top + paperH + 152, inK(T, BA))}
    </div>
  );
};

// ---------- 2. the share (one source: the expert, FMT 7 Dis) ----------
export const SHARE = {
  kick: 'ANGGARAN PAKAR',
  a: '60% hingga 70% kos hospital swasta ialah caj bukan profesional.',
  seg: 'WAD, UBAT, PERALATAN',
  src: 'DR ZAINAL ARIFFIN OMAR, PAKAR KESIHATAN AWAM, KEPADA FMT, 7 DIS 2026',
  b: 'Punca utama kenaikan kos bukan yuran doktor, kata PAC.',
  bsrc: 'SUMBER: JAWATANKUASA KIRA-KIRA WANG NEGARA (PAC), DEWAN RAKYAT, 25 JUN 2026 (NST)',
};
const BAR_AT = 0.5;
const SB = at2(BAR_AT + 1.2, SHARE.a);
export const SHARE_S = r20(SB + readS(wordsOf(SHARE.b)) + 1.2);
export const SHARE_CUES = {bar: BAR_AT, b: SB};
export const ShareBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SHARE_S);
  if (k <= 0) return null;
  const g = prog(T, BAR_AT, BAR_AT + 1.0, ARRIVE);
  const barTop = 600;
  const barH = 110;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(SHARE.kick)}
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...big(inK(T, 0.2), INK, 46)}}>{SHARE.a}</div>
      {/* 100% bar: the solid amber part is 60%, the hatched tail is the 60-70% range; the rest is left plain and unlabelled */}
      <div style={{position: 'absolute', left: X, top: barTop, width: W, height: barH, border: `2px solid ${EDGE}`, background: '#121211'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: W * 0.6 * g, background: AMBER}} />
        <div style={{position: 'absolute', left: W * 0.6, top: 0, bottom: 0, width: W * 0.1, background: HATCH, opacity: prog(T, BAR_AT + 0.9, BAR_AT + 1.3)}} />
        <div style={{position: 'absolute', left: 22, top: 30, fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: '#050505', opacity: prog(T, BAR_AT + 0.6, BAR_AT + 1.0)}}>{SHARE.seg}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: barTop + barH + 10, width: W, display: 'flex', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL, opacity: prog(T, BAR_AT + 0.9, BAR_AT + 1.3)}}>
        <span style={{position: 'absolute', left: 0}}>0%</span>
        <span style={{position: 'absolute', left: W * 0.6 - 34, color: AMBER}}>60%</span>
        <span style={{position: 'absolute', left: W * 0.7 - 10, color: AMBER}}>70%</span>
        <span style={{position: 'absolute', right: 0}}>100%</span>
      </div>
      {src(SHARE.src, barTop + barH + 56, prog(T, BAR_AT + 0.9, BAR_AT + 1.3))}
      <div style={{position: 'absolute', left: X, top: 860, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, SB))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.16, color: INK}}>{SHARE.b}</div>
      </div>
      {src(SHARE.bsrc, 1000, inK(T, SB))}
    </div>
  );
};

// ---------- 4. PAC findings (one idea: how the bill grows) ----------
export const PAC = {
  kick: 'PAC, DEWAN RAKYAT, 25 JUN 2026',
  big: 'Dalam sesetengah kes, harga ubat dan bekalan ditokok sehingga 300%.',
  a: 'Sesetengah hospital mengenakan caj berasingan untuk:',
  items: ['SARUNG BANTAL', 'KAPAS ALKOHOL', 'PELUPUSAN SISA KLINIKAL'],
  tail: 'Barang ini biasanya termasuk dalam caj bilik.',
  src: 'SUMBER: DR HALIMAH ALI, AHLI PAC, KETIKA MEMBENTANGKAN LAPORAN PAC (NST, 25 JUN 2026)',
};
const PA = at2(0.4, PAC.big);
const PI = [PA + readS(wordsOf(PAC.a)) + 0.1];
PAC.items.slice(1).forEach((_, i) => PI.push(PI[i] + 0.45));
const PT = r20(PI[PI.length - 1] + 0.8);
export const PAC_S = r20(PT + readS(wordsOf(PAC.tail)) + 1.0);
export const PAC_CUES = {big: 0.4, items: PI};
export const PacBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, PAC_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(PAC.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(inK(T, 0.4), AMBER, 58)}}>{PAC.big}</div>
      <div style={{position: 'absolute', left: X, top: 690, width: W, ...big(inK(T, PA), INK, 40)}}>{PAC.a}</div>
      <div style={{position: 'absolute', left: X, top: 800, width: W, display: 'flex', flexWrap: 'wrap', gap: 16}}>
        {PAC.items.map((s, i) => (
          <div key={s} style={{border: `3px solid ${AMBER}`, padding: '8px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: INK, background: 'rgba(5,5,5,0.9)', ...rise(inK(T, PI[i]), 10)}}>{s}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X, top: 950, width: W, ...big(inK(T, PT), LBL, 36)}}>{PAC.tail}</div>
      {src(PAC.src, 1020, inK(T, PA))}
    </div>
  );
};

// ---------- 5. the other side (same expert, FMT 7 Dis) ----------
export const OTHER = {
  kick: 'TETAPI',
  a: 'Pakar yang sama berkata had harga boleh dipertimbangkan, tetapi perlu digubal dengan teliti.',
  b: 'Kawalan harga secara langsung boleh menjejaskan pelaburan dalam peralatan perubatan.',
  src: 'DR ZAINAL ARIFFIN OMAR, KEPADA FMT, 7 DIS 2026',
};
const OB = at2(0.4, OTHER.a);
export const OTHER_S = r20(OB + readS(wordsOf(OTHER.b)) + 1.0);
export const OTHER_CUES = {b: OB};
export const OtherBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, OTHER_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(OTHER.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: W, ...big(inK(T, 0.4), INK, 46)}}>{OTHER.a}</div>
      <div style={{position: 'absolute', left: X, top: 720, width: W, ...box, borderLeft: `8px solid ${LBL}`, ...rise(inK(T, OB))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.16, color: INK}}>{OTHER.b}</div>
      </div>
      {src(OTHER.src, 900, inK(T, 0.4))}
    </div>
  );
};

// ---------- 6. status rail, 4 stops, open end ----------
export const RAIL = {
  kick: 'BELUM ADA UNDANG-UNDANG BAHARU',
  stops: [
    {d: '8 DIS 2025', t: 'KKM mengkaji pindaan Akta 586.', src: 'DEWAN NEGARA'},
    {d: '25 JUN 2026', t: 'PAC mengesyorkan Akta 586 dipinda.', src: 'DEWAN RAKYAT'},
    {d: '7 DIS 2026', t: 'Anwar meminta KKM memantau caj.', src: 'BERNAMA'},
    {d: 'PINDAAN AKTA 586', t: 'Belum dibentangkan.', src: ''},
  ],
};
const RAIL_AT = [0.4];
RAIL.stops.slice(1).forEach((s, i) => RAIL_AT.push(at2(RAIL_AT[i], RAIL.stops[i].t)));
export const RAIL_S = r20(RAIL_AT[RAIL_AT.length - 1] + readS(wordsOf(RAIL.stops[RAIL.stops.length - 1].t)) + 1.4);
export const RAIL_CUES = {stops: RAIL_AT};
export const RailBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RAIL_S);
  if (k <= 0) return null;
  const top = 470;
  const gap = 165;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RAIL.kick)}
      <div style={{position: 'absolute', left: X + 14, top: top + 10, width: 6, height: gap * (RAIL.stops.length - 1) * prog(T, 0.3, RAIL_AT[RAIL_AT.length - 1] + 0.3, (x) => x), background: AMBER}} />
      {RAIL.stops.map((s, i) => {
        const c = inK(T, RAIL_AT[i]);
        const last = i === RAIL.stops.length - 1;
        return (
          <div key={s.d} style={{position: 'absolute', left: X, top: top + i * gap, width: W, display: 'flex', gap: 30, ...rise(c, 10)}}>
            <div style={{width: 34, height: 34, flex: 'none', borderRadius: 17, border: `5px solid ${AMBER}`, background: last ? 'repeating-linear-gradient(45deg, #050505 0 5px, #FFB000 5px 8px)' : AMBER, boxSizing: 'border-box'}} />
            <div>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: last ? AMBER : LBL}}>{s.d}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: last ? 50 : 40, lineHeight: 1.14, color: last ? AMBER : INK, textWrap: 'balance'}}>{s.t}</div>
              {s.src ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 4}}>SUMBER: {s.src}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 7. what to do now: three cards, one each ----------
export const TIPS = {
  kick: 'SEBELUM RAWATAN DI HOSPITAL SWASTA',
  tips: [
    {t: 'Minta anggaran kos rawatan.', s: 'PESAKIT MESTI DIBERI ANGGARAN KOS: MENTERI KEWANGAN II, DEWAN RAKYAT, 2 DIS 2026'},
    {t: 'Semak panduan harga 26 prosedur. Itu harga median, bukan harga tetap.', s: 'PANDUAN INDUSTRI INSURANS DAN TAKAFUL (THE STAR, 10 FEB 2026)'},
    {t: 'Aduan caj: CKAPS, KKM.', s: 'CAWANGAN KAWALAN AMALAN PERUBATAN SWASTA'},
  ],
};
const TA = [0.4];
TIPS.tips.slice(1).forEach((x, i) => TA.push(at2(TA[i] + 0.4, TIPS.tips[i].t)));
export const TIPS_S = r20(TA[TA.length - 1] + readS(wordsOf(TIPS.tips[TIPS.tips.length - 1].t)) + 1.6);
export const TIPS_CUES = {t: TA};
export const TipsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TIPS_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TIPS.kick)}
      {TIPS.tips.map((x, i) => (
        <div key={x.t} style={{position: 'absolute', left: X, top: 466 + i * 200, width: W, ...box, borderLeft: `8px solid ${AMBER}`, ...rise(inK(T, TA[i]))}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.14, color: INK, textWrap: 'balance'}}>{x.t}</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, marginTop: 8}}>{x.s}</div>
        </div>
      ))}
    </div>
  );
};

export const ASK = 'Caj manakah yang patut dikawal dahulu: ubat, wad atau peralatan?'; // Fable pick 8 Dis (user delegated)
