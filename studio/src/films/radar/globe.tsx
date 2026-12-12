import React, {useEffect, useMemo, useState} from 'react';
import {staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import {Color, PerspectiveCamera, ShaderMaterial, SphereGeometry, Texture, TextureLoader, Vector2, Vector3, Vector4} from 'three';
import {H, W} from '../../lib/theme';

// PAKSI RADAR globe: one sphere with the world relief, plus sharper relief patches draped over the story's region.
// Every texture is an equirectangular lon/lat box (tools/radar_tex.py), so a SphereGeometry slice with the same box fits it exactly.
// 1 unit = 63.71 km (earth radius 100). The camera is defined in lat/lon/altitude so stories read like map moves.

export const R = 100;
export const KM = R / 6371;
const DEG = Math.PI / 180;
const FOV = 30;
/** Ground metres one screen pixel covers at the camera target, `altKm` away (across the view, so tilt does not coarsen it). */
export const screenMetres = (altKm: number) => (2 * altKm * 1000 * Math.tan((FOV / 2) * DEG)) / H;
/** Where the camera target sits on screen (fraction of height): the upper map stage, clear of the text block. */
export const TARGET_Y = 0.33;

export const ll = (lat: number, lon: number, r = R) => {
  const phi = (lon + 180) * DEG;
  const theta = (90 - lat) * DEG;
  return new Vector3(-r * Math.cos(phi) * Math.sin(theta), r * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta));
};

/** A hex colour for a material inside the globe canvas: the canvas is \`linear\` (no sRGB encode on output), so pass the sRGB
 * values through unchanged, or amber #FFB000 comes out orange. */
export const flat = (hex: string) => new Color(hex).convertLinearToSRGB();

/** pan (dives only): fraction of the move by which the lateral travel is done (default 0.7). Whole-state dives travel ~90 km
 * sideways; finishing that low smears the map, so they pass ~0.35 and do the travel while still high (1 Nov 2026). */
export type CamKey = {t: number; lat: number; lon: number; alt: number; tilt?: number; head?: number; pan?: number};
/** lift (relief stories, set by the engine): km the look-at target sits above sea level; `alt` is then the distance from that
 * lifted point. Unset = target on the sphere, as before. */
export type CamPose = Omit<CamKey, 't'> & {lift?: number};

// Sine in-out: half the peak speed of a cubic, so moves read calm (user: motion was too fast).
const sineInOut = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Fly-to between keys: altitude eases in log space; lateral move finishes early when diving, starts late when climbing.
 * ease: motion-grammar stories pass CAMERA from lib/motion (the same sine in-out, as a bezier). */
export const camAt = (keys: CamKey[], t: number, ease = sineInOut): CamPose => {
  if (t <= keys[0].t) return keys[0];
  const i = keys.findIndex((k, j) => j < keys.length - 1 && t >= k.t && t <= keys[j + 1].t);
  if (i < 0) return keys[keys.length - 1];
  const a = keys[i];
  const b = keys[i + 1];
  const u = (t - a.t) / (b.t - a.t);
  const diving = b.alt < a.alt * 0.6;
  const climbing = b.alt > a.alt / 0.6;
  const kPos = ease(clamp01(diving ? u / (b.pan ?? 0.7) : climbing ? (u - 0.3) / 0.7 : u));
  const kAlt = ease(u);
  return {
    lat: lerp(a.lat, b.lat, kPos),
    lon: lerp(a.lon, b.lon, kPos),
    alt: Math.exp(lerp(Math.log(a.alt), Math.log(b.alt), kAlt)),
    tilt: lerp(a.tilt ?? 0, b.tilt ?? 0, kAlt),
    head: lerp(a.head ?? 0, b.head ?? 0, kAlt),
  };
};

