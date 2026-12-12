import React from 'react';
import {Easing, interpolate} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';

/** Shared motion + HUD pieces for the "Evidence Lab" look. Times are in whatever unit the caller passes (frames or seconds). */
export const ACCENT = BRAND.accent;
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const pop = (x: number, a: number, b: number) => interpolate(x, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
export const ease = (x: number, a: number, b: number) => interpolate(x, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
export const smooth = (x: number, a: number, b: number) => interpolate(x, [a, b], [0, 1], {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)});

/** Amber corner brackets around a box (detection frame / HUD frame). */
export const Brackets: React.FC<{x: number; y: number; w: number; h: number; size?: number; thick?: number; o?: number}> = ({x, y, w, h, size = 22, thick = 3, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    {[[true, true], [false, true], [true, false], [false, false]].map(([l, t], i) => (
      <div
        key={i}
        style={{
          position: 'absolute', width: size, height: size, borderStyle: 'solid', borderColor: ACCENT,
          left: l ? 0 : undefined, right: l ? undefined : 0, top: t ? 0 : undefined, bottom: t ? undefined : 0,
          borderLeftWidth: l ? thick : 0, borderRightWidth: l ? 0 : thick, borderTopWidth: t ? thick : 0, borderBottomWidth: t ? 0 : thick,
        }}
      />
    ))}
  </div>
);

/** Dark glass surface with a hairline amber edge. */
export const GLASS: React.CSSProperties = {
  background: 'linear-gradient(160deg, rgba(34,28,16,0.78), rgba(8,8,8,0.88))',
  border: '1px solid rgba(255,176,0,0.3)',
  boxShadow: '0 30px 80px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.07)',
};

/** Small mono label with an amber dot — panel titles and feed headers. */
export const HudLabel: React.FC<{text: string; o?: number; blink?: boolean}> = ({text, o = 1, blink = false}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, opacity: o, fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>
    <div style={{width: 10, height: 10, borderRadius: 5, background: ACCENT, opacity: blink ? 0.3 : 1}} />
    {text}
  </div>
);

export const Kicker: React.FC<{text: string; o: number}> = ({text, o}) => (
  <div style={{position: 'absolute', left: 72, top: 330, opacity: o, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid, textTransform: 'uppercase'}}>{text}</div>
);
