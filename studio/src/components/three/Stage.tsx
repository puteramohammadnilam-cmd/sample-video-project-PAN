import React, {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import {PMREMGenerator, PerspectiveCamera, Vector3} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export type V3 = [number, number, number];
export type CamPose = {pos: V3; target: V3; fov: number};

/** Image-based lighting so metal and glass read properly (no HDR file needed). */
export const Env: React.FC = () => {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    const pm = new PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pm.dispose();
    };
  }, [gl, scene]);
  return null;
};

/** Puts the R3F camera at a pose during render, so the canvas and the HTML labels (via projector) always agree. */
export const Rig: React.FC<{pose: CamPose}> = ({pose}) => {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  camera.fov = pose.fov;
  camera.updateProjectionMatrix();
  camera.position.set(...pose.pos);
  camera.lookAt(...pose.target);
  camera.updateMatrixWorld();
  return null;
};

/** World point -> pixel on the 1080x1920 frame, for a canvas of size w x h placed at y = top. */
export const projector = (pose: CamPose, w: number, h: number, top: number) => {
  const cam = new PerspectiveCamera(pose.fov, w / h, 0.1, 200);
  cam.position.set(...pose.pos);
  cam.lookAt(...pose.target);
  cam.updateMatrixWorld();
  return (p: V3) => {
    const v = new Vector3(...p).project(cam);
    return {x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h + top, behind: v.z > 1};
  };
};