/** Same maths for the WebGL camera and the HTML overlay, so labels never drift off their places. */
export const applyCam = (cam: PerspectiveCamera, p: CamPose) => {
  const target = ll(p.lat, p.lon, R + (p.lift ?? 0) * KM);
  const n = target.clone().normalize();
  const north = new Vector3(0, 1, 0).sub(n.clone().multiplyScalar(n.y)).normalize();
  const dist = p.alt * KM;
  const tilt = (p.tilt ?? 0) * DEG;
  // heading turns the whole view around the target (orbit when tilted), not just a roll
  const fwd = north.applyAxisAngle(n, (p.head ?? 0) * DEG);
  cam.position.copy(target).addScaledVector(n, Math.cos(tilt) * dist).addScaledVector(fwd, -Math.sin(tilt) * dist);
  cam.up.copy(fwd);
  cam.fov = FOV;
  cam.aspect = W / H;
  cam.near = Math.max(0.005, dist * 0.05);
  cam.far = dist + R * 2.2;
  cam.setViewOffset(W, H, 0, (0.5 - TARGET_Y) * H, W, H);
  cam.updateProjectionMatrix();
  cam.lookAt(target);
  cam.updateMatrixWorld();
};

/** lat/lon -> pixel on the 1080x1920 frame, plus whether that point faces the camera. */
export const projector = (p: CamPose) => {
  const cam = new PerspectiveCamera();
  applyCam(cam, p);
  return (lat: number, lon: number, altKm = 0) => {
    const w = ll(lat, lon, R + altKm * KM);
    const facing = w.clone().normalize().dot(cam.position.clone().sub(w)) > 0;
    const v = w.project(cam);
    return {x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H, visible: facing && v.z < 1};
  };
};

/** Where the camera itself is: the lat/lon under it and its height above sea level (km). */
export const camGround = (p: CamPose) => {
  const cam = new PerspectiveCamera();
  applyCam(cam, p);
  const {x, y, z} = cam.position;
  const r = cam.position.length();
  return {lat: 90 - Math.acos(y / r) / DEG, lon: ((((Math.atan2(z, -x) / DEG - 180) % 360) + 540) % 360) - 180, km: (r - R) / KM};
};

