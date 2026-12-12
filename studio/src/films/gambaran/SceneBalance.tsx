import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {BALANCE} from './data';
import {Head} from './parts';
import {Say, Src, env, rise, wordsK} from './ui';

// Two columns drawn to scale, zoom onto the tops (the surplus is a sliver), then the surplus as coins, then the three budgets.
const STAGE = {left: 64, top: 580, w: 850, h: 720};
const YB = 640; // column bottom (stage coords)
const COL_H = 600; // HASIL height
const Y_TOP = YB - COL_H;
const H_BELANJA = (COL_H * BALANCE.belanja.v) / BALANCE.hasil.v;
const X_HASIL = 140;
const X_BELANJA = 426;
const COL_W = 280;
const X_GAP = 423;
const ZOOM = 56;
const COL_FILL = '#d8d2c3';
const T_RISE = 0.6;
const T_ZOOM = 3.0;
const T_OFF = 6.0;

const Col: React.FC<{x: number; h: number; k: number}> = ({x, h, k}) => (
  <div style={{position: 'absolute', left: x, top: YB - h, width: COL_W, height: h, background: COL_FILL, transformOrigin: `50% ${h}px`, clipPath: `inset(${(1 - k) * 100}% 0 0 0)`}} />
);

const Stage: React.FC<{lt: number; o: number}> = ({lt, o}) => {
  const kr = ARRIVE(prog(lt, T_RISE, T_RISE + 1.2));
  const p = prog(lt, T_ZOOM, T_ZOOM + 1.5, CAMERA);
  const z = Math.exp(Math.log(ZOOM) * p);
  const cx = 425 * (1 - p) + X_GAP * p;
  const cy = 360 * (1 - p) + (Y_TOP + 0.2) * p;
  const labO = (1 - prog(lt, 2.6, 3.0)) * prog(lt, 1.4, 1.9);
  const zoomed = prog(lt, T_ZOOM + 1.3, T_ZOOM + 1.8);
  const sliverK = prog(lt, T_ZOOM + 1.4, T_ZOOM + 1.9);
  const sliverTop = 360 - 0.2 * ZOOM;
  return (
    <div style={{position: 'absolute', left: STAGE.left, top: STAGE.top, width: STAGE.w, height: STAGE.h, overflow: 'hidden', opacity: o, border: `2px solid ${C.line}`, boxSizing: 'content-box', background: 'rgba(5,5,5,0.55)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: STAGE.w, height: STAGE.h, transformOrigin: '0 0', transform: `translate(${425 - cx * z}px, ${360 - cy * z}px) scale(${z})`}}>
        <Col x={X_HASIL} h={COL_H} k={kr} />
        <Col x={X_BELANJA} h={H_BELANJA} k={kr} />
        <div style={{position: 'absolute', left: X_HASIL, top: Y_TOP, width: COL_W, height: COL_H - H_BELANJA, background: BRAND.accent, opacity: kr > 0.99 ? 1 : 0}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: STAGE.w, opacity: labO}}>
        {[{x: X_HASIL, d: BALANCE.hasil}, {x: X_BELANJA, d: BALANCE.belanja}].map((c) => (
          <div key={c.d.label} style={{position: 'absolute', left: c.x - 30, top: YB + 12, width: COL_W + 60, textAlign: 'center'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: C.ink, letterSpacing: 2}}>{c.d.label}</div>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: C.mid, marginTop: 2}}>{c.d.rm}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: STAGE.w, height: STAGE.h, opacity: zoomed}}>
        <div style={{position: 'absolute', left: 18, top: sliverTop + 70, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: '#111'}}>{BALANCE.hasil.label}</div>
        <div style={{position: 'absolute', left: 612, top: sliverTop + 70, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: '#111'}}>{BALANCE.belanja.label}</div>
        <div style={{position: 'absolute', left: 120, top: sliverTop - 120, width: 5, height: 120 * sliverK, background: BRAND.accent}} />
        <div style={{position: 'absolute', left: 18, top: sliverTop - 200, opacity: sliverK, fontFamily: SANS, fontWeight: 800, fontSize: 54, letterSpacing: -1, color: BRAND.accent, whiteSpace: 'nowrap'}}>{BALANCE.surplus.label + ' ' + BALANCE.surplus.rm}</div>
        <div style={{position: 'absolute', left: 345, bottom: 16, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>DIPERBESARKAN</div>
      </div>
    </div>
  );
};

const Note: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 64, top: 770, width: 330, height: 150, background: '#d9d3c4', border: '5px solid #8a8576', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * -40}px) rotate(-2deg)`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', inset: 10, border: '2px solid #8a8576'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 64, color: '#2a2822', letterSpacing: 2}}>RM100</div>
  </div>
);

const COINS = [
  {x: 0, y: 0}, {x: 50, y: 0}, {x: 100, y: 0}, {x: 150, y: 0},
  {x: 25, y: -32}, {x: 75, y: -32}, {x: 125, y: -32},
  {x: 75, y: -64},
];
const Coins: React.FC<{lt: number}> = ({lt}) => (
  <div style={{position: 'absolute', left: 500, top: 880, width: 0, height: 0}}>
    {COINS.map((c, i) => {
      const k = ARRIVE(prog(lt, 6.9 + i * 0.12, 7.3 + i * 0.12));
      return (
        <div key={i} style={{position: 'absolute', left: c.x, top: c.y - 56 - (1 - k) * 120, width: 56, height: 56, borderRadius: 28, background: BRAND.accent, border: '4px solid #b87d00', boxSizing: 'border-box', opacity: Math.min(1, k * 4), boxShadow: '0 6px 10px rgba(0,0,0,0.4)'}}>
          <div style={{position: 'absolute', inset: 8, borderRadius: 20, border: '2px solid #b87d00'}} />
        </div>
      );
    })}
    <div style={{position: 'absolute', left: 210, top: -50, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: BRAND.accent, opacity: rise(lt, 7.8, 0.4), whiteSpace: 'nowrap'}}>8 sen</div>
  </div>
);

const MAXW = 520;
const PastBars: React.FC<{lt: number}> = ({lt}) => {
  const max = 5.12;
  const vals = [5.12, 4.46, 2.33];
  return (
    <div style={{position: 'absolute', left: 64, top: 1000, width: 850}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid, opacity: rise(lt, 7.2, 0.4)}}>{BALANCE.pastHead}</div>
      {BALANCE.past.map((r, i) => {
        const s = 7.5 + i * 0.35;
        const last = i === 2;
        const w = (vals[i] / max) * MAXW * ARRIVE(prog(lt, s + 0.1, s + 0.8));
        return (
          <div key={r.label} style={{position: 'absolute', left: 0, top: 50 + i * 100, width: 850, opacity: rise(lt, s, 0.3)}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1, color: last ? C.ink : C.mid}}>{r.label}</div>
            <div style={{position: 'absolute', left: 0, top: 38, height: 34, width: w, background: last ? BRAND.accent : '#6c685f'}} />
            <div style={{position: 'absolute', left: w + 14, top: 34, fontFamily: SANS, fontWeight: 800, fontSize: 38, color: last ? BRAND.accent : C.ink, whiteSpace: 'nowrap', opacity: prog(lt, s + 0.7, s + 1.0)}}>{r.rm}</div>
          </div>
        );
      })}
    </div>
  );
};

export const BalanceScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const stageO = 1 - prog(lt, T_OFF, T_OFF + 0.5);
  const late = prog(lt, T_OFF + 0.3, T_OFF + 0.7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, transform: drift(t)}}>
        <Head t={t} a={a} kicker={BALANCE.kicker} text={BALANCE.line} hot={BALANCE.hot} wps={3.8} />
        {stageO > 0 ? <Stage lt={lt} o={stageO * rise(lt, 0.3, 0.5)} /> : null}
        {late > 0 ? (
          <>
            <Say text={BALANCE.share} top={600} k={wordsK(lt, 6.3, BALANCE.share, 4.2)} o={late} size={46} weight={700} hot={['RM100,', '8', 'sen,']} />
            <Note k={ARRIVE(prog(lt, 6.5, 7.2))} />
            <Coins lt={lt} />
            <PastBars lt={lt} />
          </>
        ) : null}
        <Src text={BALANCE.src} top={1420} o={rise(t, a + 1.0)} />
      </div>
    </div>
  );
};
