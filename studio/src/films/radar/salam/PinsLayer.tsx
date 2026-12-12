import React from 'react';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import type {OverlayProps} from '../Radar';
import {LANDINGS} from './landings';
import {INK, LBL, X0, rise} from './style';

export const PIN_FIRST = 0.4; // seconds after the map beat starts: first landing lights
export const PIN_GAP = 0.4;
export const pinAt = (i: number) => PIN_FIRST + i * PIN_GAP;
const LABEL_H = 38;

/** The 10 landing pins, lit one by one on the real map; labels sit left or right of each dot, never over another label. */
export const PinsLayer: React.FC<OverlayProps & {from: number; to: number}> = ({t, proj, from, to}) => {
  const T = t - from;
  const out = 1 - prog(t, to - 0.5, to, ARRIVE);
  if (T < 0 || out <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: out}}>
      {LANDINGS.map((p, i) => {
        const k = prog(T, pinAt(i), pinAt(i) + 0.35, ARRIVE);
        if (k <= 0) return null;
        const c = proj(p.lat, p.lon);
        const ring = prog(T, pinAt(i), pinAt(i) + 0.9, ARRIVE);
        const left = p.side === 'l';
        return (
          <div key={p.name} style={{position: 'absolute', left: c.x, top: c.y + p.dy}}>
            <div style={{position: 'absolute', left: -9 - 26 * ring, top: -9 - 26 * ring, width: 18 + 52 * ring, height: 18 + 52 * ring, borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 0.8 * (1 - ring)}} />
            <div style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: '50%', background: AMBER, border: '3px solid #050505', transform: `scale(${k})`}} />
            <div
              style={{
                position: 'absolute',
                top: -LABEL_H / 2,
                height: LABEL_H,
                lineHeight: `${LABEL_H}px`,
                padding: '0 10px',
                whiteSpace: 'nowrap',
                background: 'rgba(5,5,5,0.86)',
                fontFamily: MONO,
                fontWeight: 800,
                fontSize: 24,
                letterSpacing: 1,
                color: INK,
                ...(left ? {right: 20} : {left: 20}),
                ...rise(k, 0),
                transform: `translateX(${(left ? -1 : 1) * (1 - k) * 14}px)`,
              }}
            >
              {p.name}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Screen-space counter + the no-route chip, bottom-left of the stage. */
export const MapChips: React.FC<{T: number; y: number}> = ({T, y}) => {
  const n = LANDINGS.filter((_, i) => T >= pinAt(i)).length;
  const k = prog(T, 0.2, 0.6, ARRIVE);
  const route = prog(T, pinAt(9) + 0.8, pinAt(9) + 1.3, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: y, display: 'flex', alignItems: 'baseline', gap: 14, background: 'rgba(5,5,5,0.86)', padding: '6px 16px', ...rise(k, 8)}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: AMBER, fontVariantNumeric: 'tabular-nums'}}>{n}</span>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: INK}}>STESEN PENDARATAN BAHARU</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: y + 62, padding: '5px 14px', background: 'rgba(5,5,5,0.86)', border: `2px dashed ${LBL}`, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL, ...rise(route, 8)}}>LALUAN KABEL TIDAK DINYATAKAN</div>
    </>
  );
};
