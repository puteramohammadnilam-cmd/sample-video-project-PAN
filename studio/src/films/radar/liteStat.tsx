// RADAR LITE second beat (Fable v3, 7 Dis 2026: "nothing new after ~9 s"): one stat stamped beside a pin mid-story.
// value [from, to] rolls the number (e.g. 51 -> 133 mangsa); a string stamps as is (e.g. '2015–2018').
import React from 'react';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import type {OverlayProps} from './Radar';
import {AMBER, MONO} from './ui';

export type LiteStatSpec = {lat: number; lon: number; at: number; to: number; label: string; value: string | [number, number]; unit?: string; dx?: number; dy?: number};

const ROLL_S = 1.4; // the number rolls over this long once the box has landed

export const liteStat = (spec: LiteStatSpec): React.FC<OverlayProps> => {
  const LiteStat: React.FC<OverlayProps> = ({t, proj, cover}) => {
    const k = prog(t, spec.at, spec.at + 0.45, STAMP) * (1 - prog(t, spec.to - 0.3, spec.to)) * (1 - cover);
    const p = proj(spec.lat, spec.lon);
    if (k <= 0 || !p.visible) return null;
    const v = spec.value;
    const shown = typeof v === 'string' ? v : String(Math.round(v[0] + (v[1] - v[0]) * prog(t, spec.at + 0.5, spec.at + 0.5 + ROLL_S, CAMERA)));
    return (
      <div style={{position: 'absolute', left: p.x + (spec.dx ?? 110), top: p.y + (spec.dy ?? 34), transform: `scale(${0.6 + 0.4 * k})`, transformOrigin: 'top left', opacity: Math.min(1, k * 1.6)}}>
        <div style={{background: 'rgba(5,5,5,0.82)', borderLeft: `8px solid ${AMBER}`, padding: '8px 18px 10px 16px', boxShadow: '0 14px 40px rgba(0,0,0,0.55)'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: C.ink, opacity: prog(t, spec.at + 0.2, spec.at + 0.6, ARRIVE)}}>{spec.label}</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1.05, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{shown}</span>
            {spec.unit ? <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: AMBER}}>{spec.unit}</span> : null}
          </div>
        </div>
      </div>
    );
  };
  return LiteStat;
};
