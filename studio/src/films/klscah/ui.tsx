import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';

// Shared pieces for FOKUS KLSCAH. Text stays left of x 914 (TikTok rail), content between y 240 and 1500.
export const TEXT_W = 850;
export const SRC = '#a8a39a';
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const env = (t: number, a: number, b: number, fi = 0.4, fo = 0.3): number => ARRIVE(prog(t, a, a + fi)) * (1 - LEAVE(prog(t, b - fo, b)));
export const rise = (t: number, s: number, d = 0.5): number => ARRIVE(prog(t, s, s + d));
export const wordsK = (t: number, s: number, text: string, wps = 4): number => prog(t, s, s + text.split(' ').length / wps);

export const Kicker: React.FC<{text: string; t: number; s: number; hot?: string}> = ({text, t, s, hot}) => {
  const i = hot ? text.indexOf(hot) : -1;
  return (
    <div style={{position: 'absolute', left: 64, top: 262, width: 850, opacity: rise(t, s), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: C.mid}}>
      {i < 0 ? text : (
        <>
          {text.slice(0, i)}
          <span style={{color: BRAND.accent}}>{hot}</span>
          {text.slice(i + (hot as string).length)}
        </>
      )}
    </div>
  );
};

/** Word-by-word reveal; words listed in `hot` are amber. */
export const Reveal: React.FC<{text: string; k: number; hot?: string[]; style?: React.CSSProperties}> = ({text, k, hot = [], style}) => {
  const w = text.split(' ');
  return (
    <span style={style}>
      {w.map((x, i) => (
        <span key={i} style={{opacity: clamp01(k * (w.length + 2) - i), color: hot.includes(x) ? BRAND.accent : undefined}}>
          {x}
          {i < w.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
};

export const Say: React.FC<{text: string; top: number; k: number; o?: number; size?: number; weight?: number; color?: string; width?: number; hot?: string[]}> = ({text, top, k, o = 1, size = 46, weight = 700, color = C.ink, width = TEXT_W, hot}) => (
  <div style={{position: 'absolute', left: 64, top, width, opacity: o}}>
    <Reveal text={text} k={k} hot={hot} style={{fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: `${Math.round(size * 1.24)}px`, letterSpacing: -size * 0.016, color}} />
  </div>
);

export const Src: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>
    <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 400, fontSize: 22, lineHeight: '30px', letterSpacing: 1.2, color: SRC, borderLeft: `4px solid ${C.dim}`, paddingLeft: 14}}>{text}</span>
  </div>
);

/** A photo window with a slow push and drift; never static. */
export const DriftPhoto: React.FC<{file: string; top: number; w: number; h: number; o: number; k: number; origin?: string; from?: number; to?: number}> = ({file, top, w, h, o, k, origin = '50% 50%', from = 1.04, to = 1.16}) => (
  <div style={{position: 'absolute', left: 64, top, width: w, height: h, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
    <Img src={staticFile(file)} style={{width: w, height: h, objectFit: 'cover', transformOrigin: origin, transform: `translate(${-k * 14}px, ${k * 6}px) scale(${from + (to - from) * k})`}} />
  </div>
);

export const Credit: React.FC<{top: number; o: number; text: string}> = ({top, o, text}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, opacity: o, fontFamily: MONO, fontSize: 22, lineHeight: '30px', letterSpacing: 1.5, color: C.mid}}>{text}</div>
);

/** Equal-weight card used for the minister (B4) and the questioners (B5): same size, same colours. */
export const CARD_H = 170;
export const PersonCard: React.FC<{top: number; o: number; children: React.ReactNode; photo?: string}> = ({top, o, children, photo}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, height: CARD_H, boxSizing: 'border-box', background: 'rgba(18,18,17,0.92)', borderLeft: `8px solid ${C.mid}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 26px', opacity: o, transform: `translateY(${(1 - o) * 24}px)`}}>
    {photo ? <Img src={staticFile(photo)} style={{width: 120, height: 140, objectFit: 'cover', objectPosition: '50% 15%', border: `2px solid ${C.line}`}} /> : null}
    <div style={{flex: 1, fontFamily: MONO, fontWeight: 500, fontSize: 28, lineHeight: '38px', letterSpacing: 2, color: C.ink}}>{children}</div>
  </div>
);
