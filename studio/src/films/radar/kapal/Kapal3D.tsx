import React, {useContext, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {C, FPS} from '../../../lib/theme';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body} from '../../../components/three/physics';
import {Smooth3D} from '../../../components/three/Smooth3D';
import {Shutter} from '../../../components/three/Shutter';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, merge, profile} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D for RADAR Ketamin (24 Okt 2026): the tanker MT Global 168 (57 m, JSJN) stopped at sea, two patrol boats
// circling, and the 58 sacks (1,160 packs, 1.16 t) stacking on the deck as they are counted. Generic shapes, no livery.
// ILUSTRASI, not the real ship. Facts: research/radar_ketamin_kapal_facts.md. Metres; the tanker faces +x.

export const CANVAS_TOP = 380;
export const CANVAS_H = 720;
const FADE = 'linear-gradient(to bottom, black 78%, transparent 92%)';

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));

/** Small product tanker, about 57 m: low hull, aft accommodation block, pipe rack and manifold on the deck. */
export const Tanker: React.FC<{color?: string}> = ({color}) => {
  const g = useMemo(() => {
    const hull = profile([[-28.5, -2.2], [24, -2.2], [28.5, 2.6], [28, 4.2], [-27.5, 4.2], [-28.8, 1.5]], 9.0);
    const pos = hull.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const k = x > 16 ? Math.max(0.12, 1 - Math.pow((x - 16) / 12.5, 1.7)) : 1; // bow taper
      pos.setZ(i, pos.getZ(i) * k);
    }
    hull.computeVertexNormals();
    return {
      hull,
      house: merge([box(8, 6.5, 8.2, 4.2, -22), box(6, 2.6, 7.6, 10.7, -22.6), box(9.5, 0.4, 9.6, 13.3, -22.6)]),
      funnel: box(1.6, 4.2, 1.6, 10.7, -26.2),
      windows: box(0.05, 1.0, 6.4, 11.5, -19.58),
      pipes: seg([[-16, 4.6, 0.6], [20, 4.6, 0.6], [-16, 4.6, -0.6], [20, 4.6, -0.6], [-16, 5.2, 0], [20, 5.2, 0]]),
      manifold: merge([box(1.2, 1.4, 7, 4.2, 0), box(0.5, 2.6, 0.5, 4.2, 6), box(0.5, 2.6, 0.5, 4.2, -6)]),
      mast: box(0.4, 7, 0.4, 4.2, 24),
    };
  }, []);
  return (
    <>
      <Ink geo={g.hull} tone={0.7} outline={2.6} color={color} angle={25} />
      <Ink geo={g.house} tone={0.55} outline={2.4} color={color} />
      <Ink geo={g.funnel} tone={0.6} outline={2} color={color} />
      <Ink geo={g.windows} tone={0} width={1.6} color={color} />
      <InkLines segs={g.pipes} width={2} opacity={0.8} color={color} />
      <Ink geo={g.manifold} tone={0.4} outline={1.6} color={color} />
      <Ink geo={g.mast} tone={0.5} outline={1.4} color={color} />
    </>
  );
};

/** Patrol boat, about 18 m, with a light bar on the wheelhouse. */
export const Patrol: React.FC<{flash: number}> = ({flash}) => {
  const g = useMemo(() => {
    const hull = profile([[-9, -0.8], [6.5, -0.8], [9.5, 1.4], [9.2, 2.0], [-9, 2.0]], 4.4);
    const pos = hull.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, pos.getZ(i) * (x > 3 ? Math.max(0.15, 1 - (x - 3) / 6.8) : 1));
    }
    hull.computeVertexNormals();
    return {hull, cabin: box(6, 2.4, 3.4, 2.0, -1.5), bar: box(1.6, 0.3, 1.0, 4.4, -1.3)};
  }, []);
  const on = Math.floor(flash * 2) % 2 === 0;
  return (
    <>
      <Ink geo={g.hull} tone={0.6} outline={2} />
      <Ink geo={g.cabin} tone={0.45} outline={1.8} />
      <Ink geo={g.bar} tone={1} outline={1.4} color={on ? AMBER : C.ink} />
    </>
  );
};

