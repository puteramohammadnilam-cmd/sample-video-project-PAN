import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {RAIL} from './data';
import {Kicker, Src, env, rise} from '../pa/ui';
import {Key, Bar, DocWindow} from '../sabah900/Doc';
import {AGC_FILE, useAgc} from './Agc';

// Short rail: three dated stops on a vertical rail. The 1976 stop carries the AGC page (push-in on s.15(1)); until the PNG exists a labelled plate holds the slot.
const TOP = 340;
const STARTS = [0.1, 2.8, 8.4];
const Y = [0, 250, 780];
const RAIL_X = 84;
const PLATE_H = 250;
const PW = 760;
const PATH: Key[] = [{s: 0, cx: 0.5, cy: 0.3, z: 1.0}, {s: 1.0, cx: 0.5, cy: 0.6, z: 1.35}];
/** Marked band over the s.15(1) wording, as fractions of the page crop; tune once the real PNG is on disk. */
const MARK: Bar[] = [{x0: 0.02, x1: 0.98, y: 0.9, band: 0.8, at: 1.6}];

export const RailScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const agc = useAgc();
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const railK = prog(lt, 0.2, 9.2, (x) => x);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={RAIL.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: RAIL_X - 2, top: TOP + 24, width: 4, height: (Y[2]) * railK, background: C.mid}} />
      {RAIL.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, STARTS[i], STARTS[i] + 0.5));
        const hot = i === 2;
        return (
          <div key={r.d} style={{position: 'absolute', left: 0, top: TOP + Y[i], width: 940, opacity: k, transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{position: 'absolute', left: RAIL_X - 15, top: 12, width: 30, height: 30, boxSizing: 'border-box', borderRadius: 15, border: `4px solid ${hot ? BRAND.accent : C.ink}`, background: hot ? BRAND.accent : C.ink}} />
            <div style={{position: 'absolute', left: 140, top: 0, width: 774}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 4, color: hot ? BRAND.accent : '#d6d0c4'}}>{r.d}</div>
              <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '53px', letterSpacing: -0.8, color: C.ink}}>{r.t}</div>
              {i === 1 ? (
                <div style={{position: 'relative', marginTop: 16, width: PW, height: PLATE_H}}>
                  {agc.ratio ? (
                    <DocWindow file={AGC_FILE} ratio={agc.ratio} left={0} top={0} w={PW} h={PLATE_H} bg="#ffffff" lt={Math.max(0, lt - 4.0)} path={PATH} bars={MARK} o={rise(lt, 4.0, 0.4)} />
                  ) : (
                    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PLATE_H, boxSizing: 'border-box', background: '#ece6d8', border: `2px solid ${C.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 4, color: '#2b2a27', opacity: rise(lt, 4.0, 0.4)}}>{RAIL.plate}</div>
                  )}
                </div>
              ) : null}
              <div style={{marginTop: 10, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: '#d6d0c4'}}>{r.s}</div>
            </div>
          </div>
        );
      })}
      <Src text={RAIL.src} top={1500} o={rise(t, a + 0.6)} />
    </div>
  );
};
