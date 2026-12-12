import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {PaksiLockup} from '../../components/PaksiLogo';
import {KitJob, kitSound, sfxFile} from '../../lib/sfxKit';
import {CAMERA, prog} from '../../lib/motion';
import {amber, ink, label} from './airperakv2/Layout';
import {
  Opening,
  Announcement,
  Muda,
  Demand,
  Perak,
  Treatment,
  Districts,
  Filing,
  Answer,
  Closing,
} from './airperakv3/Journey';

const frames = (s: number) => Math.round(s * FPS);
const kit = {style: 'stealth', seed: 294} as const;
const duration = 71.5;
const chapters: [number, React.FC<{t: number}>, string][] = [
  [0, Opening, ''],
  [5.6, Announcement, '12 DIS 2026'],
  [10.6, Muda, 'SUMBER UTAMA'],
  [17.6, Demand, 'PULAU PINANG'],
  [26.2, Perak, 'PERAK'],
  [31.8, Treatment, 'BEKALAN AIR'],
  [43.8, Districts, 'PULAU PINANG'],
  [49.6, Filing, '12 NOV 2026'],
  [57.8, Answer, '12 DIS 2026'],
  [64.9, Closing, 'SUNGAI PERAK'],
];
const cues: [number, KitJob, number][] = [
  [0.5, 'hit', 0.23],
  [2.7, 'dive', 0.14],
  [10.6, 'dive', 0.22],
  [13.9, 'pin', 0.16],
  [17.6, 'cut', 0.21],
  [19.35, 'tick', 0.27],
  [21.45, 'tick', 0.27],
  [21.7, 'pin', 0.18],
  [25.55, 'dive', 0.22],
  [27.05, 'pin', 0.21],
  [31.55, 'dive', 0.16],
  [35.8, 'tick', 0.18],
  [39.8, 'pin', 0.15],
  [43.2, 'dive', 0.19],
  [44.65, 'pin', 0.21],
  [49.6, 'cut', 0.27],
  [50.25, 'tick', 0.24],
  [53.88, 'hit', 0.18],
  [64.9, 'cut', 0.15],
  [65.3, 'type', 0.16],
];

const Chapter: React.FC<{index: number}> = ({index}) => {
  const t = useCurrentFrame() / FPS;
  const [, Scene, section] = chapters[index];
  // A circular match cut opens from the projected water level to the river.
  // The second pullback starts over the houses, without locating a real pipe.
  const toRiver = Scene === Demand,
    toMap = Scene === Treatment;
  const next = chapters[index + 1];
  const r = (next?.[0] ?? duration) - chapters[index][0] - t;
  const transition = toRiver || toMap;
  const wipe = prog(0.5 - r, 0, 0.5, CAMERA);
  const textOpacity = transition ? prog(r, 0.5, 0.64, CAMERA) : 1;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Retire each line as a whole before the iris crosses it. */}
      <AbsoluteFill style={{'--copy': textOpacity} as React.CSSProperties}>
        <Scene t={t} />
      </AbsoluteFill>
      {transition && wipe > 0 && (
        <AbsoluteFill
          style={
            {
              clipPath: `circle(${wipe * 1660}px at ${toRiver ? '760px 603px' : '540px 845px'})`,
              background: '#050505',
              '--copy': prog(wipe, 0.9, 1),
            } as React.CSSProperties
          }
        >
          {toRiver ? <Perak t={0} /> : <Districts t={0} />}
        </AbsoluteFill>
      )}
      <div
        style={{
          position: 'absolute',
          top: section ? 230 : 300,
          left: 88,
          width: 896,
          display: 'flex',
          gap: 18,
          alignItems: 'center',
          textShadow: '0 2px 8px black',
        }}
      >
        <PaksiLockup height={39} color={ink} accent={amber} />
        {section && (
          <>
            <span style={{...label, color: amber}}>FOKUS</span>
            <div style={{flex: 1}} />
            <span style={{...label, opacity: transition ? Math.max(textOpacity, prog(wipe, 0.9, 1)) : 1}}>
              {transition && wipe > 0.5 ? next[2] : section}
            </span>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
const Film: React.FC<{noMusic?: boolean}> = () => (
  <AbsoluteFill style={{background: '#050505', fontFamily: SANS, color: ink}}>
    {chapters.map(([at], i) => (
      <Sequence
        key={at}
        from={frames(at)}
        durationInFrames={frames(chapters[i + 1]?.[0] ?? duration) - frames(at)}
      >
        <Chapter index={i} />
      </Sequence>
    ))}
    {cues.map(([at, job, volume]) => (
      <Sequence key={at} from={frames(at)}>
        <Audio src={staticFile(sfxFile(kitSound(job, kit), ''))} volume={volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
export const FokusAirPerakV3 = Object.assign(Film, {dur: duration});
