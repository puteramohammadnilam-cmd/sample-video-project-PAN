import React, {useMemo} from 'react';
import {BufferGeometry} from 'three';
import {C} from '../../../lib/theme';
import {Ink} from '../Ink';
import {P2, box, cyl, merge, profile, wheel} from './geo';

// Starter-kit props (17 Okt 2026). Real sizes in metres, standing on y = 0. No logos, banknote designs or brands.

type Pr = {color?: string};
const solid = (color: string = C.ink) => ({tone: 0.55, outline: 2, color});
const lines = (color: string = C.ink) => ({tone: 0, width: 1.4, color});
const range = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));

/** Stack of A4 sheets on a folder. */
export const Documents: React.FC<Pr> = ({color}) => {
  const g = useMemo(() => ({folder: box(0.24, 0.012, 0.32), sheet: box(0.21, 0.002, 0.297)}), []);
  return (
    <>
      <Ink geo={g.folder} tone={0.35} outline={2} color={color} />
      {[0.1, -0.15, 0.25].map((r, i) => (
        <Ink key={i} geo={g.sheet} pos={[0.01 * i, 0.012 + 0.003 * i, -0.01 * i]} rot={[0, r, 0]} tone={0.75} width={1.2} color={color} />
      ))}
    </>
  );
};

/** Bundles of cash, banded (no banknote design). */
export const Cash: React.FC<Pr> = ({color}) => {
  const g = useMemo(() => {
    const bundles = [];
    for (let x = 0; x < 3; x++) for (let z = 0; z < 2; z++) for (let y = 0; y < (x === 1 ? 3 : 2); y++) bundles.push(box(0.15, 0.025, 0.068, y * 0.026, -0.16 + x * 0.16, -0.036 + z * 0.072));
    const bands = [];
    for (let x = 0; x < 3; x++) for (let z = 0; z < 2; z++) bands.push(box(0.022, x === 1 ? 0.08 : 0.054, 0.07, 0, -0.16 + x * 0.16, -0.036 + z * 0.072));
    return {bundles: merge(bundles), bands: merge(bands)};
  }, []);
  return (
    <>
      <Ink geo={g.bundles} tone={0.6} width={1.2} outline={1.5} color={color} />
      <Ink geo={g.bands} tone={0.2} width={1} color={color} />
    </>
  );
};

/** Rounded rectangle outline, bottom edge at y = 0, centred on x = 0 (r = corner radius). */
const rrect = (w: number, h: number, r: number, seg = 5): P2[] =>
  [[w / 2 - r, r, -90], [w / 2 - r, h - r, 0], [-w / 2 + r, h - r, 90], [-w / 2 + r, r, 180]].flatMap(([cx, cy, a0]) =>
    range(seg + 1, (i) => {
      const a = ((a0 + (90 * i) / seg) * Math.PI) / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as P2;
    }),
  );

const PHONE_BACK = -0.004; // rear face of the phone body (z)

/** Smartphone, 7.5 x 15.5 cm, face +z, back (camera island) -z. Rests tilted back ~20 degrees so the face shows from above. */
export const Phone: React.FC<Pr> = ({color}) => {
  const g = useMemo(() => {
    const back = PHONE_BACK;
    const lens = (x: number, y: number, r: number, h: number, z: number) => wheel(r, h).translate(x, y, z - h / 2);
    return {
      body: profile(rrect(0.075, 0.155, 0.012), 0.008),
      screen: profile(rrect(0.068, 0.147, 0.009), 0.002),
      pill: profile(rrect(0.022, 0.006, 0.003, 3), 0.0008), // front camera cut-out
      bar: box(0.024, 0.0016, 0.0008, 0.007),
      keys: merge([box(0.003, 0.02, 0.0035, 0.1, 0.0385), box(0.003, 0.012, 0.0035, 0.118, -0.0385), box(0.003, 0.012, 0.0035, 0.102, -0.0385)]),
      island: profile(rrect(0.034, 0.034, 0.008), 0.003),
      rings: merge([lens(0.0125 + 0.0075, 0.1375, 0.0068, 0.0026, back - 0.003), lens(0.0125 - 0.0075, 0.1225, 0.0068, 0.0026, back - 0.003)]),
      glass: merge([lens(0.0125 + 0.0075, 0.1375, 0.0038, 0.0008, back - 0.0056), lens(0.0125 - 0.0075, 0.1225, 0.0038, 0.0008, back - 0.0056), lens(0.0125 - 0.0075, 0.1375, 0.0022, 0.0008, back - 0.003)]),
    };
  }, []);
  return (
    <group position={[0, 0.005, 0]} rotation={[-0.35, 0, 0]}>
      <Ink geo={g.body} {...solid(color)} angle={30} />
      <Ink geo={g.keys} tone={0.4} width={1} color={color} />
      <Ink geo={g.screen} pos={[0, 0.004, 0.004]} tone={0.15} width={1} angle={30} color={color} />
      <Ink geo={g.pill} pos={[0, 0.1425, 0.0052]} tone={0.9} width={1} angle={30} color={color} />
      <Ink geo={g.bar} pos={[0, 0, 0.0052]} {...lines(color)} />
      <Ink geo={g.island} pos={[0.0125, 0.113, PHONE_BACK - 0.0015]} tone={0.45} width={1.2} angle={30} outline={1.2} color={color} />
      <Ink geo={g.rings} tone={0.7} width={1} color={color} />
      <Ink geo={g.glass} tone={0.1} width={1} color={color} />
    </group>
  );
};

