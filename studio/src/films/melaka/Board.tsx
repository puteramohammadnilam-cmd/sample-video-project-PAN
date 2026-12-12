import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, H, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ACCENT, ease} from '../../components/lab/hud';
import {Bloc, SEATS, Seat} from './seats';

// Neutral bloc encoding: no party colours or logos, so no bloc looks "ours". Amber is reserved for what we point at.
export const BLOC_FILL: Record<Bloc, React.CSSProperties> = {
  BN: {background: '#E8E6DE', color: C.bg, border: '2px solid #E8E6DE'},
  PH: {background: 'repeating-linear-gradient(45deg, #8C8C88 0 7px, #55554f 7px 14px)', color: C.ink, border: '2px solid #8C8C88'},
  PN: {background: 'rgba(5,5,5,0.6)', color: C.ink, border: `3px dashed ${C.ink}`},
};
export const BlocSwatch: React.FC<{bloc: Bloc; size?: number}> = ({bloc, size = 22}) => (
  <span style={{display: 'inline-block', width: size, height: size, boxSizing: 'border-box', verticalAlign: 'middle', ...BLOC_FILL[bloc]}} />
);
export const Legend: React.FC<{top: number; o: number; note?: string}> = ({top, o, note}) => (
  <div style={{position: 'absolute', left: 72, top, width: W - 144, opacity: o, fontFamily: MONO, fontSize: 18, color: C.ink, textTransform: 'uppercase'}}>
    <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
      {(['BN', 'PH', 'PN'] as Bloc[]).map((b) => (
        <span key={b} style={{display: 'flex', gap: 10, alignItems: 'center'}}><BlocSwatch bloc={b} />{b}</span>
      ))}
    </div>
    {note ? <div style={{fontSize: 14, color: C.mid, marginTop: 8}}>{note}</div> : null}
  </div>
);

const PITCH = 122;
const TILE = 112;
const X0 = (W - (7 * PITCH - 10)) / 2;

/**
 * The 28 seats on a tilted board. Tiles drop in at dropAt[i]; after `reveal` they show the 2021 winner's pattern.
 * `ring(seat)` 0..1 draws an amber outline (claims, disputes).
 */
export const SeatBoard: React.FC<{t: number; top: number; drop: (i: number) => number; reveal?: number; ring?: (s: Seat) => number; tilt?: number}> = ({t, top, drop, reveal = Infinity, ring, tilt = 32}) => {
  const shown = Number.isFinite(reveal) ? ease(t, reveal, reveal + 0.5) : 0;
  return (
    <div style={{position: 'absolute', left: 0, top, width: W, height: 6 * PITCH, perspective: 1700, perspectiveOrigin: '50% 0%'}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${tilt}deg)`, transformOrigin: '50% 0%'}}>
        {SEATS.map((s, i) => {
          const k = ease(t, drop(i), drop(i) + 0.35);
          if (k <= 0) return null;
          const r = ring ? ring(s) : 0;
          const style = shown > 0.5 ? BLOC_FILL[s.won2021] : {background: '#1a1a18', color: C.ink, border: `2px solid ${C.dim}`};
          return (
            <div key={s.code} style={{position: 'absolute', left: X0 + s.col * PITCH, top: s.row * PITCH, width: TILE, height: TILE, boxSizing: 'border-box', padding: '8px 9px', opacity: k, transform: `translateZ(${(1 - k) * 260}px) rotateY(${shown > 0 && shown < 1 ? 180 * (1 - shown) : 0}deg)`, boxShadow: r > 0 ? `0 0 0 ${4 * r}px ${ACCENT}, 0 0 ${30 * r}px rgba(255,176,0,0.6)` : '0 14px 24px rgba(0,0,0,0.55)', ...style}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 17}}>{s.code}</div>
              <div style={{fontFamily: MONO, fontSize: 12, lineHeight: 1.15, marginTop: 6, textTransform: 'uppercase', opacity: 0.85}}>{s.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Backdrop: a dark strategy table — perspective floor grid with a slow amber light sweeping across it. */
export const WarRoom: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const horizon = 760;
  const vx = W / 2;
  const sweep = 0.5 + 0.45 * Math.sin(t * 0.18);
  const scroll = (t * 18) % 80;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #11100c, #050505 70%)', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 25}, (_, i) => {
          const x = -1400 + i * 160;
          return <line key={`v${i}`} x1={vx + (x - vx) * 0.08} y1={horizon} x2={x} y2={H} stroke="#2a2618" strokeWidth={1.5} />;
        })}
        {Array.from({length: 16}, (_, i) => {
          const d = i * 80 + scroll;
          const y = horizon + (H - horizon) * Math.pow(d / 1280, 2);
          return y > horizon && y < H ? <line key={`h${i}`} x1={0} y1={y} x2={W} y2={y} stroke="#2a2618" strokeWidth={1.2} opacity={0.4 + 0.6 * (y - horizon) / (H - horizon)} /> : null;
        })}
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 30% at ${sweep * 100}% 78%, rgba(255,176,0,0.10), transparent 70%)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.2) 45%, rgba(5,5,5,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};
