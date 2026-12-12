import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AIDS, HOUSE, SIDE_LABEL, type Aid} from './data';
import {Kicker, Reveal, Src, SRC, env, rise, wordsK} from './ui';

// HS: house plate (isometric cutaway). Beat 1 buy side (pins on door and boxes), beat 2 rent side (tenancy paper).
const IMG_W = 847; // plate drawn at 0.9
const IMG_L = 116;
const IMG_T = 155;
const S = 0.9;
const px = (x: number) => IMG_L + x * S;
const py = (y: number) => IMG_T + y * S;
const DOOR = {x: px(458), y: py(1200)};
const BOXES = {x: px(630), y: py(930)};
const SWITCH = 6.5;

const byKey = (k: string): Aid => AIDS.find((x) => x.key === k) as Aid;

const AidCard: React.FC<{aid: Aid; left: number; top: number; w: number; o: number}> = ({aid, left, top, w, o}) => (
  <div style={{position: 'absolute', left, top, width: w, boxSizing: 'border-box', padding: '14px 24px 16px', background: 'rgba(14,14,13,0.94)', borderLeft: `8px solid ${BRAND.accent}`, opacity: o, transform: `translateY(${(1 - o) * 26}px)`, boxShadow: '0 20px 40px rgba(0,0,0,0.55)'}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: C.ink}}>{aid.name}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '76px', letterSpacing: -1, color: BRAND.accent}}>{aid.rm}</div>
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, lineHeight: '34px', color: SRC}}>{aid.n.replace(' orang', '')} penerima, {aid.alloc}</div>
  </div>
);

const Key: React.FC = () => (
  <svg width={34} height={34} viewBox="0 0 34 34" fill="none" stroke="#050505" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={10} cy={12} r={6} />
    <path d="M15 17 L29 31 M24 26 L28 22 M20 22 L23 19" />
  </svg>
);

const Pin: React.FC<{x: number; y: number; k: number; t: number; glyph?: boolean}> = ({x, y, k, t, glyph}) => {
  const drop = (1 - k) * -70;
  const ring = (t * 0.9) % 1;
  return (
    <div style={{position: 'absolute', left: x - 28, top: y - 28 + drop, width: 56, height: 56, opacity: k}}>
      <div style={{position: 'absolute', inset: -ring * 26, borderRadius: '50%', border: `3px solid ${BRAND.accent}`, opacity: (1 - ring) * 0.6 * k}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: BRAND.accent, border: '4px solid #050505', boxShadow: '0 8px 20px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {glyph ? <Key /> : <div style={{width: 16, height: 16, borderRadius: '50%', background: '#050505'}} />}
      </div>
    </div>
  );
};

const Link: React.FC<{x0: number; y0: number; x1: number; y1: number; k: number}> = ({x0, y0, x1, y1, k}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, pointerEvents: 'none'}}>
    <line x1={x0} y1={y0} x2={x0 + (x1 - x0) * k} y2={y0 + (y1 - y0) * k} stroke={BRAND.accent} strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" />
  </svg>
);

