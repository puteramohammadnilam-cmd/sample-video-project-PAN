import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import type {Cue, ScaleData, SummaryCommon} from './types';

// Closing summary "scale" (2 Nov 2026): amounts on one rail drawn to true scale, low to high, for stories about a real range
// (pay, prices, fares). A marker climbs the rail as each row lands. When two values sit close, the rows push apart and a thin
// leader ties each row to its true spot on the rail, so the spacing on the rail stays honest. t = seconds since the beat starts.

const PAPER = '#F2F0E8';
const RAIL_X = 104;
const TEXT_X = 170;
const TEXT_W = 760; // clear of TikTok's right rail
const RAIL_BOTTOM = 1040;
const RAIL_TOP = 450;
const BIG_H = 76; // the amount, on its own line
const LINE_H = 44; // each line of text under it
const CHARS_PER_LINE = 40;
const GAP = 12;
const READ_WPS = 3;
const MIN_STEP_S = 0.9;
const HOLD_S = 0.6;
const ASK_TOP = 1126;

const wordsOf = (s: string) => s.split(/\s+/).filter(Boolean).length;
type Input = ScaleData & {ask?: string};

/** When each row lands: its share of the reading time, never closer than MIN_STEP_S. */
const timing = (d: Input) => {
  const at = d.rows.reduce<number[]>((acc, r, i) => [...acc, i ? acc[i - 1] + Math.max(MIN_STEP_S, (wordsOf(d.rows[i - 1].text) + 1) / READ_WPS) : 0.25], []);
  const last = d.rows[d.rows.length - 1];
  const askAt = at[at.length - 1] + Math.max(MIN_STEP_S, (wordsOf(last.text) + 1) / READ_WPS);
  return {at, askAt, done: askAt + (d.ask ? wordsOf(d.ask) / READ_WPS : 0)};
};

export const scaleCues = (d: Input, from: number): Cue[] => {
  const tm = timing(d);
  return [
    ...tm.at.map((a) => ({at: from + a, sfx: 'counter_roll', vol: 0.24})),
    ...(d.ask ? [{at: from + tm.askAt, sfx: 'ping', vol: 0.26}] : []),
  ];
};
export const scaleMinS = (d: Input): number => timing(d).done + HOLD_S;

/** Rows bottom-up: on the rail's true height unless that would overlap the row below. */
const layout = (d: ScaleData) => {
  const lo = d.rows[0].value;
  const hi = d.rows[d.rows.length - 1].value;
  const railY = (v: number) => RAIL_BOTTOM - ((v - lo) / (hi - lo)) * (RAIL_BOTTOM - RAIL_TOP);
  const hOf = (text: string) => BIG_H + Math.ceil(text.length / CHARS_PER_LINE) * LINE_H;
  return d.rows.reduce<{y: number; top: number; h: number}[]>((acc, r) => {
    const h = hOf(r.text);
    const prevTop = acc.length ? acc[acc.length - 1].top : Infinity;
    return [...acc, {y: railY(r.value), top: Math.min(railY(r.value) - h / 2, prevTop - h - GAP), h}];
  }, []);
};

export const Scale: React.FC<SummaryCommon & ScaleData> = ({t, ask, rows}) => {
  const tm = timing({rows, ask});
  const pos = layout({rows});
  const k = prog(t, 0, 0.3, ARRIVE);
  const marker = pos.reduce((y, p, i) => y + (p.y - y) * prog(t, tm.at[i] - 0.15, tm.at[i] + 0.35, CAMERA), pos[0].y);
  const askK = ask ? prog(t, tm.askAt, tm.askAt + 0.35, ARRIVE) : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: k, background: 'linear-gradient(180deg, rgba(5,5,5,0) 200px, rgba(5,5,5,0.76) 440px, rgba(5,5,5,0.76) 1380px, rgba(5,5,5,0) 1540px)'}} />
      <div style={{position: 'absolute', left: RAIL_X - 1, top: pos[pos.length - 1].y, width: 2, height: pos[0].y - pos[pos.length - 1].y, background: PAPER, opacity: 0.3 * k}} />
      <div style={{position: 'absolute', left: RAIL_X - 3, top: marker, width: 6, height: pos[0].y - marker, background: AMBER, opacity: k}} />
      <div style={{position: 'absolute', left: RAIL_X - 12, top: marker - 12, width: 24, height: 24, borderRadius: 12, background: AMBER, opacity: k}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {pos.map((p, i) => (
          <line key={i} x1={RAIL_X} y1={p.y} x2={TEXT_X - 10} y2={p.top + BIG_H / 2} stroke={PAPER} strokeWidth={2} strokeOpacity={0.6} opacity={prog(t, tm.at[i], tm.at[i] + 0.3)} />
        ))}
      </svg>
      {rows.map((r, i) => {
        const rk = prog(t, tm.at[i], tm.at[i] + 0.35, ARRIVE);
        return rk > 0 ? (
          <div key={r.big} style={{position: 'absolute', left: TEXT_X, top: pos[i].top + 10 * (1 - rk), width: TEXT_W, opacity: rk, color: PAPER}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 74, lineHeight: `${BIG_H}px`, letterSpacing: -2.5, color: r.hot ? AMBER : PAPER}}>{r.big}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: `${LINE_H}px`}}>{r.text}</div>
          </div>
        ) : null;
      })}
      {askK > 0 ? (
        <div style={{position: 'absolute', left: 64, top: ASK_TOP + 10 * (1 - askK), width: 860, boxSizing: 'border-box', opacity: askK, border: `3px dashed ${AMBER}`, background: 'rgba(5,5,5,0.9)', padding: '14px 24px 18px'}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 4, color: PAPER, marginBottom: 6}}>SOALAN</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: 1.06, letterSpacing: -2, color: PAPER}}>
            {ask?.slice(0, -1)}
            <span style={{color: AMBER}}>?</span>
          </div>
        </div>
      ) : null}
    </>
  );
};
