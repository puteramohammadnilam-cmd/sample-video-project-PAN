import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {REACT} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// The row in three equal grey cards: who urged an apology, Khoo's own words, and the Menteri Besar's officer. No amber, no ranking.
const Box: React.FC<{k: number; top: number; who?: string; children: React.ReactNode}> = ({k, top, who, children}) => (
  <div style={{position: 'absolute', left: 64, top, width: 850, boxSizing: 'border-box', padding: '22px 30px', background: 'rgba(18,18,17,0.95)', borderLeft: `10px solid ${C.mid}`, opacity: k, transform: `translateY(${(1 - k) * 34}px)`}}>
    {who ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 2, color: C.mid, marginBottom: 10}}>{who}</div> : null}
    {children}
  </div>
);
const big = {fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '64px', letterSpacing: -0.9, color: C.ink} as const;

export const ReactScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-prog(lt, 0, 12) * 8}px)`}}>
      <Kicker text={REACT.kicker} t={t} s={a} />
      <Box k={ARRIVE(prog(lt, 0.3, 0.8))} top={340}>
        <Reveal text={REACT.a} k={wordsK(t, a + 0.5, REACT.a, 3.2)} style={big} />
      </Box>
      <Box k={ARRIVE(prog(lt, 3.4, 3.9))} top={600} who={REACT.who}>
        <Reveal text={`“${REACT.quote}”`} k={wordsK(t, a + 3.7, REACT.quote, 3.2)} style={big} />
        <div style={{marginTop: 14, opacity: rise(t, a + 6.0, 0.4)}}>
          <Reveal text={REACT.note} k={wordsK(t, a + 6.1, REACT.note, 3.4)} style={{...big, fontSize: 38, lineHeight: '48px', fontWeight: 600, color: C.mid}} />
        </div>
      </Box>
      <Box k={ARRIVE(prog(lt, 8.4, 8.9))} top={1150} who={REACT.whoB}>
        <Reveal text={REACT.b} k={wordsK(t, a + 8.7, REACT.b, 3.0)} style={big} />
      </Box>
      <Src text={REACT.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
