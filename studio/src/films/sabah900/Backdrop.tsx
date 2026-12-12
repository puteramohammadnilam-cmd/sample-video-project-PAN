import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {PromiseScene} from './ScenePromise';
import {GazetteScene} from './SceneGazette';
import {ColumnsScene} from './SceneColumns';
import {CourtScene} from './SceneCourt';
import {WhoScene} from './SceneWho';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

/** Blurred real gazette page under a scrim, drifting about 1 percent a second, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`sabah900 backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('sabah900/pua271_p2.png')} style={{position: 'absolute', left: -120 - t * 6, top: -60 - t * 4, width: 1500, height: 2121, objectFit: 'cover', transform: `scale(${1.04 + 0.01 * t})`, filter: 'blur(10px) brightness(0.6) saturate(0.7)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.78)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.P} />
        <PromiseScene t={t} a={at.P} b={at.W} />
        <GazetteScene t={t} a={at.W} b={at.C} />
        <ColumnsScene t={t} a={at.C} b={at.T} />
        <CourtScene t={t} a={at.T} b={at.WH} />
        <WhoScene t={t} a={at.WH} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
