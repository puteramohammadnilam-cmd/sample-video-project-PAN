import React, {useMemo} from 'react';
import {BoxGeometry} from 'three';
import {V3} from '../../components/three/Stage';
import {ACCENT, clamp} from '../../components/lab/hud';
import {interpolate} from 'remotion';
import {Times} from './layout';

// The 120 seats as a horseshoe, sorted by angle into the three certified blocks.
export const KNESSET_R = 1.92;
const ROWS = [0.78, 1.0, 1.22, 1.44, 1.66];
const CENTRE_Z = 0.72;
export const BLOCKS = {arab: 19, eisenkot: 48, netanyahu: 53};

type Seat = {p: V3; yaw: number; block: 'arab' | 'eisenkot' | 'netanyahu'; order: number};

export const SEATS: Seat[] = (() => {
  const total = 120;
  const weight = ROWS.reduce((a, r) => a + r, 0);
  const counts = ROWS.map((r) => Math.round((total * r) / weight));
  counts[counts.length - 1] += total - counts.reduce((a, c) => a + c, 0);
  const raw = ROWS.flatMap((r, ri) =>
    Array.from({length: counts[ri]}, (_, i) => {
      const a = Math.PI * (0.04 + (0.92 * (i + 0.5)) / counts[ri]); // 0 = left end, PI = right end, seen from the camera
      return {a, p: [-Math.cos(a) * r, 0, CENTRE_Z - Math.sin(a) * r] as V3};
    }),
  ).sort((x, y) => x.a - y.a);
  return raw.map((s, i) => {
    const block = i < BLOCKS.arab ? 'arab' : i < BLOCKS.arab + BLOCKS.eisenkot ? 'eisenkot' : 'netanyahu';
    const first = block === 'arab' ? 0 : block === 'eisenkot' ? BLOCKS.arab : BLOCKS.arab + BLOCKS.eisenkot;
    return {p: s.p, yaw: -s.a + Math.PI / 2, block, order: (i - first) / (BLOCKS[block] - 1)};
  });
})();

/** Average position of a block's seats, for its label. */
export const blockCentre = (b: Seat['block']): V3 => {
  const list = SEATS.filter((s) => s.block === b);
  const m = (k: number) => list.reduce((a, s) => a + s.p[k], 0) / list.length;
  return [m(0), 0.2, m(2)];
};

const RAAM_SHARE = 7.5 / 18; // order runs 0 to 1 across the 19 seats: the first 8
const COLOR = {arab: ACCENT, eisenkot: '#F2F1EC', netanyahu: '#6F8AA6'} as const;

export const Knesset: React.FC<{t: number; tm: Times}> = ({t, tm}) => {
  const geo = useMemo(() => new BoxGeometry(0.11, 0.09, 0.09), []);
  const [a, b, c, d] = tm.il.fill;
  const span = {netanyahu: [a, b], eisenkot: [b, c], arab: [c, d]} as const;
  const dimN = interpolate(t, [tm.il.sum, tm.il.sum + 0.5], [1, 0.45], clamp);
  const arabUp = interpolate(t, [tm.il.sum, tm.il.sum + 0.6], [0, 1], clamp) * (1 - interpolate(t, [tm.il.raam - 0.1, tm.il.raam + 0.3], [0, 1], clamp));
  const raamK = interpolate(t, [tm.il.raam, tm.il.raam + 0.5], [0, 1], clamp);
  return (
    <>
      {SEATS.map((s, i) => {
        const [from, to] = span[s.block];
        const on = interpolate(t, [from + (to - from) * s.order - 0.05, from + (to - from) * s.order + 0.05], [0, 1], clamp);
        const raam = s.block === 'arab' && s.order < RAAM_SHARE; // Ra'am's 8 of the 19 stand up when the script gets to them
        const lift = s.block === 'arab' ? 0.09 * arabUp + (raam ? 0.16 * raamK : 0) : 0;
        const dimJoint = s.block === 'arab' && !raam ? 1 - 0.5 * raamK : 1;
        return (
          <mesh key={i} geometry={geo} position={[s.p[0], 0.045 + 0.05 * on + lift, s.p[2]]} rotation={[0, s.yaw, 0]} castShadow>
            <meshBasicMaterial color={on > 0.5 ? COLOR[s.block] : '#26262a'} toneMapped={false} transparent opacity={on > 0.5 ? (s.block === 'netanyahu' ? dimN : dimJoint) : 1} />
          </mesh>
        );
      })}
    </>
  );
};
