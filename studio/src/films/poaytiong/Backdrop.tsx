import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {StreetScene} from './SceneStreet';
import {RuleScene} from './SceneRule';
import {CompareScene} from './SceneCompare';
import {ReactScene} from './SceneReact';
import {EndScenes} from './SceneEnd';

/** Dark wall of horizontal shutter slats drifting up about 8 px a second under a scrim, so no frame is flat. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`poaytiong backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, #151514 0px, #151514 26px, #0a0a09 26px, #0a0a09 32px)', backgroundPositionY: `${-t * 8}px`, opacity: 0.9}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.S} />
        <StreetScene t={t} a={at.S} b={at.R} />
        <RuleScene t={t} a={at.R} b={at.V} />
        <CompareScene t={t} a={at.V} b={at.P} kind="V" />
        <CompareScene t={t} a={at.P} b={at.X} kind="P" />
        <ReactScene t={t} a={at.X} b={at.Q} />
        <EndScenes t={t} q={at.Q} cr={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
