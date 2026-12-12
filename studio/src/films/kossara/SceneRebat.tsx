import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {REBAT, REBAT_CLIP_END, REBAT_WORDS} from './data';
import {Kicker, Loupe, Say, Src, env, rise, wordsK} from './ui';
import {BOX, ClipBox, Karaoke} from './ClipBox';
import {MayCalendar, StrataBill} from './Drawings';

// Cukai petak rebate (line CP). Local timeline: clip 0.3 to 6.9, ring on 31 Mei 4.4, bill + calendar fade 7.2 to 7.8 so the stamps sit on clear ground, slide028 + stamps from 7.2, 10% stamp 7.9, 5% stamp 9.4.
const TOP = 330; // clear of the kicker (ends ~y 300)
const CLIP_AT = 0.3;

const Stamp: React.FC<{k: number; rot: number; big: string; small: string; hot?: boolean; left: number; top: number}> = ({k, rot, big, small, hot, left, top}) => (
  <div style={{position: 'absolute', left, top, opacity: Math.min(1, k * 3), transform: `rotate(${rot}deg) scale(${1.9 - 0.9 * STAMP(k)})`, border: `7px solid ${hot ? BRAND.accent : '#8c8c88'}`, background: 'rgba(5,5,5,0.86)', padding: '6px 20px', textAlign: 'center'}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: '76px', letterSpacing: -2, color: hot ? BRAND.accent : '#b5b1a7'}}>{big}</div>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: hot ? C.ink : '#8c8c88'}}>{small}</div>
  </div>
);

export const RebatScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const clipO = 1 - prog(lt, 6.9, 7.3);
  const docO = rise(t, a + 7.1, 0.5);
  const k10 = prog(lt, 7.9, 8.4);
  const k5 = prog(lt, 9.4, 9.9);
  const bill = prog(lt, 2.0, 2.6);
  const billO = 1 - prog(lt, 7.2, 7.8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={REBAT.kicker} t={t} s={a} />
      {lt < 7.4 ? <ClipBox file={REBAT.file} t={t} a={a + CLIP_AT} top={TOP} who={REBAT.who} o={clipO} /> : null}
      {lt < 7.4 ? <div style={{opacity: clipO}}><Karaoke words={REBAT_WORDS} end={REBAT_CLIP_END} lt={lt - CLIP_AT} top={TOP + BOX.h + 28} /></div> : null}
      <div style={{position: 'absolute', left: 64, top: TOP + 360, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid, opacity: docO}}>{REBAT.docLabel}</div>
      <Loupe file="kossara/slide028.png" ratio={1} top={TOP + 70} w={850} x0={0.09} x1={0.88} y0={0.5} y1={0.76} o={docO} k={prog(lt, 7.6, 8.4)} mark={{x0: 0.11, x1: 0.34, y1: 0.632}} />
      <div style={{position: 'absolute', left: 64, top: 730, width: 850, opacity: docO}}>
        <Say text={REBAT.compare} top={0} k={wordsK(lt, 7.4, REBAT.compare, 3.4)} size={46} weight={800} hot={REBAT.hotCompare} />
      </div>
      <Say text={REBAT.explain} top={TOP + BOX.h + 160} k={wordsK(lt, 2.3, REBAT.explain, 3.6)} size={44} weight={700} hot={REBAT.hotExplain} o={rise(t, a + 2.3, 0.3)} />
      <div style={{position: 'absolute', left: 64, top: 1100, opacity: rise(t, a + 1.9, 0.5) * billO, transform: 'rotate(-1.2deg)'}}>
        <StrataBill w={520} k={bill} />
      </div>
      <div style={{position: 'absolute', left: 614, top: 1090, opacity: rise(t, a + 2.2, 0.5) * billO}}>
        <MayCalendar w={300} ring={prog(lt, 4.4, 5.4)} />
      </div>
      <Stamp k={k10} rot={-9} big="10%" small="BELANJAWAN 2026" left={64} top={1150} />
      <Stamp k={k5} rot={5} big="5%" small="BELANJAWAN 2027" hot left={440} top={1290} />
      <Src text={REBAT.src} top={1490} o={rise(t, a + 2.8)} />
    </div>
  );
};
