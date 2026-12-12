// RADAR india72 (post Sabtu 28 Nov 2026): 72 rakyat Malaysia diselamatkan di Noida, India. Strings trace to
// research/radar_india72_facts.md (Bernama via Sinar/Kosmo/FMT/The Star 27 Nov; PTI via Deccan Chronicle 27 Nov; ETV Bharat).
// Plan + advisor: research/plan_india72*.md. No names, no faces, no scam script text; victims are victims, suspects "ditahan".
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const NOIDA: [number, number] = [28.503, 77.404]; // Sektor 136 area, between OSM Sektor 135 and 137 (no building claimed)
export const KL: [number, number] = [3.139, 101.687];

export const S = {
  // hero: what was promised (Bernama's words) vs what Delhi police say they found (PTI)
  oKick: 'YANG DIJANJIKAN',
  o1: '“gaji yang lumayan serta prospek kerjaya yang cerah”',
  oNote: 'Kebanyakan berumur 19 hingga 22 tahun. Cara tawaran dibuat belum didedahkan.',
  oSrc: 'SUMBER: BERNAMA, 27 NOV',
  pHead: 'KATA POLIS DELHI',
  p1: 'Pasport dirampas sebaik tiba.',
  p1Src: 'PTI, ETV BHARAT',
  p2: 'Mereka diberi skrip untuk menipu orang di Malaysia dan Indonesia.',
  p2Src: 'PTI, ETV BHARAT',
  p3: 'Kira-kira dua orang dipukul kerana enggan bekerja.',
  p3Src: 'PTI',
  // tip-off: two different Malaysians, two cards
  tKick: 'BAGAIMANA MEREKA DITEMUI',
  t1: 'Seorang rakyat Malaysia e-mel polis Delhi. Polis sahkan butiran, kemudian serbu.',
  t1Src: 'SUMBER: BERNAMA, 27 NOV',
  t2: 'Seorang lagi rakyat Malaysia, 25 tahun, ditahan sebagai suspek. Dua lagi suspek di India masih diburu.',
  t2Src: 'SUMBER: POLIS DELHI VIA PTI, 27 NOV',
  // useful: standing advice, not about this case
  uKick: 'SEBELUM TERIMA KERJA DI LUAR NEGARA',
  uSub: 'NASIHAT SEDIA ADA, BUKAN TENTANG KES INI',
  u1: 'Semak tawaran dengan Wisma Putra atau pejabat perwakilan Malaysia di negara itu.',
  u1Src: 'WISMA PUTRA, 2022 DAN FEB 2025',
  u2: 'Tawaran melalui WhatsApp atau Telegram dari nombor tak dikenali: berhati-hati.',
  u2Src: 'PDRM, JAN 2026',
  u3: 'Terkandas di luar negara? Hubungi pejabat perwakilan Malaysia yang terdekat.',
  u3Src: 'WISMA PUTRA, FEB 2025',
  u3Tel: 'Talian kecemasan KLN: +603 8000 8000 (waktu pejabat), +603 8887 4570 (pegawai bertugas, selepas waktu pejabat).',
  u3TelSrc: 'KLN.GOV.MY, DISEMAK 28 NOV',
  sources: 'SUMBER: BERNAMA VIA SINAR HARIAN, KOSMO, FMT, THE STAR (27 NOV); PTI VIA DECCAN CHRONICLE (27 NOV); ETV BHARAT (27 NOV). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
};

const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const W0 = 818;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rs = (...s: string[]) => readS(wordsOf(...s));

