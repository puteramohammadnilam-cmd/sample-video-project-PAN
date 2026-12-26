// Style lab (26 Dis 2026): three guest styles on one fixed PAKSI frame. Style tests only, not posts.
// Fixed in every demo: logo spot, headline spot and type, the amber line (opens, underlines the headline, closes), source chip, end card.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {BRAND, C} from '../../lib/theme';
import {PaksiLockup} from '../../components/PaksiLogo';
import {HANDLE} from '../../components/silent/Follow';

export const AMBER = BRAND.accent;
export const LAB_FPS = 30;
export const OUTRO_S = 1.6;
export const X0 = 72;
const LINE_Y = 960; // where the amber line opens and closes
const HEAD_TOP = 222;
const UNDER_Y = 404;
const HEAD_LINE_W = 220;

export const useT = () => useCurrentFrame() / useVideoConfig().fps;
/** 0..1..0 over [a, b]. */
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.25) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
/** Fixed random number 0..1 for a seed. */
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const hot = (s: string) => <span style={{color: AMBER}}>{s}</span>;

export type Head = {at: number; end: number; lines: [React.ReactNode, React.ReactNode?]};
export type Source = {at: number; end: number; text: string; label?: string};
export type Cue = {at: number; sfx: string; vol: number};

export const LabFrame: React.FC<{dur: number; heads: Head[]; sources: Source[]; cues: Cue[]; children: React.ReactNode}> = ({dur, heads, sources, cues, children}) => {
  const t = useT();
  const {fps} = useVideoConfig();
  const out = dur - OUTRO_S;
  const grow = prog(t, 0, 0.45, ARRIVE);
  const toHead = prog(t, 0.45, 0.95, CAMERA);
  const toEnd = prog(t, out - 0.1, out + 0.4, CAMERA);
  const y = LINE_Y + (UNDER_Y - LINE_Y) * toHead + (LINE_Y + 90 - UNDER_Y) * toEnd;
  const w = grow * (1080 - (1080 - HEAD_LINE_W) * toHead) + (420 - HEAD_LINE_W) * toEnd;
  const x = X0 * toHead + (330 - X0) * toEnd;
  const black = prog(t, out - 0.1, out + 0.3, CAMERA);
  const logo = prog(t, out + 0.2, out + 0.6, ARRIVE);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 520, background: 'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.94) 74%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: X0, top: 140}}>
        <PaksiLockup height={56} accent={AMBER} />
      </div>
      {heads.map((h, i) => {
        const k = i === 0 ? prog(t, 0.1, 0.4, ARRIVE) * (1 - prog(t, h.end - 0.2, h.end, LEAVE)) : life(t, h.at, h.end, 0.35, 0.2);
        return k > 0 ? (
          <div key={i} style={{position: 'absolute', left: X0, top: HEAD_TOP, width: 940, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1.1, letterSpacing: -1.6, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
            <div style={{whiteSpace: 'nowrap'}}>{h.lines[0]}</div>
            <div style={{whiteSpace: 'nowrap'}}>{h.lines[1]}</div>
          </div>
        ) : null;
      })}
      {sources.map((s, i) => {
        const k = life(t, s.at, s.end, 0.3, 0.2);
        return k > 0 ? (
          <div key={i} style={{position: 'absolute', left: X0, top: 1506, maxWidth: 830, background: 'rgba(5,5,5,0.88)', padding: '8px 14px', fontFamily: MONO, fontWeight: 500, fontSize: 25, lineHeight: 1.3, color: '#D8D6CE', opacity: k}}>
            {s.label ?? 'SUMBER'}: {s.text}
          </div>
        ) : null;
      })}
      <AbsoluteFill style={{background: C.bg, opacity: black}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: LINE_Y - 110, display: 'flex', justifyContent: 'center', opacity: logo, transform: `translateY(${(1 - logo) * 20}px)`}}>
        <PaksiLockup height={150} accent={AMBER} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: LINE_Y + 124, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 44, color: C.ink, opacity: logo}}>{HANDLE}</div>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: 10, background: AMBER}} />
      {[...cues, {at: out, sfx: 'g_pin_latch', vol: 0.3}].map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)} layout="none">
          <Audio src={staticFile(`shared/sfxkit/${c.sfx}.wav`)} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