const Paper: React.FC<{k: number; lt: number}> = ({k, lt}) => (
  <div style={{position: 'absolute', left: 420, top: 520, width: 480, height: 440, boxSizing: 'border-box', padding: '36px 34px', background: '#e8e1cf', opacity: k, transform: `translateX(${(1 - k) * 520}px) rotate(${-2.5 + Math.sin(lt * 0.8) * 0.4}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)'}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: 1, color: '#2a2722', textAlign: 'center', paddingBottom: 12, borderBottom: '4px solid #2a2722'}}>PERJANJIAN SEWA</div>
    {Array.from({length: 8}).map((_, i) => (
      <div key={i} style={{height: 12, width: `${96 - ((i * 23) % 24)}%`, background: 'rgba(42,39,34,0.16)', marginTop: 28}} />
    ))}
    <div style={{position: 'absolute', right: 40, bottom: 34, width: 130, borderBottom: '3px solid rgba(42,39,34,0.5)'}} />
  </div>
);

export const HouseScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const e = env(t, a, b);
  const lt = t - a;
  const k2 = prog(lt, SWITCH, SWITCH + 1.1, CAMERA);
  const slow = prog(lt, 0, SWITCH + 1);
  const scale = (1 + 0.03 * slow) * (1 - 0.38 * k2);
  const stageT = `translate(${-330 * k2}px, ${-110 * k2}px) scale(${scale})`;
  const pinsO = 1 - prog(lt, SWITCH - 0.4, SWITCH, LEAVE);
  const b1 = 1 - prog(lt, SWITCH - 0.3, SWITCH, LEAVE);
  const p1 = rise(lt, 1.2, 0.5);
  const p2 = rise(lt, 3.0, 0.5);
  const lab1 = b1 * rise(lt, 0.3);
  const lab2 = rise(lt, SWITCH + 0.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: e}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 990px', transform: stageT}}>
        <Img src={staticFile('pkj/gen/house.png')} style={{WebkitMaskImage: 'linear-gradient(to right, transparent 3%, #000 12%, #000 88%, transparent 97%), linear-gradient(to bottom, transparent 15%, #000 25%, #000 88%, transparent 95%)', WebkitMaskComposite: 'source-in', maskComposite: 'intersect', position: 'absolute', left: IMG_L, top: IMG_T, width: IMG_W, height: Math.round(1672 * S), opacity: 1 - 0.62 * k2}} />
        <div style={{opacity: pinsO}}>
          <Pin x={DOOR.x} y={DOOR.y} k={p1} t={lt} glyph />
          <Pin x={BOXES.x} y={BOXES.y} k={p2} t={lt} />
        </div>
      </div>

      <Kicker text={HOUSE.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 312, width: 850}}>
        <Reveal text={HOUSE.line} k={wordsK(lt, 0.3, HOUSE.line, 3.6)} hot={HOUSE.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '57px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 462, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: BRAND.accent, border: `3px solid ${BRAND.accent}`, padding: '6px 16px', background: 'rgba(5,5,5,0.85)', opacity: lab1, transform: `translateY(${(1 - lab1) * 14}px)`}}>{SIDE_LABEL.milik}</div>
      <div style={{position: 'absolute', left: 64, top: 462, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: BRAND.accent, border: `3px solid ${BRAND.accent}`, padding: '6px 16px', background: 'rgba(5,5,5,0.85)', opacity: lab2, transform: `translateY(${(1 - lab2) * 14}px)`}}>{SIDE_LABEL.sewa}</div>

      {/* beat 1 cards */}
      <Link x0={BOXES.x} y0={760} x1={BOXES.x} y1={BOXES.y - 30} k={prog(lt, 3.3, 3.8)} />
      <AidCard aid={byKey('beli')} left={64} top={1276} w={540} o={rise(lt, 1.7) * b1} />
      <AidCard aid={byKey('masuk')} left={330} top={640} w={560} o={rise(lt, 3.5) * b1} />

      {/* beat 2 */}
      <Paper k={rise(lt, SWITCH + 0.7, 0.8)} lt={lt} />
      <AidCard aid={byKey('sewa')} left={340} top={1000} w={560} o={rise(lt, SWITCH + 1.7)} />
      <AidCard aid={byKey('deposit')} left={340} top={1236} w={560} o={rise(lt, SWITCH + 3.2)} />
      <div style={{position: 'absolute', left: 322, top: 960, width: 4, height: 276 * rise(lt, SWITCH + 1.4, 1.6) + 150, background: BRAND.accent, opacity: rise(lt, SWITCH + 1.4)}} />

      <div style={{position: 'absolute', left: 560, top: 476, width: 354, textAlign: 'right', fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid, opacity: rise(lt, 0.8)}}>{HOUSE.label}</div>
      <Src text={HOUSE.src} top={1480} o={rise(lt, 1.0)} />
    </div>
  );
};
