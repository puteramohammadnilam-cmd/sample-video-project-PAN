import React, {useEffect, useMemo, useRef, useState} from 'react';
import {cancelRender, continueRender, delayRender} from 'remotion';
import {AdditiveBlending, BufferGeometry, CanvasTexture, LinearMipmapLinearFilter, NormalBlending, SRGBColorSpace} from 'three';
import {useThree} from '@react-three/fiber';
import {V3} from '../../../components/three/Stage';
import {edgesOf} from '../Ink';
import {box, merge, profile, wheel} from './geo';
import {loadFont as loadSans} from '@remotion/google-fonts/InterTight';
import {SANS} from '../../../lib/fonts';

// 3D set kit (default for new PAKSI 3D sets since 14 Nov 2026; first used by films/cipfokusv2, the v2 pass of FOKUS "Skandal Nvidia").
// Three line tiers, words painted on 3D plates, soft light and shadow pools, and parts with real detail: server racks, a data
// hall, a gantry with a sign plate, boom gates up or down, a booth, a flatbed lorry with turning wheels, a forklift, an AI server
// drawn open with its cards.
// The ground under a set must be a toned Ink surface (tone about 0.13, roads 0.27), or the pools cannot show.
// Rules that go with it: components/three/physics.ts (assertPhysics) and components/three/takeRules.ts (assertCamera, assertLabels).
// Metres. Everything here is ILUSTRASI geometry; no brand marks.

export const PAPER = '#D8D6CF';
/** Three line tiers: the hero reads first, structure second, ground last. */
export const HERO = {tone: 0.62, outline: 3, width: 1.7} as const;
export const STRUCT = {tone: 0.4, outline: 1.8, width: 1.1, color: '#B4B2AB'} as const;
export const FAINT = {tone: 0.25, outline: 0, width: 0.9, opacity: 0.5, color: '#8F8D87'} as const;

// ---------- painted words (canvas texture; redrawn once the typeface is in) ----------
const PPM = 180; // texture pixels per metre
let fontIn = false;
// Same call as lib/fonts (cached there), kept for its promise: document.fonts.check() says "ready" before the face is even registered.
const fontDone = loadSans('normal', {weights: ['800'], subsets: ['latin']})
  .waitUntilDone()
  .then(() => {
    fontIn = true;
  });
fontDone.catch(() => undefined); // reported through cancelRender in the hook; this only marks the rejection as handled

/** True once the sign typeface can be drawn on a canvas. Holds the frame until the words have been redrawn with it. */
export const useInkFonts = (): boolean => {
  const [ready, setReady] = useState(fontIn);
  const advance = useThree((s) => s.advance);
  const hold = useRef<number | null>(null);
  // the hold is taken in an effect, not in render: this tree suspends on a texture and a render-time hold would leak
  useEffect(() => {
    if (!ready) {
      hold.current = delayRender('SetKit: typeface for the painted signs');
      fontDone.then(() => setReady(true)).catch((err) => cancelRender(err));
      return;
    }
    if (hold.current === null) return;
    advance(performance.now()); // ThreeCanvas draws once per frame while rendering: draw again now that the words are right
    continueRender(hold.current);
    hold.current = null;
  }, [ready, advance]);
  useEffect(
    () => () => {
      if (hold.current !== null) continueRender(hold.current);
    },
    [],
  );
  return ready;
};

export type PaintRow = {text: string; size: number; y: number; color?: string; track?: number};
type PaintedProps = {w: number; h: number; rows: PaintRow[]; pos: V3; rot?: V3; ready: boolean; bg?: string; opacity?: number};

/** Words painted on a flat plate of w x h metres. Row size and y (centre, from the top) are in metres. */
export const Painted: React.FC<PaintedProps> = ({w, h, rows, pos, rot = [0, 0, 0], ready, bg, opacity = 1}) => {
  const key = JSON.stringify(rows);
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = Math.round(w * PPM);
    c.height = Math.round(h * PPM);
    const x = c.getContext('2d');
    if (!x) throw new Error('Painted: no 2D canvas context');
    if (bg) {
      x.fillStyle = bg;
      x.fillRect(0, 0, c.width, c.height);
    }
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    rows.forEach((r) => {
      const font = (px: number) => `800 ${px}px "${SANS}"`;
      x.letterSpacing = `${(r.track ?? 0) * PPM}px`;
      x.font = font(r.size * PPM);
      const fit = (c.width * 0.9) / x.measureText(r.text).width;
      if (fit < 1) x.font = font(r.size * PPM * fit);
      x.fillStyle = r.color ?? PAPER;
      x.fillText(r.text, c.width / 2, r.y * PPM);
    });
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    t.minFilter = LinearMipmapLinearFilter;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, w, h, key, bg]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={pos} rotation={rot}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} toneMapped={false} depthWrite={false} />
    </mesh>
  );
};

