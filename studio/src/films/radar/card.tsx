import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, PAPER, decode, ramp} from './ui';

// Pieces printed on the RADAR torn-paper evidence card, plus shared helpers for stories.

export const WORLD = {tex: 'world.jpg', box: [-180, -90, 180, 90] as [number, number, number, number]};
export const SEASIA: [number, number, number, number] = [94, -8, 126, 14];
export const ASIA: [number, number, number, number] = [30, -15, 150, 55];

/** Region lights up with a short flicker at `at`, holds, then clears before the loop restarts. */
export const light = (at = 0.55, offAt = 15.0) => (t: number) => (t > at && t < at + 0.25 && Math.floor(t * 30) % 2 ? 0.35 : ramp(t, at, at + 0.6)) * (1 - ramp(t, offAt, offAt + 0.8));

export const Head: React.FC<{title: string; tag: string; t: number; frame: number}> = ({title, tag, t, frame}) => (
  <div style={{position: 'absolute', left: 64, top: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
    <div style={{fontSize: 72, fontWeight: 800, color: PAPER.ink, letterSpacing: -2}}>{decode(title, ramp(t, 0.1, 0.6), frame, 51)}</div>
    <div style={{background: PAPER.ink, color: AMBER, fontSize: 20, fontWeight: 800, letterSpacing: 2, padding: '6px 12px'}}>{tag}</div>
  </div>
);
export const Row: React.FC<{y: number; k: number; left: React.ReactNode; children: React.ReactNode}> = ({y, k, left, children}) => (
  <div style={{position: 'absolute', left: 64, right: 64, top: y, display: 'flex', gap: 24, opacity: k, transform: `translateX(${(1 - k) * -30}px)`}}>
    <div style={{width: 190, flexShrink: 0, fontSize: 28, fontWeight: 800, color: PAPER.ink, lineHeight: 1.2}}>{left}</div>
    <div style={{flex: 1, fontSize: 30, color: PAPER.ink, lineHeight: 1.25}}>{children}</div>
  </div>
);
export const Band: React.FC<{k: number; big: string; small: string}> = ({k, big, small}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '34px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>
    <div style={{fontSize: 64, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>{big}</div>
    <div style={{fontSize: 24, color: C.ink, marginTop: 14}}>{small}</div>
  </div>
);
export const Rule: React.FC = () => <div style={{position: 'absolute', left: 64, right: 64, top: 168, height: 3, background: PAPER.ink}} />;

