import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {APPLY} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// AP: the YPJ portal. The live page is an admin login (tried 19 Nov), so it is NOT shown: a plain address card instead,
// with the URL typed into the bar, then the same address large. No fake page.
const T = {a: 0.3, b: 2.4, card: 3.4, type: 3.9};

export const ApplyScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const typed = Math.floor(prog(lt, T.type, T.type + 1.1) * APPLY.url.length);
  const cursorOn = Math.floor(t * 2.2) % 2 === 0;
  const k = ARRIVE(prog(lt, T.card, T.card + 0.6));
  const push = prog(lt, T.card, b - a);
  const big = ARRIVE(prog(lt, T.type + 1.3, T.type + 1.9));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={APPLY.kicker} t={t} s={a} />
      <Say text={APPLY.a} top={430} k={wordsK(lt, T.a, APPLY.a, 3.4)} size={64} weight={800} />
      <Say text={APPLY.b} top={650} k={wordsK(lt, T.b, APPLY.b, 3.2)} size={46} weight={700} hot={APPLY.hot} />
      <div style={{position: 'absolute', left: 64, top: 1000, width: 850, opacity: k, transformOrigin: '50% 0%', transform: `translateY(${(1 - k) * 40}px) scale(${1 + 0.05 * push})`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, background: '#121211'}}>
        <div style={{height: 84, background: '#2a2a28', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
          {['#5a5a56', '#5a5a56', '#5a5a56'].map((c, i) => <div key={i} style={{width: 16, height: 16, borderRadius: '50%', background: c}} />)}
          <div style={{flex: 1, height: 54, borderRadius: 27, background: '#0c0c0b', display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: 1, color: C.ink}}>
            {APPLY.url.slice(0, typed)}
            <span style={{display: 'inline-block', width: 3, height: 34, marginLeft: 3, background: cursorOn ? BRAND.accent : 'transparent'}} />
          </div>
        </div>
        <div style={{height: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <div style={{opacity: big, transform: `translateY(${(1 - big) * 20}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 76, letterSpacing: -2, color: BRAND.accent}}>{APPLY.url}</div>
          <div style={{height: 6, width: 660 * big, background: BRAND.accent}} />
        </div>
      </div>
      <Src text={APPLY.src} top={1452} o={rise(t, a + 4.6, 0.4)} />
    </div>
  );
};
