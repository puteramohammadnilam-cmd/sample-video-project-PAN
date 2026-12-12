import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {MONO, TEXT_X} from '../ui';
import type {Proj} from '../Radar';
import type {Cue, MapPlace, MapScreenPlace, Summary, SummaryBeat, SummaryCommon} from './types';
import {Panel, panelCues, panelMinS} from './Panel';
import {MapFacts, mapCues, mapMinS} from './MapFacts';
import {TimeLog, logCues, logMinS} from './TimeLog';
import {Known, knownCues, knownMinS} from './Known';
import {Scale, scaleCues, scaleMinS} from './Scale';

// CLOSING SUMMARY (Story.summary, 1 Nov 2026): the engine side of the summary beats. Each beat draws its component in screen
// space over the map (t = seconds since its beat started) and builds in with its own animation; the engine does the exit
// (fade plus a slight slide down over EXIT_S, ending at the beat's `to`). The closing question rides only on the last beat.
// While the summary is up the story's own map layers and the series label give way (summaryK) and the map dims a little.

export const EXIT_S = 0.35;
const EXIT_SLIDE = 28; // px down while a beat leaves
const IN_S = 0.3; // story layers give way this long before the first beat
const CREDIT_TOP = 1490; // credit line, clear of TikTok's caption (y > 1560)
const CREDIT_W = 830; // clear of the right rail (x > 960)
const CREDIT_IN_S = 0.4;
const GREY = '#8C8C88';
const WHOOSH = {sfx: 'whoosh', vol: 0.3}; // soft, at each beat change
/** Items each component lays out, [min, max]. */
const RANGE = {panel: [2, 5], map: [1, 4], log: [2, 6], known: [1, 4], unknown: [0, 3], scale: [2, 6]} as const;

/** The summary's span in story seconds: first beat in, last beat out. */
export const summarySpan = (sm: Summary): [number, number] => [sm.beats[0].from, sm.beats[sm.beats.length - 1].to];
/** The closing question, on the last beat only. */
export const askOf = (sm: Summary, i: number) => (i === sm.beats.length - 1 ? sm.ask : undefined);

/** 0..1, how far the summary is up (the engine folds it into `cover`). */
export const summaryK = (sm: Summary | undefined, t: number) => {
  if (!sm?.beats.length) return 0;
  const [a, b] = summarySpan(sm);
  return prog(t, a - IN_S, a, ARRIVE) * (1 - prog(t, b - EXIT_S, b, LEAVE));
};

/** Each place projected to the screen (ground-aware proj), for MapFacts and mapFrameOk. */
export const screenPlaces = (places: MapPlace[], proj: Proj): MapScreenPlace[] =>
  places.map(({lat, lon, ...p}) => {
    const {x, y} = proj(lat, lon);
    return {...p, x, y};
  });

const cuesOf = (b: SummaryBeat, ask?: string): Cue[] => {
  if (b.kind === 'panel') return panelCues({...b, ask}, b.from);
  if (b.kind === 'map') return mapCues({...b, ask}, b.from);
  if (b.kind === 'log') return logCues({...b, ask}, b.from);
  if (b.kind === 'scale') return scaleCues({...b, ask}, b.from);
  return knownCues({...b, ask}, b.from);
};
/** Beat SFX from each component plus a soft whoosh at every beat change. */
export const summaryCues = (sm: Summary): Cue[] => sm.beats.flatMap((b, i) => [{at: b.from, ...WHOOSH}, ...cuesOf(b, askOf(sm, i))]);

/** Shortest the beat may last (its component's minimum, with the question when it is the last beat). */
export const minSOf = (b: SummaryBeat, ask?: string): number => {
  if (b.kind === 'panel') return panelMinS({...b, ask});
  if (b.kind === 'map') return mapMinS({...b, ask});
  if (b.kind === 'log') return logMinS({...b, ask});
  if (b.kind === 'scale') return scaleMinS({...b, ask});
  return knownMinS({...b, ask});
};

const outOf = (what: string, n: number, [lo, hi]: readonly [number, number]) => (n < lo || n > hi ? [`${what}: ${n} (supported ${lo}–${hi})`] : []);
/** Item counts outside what the component lays out. */
export const countErr = (b: SummaryBeat): string[] => {
  if (b.kind === 'panel') return outOf('panel rows', b.rows.length, RANGE.panel);
  if (b.kind === 'map') return outOf('map places', b.places.length, RANGE.map);
  if (b.kind === 'log') return outOf('log entries', b.entries.length, RANGE.log);
  if (b.kind === 'scale') return outOf('scale rows', b.rows.length, RANGE.scale);
  return [...outOf('known facts', b.known.length, RANGE.known), ...outOf('unknowns', b.unknown.length, RANGE.unknown)];
};

const Beat: React.FC<{b: SummaryBeat; c: SummaryCommon; proj: Proj}> = ({b, c, proj}) => {
  if (b.kind === 'panel') return <Panel {...c} title={b.title} rows={b.rows} status={b.status} />;
  if (b.kind === 'map') return <MapFacts {...c} places={screenPlaces(b.places, proj)} time={b.time} />;
  if (b.kind === 'log') return <TimeLog {...c} entries={b.entries} sources={b.sources} />;
  if (b.kind === 'scale') return <Scale {...c} rows={b.rows} />;
  return <Known {...c} known={b.known} unknown={b.unknown} head={b.head} />;
};

/** The summary layer: the beat that is up (exit: fade plus slide over EXIT_S to its `to`) and the credit line. */
export const SummaryLayer: React.FC<{sm: Summary; t: number; proj: Proj}> = ({sm, t, proj}) => {
  if (!sm.beats.length) return null;
  const [a, z] = summarySpan(sm);
  const credit = prog(t, a, a + CREDIT_IN_S, ARRIVE) * (1 - prog(t, z - EXIT_S, z, LEAVE));
  return (
    <>
      {sm.beats.map((b, i) => {
        if (t < b.from || t >= b.to) return null;
        const out = prog(t, b.to - EXIT_S, b.to, LEAVE);
        return (
          <AbsoluteFill key={i} style={{opacity: 1 - out, transform: out > 0 || sm.lift ? `translateY(${out * EXIT_SLIDE - (sm.lift ?? 0)}px)` : undefined}}>
            <Beat b={b} c={{t: t - b.from, ask: askOf(sm, i), contoh: sm.contoh}} proj={proj} />
          </AbsoluteFill>
        );
      })}
      {sm.credit && credit > 0 ? (
        <div style={{position: 'absolute', left: TEXT_X, top: CREDIT_TOP, width: CREDIT_W, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: GREY, opacity: credit}}>{sm.credit}</div>
      ) : null}
    </>
  );
};
