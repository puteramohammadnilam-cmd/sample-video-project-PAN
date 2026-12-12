import React from 'react';
import {BRAND, C} from '../../lib/theme';

// A hemicycle of seat blocks, projected in plain SVG (no WebGL): each seat is a box with a top and four sides,
// painted far to near. Patterns, never party colours: BN solid, PH hatched, PN dashed outline, EMPTY faint dashed.
// A seat can turn over (flip 0..1) from its 2021 owner to its 2026 owner: the block rotates about its radial axis,
// rising so it never cuts the floor.

export type Pat = 'BN' | 'PH' | 'PN' | 'EMPTY';
export type SeatView = {pat: Pat; was?: Pat; flip?: number; hl?: number; dim?: number};
export type Cam = {yaw: number; pitch: number; dist: number; f: number; cx: number; cy: number};

type V3 = [number, number, number];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => mul(a, 1 / Math.hypot(a[0], a[1], a[2]));

/** Rotate v about unit axis k by angle a (Rodrigues). */
const rot = (v: V3, k: V3, a: number): V3 => add(add(mul(v, Math.cos(a)), mul(cross(k, v), Math.sin(a))), mul(k, dot(k, v) * (1 - Math.cos(a))));

/** Seat centres for a parliament chart: rows grow outward, seats per row follow the radius, filled left to right by angle. */
export const layout = (n: number): {x: number; z: number; th: number; w: number; d: number}[] => {
  const rows = n <= 30 ? 2 : n <= 48 ? 3 : 4;
  const r0 = 3.0;
  const dr = rows === 2 ? 1.35 : rows === 3 ? 1.05 : 0.9;
  const radii = Array.from({length: rows}, (_, i) => r0 + i * dr);
  const sum = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.round((n * r) / sum));
  counts[rows - 1] += n - counts.reduce((a, b) => a + b, 0);
  const seats = radii.flatMap((r, i) =>
    Array.from({length: counts[i]}, (_, j) => {
      const th = Math.PI * (1 - (j + 0.5) / counts[i]);
      return {x: r * Math.cos(th), z: -r * Math.sin(th), th, w: ((Math.PI * r) / counts[i]) * 0.74, d: dr * 0.66, row: i};
    }),
  );
  return seats.sort((a, b) => b.th - a.th || a.row - b.row);
};

type Face = {pts: string; z: number; kind: 'top' | 'bottom' | 'side'; seat: number; shade: number};

const project = (p: V3, cam: Cam, eye: V3, r: V3, u: V3, f: V3): [number, number, number] => {
  const v = sub(p, eye);
  const z = dot(v, f);
  return [cam.cx + (cam.f * dot(v, r)) / z, cam.cy - (cam.f * dot(v, u)) / z, z];
};

const TARGET: V3 = [0, 0, -2.3];

