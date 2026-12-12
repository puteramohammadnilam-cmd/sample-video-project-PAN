import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {H, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ShipOutline} from './Records';

/** "Shipyard blueprint" stage: drafting grid, a huge faint hull drawing with dimension lines, a slow sonar sweep. */
export const Blueprint: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const drift = (t * 6) % 150;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 40%, #0b0d10, #050505 70%)'}}>
      <AbsoluteFill
        style={{
          backgroundImage: [
            'linear-gradient(rgba(255,176,0,0.07) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(255,176,0,0.07) 1px, transparent 1px)',
            'linear-gradient(rgba(255,176,0,0.025) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(255,176,0,0.025) 1px, transparent 1px)',
          ].join(', '),
          backgroundSize: '150px 150px, 150px 150px, 30px 30px, 30px 30px',
          backgroundPosition: `${drift}px ${drift * 0.4}px`,
        }}
      />
      <div style={{position: 'absolute', left: -120, top: H - 520, opacity: 0.09}}>
        <ShipOutline w={W + 240} color="#FFB000" />
      </div>
      <div style={{position: 'absolute', left: 40, top: H - 140, width: W - 80, height: 1, background: 'rgba(255,176,0,0.25)'}} />
      <div style={{position: 'absolute', left: 40, top: H - 130, width: W - 80, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 14, color: 'rgba(255,176,0,0.35)'}}>
        <span>LCS · KELAS MAHARAJA LELA</span>
        <span>LUKISAN ILUSTRASI</span>
      </div>
      <div style={{position: 'absolute', right: -380, bottom: 240, width: 760, height: 760, borderRadius: '50%', border: '1px solid rgba(255,176,0,0.12)', background: `conic-gradient(from ${t * 50}deg, rgba(255,176,0,0.12), transparent 25%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 45%, transparent 45%, rgba(5,5,5,0.85) 100%)'}} />
    </AbsoluteFill>
  );
};
