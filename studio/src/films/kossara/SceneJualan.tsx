import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {JUALAN} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {Loupe} from './ui';
import {Chicken, EggTray, OilBottle, Tag, Tent} from './Drawings';

// Jualan Kasih (line JK). Local timeline (s after line start): items drop 0.9, 1.8, 2.7; tag swings in 3.6;
// pull back 5.0 to 6.6 (the stall shrinks into one tent of many); slide108 loupe 6.2.
const VIS = {top: 400, w: 850, h: 440};
const COLS = 5;
const ROWS = 3;
const CW = VIS.w / COLS;
const CH = VIS.h / ROWS;

const swingAt = (lt: number): number => {
  const s = Math.max(0, lt - 3.6);
  return 30 * Math.exp(-1.8 * s) * Math.cos(2 * Math.PI * 0.85 * s) + 0.6 * Math.sin(lt * 1.3);
};

const Table: React.FC<{t: number; a: number; lt: number}> = ({t, a, lt}) => {
  const items = [
    {el: <Chicken />, x: 40, h: 150, w: 170, at: 0.9},
    {el: <EggTray />, x: 290, h: 130, w: 190, at: 1.8},
    {el: <OilBottle />, x: 545, h: 210, w: 110, at: 2.7},
  ];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: VIS.w, height: VIS.h}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: VIS.w, height: 60, background: 'repeating-linear-gradient(90deg, #d9d3c4 0 56px, #3a3a37 56px 112px)', clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)'}} />
      <div style={{position: 'absolute', left: 24, top: 340, width: VIS.w - 48, height: 100, background: '#cbbf9f'}} />
      <div style={{position: 'absolute', left: 24, top: 340, width: VIS.w - 48, height: 10, background: '#a89b78'}} />
      {items.map((it, i) => {
        const k = rise(t, a + it.at, 0.45);
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: it.x, top: 340 - it.h * 1.25 + (1 - k) * -120, opacity: k, transform: 'scale(1.25)', transformOrigin: '0 0'}}>{it.el}</div>
            <div style={{position: 'absolute', left: it.x + (it.w * 1.25) / 2 - 110, top: 356, width: 220, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: '32px', color: '#1b1710', opacity: k}}>{JUALAN.items[i]}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 790, top: 40, opacity: rise(t, a + 3.6, 0.3)}}>
        <Tag swing={swingAt(lt)} s={0.72} big="RM15" small="SATU KOMBO" />
      </div>
    </div>
  );
};

export const JualanScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const pull = prog(lt, 5.0, 6.6, CAMERA);
  const sc = 1 - 0.8 * pull;
  const cx = 2;
  const cy = 1;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={JUALAN.kicker} t={t} s={a} />
      <Say text={JUALAN.a} top={320} k={wordsK(lt, 0.15, JUALAN.a, 4)} size={52} weight={800} hot={JUALAN.hotA} />
      <div style={{position: 'absolute', left: 64, top: VIS.top, width: VIS.w, height: VIS.h}}>
        {Array.from({length: ROWS * COLS}).map((_, i) => {
          const c = i % COLS;
          const r = Math.floor(i / COLS);
          if (c === cx && r === cy) return null;
          const dist = Math.abs(c - cx) + Math.abs(r - cy);
          const k = prog(lt, 5.3 + dist * 0.18, 5.9 + dist * 0.18);
          return (
            <div key={i} style={{position: 'absolute', left: c * CW + 8, top: r * CH + 8, opacity: k, transform: `scale(${0.7 + 0.3 * k})`}}>
              <Tent w={CW - 16} />
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 0, width: VIS.w, height: VIS.h, transform: `scale(${sc})`, transformOrigin: '50% 50%'}}>
          <Table t={t} a={a} lt={lt} />
        </div>
        <div style={{position: 'absolute', left: 0, top: CH * 1.5 - 16, width: VIS.w, textAlign: 'center', opacity: 0}} />
      </div>
      <Say text={JUALAN.b} top={870} k={wordsK(lt, 5.1, JUALAN.b, 3.4)} size={46} weight={700} hot={JUALAN.hotB} o={rise(t, a + 5.1, 0.3)} />
      <Say text={JUALAN.c} top={1000} k={wordsK(lt, 8.2, JUALAN.c, 2.8)} size={34} weight={700} hot={JUALAN.hotC} o={rise(t, a + 8.2, 0.3)} />
      <div style={{position: 'absolute', left: 64, top: 1068, opacity: rise(t, a + 6.3), fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>{JUALAN.docLabel}</div>
      <Loupe file="kossara/slide108.png" ratio={1} top={1108} w={850} x0={0.04} x1={0.96} y0={0.5} y1={0.84} o={rise(t, a + 6.2, 0.5)} k={prog(lt, 6.9, 7.6)} mark={{x0: 0.07, x1: 0.62, y1: 0.605}} />
      <Src text={JUALAN.src} top={1440} o={rise(t, a + 6.8)} />
    </div>
  );
};
