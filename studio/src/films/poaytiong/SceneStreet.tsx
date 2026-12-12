import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {STREET} from './data';
import {Dial} from './Dial';
import {Kicker, Src, env, rise} from '../pa/ui';

// HERO: the Friday dial plus six shopfronts. Each tile arrives, closed ones drop a shutter; at 2.30 every shutter rises.
const TILE_W = 410;
const TILE_H = 270;
const GAPX = 30;
const GAPY = 28;
const TOP = 596;
const T0 = [0.8, 2.4, 4.0, 5.6, 7.2, 8.8]; // last tile lands ~9.3, shutters rise at 12.0: BUKA holds ~2.7 s on the 12.30 clock
const T_RISE = 12.0;
const SHUT_H = 118; // shutter area height under the label band

export const StreetScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const sweep = CAMERA(prog(lt, 0.3, 11.8));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={STREET.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 316, opacity: rise(t, a + 0.1)}}>
        <Dial size={200} k={sweep} numerals={false} />
      </div>
      <div style={{position: 'absolute', left: 300, top: 350, width: 600, opacity: rise(t, a + 0.2)}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: C.mid}}>JUMAAT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: '112px', letterSpacing: -3, color: C.ink}}>{lt < T_RISE ? '12.30' : '2.30'}<span style={{fontSize: 44, color: C.mid}}> ptg</span></div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: lt < T_RISE ? BRAND.accent : C.mid}}>{lt < T_RISE ? 'TUTUP 2 JAM' : 'BUKA SEMULA'}</div>
      </div>
      {STREET.tiles.map((tile, i) => {
        const x = 64 + (i % 2) * (TILE_W + GAPX);
        const y = TOP + Math.floor(i / 2) * (TILE_H + GAPY);
        const k = ARRIVE(prog(lt, T0[i], T0[i] + 0.5));
        const shut = tile.kind === 'shut';
        const drop = ARRIVE(prog(lt, T0[i] + 0.5, T0[i] + 1.1)) * (1 - ARRIVE(prog(lt, T_RISE, T_RISE + 0.9)));
        const contested = !!tile.tag;
        return (
          <div key={tile.name} style={{position: 'absolute', left: x, top: y, width: TILE_W, height: TILE_H, boxSizing: 'border-box', background: 'rgba(18,18,17,0.95)', borderTop: `8px solid ${contested ? BRAND.accent : C.mid}`, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, overflow: 'hidden'}}>
            <div style={{height: TILE_H - SHUT_H - 8, boxSizing: 'border-box', padding: '12px 18px 0', fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: '36px', letterSpacing: -0.5, color: C.ink}}>{tile.name}</div>
            <div style={{position: 'relative', height: SHUT_H, background: '#0b0b0a', overflow: 'hidden'}}>
              {shut ? (
                <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, #5b5b57 0px, #5b5b57 12px, #3d3d3a 12px, #3d3d3a 16px)', clipPath: `inset(0 0 ${(1 - drop) * 100}% 0)`}} />
              ) : null}
              <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '0 12px', textAlign: 'center'}}>
                <span style={{fontFamily: MONO, fontWeight: 500, fontSize: shut && tile.status === 'TUTUP' ? 40 : 28, lineHeight: '34px', letterSpacing: 3, color: contested ? BRAND.accent : C.ink, background: shut ? 'rgba(5,5,5,0.78)' : 'transparent', padding: shut ? '4px 12px' : 0, opacity: shut ? (lt < T_RISE ? drop : 0) : ARRIVE(prog(lt, T0[i] + 0.4, T0[i] + 0.9))}}>
                  {shut && lt >= T_RISE ? '' : tile.status}
                </span>
                {tile.tag ? <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, lineHeight: '32px', letterSpacing: 0, color: C.ink, opacity: ARRIVE(prog(lt, T0[i] + 0.8, T0[i] + 1.3))}}>{tile.tag}</span> : null}
              </div>
            </div>
          </div>
        );
      })}
      <Src text={STREET.src} top={1500} o={rise(t, a + 1.0) * (1 - LEAVE(prog(lt, 13.2, 13.7)))} />
    </div>
  );
};