// ---------- soft pools: light (additive) or contact shadow (black) on the ground, and a round glow that faces the camera ----------
let soft: CanvasTexture | null = null;
const softTex = (): CanvasTexture => {
  if (soft) return soft;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d');
  if (!x) throw new Error('softTex: no 2D canvas context');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.42)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  soft = new CanvasTexture(c);
  return soft;
};

/** A soft patch lying on the ground: `light` adds, otherwise it darkens (contact shadow). size = [along x, along z]. */
export const Pool: React.FC<{pos: V3; size: [number, number]; color?: string; opacity: number; light?: boolean}> = ({pos, size, color = '#000000', opacity, light}) =>
  opacity <= 0.003 ? null : (
    <mesh position={pos} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={softTex()} color={color} transparent opacity={opacity} depthWrite={false} toneMapped={false} blending={light ? AdditiveBlending : NormalBlending} />
    </mesh>
  );

/** A round glow that always faces the camera (beacon, headlight). */
export const Halo: React.FC<{pos: V3; size: number; color: string; opacity: number}> = ({pos, size, color, opacity}) =>
  opacity <= 0.003 ? null : (
    <sprite position={pos} scale={[size, size, 1]}>
      <spriteMaterial map={softTex()} color={color} transparent opacity={opacity} depthWrite={false} toneMapped={false} blending={AdditiveBlending} />
    </sprite>
  );

// ---------- small geometry helpers ----------
const ring = (c: V3, r: number, plane: 'xy' | 'xz', n = 18): number[] => {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => (j / n) * Math.PI * 2);
    const p = (t: number): V3 => (plane === 'xy' ? [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), c[2]] : [c[0] + r * Math.cos(t), c[1], c[2] + r * Math.sin(t)]);
    out.push(...p(a), ...p(b));
  }
  return out;
};
const rect = (pts: V3[]): number[] => pts.flatMap((p, i) => [...p, ...pts[(i + 1) % pts.length]]);

// ---------- server racks: one row, front faces +z ----------
export const RACK = {w: 0.6, h: 2.0, d: 1.0};
export type RackRowGeo = {body: BufferGeometry; segs: Float32Array; detail: Float32Array; leds: BufferGeometry};
export const rackRowGeo = (xs: number[], z: number): RackRowGeo => {
  const body = merge(xs.map((x) => box(RACK.w, RACK.h, RACK.d, 0, x, z)));
  const f = z + RACK.d / 2 + 0.008;
  const top = RACK.h + 0.008;
  const detail: number[] = [];
  xs.forEach((x) => {
    const [a, b] = [x - 0.24, x + 0.24];
    detail.push(...rect([[a, 0.12, f], [b, 0.12, f], [b, 1.88, f], [a, 1.88, f]])); // door frame
    for (let v = 0; v < 5; v++) detail.push(a + 0.17, 0.42 + v * 0.3, f, b - 0.05, 0.42 + v * 0.3, f); // vent slats
    detail.push(...rect([[x - 0.2, top, z - 0.36], [x + 0.2, top, z - 0.36], [x + 0.2, top, z - 0.08], [x - 0.2, top, z - 0.08]])); // cable cut-out on top
  });
  // status lights: a column on each door, and a bar along the top front edge so the row also reads lit from above
  const leds = merge(xs.flatMap((x) => [...[0, 1, 2, 3].map((i) => box(0.07, 0.07, 0.02, 0.5 + i * 0.36, x - 0.17, f)), box(0.4, 0.03, 0.07, RACK.h, x, z + RACK.d / 2 - 0.05)]));
  return {body, segs: edgesOf(body), detail: new Float32Array(detail), leds};
};

