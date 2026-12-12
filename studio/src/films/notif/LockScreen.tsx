import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {Grain} from '../../components/fx';
import {CLOSING, HOOK, STORIES} from './data';
import {ARR_AT, LIST_X, LIST_Y, Pile, QuestionCard, ROLL_S, SHAKE_AT, StoryItem, SummarySheet, GAP, phases, CARD_H} from './Cards';

// FOKUS POLITIK "24 jam dalam notifikasi": the backdrop is a generic PAKSI lock screen. It reads the line slots
// (H, <story ids>, R, Q, CR) and draws everything: clock, notification stack, expanded cards, summary, question.

const AMB = BRAND.accent;
const INK = C.ink;
const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
const clamp01 = (k: number): number => Math.max(0, Math.min(1, k));
const hm = (s: string): [number, number] => {
  const [h, m] = s.split(':').map(Number);
  return [h, m];
};
const DATES = {Sab: 'Sabtu, 14 November', Ahad: 'Ahad, 15 November'} as const;

/** Blurred amber-tinted wallpaper with slow-moving light and grain. */
export const Wallpaper: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => (
  <AbsoluteFill style={{background: '#070503', overflow: 'hidden'}}>
    <AbsoluteFill style={{filter: 'blur(70px)', opacity: 1 - 0.55 * dim}}>
      <div style={{position: 'absolute', left: 430 + Math.sin(t * 0.25) * 70, top: -240 + Math.cos(t * 0.2) * 50, width: 1000, height: 1000, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,150,20,0.55), rgba(255,150,20,0) 68%)'}} />
      <div style={{position: 'absolute', left: -380 + Math.cos(t * 0.22) * 60, top: 1050 + Math.sin(t * 0.18) * 70, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(190,90,20,0.5), rgba(190,90,20,0) 68%)'}} />
      <div style={{position: 'absolute', left: 520 + Math.sin(t * 0.3 + 2) * 60, top: 1250, width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,50,20,0.55), rgba(90,50,20,0) 70%)'}} />
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,5,5,0.35) 0%, rgba(5,5,5,0.1) 40%, rgba(5,5,5,0.5) 100%)'}} />
    <Grain opacity={0.1} />
  </AbsoluteFill>
);

