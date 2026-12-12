// Beats for FOKUS 'SPM 2026: 8 kertas bocor dari satu bilik kebal di Ipoh' (post Thu 3 Dis 2026).
// Facts: research/fokus_spmbocor2_facts.md (LP Ab Aziz Mamat + Ketua Polis Perak Mohd Alwi Zainal Abidin, sidang media IPK Perak
// Rabu 2 Dis, via Kosmo/Bernama/RTM), checked against the Astro AWANI livestream (public/radar/spmbocor2/_src/awani_tx.txt).
// Rules: no exam text anywhere (blank sheets only), no names or faces of candidates, the suspect's child or school.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {VaultChip} from './Vault3D';

export {life, readS, wordsOf};
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const X = 112;
const W = 820;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});
const big = (k: number, color = INK, size = 44): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, ...rise(k)});
const kick = (s: string, top = 412, color: string = AMBER) => <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color}}>{s}</div>;
const src = (s: string, top: number, k = 1) => <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, opacity: k}}>{s}</div>;
const PRESS = 'SUMBER: LEMBAGA PEPERIKSAAN DAN POLIS PERAK, SIDANG MEDIA IPK PERAK 2 DIS, VIA BERNAMA, KOSMO';

export const S = {
  head1: '8 kertas SPM 2026 bocor',
  head2: 'dari satu bilik kebal di Ipoh.',
  head3: 'Calon ambil semula 11 hingga 21 Jan.',
  brief: 'Lembaga Peperiksaan dan polis sahkan, Rabu 2 Dis.',
};

