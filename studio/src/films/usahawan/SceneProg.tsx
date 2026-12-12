import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {PROG} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Programmes (line PG): true-scale bars. The RM100 juta bar fills the width first (0.8 to 2.2); the four others grow at the same speed
// and stop early (rows land at 3.0, 6.0, 8.8, 11.6). A thin line shows how far each bar would run at RM100 juta.
const BAR_W = 640;
const SPEED = BAR_W / 1.4; // px per second, the same for every bar
const ROW0_TOP = 480;
const ROW_STARTS = [3.0, 6.0, 8.8, 11.6];
const TOPS = [625, 860, 1045, 1230];

const Bar: React.FC<{mil: number; lt: number; s: number; amt: string; hot?: boolean}> = ({mil, lt, s, amt, hot}) => {
  const len = (mil / 100) * BAR_W;
  const grown = Math.min(len, Math.max(0, (lt - s) * SPEED));
  const done = grown >= len - 0.01 && lt > s;
  return (
    <div style={{position: 'relative', height: 46}}>
      <div style={{position: 'absolute', left: 0, top: 22, width: BAR_W, height: 2, background: C.dim, opacity: 0.8}} />
      <div style={{position: 'absolute', left: 0, top: 9, height: 28, width: Math.max(grown, lt > s ? 1 : 0), background: hot ? BRAND.accent : '#b9b2a2'}} />
      <div style={{position: 'absolute', left: Math.max(grown, 0) + 16, top: 0, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '46px', letterSpacing: -0.6, color: hot ? BRAND.accent : C.ink, whiteSpace: 'nowrap', opacity: done || hot ? 1 : 0}}>{amt}</div>
    </div>
  );
};

export const ProgScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const dr = prog(lt, 0, 17);
  const h = PROG.head;
  const k0 = ARRIVE(prog(lt, 0.8, 2.2));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-dr * 14}px)`}}>
      <Kicker text={PROG.kicker} t={t} s={a} />
      <Say text={PROG.a} top={330} k={wordsK(lt, 0.3, PROG.a, 3.2)} size={46} weight={800} hot={PROG.hotA} />
      <div style={{position: 'absolute', left: 64, top: ROW0_TOP, width: 850, opacity: rise(t, a + 0.7, 0.4)}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: C.mid, lineHeight: '26px'}}>{h.tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: '46px', letterSpacing: -0.6, color: C.ink}}>{h.name}</div>
        <div style={{position: 'relative', height: 46, marginTop: 4}}>
          <div style={{position: 'absolute', left: 0, top: 9, height: 28, width: BAR_W * k0, background: BRAND.accent}} />
          <div style={{position: 'absolute', left: BAR_W * k0 + 16, top: 0, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '46px', letterSpacing: -0.6, color: BRAND.accent, whiteSpace: 'nowrap', opacity: k0 > 0.97 ? 1 : 0}}>{h.amt}</div>
        </div>
      </div>
      {PROG.rows.map((r, i) => {
        const s = ROW_STARTS[i];
        return (
          <div key={r.name} style={{position: 'absolute', left: 64, top: TOPS[i], width: 850, opacity: rise(t, a + s, 0.4), transform: `translateY(${(1 - rise(t, a + s, 0.4)) * 24}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid, lineHeight: '26px'}}>{r.tag}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '50px', letterSpacing: -0.6, color: C.ink}}>{r.name}</div>
            <div style={{marginTop: 2}}>
              <Bar mil={r.mil} lt={lt} s={s + 0.2} amt={r.amt} />
            </div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '46px', letterSpacing: -0.4, color: '#cfcbc0', marginTop: 2}}>{r.who}</div>
          </div>
        );
      })}
      <Src text={PROG.src} top={1450} o={rise(t, a + 12.2)} />
    </div>
  );
};
