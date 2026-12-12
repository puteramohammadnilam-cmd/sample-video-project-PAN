import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {ResultScene} from './SceneResult';
import {RecordScene} from './SceneRecord';
import {DocScene} from './SceneDoc';
import {LawScene} from './SceneLaw';
import {BoardScene} from './SceneBoard';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

/** Blurred real page (Bersama's Johor statement) under a scrim, drifting about 1 percent a second, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`bersama backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('bersama/plate.jpg')} style={{position: 'absolute', left: -120 - t * 6, top: -60, width: 1500, height: 2120, objectFit: 'cover', transform: `scale(${1.04 + 0.01 * t})`, filter: 'blur(10px) brightness(0.6) saturate(0.7)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.78)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.R} />
        <ResultScene t={t} a={at.R} b={at.B} />
        <RecordScene t={t} a={at.B} b={at.D} />
        <DocScene t={t} a={at.D} b={at.A} />
        <LawScene t={t} a={at.A} b={at.RB} />
        <BoardScene t={t} a={at.RB} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