// ---------- 1. trace: kod matrik leads every viral paper back to one strongroom ----------
export const TRACE = {
  kick: 'BAGAIMANA MEREKA TAHU',
  a: 'Setiap kertas SPM ada kod matrik, ciri keselamatan yang tunjuk dari mana kertas itu datang.',
  b: 'Semua kertas yang tular dikesan ke satu bilik kebal yang sama, di Ipoh.',
  c: 'Tiada lokasi lain dikesan.',
};
const TB = 0.5 + readS(wordsOf(TRACE.a)) + 0.2;
const TC = TB + readS(wordsOf(TRACE.b)) + 0.2;
export const TRACE_S = r20(TC + readS(wordsOf(TRACE.c)) + 1.4);
export const TRACE_CUES = {code: 0.8, lines: TB + 0.2, lock: TC};
const HUB: [number, number] = [650, 800];
const PHONES: [number, number][] = [[480, 660], [800, 650], [870, 800], [830, 950], [540, 960]];
const cellOn = (i: number, j: number, seed: number) => ((i * 7 + j * 13 + seed * 31 + i * j * 3) % 5) < 2;
const Matrix: React.FC<{T: number}> = ({T}) => {
  const lock = prog(T, TRACE_CUES.code + 1.0, TRACE_CUES.code + 1.4, ARRIVE);
  const seed = lock > 0.99 ? 0 : Math.floor(T * 14);
  return (
    <div style={{position: 'absolute', right: 18, bottom: 18, width: 110, height: 110, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 1, outline: `3px solid ${AMBER}`, outlineOffset: 5}}>
      {Array.from({length: 100}, (_, n) => (
        <div key={n} style={{background: cellOn(Math.floor(n / 10), n % 10, seed) ? '#1A1A18' : 'transparent'}} />
      ))}
    </div>
  );
};
export const TraceBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TRACE_S, 0.35, 0.3);
  if (k <= 0) return null;
  const sheet = prog(T, 0.3, 0.8, ARRIVE);
  const draw = (i: number) => prog(T, TRACE_CUES.lines + i * 0.25, TRACE_CUES.lines + i * 0.25 + 1.1, CAMERA);
  const hub = prog(T, TRACE_CUES.lock - 0.2, TRACE_CUES.lock + 0.3, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(TRACE.kick)}
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE) * (1 - prog(T, TB - 0.3, TB, ARRIVE)), INK, 40)}}>{TRACE.a}</div>
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...big(prog(T, TB, TB + 0.4, ARRIVE), INK, 40)}}>{TRACE.b}</div>
      <div style={{position: 'absolute', left: X, top: 1012, width: W, ...big(prog(T, TC, TC + 0.4, ARRIVE), AMBER, 48)}}>{TRACE.c}</div>
      {src('SUMBER: AB AZIZ MAMAT, PENGARAH PEPERIKSAAN, 2 DIS', 1078, prog(T, 0.6, 1.0, ARRIVE))}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {PHONES.map(([x, y], i) => {
          const d = draw(i);
          return d <= 0 ? null : <line key={i} x1={x} y1={y} x2={x + (HUB[0] - x) * d} y2={y + (HUB[1] - y) * d} stroke={AMBER} strokeWidth={3} strokeDasharray="10 8" opacity={0.9} />;
        })}
        <line x1={410} y1={800} x2={410 + (HUB[0] - 60 - 410) * draw(0)} y2={800 + (HUB[1] - 800) * draw(0)} stroke={AMBER} strokeWidth={3} opacity={draw(0) > 0 ? 0.9 : 0} />
      </svg>
      {PHONES.map(([x, y], i) => {
        const p = prog(T, TRACE_CUES.lines - 0.4 + i * 0.12, TRACE_CUES.lines + i * 0.12, ARRIVE);
        return (
          <div key={i} style={{position: 'absolute', left: x - 30, top: y - 50, width: 60, height: 100, borderRadius: 10, border: `3px solid ${INK}`, background: '#0D0D0C', opacity: p, transform: `scale(${0.8 + 0.2 * p})`}}>
            <div style={{position: 'absolute', left: 8, right: 8, top: 14, bottom: 22, background: '#2A2A27'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 540, top: 574, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, opacity: prog(T, TRACE_CUES.lines, TRACE_CUES.lines + 0.4, ARRIVE)}}>HANTARAN TULAR</div>
      <div style={{position: 'absolute', left: X, top: 640, width: 290, height: 350, background: '#E9E6DC', boxShadow: '0 24px 50px rgba(0,0,0,0.6)', ...rise(sheet)}}>
        {Array.from({length: 7}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: 26, top: 40 + i * 30, width: i % 3 === 2 ? 140 : 230, height: 10, background: '#C9C5B8'}} />
        ))}
        <div style={{position: 'absolute', left: 26, top: 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#77746B'}}>ILUSTRASI</div>
        <Matrix T={T} />
        <div style={{position: 'absolute', left: 26, bottom: 24, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#8A5A00'}}>KOD MATRIK</div>
      </div>
      <div style={{position: 'absolute', left: HUB[0] - 70, top: HUB[1] - 70, width: 140, height: 140, borderRadius: 70, border: `4px solid ${AMBER}`, opacity: hub, transform: `scale(${0.6 + 0.4 * hub})`, boxShadow: `0 0 40px ${AMBER}66`}} />
      <div style={{position: 'absolute', left: HUB[0] - 40, top: HUB[1] - 34, width: 80, height: 68, border: `4px solid ${INK}`, background: '#141412', opacity: Math.max(hub, draw(0))}}>
        <div style={{position: 'absolute', left: 26, top: 18, width: 24, height: 24, borderRadius: 12, border: `3px solid ${AMBER}`}} />
      </div>
      <div style={{position: 'absolute', left: HUB[0] - 150, top: HUB[1] + 82, width: 300, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: AMBER, opacity: hub}}>SATU BILIK KEBAL, IPOH</div>
    </div>
  );
};

// ---------- 2. hero 3D vault: chips under the canvas ----------
const V = [
  'SOP: kunci pintu dan kod dipegang dua orang berbeza. Tiada siapa boleh masuk seorang diri.',
  'Rakaman CCTV 16 Nov: seorang penyelia kawasan masuk seorang diri.',
  'Dia satu daripada lima penyelia kawasan bilik kebal itu, dengan 14 tahun pengalaman.',
  'Dua karung dipotong di bawah, kemudian ditutup dengan selotip hampir sama warna.',
  'Dia ambil gambar kertas dengan telefon bimbit. CCTV buktikan itu, kata LP.',
];
const vAt = V.reduce<number[]>((a, s, i) => [...a, i === 0 ? 0.5 : a[i - 1] + readS(wordsOf(V[i - 1])) + 0.15], []);
export const VAULT_TEXT_S = r20(vAt[V.length - 1] + readS(wordsOf(V[V.length - 1])) + 1.2);
export const VAULT_CHIPS: VaultChip[] = V.map((text, i) => ({
  text,
  src: i === 2 ? 'SUMBER: LP, 2 DIS. 14 TAHUN: BERNAMA' : 'SUMBER: PENGARAH PEPERIKSAAN, 2 DIS',
  from: vAt[i],
  to: i === V.length - 1 ? VAULT_TEXT_S + 0.4 : vAt[i + 1],
  amber: i === 1 || i === 3,
}));
export const VAULT_CHIP_AT = vAt;

// ---------- 3. suspects ----------
export const SUS = {
  kick: 'KATA POLIS PERAK, 2 DIS',
  big: '3 guru ditahan.',
  rows: [
    'Umur 47 hingga 59 tahun. Ditahan reman 2 hingga 5 Dis.',
    'LP kata hanya seorang dikesan dalam CCTV bilik kebal. Polis siasat peranan dua lagi.',
    'Seorang ada anak yang ambil SPM. Anak itu dipercayai terima soalan yang bocor.',
    'Motif masih disiasat.',
  ],
  src: 'SUMBER: POLIS PERAK, LP. ANAK: KOSMO, MGAZETTE',
};
const sAt = SUS.rows.reduce<number[]>((a, s, i) => [...a, i === 0 ? 1.4 : a[i - 1] + readS(wordsOf(SUS.rows[i - 1])) + 0.15], []);
export const SUS_S = r20(sAt[sAt.length - 1] + readS(wordsOf(SUS.rows[SUS.rows.length - 1])) + 1.3);
export const SUS_CUES = {big: 0.3, rows: sAt};
export const SuspectBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SUS_S, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(SUS.kick)}
      <div style={{position: 'absolute', left: X, top: 458, ...big(prog(T, 0.3, 0.7, ARRIVE), AMBER, 96)}}>{SUS.big}</div>
      <div style={{position: 'absolute', left: X, top: 600, width: W, display: 'flex', flexDirection: 'column', gap: 26}}>
        {SUS.rows.map((r, i) => (
          <div key={r} style={{display: 'flex', gap: 22, ...rise(prog(T, sAt[i], sAt[i] + 0.4, ARRIVE))}}>
            <div style={{flex: '0 0 auto', width: 46, height: 46, marginTop: 2, border: `3px solid ${i === 1 ? AMBER : EDGE}`, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: i === 1 ? AMBER : LBL, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: i === 1 ? AMBER : INK}}>{r}</div>
          </div>
        ))}
      </div>
      {src(SUS.src, 1090, prog(T, 0.6, 1.0, ARRIVE))}
    </div>
  );
};

