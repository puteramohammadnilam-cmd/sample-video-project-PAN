import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {MONO} from './ui';
import {shapeOf} from './emblems';
import type {OverlayProps} from './Radar';

// ORBIT "Mapped" opening (user's reference, 6 Nov 2026; memory paksi-orbit-open): the whole of Malaysia, outlined with a faint
// fill and a Jalur Gemilang chip in the strait under Johor, before the story's state lights up with a seal style 'orbit'.

/** Perlis to Tawau, below the full series tag. */
export const MY_VIEW = {lat: 6.9, lon: 109.8, alt: 11000, tilt: 0, head: 0};

const RINGS = shapeOf('Malaysia');

/** out: when the camera leaves the whole-Malaysia view; the outline fades over the next second. */
/** chipAt: where the MALAYSIA chip hangs (default in the strait under Johor); move it when the story labels Johor. */
export const MalaysiaLand: React.FC<OverlayProps & {out: number; chipAt?: [number, number]}> = ({t, proj, out, chipAt = [1.05, 103.0]}) => {
  const k = prog(t, 0.1, 0.5, ARRIVE) * (1 - prog(t, out + 0.4, out + 1.4, LEAVE));
  if (k <= 0) return null;
  const draw = prog(t, 0.15, 1.0, ARRIVE);
  const d = RINGS.map((r) => `M${r.map(([la, lo]) => {
    const p = proj(la, lo);
    return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join('L')}Z`).join('');
  const c = proj(chipAt[0], chipAt[1]);
  const chip = prog(t, 0.6, 0.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={d} fill="#fff" opacity={0.16 * draw} />
        <path d={d} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} style={{filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.6))'}} />
      </svg>
      <div style={{position: 'absolute', left: c.x - 150, width: 300, top: c.y + 6, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: chip, transform: `translateY(${(1 - chip) * 8}px)`}}>
        <Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{height: 26, border: '2px solid #fff'}} />
        <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, padding: '4px 12px'}}>MALAYSIA</div>
      </div>
    </div>
  );
};
