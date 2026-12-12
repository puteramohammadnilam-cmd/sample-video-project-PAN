import React, {useMemo} from 'react';
import {C} from '../../../lib/theme';
import {Ink, InkLines} from '../Ink';
import {box, cyl, gable, merge, plan, profile} from './geo';

// Starter-kit building types (17 Okt 2026). Generic Malaysian forms, metres, front facing +z, standing on y = 0.
// Use these for any place that must not be a real address (crime scenes, victims' homes); real places come from
// the OSM ink city generator. Religious buildings and named landmarks are built per story, not here.

type B = {color?: string};
const mass = (color: string = C.ink) => ({tone: 0.5, outline: 2.5, color});
const lines = (color: string = C.ink) => ({tone: 0, width: 1.4, color});
const range = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));

/** Double-storey terrace row, six units. */
export const Terrace: React.FC<B> = ({color}) => {
  const g = useMemo(() => {
    const xs = range(6, (i) => -16.25 + i * 6.5);
    return {
      units: merge(xs.map((x) => box(6.5, 7, 12, 0, x))),
      roof: gable(40, 13.4, 3, 7),
      openings: merge(xs.flatMap((x) => [box(1.0, 2.1, 0.1, 0, x - 1.6, 6.02), box(2.2, 1.6, 0.1, 0.9, x + 1.2, 6.02), box(1.4, 1.1, 0.1, 4.3, x - 1.4, 6.02), box(1.4, 1.1, 0.1, 4.3, x + 1.4, 6.02)])),
      gates: merge(xs.map((x) => box(5.6, 1.2, 0.08, 0, x, 9))),
    };
  }, []);
  return (
    <>
      <Ink geo={g.units} {...mass(color)} />
      <Ink geo={g.roof} tone={0.65} outline={2.5} color={color} />
      <Ink geo={g.openings} {...lines(color)} />
      <Ink geo={g.gates} tone={0} width={1.2} opacity={0.6} color={color} />
    </>
  );
};

/** Three-storey shophouse row (kedai), five units with the covered five-foot way. */
export const Shophouses: React.FC<B> = ({color}) => {
  const g = useMemo(() => {
    const xs = range(5, (i) => -12 + i * 6);
    return {
      upper: merge(xs.map((x) => box(6, 8, 18, 4, x))),
      ground: merge(xs.map((x) => box(6, 4, 15.4, 0, x, -1.3))),
      columns: merge(range(6, (i) => box(0.45, 4, 0.45, 0, -15 + i * 6, 8.75))),
      parapet: box(30, 1.2, 0.3, 12, 0, 8.85),
      signs: merge(xs.map((x) => box(5.2, 0.9, 0.2, 4.35, x, 9.1))),
      windows: merge(xs.flatMap((x) => [5.4, 9].flatMap((y) => [box(1.3, 1.5, 0.1, y, x - 1.4, 9.02), box(1.3, 1.5, 0.1, y, x + 1.4, 9.02)]))),
    };
  }, []);
  return (
    <>
      <Ink geo={g.ground} tone={0.25} outline={2} color={color} />
      <Ink geo={g.upper} {...mass(color)} />
      <Ink geo={g.columns} tone={0.4} width={1.4} color={color} />
      <Ink geo={g.parapet} tone={0.5} width={1.6} color={color} />
      <Ink geo={g.signs} tone={0.7} width={1.4} color={color} />
      <Ink geo={g.windows} {...lines(color)} />
    </>
  );
};

