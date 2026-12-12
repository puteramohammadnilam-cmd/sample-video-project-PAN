// On-screen layers for RADAR sbpkk (20 Nov 2026): the day rail, the attributed text beats, the sign-off board and the helplines card.
// Sensitive story (a minor's death): text only, no name, no photo, no school, no method words, no ticking.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';

export const LBL = '#A9A8A2';
export const INK = '#F2F0E8';
const DIM = '#4A4944';
export const X0 = 112;
export const X1 = 880; // right edge, clear of TikTok's rail (x > 960)

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
/** Reading time at 3 words a second, plus the fade in. */
export const readS = (words: number) => Math.round((words / 3 + 0.35) * 20) / 20;

export const PARA_TOP = 650;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ---------- the strings (every one traces to research/sbpkk_facts.md) ----------
export const S = {
  mondayLine: 'Pelajar Tingkatan 3 ini ditempatkan di bilik sakit sejak Isnin.', // S3: "ditempatkan di bilik sakit sekolah sejak Isnin lalu"
  wedLine: 'Dia ditemui pada petang Rabu.', // S3: found about 2.45 pm
  cctvLine: 'Bilik itu ada CCTV untuk pihak sekolah pantau pelajar, kata polis.', // S3, S4
  policeLine: 'Polis: setakat ini, rakaman CCTV tidak tunjuk unsur jenayah atau buli.', // S3, S4
  classLine: 'Kes diklasifikasikan mati mengejut. Siasatan masih berjalan.', // S7 + editor fix 20 Nov
  kpm1: 'Beberapa pentadbir dan guru dilepaskan tugas sementara, bagi membantu siasatan.', // S6
  kpm2: 'KPM: Jemaah Nazir ditugaskan ke sekolah itu mulai 20 Nov.', // S6
  father: 'Perlu ada siasatan yang telus dan menyeluruh.', // S5
  unknown: 'Dapatan Jemaah Nazir belum diumumkan.',
  signOff: 'Takziah kepada keluarga.',
  helpHead: 'Perlu bercakap dengan seseorang?',
};
export const HELPLINES: [string, string][] = [
  ['Talian Kasih', '15999'],
  ['HEAL', '15555'],
  ['Befrienders KL', '03-7627 2929'],
];

// ---------- the day rail: the spine of the film after the open (static, no clock) ----------
export const HERO = {l1: [0.15, 0.15 + readS(wordsOf(S.mondayLine))], l2len: readS(wordsOf(S.wedLine)), l3len: readS(wordsOf(S.cctvLine))};
const L1_END = HERO.l1[1];
const L2_END = L1_END + HERO.l2len;
export const HERO_S = Math.round((L2_END + HERO.l3len + 0.1) * 20) / 20;
const RAIL_Y = 540;
const RAIL_X0 = 124;
const RAIL_X1 = 868;
const DAYS: {name: string; date?: string}[] = [{name: 'ISNIN', date: '16 NOV'}, {name: 'SELASA'}, {name: 'RABU', date: '18 NOV'}, {name: 'KHAMIS', date: '19 NOV'}, {name: 'JUMAAT', date: '20 NOV'}];
const dayX = (i: number) => RAIL_X0 + ((RAIL_X1 - RAIL_X0) * i) / (DAYS.length - 1);
export type RailTimes = {from: number; to: number; heroFrom: number; khamis: number; jumaat: number};

/** Day rail over the whole story after the open. The amber bar is drawn once, left to right: Isnin to Rabu with the first
 * sentence, to Khamis with the police and KPM statements (19 Nov), to Jumaat with the Jemaah Nazir line (20 Nov). */
export const DayRail: React.FC<{t: number; r: RailTimes}> = ({t, r}) => {
  const k = life(t, r.from, r.to, 0.4, 0.35);
  if (k <= 0) return null;
  const T = t - r.heroFrom;
  const reach = 2 * prog(T, 0.5, L1_END - 0.2, ARRIVE) + prog(t, r.khamis, r.khamis + 0.7, ARRIVE) + prog(t, r.jumaat, r.jumaat + 0.7, ARRIVE); // in day steps, 0..4
  const barW = (RAIL_X1 - RAIL_X0) * (reach / (DAYS.length - 1));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: RAIL_X0, top: RAIL_Y - 1.5, width: RAIL_X1 - RAIL_X0, height: 3, background: DIM}} />
      <div style={{position: 'absolute', left: RAIL_X0, top: RAIL_Y - 3, width: barW, height: 6, background: AMBER}} />
      {DAYS.map((d, i) => {
        const on = reach >= i - 0.02 && i !== 1 ? 1 : reach >= i - 0.02 ? 0.5 : 0;
        const big = d.date !== undefined;
        const sz = big ? 26 : 14;
        const x = dayX(i);
        return (
          <div key={d.name}>
            <div style={{position: 'absolute', left: x - sz / 2, top: RAIL_Y - sz / 2, width: sz, height: sz, background: on > 0.6 ? AMBER : DIM, border: `3px solid ${on > 0.6 ? AMBER : '#6D6C66'}`, boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: x - 70, width: 140, top: RAIL_Y - 66, textAlign: 'center', fontFamily: MONO, fontWeight: big ? 700 : 400, fontSize: 24, letterSpacing: 1, color: on > 0.6 ? INK : LBL}}>{d.name}</div>
            {d.date ? <div style={{position: 'absolute', left: x - 70, width: 140, top: RAIL_Y + 24, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: on > 0.6 ? AMBER : LBL}}>{d.date}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

/** The three hero lines under the rail, then (hero seconds) the CCTV sentence. */
export const HeroLines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, React.ReactNode, string][] = [
    [HERO.l1[0], L1_END, <>Pelajar Tingkatan 3 ini ditempatkan di bilik sakit {amber('sejak Isnin.')}</>, 'KATA POLIS PERAK, 19 NOV'],
    [L1_END, L2_END, <>Dia ditemui pada {amber('petang Rabu.')}</>, 'KATA POLIS PERAK, 19 NOV'],
    [L2_END, HERO_S, <>Bilik itu ada {amber('CCTV')} untuk pihak sekolah pantau pelajar, kata polis.</>, 'KATA POLIS PERAK, 19 NOV'],
  ];
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: life(T, 0.1, HERO_S, 0.4, 0.3)}}>{items[0][3]}</div>
      {items.map(([a, b, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.25);
        return v > 0 ? (
          <div key={i} style={{position: 'absolute', left: X0, top: PARA_TOP, width: 770, ...said, ...rise(v)}}>
            {node}
          </div>
        ) : null;
      })}
    </>
  );
};

