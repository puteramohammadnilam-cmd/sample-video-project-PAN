// Proof beats for FOKUS buli (9 Dis 2026): real KPM pages, asrama numbers, next steps.
// Real artifacts captured by PAKSI on 9 Dis ~14.25-14.30: aduanbuli.moe.gov.my 'Saluran Aduan Buli' panel (mobile layout) and
// the SISPAA new-complaint form (moe.spab.gov.my), whose personal-details block marks Nama, No. Pengenalan, E-mel, Alamat required.
// Fable MUSTs: panel never labelled 'tanpa nama'; panel's own limit on its own card; 300 assistants attributed to the 8 Dis reply
// only (Bernama Feb 2026 said 600 planned); no ratio; tribunal wording 'permohonan boleh dibuat'.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';
import {EDGE, INK, LBL, W, X, after, big, inK, kick, r20, rise, slot, src} from './Beats';

const hi = (k: number): React.CSSProperties => ({position: 'absolute', boxSizing: 'border-box', border: `4px solid ${AMBER}`, opacity: k});

// ---------- 4. the official channels page ----------
export const PANEL = {
  kick: 'LAMAN ADUAN BULI KPM',
  l1: 'Laman Aduan Buli KPM menyenaraikan tiga saluran.',
  l2: 'Saluran ini hanya untuk buli antara murid di sekolah KPM.',
  rows: [{y: 193, t: '1  BORANG SISPAA'}, {y: 288, t: '2  TELEFON PEJABAT'}, {y: 343, t: '3  WHATSAPP'}],
};
// fixed frame in the free band (y 580-1000); the page pans from the three channels down to its own limit note
const PI = {w: 600, top: 580, h: 420, sc: 600 / 690};
const PAN = [150, 400] as const; // page y at the frame top: channels, then MAKLUMAN
const P1 = 0.4;
const PR = [1.4, 2.0, 2.6];
const P2 = r20(Math.max(after(P1, PANEL.l1), PR[2] + 1.6));
export const PANEL_S = r20(after(P2, PANEL.l2) + 1.0);
export const PANEL_CUES = {rows: PR, limit: P2};
export const PanelBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, PANEL_S);
  if (k <= 0) return null;
  const lim = inK(T, P2);
  const pan = PAN[0] + (PAN[1] - PAN[0]) * prog(T, P2 - 0.5, P2 + 0.6, ARRIVE);
  const y = (cy: number) => (cy - pan) * PI.sc; // inside the frame
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(PANEL.kick)}
      {slot(T, PANEL.l1, P1, P2)}
      {slot(T, PANEL.l2, P2, PANEL_S + 1)}
      <div style={{position: 'absolute', left: X, top: PI.top, width: PI.w, height: PI.h, overflow: 'hidden', border: `2px solid ${EDGE}`, ...rise(inK(T, 0.3))}}>
        <Img src={staticFile('radar/buli/aduanbuli_panel.jpg')} style={{position: 'absolute', left: 0, top: -pan * PI.sc, width: PI.w}} />
        {PANEL.rows.map((r, i) => (
          <div key={r.t} style={{...hi(inK(T, PR[i]) * (1 - lim)), left: 50, top: y(r.y) - 26, width: PI.w - 90, height: 52}} />
        ))}
        <div style={{...hi(lim), left: 30, top: y(455), width: PI.w - 60, height: (800 - 455) * PI.sc}} />
      </div>
      {PANEL.rows.map((r, i) => (
        <div key={r.t} style={{position: 'absolute', left: X + PI.w + 24, top: PI.top + (r.y - PAN[0]) * PI.sc - 14, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 0.5, color: INK, opacity: inK(T, PR[i]) * (1 - lim)}}>{r.t}</div>
      ))}
      {src('TANGKAPAN SKRIN ADUANBULI.MOE.GOV.MY, 9 DIS 2026', PI.top + PI.h + 14, inK(T, 0.8))}
    </div>
  );
};

// ---------- 5. the SISPAA form asks who you are ----------
export const FORM = {
  kick: 'BORANG ADUAN SISPAA KPM',
  l1: 'Borang SISPAA mewajibkan nama, nombor pengenalan, e-mel dan alamat.',
  l2: 'Laporan tentang jawapan itu tidak menamakan saluran tanpa nama.',
  note: 'PAKSI TIDAK MENGUJI SALURAN TELEFON DAN WHATSAPP.',
  rows: [[50, 92], [97, 139], [192, 234], [238, 360]] as [number, number][],
};
const FI = {w: 740, top: 580, sc: 740 / 727};
const F1 = 0.4;
const FR = [1.2, 1.6, 2.0, 2.4];
const F2 = r20(Math.max(after(F1, FORM.l1), FR[3] + 1.2));
export const FORM_S = r20(after(F2, FORM.l2) + 1.0);
export const FORM_CUES = {rows: FR, l2: F2};
export const FormBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, FORM_S);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(FORM.kick)}
      {slot(T, FORM.l1, F1, F2)}
      {slot(T, FORM.l2, F2, FORM_S + 1)}
      <div style={{position: 'absolute', left: X, top: FI.top, ...rise(inK(T, 0.3))}}>
        <Img src={staticFile('radar/buli/sispaa_form.jpg')} style={{display: 'block', width: FI.w, border: `2px solid ${EDGE}`}} />
      </div>
      {FORM.rows.map(([a, b], i) => (
        <div key={i} style={{...hi(inK(T, FR[i])), left: X - 6, top: FI.top + a * FI.sc - 4, width: FI.w + 12, height: (b - a) * FI.sc + 8}} />
      ))}
      {src('TANGKAPAN SKRIN MOE.SPAB.GOV.MY, DISEMAK PAKSI 9 DIS 2026', FI.top + 412 * FI.sc + 16, inK(T, 0.8))}
      <div style={{position: 'absolute', left: X, top: FI.top + 412 * FI.sc + 52, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: INK, opacity: inK(T, F2)}}>{FORM.note}</div>
    </div>
  );
};

