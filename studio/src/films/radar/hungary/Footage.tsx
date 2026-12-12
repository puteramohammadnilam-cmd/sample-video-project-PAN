// RADAR Hungary, tunai dalam hutan (14 Nov 2026): the official footage, full width over the top of the frame.
// Source: the National Asset Recovery and Protection Office's (NVVH) own recordings of its searches of 12 and 13 Nov 2026,
// as published on the Hungarian prime minister's official YouTube channel on 13 Nov (video zO5cAMoCO2U, 74 s; the same clips
// are on NVVH's Facebook page). NVVH is also the office investigating the case, and the screen says so.
// Four clips cut from it, each cropped to its picture area and scaled to 1080 x 1150: f1 the hole in the forest floor and
// f2 an officer digging a container out (both lifted a little: night footage), f4 the pan from 500-euro stacks across the
// 20,000-forint piles (the source camera moves; the crop also drifts), f5 a counting machine.
// The source sound is not used. Words sit in the lower part of the footage, over a shade, so the picture stays clear above.
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

export const STAGE_H = 1150;
const FADE = 0.25;
type Clip = {src: string; at: number; len: number; skip?: number; rate?: number}; // scene seconds; skip = seconds into the clip file; rate = playback speed
/** Scene seconds. Beats: A the forest (0 to B), B the amounts (B to C), C the count (C to END). */
export const BEAT = {B: 3.5, C: 8.6, END: 12.6};
const CLIPS: Clip[] = [
  {src: 'f1_hole', at: 0, len: 1.8},
  {src: 'f2_dig', at: 1.55, len: 2.2},
  // one shot under all three amounts, slowed: from the 500-euro stacks across to the 20,000-forint piles (the box clip was
  // dropped: a sleeve covers the cash for most of it)
  {src: 'f4_piles', at: BEAT.B, len: BEAT.C - BEAT.B + 0.2, skip: 0.3, rate: 0.72},
  {src: 'f5_count', at: BEAT.C - 0.05, len: BEAT.END - BEAT.C + 0.05, rate: 0.9}, // 3.8 s of clip over a 4.05 s beat
];
const life = (s: number, a: number, b: number, i = 0.35, o = 0.3) => prog(s, a, a + i, ARRIVE) * (1 - prog(s, b - o, b, LEAVE));
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color});
const SHADOW = '0 2px 14px rgba(5,5,5,0.9)';

/** The amounts NVVH gave (Portfolio, Telex, 13 Nov). */
export const FOUND = {huf: 5_071_632_000, eur: 2_658_350, usd: 1_257_100};
// PAKSI's conversion, labelled as ours on screen: Hungary's central bank (MNB) USD/HUF 330.65 and Bank Negara's middle rates
// USD 4.087, EUR 4.5198, all for 13 Nov 2026 (Bank Negara publishes no forint rate, so forints go through the dollar).
const RATE = {usdHuf: 330.65, usdMyr: 4.087, eurMyr: 4.5198};
const RM = {huf: (FOUND.huf / RATE.usdHuf) * RATE.usdMyr, eur: FOUND.eur * RATE.eurMyr, usd: FOUND.usd * RATE.usdMyr};
export const MYR = RM.huf + RM.eur + RM.usd;
const juta = (v: number): string => (v / 1e6).toFixed(1);
const two = (v: number, unit: number): string => (v / unit).toFixed(2);
// the screen's figures, checked against the arithmetic so a rate or amount edit cannot leave a stale number on screen
if (Math.round(MYR / 1e6) !== 80) throw new Error(`hungary: the ringgit total is RM${juta(MYR)} juta, the headline says about RM80 juta`);
if (two(FOUND.huf, 1e9) !== '5.07' || two(FOUND.eur, 1e6) !== '2.66' || two(FOUND.usd, 1e6) !== '1.26') throw new Error('hungary: rounded amounts drifted from the source figures');
if (juta(RM.huf) !== '62.7' || juta(RM.eur) !== '12.0' || juta(RM.usd) !== '5.1') throw new Error(`hungary: ringgit rows are ${juta(RM.huf)}, ${juta(RM.eur)}, ${juta(RM.usd)}`);

/** Scene seconds at which each amount lands (also the sound cues). */
export const AMT_AT = {kick: BEAT.B + 0.2, huf: BEAT.B + 0.5, eur: BEAT.B + 1.4, usd: BEAT.B + 2.3, note: BEAT.B + 3.1};

