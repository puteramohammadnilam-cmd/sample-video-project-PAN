import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {WHO} from './data';
import {Src, env, rise} from './ui';

// Two lanyard ID cards swing in one after the other. Drawn: strap, clip, body, blank photo square. No face, no logo.
const CARD_W = 850;
const swing = (lt: number, s: number, amp = 14): number => {
  const k = Math.max(0, lt - s);
  return amp * Math.exp(-1.6 * k) * Math.cos(2 * Math.PI * 0.8 * k) + 0.4 * Math.sin(lt * 1.2 + s);
};

type CardData = {who: string; who2: string; gets: string; when: string; from?: string};

const Card: React.FC<{d: CardData; top: number; h: number; lt: number; s: number; bigSize: number}> = ({d, top, h, lt, s, bigSize}) => {
  const k = ARRIVE(prog(lt, s, s + 0.7));
  const big = ARRIVE(prog(lt, s + 0.9, s + 1.4));
  const STRAP = 150;
  return (
    <div style={{position: 'absolute', left: 64, top: top - STRAP, width: CARD_W, height: h + STRAP, opacity: Math.min(1, k * 2), transformOrigin: `${CARD_W / 2}px 0px`, transform: `translateY(${(1 - k) * -260}px) rotate(${swing(lt, s + 0.2)}deg)`}}>
      <div style={{position: 'absolute', left: CARD_W / 2 - 22, top: 0, width: 44, height: STRAP, background: '#2f2d29', borderLeft: `3px solid ${C.line}`, borderRight: `3px solid ${C.line}`, boxSizing: 'border-box', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 70%)'}} />
      <div style={{position: 'absolute', left: CARD_W / 2 - 30, top: STRAP - 28, width: 60, height: 40, background: '#8c8880', borderRadius: 6}} />
      <div style={{position: 'absolute', left: 0, top: STRAP, width: CARD_W, height: h, boxSizing: 'border-box', background: '#171715', border: `3px solid ${C.line}`, borderRadius: 18, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 14, background: BRAND.accent}} />
        <div style={{position: 'absolute', left: 30, top: 44, width: 130, height: 130, background: '#2a2926', border: `3px solid ${C.line}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 38, top: 24, width: 54, height: 54, borderRadius: '50%', background: '#3d3b36'}} />
          <div style={{position: 'absolute', left: 14, top: 86, width: 102, height: 80, borderRadius: '50px 50px 0 0', background: '#3d3b36'}} />
        </div>
        <div style={{position: 'absolute', left: 184, top: 38, width: CARD_W - 184 - 28}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: '42px', letterSpacing: -0.6, color: C.ink}}>{d.who}</div>
          <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '34px', color: C.mid}}>{d.who2}</div>
        </div>
        <div style={{position: 'absolute', left: 30, bottom: d.from ? 140 : 78, opacity: big, transform: `translateY(${(1 - big) * 24}px)`, fontFamily: SANS, fontWeight: 800, fontSize: bigSize, lineHeight: 1, letterSpacing: -2, color: BRAND.accent, whiteSpace: 'nowrap'}}>{d.gets.toUpperCase()}</div>
        <div style={{position: 'absolute', left: 30, bottom: d.from ? 100 : 30, opacity: big, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2, color: C.ink}}>{d.when}</div>
        {d.from ? <div style={{position: 'absolute', left: 30, bottom: 18, width: CARD_W - 60, opacity: big, fontFamily: MONO, fontWeight: 400, fontSize: 26, letterSpacing: 0.5, color: C.mid}}>{d.from}</div> : null}
      </div>
    </div>
  );
};

export const WhoScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 262, width: 850, opacity: rise(t, a), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.mid}}>{WHO.kicker}</div>
      <Card d={WHO.a} top={420} h={390} lt={lt} s={0.3} bigSize={76} />
      <Card d={WHO.b} top={940} h={450} lt={lt} s={3.0} bigSize={76} />
      <div style={{position: 'absolute', left: 64, top: 1420, width: 850, opacity: rise(t, a + 6.2), fontFamily: SANS, fontWeight: 500, fontSize: 32, lineHeight: '40px', color: C.mid}}>{WHO.note}</div>
      <Src text={WHO.src} top={1500} o={rise(t, a + 1)} />
    </div>
  );
};
