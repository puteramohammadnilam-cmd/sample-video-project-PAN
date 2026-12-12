import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop} from '../../components/lab/hud';
import {FlapRow} from '../umrah/Flap';

const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};

// ---------- L06: Melaka 2021 — PN's two seats were both won by Bersatu candidates (official SPR results) ----------
const SEATS = 28;
const PN_SEATS = [9, 22]; // positions on the strip only — not a seat map
export const MELAKA = {dots: 0.4, pn: 1.8, votes: 3.2, now: 4.8} as const;
export const Melaka: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const pn = ease(t, MELAKA.pn, MELAKA.pn + 0.4);
  const votes = pop(t, MELAKA.votes, MELAKA.votes + 0.3);
  const now = ease(t, MELAKA.now, MELAKA.now + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 560, ...SRC, color: C.ink, opacity: ease(t, 0.1, 0.4)}}>PRN Melaka 2021 · 28 kerusi DUN</div>
      <div style={{position: 'absolute', left: 72, top: 600, width: W - 144, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {Array.from({length: SEATS}, (_, i) => {
          const k = ease(t, MELAKA.dots + i * 0.03, MELAKA.dots + i * 0.03 + 0.25);
          const hot = PN_SEATS.includes(i) && pn > 0;
          return <div key={i} style={{width: 56, height: 56, borderRadius: 28, background: hot ? ACCENT : '#3A3A37', opacity: k, transform: `scale(${0.6 + 0.4 * k + (hot ? 0.12 * Math.sin(pn * Math.PI) : 0)})`}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 72, top: 750, width: W - 144, opacity: pn}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink}}>PN: 2 kerusi — Bemban & Sungai Udang</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: ACCENT, marginTop: 4}}>Kedua-duanya dimenangi calon Bersatu</div>
      </div>
      {votes > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 880, display: 'flex', alignItems: 'baseline', gap: 20, opacity: Math.min(1, votes * 1.5), transform: `scale(${1.3 - 0.3 * votes})`, transformOrigin: '0 60%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 130, color: C.ink, letterSpacing: -5, lineHeight: 1}}>77,731</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: C.mid}}>undi PN · 24.31%</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1070, width: W - 144, ...GLASS, padding: '20px 24px', boxSizing: 'border-box', opacity: now, transform: `translateY(${(1 - now) * 20}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: ACCENT}}>PRN 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, lineHeight: 1.25, marginTop: 8}}>Bersatu: tanding dengan logo sendiri.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, lineHeight: 1.25, marginTop: 4}}>PN: mungkin guna logo PAS atau parti komponen.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L07: the two arguments in court today (FMT, Malaysiakini, The Star) ----------
type Side = {head: string; who: string; points: string[]};
const SIDES: [Side, Side] = [
  {head: 'PN', who: 'Peguam Ivanpal Singh Grewal', points: ['Tak boleh bermesyuarat & putuskan calon', 'RoS tiada bidang kuasa tentukan keahlian Bersatu', 'Tiada peluang didengar sebelum digantung']},
  {head: 'KERAJAAN', who: 'PKP Kanan Nurhafizza Azizan', points: ['Notis tunjuk sebab belum tamat', 'RoS belum buat sebarang keputusan', 'Permohonan PN pramatang']},
];
export const HUJAH_AT = [0.5, 3.6] as const;
export const JUDGE_AT = 7.2;
const Scale: React.FC<{tilt: number}> = ({tilt}) => (
  <svg width={160} height={110} viewBox="0 0 160 110">
    <line x1={80} y1={14} x2={80} y2={100} stroke={C.ink} strokeWidth={4} />
    <line x1={50} y1={100} x2={110} y2={100} stroke={C.ink} strokeWidth={4} />
    <g transform={`rotate(${tilt} 80 22)`}>
      <line x1={14} y1={22} x2={146} y2={22} stroke={ACCENT} strokeWidth={4} />
      <path d="M14 22 L2 56 L26 56 Z M146 22 L134 56 L158 56 Z" fill="none" stroke={ACCENT} strokeWidth={3} />
    </g>
    <circle cx={80} cy={14} r={6} fill={ACCENT} />
  </svg>
);
export const Hujah: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const tilt = t < HUJAH_AT[1] ? -8 * ease(t, 0.4, 1.2) : t < JUDGE_AT ? 8 * ease(t, HUJAH_AT[1], HUJAH_AT[1] + 0.8) - 0 : 8 - 8 * ease(t, JUDGE_AT, JUDGE_AT + 0.8);
  const colW = (W - 144 - 24) / 2;
  const judge = ease(t, JUDGE_AT, JUDGE_AT + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: W / 2 - 80, top: 440, opacity: ease(t, 0.1, 0.4)}}>
        <Scale tilt={tilt} />
      </div>
      {SIDES.map((s, si) => {
        const t0 = HUJAH_AT[si];
        const k = ease(t, t0, t0 + 0.4);
        return (
          <div key={s.head} style={{position: 'absolute', left: 72 + si * (colW + 24), top: 580, width: colW, height: 520, ...GLASS, padding: '22px 22px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 3, color: ACCENT}}>{s.head}</div>
            <div style={{...SRC, fontSize: 15, marginTop: 4}}>{s.who}</div>
            {s.points.map((p, pi) => {
              const pk = ease(t, t0 + 0.5 + pi * 0.8, t0 + 0.9 + pi * 0.8);
              return (
                <div key={p} style={{display: 'flex', gap: 12, marginTop: 26, opacity: pk, transform: `translateX(${(1 - pk) * 16}px)`}}>
                  <div style={{width: 10, height: 10, marginTop: 14, flexShrink: 0, background: ACCENT}} />
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 33, color: C.ink, lineHeight: 1.18}}>{p}</div>
                </div>
              );
            })}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1135, width: W - 144, opacity: judge, transform: `translateY(${(1 - judge) * 16}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, lineHeight: 1.25}}>Hakim: isu yang dibangkitkan PN <span style={{color: ACCENT}}>wajar dihujahkan</span> di peringkat substantif.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: what each side has said outside court ----------
type Quote = {who: string; text: string; note?: string};
const QUOTES: Quote[] = [
  {who: 'RoS · 24 Sep', text: '“…bukanlah satu keputusan pembatalan pendaftaran PN.”'},
  {who: 'PN · Takiyuddin Hassan · 24 Sep', text: 'Tidak tolak kemungkinan agenda mala fide.', note: 'parafrasa'},
  {who: 'Bersatu · Mohamed Azmin Ali · 25 Sep', text: '“…tidak meremehkan peranan RoS.”'},
  {who: 'TPM · Ahmad Zahid Hamidi · 24 Sep', text: '“Tentunya ada beberapa kepincangan … dalam PN.”'},
];
export const QUOTE_AT = [0.6, 2.6, 4.6, 6.6] as const;
export const Reaksi: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {QUOTES.map((q, i) => {
        const k = ease(t, QUOTE_AT[i], QUOTE_AT[i] + 0.4);
        return (
          <div key={q.who} style={{position: 'absolute', left: 72, top: 460 + i * 225, width: W - 144, height: 200, ...GLASS, padding: '22px 26px', boxSizing: 'border-box', opacity: k, transform: `translateX(${(i % 2 ? -1 : 1) * (1 - k) * 50}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 1.5, color: ACCENT, textTransform: 'uppercase'}}>{q.who}{q.note ? <span style={{color: C.mid}}> · {q.note}</span> : null}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: C.ink, lineHeight: 1.2, marginTop: 14}}>{q.text}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1365, width: W - 144, ...SRC, fontSize: 15, opacity: ease(t, QUOTE_AT[3] + 0.5, QUOTE_AT[3] + 0.9)}}>Sumber: RTM, Sinar Harian, Utusan Malaysia, Malaysiakini</div>
    </AbsoluteFill>
  );
};

