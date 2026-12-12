import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, drift, prog} from '../../lib/motion';
import {Cite} from '../pelajarmotor/Parts';
import {BRAND} from '../../lib/theme';
import {Kicker, env, rise, wordsK} from '../pa/ui';

/** Word reveal like pa/ui Reveal, but each word is nowrap with the space outside, so "undang-undang" never breaks at its hyphen. */
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const Reveal: React.FC<{text: string; k: number; hot?: string[]; style?: React.CSSProperties}> = ({text, k, hot = [], style}) => {
  const w = text.split(' ');
  return (
    <span style={style}>
      {w.map((x, i) => (
        <React.Fragment key={i}>
          <span style={{whiteSpace: 'nowrap', opacity: clamp01(k * (w.length + 2) - i), color: hot.includes(x) ? BRAND.accent : undefined}}>{x}</span>
          {i < w.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};

// A beat as a flowing column: lines (each with its own SUMBER chip), a real headline crop, a photo, a speaker row.
// Heights are estimated from text length (1500 / size chars per 850 px line), so check every beat with stills.
type Base = {at: number};
export type StackItem = Base &
  (
    | {k: 'line'; text: string; size: number; weight?: number; hot?: string[]; src?: string; calc?: boolean; rule?: boolean}
    | {k: 'plate'; file: string; ratio: number; label: string}
    | {k: 'photo'; file: string; h: number; label: string; origin?: string}
    | {k: 'speaker'; file: string; who: string; text: string; src: string; label: string; focus?: string; zoom?: number}
  );

const X = 64;
const TW = 850;
const GAP = 34;
const CHIP_H = 44;
const lineH = (size: number) => Math.round(size * 1.24);
const linesOf = (text: string, size: number, width = TW) => Math.ceil(text.length / ((1720 / size) * (width / TW)));
const SPK = {img: 230, gap: 28, size: 42};
const SPK_W = TW - SPK.img - SPK.gap;
const whoLines = (who: string) => Math.ceil((who.length * 14) / SPK_W);

const heightOf = (it: StackItem): number => {
  switch (it.k) {
    case 'line':
      return linesOf(it.text, it.size) * lineH(it.size) + (it.src ? CHIP_H + 10 : 0);
    case 'plate':
      return Math.round(TW / it.ratio) + 40;
    case 'photo':
      return it.h + 40;
    case 'speaker':
      return Math.max(SPK.img + 34, 12 + whoLines(it.who) * 28 + linesOf(it.text, SPK.size, SPK_W) * lineH(SPK.size)) + CHIP_H + 10;
  }
};

const Chip: React.FC<{text: string; top: number; o: number; calc?: boolean}> = ({text, top, o, calc}) => <Cite text={text} top={top} o={o} calc={calc} />;
const Label: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <div style={{position: 'absolute', left: X, top, opacity: o, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{text}</div>
);

const Item: React.FC<{it: StackItem; top: number; t: number; a: number; b: number}> = ({it, top, t, a, b}) => {
  const lt = t - a;
  const k = rise(t, a + it.at, 0.45);
  if (it.k === 'line') {
    const textH = linesOf(it.text, it.size) * lineH(it.size);
    return (
      <>
        <div style={{position: 'absolute', left: it.rule ? X + 22 : X, top, width: it.rule ? TW - 22 : TW, opacity: k, borderLeft: it.rule ? `4px solid ${C.dim}` : undefined, paddingLeft: it.rule ? 18 : 0, marginLeft: it.rule ? -22 : 0}}>
          <Reveal text={it.text} k={wordsK(lt, it.at, it.text, 3.4)} hot={it.hot} style={{fontFamily: SANS, fontWeight: it.weight ?? 700, fontSize: it.size, lineHeight: `${lineH(it.size)}px`, letterSpacing: -it.size * 0.02, color: C.ink}} />
        </div>
        {it.src ? <Chip text={it.src} top={top + textH + 10} o={rise(t, a + it.at + 0.6)} calc={it.calc} /> : null}
      </>
    );
  }
  if (it.k === 'plate') {
    const h = Math.round(TW / it.ratio);
    return (
      <>
        <div style={{position: 'absolute', left: X, top, width: TW, height: h, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
          <Img src={staticFile(it.file)} style={{width: TW, height: h, transformOrigin: '8% 40%', transform: `scale(${1 + 0.05 * prog(lt, it.at, b - a, CAMERA)})`}} />
        </div>
        <Label text={it.label} top={top + h + 10} o={k} />
      </>
    );
  }
  if (it.k === 'photo') {
    return (
      <>
        <div style={{position: 'absolute', left: X, top, width: TW, height: it.h, overflow: 'hidden', border: `2px solid ${C.line}`, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
          <Img src={staticFile(it.file)} style={{width: TW, height: it.h, objectFit: 'cover', objectPosition: it.origin ?? '50% 40%', transformOrigin: it.origin ?? '50% 40%', transform: `scale(${1.02 + 0.08 * prog(lt, it.at, b - a, CAMERA)})`}} />
        </div>
        <Label text={it.label} top={top + it.h + 10} o={k} />
      </>
    );
  }
  const textLines = linesOf(it.text, SPK.size, SPK_W);
  const textTop = 8 + whoLines(it.who) * 28;
  const rowH = Math.max(SPK.img + 34, textTop + 4 + textLines * lineH(SPK.size));
  return (
    <>
      <div style={{position: 'absolute', left: X, top, width: SPK.img, height: SPK.img, overflow: 'hidden', border: `2px solid ${C.line}`, opacity: k}}>
        <Img src={staticFile(it.file)} style={{width: SPK.img, height: SPK.img, objectFit: 'cover', objectPosition: it.focus ?? '50% 25%', transformOrigin: it.focus ?? '50% 25%', transform: `scale(${(it.zoom ?? 1) * (1 + 0.04 * prog(lt, it.at, b - a, CAMERA))})`}} />
        <div style={{position: 'absolute', left: 0, bottom: 0, padding: '3px 8px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontSize: 16, letterSpacing: 1, color: '#d6d3ca'}}>{it.label}</div>
      </div>
      <div style={{position: 'absolute', left: X + SPK.img + SPK.gap, top: top - 4, width: SPK_W, opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '28px', letterSpacing: 1.2, color: C.mid}}>{it.who}</div>
      <div style={{position: 'absolute', left: X + SPK.img + SPK.gap, top: top + textTop, width: SPK_W, opacity: k}}>
        <Reveal text={it.text} k={wordsK(lt, it.at + 0.2, it.text, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: SPK.size, lineHeight: `${lineH(SPK.size)}px`, letterSpacing: -0.8, color: C.ink}} />
      </div>
      <Chip text={it.src} top={top + rowH + 10} o={rise(t, a + it.at + 0.6)} />
    </>
  );
};

export const StackScene: React.FC<{t: number; a: number; b: number; kicker: string; items: StackItem[]; top?: number}> = ({t, a, b, kicker, items, top = 340}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const tops = items.reduce<number[]>((acc, it, i) => [...acc, i === 0 ? top : acc[i - 1] + heightOf(items[i - 1]) + GAP], []);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b), transform: drift(t)}}>
      <Kicker text={kicker} t={t} s={a} />
      {items.map((it, i) => (
        <Item key={i} it={it} top={tops[i]} t={t} a={a} b={b} />
      ))}
    </div>
  );
};

/** Bottom edge of a stack, for layout checks in stills scripts. */
export const stackBottom = (items: StackItem[], top = 340): number => items.reduce((y, it) => y + heightOf(it) + GAP, top) - GAP;
