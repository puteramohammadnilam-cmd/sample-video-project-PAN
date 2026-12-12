// Beats for FOKUS 'Graduan kerja bawah kelayakan + kerja terdedah AI' (post Wed 2 Dis 2026).
// Facts: research/fokus_graduan_facts_A.md (KPT SKPG via The Sun, 30 Nov; DOSM 2024), research/fokus_graduan_facts_B.md (UMT lecturer's
// chart on ILO 2025 index; HR minister 697,000 via The Star 24 Jun). Plan + Fable MUSTs research/plan_graduan.md.
// Scope rule: 27.5% and the field table are BACHELOR'S graduates of PUBLIC universities only (SKPG); DOSM 32.2% covers all graduates.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {ColumnsSpec} from './Columns3D';

export {life, readS, wordsOf};
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});
const KPT = 'SUMBER: KPT, KAJIAN PENGESANAN GRADUAN, DEWAN RAKYAT 30 NOV, VIA THE SUN';

export const S = {
  head1: '27.5% graduan ijazah',
  head2: 'universiti awam buat kerja',
  head3: 'separa mahir atau kemahiran rendah.',
  brief: 'Data KPT bagi graduan 2025, dibentang di Dewan Rakyat.',
};

// ---------- 1. context: who said it, the scope, the drop ----------
export const CTX = {
  kick: 'DEWAN RAKYAT, 30 NOV',
  a: 'Timbalan Menteri Pendidikan Tinggi, Adam Adli, jawab soalan Ahli Parlimen Kuantan.',
  b: 'Angka ini turun daripada 31.9% pada 2024.',
  scope: 'IJAZAH SARJANA MUDA, UNIVERSITI AWAM SAHAJA',
};
const CB = 0.4 + readS(wordsOf(CTX.a)) + 0.2;
export const CTX_S = r20(CB + readS(wordsOf(CTX.b)) + 1.2);
export const CtxCard: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CTX_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(CTX.kick)}
      <div style={{position: 'absolute', left: X, top: 466, width: 840, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 42)}}>{CTX.a}</div>
      <div style={{position: 'absolute', left: X, top: 640, width: 840, ...big(prog(T, CB, CB + 0.4, ARRIVE), AMBER, 46)}}>{CTX.b}</div>
      <div style={{position: 'absolute', left: X, top: 790, ...rise(prog(T, 0.6, 1.0, ARRIVE))}}>
        <span style={{display: 'inline-block', border: `2px solid ${AMBER}`, padding: '6px 14px', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: AMBER}}>{CTX.scope}</span>
      </div>
      {src(KPT, 860, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 2. hero 3D take 1: ten fields, ICT (lowest) to Perkhidmatan (highest) ----------
const C1 = 'Peratus graduan dalam kerja separa mahir atau kemahiran rendah, ikut bidang pengajian, 2025.';
const C2 = 'Paling rendah: ICT 12.1% dan Kejuruteraan 14.5%.';
const C3 = 'Paling tinggi: Perkhidmatan 40.8% dan Pendidikan 40.3%.';
const C4 = 'Pendidikan: sebahagian graduan masih tunggu penempatan guru, kata timbalan menteri.';
const T2 = 0.6 + readS(wordsOf(C1)) + 0.2;
const T3 = T2 + readS(wordsOf(C2)) + 0.2;
const T4 = T3 + readS(wordsOf(C3)) + 0.2;
export const COLS_S = r20(T4 + readS(wordsOf(C4)) + 1.6);
const SRC_SHORT = 'SUMBER: KPT, KAJIAN PENGESANAN GRADUAN, VIA THE SUN';
export const FIELDS: ColumnsSpec = {
  id: 'graduan-bidang',
  scale: 0.12,
  len: COLS_S,
  floor: 'PERATUS DALAM KERJA SEPARA MAHIR ATAU KEMAHIRAN RENDAH, 2025',
  ref: {value: 27.5, label: 'KESELURUHAN 27.5%'},
  ill: 'GRADUAN IJAZAH UNIVERSITI AWAM, IKUT BIDANG',
  grow: [0.4, 3.4],
  cols: [
    {name: ['ICT'], value: 12.1, text: '12.1%'},
    {name: ['KEJURUTERAAN'], value: 14.5, text: '14.5%'},
    {name: ['KESIHATAN'], value: 19.2, text: '19.2%'},
    {name: ['SAINS', 'TABII'], value: 28.0, text: '28.0%'},
    {name: ['SASTERA'], value: 33.1, text: '33.1%'},
    {name: ['PERNIAGAAN,', 'UNDANG-UNDANG'], value: 33.3, text: '33.3%'},
    {name: ['SAINS', 'SOSIAL'], value: 37.3, text: '37.3%'},
    {name: ['PERTANIAN'], value: 37.8, text: '37.8%'},
    {name: ['PENDIDIKAN'], value: 40.3, text: '40.3%', amber: true},
    {name: ['PERKHIDMATAN'], value: 40.8, text: '40.8%', amber: true},
  ],
  chips: [
    {text: C1, src: SRC_SHORT, from: 0.6, to: T2},
    {text: C2, src: SRC_SHORT, from: T2, to: T3},
    {text: C3, src: SRC_SHORT, from: T3, to: T4, amber: true},
    {text: C4, src: 'SUMBER: ADAM ADLI, DEWAN RAKYAT, VIA THE SUN', from: T4, to: COLS_S + 0.4},
  ],
  keys: [
    {T: 0, pos: [-2.0, 5.6, 12.4], target: [-0.6, 1.9, 0], fov: 46, name: 'wide'},
    {T: T2 - 0.2, pos: [-7.6, 3.0, 7.4], target: [-6.8, 1.0, 0], fov: 44, name: 'low end'},
    {T: T2 + 1.4, pos: [-7.2, 3.0, 7.4], target: [-6.4, 1.0, 0], fov: 44, name: 'low hold'},
    {T: T4 - 0.3, pos: [6.4, 5.2, 8.6], target: [6.6, 3.2, 0], fov: 44, name: 'high end'},
    {T: COLS_S, pos: [5.2, 5.6, 9.8], target: [5.8, 3.0, 0], fov: 46, name: 'high hold'},
  ],
};
export const COLS_CUES = {low: T2, high: T3, edu: T4};

// ---------- 3. DOSM: all graduates, one line ----------
export const DOSM = {
  kick: 'KALAU KIRA SEMUA GRADUAN',
  a: 'DOSM catat 32.2% graduan dalam tenaga buruh kerja di bawah kemahiran mereka pada 2024.',
  b: 'Angka KPT tadi cuma graduan ijazah universiti awam.',
  src: 'SUMBER: DOSM, STATISTIK SISWAZAH 2024, 31 OKT 2025',
};
const DB = 0.4 + readS(wordsOf(DOSM.a)) + 0.2;
export const DOSM_S = r20(DB + readS(wordsOf(DOSM.b)) + 1.2);
export const DosmCard: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, DOSM_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(DOSM.kick)}
      <div style={{position: 'absolute', left: X, top: 466, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -3, color: AMBER, ...rise(prog(T, 0.3, 0.7, ARRIVE))}}>32.2%</div>
      <div style={{position: 'absolute', left: X, top: 640, width: 840, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 40)}}>{DOSM.a}</div>
      {src(DOSM.src, 800, prog(T, 0.4, 0.8, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 870, width: 840, ...big(prog(T, DB, DB + 0.4, ARRIVE), LBL, 36)}}>{DOSM.b}</div>
    </div>
  );
};

