// A small line-drawing camera for the blueprint demo: boxes with hidden lines removed by painting far to near.
export type V3 = [number, number, number];
export type Cam = {yaw: number; pitch: number; dist: number; scale: number; cx: number; cy: number; at: V3};
export type Face = {pts: [number, number][]; depth: number; fill: string; w: number; op: number};
export type Box = {min: V3; max: V3; w?: number; op?: number; fill?: string};

export const project = (p: V3, c: Cam): [number, number, number] => {
  const [x, y, z] = [p[0] - c.at[0], p[1] - c.at[1], p[2] - c.at[2]];
  const [cy, sy, cp, sp] = [Math.cos(c.yaw), Math.sin(c.yaw), Math.cos(c.pitch), Math.sin(c.pitch)];
  const x1 = x * cy - z * sy;
  const z1 = x * sy + z * cy;
  const y2 = y * cp + z1 * sp;
  const d = c.dist - y * sp + z1 * cp;
  const k = (c.scale * c.dist) / Math.max(d, 1);
  return [c.cx + x1 * k, c.cy - y2 * k, d];
};

const QUADS: [number, number, number, number][] = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];

/** The faces of a box that look at the camera. */
export const boxFaces = (b: Box, c: Cam): Face[] => {
  const v = Array.from({length: 8}, (_, i): V3 => [i & 4 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 1 ? b.max[2] : b.min[2]]);
  const p = v.map((q) => project(q, c));
  return QUADS.flatMap((q) => {
    const pts = q.map((i): [number, number] => [p[i][0], p[i][1]]);
    const area = pts.reduce((s, [x, y], i) => s + x * pts[(i + 1) % 4][1] - pts[(i + 1) % 4][0] * y, 0);
    return area > 0 ? [{pts, depth: q.reduce((s, i) => s + p[i][2], 0) / 4, fill: b.fill ?? '#0B0906', w: b.w ?? 2.5, op: b.op ?? 1}] : [];
  });
};
