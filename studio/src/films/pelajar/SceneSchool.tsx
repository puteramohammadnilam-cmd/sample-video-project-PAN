import React from 'react';
import {BRAND} from '../../lib/theme';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {SCHOOL} from './data';
import {Kicker, Loupe, Say, Src, env, rise, wordsK} from './ui';
import {ItemCard, RailScene} from './Rail';

// SK: SCHOOL.line, then a school-supply bundle is packed piece by piece (4 exercise books, uniform shirt, amber strap)
// beside the Back to School card; a loupe on the real slide (112,000 murid line); then the asnaf card.
void RailScene;
const T = {line: 0.3, card1: 2.6, packs: [3.0, 3.4, 3.8, 4.2], shirt: 4.7, strap: 5.4, loupe: 5.6, card2: 6.6};
const BOOKS = [
  {c: '#6fa0c8', w: 230, o: 0},
  {c: '#d98aa0', w: 220, o: 8},
  {c: '#8cc09a', w: 236, o: -6},
  {c: '#cfc8b4', w: 226, o: 4},
];
const SLIDE = {file: 'pelajar/slide277.png', ratio: 1, x0: 0.086, x1: 0.843, y0: 0.7135, y1: 0.7925};

const Pack: React.FC<{t: number; a: number}> = ({t, a}) => {
  const lt = t - a;
  const bookY = [262, 224, 186, 148];
  const shirtK = ARRIVE(prog(lt, T.shirt, T.shirt + 0.5));
  const strapK = ARRIVE(prog(lt, T.strap, T.strap + 0.5));
  return (
    <div style={{position: 'absolute', left: 632, top: 684, width: 282, height: 330}}>
      <div style={{position: 'absolute', left: 14, top: 300, width: 250, height: 18, borderRadius: '50%', background: 'rgba(0,0,0,0.55)', filter: 'blur(8px)'}} />
      {BOOKS.map((bk, i) => {
        const k = ARRIVE(prog(lt, T.packs[i], T.packs[i] + 0.45));
        return (
          <div key={i} style={{position: 'absolute', left: 26 + (240 - bk.w) / 2 + bk.o, top: bookY[i] + (1 - k) * -200, width: bk.w, height: 34, background: bk.c, opacity: k, borderRadius: 3, boxShadow: '0 6px 14px rgba(0,0,0,0.5)', borderLeft: '10px solid rgba(0,0,0,0.25)'}}>
            <div style={{position: 'absolute', right: 20, top: 10, width: 60, height: 6, background: 'rgba(0,0,0,0.25)'}} />
          </div>
        );
      })}
      <svg width={282} height={150} viewBox="0 0 282 150" style={{position: 'absolute', left: 0, top: 4, opacity: shirtK, transform: `translateY(${(1 - shirtK) * -180}px)`}}>
        <path d="M40 50 L110 50 L141 78 L172 50 L242 50 L248 140 L34 140 Z" fill="#e7e3f3" stroke="#a9a3c4" strokeWidth={3} strokeLinejoin="round" />
        <path d="M110 50 L141 78 L125 100 L98 70 Z M172 50 L141 78 L157 100 L184 70 Z" fill="#ffffff" stroke="#a9a3c4" strokeWidth={3} strokeLinejoin="round" />
        {[88, 104, 120].map((y) => <circle key={y} cx={141} cy={y + 12} r={4} fill="#a9a3c4" />)}
        <rect x={196} y={96} width={34} height={30} fill="none" stroke="#a9a3c4" strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 6, top: 118, width: 270 * strapK, height: 10, background: BRAND.accent, boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} />
    </div>
  );
};

export const SchoolScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const [c1, c2] = SCHOOL.items;
  const loupe = rise(t, a + T.loupe, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={SCHOOL.kicker} t={t} s={a} />
      <Say text={SCHOOL.line} top={430} k={wordsK(lt, T.line, SCHOOL.line, 3.4)} size={48} weight={800} hot={SCHOOL.hot} />
      <ItemCard item={c1} left={64} top={680} w={548} o={rise(t, a + T.card1, 0.5)} bigSize={66} />
      <Pack t={t} a={a} />
      <Loupe file={SLIDE.file} ratio={SLIDE.ratio} top={1030} w={850} x0={SLIDE.x0} x1={SLIDE.x1} y0={SLIDE.y0} y1={SLIDE.y1} o={loupe} k={prog(lt, T.loupe + 0.5, T.loupe + 1.2)} mark={{x0: 0.243, x1: 0.404, y1: 0.7514}} />
      <ItemCard item={c2} left={64} top={1196} w={850} o={rise(t, a + T.card2, 0.5)} />
      <Src text={SCHOOL.src} top={1452} o={rise(t, a + T.card2 + 0.4, 0.4)} />
    </div>
  );
};