// Optional relief: a height map pushes vertices out along the sphere normal, so tilted cameras see real mountains.
// Heights are 16-bit in RG (v = R*256 + G); old grey maps have R = G and decode the same. The decode is linear in r and g,
// so linear filtering between texels still interpolates the height correctly.
// vView (eye-space position) and vH (height 0..1) feed the haze; gl_Position keeps its original expression, so haze 0 is bit-identical.
const VERT = `uniform sampler2D heightMap; uniform float hasH; uniform float lift;
varying vec2 vUv; varying vec3 vView; varying float vH;
void main(){
  vUv = uv;
  vec3 p = position;
  vH = 0.0;
  if (hasH > 0.5) { vec4 h = texture2D(heightMap, uv); vH = (h.r * 65280.0 + h.g * 255.0) / 65535.0; p += normalize(position) * vH * lift; }
  vView = (modelViewMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
// Night look tunables (GLSL snippets). The map is multiplied by GRADE (cool, deep). The lights texture (tools/state_tex.py dive
// --night: grey luminance of NASA VIIRS Black Marble, ~500 m, so smooth) gives where and how strongly it is lit: core (sharp) or
// halo (a coarser mip, BLOOM levels up, at HALO strength) in WARM amber, plus HOT white on the brightest cores only (CORE_POW);
// GAIN scales it all. The source saturates over a big city and is far coarser than a close map, so the closer the camera, the more
// the glow follows the day map instead (lightK 0 -> 1 as one screen pixel goes from NEAR_M to FAR_M metres, measured per pixel so
// overlapping patches always agree): AMBIENT of it spreads over the lit area (sky glow), the rest is DETAIL of the map's luminance
// (roofs and roads light up, green and water stay dark), with a blurred copy for bloom, at FINE strength. From high up the glow is
// smooth, like the satellite photo: city cores read amber-white, suburbs a soft glow, dark land stays dark.
const NIGHT_GRADE = 'vec3(0.13, 0.16, 0.24)';
const NIGHT_BLOOM = '3.0';
const NIGHT_HALO = '0.85';
const NIGHT_WARM = 'vec3(1.0, 0.57, 0.22)';
const NIGHT_HOT = 'vec3(0.30, 0.26, 0.20)';
const NIGHT_CORE_POW = '3.0';
const NIGHT_AMBIENT = '0.14';
const NIGHT_FINE = '0.75'; // glow strength once it follows the map (lightK 1), against 1.0 smooth: the detail is sharp, so it can be calmer
const NIGHT_GAIN = '0.72';
const NIGHT_FILL_LUM = '0.10';
const NIGHT_NEAR_M = Math.log2(12).toFixed(3); // screen metres per pixel (log2) at and below which the glow fully follows the map
const NIGHT_FAR_M = Math.log2(90).toFixed(3); // ... and at and above which it is smooth (the whole-state view is ~235 m)
// Haze (Globe prop haze, Fable review 13 Dec 2026): aerial perspective on tilted views. Ground farther than the look-at target fades
// toward HAZE_COL, by distance relative to the target distance (so the target and its pins stay crisp, and it is continuous across
// nested levels): none up to HAZE_FROM x the target distance (a top-down frame's corners are ~1.07x; the frame top is only ~10 deg above the target ray, so the ramp is steep), then 1 - exp(-RATE x excess),
// capped at MAX; peaks keep PEAK of it at full height, so they rise out of the haze.
const HAZE_COL = 'vec3(0.20, 0.185, 0.15)';
const HAZE_FROM = '1.1';
const HAZE_RATE = '6.0';
const HAZE_MAX = '0.6';
const HAZE_PEAK = '0.6';
// Relief is stored already display-encoded; the shader writes it straight out (no tone mapping, no colour conversion).
const FRAG = `
uniform sampler2D map; uniform sampler2D maskA; uniform sampler2D maskB;
uniform float hlA; uniform float hlB; uniform float fillK; uniform float hasA; uniform float hasB; uniform float feather; uniform float dim; uniform float show;
uniform vec3 colA; uniform vec3 colB; uniform vec4 hole; uniform float hasHole;
uniform sampler2D lightsMap; uniform float hasL; uniform float night; uniform vec2 boxM;
uniform sampler2D shadeMap; uniform float hasS; uniform float shade; uniform float haze; uniform float tgtDist;
varying vec3 vView; varying float vH;
float nightDetail(float l) { return pow(smoothstep(0.55, 1.0, l), 2.0); } // the day map's median in a city is ~0.7: typical ground ~0.05, bright roofs 0.55 to 0.9
varying vec2 vUv;
void main(){
  if (hasHole > 0.5 && vUv.x > hole.x && vUv.x < hole.z && vUv.y > hole.y && vUv.y < hole.w) discard;
  vec3 c = texture2D(map, vUv).rgb;
  // Hillshade (Globe prop shade): the patch's baked shade map (tools/state_tex.py, k = v / 128, flat ground exactly 1.0) lights the
  // relief, so slopes read as 3D and the tone match between nested levels holds. shade = 0 skips it: old stories draw as before.
  // Only mid-tones take it (Fable review 13 Dec 2026): deep shadows already in the photo, cloud and bright rock are left alone, so it
  // models the slopes instead of crushing them to black or streaking the clouds.
  if (shade > 0.0 && hasS > 0.5) {
    float l0 = dot(c, vec3(0.299, 0.587, 0.114));
    float w = smoothstep(0.03, 0.18, l0) * (1.0 - smoothstep(0.70, 0.95, l0));
    float f = mix(1.0, texture2D(shadeMap, vUv).r * ${(255 / 128).toFixed(7)}, shade * w);
    // brightening rolls off above luminance 0.8 (Reinhard shoulder, never below the photo), so lit ridges and granite never clip
    float l1 = l0 * f;
    if (f > 1.0 && l1 > 0.8) { float x = (l1 - 0.8) / 0.2; f = max(1.0, (0.8 + 0.2 * x / (1.0 + x)) / l0); }
    c *= f;
  }
  float lum = c.r;
  // Night look (Story.night): grade the map cool and deep, then add the city lights (VIIRS Black Marble) as warm glow. Branch on the
  // uniform, so night = 0 skips all of it and old stories draw bit for bit as before. The lights map is ~500 m and saturates over a
  // big city, so close up (lightK) the day map's luminance (roofs, roads) carries the detail: light follows the built-up ground.
  if (night > 0.0) {
    c = mix(c, c * ${NIGHT_GRADE}, night);
    if (hasL > 0.5) {
      float core = texture2D(lightsMap, vUv).r;
      float halo = texture2D(lightsMap, vUv, ${NIGHT_BLOOM}).r;
      float l = max(core, halo * ${NIGHT_HALO});
      vec2 px = fwidth(vUv) * boxM;
      float lightK = 1.0 - smoothstep(${NIGHT_NEAR_M}, ${NIGHT_FAR_M}, log2(max(px.x, px.y)));
      float follow = mix(1.0, ${NIGHT_FINE} * (${NIGHT_AMBIENT} + max(nightDetail(lum), 0.6 * nightDetail(texture2D(map, vUv, 2.5).r))), lightK);
      c += night * ${NIGHT_GAIN} * follow * (${NIGHT_WARM} * l + ${NIGHT_HOT} * pow(core, ${NIGHT_CORE_POW}));
    }
    lum = c.r + ${NIGHT_FILL_LUM} * night; // a highlighted region's fill then tints the night map (its lights stay on top), not the day one
  }
  if (hasA > 0.5) { vec4 m = texture2D(maskA, vUv); c = mix(c, colA * (0.22 + 1.15 * lum), m.r * hlA * 0.88 * fillK); c = mix(c, colA * 1.12, m.g * hlA); }
  if (hasB > 0.5) { vec4 m = texture2D(maskB, vUv); c = mix(c, colB * (0.30 + 1.00 * lum), m.r * hlB * 0.80 * fillK); c = mix(c, colB, m.g * hlB); }
  if (haze > 0.0) {
    float rel = max(length(vView) / tgtDist - ${HAZE_FROM}, 0.0);
    c = mix(c, ${HAZE_COL}, haze * min(${HAZE_MAX}, 1.0 - exp(-${HAZE_RATE} * rel)) * mix(1.0, ${HAZE_PEAK}, vH));
  }
  float e = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  vec3 o = c * dim;
  // with haze, a static +-0.5/255 dither, so its smooth dark gradients don't band in H.264
  if (haze > 0.0) o += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(o, (feather > 0.0 ? smoothstep(0.0, feather, e) : 1.0) * show);
}`;

export type Patch = {tex: string; box: [number, number, number, number]; maskA?: string; maskB?: string; height?: string; shade?: string; lights?: string; reliefKm?: number; colB?: [number, number, number]; show?: string; hole?: [number, number, number, number]}; // show = hl key that fades the whole patch in (0..1; unset = always shown); box: lon0, lat0, lon1, lat1; height = elevation map (16-bit in RG, or grey), shade = its baked hillshade (grey, v / 128; drawn when the Globe's `shade` > 0), lights = VIIRS night-lights map of the same box (grey; only drawn when the Globe's `night` > 0), reliefKm = lift at 1.0; colB = maskB tint (default paper white); hole = the next finer patch's box: not drawn inside it (inset by its feather), so nested relief layers never fight
const FEATHER = 0.06; // edge fade of every partial patch, in its own uv
/** A finer patch's box in this patch's uv (u = lon fraction, v = lat fraction, south 0, as SphereGeometry and flipY map it),
 * inset by the finer patch's feather band, so the two overlap only where the finer one fades in. */
const holeUv = ([lon0, lat0, lon1, lat1]: Patch['box'], [h0, g0, h1, g1]: Patch['box']) => {
  const [du, dv] = [(h1 - h0) * FEATHER, (g1 - g0) * FEATHER];
  return new Vector4((h0 + du - lon0) / (lon1 - lon0), (g0 + dv - lat0) / (lat1 - lat0), (h1 - du - lon0) / (lon1 - lon0), (g1 - dv - lat0) / (lat1 - lat0));
};

/** hl: highlight strength 0..1 per mask file, so each lit country can have its own timing. */
export type Highlights = Record<string, number>;

/** Dense relief mesh (Globe mesh 'dense', Fable review 13 Dec 2026): every relief patch gets DENSE_VERTS vertices in square cells,
 * whatever its shape. The old 360 x 300 put its 300 rows along the longer N-S side of a tall box (cells 1.7x taller than wide, about
 * 25 px on screen where a dive level hands over) on height maps 5-10x finer. Normals are dropped: the shaders never read them.
 * ponytail: a fixed budget per patch, not per screen; a camera that dwells low on a coarse level could want more. */
const DENSE_VERTS = 650_000;
const denseSegs = ([lon0, lat0, lon1, lat1]: Patch['box']) => {
  const w = Math.round(Math.sqrt((DENSE_VERTS * (lon1 - lon0) * Math.cos(((lat0 + lat1) / 2) * DEG)) / (lat1 - lat0)));
  return [w, Math.round(DENSE_VERTS / w)];
};

/** stacked: the scene nests relief layers with holes (dive stacks); only then do heighted layers take a polygon offset, so older
 * relief stories draw exactly as before. */
const Slice: React.FC<{patch: Patch; tex: Record<string, Texture>; order: number; hl: Highlights; dim: number; fillK: number; stacked: boolean; night: number; shade: number; haze: number; tgtDist: number; dense: boolean}> = ({patch, tex, order, hl, dim, fillK, stacked, night, shade, haze, tgtDist, dense}) => {
  const [lon0, lat0, lon1, lat1] = patch.box;
  const full = lon1 - lon0 >= 360;
  const solid = full || !!patch.height; // relief patches need their own depth so ridges hide valleys
  const geo = useMemo(() => {
    const slice = [(lon0 + 180) * DEG, (lon1 - lon0) * DEG, (90 - lat1) * DEG, (lat1 - lat0) * DEG] as const;
    if (dense && patch.height) {
      const g = new SphereGeometry(R, ...denseSegs(patch.box), ...slice);
      g.deleteAttribute('normal');
      return g;
    }
    const segs = full ? 256 : patch.height ? 360 : 96;
    return new SphereGeometry(R, segs, full ? 128 : patch.height ? 300 : 96, ...slice);
  }, [full, lon0, lat0, lon1, lat1, patch.height, patch.box, dense]);
  const mat = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: !full,
        depthTest: solid,
        depthWrite: solid,
        // stacked relief: coplanar spots (sea at 0, flat ground) go to the later, finer layer, and the first one beats the world's sea
        ...(stacked && patch.height ? {polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 * order} : {}),
        uniforms: {
          heightMap: {value: patch.height ? tex[patch.height] : null},
          hasH: {value: patch.height ? 1 : 0},
          lift: {value: (patch.reliefKm ?? 0) * KM},
          map: {value: tex[patch.tex]},
          maskA: {value: patch.maskA ? tex[patch.maskA] : null},
          maskB: {value: patch.maskB ? tex[patch.maskB] : null},
          hasA: {value: patch.maskA ? 1 : 0},
          hasB: {value: patch.maskB ? 1 : 0},
          hlA: {value: 0},
          hlB: {value: 0},
          dim: {value: 1},
          fillK: {value: 1},
          show: {value: 1},
          feather: {value: full ? 0 : FEATHER},
          colA: {value: new Color(1, 0.69, 0)},
          colB: {value: new Color(...(patch.colB ?? [0.95, 0.945, 0.925]))},
          hole: {value: patch.hole ? holeUv(patch.box, patch.hole) : new Vector4()},
          hasHole: {value: patch.hole ? 1 : 0},
          lightsMap: {value: patch.lights ? tex[patch.lights] : null},
          hasL: {value: patch.lights ? 1 : 0},
          boxM: {value: new Vector2((lon1 - lon0) * 111320 * Math.cos(((lat0 + lat1) / 2) * DEG), (lat1 - lat0) * 110574)},
          night: {value: 0},
          shadeMap: {value: patch.shade ? tex[patch.shade] : null},
          hasS: {value: patch.shade ? 1 : 0},
          shade: {value: 0},
          haze: {value: 0},
          tgtDist: {value: 1},
        },
      }),
    [full, solid, patch, tex, order, stacked],
  );
  mat.uniforms.hlA.value = patch.maskA ? hl[patch.maskA] ?? 0 : 0;
  mat.uniforms.hlB.value = patch.maskB ? hl[patch.maskB] ?? 0 : 0;
  mat.uniforms.dim.value = dim;
  mat.uniforms.fillK.value = fillK;
  mat.uniforms.show.value = patch.show ? hl[patch.show] ?? 0 : 1;
  mat.uniforms.night.value = night;
  mat.uniforms.shade.value = shade;
  mat.uniforms.haze.value = haze;
  mat.uniforms.tgtDist.value = tgtDist;
  return <mesh geometry={geo} material={mat} renderOrder={order} />;
};

const Rig: React.FC<{pose: CamPose}> = ({pose}) => {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  applyCam(camera, pose);
  return null;
};

const Scene: React.FC<{patches: Patch[]; pose: CamPose; hl: Highlights; dim: number; fillK: number; night: number; shade: number; haze: number; dense: boolean}> = ({patches, pose, hl, dim, fillK, night, shade, haze, dense}) => {
  // GPU out of memory (big dive stacks x parallel render tabs) drops the WebGL context and the map renders blank white;
  // fail the render loudly instead (seen 1 Nov 2026 on a relief dive at --concurrency=3)
  const gl = useThree((s) => s.gl);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const c = gl.domElement;
    const on = () => setLost(true);
    c.addEventListener('webglcontextlost', on);
    return () => c.removeEventListener('webglcontextlost', on);
  }, [gl]);
  if (lost) throw new Error('RADAR globe: WebGL context lost (GPU memory); render again with a lower --concurrency');
  // shade maps load only when drawn, so a dive.json that lists them still renders where its _s.png files were never built
  const drawn = useMemo<Patch[]>(() => (shade > 0 ? patches : patches.map(({shade: _, ...p}) => p)), [patches, shade]);
  const names = useMemo(() => [...new Set(drawn.flatMap((p) => [p.tex, p.maskA, p.maskB, p.height, p.shade, p.lights].filter(Boolean) as string[]))], [drawn]);
  const loaded = useLoader(TextureLoader, names.map((n) => staticFile(`radar/${n}`)));
  const tex = useMemo(() => {
    const out: Record<string, Texture> = {};
    names.forEach((n, i) => {
      loaded[i].anisotropy = 8;
      out[n] = loaded[i];
    });
    return out;
  }, [names, loaded]);
  const stacked = drawn.some((p) => p.hole);
  return (
    <>
      <Rig pose={pose} />
      {drawn.map((p, i) => (
        <Slice key={p.tex} patch={p} tex={tex} order={i} hl={hl} dim={dim} fillK={fillK} stacked={stacked} night={night} shade={shade} haze={haze} tgtDist={pose.alt * KM} dense={dense} />
      ))}
    </>
  );
};

/** Full-frame globe. `patches[0]` must be the whole-world texture; later patches draw on top, finest last. */
/** fillAlt: altitude band (km) over which the fill grows from a tint to full; big countries need a higher band. */
/** children: extra three.js objects in the same scene (real 3D data that the relief can hide), drawn after the patches.
 * night: 0..1, the map turns to night and each patch's `lights` map glows warm on it (events that really happened at night);
 * 0 (default) is bit-identical to the day look.
 * shade: 0..1, strength of each patch's baked hillshade (`shade` maps from tools/state_tex.py), so relief reads as 3D; 0 (default)
 * is bit-identical to before. Set without any shade map, it throws (run tools/state_tex.py shade <slug>).
 * haze: 0..1, aerial perspective: ground beyond the look-at target fades to a warm dark grey (depth on tilted views, calmer map
 * behind the header chips), with a static dither against H.264 banding; 0 (default) is bit-identical to before.
 * mesh: 'dense' gives relief patches square-celled meshes ~6x denser (DENSE_VERTS); unset keeps the old 360 x 300. */
export const Globe: React.FC<{patches: Patch[]; pose: CamPose; hl: Highlights; dim?: number; night?: number; shade?: number; haze?: number; mesh?: 'dense'; fillAlt?: [number, number]; children?: React.ReactNode}> = ({patches, pose, hl, dim = 1, night = 0, shade = 0, haze = 0, mesh, fillAlt = [450, 1800], children}) => {
  if (shade > 0 && !patches.some((p) => p.shade)) throw new Error('Globe shade: no patch has a shade map; run /usr/bin/python3 tools/state_tex.py shade <slug>');
  // Close in, the lit region fills the whole frame: thin the fill to a tint and let the outline carry it.
  const fillK = 0.22 + 0.78 * Math.min(1, Math.max(0, (pose.alt - fillAlt[0]) / (fillAlt[1] - fillAlt[0])));
  return (
  <ThreeCanvas width={W} height={H} linear flat gl={{antialias: true}} style={{position: 'absolute', inset: 0}}>
    <color attach="background" args={['#050505']} />
    <Scene patches={patches} pose={pose} hl={hl} dim={dim} fillK={fillK} night={night} shade={shade} haze={haze} dense={mesh === 'dense'} />
    {children}
  </ThreeCanvas>
  );
};
