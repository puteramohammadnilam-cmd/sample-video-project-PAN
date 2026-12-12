import {V3} from '../../components/three/Stage';
import {smooth} from '../../components/lab/hud';
import {PARTIES, PD, PH, PW, RS_SPOT, TX0, TX1, TZ, Times} from './layout';

// Serbia: the plate breaks on landing. Pieces fly in arcs high enough to clear every plate, settle across both sides of the table,
// then fly back and stack where the PH plate forms. A flight that would clip a plate is thrown out when the pieces are dealt.

const COUNT = 108;
const SIZE = 0.1;
const SCATTER_S = 1.0;
const ARC_1 = 1.5;
const ARC_2 = 1.7;

type XZ = [number, number];
export type Piece = {scatter: XZ; stack: V3; delay: number};

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};

const onPlate = (x: number, z: number, pad: number) => PARTIES.some((p) => Math.abs(x - p.x) < PW / 2 + pad && Math.abs(z - p.z) < PD / 2 + pad);

const flight = (from: XZ, to: XZ, s: number, arc: number, y0: number, y1: number): V3 => [from[0] + (to[0] - from[0]) * s, y0 + (y1 - y0) * s + arc * 4 * s * (1 - s), from[1] + (to[1] - from[1]) * s];

const start: XZ = [RS_SPOT[0], RS_SPOT[2]];

const clipsPlate = (a: XZ, b: XZ, arc: number, y0: number, y1: number) =>
  Array.from({length: 60}, (_, k) => flight(a, b, k / 59, arc, y0, y1)).some(([x, y, z]) => y < PH + SIZE && onPlate(x, z, SIZE / 2));

const make = (): Piece[] => {
  const r = rng(113);
  const out: Piece[] = [];
  while (out.length < COUNT) {
    const i = out.length;
    const x = TX0 + 0.2 + r() * (TX1 - TX0 - 0.4);
    const z = -TZ + 0.2 + r() * (TZ * 2 - 0.4);
    if (onPlate(x, z, 0.25)) continue;
    // stacked in the plate's own footprint, so the plate forms over them
    const stack: V3 = [RS_SPOT[0] - PW / 2 + SIZE / 2 + (i % 9) * (PW - SIZE) / 8, SIZE / 2 + Math.floor(i / 36) * SIZE, RS_SPOT[2] - PD / 2 + SIZE / 2 + (Math.floor(i / 9) % 4) * (PD - SIZE) / 3];
    if (clipsPlate(start, [x, z], ARC_1, SIZE, SIZE / 2) || clipsPlate([x, z], [stack[0], stack[2]], ARC_2, SIZE / 2, stack[1])) continue; // solid rule: every flight clears every plate
    out.push({scatter: [x, z], stack, delay: r() * 0.35});
  }
  return out;
};

export const PIECES = make();

export const piecePos = (p: Piece, t: number, tm: Times): V3 => {
  const [a, b] = tm.rs.gather;
  const s = smooth(t, a + p.delay, b);
  if (s > 0) return flight(p.scatter, [p.stack[0], p.stack[2]], s, ARC_2, SIZE / 2, p.stack[1]);
  const u = Math.min(1, Math.max(0, (t - tm.rs.land) / SCATTER_S));
  return flight(start, p.scatter, u, ARC_1, SIZE, SIZE / 2);
};
