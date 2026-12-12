import React, {useContext, useMemo, useRef} from 'react';
import {useThree} from '@react-three/fiber';
import {BackSide, BufferGeometry, EdgesGeometry, Fog, InterleavedBufferAttribute, ShaderMaterial, UniformsLib, UniformsUtils, Vector2, Vector3} from 'three';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {CamPose} from '../../components/three/Stage';
import {LINE_FLOOR, Smooth3D} from '../../components/three/Smooth3D';
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js';
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js';
import {C} from '../../lib/theme';

// Ink-line 3D kit (Belltake study, 17 Okt 2026): real 3D objects drawn as thick ink strokes on black.
// v5 (user: "remove those crazy lines"): no hatch stripes. Fills take four flat tones by light plus a mottled
// texture fixed to the surface; key objects get one clean pixel-width contour (outline) and only real creases are
// drawn inside. Scene fog fades far lines and tones into the dark.
// Stability rules (17 Okt): no line boil, render the canvas with dpr={2}, fine texture fades out before it aliases.

/** Edge segments of a geometry (creases sharper than `angle`), sorted left to right so a draw-on sweeps across. */
export const edgesOf = (geo: BufferGeometry, angle = 20): Float32Array => {
  const e = new EdgesGeometry(geo, angle);
  const a = e.attributes.position.array as Float32Array;
  e.dispose();
  const segs: number[][] = [];
  for (let i = 0; i < a.length; i += 6) segs.push(Array.from(a.slice(i, i + 6)));
  segs.sort((p, q) => p[0] + p[3] - (q[0] + q[3]));
  return new Float32Array(segs.flat());
};

type LineProps = {segs: Float32Array; color?: string; width?: number; opacity?: number; draw?: number; fog?: boolean; dash?: number; spacing?: number};

// Smooth3D.density: fade a repeated line set where its lines would sit closer than DENSE_PX on screen (per fragment, by depth).
const DENSE_PX: [number, number] = [3, 7];
const DENSE_MIN = 0.3; // a dense net keeps a faint sheet of tone, so the wide shot still shows it is there
const densify = (m: LineMaterial, spacing: number) => {
  m.uniforms.uSpacing = {value: spacing};
  m.vertexShader = `uniform float uSpacing;\nvarying float vDense;\n${m.vertexShader.replace(
    '#include <fog_vertex>',
    `#include <fog_vertex>
    vDense = mix(${DENSE_MIN.toFixed(2)}, 1.0, smoothstep(${DENSE_PX[0].toFixed(1)}, ${DENSE_PX[1].toFixed(1)}, uSpacing * projectionMatrix[1][1] * 0.5 * resolution.y / max(-mvPosition.z, 1e-3)));`,
  )}`;
  m.fragmentShader = `varying float vDense;\n${m.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, alpha );', 'vec4 diffuseColor = vec4( diffuse, alpha * vDense );').replace('gl_FragColor = vec4( diffuseColor.rgb, alpha );', 'gl_FragColor = vec4( diffuseColor.rgb, alpha * vDense );')}`;
};

/** Fat line segments (CSS pixel width) with a draw-on (0..1 of the segments, in sorted order).
 * `spacing` (metres between the repeated lines of a net, grid or rack detail) lets Smooth3D.density fade them before they moire. */
