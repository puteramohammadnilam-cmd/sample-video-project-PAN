// On-screen layers for RADAR mykad (Fri 27 Nov 2026): a 24-year-old Tawau man went out for roti canai without his MyKad, was
// arrested as a suspected foreigner (11 Oct), pleaded guilty to entering without a valid pass (20 Oct, 5 months), JPN fingerprints
// confirmed him a citizen (5 Nov), High Court set the conviction aside on the prosecution's own revision (25 Nov).
// Facts: research/radar_mykad_facts.md + radar_mykad_law.md. Fable plan fixes (binding): no name, the charge was NOT the
// no-MyKad offence, law row = police statement 2021 only, no YBGK row, chips per line, artifact box on the lede not the headline.
// Hero = NEW family "ID card": wallet with a dashed empty MyKad slot (ILUSTRASI, generic, no emblem) + fingerprint ridges that
// lock to a WARGANEGARA stamp, on a date rail drawn to true day spacing.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

export const S = {
  railKick: 'KES DI TAWAU, IKUT TARIKH',
  l1: 'Dia keluar tanpa MyKad dan ditahan, disyaki warga asing.',
  l2: 'Di Mahkamah Sesyen, dia mengaku salah masuk Malaysia tanpa pas sah.',
  l2note: 'Laporan tidak nyatakan kenapa dia mengaku salah.',
  l3: 'JPN sahkan dia warganegara Malaysia melalui cap jari.',
  l4: 'Pendakwaan sendiri mohon semakan. Mahkamah Tinggi batalkan sabitan dan hukuman.',
  span: '20 hari lagi di penjara',
  span2: 'selepas JPN sahkan dia warganegara',
  spanSrc: '5 HINGGA 25 NOV, DIKIRA PAKSI',
  src: 'SUMBER: DAILY EXPRESS, 25 NOV',
  slot: 'TIADA MYKAD',
  ilu: 'ILUSTRASI',
  stamp: 'WARGANEGARA',
  stampSub: 'DISAHKAN JPN, CAP JARI',
  jail: 'PENJARA 5 BULAN',
  jailSub: 'DAN DIRUJUK UNTUK DIUSIR SELEPAS HUKUMAN', // DE: 'ordered to be referred for deportation upon completing his jail term'
  void: 'SABITAN DIBATALKAN',
  // artifact
  artKick: 'LAPORAN DAILY EXPRESS, 25 NOV',
  art1: 'Dia bukan didakwa kerana tak bawa MyKad. Dia didakwa masuk Malaysia tanpa pas sah.',
  // what you should know (Fable: police statement only, no age, "hingga" kept)
  kKick: 'TAK BAWA MYKAD, APA RISIKONYA?',
  k1: 'Polis kata, keluar tanpa kad pengenalan boleh didenda hingga RM20,000, penjara hingga 3 tahun, atau kedua-duanya.',
  k1src: 'TIMBALAN KETUA POLIS NEGARA, 18 FEB 2021 (SAYS)',
  k2: 'MyDigital ID tidak menggantikan MyKad.',
  k2src: 'TIMBALAN MENTERI DALAM NEGERI, DEWAN RAKYAT, 4 FEB 2026 (NST)',
};

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.14, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number) => life(s, at, 999, 0.4, 0.01);
const rs = (...s: string[]) => wordsOf(...s) / 3;
const r20 = (s: number) => Math.round(s * 20) / 20;

// ---------- hero: date rail at true day spacing ----------
const DAYS = [0, 9, 25, 45]; // 11 Okt, 20 Okt, 5 Nov, 25 Nov
const DATES = ['11 OKT', '20 OKT', '5 NOV', '25 NOV'];
const LEAD = 0.6;
const READ = [rs(S.l1), rs(S.l2, S.jailSub), rs(S.l3) + 1.0, rs(S.l4, S.span, S.span2)];
const STOP = READ.reduce<number[]>((acc, _r, i) => [...acc, i === 0 ? 0.3 : acc[i - 1] + LEAD + READ[i - 1] + 0.4], []);
export const HERO_S = r20(STOP[3] + LEAD + READ[3] + 0.6);
export const HERO_CUES = {stops: STOP, lock: STOP[2] + LEAD + 0.9};
const RAIL_Y = 470;
const RAIL_X0 = X0 + 20;
const RAIL_W = 800;
const dx = (d: number) => RAIL_X0 + (d / 45) * RAIL_W;