/** 58 sacks in rows on the deck, laid one by one as `n` counts up (0..58). */
const SACK_POS: V3[] = Array.from({length: 58}, (_, i) => {
  const layer = i < 40 ? 0 : 1;
  const j = layer ? i - 40 : i;
  const cols = layer ? 6 : 10;
  return [-12 + (j % cols) * 1.5 + layer * 3, 4.25 + layer * 0.75, -2.7 + Math.floor(j / cols) * 1.35 + layer * 0.7];
});
export const SACK_TOP: V3 = [-4, 6.2, 0];
const Sacks: React.FC<{n: number}> = ({n}) => {
  const geo = useMemo(() => box(1.3, 0.7, 1.15), []);
  const shown = Math.max(0, Math.min(58, Math.floor(n)));
  return (
    <>
      {SACK_POS.slice(0, shown).map((p, i) => (
        <Ink key={i} geo={geo} pos={p} tone={0.9} outline={1.2} color={AMBER} edges={false} />
      ))}
    </>
  );
};

/** Low swell: ink lines across the water, drifting so the sea reads as moving. */
const Sea: React.FC<{t: number}> = ({t}) => {
  const lines = useMemo(() => Array.from({length: 26}, (_, i) => i), []);
  return (
    <>
      {lines.map((i) => {
        const z = -120 + i * 9 + ((t * 2) % 9);
        const pts: V3[] = Array.from({length: 40}, (_, k) => [-160 + k * 8, 0.15 * Math.sin(k * 0.9 + i + t * 1.5), z]);
        return <InkLines key={i} segs={seg(pts)} width={1} opacity={0.22} spacing={9} />;
      })}
    </>
  );
};

export type KapalState = {t: number; pose: CamPose; sacks: number; boats: number};

/** Patrol boats circle the stopped tanker; `boats` 0..1 brings them in from 40 m further out. Orbit 36 m: at 22 m they went
 * through the 57 m tanker, and a 90 m dash in 1.6 s was 9x a hard brake (physics rule, 24 Oct 2026). */
export const boatAt = (t: number, i: number, boats: number): {p: V3; yaw: number} => {
  const r = 36 + (1 - boats) * 40;
  const a = t * 0.12 + i * 2.2 + 0.4;
  return {p: [Math.cos(a) * r, 0, Math.sin(a) * r * 0.7], yaw: -a - Math.PI / 2};
};

/** Physics bodies (components/three/physics): the bobbing tanker and the two patrol boats; boats(t) = the story's arrival curve.
 * Boxes from the hull profiles above: tanker x -28.8..28.5, y -2.2..13.5, beam 9; patrol x -9..9.5, y -0.8..4.6, beam 4.4. */
export const kapalBodies = (boats: (t: number) => number): Body[] => [
  {name: 'the tanker', size: [57.3, 15.7, 9], centre: [-0.15, 5.65, 0], at: (t) => ({p: [0, Math.sin(t * 1.2) * 0.15, 0]})},
  ...[0, 1].map((i): Body => ({name: `patrol boat ${i + 1}`, size: [18.5, 5.4, 4.4], centre: [0.25, 1.9, 0], at: (t) => boatAt(t, i, boats(t))})),
];

const Scene: React.FC<KapalState> = ({t, pose, sacks, boats}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Sea t={t} />
    <group position={[0, Math.sin(t * 1.2) * 0.15, 0]}>
      <Tanker />
      <Sacks n={sacks} />
    </group>
    {boats > 0
      ? [0, 1].map((i) => {
          const b = boatAt(t, i, boats);
          return (
            <group key={i} position={b.p} rotation={[0, b.yaw, 0]}>
              <Patrol flash={t * 3 + i * 0.5} />
            </group>
          );
        })
      : null}
  </>
);

/** Smooth3D context (opt-in): `shutter` needs `poseAt`, the camera pose dt seconds from this frame. */
export const KapalCanvas: React.FC<KapalState & {poseAt?: (dt: number) => CamPose}> = ({poseAt, ...s}) => {
  const q = useContext(Smooth3D);
  return (
    <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 700}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
      <Smooth3D.Provider value={q}>
        <Scene {...s} />
        {q.shutter && poseAt ? <Shutter poseAt={poseAt} fps={FPS} samples={q.shutter} /> : null}
      </Smooth3D.Provider>
    </ThreeCanvas>
  );
};

export const kapalProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
/** Orbit camera around the tanker: angle a (rad), distance d, height h. */
export const orbit = (a: number, d = 70, h = 26, fov = 40): CamPose => ({pos: [Math.cos(a) * d, h, Math.sin(a) * d], target: [-2, 3, 0], fov});
