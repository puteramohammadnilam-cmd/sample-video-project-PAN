import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, drift, prog} from '../../lib/motion';
import type {Community, Item} from './data';
import {SRC, Src, TEXT_W, rise} from './ui';

// One card design for every community and programme: same size, same type, same colour use.
// Amber marks only the card that just arrived; earlier cards settle to ink.
export const CARD_H = 164;
export const CARD_GAP = 10;
const AMT_W = 300;
const hex = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (k: number): string => {
  const a = hex(BRAND.accent);
  const b = hex(C.ink);
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
};

/** Arrival times (s after line start) of n cards spaced `gap` apart. */
export const cardTimes = (n: number, first: number, gap: number): number[] => Array.from({length: n}, (_, i) => first + gap * i);

export const ItemCard: React.FC<{item: Item; top: number; o: number; hot: number}> = ({item, top, o, hot}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, height: CARD_H, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px 0 20px', background: 'rgba(14,14,13,0.94)', borderLeft: `8px solid ${hot > 0.5 ? BRAND.accent : C.mid}`, opacity: o, transform: `translateY(${(1 - o) * 26}px)`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
    <div style={{width: AMT_W, flexShrink: 0, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '56px', letterSpacing: -1, color: mix(1 - hot)}}>{item.rm}</div>
    <div style={{flex: 1}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: '42px', letterSpacing: -0.4, color: C.ink}}>{item.title}</div>
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '34px', color: SRC, marginTop: 4}}>{item.detail}</div>
    </div>
  </div>
);

/** Cards build in one by one; `times` are seconds after the line start. */
export const CardStack: React.FC<{items: Item[]; times: number[]; top: number; t: number; a: number}> = ({items, times, top, t, a}) => (
  <>
    {items.map((it, i) => {
      const o = rise(t, a + times[i], 0.45);
      const next = i + 1 < items.length ? a + times[i + 1] : a + 999;
      const hot = 1 - prog(t, next, next + 0.6);
      return <ItemCard key={it.rm + it.title} item={it} top={top + i * (CARD_H + CARD_GAP)} o={o} hot={hot} />;
    })}
  </>
);

export type Band = {x0: number; x1: number; cy: number; hh: number; from: number; to: number};
const PAGE = 1400;

/** A fixed paper window onto one region of a real slide (fractions of the page), slow push, highlighter bands swept at `from..to` (s after line start). */
export const SlideWindow: React.FC<{file: string; top: number; h: number; x0: number; x1: number; y0: number; lt: number; o: number; bands: Band[]; w?: number}> = ({file, top, h, x0, x1, y0, lt, o, bands, w = TEXT_W}) => {
  const iw = w / (x1 - x0);
  const push = 1 + 0.05 * prog(lt, 0, 9, CAMERA);
  return (
    <div style={{position: 'absolute', left: 64, top, width: w, height: h, overflow: 'hidden', background: '#ece6d8', opacity: o, transform: `translateY(${(1 - o) * 30}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '38% 40%', transform: `scale(${push})`}}>
        <Img src={staticFile(file)} style={{position: 'absolute', left: -x0 * iw, top: -y0 * iw, width: iw, height: iw}} />
        {bands.map((b, i) => (
          <div key={i} style={{position: 'absolute', left: (b.x0 - x0) * iw, top: (b.cy - b.hh / 2 - y0) * iw, height: b.hh * iw, width: (b.x1 - b.x0) * iw * prog(lt, b.from, b.to), background: 'rgba(255,176,0,0.45)', mixBlendMode: 'multiply'}} />
        ))}
      </div>
    </div>
  );
};

export const SlideTag: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <div style={{position: 'absolute', left: 64, top, opacity: o, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid}}>{text}</div>
);
export {PAGE};

// Programme book: five index tabs along the foot, one page per chapter. Pages turn in from the binding at the left.
export const TABS = ['Sekolah agama', 'Masjid', 'Tionghoa', 'India', 'Orang Asli'];
const TURN = 0.7;

export const Page: React.FC<{t: number; a: number; b: number; tab: number; children: React.ReactNode}> = ({t, a, b, tab, children}) => {
  const inK = ARRIVE(prog(t, a - 0.3, a - 0.3 + TURN));
  const outK = LEAVE(prog(t, b - 0.35, b + 0.2));
  const o = Math.min(1, inK * 2.5) * (1 - outK);
  const deg = -(1 - inK) * 38 + outK * 24;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, perspective: 1800}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '0% 50%', transform: `rotateY(${deg}deg) ${drift(t)}`}}>
        <div style={{position: 'absolute', left: 38, top: 250, width: 4, height: 1230, background: `linear-gradient(${C.dim}, ${C.line})`}} />
        {children}
        <div style={{position: 'absolute', left: 64, top: 1446, width: TEXT_W, display: 'flex', gap: 8}}>
          {TABS.map((x, i) => (
            <div key={x} style={{flex: 1, boxSizing: 'border-box', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 20, background: i === tab ? C.ink : 'rgba(14,14,13,0.9)', color: i === tab ? C.bg : C.mid, borderTop: `4px solid ${i === tab ? C.ink : C.dim}`}}>{x}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Community page: heading, exactly three cards, then the real slide for the rest with "+N lagi". Same layout for every community. */
const WIN_H = 354; // slide window: amount header to last bullet; slide no. is in the Src line

export const CommunityPage: React.FC<{t: number; a: number; b: number; tab: number; c: Community}> = ({t, a, b, tab, c}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const h = rise(t, a + 0.25, 0.5);
  const slideTop = 440 + 3 * (CARD_H + CARD_GAP) + 26;
  const chip = rise(t, a + 3.7, 0.5);
  return (
    <Page t={t} a={a} b={b} tab={tab}>
      <div style={{position: 'absolute', left: 64, top: 262, opacity: rise(t, a), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.mid}}>{c.kicker}</div>
      <div style={{position: 'absolute', left: 64, top: 336, width: 850, opacity: h, transform: `translateY(${(1 - h) * 20}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '72px', letterSpacing: -1.6, color: C.ink}}>{c.head}</div>
      <CardStack items={c.items} times={COMM_TIMES} top={440} t={t} a={a} />
      <SlideWindow file={c.rest.slide} top={slideTop} h={WIN_H} x0={0.07} x1={0.97} y0={0.5} lt={lt} o={rise(t, a + 3.4, 0.6)} bands={[]} />
      <div style={{position: 'absolute', left: 64 + 850 - 200, top: slideTop + WIN_H + 6, opacity: chip, transform: `translateY(${(1 - chip) * 16}px)`, padding: "4px 20px", background: C.bg, border: `3px solid ${C.ink}`, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink}}>+{c.rest.n} lagi</div>
      <Src text={c.src} top={slideTop + WIN_H + 22} o={rise(t, a + 1.0)} w={620} />
    </Page>
  );
};
export const COMM_TIMES = [0.8, 1.7, 2.6];
