import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

// Beat maps from tools/beatmap.py (public/beats/<slug>.json). Every time is in seconds from the first frame of the
// video, which is where the user starts the TikTok sound (the map's `start` in the song). See memory paksi-beat-sync.

export type Drop = {t: number; gain: number};
export type BeatMap = {
  source: string;
  /** Segment start in the song (s): the user starts the TikTok sound here. */
  start: number;
  dur: number;
  bpm: number;
  meter: number;
  beats: number[];
  /** Bar lines (beat one). */
  downbeats: number[];
  /** Strongest attacks, s = 0..1. */
  hits: {t: number; s: number}[];
  /** Beats where the loudness jumps (dB gain over the two seconds before). */
  drops: Drop[];
};

const isBeatMap = (m: unknown): m is BeatMap => {
  const o = m as BeatMap;
  return !!o && typeof o.bpm === 'number' && Array.isArray(o.beats) && Array.isArray(o.downbeats) && Array.isArray(o.drops);
};

/** Fetch public/beats/<slug>.json (use in calculateMetadata, or via useBeatMap in a component). */
export const loadBeatMap = async (slug: string): Promise<BeatMap> => {
  const res = await fetch(staticFile(`beats/${slug}.json`));
  if (!res.ok) throw new Error(`beat map ${slug}: HTTP ${res.status}; run tools/beatmap.py first`);
  const m: unknown = await res.json();
  if (!isBeatMap(m)) throw new Error(`beat map ${slug}: not a tools/beatmap.py file`);
  return m;
};

/** The beat map, or null on the first render; the render waits for it (delayRender). */
export const useBeatMap = (slug: string): BeatMap | null => {
  const [map, setMap] = useState<BeatMap | null>(null);
  const [handle] = useState(() => delayRender(`beat map ${slug}`));
  useEffect(() => {
    loadBeatMap(slug)
      .then((m) => {
        setMap(m);
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [slug, handle]);
  return map;
};

/** Nearest beat to t. */
export const snapToBeat = (m: BeatMap, t: number): number =>
  m.beats.reduce((best, b) => (Math.abs(b - t) < Math.abs(best - t) ? b : best), m.beats[0] ?? t);

/** First bar line at or after t (1 ms tolerance), or undefined past the end of the map. */
export const nextDownbeat = (m: BeatMap, t: number): number | undefined => m.downbeats.find((d) => d >= t - 1e-3);

/** Last beat at or before t, or undefined before the first beat. Handy for pulses: t - lastBeat(m, t). */
export const lastBeat = (m: BeatMap, t: number): number | undefined => {
  let last: number | undefined;
  for (const b of m.beats) {
    if (b > t + 1e-3) break;
    last = b;
  }
  return last;
};

/** Drops at least minGain dB, biggest first. */
export const drops = (m: BeatMap, minGain = 0): Drop[] => m.drops.filter((d) => d.gain >= minGain).sort((a, b) => b.gain - a.gain);

/** Video frame of a beat time. */
export const beatFrame = (t: number, fps: number): number => Math.round(t * fps);

/** The map as heard from another start in the same song (the user starts the TikTok sound `start` s into the song instead
 * of at the map's own start). Times shift by the difference; anything before the new t = 0 drops out. */
export const fromStart = (m: BeatMap, start = m.start): BeatMap => {
  const d = start - m.start;
  if (!d) return m;
  const sh = (ts: number[]) => ts.map((t) => t - d).filter((t) => t >= 0);
  return {
    ...m,
    start,
    beats: sh(m.beats),
    downbeats: sh(m.downbeats),
    hits: m.hits.map((h) => ({...h, t: h.t - d})).filter((h) => h.t >= 0),
    drops: m.drops.map((x) => ({...x, t: x.t - d})).filter((x) => x.t >= 0),
  };
};

/** Nearest time in `grid` within ±win of t, or undefined. */
export const nearestWithin = (grid: number[], t: number, win: number): number | undefined =>
  grid.reduce<number | undefined>((best, g) => (Math.abs(g - t) <= win && (best === undefined || Math.abs(g - t) < Math.abs(best - t)) ? g : best), undefined);

/** Piecewise-linear time map through [story, video] pairs (both strictly increasing); slope 1 outside the pairs. */
export type Warp = {pairs: [number, number][]; toVideo: (t: number) => number; toStory: (v: number) => number};
export const warpOf = (pairs: [number, number][]): Warp => {
  const map = (from: 0 | 1, x: number) => {
    const to = 1 - from;
    const i = pairs.findIndex((p, k) => k < pairs.length - 1 && x <= pairs[k + 1][from]);
    const [a, b] = i < 0 ? [pairs[pairs.length - 2], pairs[pairs.length - 1]] : [pairs[i], pairs[i + 1]];
    if (x < a[from] || x > b[from]) return x - (x < a[from] ? a : b)[from] + (x < a[from] ? a : b)[to];
    return a[to] + ((x - a[from]) / (b[from] - a[from])) * (b[to] - a[to]);
  };
  return {pairs, toVideo: (t) => map(0, t), toStory: (v) => map(1, v)};
};
