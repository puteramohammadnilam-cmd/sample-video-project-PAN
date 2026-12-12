// On-screen layers for RADAR guruhulu (Mon 23 Nov 2026): case strip 19 to 28 Nov (hero, calendar family), the police card with the
// real Buletin TV3 quote crop, and the sign-off card (police ask, JPN status, Talian Kasih).
// SENSITIVE (minor + sexual-offence allegation): no names, no school, no gender, no place below the district, no picture of people,
// no description of the act beyond the police's legal term (once, case card). Allegation language only: disyaki, dipercayai, kata polis.
// Every string traces to research/radar_gurureman_facts.md + plan_guruhulu.md; Fable fixes in plan_guruhulu_advisor.md are binding.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {FPS} from '../../../lib/theme';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

export const ASK = ''; // unused: the film ends on the sign-off (Fable fix 9), pending the user's OK

// One constant for the JPN status, re-checked right before render (Fable fix 8).
export const JPN_STATUS = 'Belum ada kenyataan JPN Terengganu setakat malam 23 Nov.';

export const S = {
  stripKick: 'SUMBER: KETUA POLIS DAERAH HULU TERENGGANU',
  m1time: '19 NOV, 11.30 PAGI',
  m1: 'Polis terima laporan.', // Buletin TV3: "menerima laporan ... pada jam 11.30 pagi, 19 November lalu"
  m2time: '21 NOV, 3 PETANG',
  m2: 'Guru itu ditahan.', // Buletin TV3: "suspek ditahan pada jam 3 petang, 21 November lalu"
  m3time: '21 HINGGA 28 NOV',
  m3: 'Dia direman 7 hari, hingga 28 Nov, untuk bantu siasatan.', // Buletin TV3: "dibenarkan selama tujuh hari bermula 21 hingga 28 November"
  note: 'Reman bukan hukuman.', // general law explainer (not attributed to police); the brief below carries 'Belum ada pertuduhan.'
  caseKick: 'KENYATAAN POLIS, 23 NOV',
  c1: 'Guru 48 tahun itu disyaki melakukan amang seksual fizikal terhadap pelajarnya, 17 tahun, kata polis.', // TV3 + Kosmo
  c2: 'Ia dipercayai berlaku semasa program anjuran Jabatan Pendidikan Negeri (JPN) Terengganu.', // TV3: "kejadian dipercayai berlaku ketika mangsa ... menghadiri program berkenaan"
  c3: 'Kes disiasat bawah Akta Kesalahan Seksual Terhadap Kanak-Kanak 2017.', // TV3 quote (s.14(a) in caption only)
  credit: 'TANGKAPAN SKRIN BULETIN TV3, 23 NOV',
  known: 'Polis minta orang ramai jangan buat spekulasi atau sebar maklumat tidak sahih.', // TV3 last paragraph
  knownSrc: 'KETUA POLIS DAERAH HULU TERENGGANU, 23 NOV',
  unknownHead: 'BELUM DIKETAHUI',
  appeal: 'Tahu ada kanak-kanak didera? Hubungi Talian Kasih 15999.', // jkm.gov.my: "Laporkan Kes Penderaan Kanak-Kanak, hubungi Talian Kasih 15999"
  wa: 'WHATSAPP 019-261 5999 (JKM)', // jkm.gov.my: "Whatsapp 0192615999"
  sources: 'SUMBER: KETUA POLIS DAERAH HULU TERENGGANU MELALUI BULETIN TV3 DAN KOSMO, 23 NOV. TALIAN KASIH: JKM.',
};

export const TICK_SFX = 'pnros/sfxn/tick2.mp3'; // hero sound outside the sound kit: one soft mark per date (3 total), nothing on the bar

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number) => life(s, at, 999, 0.4, 0.01);
const rs = (words: number) => words / 3; // reading seconds at 3 words a second

// ---------- hero: case strip 19 to 28 Nov ----------
const DAYS = [19, 20, 21, 22, 23, 24, 25, 26, 27, 28];
const CELL_W = 79;
const STRIP_TOP = 456;
const CELL_H = 92;
const cellX = (d: number) => X0 + (d - 19) * CELL_W;
const M_AT = [0.6];
// the date labels are read in passing; each row waits for the previous row's words (3 a second) plus 0.3 s
M_AT.push(M_AT[0] + rs(wordsOf(S.m1)) + 0.3);
M_AT.push(M_AT[1] + rs(wordsOf(S.m2)) + 0.3);
const NOTE_AT = M_AT[2] + rs(wordsOf(S.m3)) + 0.3;
export const STRIP_S = Math.round((NOTE_AT + rs(wordsOf(S.note)) + 1.0) * 20) / 20; // last line read in full with 1 s to spare (Fable stills fix 5)

