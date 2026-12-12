import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../lib/theme';
import {SANS} from '../lib/fonts';

/**
 * PAKSI mark: an axis (stem) with two offset arms. Point-symmetric, so it reads the same after a 180° turn.
 * Grid: 14 × 18 units. Stem 4 × 18 at x 5. Arms 5 × 3: left at y 4, right at y 11 (4 units in from each end).
 */
export const MARK = {w: 14, h: 18, stemX: 5, stemW: 4, armW: 5, armH: 3, armLY: 4, armRY: 11} as const;
const SEAM = 0.5;

type MarkProps = {
  height: number;
  color?: string;
  accent?: string; // optional per-film accent on the right arm
  stem?: number; // 0..1 grow from centre (animation)
  armL?: number; // 0..1 extend out of the stem
  armR?: number;
};

export const PaksiMark: React.FC<MarkProps> = ({height, color = C.ink, accent, stem = 1, armL = 1, armR = 1}) => {
  const m = MARK;
  const stemH = m.h * stem;
  return (
    <svg height={height} width={(height * m.w) / m.h} viewBox={`0 0 ${m.w} ${m.h}`} style={{display: 'block', overflow: 'visible'}}>
      <rect x={m.stemX} y={(m.h - stemH) / 2} width={m.stemW} height={stemH} fill={color} />
      {/* arms tuck SEAM units into the stem so anti-aliasing never shows a hairline between them */}
      <rect x={m.stemX - m.armW * armL} y={m.armLY} width={m.armW * armL + SEAM} height={m.armH} fill={color} opacity={armL > 0 ? 1 : 0} />
      <rect x={m.stemX + m.stemW - SEAM} y={m.armRY} width={m.armW * armR + SEAM} height={m.armH} fill={accent ?? color} opacity={armR > 0 ? 1 : 0} />
    </svg>
  );
};

// Lockup proportions measured from the approved concept: cap height ≈ 0.7 × mark height, gap ≈ 0.2 × mark height.
const CAP_RATIO = 0.7;
const INTER_TIGHT_CAP = 0.727; // cap height / em for Inter Tight
const GAP_RATIO = 0.2;

type LockupProps = {height: number; color?: string; accent?: string; letters?: number[]; turn?: number; withWordmark?: boolean};

/** Mark + PAKSI wordmark. `letters` = per-letter reveal 0..1 (animation); default fully shown. */
export const PaksiLockup: React.FC<LockupProps & Omit<MarkProps, 'height' | 'color' | 'accent'>> = ({height, color = C.ink, accent, letters, turn = 0, withWordmark = true, ...anim}) => {
  const fontSize = (height * CAP_RATIO) / INTER_TIGHT_CAP;
  const mark = (
    <div style={{transform: `rotate(${turn}deg)`}}>
      <PaksiMark height={height} color={color} accent={accent} {...anim} />
    </div>
  );
  if (!withWordmark) return mark;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: height * GAP_RATIO}}>
      {mark}
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize, lineHeight: 1, letterSpacing: -0.01 * fontSize, color, display: 'flex', overflow: 'hidden', paddingBottom: fontSize * 0.04}}>
        {'PAKSI'.split('').map((ch, i) => {
          const k = letters?.[i] ?? 1;
          return (
            <span key={i} style={{display: 'inline-block', opacity: k, transform: `translateY(${(1 - k) * 0.6 * fontSize}px)`}}>
              {ch}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const prog = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** ~1.2 s intro sting: stem grows, arms slide out, wordmark rises letter by letter, mark turns 180° (lands identical). */
export const PaksiSting: React.FC<{height: number; color?: string; accent?: string; withWordmark?: boolean}> = ({height, color = C.ink, accent, withWordmark = true}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = (sec: number) => sec * fps;
  const stem = prog(frame, 0, s(0.35));
  const armL = prog(frame, s(0.2), s(0.55));
  const armR = prog(frame, s(0.3), s(0.65));
  const turn = 180 * prog(frame, s(0.55), s(1.15));
  const letters = [0, 1, 2, 3, 4].map((i) => prog(frame, s(0.5 + i * 0.06), s(0.85 + i * 0.06)));
  return <PaksiLockup height={height} color={color} accent={accent} withWordmark={withWordmark} stem={stem} armL={armL} armR={armR} turn={turn} letters={letters} />;
};
