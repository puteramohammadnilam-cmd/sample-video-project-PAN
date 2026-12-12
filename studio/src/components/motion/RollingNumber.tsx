import React from 'react';
import {BRAND} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {DirBlur} from './DirBlur';

/**
 * A number that rolls to its new value like an odometer (the same object changes, it is not replaced).
 * `value` is continuous: animate it with the house easing, e.g. 6 - 6 * prog(t, a, b, CAMERA).
 * Odometer carry: the lowest wheel turns continuously, a higher wheel moves only while every lower wheel passes 9 -> 0,
 * so static values show whole digits. `blur` (px, vertical) comes from blurFor(speedOf(...)).
 */
export const RollingNumber: React.FC<{value: number; digits: number; decimals?: number; size: number; color?: string; blur?: number}> = ({value, digits, decimals = 0, size, color = BRAND.accent, blur = 0}) => {
  const scaled = Math.max(0, value) * 10 ** decimals;
  const places = Array.from({length: digits + decimals}, (_, i) => digits + decimals - 1 - i); // most significant first
  const lead = Math.floor(Math.max(0, value)).toString().length; // hide leading zeros
  return (
    <DirBlur y={blur} style={{display: 'inline-flex', alignItems: 'flex-start'}}>
      {places.map((p, i) => {
        const unit = 10 ** p;
        const wheel = (Math.floor(scaled / unit) % 10) + Math.max(0, (scaled % unit) - (unit - 1));
        const isInt = p >= decimals;
        const hidden = isInt && p - decimals >= lead && p - decimals > 0;
        return (
          <React.Fragment key={p}>
            {i === digits && decimals > 0 ? <span style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color}}>.</span> : null}
            {hidden ? null : (
              <div style={{height: size, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 14%, black 86%, transparent)'}}>
                <div style={{transform: `translateY(${-wheel * size}px)`}}>
                  {Array.from({length: 11}, (_, d) => (
                    <div key={d} style={{height: size, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.024, color}}>{d % 10}</div>
                  ))}
                </div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </DirBlur>
  );
};
