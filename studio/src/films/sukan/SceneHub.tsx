import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, drift, prog} from '../../lib/motion';
import {HUB} from './data';
import {Credit, Kicker, Loupe, Say, Src, SRC, env, rise, wordsK} from './ui';

// Hub (line MA): the real stadium photo from slide 297 with a slow push; a site hoarding (amber hazard stripes) drops over its lower edge: NAIK TARAF, RM6.8 JUTA.
// Local timeline (s after line start): photo 0.2, hoarding lands 0.9, line 1.8, loupe 3.4, note 5.0, all text in by 6.4.
const PHOTO = {top: 330, h: 300, w: 850};
const BOARD = {top: 586, h: 206};
const SLIDE = 994; // slide 297 scaled so the photo (x 0.075 to 0.93) fills 850 px

const Hoarding: React.FC<{lt: number}> = ({lt}) => {
  const drop = prog(lt, 0.9, 1.5, STAMP);
  const vis = prog(lt, 0.85, 1.0);
  const stripes = 'repeating-linear-gradient(-45deg, #FFB000 0 22px, #050505 22px 44px)';
  return (
    <div style={{position: 'absolute', left: 64, top: BOARD.top, width: PHOTO.w, height: BOARD.h, opacity: vis, transform: `translateY(${(1 - drop) * -260}px)`, background: '#0b0b0a', boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 18, background: stripes}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: stripes}} />
      <div style={{position: 'absolute', left: 30, top: 32, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 6, color: C.mid}}>{HUB.signTag}</div>
      <div style={{position: 'absolute', left: 26, top: 66, display: 'flex', gap: 28, alignItems: 'baseline', fontFamily: SANS, fontWeight: 800, fontSize: 118, lineHeight: '120px', letterSpacing: -4}}>
        <span style={{color: BRAND.accent}}>{HUB.sign[0]}</span>
        <span style={{color: C.ink}}>{HUB.sign[1]}</span>
      </div>
    </div>
  );
};

export const HubScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const pIn = ARRIVE(prog(lt, 0.1, 0.7));
  const push = prog(lt, 0, b - a);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HUB.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: PHOTO.top, width: PHOTO.w, height: PHOTO.h, overflow: 'hidden', opacity: pIn, transform: `translateY(${(1 - pIn) * 30}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
        <Img src={staticFile('sukan/slide297.png')} style={{position: 'absolute', left: -0.075 * SLIDE - push * 30, top: -0.15 * SLIDE, width: SLIDE, height: SLIDE, transformOrigin: '40% 20%', transform: `scale(${1.02 + 0.1 * push})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 140, background: 'linear-gradient(to top, rgba(5,5,5,0.9), rgba(5,5,5,0))'}} />
      </div>
      <div style={{transform: drift(t)}}>
        <Hoarding lt={lt} />
      </div>
      <Say text={HUB.line} top={836} k={wordsK(lt, 1.8, HUB.line, 4.5)} size={52} weight={800} />
      <Credit top={1010} o={rise(t, a + 3.4)} text={HUB.slide} />
      <Loupe file="sukan/slide297.png" ratio={1} top={1046} w={850} x0={0.1} x1={0.88} y0={0.765} y1={0.865} o={rise(t, a + 3.4, 0.5)} k={prog(lt, 3.9, 5.0)} mark={{x0: 0.108, x1: 0.86, y1: 0.865}} />
      <Say text={HUB.note} top={1230} k={wordsK(lt, 5.0, HUB.note, 4.5)} size={42} weight={600} color={SRC} />
      <Src text={HUB.src} top={1360} o={rise(t, a + 5.2)} />
    </div>
  );
};
