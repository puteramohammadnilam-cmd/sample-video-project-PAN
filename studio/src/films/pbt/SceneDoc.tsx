import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {DOC} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// KL-only beat: Datuk Bandar and the advisory board are appointed, no councillors. DBKL tower photo with a slow push, credited.
export const DocScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k = prog(lt, 0, 5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={DOC.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850}}>
        <Reveal text={DOC.a} k={wordsK(t, a + 0.1, DOC.a, 6)} hot={DOC.hotA} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.4, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 640, width: 850, height: 760, overflow: 'hidden', border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile('pbt/dbkl.jpg')} style={{width: 850, height: 1133, objectFit: 'cover', transform: `translateY(${-90 - 120 * k}px) scale(${1.0 + 0.06 * k})`, transformOrigin: '50% 30%'}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1430, width: 850, fontFamily: MONO, fontSize: 22, letterSpacing: 1.2, color: '#d6d0c4', opacity: rise(t, a + 0.4)}}>{DOC.cap}</div>
      <Src text={DOC.src} top={1480} o={rise(t, a + 0.6)} />
    </div>
  );
};
