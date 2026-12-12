import React, {createContext, useContext, useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export type Line = {
  id: string;
  text: string; // narration, spoken and shown as caption word for word
  label: string; // chapter label, top left
  source?: string; // mono source line under the label
  gapAfter?: number; // seconds of silence after this line
};

export type Timing = Record<string, number>; // line id -> audio seconds

export type Slot = {id: string; start: number; end: number; line: Line};

export const LEAD_IN_S = 1.4;
export const TAIL_S = 2.5;
const DEFAULT_GAP_S = 0.35;

export const buildSlots = (lines: Line[], timing: Timing, fps: number): {slots: Slot[]; total: number} => {
  let cursor = LEAD_IN_S * fps;
  const slots = lines.map((line) => {
    const dur = timing[line.id];
    if (dur === undefined) throw new Error(`No audio timing for line "${line.id}"`);
    const start = Math.round(cursor);
    const end = Math.round(cursor + dur * fps);
    cursor = end + (line.gapAfter ?? DEFAULT_GAP_S) * fps;
    return {id: line.id, start, end, line};
  });
  return {slots, total: Math.round(cursor + TAIL_S * fps)};
};

type Ctx = {slots: Slot[]; byId: Record<string, Slot>};
const TimelineCtx = createContext<Ctx | null>(null);

export const TimelineProvider: React.FC<{slots: Slot[]; children: React.ReactNode}> = ({slots, children}) => {
  const value = useMemo(() => ({slots, byId: Object.fromEntries(slots.map((s) => [s.id, s]))}), [slots]);
  return <TimelineCtx.Provider value={value}>{children}</TimelineCtx.Provider>;
};

const ease = Easing.bezier(0.45, 0, 0.2, 1);

/** Beat helpers: everything on screen is keyed to narration lines, never to raw seconds. */
export const useBeat = () => {
  const ctx = useContext(TimelineCtx);
  if (!ctx) throw new Error('useBeat outside TimelineProvider');
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slot = (id: string) => {
    const s = ctx.byId[id];
    if (!s) throw new Error(`Unknown line id "${id}"`);
    return s;
  };
  const at = (id: string, offsetS = 0) => slot(id).start + offsetS * fps;
  const end = (id: string, offsetS = 0) => slot(id).end + offsetS * fps;
  /** 0..1 eased progress between two frames. */
  const p = (from: number, to: number) =>
    interpolate(frame, [from, Math.max(to, from + 1)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  /** Fade in at `from`, fade out at `to` (frames), with `fadeS` seconds of fade. */
  const window = (from: number, to: number, fadeS = 0.6) =>
    Math.min(p(from, from + fadeS * fps), 1 - p(to - fadeS * fps, to));
  const active = ctx.slots.findLast((s) => frame >= s.start) ?? ctx.slots[0];
  return {frame, fps, at, end, p, window, active, slots: ctx.slots};
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
