// Dewan Rakyat clip for RADAR cukai T20 (3 Dis 2026): Liew Chin Tong, 30 Nov ~6.00 ptg (Hansard m.s. 148).
// Source: Parlimen feed via KiniTV (YouTube PTKpGtJ61Tw), section from 3:20:00, 09:36.8 to 09:51.4, cut to public/radar/cukait20/liew.mp4.
// Word times from tools/words.py on the final clip; wording checked against Hansard.
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
export const CLIP_S = 14.3;
const LEN = 13.9;
type Wd = [string, number, boolean?];
const LINES: Wd[][] = [
  [['89.53%', 0.0, true], ['daripada', 4.4], ['keseluruhan', 4.66]],
  [['cukai', 5.32], ['pendapatan', 5.7], ['individu', 6.46], ['merupakan', 7.44], ['sumbangan', 8.1]],
  [['daripada', 8.82], ['kumpulan', 9.32], ['pembayar', 9.82], ['cukai', 10.38]],
  [['berpendapatan', 10.86], ['tertinggi,', 12.02], ['iaitu', 12.94], ['T20.', 13.22, true]],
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

/** `t` = film time, `at` = clip start. 818x460 box (16:9), zoom on the minister at the rostrum. */
export const ClipBeat: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = life(t, at, at + CLIP_S, 0.3, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>DIA SEBUT SENDIRI DI DEWAN</div>
      <div style={{position: 'absolute', left: 112, top: 456, width: 818, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: INK}}>Liew Chin Tong, Timbalan Menteri Kewangan, 30 Nov.</div>
      <div style={{position: 'absolute', left: 112, top: 560, width: 818, height: 460, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        {/* the clip's last frame stays under the video, so the box never shows black after it ends */}
        <Img src={staticFile('radar/cukait20/liew_end.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)', transformOrigin: '56% 30%'}} />
        <Sequence from={Math.round(at * FPS)} durationInFrames={Math.round(LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/cukait20/liew.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)', transformOrigin: '56% 30%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs ct={t - at} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>LIEW CHIN TONG, TIMBALAN MENTERI KEWANGAN</div>
      </div>
      <div style={{position: 'absolute', left: 112, top: 1036, width: 818, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>VIDEO: SIARAN PARLIMEN VIA KINITV, 30 NOV</div>
    </div>
  );
};
