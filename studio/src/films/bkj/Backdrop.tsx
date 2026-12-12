import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {ClipScene} from './SceneClip';
import {RiverScene} from './SceneRiver';
import {PeopleScene} from './ScenePeople';
import {SearchScene} from './SceneSearch';
import {BoardsScene} from './SceneBoards';
import {EnvelopeScene} from './SceneEnvelope';
import {CloseScene} from './SceneClose';

/** Blurred plate under a scrim, drifting about 1 percent a second, so no frame is a flat black screen. */
const Plate: React.FC<{src: string; o: number; t: number; t0: number}> = ({src, o, t, t0}) =>
  o <= 0 ? null : (
    <AbsoluteFill style={{opacity: o, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: -60 - (t - t0) * 6, top: -60, width: 1200, height: 2040, objectFit: 'cover', transform: `scale(${1.04 + 0.01 * (t - t0)})`, filter: 'blur(8px) brightness(0.7) saturate(0.85)'}} />
    </AbsoluteFill>
  );

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`BKJ backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);
  const toDesk = prog(t, at.SR - 0.4, at.SR + 0.4); // city plate to desk plate for the lookup chapter
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <Plate src="bkj/gen/city.png" o={1 - toDesk} t={t} t0={0} />
      <Plate src="bkj/gen/desk.png" o={toDesk} t={t} t0={at.SR} />
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.78)'}} />
      <AbsoluteFill style={{opacity: 1 - dim}}>
        <HookScene t={t} a={at.H} b={at.CL} />
        <ClipScene t={t} a={at.CL} b={at.RV} />
        <RiverScene t={t} a={at.RV} b={at.PP} />
        <PeopleScene t={t} a={at.PP} b={at.SR} />
        <SearchScene t={t} a={at.SR} b={at.BD1} />
        <BoardsScene t={t} a={at.BD1} b={at.EN} />
        <EnvelopeScene t={t} a={at.EN} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR + 0.3} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