// ---------- the rented data hall: walls on three sides, rim only, cooling units and cable trays at the back ----------
export type HallBox = {x0: number; x1: number; z0: number; z1: number};
export const HALL_WALL = 3.4;
export const hallGeo = (H: HallBox) => {
  const [w, d, cx, cz, t] = [H.x1 - H.x0, H.z1 - H.z0, (H.x0 + H.x1) / 2, (H.z0 + H.z1) / 2, 0.12];
  const coolX = [0.15, 0.39, 0.63, 0.87].map((u) => H.x0 + w * u);
  const coolZ = H.z0 + 0.62;
  const fit: number[] = [];
  coolX.forEach((x) => {
    fit.push(...ring([x, 1.45, coolZ + 0.41], 0.46, 'xy'), x - 0.46, 1.45, coolZ + 0.41, x + 0.46, 1.45, coolZ + 0.41, x, 0.99, coolZ + 0.41, x, 1.91, coolZ + 0.41); // fan grille
    fit.push(...ring([x, 2.31, coolZ], 0.3, 'xz')); // fan on top, seen from above
  });
  const trayZ = H.z0 + 1.35;
  for (let x = H.x0 + 0.8; x < H.x1 - 0.6; x += 0.45) fit.push(x, 2.86, trayZ - 0.22, x, 2.86, trayZ + 0.22); // cable ladder rungs
  // roller door on the lane side (-x wall), drawn on both faces
  [H.x0 - t / 2 - 0.006, H.x0 + t / 2 + 0.006].forEach((x) => {
    fit.push(...rect([[x, 0, 1.9], [x, 3.0, 1.9], [x, 3.0, 5.1], [x, 0, 5.1]]));
    for (let y = 0.3; y < 3.0; y += 0.3) fit.push(x, y, 1.9, x, y, 5.1);
  });
  const tiles: number[] = [];
  for (let x = H.x0 + 1.2; x < H.x1 - 0.1; x += 1.2) tiles.push(x, 0.045, H.z0, x, 0.045, H.z1);
  for (let z = H.z0 + 1.2; z < H.z1 - 0.1; z += 1.2) tiles.push(H.x0, 0.045, z, H.x1, 0.045, z);
  const ribs: number[] = [];
  for (let x = H.x0 + 1.5; x < H.x1 - 0.1; x += 1.5) ribs.push(x, 0, H.z0 + t / 2 + 0.006, x, HALL_WALL, H.z0 + t / 2 + 0.006);
  for (let z = H.z0 + 1.5; z < H.z1 - 0.1; z += 1.5) ribs.push(H.x1 - t / 2 - 0.006, 0, z, H.x1 - t / 2 - 0.006, HALL_WALL, z);
  return {
    walls: merge([box(w + t, HALL_WALL, t, 0, cx, H.z0), box(t, HALL_WALL, d, 0, H.x0, cz), box(t, HALL_WALL, d, 0, H.x1, cz)]),
    floor: box(w - t, 0.05, d, -0.01, cx, cz),
    rim: new Float32Array(rect([[H.x0, HALL_WALL, H.z1], [H.x0, HALL_WALL, H.z0], [H.x1, HALL_WALL, H.z0], [H.x1, HALL_WALL, H.z1]])),
    cooling: merge(coolX.map((x) => box(1.5, 2.3, 0.8, 0, x, coolZ))),
    tray: merge([box(w - 1.2, 0.07, 0.07, 2.8, cx, trayZ - 0.22), box(w - 1.2, 0.07, 0.07, 2.8, cx, trayZ + 0.22)]),
    fittings: new Float32Array(fit),
    tiles: new Float32Array(tiles),
    ribs: new Float32Array(ribs),
  };
};

// ---------- gantry: posts on base plates, beam, corner braces, a sign plate (its words are Painted) and a lane lamp ----------
export const GANTRY = {postOff: 2.4, beamY: 4.3, plateW: 5.1, plateH: 1.4};
export const PLATE_Y = GANTRY.beamY + 0.45 + GANTRY.plateH / 2;
export const gantryGeo = () => {
  const {postOff: o, beamY: y, plateW, plateH} = GANTRY;
  const braces: number[] = [];
  [-1, 1].forEach((s) => braces.push(0.2, y - 0.9, s * (o - 0.2), 0.2, y, s * (o - 1.1), -0.2, y - 0.9, s * (o - 0.2), -0.2, y, s * (o - 1.1)));
  return {
    frame: merge([...[-o, o].flatMap((dz) => [box(0.36, y, 0.36, 0, 0, dz), box(0.9, 0.12, 0.9, 0, 0, dz)]), box(0.5, 0.45, 2 * o + 0.36, y), box(0.9, 0.12, 0.34, y - 0.12)]),
    plate: box(0.14, plateH, plateW, y + 0.45),
    braces: new Float32Array(braces),
  };
};

