// On-screen layers for RADAR "BAP RM200" (26 Nov 2026): the PM's own words in a framed window (two segments with a visible cut),
// then a wall-calendar page that flips from Januari 2026 (RM150, same condition) to Januari 2027 (RM200, payment date unknown).
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {FPS} from '../../../lib/theme';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life} from '../sbpkk/Beats';
import * as T from './timeline';

const W0 = 768; // X0..880, clear of TikTok's right rail
const DIM = '#4A4944';
const PAPER = '#ECEAE2';
const PAPER_INK = '#16150F';
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: AMBER};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 0.5, color: LBL};
const said = (px: number): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: px, lineHeight: 1.1, letterSpacing: -0.5, color: INK, textWrap: 'balance'});
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const chip = (bg: string, fg: string): React.CSSProperties => ({...small, color: fg, background: bg, padding: '4px 10px', whiteSpace: 'nowrap'});

// ---------- clip beat ----------
const WIN_W = 768; // calendar width; Fable stills: footage is the hero, give it the room
const WIN_H = 576; // 4:3
const WIN_Y = 440;

type Clip = {src: string; at: number; len: number; push: number};
const CLIPS: Clip[] = [
  {src: 'radar/bap/clip_a.mp4', at: T.A_IN, len: T.A_LEN, push: 0},
  {src: 'radar/bap/clip_b.mp4', at: T.B_IN, len: T.B_LEN, push: 0.08}, // slow push so 'jangan bagi wang itu' lands
];
const B_PUSH_END = 1.08;

/** Word-timed subtitle: one sentence at a time, each word lands as it is spoken. */
const Subtitle: React.FC<{s: number; lines: T.Word[][]; at: number; swapAt: number}> = ({s, lines, at, swapAt}) => {
  const local = s - at;
  const line = local < swapAt ? lines[0] : lines[1];
  return (
    <div style={{...said(36), textAlign: 'center', textWrap: 'balance'}}>
      {line.map(([w, start, hot], i) => (
        <span key={`${w}${i}`} style={{opacity: prog(local, start - 0.04, start + 0.1, ARRIVE), color: hot ? AMBER : INK}}>
          {w}
          {i === line.length - 1 ? '' : ' '}
        </span>
      ))}
    </div>
  );
};

export const ClipBeat: React.FC<{t: number}> = ({t}) => {
  const s = t - T.CLIP_FROM;
  const k = life(t, T.CLIP_FROM, T.CAL_FROM, 0.35, 0.3);
  if (k <= 0) return null;
  const inB = s >= T.B_IN;
  const flash = s >= T.A_IN + T.A_LEN && s < T.B_IN + 0.2 ? 1 - Math.abs(s - (T.B_IN - 0.05)) / 0.25 : 0;
  const held = s >= T.B_IN + T.B_LEN - 0.02;
  const wipe = prog(s, 0, T.WIN_IN, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 396, ...kick, ...rise(life(s, 0.1, 99, 0.4, 0.01), 8)}}>{T.KICK}</div>
      <div style={{position: 'absolute', left: X0, top: WIN_Y, width: WIN_W, height: WIN_H, overflow: 'hidden', background: '#050505', border: `2px solid ${DIM}`, boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}>
        {CLIPS.map((c) => (
          <Sequence key={c.src} from={Math.round((T.CLIP_FROM + c.at) * FPS)} durationInFrames={Math.round(c.len * FPS)} layout="none">
            <OffthreadVideo src={staticFile(c.src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + c.push * prog(s, c.at, c.at + c.len)})`, transformOrigin: '50% 35%'}} />
          </Sequence>
        ))}
        {s < T.A_IN + 0.02 ? <Img src={staticFile('radar/bap/clip_a_first.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} /> : null}
        {s >= T.A_IN + T.A_LEN - 0.02 && s < T.B_IN + 0.02 ? <Img src={staticFile('radar/bap/clip_a_last.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} /> : null}
        {held ? <Img src={staticFile('radar/bap/clip_b_last.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${B_PUSH_END})`, transformOrigin: '50% 35%'}} /> : null}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, background: 'linear-gradient(rgba(5,5,5,0), rgba(5,5,5,0.88) 55%)'}} />
        <div style={{position: 'absolute', left: 28, right: 28, bottom: 22}}>
          {inB ? <Subtitle s={s} lines={T.SAID_B} at={T.B_IN} swapAt={T.LINE_B2_AT} /> : <Subtitle s={s} lines={T.SAID_A} at={T.A_IN} swapAt={T.LINE_A2_AT} />}
        </div>
        {inB ? <div style={{position: 'absolute', left: 16, top: 60, ...chip('#050505', AMBER), fontWeight: 800, ...rise(life(s, T.B_IN, T.B_IN + T.FADHLINA_AT, 0.3, 0.3), 6)}}>{T.GAP_TAG}</div> : null}
        {inB ? <div style={{position: 'absolute', left: 28, bottom: 132, ...chip(AMBER, '#050505'), fontWeight: 800, ...rise(life(s, T.B_IN + T.FADHLINA_AT, 99, 0.3, 0.01), 6)}}>{T.FADHLINA}</div> : null}
        <div style={{position: 'absolute', right: 16, top: 16, ...chip('rgba(5,5,5,0.75)', INK), opacity: life(s, 0.6, 99, 0.4, 0.01)}}>{T.CREDIT_VIDEO}</div>
        <div style={{position: 'absolute', inset: 0, background: '#F2F0E8', opacity: Math.max(0, flash) * 0.85}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: WIN_Y + WIN_H + 18, width: W0, ...said(34), color: INK, ...rise(life(s, T.WHY_AT, 99, 0.4, 0.01) * 0.85)}}>{T.WHY}</div>
    </div>
  );
};