export const InkLines: React.FC<LineProps> = ({segs, color = C.ink, width = 3, opacity = 1, draw = 1, fog = true, dash = 0, spacing = 0}) => {
  const size = useThree((s) => s.size);
  const q = useContext(Smooth3D);
  const dense = Boolean(q.density) && spacing > 0;
  const last = useRef<Float32Array | null>(null);
  const line = useMemo(() => {
    const g = new LineSegmentsGeometry();
    g.setPositions(new Float32Array(segs)); // copy: setPositions keeps the array we pass
    const mat = new LineMaterial({worldUnits: false});
    if (dense) densify(mat, spacing);
    const l = new LineSegments2(g, mat);
    l.material.fog = fog; // false for far backdrops (the sun) that must not fade
    l.frustumCulled = false;
    return l;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segs.length, dense]);
  // Mutate during render (like Rig in components/three/Stage) so the frame Remotion captures is always current.
  if (last.current !== segs) {
    const buf = (line.geometry.attributes.instanceStart as InterleavedBufferAttribute).data;
    (buf.array as Float32Array).set(segs);
    buf.needsUpdate = true;
    if (dash > 0) line.computeLineDistances(); // dashes restart at each edge, in local units
    last.current = segs;
  }
  line.geometry.instanceCount = Math.ceil(Math.max(0, Math.min(1, draw)) * (segs.length / 6));
  const m = line.material;
  // Smooth3D.stable: a line thinner than the floor is drawn at the floor with the same amount of ink (no sub-pixel crawl)
  const w = q.stable ? Math.max(width, LINE_FLOOR) : width;
  const o = w === width ? opacity : opacity * (width / w);
  if (dense) m.uniforms.uSpacing.value = spacing;
  m.color.set(color);
  m.linewidth = w;
  m.opacity = o;
  m.transparent = o < 1 || dense;
  m.toneMapped = false;
  m.resolution.set(size.width, size.height);
  if (m.dashed !== dash > 0) m.dashed = dash > 0; // dashed = alleged or unconfirmed (investigation grammar)
  m.dashSize = dash;
  m.gapSize = dash * 0.8;
  return <primitive object={line} />;
};

