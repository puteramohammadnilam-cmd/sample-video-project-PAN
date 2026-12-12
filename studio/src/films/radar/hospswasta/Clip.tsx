// Anwar at the KKM monthly assembly, Putrajaya, Isnin 7 Dis 2026. Footage KKM Facebook live via KiniTV (YouTube KLtOxcgtus0),
// 2:34.9 to 2:49.7, re-encoded cut to public/radar/hospswasta/anwar.mp4. Word times: tools/words.py medium on the final cut.
// Disputed words: "diawasi" heard by small, medium and large-v3 (Bernama printed "diatasi": noted in caption, subtitles follow audio);
// "munasabah" (medium "menusabah", large-v3 "himnul sabah"; Bernama printed "saksama"); "keuntungan" (medium slice pass); "kos".
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';
import {life} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const LEAD = 3.0; // the title reads over the still first frame, then the clip plays
const LEN = 14.8;
export const CLIP_S = LEAD + LEN + 0.4;
type Wd = [string, number, boolean?];
const LINES: Wd[][] = [
  [['Tetapi', 0.3], ['keuntungan', 0.62], ['berlebihan,', 0.98, true]],
  [['sehingga', 2.32], ['kos', 2.68], ['itu', 3.06], ['meningkat', 3.26], ['terlalu', 3.58], ['tinggi,', 3.86]],
  [['itu', 4.46], ['harus', 4.5], ['diawasi.', 4.74, true]],
  [['Dan', 6.12], ['saya', 6.22], ['telah', 6.4], ['minta', 6.56], ['Dr', 6.76], ['Zul', 7.18], ['terus', 7.48], ['pantau', 7.98, true]],
  [['dan', 8.56], ['mencari', 8.78], ['jalan', 9.44], ['dan', 9.92], ['kaedah', 10.16], ['yang', 10.5], ['munasabah', 10.62]],
  [['untuk', 12.28], ['mengurangkan', 12.9], ['beban', 13.52], ['pesakit.', 13.94]],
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

const VID: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.2)', transformOrigin: '46% 35%'};

/** `t` = film time, `at` = beat start. 856x482 box (16:9). */
export const ClipBeat: React.FC<{t: number; at: number}> = ({t, at}) => {
  const k = life(t, at, at + CLIP_S, 0.3, 0.3);
  if (k <= 0) return null;
  const v0 = at + LEAD;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 112, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>PERHIMPUNAN BULANAN KKM, ISNIN 7 DIS</div>
      <div style={{position: 'absolute', left: 112, top: 456, width: 856, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.12, color: INK, textWrap: 'balance'}}>Kata Anwar, kebanyakan keuntungan pergi kepada syarikat, bukan doktor.</div>
      <div style={{position: 'absolute', left: 112, top: 570, width: 856, height: 482, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        {/* first frame before the clip plays, last frame after it ends: the box never shows black */}
        <Img src={staticFile(t < v0 ? 'radar/hospswasta/anwar_start.jpg' : 'radar/hospswasta/anwar_end.jpg')} style={VID} />
        <Sequence from={Math.round(v0 * FPS)} durationInFrames={Math.round(LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/hospswasta/anwar.mp4')} style={VID} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs ct={t - v0} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>ANWAR IBRAHIM, PERDANA MENTERI</div>
      </div>
      <div style={{position: 'absolute', left: 112, top: 1066, width: 856, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL}}>
        DR ZUL: MENTERI KESIHATAN, DATUK SERI DR DZULKEFLY AHMAD
        <br />
        VIDEO: KKM (FB) MELALUI KINITV. PETIKAN ATAS: BERNAMA
      </div>
    </div>
  );
};
