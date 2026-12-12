import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {ANWAR_A, CLIP_A, CLIP_G, GOV, IDS, LineId, MAP} from './data';
import {HookScene} from './SceneHook';
import {RailScene} from './SceneRail';
import {ClipScene} from './SceneClip';
import {RoutesScene} from './SceneRoutes';
import {DepotScene} from './SceneDepot';
import {CriticsScene} from './SceneCritics';
import {CloseScene} from './SceneClose';
import {CreditsScene} from './SceneCredits';

/** The region map, blurred under a 0.8 scrim and drifting about 1 percent a second, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`myanmarfokus backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile(MAP.file)} style={{position: 'absolute', left: -700 - t * 5, top: -80 - t * 3, width: 3600, height: 1934, transform: `scale(${1.02 + 0.008 * t})`, filter: 'blur(12px) brightness(0.55) saturate(0.6)'}} />
        <Img src={staticFile(MAP.file)} style={{position: 'absolute', left: -1500 + t * 4, top: 1000 - t * 2, width: 3600, height: 1934, transform: 'scaleX(-1)', filter: 'blur(14px) brightness(0.4) saturate(0.6)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.8)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.T} />
        <RailScene t={t} a={at.T} b={at.A} />
        <ClipScene t={t} a={at.A} b={at.R} clip={CLIP_A} src={ANWAR_A.src} plate={{file: 'myanmarfokus/fmt_turkey.png', ratio: 1.6, w: 470, cap: 'LAPORAN FMT, 24 NOV'}} />
        <RoutesScene t={t} a={at.R} b={at.D} />
        <DepotScene t={t} a={at.D} b={at.C} />
        <CriticsScene t={t} a={at.C} b={at.G} />
        <ClipScene t={t} a={at.G} b={at.Q} clip={CLIP_G} src={ANWAR_A.src} plate={{file: GOV.photo, ratio: 1.6, w: 440, cap: GOV.photoCap, credit: GOV.photoCredit}} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