// ---------- boom gates: a post, and an arm of alternating blocks along local +z (down) or local +y (raised) ----------
export const BOOM_LEN = 4.0;
export const boomGeo = () => {
  const blocks = Array.from({length: 8}, (_, i) => i);
  const down = (i: number) => box(0.2, 0.2, 0.5, 0.9, 0, -(0.3 + 0.25 + i * 0.5));
  const up = (i: number) => box(0.2, 0.5, 0.2, 1.05 + i * 0.5, 0, 0);
  return {
    post: merge([box(0.5, 1.25, 0.5), box(0.7, 0.1, 0.7)]),
    lamp: box(0.24, 0.2, 0.24, 1.25),
    downA: merge(blocks.filter((i) => i % 2 === 0).map(down)),
    downB: merge(blocks.filter((i) => i % 2 === 1).map(down)),
    upA: merge(blocks.filter((i) => i % 2 === 0).map(up)),
    upB: merge(blocks.filter((i) => i % 2 === 1).map(up)),
  };
};

/** Booth with a roof slab, a window band on the lane side (+z) and a door. Origin at the middle of its base. */
export const boothGeo = () => {
  const f = 0.606;
  return {
    body: merge([box(1.4, 2.4, 1.2, 0), box(1.8, 0.12, 1.6, 2.4), box(0.5, 0.3, 0.3, 2.52, -0.3)]),
    window: box(1.42, 0.75, 0.9, 1.15),
    lines: new Float32Array([...rect([[-0.55, 0.05, f], [-0.05, 0.05, f], [-0.05, 2.0, f], [-0.55, 2.0, f]]), 0.05, 1.1, f, 0.6, 1.1, f]),
  };
};

// ---------- flatbed lorry carrying eight racks. Faces +x, wheels are separate so they can turn ----------
export const WHEEL_R = 0.5;
export const WHEELS: V3[] = [-3.0, -1.8, 4.1].flatMap((x) => [-1.2, 1.2].map((z): V3 => [x, WHEEL_R, z]));
export const lorryGeo = (seg = 20) => {
  const cabinet = (x: number, z: number) => box(RACK.w, RACK.h, RACK.d, 1.1, x, z);
  const rackAt = [-3.2, -1.9, -0.6, 0.7].flatMap((x) => [-0.58, 0.58].map((z) => [x, z]));
  const trim: number[] = [];
  [-1.206, 1.206].forEach((z) => trim.push(...rect([[3.3, 0.85, z], [4.45, 0.85, z], [4.45, 2.75, z], [3.3, 2.75, z]]), 3.42, 1.75, z, 3.62, 1.75, z)); // cab doors and handles
  for (let y = 0.95; y < 1.55; y += 0.15) trim.push(5.21, y, -0.55, 5.21, y, 0.55); // grille
  rackAt.forEach(([x, z]) => {
    const f = z + Math.sign(z) * (RACK.d / 2 + 0.008); // the door of each rack faces outwards
    trim.push(...rect([[x - 0.24, 1.22, f], [x + 0.24, 1.22, f], [x + 0.24, 2.98, f], [x - 0.24, 2.98, f]]));
  });
  const spokes: number[] = [];
  [-0.185, 0.185].forEach((z) => {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      spokes.push(0.07 * Math.cos(a), 0.07 * Math.sin(a), z, 0.42 * Math.cos(a), 0.42 * Math.sin(a), z);
    }
  });
  return {
    cab: profile([[3.0, 0.6], [5.1, 0.6], [5.2, 1.9], [4.9, 2.95], [3.0, 2.95]], 2.4),
    chassis: merge([box(8.4, 0.3, 1.6, 0.6, 0.6), box(0.2, 0.34, 2.5, 0.5, 5.22), box(0.12, 0.3, 2.4, 0.55, -3.95)]),
    deck: merge([box(6.6, 0.15, 2.5, 0.95, -0.6), box(0.1, 1.5, 2.5, 1.1, 2.75)]),
    window: box(0.55, 0.8, 2.44, 1.95, 4.6),
    mirrors: merge([-1, 1].flatMap((s) => [box(0.1, 0.5, 0.16, 1.85, 4.75, s * 1.42), box(0.06, 0.06, 0.24, 2.2, 4.75, s * 1.3)])),
    lamps: merge([-0.82, 0.82].map((z) => box(0.05, 0.18, 0.36, 0.92, 5.33, z))),
    racks: merge(rackAt.map(([x, z]) => cabinet(x, z))),
    straps: merge([-2.55, -1.25, 0.05].map((x) => box(0.05, 2.04, 2.36, 1.08, x))),
    trim: new Float32Array(trim),
    tyre: wheel(WHEEL_R, 0.32, seg),
    hub: wheel(0.2, 0.36, seg),
    spokes: new Float32Array(spokes),
  };
};

