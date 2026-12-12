import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {MAP} from './data';
import {Kicker, Src, env, rise} from './ui';

// HERO: true-scale square on real Esri imagery beside Kuantan. Texture: 19.07 m per pixel (tools/sat_tex.py, z13).
// 79,400 acres = 321.3 km2 = a square 17.93 km a side = 940 texture px. Split by the two parts (40,800 : 38,600).
export const MAP_TEX = {file: 'bpahang/kuantan.jpg', w: 1887, h: 1899, mPerPx: 19.07};
const WIN = {left: 64, top: 310, w: 850, h: 720};
const REGION_W = 1300; // texture px shown across the window width
const S = WIN.w / REGION_W; // screen px per texture px
const SQ_TEX = {x: 30, y: 90, n: 940};
const SQ = {x: SQ_TEX.x * S, y: SQ_TEX.y * S, n: SQ_TEX.n * S};
const SPLIT = SQ.n * (40800 / 79400);
const CITY = {x: 1050 * S, y: 920 * S};
const PER = SQ.n * 4;
const SCALE_BAR = (3000 / MAP_TEX.mPerPx) * S;
const ZOOM1 = 1.04;

const fadeIn = (lt: number, a: number, b: number): number => ARRIVE(prog(lt, a, a + 0.4)) * (1 - LEAVE(prog(lt, b - 0.4, b)));

const Block: React.FC<{lt: number; a: number; b: number; children: React.ReactNode}> = ({lt, a, b, children}) => {
  const k = fadeIn(lt, a, b);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', left: 64, top: 1070, width: 850, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>{children}</div>;
};

export const MapScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const dur = b - a;
  const z = 1 + (ZOOM1 - 1) * prog(lt, 0, dur, CAMERA);
  const draw = ARRIVE(prog(lt, 0.8, 2.0));
  const split = ARRIVE(prog(lt, 2.8, 3.4));
  const actA = fadeIn(lt, 3.4, 10.4);
  const actB = fadeIn(lt, 10.4, 16.8);
  const both = ARRIVE(prog(lt, 16.8, 17.6));
  const fillA = Math.max(actA * 0.34, both * 0.3);
  const fillB = Math.max(actB * 0.34, both * 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={MAP.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: WIN.left, top: WIN.top, width: WIN.w, height: WIN.h, overflow: 'hidden', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', opacity: rise(t, a + 0.1, 0.5)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: WIN.w, height: WIN.h, transformOrigin: '0 0', transform: `scale(${z})`}}>
          <Img src={staticFile(MAP_TEX.file)} style={{position: 'absolute', left: 0, top: 0, width: MAP_TEX.w * S, height: MAP_TEX.h * S, filter: 'brightness(0.95) contrast(1.05)'}} />
          <div style={{position: 'absolute', left: SQ.x, top: SQ.y, width: SPLIT, height: SQ.n, background: BRAND.accent, opacity: fillA}} />
          <div style={{position: 'absolute', left: SQ.x + SPLIT, top: SQ.y, width: SQ.n - SPLIT, height: SQ.n, background: BRAND.accent, opacity: fillB}} />
          <svg width={WIN.w} height={WIN.h} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={SQ.x} y={SQ.y} width={SQ.n} height={SQ.n} fill="none" stroke={BRAND.accent} strokeWidth={4} strokeDasharray={PER} strokeDashoffset={PER * (1 - draw)} />
            <line x1={SQ.x + SPLIT} y1={SQ.y} x2={SQ.x + SPLIT} y2={SQ.y + SQ.n * split} stroke={BRAND.accent} strokeWidth={4} />
            <circle cx={CITY.x} cy={CITY.y} r={7} fill={C.ink} opacity={rise(t, a + 1)} />
          </svg>
          <div style={{position: 'absolute', left: SQ.x + 10, top: SQ.y + 10, opacity: split, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.ink, textShadow: '0 2px 6px #000'}}>{MAP.a.acres.toUpperCase()}</div>
          <div style={{position: 'absolute', left: SQ.x + SPLIT + 10, top: SQ.y + 10, opacity: split, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.ink, textShadow: '0 2px 6px #000'}}>{MAP.b.acres.toUpperCase()}</div>
        </div>
        <div style={{position: 'absolute', right: 14, bottom: 10, opacity: rise(t, a + 1), fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1, color: C.ink, textShadow: '0 2px 6px #000'}}>{MAP.scale}</div>
        <div style={{position: 'absolute', left: 14, top: 12, padding: '6px 14px', background: BRAND.accent, color: BRAND.onAccent, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2.5, opacity: rise(t, a + 0.3)}}>{MAP.chip}</div>
        <div style={{position: 'absolute', right: 14, top: 16, display: 'flex', alignItems: 'center', gap: 8, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: C.ink, textShadow: '0 2px 6px #000'}}>
          <span>3 KM</span>
          <span style={{display: 'block', width: SCALE_BAR * z, height: 6, background: C.ink, boxShadow: '0 2px 6px #000'}} />
        </div>
      </div>
      <Block lt={lt} a={0.4} b={3.4}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}}>Satu petak 18 km kali 18 km.<br />Itu <span style={{color: BRAND.accent}}>79,400 ekar</span>.</div>
      </Block>
      <Block lt={lt} a={3.4} b={10.4}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '92px', letterSpacing: -2.5, color: BRAND.accent}}>{MAP.a.acres}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: C.ink}}>{MAP.a.body}</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 500, fontSize: 40, lineHeight: '48px', color: C.ink}}>{MAP.a.note}</div>
      </Block>
      <Block lt={lt} a={10.4} b={16.8}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '92px', letterSpacing: -2.5, color: BRAND.accent}}>{MAP.b.acres}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: C.ink}}>{MAP.b.body}</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 500, fontSize: 40, lineHeight: '48px', color: C.ink}}>{MAP.b.note}</div>
      </Block>
      <Block lt={lt} a={16.8} b={dur + 0.3}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '84px', letterSpacing: -2.2, color: BRAND.accent}}>{MAP.total.big[0]}<br />{MAP.total.big[1]}</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '60px', letterSpacing: -1, color: C.ink}}>{MAP.total.sub}</div>
        <div style={{marginTop: 16, fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: '42px', color: '#bdb8ad'}}>{MAP.total.calc}</div>
      </Block>
      <Src text={MAP.credit} top={1500} o={rise(t, a + 0.8)} />
    </div>
  );
};