const Line: React.FC<{k: number; label: string; size?: number; children: React.ReactNode}> = ({k, label, size = 54, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: X0, top: 830, width: 800, opacity: k}}>
      <div style={{...kick, fontSize: 24, lineHeight: 1.3, color: INK, textShadow: SHADOW}}>{label}</div>
      <div style={{marginTop: 10, ...said(size), textShadow: SHADOW, ...rise(k)}}>{children}</div>
    </div>
  ) : null;

const ROW_W = 836;
/** One currency: the amount found on the left, its ringgit value on the right, so the three rows add up to the headline. */
const Amount: React.FC<{k: number; top: number; big: string; unit: string; rm: string}> = ({k, top, big, unit, rm}) => (
  <div style={{position: 'absolute', left: X0, top, width: ROW_W, display: 'flex', alignItems: 'baseline', gap: 14, textShadow: SHADOW, ...rise(k, 10)}}>
    <span style={{...said(72), color: AMBER}}>{big}</span>
    <span style={{...said(42), color: INK}}>{unit}</span>
    <span style={{flex: 1}} />
    <span style={{...said(42), color: INK, whiteSpace: 'nowrap'}}>RM{rm} juta</span>
  </div>
);

export const Footage: React.FC<{from: number; t: number}> = ({from, t}) => {
  const s = t - from;
  const k = life(s, 0, BEAT.END, 0.35, 0.35);
  if (k <= 0) return null;
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  const amounts = life(s, BEAT.B, BEAT.C, 0.3, 0.25);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {/* the map is covered while the footage plays: without this it shows as a lighter band under the footage's lower edge */}
      <div style={{position: 'absolute', inset: 0, background: '#050505'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: STAGE_H, overflow: 'hidden', background: '#050505'}}>
        {CLIPS.map((c) => (
          <div key={c.src} style={{position: 'absolute', inset: 0, opacity: life(s, c.at, c.at + c.len, FADE, FADE)}}>
            <Sequence from={Math.round((from + c.at) * FPS)} durationInFrames={Math.round(c.len * FPS)} layout="none">
              <OffthreadVideo muted src={staticFile(`radar/hungary/${c.src}.mp4`)} trimBefore={Math.round((c.skip ?? 0) * FPS)} playbackRate={c.rate ?? 1} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: STAGE_H}} />
            </Sequence>
          </div>
        ))}
        {/* shades: the date, scope and series chip at the top; the words and the headline block below */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.8) 0px, rgba(5,5,5,0.45) 290px, rgba(5,5,5,0) 440px)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 470, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0.62) 170px, rgba(5,5,5,0.9) 360px, #050505 470px)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 640, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0.8) 120px, rgba(5,5,5,0.9) 640px)', opacity: amounts}} />
      </div>

      {/* the line names who is digging (the headline already says where the money was): NVVH is spelled out once, large */}
      <Line k={life(s, 0.25, BEAT.B, 0.35, 0.25)} label="RAKAMAN NVVH, PEJABAT YANG MENYIASAT KES INI">
        Ini pegawai <span style={{color: AMBER}}>pemulihan aset Hungary,</span> NVVH.
      </Line>

      {amounts > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: amounts}}>
          <div style={{position: 'absolute', left: X0, top: 560, width: ROW_W, display: 'flex', justifyContent: 'space-between', ...kick, fontSize: 24, color: INK, opacity: at(AMT_AT.kick)}}>
            <span>TUNAI DITEMUI, KATA NVVH</span>
            <span>NILAI RINGGIT</span>
          </div>
          <Amount k={at(AMT_AT.huf)} top={600} big={two(FOUND.huf, 1e9)} unit="bilion forint" rm={juta(RM.huf)} />
          <Amount k={at(AMT_AT.eur)} top={690} big={two(FOUND.eur, 1e6)} unit="juta euro" rm={juta(RM.eur)} />
          <Amount k={at(AMT_AT.usd)} top={780} big={two(FOUND.usd, 1e6)} unit="juta dolar AS" rm={juta(RM.usd)} />
          <div style={{position: 'absolute', left: X0, top: 886, width: 800, ...mono(24, LBL), lineHeight: 1.35, opacity: at(AMT_AT.note)}}>NILAI RINGGIT: KIRAAN PAKSI. KADAR 13 NOV, BANK NEGARA DAN BANK PUSAT HUNGARY.</div>
        </div>
      ) : null}

      {/* two speakers: NVVH paid the cash in; the count is the finance minister's own line */}
      <Line k={life(s, BEAT.C + 0.15, BEAT.END, 0.35, 0.3)} label="SELEPAS DITEMUI" size={44}>
        NVVH serah duit ini ke Perbendaharaan. <span style={{color: AMBER}}>Kata Menteri Kewangan, 12 pegawai kira 8 jam.</span>
      </Line>
    </div>
  );
};
