import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {RULES} from './data';
import {Kicker, Reveal, Src, SRC, env, rise, wordsK} from './ui';

// RL: paper checklist, three boxes tick one by one.
const Tick: React.FC<{k: number}> = ({k}) => (
  <svg width={80} height={80} viewBox="0 0 80 80" style={{position: 'absolute', left: -4, top: -14}}>
    <path d="M10 42 L32 62 L72 8" fill="none" stroke={BRAND.accent} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
  </svg>
);

export const RulesScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const e = env(t, a, b);
  const lt = t - a;
  const cardO = rise(lt, 0.8, 0.7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: e}}>
      <Kicker text={RULES.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 312, width: 850}}>
        <Reveal text={RULES.line} k={wordsK(lt, 0.2, RULES.line, 3.4)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '57px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 540, width: 850, boxSizing: 'border-box', padding: '34px 40px 30px', background: '#ece6d8', opacity: cardO, transform: `translateY(${(1 - cardO) * 60}px) rotate(${-1.6 + Math.sin(lt * 0.7) * 0.3}deg)`, boxShadow: '0 34px 70px rgba(0,0,0,0.7)'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 5, color: '#6b655a', paddingBottom: 14, borderBottom: '3px solid #2a2722'}}>SENARAI SEMAK</div>
        {RULES.items.map((it, i) => {
          const k = prog(lt, 2 + i, 2.5 + i);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 28, padding: '26px 0', borderBottom: i < 2 ? '2px solid rgba(42,39,34,0.2)' : 'none'}}>
              <div style={{position: 'relative', flex: '0 0 56px', width: 56, height: 56, marginTop: 6, boxSizing: 'border-box', border: '5px solid #2a2722', background: '#f6f1e4'}}>
                <Tick k={k} />
              </div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: '52px', letterSpacing: -0.4, color: '#1b1915'}}>{it}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 64, top: 1210, width: 850, opacity: rise(lt, 5.4), transform: `translateY(${(1 - rise(lt, 5.4)) * 20}px)`, fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: '40px', color: SRC}}>{RULES.note}</div>
      <Src text={RULES.src} top={1420} o={rise(lt, 6.2)} />
    </div>
  );
};
