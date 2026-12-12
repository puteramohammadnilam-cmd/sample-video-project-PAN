// On-screen layers for RADAR "Anwar Salam, Takaichi Jelir Lidah" (23 Nov 2026): two framed footage beats (CNBC-TV18), The Star
// reactions as two equal report rows, Reuters context, sign-off card. Footage always sits in a window, never full-bleed.
import React from 'react';
import {Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {FPS} from '../../../lib/theme';
import {FollowPill} from '../../../components/silent/Follow';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';
import * as T from './timeline';

const DIM = '#4A4944';
const WIN_W = 680;
const WIN_H = 383;
const WIN_Y = 436;
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const SHUTTER = 'bil/sfxn/shutter.mp3';

// frames = source end in COMP frames (60 fps), not the 30 fps file frames
type ClipProps = {t: number; from: number; to: number; clip: string; speed: number; frames: number; clipS: number; still: string; label: string; line: string};

/** One footage beat: window plays the clip once, then holds a freeze frame with its label and a shutter click. */
const Hero: React.FC<ClipProps> = ({t, from, to, clip, speed, frames, clipS, still, label, line}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const frz = T.CLIP_AT + clipS;
  const frozen = s >= frz;
  const flash = frozen ? Math.max(0, 1 - (s - frz) / 0.18) * 0.5 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 396, ...kick, color: AMBER, ...rise(life(s, 0.1, 99, 0.4, 0.01), 8)}}>{T.CHIP}</div>
      <div style={{position: 'absolute', left: X0 + WIN_W - 300, width: 300, top: 396, textAlign: 'right', ...kick, fontWeight: 500, opacity: life(s, 0.1, 99, 0.4, 0.01)}}>{T.CREDIT_VIDEO}</div>
      <div style={{position: 'absolute', left: X0, top: WIN_Y, width: WIN_W, height: WIN_H, overflow: 'hidden', border: `2px solid ${DIM}`, boxSizing: 'border-box', background: '#050505', boxShadow: '0 18px 40px rgba(0,0,0,0.55)'}}>
        {frozen ? (
          <Img src={staticFile(still)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        ) : (
          <Sequence from={Math.round((from + T.CLIP_AT) * FPS)} durationInFrames={Math.round(clipS * FPS)}>
            <OffthreadVideo src={staticFile(clip)} playbackRate={speed} endAt={frames} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        )}
        <div style={{position: 'absolute', inset: 0, background: '#F2F0E8', opacity: flash}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: WIN_Y + WIN_H + 16, width: 800, ...kick, color: AMBER, ...rise(life(s, frz, 99, 0.3, 0.01), 6)}}>{label}</div>
      <div style={{position: 'absolute', left: X0, top: WIN_Y + WIN_H + 66, width: 800, ...said, ...rise(life(s, 0.35, 99, 0.4, 0.01))}}>{line}</div>
      <Sequence from={Math.round((from + frz) * FPS)} durationInFrames={FPS}>
        <Audio src={staticFile(SHUTTER)} volume={0.25} />
      </Sequence>
    </div>
  );
};

export const BeatA: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => (
  <Hero t={t} from={from} to={to} clip="radar/apecsalam/wide.mp4" speed={1} frames={4 * FPS} clipS={T.A_CLIP_S} still="radar/apecsalam/salam.jpg" label={T.A_LABEL} line={T.A_LINE} />
);
export const BeatB: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => (
  <Hero t={t} from={from} to={to} clip="radar/apecsalam/close.mp4" speed={0.5} frames={Math.round((26 / 30) * FPS)} clipS={T.B_CLIP_S} still="radar/apecsalam/tongue.jpg" label={T.B_LABEL} line={T.B_LINE} />
);

const IMG_W = 780;
export const BeatC: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const at = [0.4, 2.1];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, ...kick, color: AMBER, ...rise(life(s, 0.05, 99, 0.4, 0.01), 8)}}>{T.C_KICK}</div>
      <Img src={staticFile('radar/apecsalam/star_head.png')} style={{position: 'absolute', left: X0, top: 450, width: IMG_W, height: Math.round((IMG_W * 362) / 1040), boxShadow: '0 18px 40px rgba(0,0,0,0.55)', opacity: life(s, 0.1, 99, 0.45, 0.01)}} />
      {T.C_ROWS.map((r, i) => (
        <div key={r} style={{position: 'absolute', left: X0, top: 770 + i * 130, width: 800, borderTop: `2px solid ${DIM}`, paddingTop: 14, ...said, ...rise(life(s, at[i], 99, 0.4, 0.01))}}>
          {r}
        </div>
      ))}
    </div>
  );
};

export const BeatD: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const at = [0.35, 3.0, 5.2];
  const fs = 38;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, ...kick, color: AMBER, ...rise(life(s, 0.05, 99, 0.4, 0.01), 8)}}>{T.D_KICK}</div>
      <div style={{position: 'absolute', left: X0, top: 446, width: 420, height: 236, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,0.55)', opacity: life(s, 0.1, 99, 0.45, 0.01)}}>
        <Img src={staticFile('radar/apecsalam/reuters.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <div style={{position: 'absolute', left: 10, bottom: 10, padding: '4px 10px', background: 'rgba(5,5,5,0.78)', ...kick, fontSize: 22, color: INK}}>{T.D_CHIP}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 704, width: 820, display: 'flex', flexDirection: 'column', gap: 18}}>
        {T.D_LINES.map((l, i) => (
          <div key={l} style={{...said, fontSize: fs, textWrap: 'wrap', ...rise(life(s, at[i], 99, 0.4, 0.01))}}>
            {l}
          </div>
        ))}
        <div style={{...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, opacity: life(s, at[2] + 0.3, 99, 0.4, 0.01)}}>{T.D_SRC}</div>
      </div>
    </div>
  );
};

// ---------- sign-off ----------
const K_AT = 0.25;
const FOLLOW_AT = K_AT + readS(wordsOf(T.SIGN)) - 0.9;
export const SIGN_S = Math.round((FOLLOW_AT + 3.3) * 20) / 20;
export const STATUS_SRC = T.KNOWN_SRC;

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T0 = t - from;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 640, width: 780, ...said, fontSize: 56, ...rise(life(T0, K_AT, 99, 0.5, 0.01))}}>{amber(T.SIGN)}</div>
        <div style={{position: 'absolute', left: X0, top: 900, width: 800, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, ...rise(life(T0, 0.6, 99, 0.5, 0.01), 6)}}>{T.SIGN_SRC}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
