import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';

/**
 * IG carousel kit (22 Nov 2026): 1080x1350 slides, one motion per slide, then a readable hold.
 * Headline static from frame 0; motion below it ends by ~2.6 s; each slide runs long enough to read
 * at ~3 words/s before the loop restarts (Fable, 22 Nov 2026).
 */
export const IG = {w: 1080, h: 1350, fps: 30, pad: 80, mid: '#A3A39D'} as const;
export const AMBER = BRAND.accent;

export const useT = (): number => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

/** rise + fade in at `at` seconds */
export const Rise: React.FC<{at: number; dy?: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, dy = 34, dur = 0.7, children, style}) => {
  const k = prog(useT(), at, at + dur, ARRIVE);
  return <div style={{opacity: k, transform: `translateY(${(1 - k) * dy}px)`, ...style}}>{children}</div>;
};

/** slide in from the left at `at` */
export const Slide: React.FC<{at: number; dx?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, dx = -40, children, style}) => {
  const k = prog(useT(), at, at + 0.6, ARRIVE);
  return <div style={{opacity: k, transform: `translateX(${(1 - k) * dx}px)`, ...style}}>{children}</div>;
};

/** stamp: scale down from 1.25 with overshoot */
export const Stamp: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const t = useT();
  const k = prog(t, at, at + 0.45, STAMP);
  const o = prog(t, at, at + 0.12);
  return <div style={{opacity: o, transform: `scale(${1.25 - 0.25 * k})`, transformOrigin: 'left center', ...style}}>{children}</div>;
};

/** left-to-right wipe reveal */
export const Wipe: React.FC<{at: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, dur = 0.6, children, style}) => {
  const k = prog(useT(), at, at + dur, CAMERA);
  return <div style={{clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, ...style}}>{children}</div>;
};

// Kick and H2 are static: frame 0 already shows the headline (IG grid cover, cold-served slides).
export const Kick: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div>
    <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: AMBER, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{width: 6, height: 26, background: AMBER, display: 'inline-block'}} />
      {children}
    </div>
  </div>
);

export const H2: React.FC<{lines: React.ReactNode[]; size?: number}> = ({lines, size = 76}) => (
  <div style={{marginTop: 20}}>
    {lines.map((l, i) => (
      <div key={i} style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -2, wordSpacing: '0.08em', color: C.ink}}>{l}</div>
    ))}
  </div>
);

export const Src: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, lineHeight: 1.45, ...style}}>{children}</div>
);

/** logo + slide counter, static so the eye has an anchor while the content moves */
export const Chrome: React.FC<{n: number; total: number; swipe?: boolean}> = ({n, total, swipe = true}) => {
  const t = useT();
  const nudge = t > 3.5 ? Math.max(0, Math.sin((t - 3.5) * 3.2)) * 10 : 0;
  return (
    <>
      <div style={{position: 'absolute', top: 56, left: IG.pad, right: IG.pad, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 5}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: -1, color: C.ink}}>
          PAKS<span style={{color: AMBER}}>I</span>
        </div>
        <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid}}>{n}/{total}</div>
      </div>
      {swipe ? (
        <div style={{position: 'absolute', right: IG.pad, bottom: 56, fontFamily: MONO, fontSize: 26, color: AMBER, zIndex: 5, opacity: prog(t, 2.0, 2.6), transform: `translateX(${nudge}px)`}}>Leret →</div>
      ) : null}
    </>
  );
};

export const Page: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: C.bg, color: C.ink, fontFamily: SANS, overflow: 'hidden'}}>{children}</AbsoluteFill>
);

export const Body: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => (
  <Rise at={at} dy={20}>
    <p style={{margin: 0, fontFamily: SANS, fontSize: 42, lineHeight: 1.28, fontWeight: 500, ...style}}>{children}</p>
  </Rise>
);