/** wallet with an empty, dashed card slot (generic outline, no emblem, no numbers) */
const Wallet: React.FC<{k: number}> = ({k}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
    <rect x={300} y={590} width={480} height={250} rx={22} fill="#1A1917" stroke="#6A6963" strokeWidth={4} />
    <rect x={330} y={618} width={420} height={194} rx={14} fill="none" stroke={AMBER} strokeWidth={4} strokeDasharray="16 12" />
    <text x={540} y={728} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={AMBER} letterSpacing={2}>{S.slot}</text>
  </svg>
);

/** fingerprint ridges drawn as arcs; lock -> stamp */
const Finger: React.FC<{T: number}> = ({T}) => {
  const draw = prog(T, 0.1, 0.9, CAMERA);
  const lock = prog(T, 0.9, 1.25, STAMP);
  const ridges = Array.from({length: 9}, (_, i) => 22 + i * 13);
  const CX = 250;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {ridges.map((r, i) => {
          const len = Math.PI * r * 1.6;
          return (
            <path key={i} d={`M ${CX - r * 0.8 + (i % 3 === 1 ? 6 : 0)} ${720 + r * 0.55} A ${r} ${r * 1.18} 0 1 1 ${CX + r * 0.8} ${720 + r * 0.55 - (i % 4 === 2 ? 8 : 0)}`} fill="none"
              stroke={lock > 0.5 ? AMBER : '#CFCDC5'} strokeWidth={4} strokeLinecap="round" strokeDasharray={i % 3 === 2 ? `${len * 0.42} 18 ${len}` : `${len}`} strokeDashoffset={len * (1 - prog(draw, i / 12, i / 12 + 0.4))} />
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 470, top: 650, opacity: lock, transform: `scale(${1.25 - 0.25 * lock}) rotate(-3deg)`, transformOrigin: 'left center', border: `5px solid ${AMBER}`, padding: '12px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: 1, color: AMBER}}>{S.stamp}</div>
        <div style={{...kick, fontSize: 22, color: INK, marginTop: 2}}>{S.stampSub}</div>
      </div>
    </>
  );
};

const BigStamp: React.FC<{T: number; text: string; tone: string; sub?: string; top?: number; size?: number}> = ({T, text, tone, sub, top = 660, size = 64}) => {
  const k = prog(T, 0.15, 0.5, STAMP);
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: k}}>
      <div style={{transform: `scale(${1.25 - 0.25 * k}) rotate(-3deg)`, border: `6px solid ${tone}`, padding: '14px 28px', fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: 1, color: tone}}>{text}</div>
      {sub ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: INK, marginTop: 26, opacity: prog(T, 0.6, 1.0)}}>{sub}</div> : null}
    </div>
  );
};

export const RailHero: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const cur = STOP.reduce((acc, s, i) => (T >= s ? i : acc), 0);
  const seg = prog(T, STOP[cur], STOP[cur] + 0.7, CAMERA);
  const markX = cur === 0 ? dx(0) : dx(DAYS[cur - 1]) + (dx(DAYS[cur]) - dx(DAYS[cur - 1])) * seg;
  const railIn = prog(T, 0, 0.5, ARRIVE);
  const span = prog(T, STOP[3] + 0.2, STOP[3] + 1.2, CAMERA);
  const vis = (i: number) => life(T, STOP[i], i === 3 ? 999 : STOP[i + 1] + 0.05, 0.35, 0.3);
  const lines = [S.l1, S.l2, S.l3, S.l4];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 404, ...kick, opacity: railIn}}>{S.railKick}</div>
      <div style={{position: 'absolute', left: RAIL_X0, top: RAIL_Y, width: RAIL_W * railIn, height: 4, background: '#4A4944'}} />
      <div style={{position: 'absolute', left: dx(25), top: RAIL_Y - 4, width: (dx(45) - dx(25)) * span, height: 12, background: AMBER}} />
      {DAYS.map((d, i) => (
        <React.Fragment key={d}>
          <div style={{position: 'absolute', left: dx(d) - 2, top: RAIL_Y - 10, width: 4, height: 24, background: T >= STOP[i] ? AMBER : '#6A6963', opacity: railIn}} />
          <div style={{position: 'absolute', left: dx(d) - (i === 3 ? 96 : i === 0 ? 0 : 44), top: RAIL_Y + 22, ...kick, fontSize: 22, color: T >= STOP[i] ? INK : '#8C8B84', opacity: railIn}}>{DATES[i]}</div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: markX - 13, top: RAIL_Y - 11, width: 26, height: 26, borderRadius: '50%', background: AMBER, opacity: railIn}} />
      {/* picture per stop */}
      {vis(0) > 0 ? (
        <div style={{opacity: vis(0)}}>
          <Wallet k={prog(T, STOP[0] + 0.1, STOP[0] + 0.6, ARRIVE)} />
          <div style={{position: 'absolute', left: 300, top: 852, ...kick, fontSize: 22}}>{S.ilu}</div>
        </div>
      ) : null}
      {vis(1) > 0 ? <div style={{opacity: vis(1)}}><BigStamp T={T - STOP[1]} text={S.jail} tone={INK} sub={S.jailSub} top={630} /></div> : null}
      {vis(2) > 0 ? (
        <div style={{opacity: vis(2)}}>
          <Finger T={T - STOP[2] - 0.2} />
          <div style={{position: 'absolute', left: 124, top: 852, ...kick, fontSize: 22}}>{S.ilu}</div>
        </div>
      ) : null}
      {vis(3) > 0 ? (
        <div style={{opacity: vis(3)}}>
          <BigStamp T={T - STOP[3]} text={S.void} tone={AMBER} top={730} size={56} />
          <div style={{position: 'absolute', left: X0, top: RAIL_Y + 66, opacity: span}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -0.5, color: AMBER}}>{S.span}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: INK, marginTop: 2}}>{S.span2}</div>
            <div style={{...kick, fontSize: 22, marginTop: 6}}>{S.spanSrc}</div>
          </div>
        </div>
      ) : null}
      {/* line per stop */}
      {lines.map((l, i) => {
        const v = vis(i) * on(T, STOP[i] + LEAD);
        if (v <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: X0, top: 900, width: 800, ...rise(v, 10)}}>
            <div style={{...said}}>{l}</div>
            {i === 1 ? <div style={{...said, fontSize: 30, color: '#B9B7AF', marginTop: 10}}>{S.l2note}</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 1092, ...kick, fontSize: 22, opacity: railIn}}>{S.src}</div>
    </div>
  );
};

