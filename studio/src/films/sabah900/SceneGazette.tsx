import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {GAZETTE} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';
import {Bar, DocWindow, Key} from './Doc';

// Real artifact: the gazetted order itself (crops of P.U.(A) 271, page 2). The amounts lines are marked, then restated big underneath.
const RATIO = 1936 / 646; // pua271_text.png: the paragraph of the order that carries the amounts, cropped from page 2
// z stays 1: the text is justified edge to edge, so the window width IS the text width and no word is cut.
const PATH: Key[] = [{s: 0, cx: 0.5, cy: 0.5, z: 1.0}];
const BARS: Bar[] = [{x0: 0.02, x1: 0.98, y: 0.969, band: 0.214, at: 2.8}];

export const GazetteScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={GAZETTE.kicker} t={t} s={a} />
      <DocWindow file="sabah900/pua271_text.png" ratio={RATIO} top={340} h={Math.round(850 / RATIO) + 14} bg="#ffffff" lt={lt} path={PATH} bars={BARS} o={rise(t, a + 0.1, 0.4)} />
      <div style={{position: 'absolute', left: 64, top: 704, width: 850, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, color: C.mid, opacity: rise(t, a + 0.6)}}>{GAZETTE.label}</div>
      <div style={{position: 'absolute', left: 64, top: 770, width: 850}}>
        <Reveal text={GAZETTE.a} k={wordsK(t, a + 0.8, GAZETTE.a, 3.2)} hot={GAZETTE.hotA} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '68px', letterSpacing: -1.3, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 1060, width: 850, opacity: rise(t, a + 5.0, 0.4)}}>
        <Reveal text={GAZETTE.b} k={wordsK(t, a + 5.0, GAZETTE.b, 3.4)} hot={GAZETTE.hotB} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', letterSpacing: -0.9, color: C.ink}} />
      </div>
      <Src text={GAZETTE.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
