// On-screen layers for RADAR beradikpasirmas (Fri 27 Nov 2026): two brothers, 10 and 6, died after the motorcycle they rode
// with their eldest brother (18) crashed on the way home from school, Kampung Bechah, Tendong, Pasir Mas, Thu 26 Nov.
// Facts: research/radar_lubangpasirmas_facts.md. Fable fixes in research/plan_lubangpasirmas_advisor.md are binding:
// police sequence in order with "dipercayai", cause under investigation on screen, no "lubang ragut nyawa" framing,
// no names, no school, no route, no hole bigger than the lamp post, no impact SFX, no blame cue on the 18-year-old
// (no PENUNGGANG label, no Seksyen 41(1), no "terlelap", no helmet or licence talk), no generated scene picture.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const S = {
  // police (Sinar 806303, 26 Nov 21:00): "dipercayai hilang kawalan" ... "bergesel dengan tiang lampu di bahagian kiri jalan
  // sebelum melanggar lubang sehingga menyebabkan ketiga-tiga penunggangnya tercampak"
  m1: 'Motosikal dipercayai hilang kawalan.',
  m2: 'Bergesel dengan tiang lampu di kiri jalan.',
  m3: 'Kemudian melanggar lubang.',
  m4: 'Ketiga-tiga beradik itu tercampak, kata polis.',
  stamp: 'PUNCA SEBENAR MASIH DISIASAT POLIS', // Sinar 806303: "punca sebenar kejadian masih dalam siasatan"
  policeSrc: 'SUMBER: KETUA POLIS DAERAH PASIR MAS, ACP MAZLAN HASSAN (SINAR HARIAN, 26 NOV)',
  sketchNote: 'LAKARAN IKUT KENYATAAN POLIS. JARAK DAN KEDUDUKAN SEBENAR TIDAK DINYATAKAN.',
  r10: 'Meninggal dunia di tempat kejadian.',
  r6: 'Meninggal dunia ketika dirawat di hospital, kata polis.', // police via UMPlus 22:38 + Sinar 806303; Bernama: on the way
  r18: 'Abang sulung mereka, yang menunggang. Cedera.',
  whoSrc: 'SUMBER: POLIS (UTUSAN MELAYU PLUS, SINAR HARIAN, 26 NOV)',
  kuih: 'Pemilik kedai yang jual kuih buatan ibu bapa mereka cam motosikal itu, lalu telefon si bapa.', // Sinar 806288 (father)
  kuihSrc: 'SUMBER: BAPA MANGSA (SINAR HARIAN, 26 NOV)',
  end1: 'Punca sebenar masih disiasat polis.',
  end2: 'Takziah buat keluarga mereka.',
  sources: 'SUMBER: POLIS DAERAH PASIR MAS (SINAR HARIAN, UTUSAN MELAYU PLUS, 26 NOV), BAPA MANGSA (SINAR HARIAN, 26 NOV).',
};

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.35, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Cite: React.FC<{text: string; k: number; top: number}> = ({text, k, top}) => (
  <div style={{position: 'absolute', left: X0, top, width: 856, opacity: k}}>
    <span style={{...small, color: '#D8D6CC', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.22)', padding: '4px 10px', display: 'inline-block'}}>{text}</span>
  </div>
);

// ---------- place chip after the dive lands ----------
export const PlaceChip: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.45, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(k, 8)}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK, background: '#050505', border: `3px solid ${AMBER}`, padding: '8px 16px'}}>TITIK TEPAT DI JALAN: TIDAK DINYATAKAN</div>
    </div>
  );
};

// ---------- hero: the police sequence on a road sketch (top-down, not to scale) ----------
const LINES = [S.m1, S.m2, S.m3, S.m4];
const SK = LINES.map((s) => Math.max(readS(wordsOf(s)), 2.6));
const SK0 = 0.5;
const SKSTART = SK.reduce<number[]>((acc, _b, i) => [...acc, i === 0 ? SK0 : acc[i - 1] + SK[i - 1]], []);
const STAMP_AT = SKSTART[3] + SK[3];
export const SKETCH_S = Math.round((STAMP_AT + readS(wordsOf(S.stamp)) + 0.3) * 20) / 20;
export const SKETCH_CUES = {marks: SKSTART.slice(0, 3), stamp: STAMP_AT};

