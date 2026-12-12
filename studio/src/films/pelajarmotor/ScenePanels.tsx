import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {PANELS} from './data';
import {Cite} from './Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Two separate panels (different measures, different places): national deaths, KL arrests. Partial years outlined.
type Val = {y: string; n: number; part?: boolean};
const Panel: React.FC<{title: string; vals: Val[]; src: string; top: number; t: number; a: number; at: number; color: string}> = ({title, vals, src, top, t, a, at, color}) => {
  const lt = t - a;
  const max = Math.max(...vals.map((v) => v.n));
  return (
    <>
      <div style={{position: 'absolute', left: 64, top, width: 850, opacity: rise(t, a + at), fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 2, color: C.ink}}>{title}</div>
      {vals.map((v, i) => {
        const k = prog(lt, at + 0.4 + i * 0.35, at + 0.9 + i * 0.35, ARRIVE);
        const w = (v.n / max) * 560 * k;
        const y = top + 82 + i * 78;
        return (
          <React.Fragment key={v.y}>
            <div style={{position: 'absolute', left: 64, top: y + 10, width: 200, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, opacity: k}}>{v.y}</div>
            <div style={{position: 'absolute', left: 270, top: y, width: w, height: 50, opacity: k > 0.02 ? 1 : 0, boxSizing: 'border-box', background: v.part ? 'transparent' : color, border: v.part ? `3px dashed ${color}` : 'none'}} />
            <div style={{position: 'absolute', left: 270 + (v.n / max) * 560 + 16, top: y - 2, opacity: k, fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -1.2, color}}>{v.n}</div>
          </React.Fragment>
        );
      })}
      <Cite text={src} top={top + 82 + vals.length * 78 + 4} o={rise(t, a + at + 1.4)} />
    </>
  );
};
export const PanelsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={PANELS.kicker} t={t} s={a} />
      <Panel {...PANELS.a} top={340} t={t} a={a} at={0.4} color="#d6d3ca" />
      <Panel {...PANELS.b} top={760} t={t} a={a} at={4.4} color={BRAND.accent} />
      <div style={{position: 'absolute', left: 64, top: 1230, width: 850}}>
        <Reveal text={PANELS.note} k={wordsK(lt, 8.0, PANELS.note, 3.2)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: '46px', letterSpacing: -0.5, color: C.ink}} />
      </div>
    </div>
  );
};
