import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BEATS, Bars} from './shared';

// Today's SilentFilm motion, reproduced 1:1: the transition is picked by line index (whip / rise / zoom),
// enters with an overshoot bezier in 0.3 s, leaves with ease-in cubic in 0.2 s, words fade in one by one.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Trans = 'whip' | 'zoom' | 'cut';
const xf = (t: Trans, k: number, phase: 'in' | 'out') => {
  const d = phase === 'in' ? 1 : -1;
  if (t === 'whip') return `translateX(${d * k * W * 0.9}px) skewX(${-d * 10 * k}deg)`;
  if (t === 'zoom') return `scale(${phase === 'in' ? 1 + 0.3 * k : 1 - 0.2 * k})`;
  return '';
};

const Line: React.FC<{from: number; to: number; tIn: Trans; tOut: Trans; children: React.ReactNode}> = ({from, to, tIn, tOut, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = from * fps;
  const e = to * fps;
  if (frame < s || frame >= e) return null;
  const enter = interpolate(frame, [s, s + 0.3 * fps], [0, 1], {...clamp, easing: Easing.bezier(0.2, 1.3, 0.4, 1)});
  const exit = interpolate(frame, [e - 0.2 * fps, e], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const transform = `${xf(tIn, 1 - enter, 'in')} ${xf(tOut, exit, 'out')}`.trim() || 'none';
  const opacity = Math.min(tIn === 'cut' ? 1 : enter * 1.5, tOut === 'cut' ? 1 : 1 - exit);
  return <AbsoluteFill style={{transform, opacity}}>{children}</AbsoluteFill>;
};

const Words: React.FC<{text: string; hl: string; at: number}> = ({text, hl, at}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {text.split(' ').map((w, i) => {
        const k = interpolate(frame, [(at + i * 0.06) * fps, (at + i * 0.06 + 0.25) * fps], [0, 1], clamp);
        return (
          <span key={i} style={{display: 'inline-block', opacity: k, transform: `translateY(${(1 - k) * 16}px)`, color: w.startsWith(hl) ? BRAND.accent : C.ink, marginRight: '0.28em'}}>{w}</span>
        );
      })}
    </>
  );
};

const Slam: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const kIn = interpolate(frame, [0.05 * fps, 0.35 * fps], [0, 1], clamp);
  const slam = interpolate(frame, [0.55 * fps, 0.72 * fps], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
  return (
    <div style={{position: 'absolute', left: 72, top: 560, width: W - 144}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 70, color: C.ink, opacity: kIn, transform: `translateY(${(1 - kIn) * 20}px)`, letterSpacing: -1}}>Kadar GST, 1 April 2015</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 205, lineHeight: 1, color: BRAND.accent, letterSpacing: -6, marginTop: 10, opacity: slam > 0 ? 1 : 0, transform: `scale(${2.2 - 1.2 * slam})`, transformOrigin: '0 60%'}}>6%</div>
    </div>
  );
};

const body: React.CSSProperties = {position: 'absolute', left: 72, top: 330, width: W - 144, fontFamily: SANS, fontWeight: 700, fontSize: 54, lineHeight: 1.12, letterSpacing: -1};

export const CurrentScene: React.FC = () => {
  const [b1, b2, b3] = BEATS;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Line from={b1.from} to={b1.to} tIn="cut" tOut="whip">
        <Slam />
      </Line>
      <Line from={b2.from} to={b2.to} tIn="whip" tOut="zoom">
        <div style={body}>
          <Words text="1 Jun 2018, kadar GST dijadikan 0%. Tiga bulan kadar kosong." hl="0%" at={b2.from + 0.12} />
        </div>
      </Line>
      <Line from={b3.from} to={b3.to} tIn="zoom" tOut="cut">
        <div style={body}>
          <Words text="1 Sep 2018, SST ganti GST." hl="SST" at={b3.from + 0.12} />
        </div>
        <Bars at={b3.from + 0.5} grow={(k) => Easing.bezier(0.2, 1.3, 0.4, 1)(k)} dur={0.5} stagger={0} top={760} />
      </Line>
      <div style={{position: 'absolute', top: 244, right: 72, opacity: 0.85}}>
        <PaksiLockup height={30} color={C.ink} accent={BRAND.accent} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1500, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid}}>UJIAN GERAK · BUKAN UNTUK SIARAN</div>
      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
