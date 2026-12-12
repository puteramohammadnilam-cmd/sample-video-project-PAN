import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {SEA} from './data';
import {FlapRow, LedBoard} from './Flap';
import {Credit, Kicker, Loupe, Say, Src, SRC, env, rise, wordsK} from './ui';

// Sea (line SE): fixtures-style calendar strip 18 to 29 September, a ball rolls along it as each day lights; Johor chip; scoreboard flaps RM40.7 JUTA; real slide 296 bullet; grey note.
// Local timeline (s after line start): line 0.3, tiles 0.9 to 3.4, LED board 2.0, board 3.6, loupe 6.0, note 7.4, last text in by 9.0.
const DAYS = Array.from({length: SEA.to - SEA.from + 1}, (_, i) => SEA.from + i);
const TILE_W = 66;
const TILE_GAP = 4;
const STRIP_TOP = 520;
const TILE_H = 84;
const T0 = 0.9;
const STEP = 0.22;
const BALL_R = 24;
const STRIP_W = DAYS.length * TILE_W + (DAYS.length - 1) * TILE_GAP;

const Ball: React.FC<{rot: number}> = ({rot}) => (
  <svg width={BALL_R * 2} height={BALL_R * 2} viewBox="-24 -24 48 48" style={{transform: `rotate(${rot}deg)`}}>
    <circle r={23} fill={C.ink} stroke="#0d0d0c" strokeWidth={2} />
    <polygon points="0,-9 8.6,-2.8 5.3,7.3 -5.3,7.3 -8.6,-2.8" fill="#0d0d0c" />
    {[0, 72, 144, 216, 288].map((a) => (
      <line key={a} x1={0} y1={-9} x2={0} y2={-23} stroke="#0d0d0c" strokeWidth={3} transform={`rotate(${a})`} />
    ))}
  </svg>
);

export const SeaScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const last = DAYS.length - 1;
  const roll = prog(lt, T0, T0 + last * STEP, CAMERA);
  const ballX = roll * (STRIP_W - TILE_W) + TILE_W / 2 - BALL_R;
  const ballIn = rise(t, a + T0 - 0.3, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={SEA.kicker} t={t} s={a} />
      <Say text={SEA.line} top={322} k={wordsK(lt, 0.3, SEA.line, 5)} size={50} weight={800} hot={SEA.hot} />
      <div style={{position: 'absolute', left: 64, top: 478, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 5, color: C.mid, opacity: rise(t, a + 0.6)}}>{SEA.month}</div>
      <div style={{position: 'absolute', left: 64, top: STRIP_TOP, display: 'flex', gap: TILE_GAP}}>
        {DAYS.map((d, i) => {
          const k = ARRIVE(prog(lt, T0 + i * STEP - 0.1, T0 + i * STEP + 0.25));
          const vis = rise(t, a + 0.5 + i * 0.03, 0.4);
          return (
            <div key={d} style={{width: TILE_W, height: TILE_H, boxSizing: 'border-box', border: `2px solid ${k > 0.5 ? BRAND.accent : C.dim}`, background: k > 0.5 ? BRAND.accent : '#101010', opacity: vis, transform: `translateY(${(1 - vis) * 20 - k * 6}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: -1, color: k > 0.5 ? BRAND.onAccent : C.ink, boxShadow: k > 0.5 ? '0 10px 20px rgba(0,0,0,0.5)' : 'none'}}>
              {d}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 64, top: STRIP_TOP + TILE_H + 16 + BALL_R * 2, width: STRIP_W, height: 3, background: C.dim, opacity: ballIn}} />
      <div style={{position: 'absolute', left: 64 + ballX, top: STRIP_TOP + TILE_H + 14, opacity: ballIn}}>
        <Ball rot={roll * last * (TILE_W + TILE_GAP) * (180 / Math.PI / BALL_R)} />
      </div>
      <LedBoard text={SEA.led} t={t} top={730} o={rise(t, a + 2.0, 0.5)} />
      <div style={{position: 'absolute', left: 64, top: 836, opacity: rise(t, a + 3.5, 0.2)}}>
        <FlapRow words={SEA.board} lt={lt} start={3.6} />
      </div>
      <Say text={SEA.boardLabel} top={972} k={wordsK(lt, 4.6, SEA.boardLabel, 5)} size={38} weight={600} />
      <Credit top={1096} o={rise(t, a + 6.0)} text={SEA.slide} />
      <Loupe file="sukan/slide296.png" ratio={1} top={1130} w={850} x0={0.1} x1={0.8} y0={0.765} y1={0.855} o={rise(t, a + 6.0, 0.5)} k={prog(lt, 6.6, 7.8)} mark={{x0: 0.108, x1: 0.8, y1: 0.855}} />
      <Say text={SEA.note} top={1280} k={wordsK(lt, 7.3, SEA.note, 5)} size={42} weight={600} color={SRC} />
      <Src text={SEA.src} top={1448} o={rise(t, a + 7.4)} />
    </div>
  );
};