// road runs up the screen: the rider's left is screen-left. Road 300..580, sketch area y 440..790.
const RL = 300;
const RR = 580;
const RT = 440;
const RB = 790;
const M1: [number, number] = [370, 730]; // left lane (travel up): never on the wrong side (Fable stills MUST 2)
const POST: [number, number] = [272, 610];
const HOLE: [number, number] = [340, 505];
const LEG = ['DIPERCAYAI HILANG KAWALAN', 'TIANG LAMPU', 'LUBANG']; // hedged (Fable stills MUST 3)

const Num: React.FC<{x: number; y: number; n: number; k: number}> = ({x, y, n, k}) => (
  <g opacity={k} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`}>
    <circle r={24} fill={AMBER} stroke="#050505" strokeWidth={4} />
    <text y={10} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#050505">{n}</text>
  </g>
);

export const SketchBeat: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const face = prog(T, 0, 0.6, ARRIVE);
  const mk = (i: number) => prog(T, SKSTART[i], SKSTART[i] + 0.45, ARRIVE);
  const v = (i: number) => life(T, SKSTART[i], i < 3 ? SKSTART[i + 1] : 999, 0.4, 0.3);
  const st = prog(T, STAMP_AT, STAMP_AT + 0.35, STAMP);
  const under = prog(T, STAMP_AT - 0.1, STAMP_AT + 0.3, ARRIVE);
  const dim = 1 - 0.65 * under; // sketch steps back under the stamp
  const gone = 1 - under; // legend and arrow leave (Fable stills S1)
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, ...rise(face, 8)}}>SIASATAN AWAL POLIS</div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: dim}}>
        <g opacity={face}>
          <rect x={RL} y={RT} width={RR - RL} height={RB - RT} fill="#16161A" />
          <line x1={RL} y1={RT} x2={RL} y2={RB} stroke={INK} strokeWidth={4} />
          <line x1={RR} y1={RT} x2={RR} y2={RB} stroke={INK} strokeWidth={4} />
          <line x1={(RL + RR) / 2} y1={RT} x2={(RL + RR) / 2} y2={RB} stroke="#6E6D68" strokeWidth={3} strokeDasharray="20 18" />
          {/* travel direction, only so "kiri jalan" reads */}
          <path opacity={gone} d={`M ${RR + 34} ${RB - 20} L ${RR + 34} ${RB - 110}`} stroke="#8A8984" strokeWidth={3} />
          <path opacity={gone} d={`M ${RR + 22} ${RB - 96} L ${RR + 34} ${RB - 116} L ${RR + 46} ${RB - 96}`} fill="none" stroke="#8A8984" strokeWidth={3} />
        </g>
        {/* lamp post (top view: base + arm), drawn from the start; the hole appears with its mark */}
        <g opacity={face}>
          <circle cx={POST[0]} cy={POST[1]} r={11} fill={INK} />
          <line x1={POST[0]} y1={POST[1]} x2={POST[0] + 34} y2={POST[1]} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
        <ellipse cx={HOLE[0]} cy={HOLE[1]} rx={13} ry={9} fill="#050505" stroke="#8A8984" strokeWidth={2} opacity={mk(2)} />
        <Num x={M1[0]} y={M1[1]} n={1} k={mk(0)} />
        <Num x={POST[0] - 46} y={POST[1] - 40} n={2} k={mk(1)} />
        <Num x={HOLE[0] + 56} y={HOLE[1] - 26} n={3} k={mk(2)} />
      </svg>
      {/* legend beside the sketch, one row per mark */}
      {LEG.map((l, i) => (
        <div key={l} style={{position: 'absolute', left: RR + 84, top: 470 + i * 92, width: 360, display: 'flex', gap: 14, alignItems: 'baseline', ...rise(mk(i) * gone, 8)}}>
          <span style={{...kick, fontSize: 26, color: AMBER}}>{i + 1}</span>
          <span style={{...kick, fontSize: 24, color: INK, letterSpacing: 1}}>{l}</span>
        </div>
      ))}
      <div style={{position: 'absolute', left: X0, top: 806, width: 856, ...small, opacity: face}}>{S.sketchNote}</div>
      {LINES.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: X0, top: 896, width: 856, ...said, ...rise(v(i))}}>
          {b}
        </div>
      ))}
      <Cite text={S.policeSrc} k={face} top={1036} />
      {/* the stamp lands over the sketch once the sequence is told */}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 640, display: 'flex', justifyContent: 'center', opacity: st, transform: `scale(${1.25 - 0.25 * st}) rotate(-4deg)`}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 1.5, color: AMBER, background: 'rgba(5,5,5,0.92)', border: `4px solid ${AMBER}`, padding: '12px 22px'}}>{S.stamp}</div>
      </div>
    </div>
  );
};

// ---------- who: three brothers, ages only (no names, no photos) ----------
const ROWS: {age: string; text: string; tone: string}[] = [
  {age: '10', text: S.r10, tone: INK},
  {age: '6', text: S.r6, tone: INK},
  {age: '18', text: S.r18, tone: '#B9B7AE'},
];
const RS = ROWS.map((r) => Math.max(readS(wordsOf('tahun', r.text)), 2.4));
const R0 = 0.5;
const RSTART = RS.reduce<number[]>((acc, _b, i) => [...acc, i === 0 ? R0 : acc[i - 1] + RS[i - 1]], []);
const KUIH_AT = RSTART[2] + RS[2] + 0.3;
export const WHO_S = Math.round((KUIH_AT + readS(wordsOf(S.kuih)) + 0.3) * 20) / 20;
export const WHO_CUES = {rows: RSTART, kuih: KUIH_AT};

export const WhoBeat: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const face = prog(T, 0, 0.6, ARRIVE);
  const kk = prog(T, KUIH_AT, KUIH_AT + 0.45, ARRIVE);
  const back = 1 - 0.55 * kk; // rows step back when the kuih line lands (Fable stills S3)
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 392, ...kick, color: AMBER, ...rise(face, 8)}}>TIGA BERADIK</div>
      {ROWS.map((r, i) => {
        const rk = prog(T, RSTART[i], RSTART[i] + 0.45, ARRIVE);
        return (
          <div key={r.age} style={{position: 'absolute', left: X0, top: 440 + i * 120, width: 856, display: 'flex', gap: 26, alignItems: 'center', ...rise(rk * back)}}>
            <div style={{width: 190, flex: '0 0 190px', textAlign: 'right'}}>
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, color: i < 2 ? AMBER : r.tone}}>{r.age}</span>
              <span style={{...kick, fontSize: 22, color: LBL, marginLeft: 6}}>TAHUN</span>
            </div>
            <div style={{...said, fontSize: 38, color: r.tone}}>{r.text}</div>
          </div>
        );
      })}
      <Cite text={S.whoSrc} k={face * back} top={808} />
      <div style={{position: 'absolute', left: X0, top: 884, width: 856, ...said, fontSize: 42, color: '#E6E4DA', ...rise(kk)}}>{S.kuih}</div>
      <Cite text={S.kuihSrc} k={kk} top={1058} />
    </div>
  );
};

// ---------- sign-off (user OK needed): cause under investigation + condolences, no question ----------
const E1_S = readS(wordsOf(S.end1));
const E2_AT = E1_S + 0.1;
const FOLLOW_AT = E2_AT + readS(wordsOf(S.end2)) + 0.2;
const PILL_S = 2.2;
export const SIGN_S = Math.round((FOLLOW_AT + PILL_S + 0.2) * 20) / 20;
export const SIGN_CUES = {end2: E2_AT};

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const p1 = prog(T, 0.25, 0.75, ARRIVE);
  const p2 = prog(T, E2_AT, E2_AT + 0.5, ARRIVE);
  const drift = 1 + 0.025 * prog(T, 0, SIGN_S, (x) => x); // no dead-still frame (Fable stills S7)
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${drift})`, transformOrigin: '10% 45%'}}>
        <div style={{position: 'absolute', left: X0, top: 600, width: 820, ...said, fontSize: 60, ...rise(p1)}}>{S.end1}</div>
        <div style={{position: 'absolute', left: X0, top: 800, width: 820, ...said, fontSize: 60, color: AMBER, ...rise(p2)}}>{S.end2}</div>
        <div style={{position: 'absolute', left: X0, top: 990, width: 820, ...small, opacity: p1}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < PILL_S ? <FollowPill t={t - followAt} dur={PILL_S} floor /> : null}</div>
    </div>
  );
};
