// RADAR tudm13 (24 Nov 2026): beats and on-screen strings. Every string traces to research/radar_tudm2_facts.md section 2 (S9 to S14,
// verbatim Sinar articleBody) or research/radar_seludup_facts.md (19 Nov police briefing). Fable plan fixes: research/plan_tudm13.md + review.
// Rules held: "dadah" once on screen (the headline), "disyaki guna aset", no drugs, weights, values or law sections, no suspects' pictures,
// names or ages, the 13 is "ditahan setakat ini" (cumulative, never "masih ditahan"), the Tawau two only as "ditahan", "direman".
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {FollowPill} from '../../../components/silent/Follow';
import {RollingNumber} from '../../../components/motion/RollingNumber';
import {Cite} from '../../pelajarmotor/Parts';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const SUBANG: [number, number] = [3.1385, 101.5516]; // Pangkalan Udara Subang (OSM), as in the 20 Nov film
export const LABUAN: [number, number] = [5.2831, 115.2308];
export const TAWAU: [number, number] = [4.2448, 117.8911];

export const S = {
  // roster (hero)
  r1Kick: '17 NOV',
  r1: 'Pada 17 Nov, 11 ditahan.',
  r1Src: 'SUMBER: POLIS (JSJN), 19 NOV',
  r2Kick: '20 NOV, TAWAU',
  r2: '2 lagi anggota TUDM ditahan di Tawau dan direman 7 hari.',
  r2Src: 'SUMBER: SINAR HARIAN 20 & 22 NOV, KDN 24 NOV',
  rowTudm: 'PEGAWAI DAN ANGGOTA TUDM',
  rowAwam: 'ORANG AWAM',
  ranks: 'KOPERAL, PEGAWAI WARAN II',
  // Saifuddin, 24 Nov (S9)
  sKick: 'SAIFUDDIN NASUTION, MENTERI DALAM NEGERI',
  sQuote: '“Siasatan belum terhenti dan kita akan ada lagi (tangkapan).”',
  sMqt: 'KHAMIS 26 NOV: DIJADUAL JAWAB DI DEWAN RAKYAT',
  sSrc: 'SUMBER: BERNAMA VIA SINAR HARIAN, 24 NOV',
  // Khaled, 22 Nov (S13)
  kKick: 'KHALED NORDIN, MENTERI PERTAHANAN',
  kLine: 'Selepas siasatan polis, MINDEF akan tubuh jawatankuasa khas.',
  kQuote: '“…sama ada ini kes terpencil ataupun sudah menjadi budaya.”',
  kSrc: 'SUMBER: SINAR HARIAN, 22 NOV',
  // sign-off (Fable wording; user approves before the final render)
  known: '13 ditahan setakat 24 Nov: 7 TUDM, 6 orang awam.',
  knownSrc: 'SUMBER: KDN, TAKLIMAT KETUA POLIS NEGARA (SINAR HARIAN, 24 NOV)',
  unknownHead: 'BELUM DILAPORKAN',
  unknown: 'Pertuduhan di mahkamah.',
  sign: 'Khamis ini, 26 Nov, Menteri Dalam Negeri dijadual jawab soalan kes ini di Dewan Rakyat.',
  follow: 'Ikuti PAKSI untuk kemas kini.',
  sources:
    'SUMBER: SINAR HARIAN (20, 22, 24 NOV; BERNAMA), THE STAR DAN BERNAMA (19 NOV). FOTO: SINAR HARIAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
};

const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const W0 = 818; // X0..930, clear of TikTok's right rail
const LINE_TOP = 412;

// ---------- beat lengths (reading time over everything in the beat, about 3 words a second) ----------
export const R2_AT = 4.4; // the Tawau line replaces the 17 Nov line
export const DROP_AT = R2_AT + 0.6; // the two new tokens land
export const R_S = 9.6;
export const S_S = Math.max(7.0, readS(wordsOf(S.sKick, S.sQuote, S.sMqt))); // source chips are not counted
export const K_S = Math.max(7.0, readS(wordsOf(S.kKick, S.kLine, S.kQuote)));
export const HERO_S = R_S + S_S + K_S;

const Line: React.FC<{T: number; a: number; b: number; k: string; line: React.ReactNode}> = ({T, a, b, k, line}) => {
  const v = life(T, a, b, 0.35, 0.28);
  if (v <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: LINE_TOP, ...kick, opacity: v}}>{k}</div>
      <div style={{position: 'absolute', left: X0, top: LINE_TOP + 40, width: W0, ...said, ...rise(v)}}>{line}</div>
    </>
  );
};

