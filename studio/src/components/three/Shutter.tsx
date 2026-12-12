import React, {useEffect, useMemo} from 'react';
import {useFrame, useThree} from '@react-three/fiber';
import {CustomBlending, FramebufferTexture, HalfFloatType, NoBlending, OneFactor, PerspectiveCamera, ShaderMaterial, Texture, Vector2, WebGLRenderTarget} from 'three';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
import {CamPose} from './Stage';

// Camera shutter for a ThreeCanvas (opt-in, smooth-3d pass 13 Dis 2026): the scene is drawn `samples` times across the
// frame's exposure, each from the camera pose at that instant, and the pictures are averaged. A fast dive or pan then
// smears a line over the pixels it crossed, the way a film camera would, instead of jumping several pixels per frame.
// Only the camera moves inside the exposure; objects stay where the frame puts them.
// Each sample is drawn to the canvas itself (same MSAA, colour space and tone mapping as a plain render) and copied out,
// so a still camera gives back exactly the plain render. Put <Shutter> anywhere inside the canvas; without it nothing changes.

export type ShutterOpts = {
  /** Camera pose `dt` seconds from this frame's time (negative = earlier). Same function the scene's Rig pose comes from. */
  poseAt: (dt: number) => CamPose;
  fps: number;
  /** Pictures per frame (6 is enough for a 2.4 s dive; cost grows with it). */
  samples?: number;
  /** Exposure as a share of the frame (0.5 = a 180 degree shutter, the film standard). */
  angle?: number;
};

const VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FRAG = /* glsl */ `uniform sampler2D map; uniform float k; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv) * k; }`;

const apply = (camera: PerspectiveCamera, p: CamPose) => {
  camera.fov = p.fov;
  camera.updateProjectionMatrix();
  camera.position.set(...p.pos);
  camera.lookAt(...p.target);
  camera.updateMatrixWorld();
};
const same = (a: CamPose, b: CamPose) => a.fov === b.fov && a.pos.every((v, i) => v === b.pos[i]) && a.target.every((v, i) => v === b.target[i]);

export const Shutter: React.FC<ShutterOpts> = ({poseAt, fps, samples = 6, angle = 0.5}) => {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const [w, h] = [Math.round(size.width * dpr), Math.round(size.height * dpr)];
  const res = useMemo(() => {
    const grab = new FramebufferTexture(w, h);
    const acc = new WebGLRenderTarget(w, h, {type: HalfFloatType, depthBuffer: false}); // 16-bit sums: no banding from adding 6 pictures
    const mat = new ShaderMaterial({uniforms: {map: {value: null as Texture | null}, k: {value: 1}}, vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false});
    return {grab, acc, mat, quad: new FullScreenQuad(mat)};
  }, [w, h]);
  useEffect(
    () => () => {
      res.grab.dispose();
      res.acc.dispose();
      res.mat.dispose();
      res.quad.dispose();
    },
    [res],
  );
  // priority 1: this callback draws the frame, R3F's own render is skipped
  useFrame(() => {
    const n = Math.max(1, Math.round(samples));
    const poses = Array.from({length: n}, (_, i) => poseAt((((i + 0.5) / n - 0.5) * angle) / fps));
    const centre = poseAt(0);
    if (n === 1 || poses.every((p) => same(p, poses[0]))) {
      apply(camera, centre);
      gl.render(scene, camera);
      return;
    }
    const {grab, acc, mat, quad} = res;
    const clear = gl.getClearAlpha();
    gl.setRenderTarget(acc);
    gl.setClearAlpha(0);
    gl.clear(true, false, false);
    gl.setClearAlpha(clear);
    for (const p of poses) {
      apply(camera, p);
      gl.setRenderTarget(null);
      gl.render(scene, camera);
      gl.copyFramebufferToTexture(grab, new Vector2(0, 0));
      gl.setRenderTarget(acc);
      mat.uniforms.map.value = grab;
      mat.uniforms.k.value = 1 / n;
      mat.blending = CustomBlending; // premultiplied sums: colour and alpha both add
      mat.blendSrc = mat.blendDst = mat.blendSrcAlpha = mat.blendDstAlpha = OneFactor;
      gl.autoClear = false; // quad.render goes through renderer.render, which would wipe the sum each time
      quad.render(gl);
      gl.autoClear = true;
    }
    apply(camera, centre); // leave the camera where the frame's labels were projected from
    gl.setRenderTarget(null);
    mat.uniforms.map.value = acc.texture;
    mat.uniforms.k.value = 1;
    mat.blending = NoBlending;
    quad.render(gl);
  }, 1);
  return null;
};