// ---------- real artifact: Daily Express crop, box on the lede ----------
const ART_AT = 0.3;
export const ART_S = 3.6; // Fable: artifact ~3.5 s; the charge line moved to the know card
const CW = 856;
const CH = Math.round((CW * 683) / 1040);
const LEDE_Y = Math.round((438 / 683) * CH); // lede starts at y 438 in the card image

export const ArtifactCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const push = 1 + 0.03 * prog(T, 0, to - from, CAMERA);
  const box = prog(T, ART_AT + 0.4, ART_AT + 0.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, ...kick, color: AMBER, ...rise(on(T, 0), 8)}}>{S.artKick}</div>
      <div style={{position: 'absolute', left: X0, top: 462, width: CW, height: CH, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,.6)', ...rise(on(T, ART_AT), 12)}}>
        <Img src={staticFile('radar/mykad/de_card.png')} style={{width: '100%', height: '100%', transform: `scale(${push})`, transformOrigin: '50% 80%'}} />
        <div style={{position: 'absolute', left: 6, top: LEDE_Y - 6, width: CW - 12, height: CH - LEDE_Y, border: `5px solid ${AMBER}`, opacity: box, boxSizing: 'border-box'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 462 + CH + 20, ...kick, fontSize: 22, opacity: on(T, ART_AT + 0.4)}}>TANGKAPAN SKRIN DAILY EXPRESS</div>
    </div>
  );
};

// ---------- what you should know ----------
const K0_AT = 0.5;
const K1_AT = K0_AT + rs(S.art1) + 0.4;
const K2_AT = K1_AT + rs(S.k1) + 0.4;
export const KNOW_S = r20(K2_AT + rs(S.k2) + 1.5);

export const KnowCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const row = (text: string, src: string, at: number, i: number) => (
    <div style={{display: 'flex', gap: 22, ...rise(on(T, at), 12)}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: AMBER, width: 40}}>{i}</div>
      <div style={{width: 760}}>
        <div style={{...said}}>{text}</div>
        <div style={{...kick, fontSize: 22, marginTop: 10}}>{src}</div>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 490, width: 800, ...rise(on(T, K0_AT), 10)}}>
        <div style={{...said, fontSize: 44, color: INK}}>{S.art1}</div>
        <div style={{...kick, fontSize: 22, marginTop: 8}}>{S.src}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 690, ...kick, color: AMBER, fontSize: 26, ...rise(on(T, K1_AT - 0.3), 8)}}>{S.kKick}</div>
      <div style={{position: 'absolute', left: X0, top: 740, display: 'flex', flexDirection: 'column', gap: 36}}>
        {row(S.k1, S.k1src, K1_AT, 1)}
        {row(S.k2, S.k2src, K2_AT, 2)}
      </div>
    </div>
  );
};
