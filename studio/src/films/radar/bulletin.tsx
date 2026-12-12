// RADAR LITE SIARAN (user, 7 Dis 2026; rebuilt to Fable's spec after "intern work", then Fable review 7/10 fixes): the
// announcement plays OVER the live map once the globe has landed, before the title; the end is TAMAT SIARAN over the map and a
// hard cut to black. One display face (Barlow Condensed), thin amber brackets, mono metadata, glitch only as 2-4 frame events on
// the big type (small type stays clean). Sounds: fixed Tactical kit files.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/BarlowCondensed';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {DirBlur} from '../../components/motion/DirBlur';
import {AMBER, MONO} from './ui';

const COND = loadFont('normal', {weights: ['600', '700'], subsets: ['latin']}).fontFamily;
const INK = '#F2F0E8';
const BG = '#050505';

export type BulletinSpec = {
  /** the topic under LAPORAN RINGKASAN, e.g. 'Kematian di Sabah' (shown in capitals) */
  topic: string;
  /** kicker right side, e.g. 'SUMBER: JKM · 12.31' */
  src: string;
  /** when the title block enters: 5.0 national, ~6.8 state stories (after the dive) */
  titleAt?: number;
  /** state stories: a jet whoosh pre-rolls the dive at 4.4 s */
  dive?: true;
};
export const ANN: [number, number] = [2.6, 4.5]; // story clock: after the globe lands (2.5 s), before the dive / title
export const END_S = 1.6; // TAMAT SIARAN takes the story's last END_S (the sources end before it); holds >= 0.9 s resolved
export const titleAtOf = (b: BulletinSpec) => b.titleAt ?? 5.0;
/** 0..1 while the announcement is up (the series tag and scrim follow it). */
export const annK = (t: number) => prog(t, ANN[0], ANN[0] + 0.3, ARRIVE) * (1 - prog(t, ANN[1] - 0.1, ANN[1] + 0.25, LEAVE));

