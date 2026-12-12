import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {SARINGAN} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Saringan: 100 dots, each one standing for 45 women (4,500 / 100). An amber scan line sweeps the grid top to bottom and fills each row as it passes.
// Local timeline (s): a 0.3, scan 3.2 to 7.0, b 3.2, c 6.0, end 10.0.
const COLS = 10;
const ROWS = 10;
const CELL_W = 85;
const CELL_H = 44;
const GRID = {left: 64, top: 940};
const SCAN = [3.2, 7.0];

export const SaringanScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const sweep = prog(lt, SCAN[0], SCAN[1], CAMERA);
  const gridIn = ARRIVE(prog(lt, 1.2, 2.2));
  const gh = ROWS * CELL_H;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={SARINGAN.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 326, width: 850}}>
        <Reveal text={SARINGAN.a} k={wordsK(lt, 0.3, SARINGAN.a, 3.4)} hot={SARINGAN.hotA} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '63px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 540, width: 850}}>
        <Reveal text={SARINGAN.b} k={wordsK(lt, 3.2, SARINGAN.b, 3)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '57px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 690, width: 850}}>
        <Reveal text={SARINGAN.c} k={wordsK(lt, 5.8, SARINGAN.c, 2.6)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: '59px', letterSpacing: -1, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 830, width: 850, opacity: rise(t, a + 1.0), fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 2, color: C.mid, borderLeft: `6px solid ${BRAND.accent}`, paddingLeft: 16, boxSizing: 'border-box'}}>{SARINGAN.who}</div>
      <div style={{position: 'absolute', left: GRID.left, top: GRID.top, width: COLS * CELL_W, height: gh, opacity: gridIn, transform: `translateY(${(1 - gridIn) * 30}px)`}}>
        {Array.from({length: ROWS * COLS}).map((_, i) => {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          const hit = prog(sweep * (ROWS + 1), r, r + 1);
          return (
            <div key={i} style={{position: 'absolute', left: c * CELL_W + (CELL_W - 30) / 2, top: r * CELL_H + (CELL_H - 30) / 2, width: 30, height: 30, borderRadius: '50%', boxSizing: 'border-box', border: `3px solid ${hit > 0 ? BRAND.accent : C.dim}`, background: BRAND.accent, transform: `scale(${hit > 0 ? 1 + 0.25 * Math.sin(Math.PI * Math.min(1, hit)) : 1})`, opacity: 1}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: '#050505', opacity: 1 - ARRIVE(hit)}} />
            </div>
          );
        })}
        <div style={{position: 'absolute', left: -10, width: COLS * CELL_W + 20, top: sweep * gh - 3, height: 6, background: BRAND.accent, boxShadow: `0 0 24px 6px rgba(255,176,0,0.55)`, opacity: sweep > 0 && sweep < 1 ? 1 : 0}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: GRID.top + gh + 22, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid, opacity: rise(t, a + 2.0)}}>{SARINGAN.legend}</div>
      <Src text={SARINGAN.src} top={1468} o={rise(t, a + 1.0)} />
    </div>
  );
};