// ---------- L09: the countdown from 13 Okt ----------
type Row = {date: string; days: string; what: string};
const ROWS: Row[] = [
  {date: '22 OKT', days: '9 HARI', what: 'Mahkamah dengar permohonan tangguh'},
  {date: '31 OKT', days: '18 HARI', what: 'Penamaan calon PRN Melaka'},
  {date: '14 NOV', days: '32 HARI', what: 'Hari mengundi'},
];
export const COUNT_AT = [0.5, 1.6, 2.7, 4.2] as const;
export const Countdown: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const f0 = at(id);
  const note = ease(t, COUNT_AT[3], COUNT_AT[3] + 0.5);
  return (
    <AbsoluteFill>
      {ROWS.map((r, i) => {
        const k = ease(t, COUNT_AT[i], COUNT_AT[i] + 0.3);
        return (
          <div key={r.date} style={{position: 'absolute', left: 72, top: 520 + i * 190, width: W - 144, opacity: k}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
              <FlapRow text={r.date} startF={f0 + (COUNT_AT[i] + 0.1) * fps} w={52} h={80} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, color: i === 0 ? ACCENT : C.ink, letterSpacing: -2}}>{r.days}</div>
            </div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.mid, marginTop: 10}}>{r.what}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144, ...GLASS, padding: '20px 24px', boxSizing: 'border-box', opacity: note, transform: `translateY(${(1 - note) * 20}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, lineHeight: 1.25}}>Notis 30 hari RoS bertarikh 22 Sep: tempohnya berakhir sekitar <span style={{color: ACCENT}}>22 Okt</span> juga.</div>
        <div style={{...SRC, marginTop: 12}}>RoS di bawah Kementerian Dalam Negeri · Menteri Dalam Negeri antara responden kes ini</div>
      </div>
    </AbsoluteFill>
  );
};