const Wheel: React.FC<{v: number; size: number; blur: number}> = ({v, size, blur}) => {
  const wheel = (p: number): number => {
    const unit = 10 ** p;
    return (Math.floor(v / unit) % 10) + Math.max(0, (v % unit) - (unit - 1));
  };
  return (
    <div style={{display: 'flex', filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined}}>
      {[1, 0].map((p) => (
        <div key={p} style={{height: size, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 14%, black 86%, transparent)'}}>
          <div style={{transform: `translateY(${-wheel(p) * size}px)`}}>
            {Array.from({length: 11}, (_, d) => (
              <div key={d} style={{height: size, width: size * 0.6, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color: INK}}>{d % 10}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

/** Date line and the big clock; h and m are continuous so the digits roll. */
export const Clock: React.FC<{date: string; h: number; m: number; rolling?: number; size?: number}> = ({date, h, m, rolling = 0, size = 190}) => (
  <div style={{position: 'absolute', left: 72, top: 226, width: 700}}>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, color: INK, opacity: 0.9}}>{date}</div>
    <div style={{display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', marginTop: 6, gap: 6, marginLeft: -8}}>
      <Wheel v={h} size={size} blur={rolling * 5} />
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color: INK, marginTop: -size * 0.06}}>:</div>
      <Wheel v={m} size={size} blur={rolling * 5} />
    </div>
  </div>
);

/** Hook headline: kicker chip, two big lines and a sub line, drawn from frame 0. */
export const HookWords: React.FC<{top?: number}> = ({top = 496}) => (
  <div style={{position: 'absolute', left: 72, top, width: 936}}>
    <div style={{display: 'inline-block', background: AMB, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '6px 16px', textTransform: 'uppercase'}}>{HOOK.kicker}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 118, lineHeight: 1, letterSpacing: -4, color: INK, marginTop: 18}}>{HOOK.line1}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 118, lineHeight: 1, letterSpacing: -4, color: AMB}}>{HOOK.line2}</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.22, color: INK, marginTop: 18, width: 800}}>{HOOK.sub}</div>
  </div>
);

export const PILE_TOP = 944;

export const LockScreen: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const startOf = (id: string): number => {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`LockScreen: no line "${id}"`);
    return s.start / fps;
  };
  const starts = STORIES.map((s) => startOf(s.id));
  const tR = startOf('R');
  const tQ = startOf('Q');
  const tCR = startOf('CR');

  // clock: rolls to each story's time at the start of its slot
  const idx = starts.findLastIndex((s) => t >= s);
  const hook = {t: HOOK.clock, d: HOOK.date};
  const cur = idx < 0 ? hook : {t: STORIES[idx].time, d: DATES[STORIES[idx].day]};
  const prev = idx <= 0 ? hook : {t: STORIES[idx - 1].time, d: DATES[STORIES[idx - 1].day]};
  const roll = idx < 0 ? 1 : prog(t, starts[idx], starts[idx] + ROLL_S, CAMERA);
  const [h0, m0] = hm(prev.t);
  const [h1, m1] = hm(cur.t);
  const date = roll > 0.5 ? cur.d : prev.d;
  const rolling = Math.sin(Math.PI * roll);

  const fg = 1 - prog(t, tCR - 0.1, tCR + 0.5);
  const hookO = 1 - prog(t, starts[0], starts[0] + 0.5);
  const listO = 1 - prog(t, tR, tR + 0.3);
  const sheetK = prog(t, tR + 0.2, tR + 0.7, ARRIVE) * (1 - prog(t, tQ - 0.35, tQ - 0.05));
  const qK = prog(t, tQ, tQ + 0.5, ARRIVE);

  // notification stack
  const info = STORIES.map((s, j) => {
    const u = t - starts[j];
    return {s, u, ...phases(u, s.hold)};
  });
  const newest = info.findLastIndex((x) => x.arrive > 0);
  const rows = info.map((x, j) => {
    const newer = info.slice(j + 1);
    const y = LIST_Y + newer.reduce((acc, k) => acc + k.arrive * (k.h + GAP), 0);
    const rank = newer.reduce((acc, k) => acc + k.arrive, 0);
    const covered = newer.reduce((acc, k) => Math.max(acc, clamp01((k.h - 300) / 300) * k.arrive), 0);
    const dt = x.u - SHAKE_AT;
    const shake = j === newest && dt > 0 && dt < 0.6 ? 11 * Math.exp(-dt * 7) * Math.sin(dt * 62) : 0;
    const opacity = x.arrive * Math.max(0.4, 1 - 0.14 * rank) * (1 - 0.15 * x.collapse) * (1 - covered);
    return {...x, y, opacity, shake};
  });

  return (
    <AbsoluteFill>
      <Wallpaper t={t} dim={1 - fg} />
      <AbsoluteFill style={{opacity: fg, transform: drift(t)}}>
        <Clock date={date} h={lerp(h0, h1, roll)} m={lerp(m0, m1, roll)} rolling={rolling} />
        {hookO > 0 ? (
          <AbsoluteFill style={{opacity: hookO, transform: `translateY(${((1 - hookO) * 50).toFixed(1)}px)`}}>
            <HookWords />
            <Pile stories={STORIES} top={PILE_TOP} />
          </AbsoluteFill>
        ) : null}
        {listO > 0
          ? rows.map((r, j) =>
              r.arrive > 0 ? (
                <div key={r.s.id} style={{position: 'absolute', left: LIST_X, top: r.y, opacity: r.opacity * listO, transform: `translateY(${((1 - r.arrive) * -80).toFixed(1)}px)`, zIndex: j}}>
                  <StoryItem s={r.s} u={r.u} shake={r.shake} />
                </div>
              ) : null,
            )
          : null}
        {sheetK > 0 ? (
          <div style={{position: 'absolute', left: LIST_X, top: LIST_Y, opacity: sheetK, transform: `translateY(${((1 - sheetK) * 90).toFixed(1)}px)`, height: CARD_H}}>
            <SummarySheet stories={STORIES} t={t - tR} />
          </div>
        ) : null}
        {qK > 0 ? (
          <div style={{position: 'absolute', left: LIST_X, top: 560, opacity: qK, transform: `translateY(${((1 - qK) * -90).toFixed(1)}px)`}}>
            <QuestionCard t={t - tQ} />
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CLOSING_TEXT = `${CLOSING.kicker} ${CLOSING.q}`;
export const FIRST_ARRIVAL = ARR_AT;