// ---------- 4. resit: which papers, how many candidates, what changes today ----------
export const SUBJ: {name: string; papers: string; n: number}[] = [
  {name: 'Sejarah', papers: 'K1', n: 410808},
  {name: 'Matematik', papers: 'K2', n: 407225},
  {name: 'Sains', papers: 'K1, K2', n: 309837},
  {name: 'Fizik', papers: 'K1', n: 94613},
  {name: 'Perniagaan', papers: 'K2', n: 78632},
  {name: 'Biologi', papers: 'K1, K2', n: 74391},
];
export const RESIT = {
  kick: 'AMBIL SEMULA, 11 HINGGA 21 JAN 2027',
  a: '8 kertas, 6 subjek. Hanya calon subjek ini ambil semula.',
  today: 'Hari ini, 3 Dis: Sains Kertas 1, 2 dan Fizik Kertas 1 ditangguh. Fizik Kertas 2 dan kertas lain hingga 17 Dis ikut jadual.',
  src: 'CALON: LP, 2 DIS. TARIKH: KOSMO, BULETIN TV9',
};
const RB = 0.5 + readS(wordsOf(RESIT.a)) + 0.3;
const RT = RB + 2.6;
export const RESIT_S = r20(RT + readS(wordsOf(RESIT.today)) + 1.3);
export const RESIT_CUES = {bars: RB, today: RT};
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
export const ResitBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, RESIT_S, 0.35, 0.3);
  if (k <= 0) return null;
  const max = SUBJ[0].n;
  const p1 = 1 - prog(T, RT - 0.35, RT, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(RESIT.kick)}
      <div style={{position: 'absolute', inset: 0, opacity: p1}}>
      <div style={{position: 'absolute', left: X, top: 462, width: W, ...big(prog(T, 0.4, 0.8, ARRIVE), INK, 42)}}>{RESIT.a}</div>
      {SUBJ.map((s, i) => {
        const p = prog(T, RB + i * 0.18, RB + i * 0.18 + 1.0, CAMERA);
        const top = 600 + i * 76;
        return (
          <div key={s.name} style={{position: 'absolute', left: X, top, width: W, height: 62, opacity: prog(T, RB + i * 0.18 - 0.2, RB + i * 0.18 + 0.2, ARRIVE)}}>
            <div style={{position: 'absolute', left: 0, top: 6, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK}}>{s.name}</div>
            <div style={{position: 'absolute', left: 0, top: 44, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>KERTAS {s.papers}</div>
            <div style={{position: 'absolute', left: 250, top: 10, height: 40, width: 380 * (s.n / max) * p, background: i < 2 ? AMBER : '#6E6C66'}} />
            <div style={{position: 'absolute', left: 250 + 380 * (s.n / max) * p + 14, top: 10, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: i < 2 ? AMBER : INK}}>{fmt(s.n * p)}</div>
          </div>
        );
      })}
      {src(RESIT.src, 1070, prog(T, RB, RB + 0.4, ARRIVE))}
      </div>
      <div style={{position: 'absolute', left: X, top: 470, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(5,5,5,0.92)', padding: '22px 26px', ...big(prog(T, RT, RT + 0.4, ARRIVE), INK, 50)}}>{RESIT.today}</div>
      {src('SUMBER: PENGARAH PEPERIKSAAN, SIDANG MEDIA 2 DIS', 820, prog(T, RT, RT + 0.4, ARRIVE))}
    </div>
  );
};

// ---------- 6. ending (needs user OK) ----------
export const ASK = 'Siapa patut pegang kunci bilik kebal peperiksaan selepas kes ini?'; // Fable pick (user: follow Fable)