export const CaseStrip: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const strip = prog(T, 0.1, 0.5, ARRIVE);
  const bar = prog(T, M_AT[2], M_AT[2] + 1.2, CAMERA); // one wipe from 21 to 28, never a per-day fill
  const rows = [
    {time: S.m1time, text: S.m1, at: M_AT[0]},
    {time: S.m2time, text: S.m2, at: M_AT[1]},
    {time: S.m3time, text: S.m3, at: M_AT[2]},
  ];
  const lit = (d: number) => (d === 19 ? on(T, M_AT[0]) : d === 21 ? on(T, M_AT[1]) : d === 28 ? (bar >= 1 ? 1 : 0) : 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, fontSize: 22, letterSpacing: 1, ...rise(strip, 8)}}>{S.stripKick}</div>
      {DAYS.map((d) => {
        const l = lit(d);
        return (
          <div key={d} style={{position: 'absolute', left: cellX(d), top: STRIP_TOP, width: CELL_W - 6, height: CELL_H, boxSizing: 'border-box', border: `3px solid ${l > 0 ? AMBER : '#4A4944'}`, background: 'rgba(12,12,10,0.9)', opacity: strip, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: -1, color: l > 0 ? AMBER : INK}}>{d}</span>
            <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>NOV</span>
          </div>
        );
      })}
      {/* bracket bar from the centre of 21 to the centre of 28 (7 gaps = 7 days), drawn once; 28 lights when it lands */}
      <div style={{position: 'absolute', left: cellX(21) + (CELL_W - 6) / 2, top: STRIP_TOP + CELL_H + 10, width: (cellX(28) - cellX(21)) * bar, height: 12, background: AMBER}} />
      {rows.map((r, i) => (
        <div key={r.time} style={{position: 'absolute', left: X0, top: 612 + i * 96, width: 800, ...rise(on(T, r.at), 10)}}>
          <div style={{...kick, color: AMBER}}>{r.time}</div>
          <div style={{...said, fontSize: 38, marginTop: 4}}>{r.text}</div>
        </div>
      ))}
      <div style={{position: 'absolute', left: X0, top: 936, width: 800, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.16, color: '#D6D4CB', ...rise(on(T, NOTE_AT), 10)}}>{S.note}</div>
      {M_AT.map((s, i) => (
        <Sequence key={i} from={Math.round((from + s) * FPS)} durationInFrames={FPS}>
          <Audio src={staticFile(TICK_SFX)} volume={0.2} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- police card: three lines + the real TV3 quote crop ----------
const C_AT = [0.3];
C_AT.push(C_AT[0] + rs(wordsOf(S.c1)) - 0.2);
C_AT.push(C_AT[1] + rs(wordsOf(S.c2)) - 0.2);
export const CARD_S = Math.round((C_AT[2] + rs(wordsOf(S.c3)) + 1.0) * 20) / 20;
const CROP_W = 800;
const CROP_H = Math.round((200 * CROP_W) / 1040);

export const PoliceCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, color: AMBER, ...rise(on(T, 0), 8)}}>{S.caseKick}</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 800, ...said, ...rise(on(T, C_AT[0]))}}>{S.c1}</div>
      <div style={{position: 'absolute', left: X0, top: 610, width: 800, ...said, fontSize: 38, ...rise(on(T, C_AT[1]))}}>{S.c2}</div>
      <div style={{position: 'absolute', left: X0, top: 712, width: 800, ...said, fontSize: 38, ...rise(on(T, C_AT[2]))}}>{S.c3}</div>
      <div style={{position: 'absolute', left: X0, top: 830, width: CROP_W, height: CROP_H, ...rise(on(T, C_AT[2] + 0.4), 10)}}>
        <Img src={staticFile('radar/guruhulu/tv3_quote.png')} style={{width: '100%', height: '100%', display: 'block', border: '3px solid #8C9690', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, top: CROP_H + 8, ...kick, fontSize: 22}}>{S.credit}</div>
      </div>
    </div>
  );
};

// ---------- sign-off: police ask, JPN status, Talian Kasih ----------
const K_AT = 0.25;
const U_AT = K_AT + rs(wordsOf(S.known)) - 0.5;
const A_AT = U_AT + rs(wordsOf(JPN_STATUS)) + 0.2;
const FOLLOW_AT = A_AT + 0.9; // the follow pill lands after the appeal line starts (as budakkrai)
export const SIGN_S = Math.round(Math.max(FOLLOW_AT + 3.3, A_AT + rs(wordsOf(S.appeal)) + 1.5) * 20) / 20;

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 470, width: 800, ...said, ...rise(life(T, K_AT, 99, 0.5, 0.01))}}>{S.known}</div>
        <div style={{position: 'absolute', left: X0, top: 628, width: 800, ...kick, fontSize: 22, opacity: life(T, K_AT + 0.3, 99, 0.5, 0.01)}}>{S.knownSrc}</div>
        <div style={{position: 'absolute', left: X0, top: 690, width: 800, ...rise(life(T, U_AT, 99, 0.5, 0.01), 10)}}>
          <div style={{...kick, fontSize: 22}}>{S.unknownHead}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: '#D6D4CB', marginTop: 6}}>{JPN_STATUS}</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: 840, width: 800, ...said, fontSize: 52, color: AMBER, ...rise(life(T, A_AT, 99, 0.5, 0.01))}}>{S.appeal}</div>
        <div style={{position: 'absolute', left: X0, top: 985, width: 800, ...kick, fontSize: 24, color: INK, opacity: life(T, A_AT + 0.5, 99, 0.5, 0.01)}}>{S.wa}</div>
        <div style={{position: 'absolute', left: X0, top: 1150, width: 820, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, ...rise(life(T, 0.6, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
