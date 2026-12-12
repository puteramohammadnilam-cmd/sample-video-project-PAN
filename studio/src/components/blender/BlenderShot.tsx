import React, {createContext, useContext} from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Bridge from Blender to Remotion. tools/blender/{city,terrain}.py with mode `shot:<name>` write
// public/blender/<name>/shot.mp4 plus anchors.json (per-frame screen positions of named 3D points, projected through
// the Blender camera). <BlenderShot> plays the shot; useShotAnchor(name) gives that point at the current frame, so
// pins and labels stay locked to real places while the 3D camera moves. Import the json in the film and pass it in:
//   import kl118 from '../../../public/blender/kl118/anchors.json';
//   <BlenderShot shot="kl118" data={kl118}><Overlay /></BlenderShot>

export type ShotData = {fps: number; width: number; height: number; frames: number; anchors: Record<string, number[][]>};
export type ShotAnchor = {x: number; y: number; visible: boolean};

const ShotContext = createContext<{data: ShotData; rate: number} | null>(null);

/** rate < 1 plays the shot slower (e.g. 0.7 stretches a 6.6 s shot to 9.4 s); anchors follow the same clock. */
export const BlenderShot: React.FC<{shot: string; data: ShotData; rate?: number; children?: React.ReactNode}> = ({shot, data, rate = 1, children}) => (
  <ShotContext.Provider value={{data, rate}}>
    <AbsoluteFill>
      {/* ponytail: the video fills the comp and anchors scale with it; keep shot and comp the same aspect (1080x1920) */}
      <OffthreadVideo src={staticFile(`blender/${shot}/shot.mp4`)} muted playbackRate={rate} style={{width: '100%', height: '100%'}} />
    </AbsoluteFill>
    {children}
  </ShotContext.Provider>
);

/** Screen position (comp pixels, top-left origin) of a named Blender anchor at the current frame. */
export const useShotAnchor = (name: string): ShotAnchor => {
  const ctx = useContext(ShotContext);
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (!ctx) throw new Error('useShotAnchor must be used inside <BlenderShot>');
  const {data, rate} = ctx;
  const track = data.anchors[name];
  if (!track) throw new Error(`BlenderShot: no anchor "${name}" (has: ${Object.keys(data.anchors).join(', ')})`);
  // shot frame shown now: a 30 fps shot in a 60 fps comp holds each frame twice, exactly as the video does
  const [x, y, v] = track[Math.min(data.frames - 1, Math.max(0, Math.floor((frame * rate * data.fps) / fps)))];
  return {x: (x * width) / data.width, y: (y * height) / data.height, visible: v === 1};
};
