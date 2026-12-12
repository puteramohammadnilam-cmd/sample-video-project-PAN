// Official presser clip for FOKUS SPM bocor (3 Dis 2026): Pengarah Peperiksaan Ab Aziz Mamat, IPK Perak, Rabu 2 Dis.
// Source: Astro AWANI livestream (YouTube 6P__CYYHKZM) 09:31.7 to 09:47.1, cut to public/radar/spmbocor2/aziz.mp4.
// Word times from tools/words.py on the final clip; Whisper heard "428/420"; LP's figure is 420,828 (also Kosmo/Bernama).
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
export const CLIP_S = 15.6;
const LEN = 15.1;
type Wd = [string, number, boolean?];
const LINES: Wd[][] = [
  [['Pengkhianatan', 0.17, true], ['ini', 0.88], ['merupakan', 1.66], ['satu', 2.76], ['perkara', 3.38]],
  [['yang', 4.16], ['memberi', 4.42], ['kesan', 4.88], ['yang', 5.66], ['sangat', 5.96], ['serius', 6.36, true]],
  [['kepada', 7.56], ['420,828', 8.26, true], ['orang', 12.76], ['calon', 13.2], ['SPM', 14.01, true]],
];
const Subs: React.FC<{ct: number}> = ({ct}) => {
  const line = LINES.filter((l) => ct >= l[0][1] - 0.08).pop();
  if (!line) return null;
  return (
    <>
      {line.map(([w, at, hl], i) => (
        <span key={w + at} style={{opacity: ct >= at - 0.05 ? 1 : 0.55, color: hl && ct >= at - 0.05 ? AMBER : INK}}>
          {w}
          {i < line.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};

/** `t` = film time, `at` = clip start. 818x460 box (16:9), face zoom on the speaker in the middle seat. */
export const ClipBeat: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = life(t, at, at + CLIP_S, 0.3, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>LEMBAGA PEPERIKSAAN MINTA MAAF</div>
      <div style={{position: 'absolute', left: 112, top: 456, width: 818, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: INK}}>Pengarah Peperiksaan di sidang media bersama polis, Ipoh.</div>
      <div style={{position: 'absolute', left: 112, top: 560, width: 818, height: 460, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        <Sequence from={Math.round(at * FPS)} durationInFrames={Math.round(LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/spmbocor2/aziz.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.45)', transformOrigin: '52% 40%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs ct={t - at} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>AB AZIZ MAMAT, PENGARAH PEPERIKSAAN</div>
      </div>
      <div style={{position: 'absolute', left: 112, top: 1036, width: 818, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>VIDEO: ASTRO AWANI, SIDANG MEDIA IPK PERAK, 2 DIS</div>
    </div>
  );
};
