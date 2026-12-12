import React, {useMemo} from 'react';
import {BRAND} from '../../../lib/theme';
import {Ink, InkLines} from '../Ink';
import {P2, box, merge} from './geo';

// Starter-kit ground pieces (7 Nov 2026): road and fence, lifted from the posted RADAR scenes. Metres, standing on y = 0.
// Lines only for the road surface, so wheels stand on y = 0. No signs, no logos.

type G = {color?: string};
const range = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));

type RoadProps = G & {
  length?: number; // along x, centred on 0
  lanes?: number; // across z, centred on 0
  laneWidth?: number;
  kerb?: boolean; // low kerb stones outside the edge lines
  centre?: 'dash' | 'solid' | 'none'; // the middle line, when the lane count is even; every other lane line is dashed
  posts?: number; // a roadside post every this many metres, both sides (0 = none)
};

/** Straight road along x: solid edge lines, dashed lane lines, a centre line, optional kerbs and roadside posts. 40 m of 2 x 3.5 m lanes by default. */
export const Road: React.FC<RoadProps> = ({length = 40, lanes = 2, laneWidth = 3.5, kerb = true, centre = 'dash', posts = 0, color}) => {
  const g = useMemo(() => {
    const half = (lanes * laneWidth) / 2;
    const [a, b] = [-length / 2, length / 2];
    const run = (zs: number[]) => new Float32Array(zs.flatMap((z) => [a, 0, z, b, 0, z]));
    const lines = range(lanes - 1, (i) => -half + (i + 1) * laneWidth);
    const middle = (z: number) => lanes % 2 === 0 && Math.abs(z) < 1e-6;
    const postZ = half + (kerb ? 0.25 : 0) + 1.4;
    const nPosts = posts > 0 ? Math.floor(length / posts) : 0;
    return {
      edges: run([-half + 0.15, half - 0.15]), // the white line sits just inside the kerb
      dashed: run(lines.filter((z) => !middle(z) || centre === 'dash')),
      solid: run(lines.filter((z) => middle(z) && centre === 'solid')),
      kerbs: kerb ? merge([-1, 1].map((s) => box(length, 0.15, 0.25, 0, 0, s * (half + 0.125)))) : null,
      posts: nPosts > 0 ? merge(range(nPosts, (i) => a + (i + 0.5) * posts).flatMap((x) => [-1, 1].map((s) => box(0.15, 1.1, 0.15, 0, x, s * postZ)))) : null,
    };
  }, [length, lanes, laneWidth, kerb, centre, posts]);
  return (
    <>
      <InkLines segs={g.edges} width={2} opacity={0.75} color={color} />
      {g.dashed.length ? <InkLines segs={g.dashed} width={1.6} opacity={0.6} dash={3} color={color} /> : null}
      {g.solid.length ? <InkLines segs={g.solid} width={1.8} opacity={0.7} color={color} /> : null}
      {g.kerbs ? <Ink geo={g.kerbs} tone={0.3} width={1} outline={1} color={color} /> : null}
      {g.posts ? <Ink geo={g.posts} tone={0.3} width={0.8} outline={1} color={color} /> : null}
    </>
  );
};

type FenceProps = G & {
  pts: P2[]; // [x, z] along the fence; repeat the first point to close it. Keep the array stable between renders
  height?: number;
  spacing?: number; // a post at every corner and at most this far apart
  line?: 'rail' | 'tape' | 'none'; // two rails, or one bold tape line (amber unless a colour is given), or posts only
  draw?: number; // 0..1 of the fence length: the line draws on along the path and each post appears as it is reached
};

/** Segments of the polyline at each height in `ys`, drawn up to fraction u of its length. */
const trail = (pts: P2[], ys: number[], u: number): Float32Array => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let left = Math.max(0, Math.min(1, u)) * lens.reduce((s, l) => s + l, 0);
  const out: number[] = [];
  lens.forEach((len, i) => {
    if (left <= 0) return;
    const k = len > 0 ? Math.min(1, left / len) : 1;
    const [a, b] = [pts[i], pts[i + 1]];
    ys.forEach((y) => out.push(a[0], y, a[1], a[0] + (b[0] - a[0]) * k, y, a[1] + (b[1] - a[1]) * k));
    left -= len;
  });
  return out.length ? new Float32Array(out) : new Float32Array(6);
};

/** Posts along a polyline with rails or a tape line. Posts 0.14 m square, 1.25 m high, a corner post and one every 3 m by default; tape at 80 % of the post height. */
export const Fence: React.FC<FenceProps> = ({pts, height = 1.25, spacing = 3, line = 'rail', draw = 1, color}) => {
  const posts = useMemo(() => {
    // s = distance along the fence, so the draw-on can bring each post in as the line reaches it
    const out = [{x: pts[0][0], z: pts[0][1], s: 0}];
    let s = 0;
    pts.slice(1).forEach((p, i) => {
      const [a, len] = [pts[i], Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])];
      const n = Math.max(1, Math.ceil(len / spacing));
      for (let k = 1; k <= n; k++) out.push({x: a[0] + ((p[0] - a[0]) * k) / n, z: a[1] + ((p[1] - a[1]) * k) / n, s: s + (len * k) / n});
      s += len;
    });
    const [first, last] = [out[0], out[out.length - 1]];
    if (out.length > 1 && Math.hypot(last.x - first.x, last.z - first.z) < 1e-6) out.pop(); // a closed fence has one post at its start
    return {list: out, total: s};
  }, [pts, spacing]);
  const reach = Math.max(0, Math.min(1, draw)) * posts.total;
  const shown = draw > 0 ? posts.list.filter((p) => p.s <= reach + 1e-6).length : 0;
  const g = useMemo(
    () => ({
      posts: shown > 0 ? merge(posts.list.slice(0, shown).map((p) => box(0.14, height, 0.14, 0, p.x, p.z))) : null,
      line: trail(pts, line === 'tape' ? [height * 0.8] : line === 'rail' ? [height * 0.92, height * 0.55] : [], draw),
    }),
    [pts, posts, shown, height, line, draw],
  );
  const ink = color ?? (line === 'tape' ? BRAND.accent : undefined);
  return (
    <>
      {g.posts ? <Ink geo={g.posts} tone={0.5} outline={1.4} width={1} color={ink} /> : null}
      {line === 'none' ? null : <InkLines segs={g.line} width={line === 'tape' ? 6 : 1.4} opacity={line === 'tape' ? 1 : 0.75} color={ink} />}
    </>
  );
};