// ---------- roster board: 13 person pictograms in two labelled rows, total column on the right ----------
// Everything sits in the stage-tall free band (y 400 to ~1020): below that the headline block's shade darkens it.
const TOK = 76;
const GAP = 18;
const ROW1 = 620;
const ROW2 = 832;
const COL_X = 792; // total column x 792..930, right of the 7 tokens (x 112..752)
export const TALLY_SFX = 'bil/sfxn/tally.mp3'; // hero sound outside the sound kit: one soft tally per new token (2 total)
const Person: React.FC<{x: number; y: number; k: number; tone: 'tudm' | 'awam' | 'new'; ghost?: boolean}> = ({x, y, k, tone, ghost}) => {
  const col = tone === 'new' ? AMBER : tone === 'tudm' ? INK : '#8C8C88';
  const drop = tone === 'new' ? (1 - prog(k, 0, 1, STAMP)) * -60 : (1 - k) * 10;
  return (
    <>
      {ghost ? <div style={{position: 'absolute', left: x, top: y, width: TOK, height: TOK, borderRadius: 16, border: '3px dashed #4A4A46'}} /> : null}
      <div style={{position: 'absolute', left: x, top: y, width: TOK, height: TOK, borderRadius: 16, opacity: Math.min(1, k * 1.5), transform: `translateY(${drop}px)`, background: tone === 'new' ? 'rgba(255,176,0,0.16)' : 'rgba(18,18,17,0.92)', border: `3px solid ${col}`, boxSizing: 'border-box'}}>
        <svg width={TOK - 6} height={TOK - 6} viewBox="0 0 86 86" style={{display: 'block'}}>
          <circle cx={43} cy={31} r={14} fill={col} />
          <path d="M17 76 C17 56 29 49 43 49 C57 49 69 56 69 76 Z" fill={col} />
        </svg>
      </div>
    </>
  );
};

const Bracket: React.FC<{x0: number; x1: number; y: number; k: number; label: string; color: string}> = ({x0, x1, y, k, label, color}) => (
  <div style={{position: 'absolute', left: x0, top: y, width: x1 - x0, opacity: k}}>
    <div style={{height: 12, borderLeft: `3px solid ${color}`, borderRight: `3px solid ${color}`, borderBottom: `3px solid ${color}`, transform: `scaleX(${0.6 + 0.4 * k})`}} />
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color, marginTop: 4, textAlign: 'center', whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);

const xAt = (i: number) => X0 + i * (TOK + GAP);

