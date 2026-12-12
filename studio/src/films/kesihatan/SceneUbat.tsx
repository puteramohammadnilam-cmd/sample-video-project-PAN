import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {UMP} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from './ui';

// Ubat melalui pos: a parcel travels from the pharmacy counter to the door, then the pos consignment label fills in field by field.
// Local timeline (s after line start): a 0.3, b 2.8, parcel 0.8 to 4.0, label 4.2, rows 4.8, 6.8, 8.0, 11.0 (1.4 s each, last full at 12.4), end 15.0.
const ROW_AT = [4.8, 6.8, 8.0, 11.0];
const STRIP = {top: 705, h: 140, x0: 64, x1: 914};
const LABEL_TOP = 875;
const ROW_H = 100; // minimum; rows grow when text wraps
const INK = '#1b1710';

const Green = '#0f7d5c';

const Parcel: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 84, height: 62, background: '#b98f55', boxShadow: '0 10px 18px rgba(0,0,0,0.5)', transform: `rotate(${r}deg)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 22, height: 10, background: 'rgba(255,255,255,0.35)'}} />
    <div style={{position: 'absolute', left: 8, top: 8, width: 24, height: 24, background: '#fff', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 24, color: Green, lineHeight: 1}}>+</div>
  </div>
);

const Strip: React.FC<{lt: number; o: number}> = ({lt, o}) => {
  const k = prog(lt, 0.8, 4.0, CAMERA);
  const x = 150 + (STRIP.x1 - STRIP.x0 - 330) * k;
  const hop = Math.abs(Math.sin(k * Math.PI * 5)) * 16 * (k > 0 && k < 1 ? 1 : 0);
  const door = ARRIVE(prog(lt, 3.6, 4.2));
  return (
    <div style={{position: 'absolute', left: STRIP.x0, top: STRIP.top, width: STRIP.x1 - STRIP.x0, height: STRIP.h, opacity: o}}>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: 130, height: 96, background: '#1c1c1a', border: `2px solid ${C.mid}`, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 28, background: Green, color: '#fff', fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, textAlign: 'center', lineHeight: "28px"}}>FARMASI</div>
      </div>
      <div style={{position: 'absolute', left: 140, right: 140, bottom: 6, height: 0, borderTop: `4px dashed ${C.dim}`}} />
      <div style={{position: 'absolute', right: 0, bottom: 0, width: 96, height: 132, background: '#243247', border: `3px solid ${C.mid}`, boxSizing: 'border-box', opacity: 0.55 + 0.45 * door}}>
        <div style={{position: 'absolute', right: 12, top: 62, width: 10, height: 10, borderRadius: 5, background: BRAND.accent}} />
      </div>
      <Parcel x={x} y={STRIP.h - 66 - 6 - hop} r={Math.sin(k * 20) * 3 * (1 - k)} />
      <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid, opacity: prog(lt, 1.6, 2.2)}}>{UMP.walk}</div>
    </div>
  );
};

const Row: React.FC<{k: string; v: string; p: number}> = ({k, v, p}) => {
  const n = Math.floor(v.length * p);
  return (
    <div style={{minHeight: ROW_H, boxSizing: 'border-box', borderTop: '2px dashed #b9b09a', padding: '6px 28px', display: 'flex', gap: 22}}>
      <div style={{width: 130, flex: 'none', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: '#6b3f00', paddingTop: 8}}>{k}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: '44px', letterSpacing: -0.6, color: INK}}>
        {v.slice(0, n)}
        <span style={{opacity: p > 0 && p < 1 ? 1 : 0, color: Green}}>|</span>
      </div>
    </div>
  );
};

export const UbatScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const lab = ARRIVE(prog(lt, 4.2, 4.8));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={UMP.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 326, width: 850}}>
        <Reveal text={UMP.a} k={wordsK(lt, 0.3, UMP.a, 3.6)} hot={UMP.hotA} style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 520, width: 850}}>
        <Reveal text={UMP.b} k={wordsK(lt, 2.8, UMP.b, 3)} hot={UMP.hotB} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <Strip lt={lt} o={rise(t, a + 0.5)} />
      <div style={{position: 'absolute', left: 64, top: LABEL_TOP, width: 850, background: '#ece6d8', boxShadow: '0 30px 60px rgba(0,0,0,0.65)', opacity: lab, transform: `translateY(${(1 - lab) * 40}px) rotate(${-0.6 * (1 - lab)}deg)`}}>
        <div style={{height: 70, background: Green, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px'}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: '#fff'}}>{UMP.head}</div>
          <div style={{display: 'flex', gap: 4}}>
            {Array.from({length: 22}).map((_, i) => <div key={i} style={{width: i % 3 === 0 ? 6 : 3, height: 36, background: '#fff'}} />)}
          </div>
        </div>
        {UMP.rows.map((r, i) => <Row key={r.k} k={r.k} v={r.v} p={prog(lt, ROW_AT[i], ROW_AT[i] + 1.4)} />)}
      </div>
      <Src text={UMP.src} top={1468} o={rise(t, a + 1.0)} />
    </div>
  );
};