// ---------- hero: the promise card (Bernama's words, no invented ad), then KATA POLIS DELHI rows ----------
const P1 = 0.6 + rs(S.oKick, S.o1, S.oNote) + 0.3;
const P2 = P1 + rs(S.pHead, S.p1) + 0.2;
const P3 = P2 + rs(S.p2) + 0.2;
export const HERO_S = r20(P3 + rs(S.p3) + 1.0);
export const HERO_ROWS = [P1, P2, P3];
export const Offer: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, HERO_S, 0.4, 0.3);
  if (k <= 0) return null;
  const card = prog(T, 0.15, 0.6, ARRIVE);
  const row = (at: number, text: string, src: string, top: number) => (
    <div style={{position: 'absolute', left: X0 + 24, top, width: W0 - 30, display: 'flex', gap: 16, ...rise(prog(T, at, at + 0.45, ARRIVE), 10)}}>
      <div style={{flex: '0 0 12px', height: 12, marginTop: 16, background: AMBER}} />
      <div>
        <div style={{...said, fontSize: 38}}>{text}</div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#9A988F', marginTop: 2}}>{src}</div>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 404, width: W0 - 130, padding: '20px 28px 18px', boxSizing: 'border-box', background: '#F2F0E8', borderRadius: 10, boxShadow: '0 24px 50px rgba(0,0,0,0.6)', transform: `translateY(${(1 - card) * 24}px)`, opacity: card}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: '#8A5A00'}}>{S.oKick}</div>
        <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.08, letterSpacing: -1, color: '#0A0A09', textWrap: 'balance'}}>{S.o1}</div>
        <div style={{marginTop: 10, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#5A5852'}}>{S.oNote.toUpperCase()} {S.oSrc}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 694, ...kick, color: AMBER, ...rise(prog(T, P1 - 0.2, P1 + 0.2, ARRIVE), 6)}}>{S.pHead}</div>
      {row(P1, S.p1, S.p1Src, 732)}
      {row(P2, S.p2, S.p2Src, 818)}
      {row(P3, S.p3, S.p3Src, 944)}
    </div>
  );
};

// ---------- tip-off: two cards, two different Malaysians ----------
const T2 = 0.4 + rs(S.tKick, S.t1) + 0.3;
export const TIP_S = r20(T2 + rs(S.t2) + 1.0);
export const TIP_AT = T2;
export const Tip: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, TIP_S, 0.4, 0.3);
  if (k <= 0) return null;
  const env = prog(T, 0.1, 0.6, STAMP);
  const card = (y: number, text: string, src: string, edge: string, v: number) => (
    <div style={{position: 'absolute', left: X0, top: y, width: W0, padding: '18px 22px', background: 'rgba(14,14,13,0.92)', borderLeft: `6px solid ${edge}`, boxSizing: 'border-box', ...rise(v, 10)}}>
      <div style={{...said, fontSize: 38}}>{text}</div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#9A988F', marginTop: 6}}>{src}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0 + 84, top: 412, ...kick}}>{S.tKick}</div>
      <svg width={66} height={46} viewBox="0 0 150 104" style={{position: 'absolute', left: X0, top: 404, opacity: env, transform: `translateY(${(1 - env) * -20}px)`}}>
        <rect x={3} y={3} width={144} height={98} rx={10} fill="#141413" stroke={AMBER} strokeWidth={6} />
        <path d="M8 10 L75 60 L142 10" fill="none" stroke={AMBER} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      {card(476, S.t1, S.t1Src, AMBER, prog(T, 0.4, 0.85, ARRIVE))}
      {card(760, S.t2, S.t2Src, LBL, prog(T, T2, T2 + 0.45, ARRIVE))}
    </div>
  );
};

// ---------- useful: three checks, standing advice with dated sources ----------
const U = [1.6, 0];
U[1] = U[0] + rs(S.u1) + 0.2;
export const USE_S = r20(U[1] + rs(S.u3, S.u3Tel) + 1.2);
export const USE_AT = U;
const USE_ROWS = [
  {t: S.u1, s: S.u1Src, y: 530},
  {t: S.u3, s: S.u3Src, y: 700, hot: true},
];
export const Useful: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, USE_S, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 408, ...kick, color: AMBER}}>{S.uKick}</div>
      <div style={{position: 'absolute', left: X0, top: 446, display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#CFCDC5', border: '2px dashed #8C8C88', padding: '2px 10px'}}>{S.uSub}</div>
      {USE_ROWS.map((r, i) => (
        <div key={r.s} style={{position: 'absolute', left: X0, top: r.y, width: W0, display: 'flex', gap: 18, ...rise(prog(T, U[i], U[i] + 0.45, ARRIVE), 10)}}>
          <div style={{flex: '0 0 44px', height: 44, borderRadius: 22, background: r.hot ? AMBER : '#232321', color: r.hot ? '#0A0A09' : INK, fontFamily: SANS, fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
          <div>
            <div style={{...said, fontSize: 38, color: r.hot ? AMBER : INK}}>{r.t}</div>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#9A988F', marginTop: 4}}>{r.s}</div>
          </div>
        </div>
      ))}
      <div style={{position: 'absolute', left: X0 + 62, top: 840, width: W0 - 62, ...rise(prog(T, U[1] + 1.2, U[1] + 1.6, ARRIVE), 8)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: INK}}>{S.u3Tel}</div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: '#9A988F', marginTop: 2}}>{S.u3TelSrc}</div>
      </div>
    </div>
  );
};