/** PPR-style flat block, 17 floors, open corridors shown as floor bands. */
export const Flats: React.FC<B> = ({color}) => {
  const g = useMemo(
    () => ({
      // block top = bottom of the 17th slab, so that slab is the roof (no coplanar top faces); slab backs sit inside the block
      block: box(48, 54.05, 11, 0),
      slabs: merge(range(17, (i) => box(48.8, 0.35, 12.1, 3.2 * (i + 1) - 0.35, 0, 1.05))),
      cores: merge([box(4.5, 58, 6.5, 0, -26), box(4.5, 58, 6.5, 0, 26)]),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.block} {...mass(color)} />
      <Ink geo={g.slabs} tone={0.3} width={1} opacity={0.75} color={color} />
      <Ink geo={g.cores} {...mass(color)} />
    </>
  );
};

/** Three-storey school block with open corridors, railings and a gable roof. */
export const School: React.FC<B> = ({color}) => {
  const g = useMemo(
    () => ({
      block: box(60, 10.5, 8, 0, 0, -1.5),
      corridors: merge([0, 3.5, 7].map((y) => box(60, 0.3, 3.2, y, 0, 4))),
      rails: merge([3.5, 7, 10.5].map((y) => box(60, 1.0, 0.08, y, 0, 5.55))),
      posts: merge(range(11, (i) => box(0.3, 10.5, 0.3, 0, -30 + i * 6, 5.5))),
      roof: gable(62, 12.5, 3.2, 10.5).translate(0, 0, 0.1),
      stairs: box(5, 13, 6, 0, 32.5, 0),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.block} {...mass(color)} />
      <Ink geo={g.corridors} tone={0.3} width={1.2} color={color} />
      <Ink geo={g.rails} tone={0} width={1.2} color={color} />
      <Ink geo={g.posts} tone={0.3} width={1} color={color} />
      <Ink geo={g.roof} tone={0.65} outline={2.5} color={color} />
      <Ink geo={g.stairs} {...mass(color)} />
    </>
  );
};

/** Office tower on a podium, with setbacks and a mast. */
export const Office: React.FC<B> = ({color}) => {
  const g = useMemo(
    () => ({
      podium: box(44, 16, 44),
      tower: merge([box(30, 120, 30, 16), box(24, 20, 24, 136), box(16, 10, 16, 156)]),
      floors: merge(range(9, (i) => box(30.4, 0.4, 30.4, 28 + i * 12))),
      mast: cyl(0.6, 18, 166, 0, 0, 10),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.podium} {...mass(color)} />
      <Ink geo={g.tower} {...mass(color)} />
      <Ink geo={g.floors} tone={0} width={1} opacity={0.6} color={color} />
      <Ink geo={g.mast} tone={0.3} width={1.2} color={color} />
    </>
  );
};

/** Factory or warehouse: sawtooth roof, chimney, loading bays. */
export const Factory: React.FC<B> = ({color}) => {
  const g = useMemo(() => {
    // outline runs right along the eaves, then back over the teeth: each tooth rises straight up, slopes down
    const pts: [number, number][] = [[-25, 9], [25, 9]];
    for (let i = 4; i >= 0; i--) {
      pts.push([-25 + i * 10, 13]);
      if (i > 0) pts.push([-25 + i * 10, 9]);
    }
    return {
      hall: box(50, 9, 30),
      roof: profile(pts, 30),
      chimney: cyl(1.2, 24, 0, 19, -9, 16, 0.9),
      bays: merge(range(4, (i) => box(5, 5.5, 0.12, 0, -15 + i * 10, 15.02))),
    };
  }, []);
  return (
    <>
      <Ink geo={g.hall} {...mass(color)} />
      <Ink geo={g.roof} tone={0.6} outline={2} color={color} />
      <Ink geo={g.chimney} edges={false} tone={0.45} outline={2} color={color} />
      <Ink geo={g.bays} {...lines(color)} />
    </>
  );
};

/** Kampung house on stilts with a steep roof and front stairs. */
export const KampungHouse: React.FC<B> = ({color}) => {
  const g = useMemo(
    () => ({
      stilts: merge([-4.5, -1.5, 1.5, 4.5].flatMap((x) => [-3, 0, 3].map((z) => box(0.25, 1.6, 0.25, 0, x, z)))),
      floor: box(10.4, 0.3, 7.4, 1.6),
      walls: box(9.6, 3, 6.6, 1.9),
      roof: gable(12, 9.4, 3.8, 4.9),
      // five solid steps from the ground up to the floor top (y 1.9) at the floor edge (z 3.7): 0.38 m risers, 0.45 m treads
      stairs: merge(range(5, (i) => box(1.4, 0.38 * (i + 1), 0.45, 0, 0, 3.925 + 0.45 * (4 - i)))),
      openings: merge([box(1.1, 2.1, 0.1, 1.9, 0, 3.32), box(1.3, 1.2, 0.1, 2.6, -3, 3.32), box(1.3, 1.2, 0.1, 2.6, 3, 3.32)]),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.stilts} tone={0.3} width={1.4} color={color} />
      <Ink geo={g.floor} tone={0.4} width={1.6} color={color} />
      <Ink geo={g.walls} {...mass(color)} />
      <Ink geo={g.roof} tone={0.7} outline={2.5} color={color} />
      <Ink geo={g.stairs} tone={0.4} width={1.2} color={color} />
      <Ink geo={g.openings} {...lines(color)} />
    </>
  );
};

/** Oil palm: rough trunk and drooping fronds. */
export const OilPalm: React.FC<B> = ({color}) => {
  const g = useMemo(() => {
    const leaf = plan([[0, 0], [1.6, 0.35], [4.6, 0], [1.6, -0.35]], 0.06);
    return {trunk: cyl(0.45, 6, 0, 0, 0, 12, 0.35), leaf};
  }, []);
  return (
    <>
      <Ink geo={g.trunk} edges={false} tone={0.45} outline={2} color={color} />
      {range(11, (i) => i).map((i) => (
        <group key={i} position={[0, 5.9, 0]} rotation={[0, (i / 11) * Math.PI * 2, -0.25 - 0.35 * ((i * 7) % 3) / 2]}>
          <Ink geo={g.leaf} tone={0.6} outline={1.5} width={1} color={color} />
        </group>
      ))}
    </>
  );
};

type ShedProps = B & {
  w?: number; // along x
  d?: number; // along z, front at +z
  wall?: number; // wall height
  roof?: 'gable' | 'rim'; // a low gable roof, or only its rim so the inside shows from above
  front?: 'open' | 'door'; // cut-away front, or a closed front with a roller door
};

/** Shed, warehouse or hall: back and side walls with ribbed cladding, the front open or shut. 18 x 10 m, 3.4 m walls by default. */
export const Shed: React.FC<ShedProps> = ({w = 18, d = 10, wall = 3.4, roof = 'gable', front = 'open', color}) => {
  const g = useMemo(() => {
    const t = 0.08;
    const open = front === 'open';
    const side = box(t, wall, d + t, 0, w / 2);
    const ribs: number[] = []; // cladding joints every 1.5 m: outside the back and side walls, and inside the back wall (seen through an open front)
    const e = t / 2 + 0.005;
    for (let x = -w / 2 + 1.5; x < w / 2 - 0.1; x += 1.5) ribs.push(x, 0, -d / 2 - e, x, wall, -d / 2 - e, x, 0, -d / 2 + e, x, wall, -d / 2 + e);
    for (let z = -d / 2 + 1.5; z < d / 2 - 0.1; z += 1.5) ribs.push(-w / 2 - e, 0, z, -w / 2 - e, wall, z, w / 2 + e, 0, z, w / 2 + e, wall, z);
    const dw = Math.min(4.5, w * 0.4);
    return {
      walls: merge([box(w - t, wall, t, 0, 0, -d / 2), side.clone().translate(-w, 0, 0), side, ...(open ? [] : [box(w - t, wall, t, 0, 0, d / 2)])]),
      roof: roof === 'gable' ? gable(w + 0.6, d + 0.8, d * 0.14, wall) : null,
      rim: new Float32Array([-w / 2, wall, d / 2, -w / 2, wall, -d / 2, -w / 2, wall, -d / 2, w / 2, wall, -d / 2, w / 2, wall, -d / 2, w / 2, wall, d / 2, w / 2, wall, d / 2, -w / 2, wall, d / 2]),
      floor: new Float32Array([-w / 2, 0.01, d / 2, w / 2, 0.01, d / 2]),
      ribs: new Float32Array(ribs),
      door: open ? null : box(dw, wall - 0.4, 0.1, 0, 0, d / 2 + t / 2),
    };
  }, [w, d, wall, roof, front]);
  return (
    <>
      <Ink geo={g.walls} tone={0.4} outline={2.5} width={1.4} color={color} />
      {g.ribs.length ? <InkLines segs={g.ribs} width={0.8} opacity={0.4} color={color} /> : null}
      {g.roof ? <Ink geo={g.roof} tone={0.65} outline={2.5} color={color} /> : <InkLines segs={g.rim} width={2.2} opacity={0.9} color={color} />}
      {g.door ? <Ink geo={g.door} {...lines(color)} /> : <InkLines segs={g.floor} width={2} opacity={0.7} color={color} />}
    </>
  );
};
