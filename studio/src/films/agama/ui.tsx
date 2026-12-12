import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';

// Shared pieces for FOKUS PKJ (copied from bkj). Text stays left of x 914 (TikTok rail), content between y 240 and 1500.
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

export const Src: React.FC<{text: string; top: number; o: number; w?: number}> = ({text, top, o, w = TEXT_W}) => (
  <div style={{position: 'absolute', left: 64, top, width: w, opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>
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

/** Abstract page shapes under heavy blur: grey bars only, so no glyph can ever be legible. Content never shown. */
export const PageStack: React.FC<{k: number; w?: number; n?: number; label?: boolean; labelSize?: number}> = ({k, w = 360, n = 3, label = true, labelSize = 24}) => {
  const h = Math.round(w * 1.32);
  const rot = [-7, 3, -1.5, 5, -3];
  return (
    <div style={{position: 'relative', width: w + 80, height: h + 60}}>
      <div style={{position: 'absolute', inset: 0, filter: 'blur(9px)'}}>
        {Array.from({length: n}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 20 + i * 18 + Math.sin(k * 3 + i) * 4, top: 14 + i * 12, width: w, height: h, background: '#d9d3c4', transform: `rotate(${rot[i % 5] + Math.sin(k * 2 + i) * 0.8}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,0.55)', padding: '40px 34px', boxSizing: 'border-box'}}>
            <div style={{height: 20, width: '38%', background: '#7b756a', marginBottom: 26}} />
            {Array.from({length: 9}).map((__, j) => (
              <div key={j} style={{height: 12, width: `${96 - ((j * 37 + i * 11) % 30)}%`, background: '#9a9486', marginBottom: 19}} />
            ))}
          </div>
        ))}
      </div>
      {label ? (
        <div style={{position: 'absolute', left: 20, bottom: 0, fontFamily: MONO, fontWeight: 500, fontSize: labelSize, letterSpacing: 2.5, whiteSpace: 'nowrap', padding: '8px 16px', background: '#050505', border: `3px solid ${C.mid}`, color: C.ink}}>KANDUNGAN TIDAK DITUNJUKKAN</div>
      ) : null}
    </div>
  );
};

/** A real page crop inside a fixed paper frame. path = camera keyframes (centre cx, cy in crop fractions, zoom z) over [t0..t1]. */
export type Mark = {x0: number; y0: number; x1: number; y1: number; at: number};
export const PaperPush: React.FC<{file: string; ratio: number; top: number; left?: number; w?: number; t: number; a: number; path: {s: number; cx: number; cy: number; z: number}[]; marks: Mark[]; o: number}> = ({file, ratio, top, left = 64, w = 850, t, a, path, marks, o}) => {
  const h = Math.round(w / ratio);
  const lt = t - a;
  let cam = path[0];
  for (let i = 0; i < path.length - 1; i++) {
    if (lt >= path[i].s) {
      const p = prog(lt, path[i].s, path[i + 1].s, CAMERA);
      const A = path[i], B = path[i + 1];
      cam = {s: lt, cx: A.cx + (B.cx - A.cx) * p, cy: A.cy + (B.cy - A.cy) * p, z: A.z + (B.z - A.z) * p};
    }
  }
  if (lt >= path[path.length - 1].s) cam = path[path.length - 1];
  const tx = (0.5 - cam.cx * cam.z) * w;
  const ty = (0.5 - cam.cy * cam.z) * h;
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, overflow: 'hidden', background: '#ece6d8', opacity: o, transform: `translateY(${(1 - o) * 30}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${cam.z})`}}>
        <Img src={staticFile(file)} style={{width: w, height: h}} />
        {marks.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: m.x0 * w, top: m.y1 * h - 3, height: 5, width: (m.x1 - m.x0) * w * prog(lt, m.at, m.at + 0.6), background: BRAND.accent}} />
        ))}
      </div>
    </div>
  );
};

/** A fixed paper window onto one region of a real page crop (the loupe): whole phrase, never cut mid-word. */
export const Loupe: React.FC<{file: string; ratio: number; top: number; left?: number; w: number; x0: number; x1: number; y0: number; y1: number; o: number; k: number; mark?: {x0: number; x1: number; y1: number}}> = ({file, ratio, top, left = 64, w, x0, x1, y0, y1, o, k, mark}) => {
  const iw = w / (x1 - x0);
  const ih = iw / ratio;
  const h = Math.round((y1 - y0) * ih);
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, overflow: 'hidden', background: '#ece6d8', opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.94 + 0.06 * o})`, transformOrigin: '0% 0%', boxShadow: '0 30px 60px rgba(0,0,0,0.65)', border: `3px solid ${BRAND.accent}`, boxSizing: 'content-box'}}>
      <Img src={staticFile(file)} style={{position: 'absolute', left: -x0 * iw, top: -y0 * ih, width: iw, height: ih}} />
      {mark ? <div style={{position: 'absolute', left: (mark.x0 - x0) * iw, top: (mark.y1 - y0) * ih - 5, height: 7, width: (mark.x1 - mark.x0) * iw * k, background: BRAND.accent}} /> : null}
    </div>
  );
};

/** Portrait window: face centre (fx, fy) in image fractions, zoom z over cover. */
export const Portrait: React.FC<{file: string; iw: number; ih: number; w: number; h: number; fx: number; fy: number; z?: number; o?: number; left: number; top: number; drift?: number}> = ({file, iw, ih, w, h, fx, fy, z = 1, o = 1, left, top, drift = 0}) => {
  const s = Math.max(w / iw, h / ih) * z * (1 + 0.04 * drift);
  const W = iw * s;
  const H = ih * s;
  const l = Math.min(0, Math.max(w - W, w / 2 - fx * W));
  const tp = Math.min(0, Math.max(h - H, h / 2 - fy * H));
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, overflow: 'hidden', opacity: o, border: `2px solid ${C.line}`, boxSizing: 'content-box', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', background: '#111'}}>
      <Img src={staticFile(file)} style={{position: 'absolute', left: l, top: tp, width: W, height: H}} />
    </div>
  );
};
