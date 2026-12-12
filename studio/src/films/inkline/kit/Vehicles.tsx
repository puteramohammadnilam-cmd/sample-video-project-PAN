import React, {useMemo} from 'react';
import {CapsuleGeometry, CylinderGeometry, TorusGeometry} from 'three';
import {C} from '../../../lib/theme';
import {Ink} from '../Ink';
import {box, merge, plan, profile, wheel} from './geo';

// Starter-kit vehicles (17 Okt 2026). Metres, facing +x, standing on y = 0. Generic shapes only: no airline,
// operator or company livery; the story names them in labels.

type V = {color?: string};
const body = (color: string = C.ink) => ({tone: 0.55, outline: 2.5, color});
const detail = (color: string = C.ink) => ({tone: 0, width: 1.6, color});
const tyre = {tone: 0.15, edges: false, outline: 2} as const;

const Wheels: React.FC<{xs: number[]; z: number; r: number; w: number}> = ({xs, z, r, w}) => {
  const g = useMemo(() => wheel(r, w), [r, w]);
  return <>{xs.flatMap((x) => [-z, z].map((dz) => <Ink key={`${x}${dz}`} geo={g} pos={[x, r, dz]} {...tyre} />))}</>;
};

export const Car: React.FC<V> = ({color}) => {
  const g = useMemo(
    () => ({
      body: profile([[-2.2, 0.3], [2.2, 0.3], [2.25, 0.72], [1.15, 0.86], [-1.95, 0.86], [-2.25, 0.68]], 1.76),
      cabin: profile([[-1.35, 0.86], [0.95, 0.86], [0.38, 1.38], [-1.05, 1.38]], 1.56),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.body} {...body(color)} />
      <Ink geo={g.cabin} tone={0.3} outline={2} color={color} />
      <Wheels xs={[-1.35, 1.35]} z={0.8} r={0.32} w={0.22} />
    </>
  );
};

export const Bus: React.FC<V> = ({color}) => {
  const g = useMemo(
    () => ({
      body: profile([[-6, 0.45], [5.95, 0.45], [6.1, 1.2], [6.0, 3.2], [-6, 3.2]], 2.5),
      windows: box(9.6, 0.95, 2.53, 1.95, -0.7), // ends at x 4.1, clear of the door
      door: box(1.0, 2.3, 0.05, 0.5, 4.7, -1.27), // thin panel on the kerb (-z) side only, 4.5 cm proud of the body
      screen: box(0.05, 1.1, 2.0, 1.9, 6.04),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.body} {...body(color)} />
      <Ink geo={g.windows} {...detail(color)} />
      <Ink geo={g.door} {...detail(color)} />
      <Ink geo={g.screen} {...detail(color)} />
      {/* tyre face at z 1.35: 10 cm proud of the body side (1.25), so the tyres read as discs */}
      <Wheels xs={[-3.8, 3.9]} z={1.2} r={0.5} w={0.3} />
    </>
  );
};

export const Lorry: React.FC<V> = ({color}) => {
  const g = useMemo(
    () => ({
      cargo: box(6.6, 2.7, 2.5, 0.95, -0.6),
      cab: profile([[3.0, 0.6], [5.1, 0.6], [5.2, 1.9], [4.9, 2.95], [3.0, 2.95]], 2.4),
      chassis: box(8.4, 0.3, 1.6, 0.6, 0.6),
      window: box(0.55, 0.8, 2.44, 1.95, 4.6), // ends at x 4.875, inside the sloped windscreen (4.96 at the window top)
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.chassis} tone={0.2} outline={0} color={color} />
      <Ink geo={g.cargo} {...body(color)} />
      <Ink geo={g.cab} {...body(color)} />
      <Ink geo={g.window} {...detail(color)} />
      {/* tyre face at z 1.36: 11 cm proud of the cargo box (1.25), 16 cm of the cab (1.2) */}
      <Wheels xs={[-3.0, -1.8, 4.1]} z={1.2} r={0.5} w={0.32} />
    </>
  );
};

const FORK_RAKE = 0.3; // rad, top of the fork leans back from the front axle

export const Motorcycle: React.FC<V> = ({color}) => {
  const g = useMemo(
    () => ({
      tyre: new TorusGeometry(0.27, 0.05, 10, 32),
      hub: wheel(0.08, 0.12),
      frame: profile([[-0.55, 0.42], [0.45, 0.42], [0.58, 0.72], [0.12, 0.86], [-0.62, 0.8]], 0.3),
      seat: box(0.62, 0.1, 0.28, 0.82, -0.25),
      // Twin fork legs either side of the tyre, from the front axle up and back; the top lands at (0.43, 1.13).
      fork: merge([0.09, -0.09].map((z) => box(0.045, 0.85, 0.045, 0, 0, z))),
      bar: box(0.06, 0.06, 0.66, -0.03),
      lamp: new CylinderGeometry(0.1, 0.1, 0.18, 20).rotateZ(Math.PI / 2),
    }),
    [],
  );
  return (
    <>
      {[-0.68, 0.68].map((x) => (
        <group key={x} position={[x, 0.32, 0]}>
          <Ink geo={g.tyre} edges={false} tone={0.3} outline={1.5} />
          <Ink geo={g.hub} edges={false} tone={0.4} outline={1.2} />
        </group>
      ))}
      <Ink geo={g.frame} {...body(color)} />
      <Ink geo={g.seat} tone={0.3} outline={1.5} color={color} />
      <Ink geo={g.fork} {...detail(color)} pos={[0.68, 0.32, 0]} rot={[0, 0, FORK_RAKE]} />
      <Ink geo={g.bar} {...detail(color)} pos={[0.43, 1.13, 0]} />
      <Ink geo={g.lamp} tone={0.3} outline={1.5} color={color} pos={[0.6, 0.97, 0]} />
    </>
  );
};

/** Generic narrow-body airliner, about 38 m long. */
export const Plane: React.FC<V> = ({color}) => {
  const g = useMemo(() => {
    const wing = (s: 1 | -1) => plan([[2, 0], [-5, 0], [-9, 17 * s], [-7.2, 17 * s]], 0.35, 2.6);
    const stab = (s: 1 | -1) => plan([[-15.2, 0], [-17.8, 0], [-19, 6 * s], [-18, 6 * s]], 0.25, 4.9);
    return {
      fuselage: new CapsuleGeometry(1.95, 33, 6, 20).rotateZ(Math.PI / 2).translate(-1, 3.4, 0),
      wings: merge([wing(1), wing(-1)]),
      tail: merge([profile([[-14, 4.6], [-17.6, 4.6], [-18.8, 11.2], [-17, 11.2]], 0.3), stab(1), stab(-1)]),
      engines: merge([1, -1].map((s) => new CylinderGeometry(0.95, 0.8, 3.8, 20).rotateZ(Math.PI / 2).translate(-2.4, 1.95, 5.8 * s))),
      windows: box(24, 0.35, 3.95, 3.85, 0),
    };
  }, []);
  return (
    <>
      <Ink geo={g.fuselage} edges={false} tone={0.55} outline={2.5} color={color} />
      <Ink geo={g.wings} {...body(color)} />
      <Ink geo={g.tail} {...body(color)} />
      <Ink geo={g.engines} edges={false} tone={0.4} outline={2} color={color} />
      <Ink geo={g.windows} tone={0} width={1.2} color={color} opacity={0.6} />
    </>
  );
};

/** Container ship, about 124 m: tapered hull, aft bridge, stacked boxes. */
export const CargoShip: React.FC<V> = ({color}) => {
  const g = useMemo(() => {
    const hull = profile([[-60, 0], [52, 0], [62, 9], [60.5, 12], [-58, 12], [-62, 7]], 20);
    const pos = hull.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const k = x > 35 ? Math.max(0.08, 1 - Math.pow((x - 35) / 27, 1.6)) : 1; // bow taper
      pos.setZ(i, pos.getZ(i) * k);
    }
    hull.computeVertexNormals();
    const stacks = [];
    for (let bay = 0; bay < 7; bay++)
      for (let row = 0; row < 6; row++) for (let tier = 0; tier < (bay % 3 === 1 ? 3 : 2); tier++) stacks.push(box(12.2, 2.6, 2.44, 12 + tier * 2.6, -36 + bay * 12.8, -7.3 + row * 2.92));
    return {
      hull,
      bridge: merge([box(10, 15, 17, 12, -50), box(12, 1, 20, 27, -50)]),
      funnel: box(3, 6, 3, 27, -55),
      boxes: merge(stacks),
    };
  }, []);
  return (
    <>
      <Ink geo={g.hull} {...body(color)} angle={25} />
      <Ink geo={g.bridge} {...body(color)} />
      <Ink geo={g.funnel} {...body(color)} />
      <Ink geo={g.boxes} tone={0.4} width={1.2} color={color} />
    </>
  );
};
