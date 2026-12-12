import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {SG} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Singapura (line SG): Esri satellite of the Causeway, camera travels from Johor Bahru (north) down to Woodlands. Texture 2796 x 3262 px, 2.4 m per pixel.
// Local timeline: map 0.2, travel 0.3 to 8.0, line a 0.5, line b 3.6, Johor chip 4.6, Singapore chip 6.2.
const TEX_W = 2796;
const TEX_H = 3262;
const S = 0.55;
const WIN = {w: 850, h: 700};
const FROM = {x: 700, y: 640}; // camera centre, texture px at scale S
const TO = {x: 800, y: 1100};
const CHIP_J = {x: 600, y: 820};
const CHIP_S = {x: 1000, y: 1190};

const Chip: React.FC<{x: number; y: number; flag: string; big: string; sub: string; o: number; hot?: boolean}> = ({x, y, flag, big, sub, o, hot}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * o})`, opacity: o, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 20px 10px 12px', background: 'rgba(5,5,5,0.9)', border: `4px solid ${hot ? BRAND.accent : C.mid}`, whiteSpace: 'nowrap'}}>
    <Img src={staticFile(flag)} style={{height: 64, width: flag.endsWith('.svg') || flag.includes('flag') ? 96 : 'auto', objectFit: 'contain'}} />
    <div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: '44px', letterSpacing: -0.8, color: hot ? BRAND.accent : C.ink}}>{big}</div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '26px', letterSpacing: 3, color: C.mid}}>{sub}</div>
    </div>
  </div>
);

const Place: React.FC<{x: number; y: number; text: string; o: number}> = ({x, y, text, o}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: o, padding: '4px 14px', background: 'rgba(5,5,5,0.88)', borderLeft: `6px solid ${C.ink}`, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2.5, color: C.ink, whiteSpace: 'nowrap'}}>{text}</div>
);

export const SgScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k = prog(lt, 0.3, 8.0, CAMERA);
  const cx = FROM.x + (TO.x - FROM.x) * k;
  const cy = FROM.y + (TO.y - FROM.y) * k;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={SG.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: WIN.w, height: WIN.h, overflow: 'hidden', background: '#0c0c0b', border: `2px solid ${C.line}`, boxSizing: 'content-box', opacity: rise(t, a + 0.2, 0.5), boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: WIN.w / 2 - cx, top: WIN.h / 2 - cy, width: TEX_W * S, height: TEX_H * S}}>
          <Img src={staticFile('usahawan/sat_causeway.jpg')} style={{width: TEX_W * S, height: TEX_H * S}} />
          <Place x={620} y={600} text={SG.places.jb.toUpperCase()} o={rise(t, a + 0.8, 0.5)} />
          <Place x={820} y={1330} text={SG.places.wl.toUpperCase()} o={rise(t, a + 0.8, 0.5)} />
          <Place x={640} y={960} text={SG.places.tj.toUpperCase()} o={rise(t, a + 0.8, 0.5)} />
          <Chip x={CHIP_J.x} y={CHIP_J.y} flag="shared/assets/flag_johor_pd.png" big={SG.chipJ} sub={SG.chipJSub} o={rise(t, a + 4.6, 0.5)} hot />
          <Chip x={CHIP_S.x} y={CHIP_S.y} flag="shared/assets/flag_singapore_pd.svg" big={SG.chipS} sub={SG.chipSSub} o={rise(t, a + 6.2, 0.5)} />
        </div>
        <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 120px 30px rgba(5,5,5,0.55)'}} />
        <div style={{position: 'absolute', right: 14, bottom: 10, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: "#cfcbc0", textShadow: '0 0 6px #050505'}}>{SG.credit}</div>
      </div>
      <Say text={SG.a} top={1070} k={wordsK(lt, 0.5, SG.a, 3.4)} size={46} weight={800} />
      <Say text={SG.b} top={1235} k={wordsK(lt, 3.6, SG.b, 3.2)} size={46} weight={800} hot={SG.hotB} o={rise(t, a + 3.6, 0.3)} />
      <Src text={SG.src} top={1420} o={rise(t, a + 5.0)} />
    </div>
  );
};
