import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {BudgetScene} from './SceneBudget';
import {WhoScene} from './SceneWho';
import {MapScene} from './SceneMap';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`bpahang backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('bpahang/kuantan.jpg')} style={{position: 'absolute', left: -200 - t * 5, top: -60, width: 1500, height: 1509, transform: `scale(${1.04 + 0.004 * t})`, filter: 'blur(9px) brightness(0.55) saturate(0.8)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.8)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.BG} />
        <BudgetScene t={t} a={at.BG} b={at.WH} />
        <WhoScene t={t} a={at.WH} b={at.MAP} />
        <MapScene t={t} a={at.MAP} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
