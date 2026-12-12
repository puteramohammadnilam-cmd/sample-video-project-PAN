// Dewan Rakyat clip for FOKUS kesseksual (3 Dis 2026): Syerleena Abdul Rashid (Bukit Bendera) winding up the select committee report, Rabu 2 Dis pagi.
// Source: PARLIMEN MALAYSIA YouTube p6gf2GrCMeE, 2:32:23.9 to 2:32:47.4, cut to public/radar/kesseksual/sy.mp4.
// Word times from tools/words.py (small) on the final clip; the year re-checked with medium (ms + en): 2019, matching FMT.
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
export const CLIP_S = 23.7;
const LEN = 23.3;
type Wd = [string, number, boolean?];
const LINES: Wd[][] = [
  [['Menurut', 0.31], ['maklumat', 0.7], ['Pejabat', 1.77], ['Ketua', 2.08], ['Pendaftar', 2.48]],
  [['Mahkamah', 3.16], ['Persekutuan', 4.1], ['kepada', 4.78], ['jawatankuasa,', 5.12]],
  [['sebanyak', 6.82], ['2,965', 7.12, true], ['kes', 9.42], ['jenayah', 9.86], ['seksual', 10.46]],
  [['terhadap', 11.1], ['kanak-kanak', 11.56], ['masih', 11.98], ['tertunggak', 12.44]],
  [['sehingga', 13.04], ['Ogos', 13.62], ['2026.', 14.26]],
  [['Ada', 16.27], ['kes', 16.4], ['yang', 16.82], ['didaftarkan', 17.08]],
  [['sejak', 18.01], ['tahun', 18.94], ['2019', 19.24, true], ['dan', 20.4], ['masih', 21.28], ['belum', 21.84], ['lagi', 22.38], ['selesai.', 22.72]],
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

/** `t` = film time, `at` = clip start. 818x460 box (16:9), zoom on the MP at her seat. */
export const ClipBeat: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = life(t, at, at + CLIP_S, 0.3, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>DEWAN RAKYAT, RABU 2 DIS</div>
      <div style={{position: 'absolute', left: 112, top: 456, width: 818, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: INK}}>Menggulung perbahasan laporan jawatankuasa pilihan khas.</div>
      <div style={{position: 'absolute', left: 112, top: 560, width: 818, height: 460, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        {/* the clip's last frame stays under the video, so the box never shows black after it ends */}
        <Img src={staticFile('radar/kesseksual/sy_end.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.35)', transformOrigin: '50% 30%'}} />
        <Sequence from={Math.round(at * FPS)} durationInFrames={Math.round(LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/kesseksual/sy.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.35)', transformOrigin: '50% 30%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs ct={t - at} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>SYERLEENA ABDUL RASHID, AP BUKIT BENDERA</div>
      </div>
      <div style={{position: 'absolute', left: 112, top: 1036, width: 818, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL}}>VIDEO: SIARAN PARLIMEN MALAYSIA, 2 DIS</div>
    </div>
  );
};
