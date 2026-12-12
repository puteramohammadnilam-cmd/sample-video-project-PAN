import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {Chip, FloatScreen} from '../../components/lab/FloatScreen';
import {Led, ledWidth} from './Led';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** LED scoreboard housing: dark panel, bezel, small header row. */
export const Board: React.FC<{k: number; top: number; head: string; children: React.ReactNode; width?: number}> = ({k, top, head, children, width = W - 144}) => (
  <div style={{position: 'absolute', left: (W - width) / 2, top, width, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, background: 'linear-gradient(180deg, #0d0c0a, #070706)', border: '2px solid #2a261c', boxShadow: '0 30px 80px rgba(0,0,0,0.7), inset 0 0 0 6px #0a0907', padding: '22px 26px 26px', boxSizing: 'border-box'}}>
    <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: C.mid, textTransform: 'uppercase', marginBottom: 16, display: 'flex', justifyContent: 'space-between'}}>
      <span>{head}</span>
      <span style={{color: ACCENT}}>● LIVE</span>
    </div>
    {children}
  </div>
);

// ---------- L01: cold open — empty stadium at night, lights come on, the scoreboard counts the estimate ----------
export const COUNT = {start: 2.0, end: 5.0} as const;
const fmt = (n: number) => `RM${Math.round(n).toLocaleString('en-US')}`;
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const n = 700_000_000 * interpolate(t, [COUNT.start, COUNT.end], [0, 1], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const text = fmt(n).padStart(13, ' ');
  const pitch = Math.floor((W - 144 - 52) / (13 * 6 - 1));
  return (
    <AbsoluteFill>
      <Kicker text="Sukan SEA 2027 · 18–29 Sep · Malaysia tuan rumah" o={ease(t, 0.1, 0.5)} />
      <Board k={ease(t, 1.2, 1.7)} top={420} head="Anggaran kos anjuran">
        <div style={{width: ledWidth('RM700,000,000', pitch)}}>
          <Led text={text} pitch={pitch} on={interpolate(t, [1.4, 1.8], [0, 1], clamp)} />
        </div>
      </Board>
      <div style={{position: 'absolute', left: 72, top: 640, fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', opacity: ease(t, COUNT.end, COUNT.end + 0.4)}}>Hannah Yeoh, Dewan Rakyat · 22 Okt 2024</div>
    </AbsoluteFill>
  );
};

// ---------- L03: Budget 2027 speech, 9 Okt 2026 (Anwar Ibrahim's official YouTube channel, x6WwKWo0Lr8) ----------
// Cut in silences; words re-timed on the final file (Whisper medium, checked against the auto captions: "sukan si" = Sukan SEA).
const ZOOM = {s: 1.5, ox: '65%', oy: '20%'}; // keeps the broadcaster watermark (left) out
export const RM240_AT = 0.7;
const SUBS: Sub[][] = [
  [['Peruntukan', 0.25], ['RM240', RM240_AT, true], ['juta', 1.6, true], ['disediakan', 1.98]],
  [['untuk', 2.86], ['tujuan', 3.2], ['persiapan', 3.88, true]],
  [['Sukan', 4.9, true], ['SEA', 5.12, true], ['dan', 5.92], ['Sukan', 6.1], ['Para', 6.46], ['ASEAN.', 6.76]],
];
export const ClipBajet: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Pembentangan Belanjawan 2027" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Anwar Ibrahim, 9 Okt 2026:" />
      <FloatScreen id={id} segs={[{file: 'seagames/clips/pm_rm240.mp4', src: 0, dur: 7.5, tc: 6315.5, zoom: ZOOM}]} chunks={SUBS} label="Dewan Rakyat · 9 Okt 2026" credit="Video: saluran YouTube rasmi Anwar Ibrahim" />
    </AbsoluteFill>
  );
};