const rnd = (i: number, j: number) => {
  const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; // letters only: digits read as typos ("LAPOT49")
/** Decode from frame f0: every slot shows a random letter from the first frame (2 frames each), then resolves left to right,
 * `stagger` frames apart, after `cycle` frames. Before f0 nothing shows; the real glyphs keep the line width fixed. */
const decode = (text: string, frame: number, f0: number, stagger = 1, cycle = 6): React.ReactNode =>
  text.split('').map((ch, i) => {
    const f = frame - f0;
    if (ch === ' ' || f >= cycle + i * stagger) return ch;
    if (f < 0) return <span key={i} style={{visibility: 'hidden'}}>{ch}</span>;
    return <span key={i}>{GLYPHS[Math.floor(rnd(i, Math.floor(f / 2)) * GLYPHS.length)]}</span>;
  });
/** Kicker type-on: `per` characters a frame from frame f0. */
const typeOn = (text: string, frame: number, f0: number, per = 2) => text.slice(0, Math.max(0, (frame - f0) * per));

/** Horizontal slice glitch (amt 0..1) for big type only: bands offset in x, RGB split <= 4 px. */
const Slices: React.FC<{amt: number; frame: number; px: number; children: React.ReactNode}> = ({amt, frame, px, children}) => {
  if (amt <= 0.01) return <>{children}</>;
  const bands = 3;
  const d = 4 * amt;
  return (
    <>
      {Array.from({length: bands}, (_, i) => (
        <div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(${(i / bands) * 100}% 0 ${100 - ((i + 1) / bands) * 100}% 0)`, transform: `translateX(${(rnd(i, frame) - 0.5) * 2 * px * amt}px)`, filter: `drop-shadow(${d}px 0 0 rgba(255,40,60,0.7)) drop-shadow(${-d}px 0 0 rgba(0,229,255,0.7))`}}>
          {children}
        </div>
      ))}
    </>
  );
};

/** Four L-shaped corner brackets, 28 px arms, 2 px amber. */
const Brackets: React.FC<{x0: number; y0: number; x1: number; y1: number; k: number; scale: number}> = ({x0, y0, x1, y1, k, scale}) => {
  const arm = 28;
  const c = (x: number, y: number, sx: number, sy: number) => <path key={`${x}${y}`} d={`M${x} ${y + sy * arm} L${x} ${y} L${x + sx * arm} ${y}`} stroke={AMBER} strokeWidth={2} fill="none" />;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${scale})`, transformOrigin: `${(x0 + x1) / 2}px ${(y0 + y1) / 2}px`}}>
      {c(x0, y0, 1, 1)}
      {c(x1, y0, -1, 1)}
      {c(x0, y1, 1, -1)}
      {c(x1, y1, -1, -1)}
    </svg>
  );
};

/** Topic: one cap height for every story (150 px, caps ~105 px); 2 balanced lines when one is wider than 800 px; shrink only
 * if a line still does not fit (floor 112). */
const TOPIC_PX = 150;
const W_EM = 0.44; // Barlow Condensed 700 caps, measured advance per em (GAJI DAN = 625 px at 168)
export const topicFit = (topic: string): {lines: string[]; px: number} => {
  const up = topic.toUpperCase();
  const fit = (ls: string[]) => Math.min(TOPIC_PX, Math.floor(800 / (Math.max(...ls.map((l) => l.length)) * W_EM) / 4) * 4);
  if (fit([up]) >= TOPIC_PX - 12) return {lines: [up], px: fit([up])}; // within 12 px of the house size: keep one line
  const w = up.split(/\s+/);
  const best = w.slice(1).map((_, i) => [w.slice(0, i + 1).join(' '), w.slice(i + 1).join(' ')]).sort((a, b) => fit(b) - fit(a))[0] ?? [up];
  return {lines: best, px: Math.max(112, fit(best))};
};

const X0 = 130;
const X1 = 950;
const CENTRE_Y = 800; // the block is centred here, on the map, whatever the topic's line count
/** The announcement block's geometry, top-down from `top`. */
const annBox = (b: BulletinSpec) => {
  const {lines, px} = topicFit(b.topic);
  const h = 160 + lines.length * px * 0.92 + 64;
  const top = Math.round((CENTRE_Y - h / 2) / 8) * 8; // 8 px baseline grid
  const topicTop = top + 160;
  const lastBase = topicTop + lines.length * px * 0.92;
  return {lines, px, top, topicTop, rule: lastBase + 20, bottom: lastBase + 64};
};

/** Map treatment under the announcement and the end card (saturation, brightness, scrim band, slow pull-back at the end). */
export const bulletinMap = (b: BulletinSpec, t: number, dur: number): {filter?: string; scale: number; scrim: number; band: [number, number]} => {
  const ann = annK(t);
  const end = prog(t, dur - END_S, dur - END_S + 0.25, ARRIVE);
  const sat = 1 - 0.65 * ann - 0.7 * end;
  const bri = 1 - 0.45 * ann - 0.6 * end;
  const box = annBox(b);
  return {
    filter: ann + end > 0.001 ? `saturate(${Math.max(0.3, sat)}) brightness(${Math.max(0.4, bri)})` : undefined,
    scale: 1 - 0.04 * prog(t, dur - END_S, dur),
    scrim: 0.7 * Math.max(ann, end),
    band: end > 0 ? [840, 1120] : [box.top - 40, box.bottom + 40],
  };
};

/** Scrim band #050505 with 120 px feathered edges. */
export const Scrim: React.FC<{a: number; band: [number, number]}> = ({a, band}) =>
  a <= 0.001 ? null : (
    <div style={{position: 'absolute', left: 0, right: 0, top: band[0] - 120, height: band[1] - band[0] + 240, opacity: a, background: `linear-gradient(180deg, rgba(5,5,5,0) 0px, ${BG} 120px, ${BG} calc(100% - 120px), rgba(5,5,5,0) 100%)`}} />
  );

const HIT = 3.25;
/** LAPORAN RINGKASAN + topic over the map, story clock ANN[0]..ANN[1]. */
export const Announce: React.FC<{b: BulletinSpec; t: number; frame: number; fps: number}> = ({b, t, frame, fps}) => {
  const f = (s: number) => Math.round(s * fps);
  const sounds = (
    <>
      <Sequence from={f(ANN[0])} durationInFrames={f(0.6)}><Audio src={staticFile('shared/sfxkit/g_tick_relay.wav')} volume={0.45} /></Sequence>
      <Sequence from={f(2.75)} durationInFrames={f(3.2 - 2.75)}><Audio src={staticFile('shared/sfxkit/g_type_hud.wav')} volume={0.4} /></Sequence>
      <Sequence from={f(HIT)}><Audio src={staticFile('shared/sfxkit/g_hit_bolt.wav')} volume={0.6} /></Sequence>
      <Sequence from={f(HIT)} durationInFrames={f(0.15)}><Audio src={staticFile('shared/sfxkit/g_cut_static.wav')} volume={0.2} /></Sequence>
      <Sequence from={f(3.9)}><Audio src={staticFile('shared/sfxkit/g_tick_beep.wav')} volume={0.32} /></Sequence>
      {b.dive ? <Sequence from={f(4.4)}><Audio src={staticFile('shared/sfxkit/g_dive_jet.wav')} volume={0.45} /></Sequence> : null}
    </>
  );
  if (t < ANN[0] || t >= ANN[1]) return sounds; // hard cut at ANN[1] after a 3-frame glitch
  const box = annBox(b);
  const exiting = t >= ANN[1] - 3 / fps;
  const brK = prog(t, ANN[0], ANN[0] + 0.2, ARRIVE);
  const hair = prog(t, 2.7, 2.7 + 8 / fps, ARRIVE);
  const slam = prog(t, HIT, HIT + 5 / fps, ARRIVE);
  const hitGlitch = t >= HIT && t < HIT + 4 / fps ? 1 : t >= 3.9 && t < 3.9 + 2 / fps ? 0.5 : 0;
  const glitch = exiting ? 1 : hitGlitch;
  const jitter = rnd(Math.floor(frame / 11), 7) - 0.5; // ±0.5 px subpixel on the kicker
  return (
    <>
      <Brackets x0={X0} y0={box.top} x1={X1} y1={box.bottom} k={brK} scale={1.15 - 0.15 * brK + (exiting ? 0.08 : 0)} />
      <div style={{position: 'absolute', left: X0 + 32, right: 1080 - X1 + 32, top: box.top + 20, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: '0.18em', fontVariantNumeric: 'tabular-nums', color: INK, opacity: exiting ? 0 : 0.7, transform: `translateX(${jitter}px)`}}>
        <span style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{width: 6, height: 6, background: AMBER, opacity: t >= 2.75 ? 1 : 0}} />
          {typeOn('PAKSI // RADAR LITE', frame, f(2.75))}
        </span>
        <span>{typeOn(b.src, frame, f(2.75) + 4)}</span>
      </div>
      <div style={{position: 'absolute', left: X0 + 32, width: X1 - X0 - 64, top: box.top + 64, height: 1, background: INK, opacity: exiting ? 0 : 0.25, transform: `scaleX(${hair})`}} />
      <Slices amt={glitch} frame={frame} px={14}>
        <div style={{position: 'absolute', left: 0, right: 0, top: box.top + 84, textAlign: 'center', fontFamily: COND, fontWeight: 600, fontSize: 54, letterSpacing: '0.28em', paddingLeft: '0.28em', color: INK, whiteSpace: 'nowrap'}}>
          {decode('LAPORAN RINGKASAN', frame, f(2.9))}
        </div>
        <DirBlur y={12 * (1 - slam)} style={{position: 'absolute', left: 0, right: 0, top: box.topicTop, clipPath: `inset(${(1 - slam) * 100}% 0 0 0)`}}>
          <div style={{textAlign: 'center', fontFamily: COND, fontWeight: 700, fontSize: box.px, lineHeight: 0.92, letterSpacing: '0.01em', color: AMBER, whiteSpace: 'nowrap', transform: `scale(${1.06 - 0.06 * slam})`, opacity: t >= HIT ? 1 : 0}}>
            {box.lines.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </DirBlur>
        <div style={{position: 'absolute', left: 480, width: 120, top: box.rule, height: 2, background: AMBER, transform: `scaleX(${prog(t, HIT + 0.1, HIT + 0.4, ARRIVE)})`}} />
      </Slices>
      {sounds}
    </>
  );
};

/** TAMAT SIARAN over the dimmed map in the story's last END_S, then a hard cut to black with an amber line. */
export const EndCard: React.FC<{t: number; dur: number; frame: number; fps: number}> = ({t, dur, frame, fps}) => {
  const f = (s: number) => Math.round(s * fps);
  const rel = (s: number) => f(dur + s); // frames from the story end (negative = before)
  const sounds = (
    <>
      <Sequence from={rel(-END_S)}><Audio src={staticFile('shared/sfxkit/g_cut_proj.wav')} volume={0.45} /></Sequence>
      <Sequence from={rel(-1.4)} durationInFrames={f(0.4)}><Audio src={staticFile('shared/sfxkit/g_type_radio.wav')} volume={0.4} /></Sequence>
      <Sequence from={rel(-0.25)} durationInFrames={f(0.15)}><Audio src={staticFile('shared/sfxkit/g_cut_static.wav')} volume={0.35} /></Sequence>
      <Sequence from={rel(-0.15)}><Audio src={staticFile('shared/sfxkit/g_hit_clang.wav')} volume={0.55} /></Sequence>
    </>
  );
  if (t < dur - END_S) return sounds;
  if (t >= dur - 0.15) {
    return (
      <>
        <div style={{position: 'absolute', inset: 0, background: BG}}>
          <div style={{position: 'absolute', left: 480, width: 120, top: 985, height: 2, background: AMBER}} />
        </div>
        {sounds}
      </>
    );
  }
  const brK = prog(t, dur - 1.5, dur - 1.3, ARRIVE);
  const glitch = t >= dur - 0.25 && t < dur - 0.25 + 3 / fps ? 1 : 0;
  return (
    <>
      <Brackets x0={150} y0={850} x1={930} y1={1110} k={brK} scale={1.1 - 0.1 * brK} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 878, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: '0.18em', color: INK, opacity: 0.7}}>
        {typeOn('PAKSI // RADAR LITE', frame, rel(-1.5), 4)}
      </div>
      <Slices amt={glitch} frame={frame} px={18}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 905, textAlign: 'center', fontFamily: COND, fontWeight: 700, fontSize: 120, lineHeight: 1, letterSpacing: '0.06em', paddingLeft: '0.06em', color: INK, whiteSpace: 'nowrap'}}>
          {decode('TAMAT SIARAN', frame, rel(-1.4), 0.5, 4)}
        </div>
      </Slices>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 36, letterSpacing: '0.12em', color: AMBER, opacity: prog(t, dur - 1.2, dur - 1.05)}}>
        IKUTI @paksinews
      </div>
      {sounds}
    </>
  );
};