// ---------- 6. boarding schools: CCTV, then warden assistants (8 Dis reply to Roslan Hashim) ----------
export const ASRAMA = {
  kick: 'SEKOLAH BERASRAMA',
  l1: 'Menurut KPM, kamera litar tertutup (CCTV) dipasang di 333 sekolah berasrama tahun ini, berbanding dengan 200 pada tahun lalu.',
  l2: 'Menurut KPM, 300 pembantu warden mula bertugas pada 1 April untuk membantu lebih daripada 10,000 warden.',
  bars: [{y: '2025', v: 200, rm: 'RM3 JUTA'}, {y: '2026', v: 333, rm: 'RM5 JUTA', hot: true}],
  src: 'SUMBER: JAWAPAN BERTULIS KPM KEPADA ROSLAN HASHIM (PN-KULIM-BANDAR BAHARU), 8 DIS (THE STAR, 9 DIS)',
};
const A1 = 0.4;
const AB = [1.8, 2.6];
const A2 = r20(Math.max(after(A1, ASRAMA.l1), AB[1] + 1.4));
export const ASRAMA_S = r20(after(A2, ASRAMA.l2) + 1.2);
export const ASRAMA_CUES = {bars: AB, l2: A2};
export const AsramaBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, ASRAMA_S);
  if (k <= 0) return null;
  const out = prog(T, A2 - 0.4, A2);
  const MAXW = 520;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(ASRAMA.kick)}
      {slot(T, ASRAMA.l1, A1, A2, 458, 40)}
      {slot(T, ASRAMA.l2, A2, ASRAMA_S + 1, 458, 40)}
      {ASRAMA.bars.map((b, i) => {
        const g = prog(T, AB[i], AB[i] + 0.7, ARRIVE);
        const n = Math.round(b.v * g);
        const color = b.hot ? AMBER : LBL;
        return (
          <div key={b.y} style={{position: 'absolute', left: X, top: 640 + i * 150, width: W, height: 130, opacity: prog(T, AB[i] - 0.1, AB[i] + 0.2) * (1 - out)}}>
            <div style={{position: 'absolute', left: 0, top: 24, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK}}>{b.y}</div>
            <div style={{position: 'absolute', left: 120, top: 16, height: 60, width: (MAXW * b.v / 333) * g, background: color}} />
            <div style={{position: 'absolute', left: 120 + (MAXW * b.v / 333) * g + 18, top: 8, fontFamily: SANS, fontWeight: 900, fontSize: 56, color, fontVariantNumeric: 'tabular-nums'}}>{n}</div>
            <div style={{position: 'absolute', left: 120, top: 86, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: LBL}}>SEKOLAH, {b.rm}</div>
          </div>
        );
      })}
      {[{n: '300', t: 'PEMBANTU WARDEN, MULA 1 APRIL', c: AMBER, a: A2 + 1.0}, {n: '10,000+', t: 'WARDEN SEDIA ADA', c: LBL, a: A2 + 1.6}].map((r, i) => (
        <div key={r.n} style={{position: 'absolute', left: X, top: 640 + i * 170, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${r.c}`, paddingLeft: 24, ...rise(inK(T, r.a))}}>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 84, color: r.c === AMBER ? AMBER : INK, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{r.n}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1.5, color: LBL, marginTop: 8}}>{r.t}</div>
        </div>
      ))}
      {src(ASRAMA.src, 990, inK(T, 1.0))}
    </div>
  );
};

// ---------- 7. if the school does not resolve it ----------
export const NEXT = {
  kick: 'JIKA TIDAK SELESAI DI SEKOLAH',
  c1: 'Permohonan boleh dibuat kepada Tribunal Antibuli.',
  c1s: 'AKTA ANTIBULI 2026, BERKUAT KUASA 16 JUN 2026. PORTAL: TAB.BHEUU.GOV.MY',
  c2: 'Jika ada kecederaan atau ugutan, buat laporan polis.',
  c2s: 'KESALAHAN BULI DALAM KANUN KESEKSAAN BERKUAT KUASA 11 JULAI 2025',
  src: 'SUMBER: RTM DAN THE STAR (16 JUN 2026); RTM (11 JUL 2025)',
};
const N1 = 0.4;
const N2 = after(N1, NEXT.c1, NEXT.c1s);
export const NEXT_S = r20(after(N2, NEXT.c2, NEXT.c2s) + 1.0);
export const NEXT_CUES = {c: [N1, N2]};
export const NextBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, NEXT_S);
  if (k <= 0) return null;
  const card = (t: string, s: string, top: number, a: number, hot: boolean) => (
    <div style={{position: 'absolute', left: X, top, width: W, boxSizing: 'border-box', border: `3px solid ${hot ? AMBER : EDGE}`, background: 'rgba(5,5,5,0.92)', padding: '24px 28px', ...rise(inK(T, a))}}>
      <div style={{...big(1, INK, 46)}}>{t}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, lineHeight: 1.35, color: LBL, marginTop: 14}}>{s}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {kick(NEXT.kick)}
      {card(NEXT.c1, NEXT.c1s, 470, N1, true)}
      {card(NEXT.c2, NEXT.c2s, 760, N2, false)}
      {src(NEXT.src, 1040, inK(T, N2))}
    </div>
  );
};

export const ASK = 'Siapakah yang patut menyemak sama ada identiti pengadu buli benar-benar dirahsiakan?'; // Fable pick B (user: ask fable and proceed, 9 Dis)
