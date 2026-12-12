import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import tax from './tax.json';

const ACCENT = BRAND.accent;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const smooth = Easing.bezier(0.65, 0, 0.35, 1);
const pop = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});

type Key = {t: number; cx: number; cy: number; s: number}; // camera: centre (image px) and scale, at line time t
type Mark = {t: number; x: number; y: number; w: number; h: number}; // highlighter box in image px
type View = {x: number; y: number; w: number; h: number}; // window on screen

/** A page of an official document, a camera that moves between keys, and amber highlighter sweeps. */
export const DocZoom: React.FC<{id: string; src: string; keys: Key[]; marks: Mark[]; view: View; credit: string; moveS?: number; tilt?: number}> = ({id, src, keys, marks, view, credit, moveS = 0.9, tilt = -1.2}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const seg = keys.findIndex((k, i) => i === keys.length - 1 || t < keys[i + 1].t);
  const k0 = keys[seg];
  const k1 = keys[Math.min(seg + 1, keys.length - 1)];
  const u = k1 === k0 ? 0 : interpolate(t, [k1.t - moveS, k1.t], [0, 1], {...clamp, easing: smooth});
  const lerp = (a: number, b: number) => a + (b - a) * u;
  const s = lerp(k0.s, k1.s);
  const cx = lerp(k0.cx, k1.cx);
  const cy = lerp(k0.cy, k1.cy);
  const enter = interpolate(t, [0, 0.4], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  return (
    <>
      <div style={{position: 'absolute', left: view.x, top: view.y, width: view.w, height: view.h, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', transform: `translateY(${(1 - enter) * 120}px) rotate(${tilt * enter}deg)`, opacity: enter}}>
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${view.w / 2 - cx * s}px, ${view.h / 2 - cy * s}px) scale(${s})`, transformOrigin: '0 0'}}>
          <Img src={staticFile(src)} style={{display: 'block'}} />
          {marks.map((m, i) => {
            const sweep = interpolate(t, [m.t, m.t + 0.35], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
            return sweep > 0 ? <div key={i} style={{position: 'absolute', left: m.x - 8, top: m.y - 6, width: (m.w + 16) * sweep, height: m.h + 12, background: ACCENT, mixBlendMode: 'multiply', opacity: 0.85}} /> : null;
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: view.x, top: view.y + view.h + 12, fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase', opacity: enter}}>{credit}</div>
    </>
  );
};

// Pixel boxes from pypdfium2 text search on the 3x renders (see research/cukai_facts.md).
const LC = {src: 'shared/assets/mof_langkahcukai_p5.png', rowX: 466, rowW: 870};
export const RATE_MARKS_AT = [2.4, 2.9];

/** L04: Langkah Cukai, Lampiran 1 — the new rate table, rows 18% and 24% highlighted. */
export const DocRates: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const tag = pop(frame, at(id, 5.2), at(id, 5.2) + 0.3 * fps);
  return (
    <AbsoluteFill>
      <DocZoom
        id={id}
        src={LC.src}
        view={{x: 72, y: 740, w: W - 144, h: 560}}
        keys={[{t: 0, cx: 900, cy: 560, s: 0.84}, {t: 2.0, cx: 900, cy: 690, s: 1.12}]}
        marks={[{t: RATE_MARKS_AT[0], x: LC.rowX, y: 636, w: LC.rowW, h: 42}, {t: RATE_MARKS_AT[1], x: LC.rowX, y: 678, w: LC.rowW, h: 42}]}
        credit="Dokumen: Langkah Cukai Belanjawan 2027, MOF · Lampiran 1"
      />
      {tag > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1350, transform: `scale(${tag})`, transformOrigin: '0 50%', background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1.5, padding: '8px 16px', textTransform: 'uppercase'}}>Mulai tahun taksiran 2027 · difailkan 2028</div>
      ) : null}
    </AbsoluteFill>
  );
};

const RICH = tax.top.find((r) => r.ci26 === 2000000)!;
export const TOP_MARK_AT = 1.8;
export const TOP_COUNT_AT = 4.0;
export const TOP_LOCK_AT = 5.2;

/** L10: speech, para 30 — "melebihi 1 juta ringgit diselaraskan kepada 30 peratus", then the +RM18,300 counter. */
export const DocTop: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const extra = -RICH.saving;
  const v = interpolate(frame, [at(id, TOP_COUNT_AT), at(id, TOP_LOCK_AT)], [0, extra], {...clamp, easing: Easing.out(Easing.cubic)});
  const lock = pop(frame, at(id, TOP_LOCK_AT), at(id, TOP_LOCK_AT) + 0.25 * fps);
  const show = interpolate(frame, [at(id, TOP_COUNT_AT - 0.3), at(id, TOP_COUNT_AT)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <DocZoom
        id={id}
        src="shared/assets/mof_ucapan_p13.png"
        view={{x: 72, y: 790, w: W - 144, h: 300}}
        keys={[{t: 0, cx: 910, cy: 2080, s: 0.62}, {t: 1.4, cx: 910, cy: 2120, s: 0.68}]}
        marks={[{t: TOP_MARK_AT, x: 233, y: 2131, w: 1355, h: 31}]}
        credit="Dokumen: Ucapan Belanjawan 2027, MOF · hlm 13"
      />
      <div style={{position: 'absolute', left: 72, top: 1160, opacity: show}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>Pendapatan bercukai RM2 juta · cukai setahun</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 8, transform: `scale(${1 + 0.12 * (lock > 0 ? 1 - lock : 0)})`, transformOrigin: '0 50%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 1, color: ACCENT, letterSpacing: -3}}>+RM{Math.round(v).toLocaleString('en-US')}</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.mid, marginTop: 10, textTransform: 'uppercase'}}>28% → 30% bagi RM1 juta hingga RM2 juta · Kiraan Paksi</div>
      </div>
    </AbsoluteFill>
  );
};
