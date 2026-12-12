import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {IDS, LineId} from './data';
import {HookScene} from './SceneHook';
import {MalaysiaScene, ReportScene} from './SceneNumbers';
import {EvidenceScene} from './SceneEvidence';
import {OrderScene} from './SceneOrder';
import {CloseScene, CreditsScene} from './SceneClose';

/** The UN brief and the Act's pages, blurred under a 0.82 scrim and drifting, so no frame is flat black. */
const PAGES = ['wanita/brief_cover.png', 'wanita/akta521_p11.png', 'wanita/brief_key.png'];
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`wanita backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {PAGES.map((f, i) => (
          <Img key={f} src={staticFile(f)} style={{position: 'absolute', left: -180 + i * 420 - t * 4, top: -200 + i * 260 - t * 3, width: 1100, height: 1556, objectFit: 'cover', transform: `rotate(${-4 + i * 4}deg) scale(${1.02 + 0.006 * t})`, filter: 'blur(10px) brightness(0.55)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.82)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.U} />
        <ReportScene t={t} a={at.U} b={at.M} />
        <MalaysiaScene t={t} a={at.M} b={at.E} />
        <EvidenceScene t={t} a={at.E} b={at.O} />
        <OrderScene t={t} a={at.O} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR} />
        <CreditsScene t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
