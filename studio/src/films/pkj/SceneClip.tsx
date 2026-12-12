import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {CLIP} from './data';
import {Src, env, rise} from './ui';

// Flip to true once public/pkj/clip.mp4 exists. Until then a dark placeholder fills the same box.
export const HAS_CLIP = true;
/** Karaoke timings (s after the line start), Whisper medium on public/pkj/clip.mp4 via tools/words.py, 19 Nov 2026 ("sedih" heard as "sendiri", "KJ" as "PKJ"). */
export const WORDS: {w: string; s: number}[] = [
  {w: 'Setiap', s: 0.0}, {w: 'Bangsa', s: 0.3}, {w: 'Johor', s: 0.66}, {w: 'juga', s: 1.0}, {w: 'mengimpikan', s: 1.5},
  {w: 'untuk', s: 2.64}, {w: 'memiliki', s: 3.28}, {w: 'rumah', s: 4.34}, {w: 'sendiri.', s: 4.72}, {w: 'PKJ,', s: 5.28},
  {w: 'bantuan', s: 5.9}, {w: 'beli', s: 6.26}, {w: 'rumah', s: 6.58}, {w: 'pertama', s: 6.94}, {w: 'sebanyak', s: 7.48}, {w: 'RM5,000.', s: 8.2},
];
const END_ALL = 9.3;

const BOX = {left: 64, w: 850};
const VID_TOP = 295;
const VID_H = 440;
const CAP_TOP = 760;
const DOC_LABEL_TOP = 940;
const DOC_TOP = 985;
const DOC_H = 420;
const PAGE = {file: 'pkj/slide147.png', ratio: 1};
// highlighter bands on slide 147 (fractions of the page): the two bullets, swept at lt (s after line start)
const MARKS = [
  {x0: 0.108, x1: 0.418, cy: 0.7857, from: 6.0, to: 8.4}, // RM5,000 secara one-off
  {x0: 0.108, x1: 0.512, cy: 0.8214, from: 8.5, to: 9.8}, // Memanfaatkan 15,000 penerima
];
const MARK_H = 0.036;

const wordEnd = (i: number): number => (i + 1 < WORDS.length ? WORDS[i + 1].s : END_ALL);

const Karaoke: React.FC<{lt: number}> = ({lt}) => (
  <div style={{position: 'absolute', left: BOX.left, top: CAP_TOP, width: BOX.w, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '54px', letterSpacing: -0.7}}>
    {WORDS.map((x, i) => {
      const on = lt >= x.s;
      const cur = on && lt < wordEnd(i);
      return (
        <span key={i} style={{color: cur ? BRAND.accent : on ? C.ink : '#5f5b53'}}>
          {x.w}
          {i < WORDS.length - 1 ? ' ' : ''}
        </span>
      );
    })}
  </div>
);

const Video: React.FC<{a: number}> = ({a}) => {
  const {fps} = useVideoConfig();
  if (!HAS_CLIP) return null;
  return (
    <Sequence from={Math.round(a * fps)} layout="none">
      <OffthreadVideo src={staticFile(CLIP.file)} startFrom={0} muted={false} style={{position: 'absolute', left: 0, top: 0, width: BOX.w, height: VID_H, objectFit: 'cover'}} />
    </Sequence>
  );
};

const DocZoom: React.FC<{lt: number; o: number}> = ({lt, o}) => {
  const w = BOX.w;
  const h = w / PAGE.ratio;
  // slow push onto the RM75 JUTA headline, then glide down to the two bullets
  const p1 = prog(lt, 0.2, 4.6, CAMERA);
  const p2 = prog(lt, 4.6, 8.0, CAMERA);
  const z = 1.15 + 0.1 * p1 + 0.25 * p2;
  const cx = 0.35;
  const cy = 0.58 + 0.2 * p2 + 0.01 * p1;
  const tx = Math.min(0, Math.max(w - w * z, (0.5 - cx * z) * w));
  const ty = Math.min(0, Math.max(DOC_H - h * z, DOC_H / 2 - cy * z * h));
  return (
    <div style={{position: 'absolute', left: BOX.left, top: DOC_TOP, width: w, height: DOC_H, overflow: 'hidden', background: '#ece6d8', opacity: o, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
        <Img src={staticFile(PAGE.file)} style={{width: w, height: h}} />
        {MARKS.map((m, i) => {
          const k = prog(lt, m.from, m.to);
          return <div key={i} style={{position: 'absolute', left: m.x0 * w, top: (m.cy - MARK_H / 2) * h, height: MARK_H * h, width: (m.x1 - m.x0) * w * k, background: 'rgba(255,176,0,0.45)', mixBlendMode: 'multiply'}} />;
        })}
      </div>
    </div>
  );
};

export const ClipScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const vIn = rise(t, a, 0.5);
  const drift = prog(lt, 0, 9);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: BOX.left, top: VID_TOP, width: BOX.w, height: VID_H, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: vIn}}>
        {!HAS_CLIP ? <div style={{position: 'absolute', inset: -40, background: `radial-gradient(ellipse at ${35 + drift * 30}% 40%, #26241f 0%, #0c0c0b 70%)`}} /> : null}
        <Video a={a} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: 'linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))'}} />
        <div style={{position: 'absolute', left: 0, bottom: 22, opacity: rise(t, a + 0.5), transform: `translateX(${(1 - rise(t, a + 0.5)) * -30}px)`, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.7)'}}>{CLIP.kicker}</div>
      </div>
      <Karaoke lt={lt} />
      <div style={{position: 'absolute', left: BOX.left, top: DOC_LABEL_TOP, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid, opacity: rise(t, a + 0.3)}}>{CLIP.doc + ' 147'}</div>
      <DocZoom lt={lt} o={rise(t, a + 0.3, 0.6)} />
      <Src text={CLIP.src} top={DOC_TOP + DOC_H + 30} o={rise(t, a + 0.8)} />
    </div>
  );
};
