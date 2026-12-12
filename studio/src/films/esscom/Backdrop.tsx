import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {Chapter1, Chapter2, Chapter3, Chapter5, ChapterStrip, CloseScene, EndScene, HookScene, KnownScene} from './Scenes';
import {CourtStage} from './Court3D';
import {PHOTO} from './data';

// FOKUS esscom (v2): the backdrop draws every beat over a dim, blurred plate of the Tawau court that drifts all the time
// (about 1.5% of the width a second, so no frame is static), darker under the 3D chapter. Order (v3, story in time order): H, chapters 1 to 5, chapter 5 = A B C (3D take), K, Q, CR.
// Hero sound outside the core kit: umrah/sfx/stamp_hard.mp3 on the BELUM DIBUKTIKAN stamp (A + 4.0 s); the last two posts used
// kit sounds only (tactical 173, stealth 172).
const IDS = ['H', 'C1', 'C2', 'C3', 'C5', 'A', 'B', 'C', 'K', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];
const HERO_SFX = {file: 'umrah/sfx/stamp_hard.mp3', at: 4.0, vol: 0.5};

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Esscom backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const court = prog(t, at.A - 0.3, at.A + 0.6) * (1 - prog(t, at.K - 0.3, at.K + 0.4));
  const x = -900 - 380 * Math.sin(t * 0.045);
  const sc = 1.04 + 0.025 * Math.sin(t * 0.07);
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile(PHOTO.file)} style={{position: 'absolute', left: x, top: 0, width: 2880, height: 1920, objectFit: 'cover', transformOrigin: '50% 40%', transform: `scale(${sc})`, filter: 'blur(9px) brightness(0.7)', opacity: 0.34 - 0.24 * court}} />
        <AbsoluteFill style={{background: 'rgba(5,5,5,0.3)'}} />
      </AbsoluteFill>
      <HookScene t={t} a={at.H} b={at.C1} />
      <Chapter1 t={t} a={at.C1} b={at.C2} />
      <Chapter2 t={t} a={at.C2} b={at.C3} />
      <Chapter3 t={t} a={at.C3} b={at.C5} />
      <Chapter5 t={t} a={at.C5} b={at.A} />
      <CourtStage />
      <KnownScene t={t} a={at.K} b={at.Q} />
      <CloseScene t={t} a={at.Q} b={at.CR} />
      <EndScene t={t} a={at.CR} b={at.CR + 10} />
      <ChapterStrip t={t} starts={[at.C1, at.C2, at.C3, at.C5, at.A]} end={at.K} />
      <Sequence from={Math.round((at.A + HERO_SFX.at) * fps)} durationInFrames={Math.round(2.5 * fps)} layout="none">
        <Audio src={staticFile(HERO_SFX.file)} volume={HERO_SFX.vol} />
      </Sequence>
    </AbsoluteFill>
  );
};