// ---------- attributed text beats ----------
export type TextBeat = {a: number; b: number; kicker: string; paras: {at: number; node: React.ReactNode}[]};
export const TextBeats: React.FC<{t: number; beats: TextBeat[]}> = ({t, beats}) => (
  <>
    {beats.map((bt, i) => {
      const k = life(t, bt.a, bt.b, 0.4, 0.3);
      if (k <= 0) return null;
      return (
        <div key={i}>
          <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: k}}>{bt.kicker}</div>
          <div style={{position: 'absolute', left: X0, top: PARA_TOP, width: 770, display: 'flex', flexDirection: 'column', gap: 30, opacity: k}}>
            {bt.paras.map((p, j) => {
              const v = prog(t, bt.a + p.at, bt.a + p.at + 0.4, ARRIVE);
              return (
                <div key={j} style={{...said, ...rise(v)}}>
                  {p.node}
                </div>
              );
            })}
          </div>
        </div>
      );
    })}
  </>
);

// ---------- closing board (both endings): plain fades, no cursor, no checkbox. Sits over an opaque band that hides the engine's placeholder summary ----------
const BAND: [number, number] = [440, 1300];
export const ClosingBoard: React.FC<{t: number; from: number; to: number; ask?: string}> = ({t, from, to, ask}) => {
  const k = life(t, from - 0.2, to, 0.3, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const a = life(T, 0.2, 99, 0.5, 0.01);
  const b = life(T, 1.5, 99, 0.5, 0.01);
  const q = life(T, 2.9, 99, 0.5, 0.01);
  const lab: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: BAND[0], height: BAND[1] - BAND[0], background: 'linear-gradient(180deg, rgb(5,5,5) 0, rgb(5,5,5) 92%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: X0, top: 500, width: 770, ...rise(a)}}>
        <div style={{...lab, color: AMBER}}>DISAHKAN</div>
        <div style={{...said, marginTop: 14}}>{S.classLine}</div>
        <div style={{...lab, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 14}}>KETUA POLIS PERAK, 19 NOV</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 800, width: 770, ...rise(b)}}>
        <div style={{...lab, color: LBL}}>BELUM DIKETAHUI</div>
        <div style={{...said, color: LBL, marginTop: 14}}>{S.unknown}</div>
      </div>
      {ask ? (
        <div style={{position: 'absolute', left: X0, top: 1030, width: 770, ...said, fontSize: 52, ...rise(q)}}>
          {ask.slice(0, -1)}
          <span style={{color: AMBER}}>?</span>
        </div>
      ) : null}
    </div>
  );
};

// ---------- helplines end card (both variants) ----------
export const HelplinesCard: React.FC<{t: number; from: number; to: number; signOff: boolean; followAt: number}> = ({t, from, to, signOff, followAt}) => {
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const row = (i: number) => life(T, 0.5 + i * 0.35, 99, 0.4, 0.01);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 470, ...kick}}>BANTUAN</div>
        <div style={{position: 'absolute', left: X0, top: 520, width: 770, ...said, ...rise(life(T, 0.1, 99, 0.4, 0.01))}}>{S.helpHead}</div>
        {HELPLINES.map(([name, num], i) => (
          <div key={name} style={{position: 'absolute', left: X0, top: 700 + i * 150, width: 770, ...rise(row(i), 12)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL}}>{name.toUpperCase()}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.05, letterSpacing: -1.5, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{num}</div>
          </div>
        ))}
        {signOff ? <div style={{position: 'absolute', left: X0, top: 1190, width: 770, ...said, fontSize: 44, ...rise(life(T, 1.9, 99, 0.5, 0.01))}}>{S.signOff}</div> : null}
      </div>
      {/* the engine's small follow pill sits under this card: draw it again, same place and timing, on top */}
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
