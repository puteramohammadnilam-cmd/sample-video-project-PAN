import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Karaoke, Sub} from '../clip/Karaoke';
import {ACCENT, Brackets, clamp, ease} from './hud';

/** One piece of footage: file in public/, start inside that file, length, and where it sits in the full speech (x6WwKWo0Lr8). */
export type Seg = {file: string; src: number; dur: number; tc: number; zoom?: {s: number; ox: string; oy: string}}; // zoom: crop into part of the frame

const SCR = {x: 72, y: 720, w: W - 144, h: Math.round(((W - 144) * 9) / 16)} as const;
const SUB_Y = SCR.y + SCR.h + 36;
const tcode = (s: number) => [Math.floor(s / 3600), Math.floor(s / 60) % 60, Math.floor(s) % 60, Math.floor((s % 1) * 25)].map((n) => String(n).padStart(2, '0')).join(':');

/** Official footage on a floating glass screen: 3D tilt that settles, reflection on the lab floor, HUD, source timecode, karaoke subtitles. */
/** audio: one continuous track for multi-shot segments of the same take (videos are then muted, and cuts get no flash). */
export const FloatScreen: React.FC<{id: string; segs: Seg[]; chunks: Sub[][]; label?: string; credit?: string; audio?: string; tag?: string}> = ({id, segs, chunks, label = 'Rakaman · Dewan Rakyat · 9 Okt 2026', credit = 'Video: saluran YouTube rasmi Anwar Ibrahim', audio, tag = 'KLIP RASMI'}) => {
  const {frame, fps, at, end} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(frame, at(id), at(id, 0.7));
  const drift = interpolate(frame, [at(id), end(id)], [0, 1], clamp);
  const starts = segs.map((_, i) => segs.slice(0, i).reduce((a, s) => a + s.dur, 0));
  const cur = Math.max(0, starts.filter((s) => t >= s).length - 1);
  const flash = audio ? 0 : Math.max(0, ...starts.slice(1).map((c) => interpolate(t, [c - 0.02, c, c + 0.1], [0, 0.55, 0], clamp)));
  const glare = ((t * 0.45) % 1.9) - 0.5;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: SCR.x, top: SCR.y - 46, display: 'flex', alignItems: 'center', gap: 12, opacity: k, fontFamily: MONO, fontSize: 19, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>
        <div style={{width: 12, height: 12, borderRadius: 6, background: ACCENT, opacity: Math.floor(t * 2) % 2 ? 0.25 : 1}} />
        {label}
      </div>
      <div style={{position: 'absolute', left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, perspective: 2200}}>
        <div
          style={{
            position: 'absolute', inset: 0, opacity: k,
            transform: `rotateX(${3 + 14 * (1 - k)}deg) rotateY(${-6 + 5 * drift - 32 * (1 - k)}deg) scale(${0.86 + 0.14 * k})`,
            WebkitBoxReflect: 'below 12px linear-gradient(transparent 74%, rgba(255,255,255,0.2))',
          }}
        >
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#000', border: `3px solid ${ACCENT}`, boxShadow: '0 0 70px rgba(255,176,0,0.3)'}}>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.04 * drift})`}}>
              {segs.map((sg, i) => (
                <Sequence key={i} from={Math.round(at(id, starts[i]))} durationInFrames={Math.round(sg.dur * fps)} layout="none">
                  <OffthreadVideo src={staticFile(sg.file)} muted={Boolean(audio)} trimBefore={Math.round(sg.src * fps)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: sg.zoom ? `scale(${sg.zoom.s})` : undefined, transformOrigin: sg.zoom ? `${sg.zoom.ox} ${sg.zoom.oy}` : undefined}} />
                </Sequence>
              ))}
            </div>
            <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 2px, transparent 2px 4px)'}} />
            <div style={{position: 'absolute', top: 0, bottom: 0, width: '38%', left: `${glare * 100}%`, background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.1), transparent)'}} />
            <Brackets x={18} y={18} w={SCR.w - 42} h={SCR.h - 42} size={34} />
            <div style={{position: 'absolute', right: 36, top: 32, fontFamily: MONO, fontSize: 19, color: C.ink, background: 'rgba(0,0,0,0.6)', padding: '3px 10px', letterSpacing: 1}}>{tcode(segs[cur].tc + Math.max(0, t - starts[cur]))}</div>
            <div style={{position: 'absolute', left: 36, bottom: 30, fontFamily: MONO, fontSize: 16, color: ACCENT, background: 'rgba(0,0,0,0.6)', padding: '3px 10px', letterSpacing: 1.5}}>{tag}</div>
            <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', right: SCR.x, top: SCR.y + SCR.h + 8, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: k}}>{credit}</div>
      {audio ? (
        <Sequence from={Math.round(at(id))} layout="none">
          <Audio src={staticFile(audio)} />
        </Sequence>
      ) : null}
      <Karaoke t={t} chunks={chunks} x={SCR.x} y={SUB_Y} w={SCR.w} />
    </AbsoluteFill>
  );
};

export const Chip: React.FC<{k: number; top: number; text: string; outline?: boolean}> = ({k, top, text, outline}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 72, top, transform: `scale(${k})`, transformOrigin: '0 50%', background: outline ? C.bg : ACCENT, color: outline ? ACCENT : C.bg, border: outline ? `4px solid ${ACCENT}` : 'none', fontFamily: outline ? MONO : SANS, fontWeight: outline ? 500 : 800, fontSize: outline ? 30 : 40, letterSpacing: outline ? 3 : 0, padding: '4px 16px'}}>{text}</div>
  ) : null;

export const BigNum: React.FC<{k: number; top: number; text: string; size: number}> = ({k, top, text, size}) =>
  k > 0 ? <div style={{position: 'absolute', left: 72, top, transform: `scale(${1.8 - 0.8 * k})`, transformOrigin: '0 60%', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color: ACCENT, letterSpacing: -5}}>{text}</div> : null;