export const Roster: React.FC<{T: number; from: number}> = ({T, from}) => {
  const k = life(T, 0, R_S, 0.4, 0.3);
  if (k <= 0) return null;
  const pop = (i: number, at: number) => prog(T, at + i * 0.14, at + i * 0.14 + 0.45, ARRIVE);
  const newK = (i: number) => prog(T, DROP_AT + i * 0.35, DROP_AT + i * 0.35 + 0.55);
  const tudmCount = 5 * prog(T, 0.3, 1.3, ARRIVE) + 2 * prog(T, DROP_AT + 0.2, DROP_AT + 1.2, ARRIVE);
  const awamCount = 6 * prog(T, 0.9, 1.9, ARRIVE);
  const total = 11 * prog(T, 0.9, 2.1, ARRIVE) + 2 * prog(T, DROP_AT + 0.5, DROP_AT + 1.6, ARRIVE);
  const b17 = prog(T, 2.0, 2.5, ARRIVE);
  const b20 = prog(T, DROP_AT + 1.0, DROP_AT + 1.5, ARRIVE);
  const colK = prog(T, 1.6, 2.2, ARRIVE);
  const drift = 1 + 0.02 * prog(T, 0, R_S);
  const head = (y: number, label: string, n: number, col: string) => (
    <div style={{position: 'absolute', left: X0, top: y, display: 'flex', alignItems: 'baseline', gap: 16}}>
      <div style={{...kick, fontSize: 24, color: col}}>{label}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: col, fontVariantNumeric: 'tabular-nums'}}>{n > 0.4 ? Math.round(n) : ''}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Line T={T} a={0.1} b={R2_AT} k={S.r1Kick} line={S.r1} />
      <Line T={T} a={R2_AT} b={R_S} k={S.r2Kick} line={<>{S.r2.split('Tawau')[0]}<span style={{color: AMBER}}>Tawau</span>{S.r2.split('Tawau')[1]}</>} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${drift})`, transformOrigin: '50% 40%'}}>
        {head(ROW1 - 48, S.rowTudm, tudmCount, INK)}
        {[0, 1, 2, 3, 4].map((i) => (
          <Person key={i} x={xAt(i)} y={ROW1} k={pop(i, 0.3)} tone="tudm" />
        ))}
        {[5, 6].map((i, j) => (
          <Person key={i} x={xAt(i)} y={ROW1} k={newK(j)} tone="new" ghost={T < DROP_AT + 0.5 && T > 0.6} />
        ))}
        <Bracket x0={xAt(0)} x1={xAt(4) + TOK} y={ROW1 + TOK + 8} k={b17} label="17 NOV" color={LBL} />
        <Bracket x0={xAt(5)} x1={xAt(6) + TOK} y={ROW1 + TOK + 8} k={b20} label="20 NOV" color={AMBER} />
        <div style={{position: 'absolute', left: X0, width: xAt(6) + TOK - X0, top: ROW1 + TOK + 44, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: AMBER, ...rise(prog(T, DROP_AT + 1.4, DROP_AT + 1.9, ARRIVE), 8)}}>{S.ranks}</div>
        {head(ROW2 - 48, S.rowAwam, awamCount, '#B9B7AF')}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Person key={i} x={xAt(i)} y={ROW2} k={pop(i, 0.9)} tone="awam" />
        ))}
        <Bracket x0={xAt(0)} x1={xAt(5) + TOK} y={ROW2 + TOK + 8} k={b17} label="17 NOV" color={LBL} />
        <div style={{position: 'absolute', left: COL_X - 22, top: ROW1 - 40, width: 3, height: ROW2 + TOK - ROW1 + 40, background: '#3A3A37', opacity: colK}} />
        <div style={{position: 'absolute', left: COL_X, top: ROW1 + 20, width: 140, opacity: colK}}>
          <div style={{...kick, fontSize: 24, color: INK}}>JUMLAH</div>
          <div style={{marginTop: 6}}>
            <RollingNumber value={total} digits={2} size={96} />
          </div>
          <div style={{...kick, fontSize: 22, lineHeight: 1.3, marginTop: 8}}>DITAHAN<br />SETAKAT<br />24 NOV</div>
        </div>
      </div>
      <Cite text={S.r1Src} top={ROW2 + TOK + 52} left={X0} width={700} o={life(T, 0.6, R2_AT, 0.35, 0.25)} />
      <Cite text={S.r2Src} top={ROW2 + TOK + 52} left={X0} width={700} o={life(T, R2_AT + 0.3, R_S, 0.35, 0.25)} />
      {[0, 1].map((i) => (
        <Sequence key={i} from={Math.round((from + DROP_AT + i * 0.35 + 0.3) * FPS)} durationInFrames={FPS}>
          <Audio src={staticFile(TALLY_SFX)} volume={0.32} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- a speaker card: real photo, line above, quote or chip, source chip ----------
const PH = {x: X0, y: 584, w: W0, h: 334}; // photo 624..958 (+40), chip 976..1036, inside the stage-tall free band
export const Speaker: React.FC<{T: number; len: number; src: string; kicker: string; line: string; chip?: string; chipAt?: number; overlay?: string; overlayAt?: number; cite: string; pos?: string}> = ({T, len, src, kicker, line, chip, chipAt = 3, overlay, overlayAt = 2.4, cite, pos = '50% 35%'}) => {
  const k = life(T, 0, len, 0.4, 0.3);
  if (k <= 0) return null;
  const zoom = 1.04 + 0.05 * prog(T, 0, len);
  const ov = prog(T, overlayAt, overlayAt + 0.5, ARRIVE);
  const ch = prog(T, chipAt, chipAt + 0.45, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Line T={T} a={0.1} b={len} k={kicker} line={line} />
      <div style={{position: 'absolute', left: PH.x, top: PH.y + 40, width: PH.w, height: PH.h, overflow: 'hidden', borderRadius: 8, boxShadow: '0 18px 44px rgba(0,0,0,0.6)', ...rise(prog(T, 0.2, 0.8, ARRIVE), 20)}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos}} />
        {overlay ? (
          <>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: 'linear-gradient(transparent, rgba(5,5,5,0.92))', opacity: ov}} />
            <div style={{position: 'absolute', left: 28, right: 28, bottom: 26, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: -0.5, color: AMBER, textWrap: 'balance', ...rise(ov, 12)}}>{overlay}</div>
          </>
        ) : null}
      </div>
      {chip ? (
        <div style={{position: 'absolute', left: PH.x, top: PH.y + 40 + PH.h + 22, padding: '10px 16px', background: '#050505', border: `3px solid ${AMBER}`, borderRadius: 10, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: AMBER, opacity: ch, transform: `scale(${0.85 + 0.15 * ch})`, transformOrigin: '0% 50%'}}>{chip}</div>
      ) : null}
      <Cite text={cite} top={572} left={X0} width={W0} o={life(T, 0.7, len, 0.35, 0.25)} />
    </div>
  );
};

// ---------- sign-off card (no question; Fable wording) ----------
const K_AT = 0.25;
const U_AT = K_AT;
const A_AT = U_AT + readS(wordsOf(S.unknownHead, S.unknown)) - 0.2;
const FOLLOW_AT = A_AT + readS(wordsOf(S.sign, S.follow)) - 0.9;
export const SIGN_S = Math.round((FOLLOW_AT + 3.3) * 20) / 20;

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 520, width: 800, ...rise(life(T, U_AT, 99, 0.5, 0.01), 10)}}>
          <div style={{...kick, fontSize: 24}}>{S.unknownHead}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: '#D6D4CB', marginTop: 8}}>{S.unknown}</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: 700, width: 800, ...said, fontSize: 56, color: AMBER, ...rise(life(T, A_AT, 99, 0.5, 0.01))}}>{S.sign}</div>
        <div style={{position: 'absolute', left: X0, top: 1010, width: 800, ...said, fontSize: 40, ...rise(life(T, A_AT + 1.6, 99, 0.5, 0.01))}}>{S.follow}</div>
        <div style={{position: 'absolute', left: X0, top: 1130, width: 820, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, ...rise(life(T, 0.6, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