// ---------- one AI server drawn open: tray, lid, cards inside (the hero card is separate). Centred on x and z, base at y = 0 ----------
export const SERVER = {w: 0.44, h: 0.32, d: 0.9};
export const CARD_X = [-0.165, -0.118, -0.071, -0.024, 0.024, 0.071, 0.118, 0.165];
export const HERO_CARD = 5;
const DIE_X = CARD_X[HERO_CARD] + 0.0115; // just proud of the card's +x face
export const serverGeo = () => {
  const {w, h, d} = SERVER;
  const card = (x: number) => box(0.02, 0.2, 0.36, 0.05, x, -0.12);
  const front = d / 2 + 0.006;
  const face: number[] = [];
  [-0.11, 0.0, 0.11].forEach((x) => face.push(...ring([x, 0.16, front], 0.045, 'xy', 12))); // three fans on the front panel
  return {
    tray: merge([box(w, 0.03, d, 0), box(0.02, h - 0.03, d, 0.03, -w / 2 + 0.01), box(0.02, h - 0.03, d, 0.03, w / 2 - 0.01), box(w, h - 0.03, 0.02, 0.03, 0, d / 2 - 0.01), box(w, h - 0.03, 0.02, 0.03, 0, -d / 2 + 0.01)]),
    lid: box(w, 0.015, d, h - 0.015),
    cards: merge(CARD_X.filter((_, i) => i !== HERO_CARD).map(card)),
    hero: card(CARD_X[HERO_CARD]),
    led: box(0.12, 0.035, 0.012, h / 2 - 0.02, -w / 2 + 0.1, front),
    die: new Float32Array(rect([[DIE_X, 0.11, -0.17], [DIE_X, 0.19, -0.17], [DIE_X, 0.19, -0.07], [DIE_X, 0.11, -0.07]])), // the chip itself: a square on the hero card's face
    face: new Float32Array(face),
  };
};

// ---------- forklift: faces +x, forks ahead. Wheels and forks are separate so they can turn and lift ----------
export const FORKLIFT = {len: 2.86, mid: 0.43, w: 1.1, h: 2.3, reach: 1.3}; // box length and centre ahead of the origin; reach = origin to the load's centre
export const FORK_WHEELS: {p: V3; r: number}[] = [...[-0.5, 0.5].map((z) => ({p: [0.35, 0.3, z] as V3, r: 0.3})), ...[-0.45, 0.45].map((z) => ({p: [-0.75, 0.24, z] as V3, r: 0.24}))];
export const forkliftGeo = (seg = 20) => {
  const guard: number[] = rect([[-0.95, 2.2, -0.5], [0.4, 2.2, -0.5], [0.4, 2.2, 0.5], [-0.95, 2.2, 0.5]]); // overhead guard
  [-0.5, 0.5].forEach((z) => guard.push(-0.95, 1.5, z, -0.95, 2.2, z, 0.4, 1.0, z, 0.4, 2.2, z));
  [-0.5, -0.05].forEach((x) => guard.push(x, 2.2, -0.5, x, 2.2, 0.5));
  return {
    body: merge([box(1.5, 0.75, FORKLIFT.w, 0.25, -0.2), box(0.55, 0.5, FORKLIFT.w, 1.0, -0.72), box(0.5, 0.12, 0.6, 1.0, -0.15)]), // chassis, counterweight, seat
    guard: new Float32Array(guard),
    mast: merge([...[-0.38, 0.38].map((z) => box(0.1, 2.4, 0.1, 0.1, 0.62, z)), box(0.08, 0.1, 0.86, 2.4, 0.62), box(0.08, 0.1, 0.86, 1.2, 0.62)]),
    forks: merge([box(0.08, 0.6, 0.72, 0, 0.72), ...[-0.22, 0.22].map((z) => box(1.15, 0.06, 0.12, 0, 1.28, z))]),
    front: wheel(0.3, 0.22, seg),
    rear: wheel(0.24, 0.2, seg),
  };
};
