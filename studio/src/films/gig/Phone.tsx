import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ACCENT} from '../../components/lab/hud';

/** Generic smartphone (not any real handset or app): floats in 3D, settles, reflects on the floor. */
export const Phone: React.FC<{x: number; y: number; w: number; h: number; k: number; tilt?: number; children: React.ReactNode}> = ({x, y, w, h, k, tilt = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 2000}}>
    <div
      style={{
        position: 'absolute', inset: 0, borderRadius: 58, padding: 14, boxSizing: 'border-box',
        background: 'linear-gradient(145deg, #2a2924, #0b0b0a 55%, #1d1b16)',
        boxShadow: '0 50px 120px rgba(0,0,0,0.75), 0 0 0 2px rgba(255,176,0,0.28), inset 0 1px 0 rgba(255,255,255,0.12)',
        opacity: Math.min(1, k * 1.4),
        transform: `translateY(${(1 - k) * 160}px) rotateX(${6 + 18 * (1 - k)}deg) rotateY(${tilt - 24 * (1 - k)}deg)`,
        WebkitBoxReflect: 'below 18px linear-gradient(transparent 82%, rgba(255,255,255,0.12))',
      }}
    >
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: '#0a0a09'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', fontFamily: SANS, fontWeight: 700, fontSize: 22, color: C.ink, zIndex: 3}}>
          <span>22:41</span>
          <span style={{display: 'flex', gap: 8, alignItems: 'center'}}>
            <span style={{display: 'inline-flex', gap: 3, alignItems: 'flex-end'}}>{[8, 12, 16, 20].map((hh) => <span key={hh} style={{width: 4, height: hh, background: C.ink, borderRadius: 1}} />)}</span>
            <span style={{width: 36, height: 18, border: `2px solid ${C.ink}`, borderRadius: 5, padding: 2, boxSizing: 'border-box'}}><span style={{display: 'block', width: '70%', height: '100%', background: ACCENT, borderRadius: 2}} /></span>
          </span>
        </div>
        <div style={{position: 'absolute', left: '50%', top: 16, width: 120, height: 34, marginLeft: -60, borderRadius: 20, background: '#000', zIndex: 4}} />
        <div style={{position: 'absolute', inset: 0, paddingTop: 70}}>{children}</div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.08), transparent 35%)', pointerEvents: 'none', zIndex: 5}} />
      </div>
    </div>
  </div>
);

export const AppHeader: React.FC<{title: string; sub?: string}> = ({title, sub}) => (
  <div style={{padding: '18px 30px 12px'}}>
    {sub ? <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: C.mid, textTransform: 'uppercase'}}>{sub}</div> : null}
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink, letterSpacing: -1, marginTop: 4}}>{title}</div>
  </div>
);

/** Rounded app card that slides up. */
export const AppCard: React.FC<{k: number; children: React.ReactNode; hot?: boolean}> = ({k, children, hot}) => (
  <div style={{margin: '12px 22px 0', padding: '20px 22px', borderRadius: 24, background: hot ? 'rgba(255,176,0,0.12)' : '#151513', border: `1px solid ${hot ? 'rgba(255,176,0,0.6)' : '#262522'}`, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 40}px)`}}>{children}</div>
);