export const Chamber: React.FC<{seats: SeatView[]; cam: Cam; id: string; opacity?: number; floor?: boolean}> = ({seats, cam, id, opacity = 1, floor = true}) => {
  const pos = layout(seats.length);
  const eye: V3 = add(TARGET, [cam.dist * Math.sin(cam.yaw) * Math.cos(cam.pitch), cam.dist * Math.sin(cam.pitch), cam.dist * Math.cos(cam.yaw) * Math.cos(cam.pitch)]);
  const f = norm(sub(TARGET, eye));
  const r = norm(cross(f, [0, 1, 0]));
  const u = cross(r, f);
  const P = (p: V3): [number, number, number] => project(p, cam, eye, r, u, f);

  const faces: Face[] = [];
  pos.forEach((s, i) => {
    const sv = seats[i];
    const radial: V3 = [Math.cos(s.th), 0, -Math.sin(s.th)];
    const tang: V3 = [-Math.sin(s.th), 0, -Math.cos(s.th)];
    const h = s.d * 0.42;
    const a = Math.PI * (sv.flip ?? 0);
    const lift = Math.sin(a) * s.w * 0.75;
    const c: V3 = [s.x, h / 2 + lift, s.z];
    const corner = (tx: number, y: number, rz: number): V3 => add(c, rot(add(add(mul(tang, (tx * s.w) / 2), [0, (y * h) / 2, 0]), mul(radial, (rz * s.d) / 2)), radial, a));
    const k = (tx: number, y: number, rz: number): [number, number, number] => P(corner(tx, y, rz));
    const quad = (vs: [number, number, number][], kind: Face['kind'], normal: V3, shade: number): void => {
      const n = rot(normal, radial, a);
      const centre = vs.reduce((acc, v) => [acc[0] + v[0] / 4, acc[1] + v[1] / 4, acc[2] + v[2] / 4], [0, 0, 0]);
      const mid: V3 = add(c, rot(mul(normal, 0.5), radial, a));
      if (dot(n, sub(eye, mid)) <= 0) return;
      faces.push({pts: vs.map((v) => `${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(' '), z: centre[2], kind, seat: i, shade});
    };
    quad([k(-1, 1, -1), k(1, 1, -1), k(1, 1, 1), k(-1, 1, 1)], 'top', [0, 1, 0], 1);
    quad([k(-1, -1, -1), k(1, -1, -1), k(1, -1, 1), k(-1, -1, 1)], 'bottom', [0, -1, 0], 1);
    quad([k(-1, -1, 1), k(1, -1, 1), k(1, 1, 1), k(-1, 1, 1)], 'side', radial, 0.55);
    quad([k(-1, -1, -1), k(1, -1, -1), k(1, 1, -1), k(-1, 1, -1)], 'side', mul(radial, -1), 0.7);
    quad([k(1, -1, -1), k(1, -1, 1), k(1, 1, 1), k(1, 1, -1)], 'side', tang, 0.45);
    quad([k(-1, -1, -1), k(-1, -1, 1), k(-1, 1, 1), k(-1, 1, -1)], 'side', mul(tang, -1), 0.45);
  });
  faces.sort((p, q) => q.z - p.z);

  const ring = (rad: number): string =>
    Array.from({length: 49}, (_, j) => {
      const th = Math.PI * (j / 48);
      const p = P([rad * Math.cos(th), 0, -rad * Math.sin(th)]);
      return `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
    }).join(' ');
  const rMax = Math.max(...pos.map((s) => Math.hypot(s.x, s.z))) + 1;

  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity}}>
      <defs>
        {(['ink', 'amb'] as const).map((tone) => (
          <pattern key={tone} id={`${id}-hatch-${tone}`} patternUnits="userSpaceOnUse" width={11} height={11} patternTransform="rotate(45)">
            <rect width={11} height={11} fill={C.bg} />
            <rect width={5} height={11} fill={tone === 'ink' ? C.ink : BRAND.accent} />
          </pattern>
        ))}
        <radialGradient id={`${id}-pool`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,176,0,0.14)" />
          <stop offset="100%" stopColor="rgba(255,176,0,0)" />
        </radialGradient>
      </defs>
      {floor ? (
        <g>
          <ellipse cx={P([0, 0, -2.2])[0]} cy={P([0, 0, -2.2])[1]} rx={cam.f * 0.52} ry={cam.f * 0.2} fill={`url(#${id}-pool)`} />
          <polyline points={ring(2.1)} fill="none" stroke={C.line} strokeWidth={2} />
          <polyline points={ring(rMax)} fill="none" stroke={C.line} strokeWidth={2} />
        </g>
      ) : null}
      {faces.map((fc, j) => {
        const sv = seats[fc.seat];
        const flipped = (sv.flip ?? 0) > 0;
        const pat: Pat = fc.kind === 'bottom' ? sv.pat : flipped ? (sv.was ?? sv.pat) : sv.pat;
        const hl = sv.hl ?? 0;
        const tone = hl > 0.5 ? 'amb' : 'ink';
        const col = tone === 'amb' ? BRAND.accent : C.ink;
        const isCap = fc.kind !== 'side';
        let fill: string;
        let stroke: string = C.bg;
        let dash: string | undefined;
        let sw = 1.6;
        if (pat === 'BN') fill = isCap ? col : tone === 'amb' ? '#9c6c00' : '#7d7d79';
        else if (pat === 'PH') fill = isCap ? `url(#${id}-hatch-${tone})` : tone === 'amb' ? '#6b4a00' : '#4a4a47';
        else if (pat === 'PN') {
          fill = isCap ? '#121211' : '#0c0c0b';
          stroke = col;
          dash = isCap ? '7 5' : undefined;
          sw = isCap ? 3 : 1.4;
        } else {
          fill = isCap ? '#1d1d1b' : '#121211';
          stroke = C.mid;
          dash = isCap ? '5 4' : undefined;
          sw = 1.6;
        }
        const o = 1 - 0.8 * (sv.dim ?? 0);
        return <polygon key={j} points={fc.pts} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} strokeLinejoin="round" opacity={o * (fc.kind === 'side' && pat !== 'PN' ? 0.6 + 0.4 * fc.shade : 1)} />;
      })}
    </svg>
  );
};