// ---------- calendar beat ----------
const DAYS = ['ISN', 'SEL', 'RAB', 'KHA', 'JUM', 'SAB', 'AHD'];
const CAL_Y = 446;
const HEAD_H = 92;
const DOW_H = 40;
const ROW_H = 52;
const COL_W = W0 / 7;

type Page = {month: string; amount: string; offset: number; mark: number; markLabel: string};
const P1: Page = {month: 'JANUARI 2026', amount: 'RM150', offset: 3, mark: 5, markLabel: T.P1_MARK}; // 1 Jan 2026 = Khamis
const P2: Page = {month: 'JANUARI 2027', amount: 'RM200', offset: 4, mark: 4, markLabel: T.P2_MARK}; // 1 Jan 2027 = Jumaat

const cellOf = (p: Page, d: number) => {
  const i = p.offset + d - 1;
  return {x: (i % 7) * COL_W, y: HEAD_H + DOW_H + Math.floor(i / 7) * ROW_H};
};

/** One wall-calendar page on paper: black header with the month and the aid amount, Monday-first grid, one day marked. */
const CalPage: React.FC<{p: Page; markK: number}> = ({p, markK}) => {
  const m = cellOf(p, p.mark);
  const rows = Math.ceil((p.offset + 31) / 7);
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPER, boxShadow: '0 18px 40px rgba(0,0,0,0.55)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: HEAD_H, background: '#0B0B09', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px'}}>
        <div style={{...said(40)}}>{p.month}</div>
        <div style={{...said(58), color: AMBER}}>{p.amount}</div>
      </div>
      {DAYS.map((d, i) => (
        <div key={d} style={{position: 'absolute', left: i * COL_W, width: COL_W, top: HEAD_H + 6, textAlign: 'center', ...small, fontSize: 24, color: '#6B6962'}}>{d}</div>
      ))}
      {Array.from({length: 31}, (_, n) => n + 1).map((d) => {
        const c = cellOf(p, d);
        const hot = d === p.mark;
        return (
          <div key={d} style={{position: 'absolute', left: c.x, top: c.y, width: COL_W, height: ROW_H, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 30, color: PAPER_INK, opacity: hot ? 1 : 0.55}}>
            {d}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: m.x + COL_W / 2 - 30, top: m.y + ROW_H / 2 - 30, width: 60, height: 60, borderRadius: 30, border: `5px solid ${PAPER_INK}`, background: AMBER, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: PAPER_INK, opacity: markK, transform: `scale(${0.6 + 0.4 * markK})`}}>
        {p.mark}
      </div>
      <div style={{position: 'absolute', left: m.x + COL_W - 4, top: m.y + ROW_H / 2 - 20, ...chip(PAPER_INK, AMBER), fontWeight: 800, fontSize: 26, opacity: markK, transform: `translateX(${(1 - markK) * -10}px)`}}>
        {p.markLabel}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: HEAD_H + DOW_H + rows * ROW_H + 6, height: 2, background: '#CFCCC2'}} />
    </div>
  );
};