// ---------- tone fill and outline (v5: no hatch stripes) ----------
export const LIGHT = new Vector3(-0.45, 1, 0.65).normalize(); // high, from the JB side and towards the viewer
const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};
const VERT = /* glsl */ `
#include <fog_pars_vertex>
varying vec3 vW;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
// Flat printed tones (four steps of light) with a mottled texture fixed to the surface, so it never swims.
const FRAG = /* glsl */ `
#include <fog_pars_fragment>
uniform vec3 uBg;
uniform vec3 uInk;
uniform vec3 uLight;
uniform float uTone;
varying vec3 vW;
varying vec3 vN;
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
void main() {
  float lit = clamp(dot(normalize(vN), uLight), 0.0, 1.0);
  #ifdef TONE_AA
  float y = lit * 4.0 + 0.5; // Smooth3D.stable: the four steps get a one-pixel ramp, so a curved surface's bands don't stair-step
  float level = (floor(y) + smoothstep(1.0 - fwidth(y), 1.0, fract(y))) / 4.0;
  #else
  float level = floor(lit * 4.0 + 0.5) / 4.0;
  #endif
  vec3 q = vW * 7.0;
  float tooth = mix(noise(q), 0.5, smoothstep(0.35, 0.9, length(fwidth(q)))); // fine tooth fades before it can alias
  float tex = 0.7 + 0.45 * noise(vW * 1.2) + 0.3 * (tooth - 0.5);
  float k = clamp(uTone * (0.15 + 0.85 * level) * tex, 0.0, 1.0);
  gl_FragColor = vec4(mix(uBg, uInk, k), 1.0);
  #include <fog_fragment>
}`;
// Outline: back faces pushed out a constant number of pixels along smoothed normals (one clean contour).
const OUT_VERT = /* glsl */ `
#include <fog_pars_vertex>
uniform float uWidth;
uniform vec2 uRes;
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPosition;
  vec2 d = (projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0)).xy;
  float l = length(d);
  d = l > 1e-5 ? d / l : vec2(0.0);
  clip.xy += d * uWidth * 2.0 / uRes * clip.w;
  gl_Position = clip;
  #include <fog_vertex>
}`;
const OUT_FRAG = /* glsl */ `
#include <fog_pars_fragment>
uniform vec3 uInk;
uniform float uOpacity;
uniform float uDash;
void main() {
  if (uDash > 0.5 && fract((gl_FragCoord.x + gl_FragCoord.y) / 22.0) > 0.55) discard; // broken contour: alleged
  gl_FragColor = vec4(uInk, uOpacity);
  #include <fog_fragment>
}`;

const toneMaterial = (aa = false) =>
  new ShaderMaterial({
    defines: aa ? {TONE_AA: ''} : {},
    uniforms: UniformsUtils.merge([UniformsLib.fog, {uBg: {value: rgb(C.bg)}, uInk: {value: rgb(C.ink)}, uLight: {value: LIGHT}, uTone: {value: 0.2}}]),
    vertexShader: VERT,
    fragmentShader: FRAG,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
const outlineMaterial = () =>
  new ShaderMaterial({
    uniforms: UniformsUtils.merge([UniformsLib.fog, {uInk: {value: rgb(C.ink)}, uOpacity: {value: 1}, uWidth: {value: 3}, uRes: {value: new Vector2(1080, 1180)}, uDash: {value: 0}}]),
    vertexShader: OUT_VERT,
    fragmentShader: OUT_FRAG,
    fog: true,
    side: BackSide,
  });
const hulls = new WeakMap<BufferGeometry, BufferGeometry>();
/** Same shape with shared vertices and smoothed normals, so the pushed-out back faces stay closed at corners. */
const hullOf = (geo: BufferGeometry) => {
  let h = hulls.get(geo);
  if (!h) {
    const g = geo.clone();
    g.deleteAttribute('normal');
    g.deleteAttribute('uv');
    h = mergeVertices(g, 1e-4);
    h.computeVertexNormals();
    hulls.set(geo, h);
  }
  return h;
};

type MeshProps = Omit<LineProps, 'segs'> & {
  geo: BufferGeometry;
  pos?: [number, number, number];
  rot?: [number, number, number];
  scale?: number | [number, number, number];
  angle?: number; // crease angle for inner lines
  edges?: boolean; // false for smooth parts (figures): outline only
  tone?: number; // 0..1 how much light-dependent tone the fill takes
  outline?: number; // contour width in px; 0 = none
  segs?: Float32Array; // precomputed crease segments (big merged meshes such as a city)
};

/** One object: toned fill (hides what is behind it), optional contour, and its crease lines. */
export const Ink: React.FC<MeshProps> = ({geo, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1, angle, edges = true, tone = 0.5, outline = 0, segs: given, ...line}) => {
  const size = useThree((s) => s.size);
  const segs = useMemo(() => given ?? (edges ? edgesOf(geo, angle) : new Float32Array(6)), [geo, angle, given, edges]);
  const stable = Boolean(useContext(Smooth3D).stable);
  const mat = useMemo(() => toneMaterial(stable), [stable]);
  const out = useMemo(() => (outline > 0 ? outlineMaterial() : null), [outline > 0]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = (line.opacity ?? 1) * Math.min(1, Math.max(0, (line.draw ?? 1) * 1.5 - 0.5));
  const ink = rgb(line.color ?? C.ink);
  (mat.uniforms.uInk.value as Vector3).copy(ink);
  mat.uniforms.uTone.value = tone * 0.4 * shown;
  if (out) {
    (out.uniforms.uInk.value as Vector3).copy(ink);
    out.uniforms.uOpacity.value = shown;
    out.transparent = shown < 1;
    out.uniforms.uWidth.value = outline;
    (out.uniforms.uRes.value as Vector2).set(size.width, size.height);
    out.uniforms.uDash.value = (line.dash ?? 0) > 0 ? 1 : 0;
  }
  return (
    <group position={pos} rotation={rot} scale={scale}>
      <mesh geometry={geo} material={mat} />
      {out ? <mesh geometry={hullOf(geo)} material={out} /> : null}
      {edges ? <InkLines segs={segs} {...line} /> : null}
    </group>
  );
};

/** Depth fog scaled to the shot's camera distance: far lines and tones fade into the dark. */
const FOG = new Fog(C.bg, 10, 100);
export const FogRig: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = d * 0.95;
  FOG.far = d * 2.6;
  scene.fog = FOG;
  return null;
};
