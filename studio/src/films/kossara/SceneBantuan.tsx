import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {BANTUAN} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {Pot} from './Drawings';

// Bantuan (line BS). Local timeline: A 0.2; ruler RM200 to RM800 slides 0.9 to 3.2; Hari Raya text 3.6 (pie metaphor dropped: must read literally);
// Dapur Kasih 9.0 (pot steams).
const RULER_TOP = 560;
const RULER_W = 850;

const Ruler: React.FC<{t: number; a: number; lt: number}> = ({t, a, lt}) => {
  const k = prog(lt, 0.9, 3.2, CAMERA);
  const o = rise(t, a + 0.7, 0.4);
  return (
    <div style={{position: 'absolute', left: 64, top: RULER_TOP, width: RULER_W, height: 190, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 78, width: RULER_W, height: 14, background: '#26261f'}} />
      <div style={{position: 'absolute', left: 0, top: 78, width: RULER_W * k, height: 14, background: BRAND.accent}} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{position: 'absolute', left: (i / 6) * (RULER_W - 4), top: 70, width: 4, height: 30, background: '#4a4a47'}} />)}
      <div style={{position: 'absolute', left: Math.max(0, RULER_W * k - 12), top: 58, width: 24, height: 54, background: C.ink, borderRadius: 6, boxShadow: '0 8px 16px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 112, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.ink}}>{BANTUAN.from}</div>
      <div style={{position: 'absolute', right: 0, top: 112, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: BRAND.accent, opacity: prog(lt, 2.6, 3.2)}}>{BANTUAN.to}</div>
      <div style={{position: 'absolute', left: 0, top: 6, fontFamily: SANS, fontWeight: 700, fontSize: 44, color: C.ink}}>{BANTUAN.unit}</div>
      <div style={{position: 'absolute', right: 0, top: 10, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.ink, border: `3px solid ${C.mid}`, padding: '2px 12px', background: 'rgba(5,5,5,0.7)'}}>{BANTUAN.slide}</div>
    </div>
  );
};

export const BantuanScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={BANTUAN.kicker} t={t} s={a} />
      <Say text={BANTUAN.a} top={320} k={wordsK(lt, 0.2, BANTUAN.a, 3.4)} size={52} weight={800} hot={BANTUAN.hotA} />
      <Ruler t={t} a={a} lt={lt} />
      <div style={{position: 'absolute', left: 0, top: 830, width: 850}}>
        <Say text={BANTUAN.b} top={0} k={wordsK(lt, 3.6, BANTUAN.b, 5.0)} size={44} weight={800} hot={BANTUAN.hotB} o={rise(t, a + 3.6, 0.3)} width={850} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1150, opacity: rise(t, a + 9.0, 0.4)}}>
        <Pot size={200} t={lt} />
      </div>
      <div style={{position: 'absolute', left: 290, top: 1190, width: 620}}>
        <Say text={BANTUAN.c} top={0} k={wordsK(lt, 9.0, BANTUAN.c, 2.4)} size={44} weight={800} hot={BANTUAN.hotC} o={rise(t, a + 9.0, 0.3)} width={620} />
      </div>
      <Src text={BANTUAN.src} top={1440} o={rise(t, a + 9.6)} />
    </div>
  );
};
