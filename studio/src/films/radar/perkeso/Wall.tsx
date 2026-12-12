import React, {useLayoutEffect, useRef} from 'react';
import {SANS} from '../../../lib/fonts';
import {CAMERA, prog} from '../../../lib/motion';

// RADAR PERKESO hero device (4 Nov 2026): a dot wall drawn to true scale. One dot = one employer: 10,033 employers PERKESO found
// had not registered or not paid for their domestic workers, 864 of them people of high profile (the Minister's figures).
// Rows fill top to bottom while a counter rolls up to 10,033; then the 864 turn amber one by one, every other dot dims, and the 864
// slide together into one block at the top of the wall, so the share reads at a glance. Dots swap places: none is added or lost.
// One <canvas>, redrawn from `t` alone (no state between frames), so every render of a frame is identical.

export const N = 10033;
export const K = 864;
export const COLS = 136;
export const PITCH = 6;
const DOT = 5;
export const ROWS = Math.ceil(N / COLS);
export const WALL_W = COLS * PITCH;
export const WALL_H = ROWS * PITCH;
/** Wall-scene seconds: rows fill, caption, the swap to the 864 line, the 864 turning amber, the 864 gathering. */
export const WALL_T = {fill: [0.5, 2.1], caption: 0.9, swap: 3.6, lit: [3.7, 4.7], gather: [4.8, 6.0]} as const;

const mulberry32 = (seed: number) => {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** K distinct dots out of N, in the order they turn amber: a partial Fisher-Yates with a fixed seed. */
const pickLit = (): readonly number[] => {
  const rnd = mulberry32(864);
  const pool = Array.from({length: N}, (_, i) => i);
  for (let i = 0; i < K; i++) {
    const j = i + Math.floor(rnd() * (N - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return Object.freeze(pool.slice(0, K));
};
export const LIT = pickLit();
if (LIT.length !== K || new Set(LIT).size !== K || !LIT.every((i) => Number.isInteger(i) && i >= 0 && i < N)) {
  throw new Error(`Wall: lit set must be exactly ${K} unique dots below ${N}, got ${LIT.length} (${new Set(LIT).size} unique)`);
}
const RANK = (() => {
  const r = new Int16Array(N).fill(-1);
  LIT.forEach((idx, k) => {
    r[idx] = k;
  });
  return r;
})();

// Where each dot ends after the gather: amber dots outside the first K cells swap with the grey dots inside them.
const DEST = (() => {
  const d = Int16Array.from({length: N}, (_, i) => i);
  const amberOut = LIT.filter((i) => i >= K).sort((a, b) => a - b);
  const greyIn = Array.from({length: K}, (_, i) => i).filter((i) => RANK[i] < 0);
  if (amberOut.length !== greyIn.length) throw new Error(`Wall: gather swaps do not pair up, ${amberOut.length} and ${greyIn.length}`);
  amberOut.forEach((from, j) => {
    d[from] = greyIn[j];
    d[greyIn[j]] = from;
  });
  return d;
})();

type RGB = readonly [number, number, number];
const GREY: RGB = [170, 170, 164];
const DIM: RGB = [78, 78, 74];
const AMBER_RGB: RGB = [255, 176, 0];
const FRONT: RGB = [242, 241, 236];
const mix = (a: RGB, b: RGB, k: number): string => `rgb(${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)})`;
const css = (c: RGB): string => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
const mixRgb = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const RAMP = 0.1; // each lit dot's own turn takes this share of the lighting time

/** How many dots are on the wall at scene time t (rows fill in order, so this is also what the counter shows). */
export const filledAt = (t: number): number => Math.round(N * prog(t, WALL_T.fill[0], WALL_T.fill[1], CAMERA));

export const Wall: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const count = filledAt(t);
  const u = prog(t, WALL_T.lit[0], WALL_T.lit[1]); // 0..1 over the lighting, linear so the dots turn at an even pace
  const dim = prog(t, WALL_T.lit[0], WALL_T.lit[1], CAMERA);
  const move = prog(t, WALL_T.gather[0], WALL_T.gather[1]); // 0..1, linear; each dot eases inside it
  useLayoutEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, WALL_W, WALL_H);
    const rest = mixRgb(GREY, DIM, dim);
    const front = count < N && u <= 0;
    const draw = (i: number, color: string) => {
      const to = DEST[i];
      const row = Math.floor(i / COLS);
      const lag = (Math.min(row, Math.floor(to / COLS)) / ROWS) * 0.3; // the block fills from the top down
      const e = to === i ? 0 : prog(move, lag, lag + 0.7, CAMERA);
      const x = ((i % COLS) + ((to % COLS) - (i % COLS)) * e) * PITCH;
      const y = (row + (Math.floor(to / COLS) - row) * e) * PITCH;
      g.fillStyle = color;
      g.fillRect(x, y, DOT, DOT);
    };
    for (let i = 0; i < count; i++) {
      if (RANK[i] >= 0) continue;
      draw(i, front && i >= count - COLS ? mix(FRONT, GREY, 0.25) : css(rest));
    }
    for (let i = 0; i < count; i++) { // amber last, so a sliding dot is never hidden
      const rank = RANK[i];
      if (rank < 0) continue;
      draw(i, front && i >= count - COLS ? mix(FRONT, GREY, 0.25) : mix(rest, AMBER_RGB, clamp01((u - (rank / K) * (1 - RAMP)) / RAMP)));
    }
  }, [count, u, dim, move]);
  return <canvas ref={ref} width={WALL_W} height={WALL_H} style={{width: WALL_W, height: WALL_H, display: 'block'}} />;
};

/**
 * The counter: RollingNumber's odometer carry (the lowest wheel turns, a higher wheel moves only while every lower wheel passes
 * 9 to 0) with the thousands comma the on-screen line needs ("10,033"), which RollingNumber cannot draw.
 */
export const Odo: React.FC<{value: number; size: number; color: string}> = ({value, size, color}) => {
  const v = Math.max(0, value);
  const lead = Math.floor(v).toString().length;
  const places = [4, 3, 2, 1, 0];
  return (
    <div style={{display: 'inline-flex', alignItems: 'flex-start', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color}}>
      {places.map((p) => {
        const unit = 10 ** p;
        const wheel = (Math.floor(v / unit) % 10) + Math.max(0, (v % unit) - (unit - 1));
        const hidden = p >= lead && p > 0;
        return (
          <React.Fragment key={p}>
            {p === 2 && lead >= 4 ? <span style={{display: 'block', width: size * 0.3, height: size, textAlign: 'center'}}>,</span> : null}
            {hidden ? null : (
              <div style={{width: size * 0.62, height: size, overflow: 'hidden', textAlign: 'center', maskImage: 'linear-gradient(transparent, black 14%, black 86%, transparent)'}}>
                <div style={{transform: `translateY(${-wheel * size}px)`}}>
                  {Array.from({length: 11}, (_, d) => (
                    <div key={d} style={{height: size}}>{d % 10}</div>
                  ))}
                </div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
