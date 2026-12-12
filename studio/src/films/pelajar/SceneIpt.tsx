import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {IPT} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {ItemCard} from './Rail';

// IP: hostel desk plate in a sharp window. Three things arrive on the desk: a registration receipt (RM500), the laptop
// opens and glows (5,000), a loan folder (RM16.5 juta). Each has its card; the IPT.more line stays low from 4.4 s.
const WIN = {left: 64, top: 574, w: 850, h: 490};
const IMG_S = 850 / 941; // plate drawn at 850 px wide
const CROP_Y = 830 * IMG_S; // top of the window = plate y 830
const T = {line: 0.3, item: [2.4, 5.0, 7.6], more: 4.4};
const SCREEN = {back: [[424, 195], [781, 235]], top: [[398, 56], [798, 98]]};

const Receipt: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 692, top: 346 + (1 - k) * -420, opacity: k, transform: `rotate(${6 - (1 - k) * 14}deg)`, width: 132, height: 142, background: '#efe9d8', boxShadow: '0 14px 24px rgba(0,0,0,0.55)', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 90% 94%, 80% 100%, 70% 94%, 60% 100%, 50% 94%, 40% 100%, 30% 94%, 20% 100%, 10% 94%, 0 100%)', padding: '16px 14px', boxSizing: 'border-box'}}>
    <div style={{height: 6, width: '60%', background: 'rgba(30,28,24,0.4)', marginBottom: 10}} />
    <div style={{height: 6, width: '85%', background: 'rgba(30,28,24,0.25)', marginBottom: 10}} />
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 0, color: '#1b1710', marginTop: 16}}>RM500</div>
  </div>
);

const Folder: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 30 + (1 - k) * -360, top: 292, width: 224, height: 112, opacity: k, transform: 'rotate(-3deg)'}}>
    <div style={{position: 'absolute', left: 14, top: -20, width: 190, height: 40, background: '#fbf8ee', transform: 'rotate(2deg)'}} />
    <div style={{position: 'absolute', left: 0, top: -14, width: 90, height: 26, background: '#c9a35e', borderRadius: '8px 8px 0 0'}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 224, height: 112, background: '#d9b36c', boxShadow: '0 14px 24px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: '#2b1d05', letterSpacing: -0.5}}>RM16.5 juta</div>
    </div>
  </div>
);

const Screen: React.FC<{k: number}> = ({k}) => {
  const y = (i: number) => SCREEN.back[i][1] + (SCREEN.top[i][1] - SCREEN.back[i][1]) * k;
  const x = (i: number) => SCREEN.back[i][0] + (SCREEN.top[i][0] - SCREEN.back[i][0]) * k;
  const pts = `${SCREEN.back[0].join(',')} ${SCREEN.back[1].join(',')} ${x(1)},${y(1)} ${x(0)},${y(0)}`;
  const cx = (x(0) + x(1)) / 2;
  const cy = (y(0) + y(1) + SCREEN.back[0][1] + SCREEN.back[1][1]) / 4;
  return (
    <>
      <div style={{position: 'absolute', left: cx - 280, top: cy - 160, width: 560, height: 320, opacity: k * 0.55, background: 'radial-gradient(ellipse at center, rgba(255,214,120,0.75) 0%, rgba(255,176,0,0) 70%)'}} />
      <svg width={850} height={500} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, k * 3)}}>
        <polygon points={pts} fill="#f6f1e2" stroke="#2a2a28" strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: cx - 130, top: cy - 36, width: 260, textAlign: 'center', transform: 'rotate(5deg)', opacity: prog(k, 0.55, 1), fontFamily: SANS, fontWeight: 800, fontSize: 62, letterSpacing: -2, color: '#1b1710'}}>5,000</div>
    </>
  );
};

export const IptScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const push = prog(lt, 0, b - a);
  const ks = T.item.map((s) => ARRIVE(prog(lt, s, s + 0.9)));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={IPT.kicker} t={t} s={a} />
      <Say text={IPT.line} top={430} k={wordsK(lt, T.line, IPT.line, 3.4)} size={48} weight={800} hot={IPT.hot} />
      <div style={{position: 'absolute', left: WIN.left, top: WIN.top, width: WIN.w, height: WIN.h, overflow: 'hidden', opacity: rise(t, a + 0.2, 0.5), border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '60% 60%', transform: `scale(${1 + 0.07 * push})`}}>
          <Img src={staticFile('pelajar/gen/hostel.png')} style={{position: 'absolute', left: 0, top: -CROP_Y, width: 850, height: Math.round(1672 * IMG_S)}} />
          <Receipt k={ks[0]} />
          <Screen k={ks[1]} />
          <Folder k={ks[2]} />
        </div>
      </div>
      <Src text={IPT.src} top={1072} o={rise(t, a + 1.0, 0.4)} />
      {IPT.items.map((it, i) => {
        const inK = rise(t, a + T.item[i] + 0.3, 0.45);
        const outK = i < 2 ? prog(lt, T.item[i + 1] - 0.1, T.item[i + 1] + 0.2) : 0;
        return <ItemCard key={it.key} item={it} left={64} top={1112} w={850} o={inK * (1 - outK)} bigSize={58} />;
      })}
      <Say text={IPT.more} top={1338} k={wordsK(lt, T.more, IPT.more, 3.2)} size={38} weight={600} width={850} />
    </div>
  );
};
void BRAND;