const PAGE_H = HEAD_H + DOW_H + 5 * ROW_H + 16;

export const CalendarBeat: React.FC<{t: number}> = ({t}) => {
  const s = t - T.CAL_FROM;
  const k = life(t, T.CAL_FROM, T.SUM_FROM, 0.35, 0.3);
  if (k <= 0) return null;
  const flip = prog(s, T.FLIP_AT, T.FLIP_AT + T.FLIP_S, LEAVE);
  const p1Mark = prog(s, 0.7, 1.0, ARRIVE);
  const p2Mark = prog(s, T.FLIP_AT + 0.6, T.FLIP_AT + 0.9, ARRIVE);
  const stamp = prog(s, T.P2_STAMP_AT, T.P2_STAMP_AT + 0.22, ARRIVE);
  const enter = prog(s, 0.1, 0.5, ARRIVE);
  const page2 = s >= T.FLIP_AT + T.FLIP_S - 0.05; // kicker swaps once page 1 has flipped away
  const below = CAL_Y + PAGE_H;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 396, ...kick, ...rise(page2 ? life(s, T.FLIP_AT + 0.2, 99, 0.35, 0.01) : life(s, 0.05, T.FLIP_AT + 0.2, 0.4, 0.25), 8)}}>{page2 ? T.CAL_KICK2 : T.CAL_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: CAL_Y, width: W0, height: PAGE_H, perspective: 1600, opacity: enter, transform: `translateY(${(1 - enter) * 16}px)`}}>
        {flip > 0 ? <CalPage p={P2} markK={p2Mark} /> : null}
        {flip < 1 ? (
          <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 0%', transform: `rotateX(${flip * 100}deg)`, opacity: 1 - prog(flip, 0.7, 1, LEAVE), backfaceVisibility: 'hidden'}}>
            <CalPage p={P1} markK={p1Mark} />
          </div>
        ) : null}
      </div>
      {page2 ? (
        <>
          {/* stamp on the paper's bottom edge, off the grid: no numerals cut, no January implied (Fable stills #8) */}
          <div style={{position: 'absolute', left: X0 + 16, top: below + 10, padding: '10px 16px', border: `3px dashed ${AMBER}`, background: 'rgba(5,5,5,0.94)', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: AMBER, whiteSpace: 'nowrap', opacity: stamp, transform: `rotate(-2deg) scale(${1.25 - 0.25 * stamp})`, transformOrigin: '0% 50%'}}>
            {T.P2_STAMP}
          </div>
          <div style={{position: 'absolute', left: X0, top: below + 84, width: W0, ...small, ...rise(life(s, T.FLIP_AT + 0.7, 99, 0.4, 0.01), 6)}}>{T.P2_SRC}</div>
          <div style={{position: 'absolute', left: X0, top: below + 120, width: W0, ...said(40), ...rise(life(s, T.P2_LINE_AT, 99, 0.4, 0.01))}}>{T.P2_LINE}</div>
        </>
      ) : (
        <div style={{position: 'absolute', left: X0, top: below + 20, width: W0, opacity: 1 - prog(s, T.FLIP_AT - 0.1, T.FLIP_AT + 0.2, LEAVE)}}>
          <div style={{...said(40), ...rise(life(s, 0.5, 99, 0.4, 0.01))}}>{T.P1_LINE}</div>
          <div style={{...small, marginTop: 12, ...rise(life(s, 0.9, 99, 0.4, 0.01), 6)}}>{T.P1_SRC}</div>
        </div>
      )}
    </div>
  );
};