// ---------- 5. government line + the useful step ----------
export const GOV = {
  kick: 'KATA MENTERI SUMBER MANUSIA',
  big: '697,000 pekerjaan',
  a: 'berisiko dalam 3 hingga 5 tahun kalau kemahiran pekerja tidak dinaik taraf.',
  b: 'Puncanya AI, digital dan ekonomi hijau, bukan AI sahaja.',
  src: 'SUMBER: R. RAMANAN, DEWAN RAKYAT, KAJIAN TALENTCORP, VIA THE STAR 24 JUN',
  tip: 'Sebelum isi UPU, semak dulu angka bidang yang anda pilih.',
};
const GB = 0.6 + readS(wordsOf(GOV.big, GOV.a)) + 0.2;
const GT = GB + readS(wordsOf(GOV.b)) + 0.4;
export const GOV_S = r20(GT + readS(wordsOf(GOV.tip)) + 1.4);
export const GOV_CUES = {big: 0.3, tip: GT};
export const GovCard: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, GOV_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(GOV.kick)}
      <div style={{position: 'absolute', left: X, top: 462, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -2, color: AMBER, ...rise(prog(T, 0.3, 0.7, ARRIVE))}}>{GOV.big}</div>
      <div style={{position: 'absolute', left: X, top: 566, width: 840, ...big(prog(T, 0.5, 0.9, ARRIVE), INK, 40)}}>{GOV.a}</div>
      <div style={{position: 'absolute', left: X, top: 690, width: 840, ...big(prog(T, GB, GB + 0.4, ARRIVE), LBL, 34)}}>{GOV.b}</div>
      {src(GOV.src, 790, prog(T, 0.5, 0.9, ARRIVE))}
      <div style={{position: 'absolute', left: X, top: 900, width: 856, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.9)', padding: '18px 24px', ...big(prog(T, GT, GT + 0.4, ARRIVE), INK, 40)}}>{GOV.tip}</div>
    </div>
  );
};

// ---------- 6. ending (needs user OK) ----------
export const ASK = 'Bila patut KPT terbitkan angka ini ikut kursus, bukan ikut bidang sahaja?';