/** Open laptop. */
export const Laptop: React.FC<Pr> = ({color}) => {
  const g = useMemo(() => ({base: box(0.32, 0.018, 0.22), keys: box(0.27, 0.002, 0.1, 0.018, 0, -0.02), lid: box(0.32, 0.21, 0.008), screen: box(0.28, 0.17, 0.002, 0.02, 0, 0.005)}), []);
  return (
    <>
      <Ink geo={g.base} {...solid(color)} />
      <Ink geo={g.keys} {...lines(color)} />
      <group position={[0, 0.018, -0.11]} rotation={[-0.3, 0, 0]}>
        <Ink geo={g.lid} {...solid(color)} />
        <Ink geo={g.screen} tone={0.15} width={1} color={color} />
      </group>
    </>
  );
};

/** Taped parcels (courier boxes, seized packages). */
export const Parcels: React.FC<Pr> = ({color}) => {
  const g = useMemo(
    () => ({
      boxes: merge([box(0.5, 0.36, 0.4, 0, -0.18, 0), box(0.42, 0.3, 0.34, 0, 0.32, 0.05), box(0.36, 0.28, 0.3, 0.36, -0.15, 0.02)]),
      tape: merge([box(0.06, 0.362, 0.402, 0, -0.18, 0), box(0.06, 0.302, 0.342, 0, 0.32, 0.05), box(0.362, 0.282, 0.06, 0.36, -0.15, 0.02)]),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.boxes} {...solid(color)} />
      <Ink geo={g.tape} tone={0.25} width={1} color={color} />
    </>
  );
};

/** 40 ft shipping container with corrugated sides and door bars. */
export const Container: React.FC<Pr> = ({color}) => {
  const g = useMemo(
    () => ({
      shell: box(12.2, 2.6, 2.44),
      ribs: merge(range(19, (i) => -5.4 + i * 0.6).flatMap((x) => [box(0.12, 2.3, 0.06, 0.15, x, 1.24), box(0.12, 2.3, 0.06, 0.15, x, -1.24)])),
      doors: merge([box(0.06, 2.4, 1.1, 0.1, 6.12, -0.58), box(0.06, 2.4, 1.1, 0.1, 6.12, 0.58)]),
      bars: merge([-0.85, -0.3, 0.3, 0.85].map((z) => box(0.08, 2.3, 0.05, 0.15, 6.18, z))),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.shell} {...solid(color)} />
      <Ink geo={g.ribs} tone={0} width={1} opacity={0.6} color={color} />
      <Ink geo={g.doors} {...lines(color)} />
      <Ink geo={g.bars} {...lines(color)} />
    </>
  );
};

/** CCTV camera on a pole: bullet camera hung under the arm end, nose pitched down ~17 degrees, lens barrel at the front. */
export const Cctv: React.FC<Pr> = ({color}) => {
  const g = useMemo(() => {
    const barrel = (r: number, len: number, x: number) => wheel(r, len).rotateY(Math.PI / 2).translate(x + len / 2, -0.13, 0); // axis along x
    // camera frame: origin on the housing top at the mount, +x = lens direction
    return {
      pole: cyl(0.07, 3.5, 0, 0, 0, 12),
      arm: box(0.6, 0.06, 0.06, 3.38, 0.3),
      stem: box(0.09, 0.13, 0.09, 3.25, 0.5),
      housing: box(0.84, 0.26, 0.24, -0.26, 0.12, 0),
      lens: merge([barrel(0.1, 0.05, 0.54), barrel(0.075, 0.09, 0.59)]),
      glass: barrel(0.06, 0.02, 0.68),
      tail: barrel(0.03, 0.08, -0.38),
    };
  }, []);
  return (
    <>
      <Ink geo={g.pole} edges={false} tone={0.4} outline={1.5} color={color} />
      <Ink geo={g.arm} {...lines(color)} />
      <Ink geo={g.stem} {...solid(color)} />
      <group position={[0.5, 3.27, 0]} rotation={[0, 0, -0.3]}>
        <Ink geo={g.housing} {...solid(color)} />
        <Ink geo={g.lens} {...solid(color)} />
        <Ink geo={g.glass} tone={0.1} width={1.2} color={color} />
        <Ink geo={g.tail} {...lines(color)} />
      </group>
    </>
  );
};

/** Boom gate at a checkpoint or car park, striped arm. */
export const Barrier: React.FC<Pr> = ({color}) => {
  const g = useMemo(
    () => ({
      post: box(0.45, 1.15, 0.45),
      light: merge(range(4, (i) => box(0.5, 0.09, 0.09, 0.95, 0.5 + i * 1.0))),
      dark: merge(range(4, (i) => box(0.5, 0.09, 0.09, 0.95, 1.0 + i * 1.0))),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.post} {...solid(color)} />
      <Ink geo={g.light} tone={0.9} width={1} outline={1.2} color={color} />
      <Ink geo={g.dark} tone={0.05} width={1} outline={1.2} color={color} />
    </>
  );
};

/** Plain chair (pairs with the SIT pose). Seat top at 0.45 m, front facing +z. */
export const Chair: React.FC<Pr> = ({color}) => {
  const g = useMemo(
    () => ({
      seat: box(0.46, 0.05, 0.44, 0.4),
      legs: merge([-0.2, 0.2].flatMap((x) => [-0.19, 0.19].map((z) => box(0.04, 0.4, 0.04, 0, x, z)))),
      back: merge([box(0.46, 0.4, 0.04, 0.5, 0, -0.2), box(0.04, 0.1, 0.04, 0.45, -0.2, -0.2), box(0.04, 0.1, 0.04, 0.45, 0.2, -0.2)]),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.seat} {...solid(color)} />
      <Ink geo={g.legs} {...lines(color)} />
      <Ink geo={g.back} {...solid(color)} />
    </>
  );
};

type RackProps = Pr & {
  bays?: number; // along x
  bayW?: number;
  depth?: number; // along z, between the upright centres
  height?: number;
  tiers?: number; // decks above the floor; the top one is level with the uprights
  boards?: boolean; // solid boards (a shop or home shelf) instead of beam pairs (pallet racking)
  loads?: boolean; // palletised box loads on the floor and every deck but the top
};

/** Pallet racking, or with `boards` a plain shelf: uprights, decks, optional loads. Centred on the origin, front +z. 2 bays of 2.7 m, 1.1 m deep, 4.4 m high by default. */
export const Rack: React.FC<RackProps> = ({bays = 2, bayW = 2.7, depth = 1.1, height = 4.4, tiers = 3, boards = false, loads = false, color}) => {
  const g = useMemo(() => {
    const [u, w, thick] = [0.08, bays * bayW, boards ? 0.04 : 0.1];
    const pitch = (height - 0.1) / tiers;
    const tops = range(tiers, (i) => (i + 1) * pitch + 0.1); // deck tops; the highest meets the top of the uprights
    const cell = bayW / 2; // two pallets side by side in each bay
    const stack: BufferGeometry[] = [];
    const pallets: BufferGeometry[] = [];
    [0, ...tops.slice(0, -1)].forEach((y, lv) =>
      range(bays * 2, (k) => k).forEach((k) => {
        const h = (k * 37 + lv * 11) % 7; // fixed pattern: a gap now and then, loads of different heights
        if (!loads || h === 0) return;
        const [x, pw, pd] = [-w / 2 + (k + 0.5) * cell, cell - 0.15, depth - 0.1];
        pallets.push(box(pw, 0.03, pd, y + 0.09, x), ...[-1, 0, 1].map((r) => box(pw, 0.09, 0.1, y, x, (r * (pd - 0.1)) / 2)));
        stack.push(box(pw - 0.1, (pitch - 0.32) * (0.75 + (0.25 * h) / 6), depth - 0.2, y + 0.12, x));
      }),
    );
    return {
      uprights: merge(range(bays + 1, (i) => -w / 2 + i * bayW).flatMap((x) => [-1, 1].map((s) => box(u, height, u, 0, x, (s * depth) / 2)))),
      decks: boards ? merge(tops.map((y) => box(w + u, thick, depth + u, y - thick))) : merge(tops.flatMap((y) => [-1, 1].map((s) => box(w, thick, 0.06, y - thick, 0, (s * depth) / 2)))),
      pallets: pallets.length ? merge(pallets) : null,
      loads: stack.length ? merge(stack) : null,
    };
  }, [bays, bayW, depth, height, tiers, boards, loads]);
  return (
    <>
      <Ink geo={g.uprights} {...lines(color)} />
      <Ink geo={g.decks} {...(boards ? solid(color) : lines(color))} />
      {g.pallets ? <Ink geo={g.pallets} tone={0.3} width={1} color={color} /> : null}
      {g.loads ? <Ink geo={g.loads} tone={0.5} outline={1.5} width={1.2} color={color} /> : null}
    </>
  );
};
