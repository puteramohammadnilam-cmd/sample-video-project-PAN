import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, Freeze} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Karaoke, Sub} from '../../components/clip/Karaoke';

const ACCENT = BRAND.accent;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pop = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});

export type Segment = {src: number; dur: number}; // seconds within the clip file, played back to back (jump cuts)

const CARD = {x: 72, y: 720, w: W - 144, h: Math.round(((W - 144) * 9) / 16)} as const;
const SUB_Y = CARD.y + CARD.h + 40;

/** Official broadcast footage in an amber frame, with karaoke subtitles under it. */
export const Broadcast: React.FC<{id: string; file: string; segments: Segment[]; chunks: Sub[][]; label: string; credit: string}> = ({id, file, segments, chunks, label, credit}) => {
  const {frame, fps, at, end} = useBeat();
  const t = (frame - at(id)) / fps;
  const enter = interpolate(frame, [at(id), at(id, 0.35)], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const push = 1 + 0.03 * interpolate(frame, [at(id), end(id)], [0, 1], clamp);
  let offset = 0;
  const cuts: number[] = [];
  const videos = segments.map((sg, i) => {
    const from = Math.round(at(id, offset));
    if (i > 0) cuts.push(offset);
    offset += sg.dur;
    return (
      <Sequence key={i} from={from} durationInFrames={Math.round(sg.dur * fps)} layout="none">
        <OffthreadVideo src={staticFile(file)} trimBefore={Math.round(sg.src * fps)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    );
  });
  // Hold the clip's last frame through any tail on the beat, so the card never drops to black.
  const last = segments[segments.length - 1];
  const tailFrom = Math.round(at(id, offset));
  const hold = end(id) > tailFrom ? (
    <Sequence from={tailFrom} layout="none">
      <Freeze frame={Math.round(last.dur * fps) - 1}>
        <OffthreadVideo muted src={staticFile(file)} trimBefore={Math.round(last.src * fps)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      </Freeze>
    </Sequence>
  ) : null;
  const flash = Math.max(0, ...cuts.map((c) => interpolate(t, [c - 0.02, c, c + 0.08], [0, 0.6, 0], clamp)));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y - 46, display: 'flex', alignItems: 'center', gap: 12, opacity: enter}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: ACCENT}} />
        <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>{label}</div>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, overflow: 'hidden', border: `4px solid ${ACCENT}`, background: '#000', transform: `scale(${0.92 + 0.08 * enter})`, opacity: enter, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`}}>{videos}{hold}</div>
        <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
      </div>
      <div style={{position: 'absolute', right: CARD.x, top: CARD.y + CARD.h + 8, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: enter}}>{credit}</div>
      <Karaoke t={t} chunks={chunks} x={CARD.x} y={SUB_Y} w={CARD.w} />
    </AbsoluteFill>
  );
};

const Kicker: React.FC<{text: string; o: number}> = ({text, o}) => (
  <div style={{position: 'absolute', left: 72, top: 330, opacity: o, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid, textTransform: 'uppercase'}}>{text}</div>
);

// ---------- L01: "...sehingga 1,600 ringgit kepada kira-kira 5 juta orang pembayar cukai" ----------
export const RM1600_AT = 3.44;
export const FIVE_JUTA_AT = 8.52;
const CHUNKS_1600: Sub[][] = [
  [['…lebihan', 0.1], ['pendapatan', 0.92], ['boleh', 1.78], ['guna', 2.08]],
  [['sehingga', 2.9], ['1,600', RM1600_AT, true], ['ringgit', 5.08]],
  [['kepada', 5.82], ['kira-kira', 6.82], ['5', FIVE_JUTA_AT, true], ['juta', 9.12, true]],
  [['orang', 9.9], ['pembayar', 10.2], ['cukai.', 10.84]],
];

export const Clip1600: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const big = pop(frame, at(id, RM1600_AT), at(id, RM1600_AT) + 0.25 * fps);
  const chip = pop(frame, at(id, FIVE_JUTA_AT), at(id, FIVE_JUTA_AT) + 0.25 * fps);
  return (
    <AbsoluteFill>
      <Kicker text="Belanjawan 2027 · cukai pendapatan" o={interpolate(frame, [at(id, 0.1), at(id, 0.5)], [0, 1], clamp)} />
      {big > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 372, transform: `scale(${1.8 - 0.8 * big})`, transformOrigin: '0 60%', display: 'flex', alignItems: 'baseline', gap: 22}}>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.ink}}>sehingga</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, lineHeight: 1, color: ACCENT, letterSpacing: -6}}>RM1,600</div>
        </div>
      ) : null}
      {chip > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 590, transform: `scale(${chip})`, transformOrigin: '0 50%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '4px 16px'}}>kira-kira 5 juta pembayar cukai</div>
      ) : null}
      <Broadcast id={id} file="cukai/clips/pm_rm1600.mp4" segments={[{src: 0, dur: 11.5}]} chunks={CHUNKS_1600} label="Rakaman · Dewan Rakyat · 9 Okt 2026" credit="Video: saluran YouTube rasmi Anwar Ibrahim" />
    </AbsoluteFill>
  );
};

// ---------- L03: relief announcement, jump cut over the pause after "2010" ----------
const CUT_A = 5.9; // seconds of segment A
const B_SRC = 7.4; // segment B starts here in the clip file
const b = (srcT: number) => +(CUT_A + srcT - B_SRC).toFixed(2); // clip-file time in segment B -> line time
export const RELIEF_CUT_AT = CUT_A;
export const RELIEF_12K_AT = b(10.52);
export const RELIEF_2010_AT = 4.66;
const CHUNKS_RELIEF: Sub[][] = [
  [['Had', 0.24], ['pelepasan', 0.5], ['cukai', 1.22], ['individu', 1.64]],
  [['yang', 2.56], ['tidak', 3.22], ['disemak', 3.54], ['sejak', 4.18], ['2010,', RELIEF_2010_AT, true]],
  [['dinaikkan', b(7.58)], ['daripada', b(8.58)], ['9,000', b(8.94)], ['ringgit', b(9.84)]],
  [['kepada', b(10.2)], ['12,000', RELIEF_12K_AT, true], ['ringgit.', b(11.96)]],
];

export const ClipRelief: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const chip = pop(frame, at(id, RELIEF_2010_AT), at(id, RELIEF_2010_AT) + 0.25 * fps);
  const big = pop(frame, at(id, RELIEF_12K_AT), at(id, RELIEF_12K_AT) + 0.25 * fps);
  return (
    <AbsoluteFill>
      <Kicker text="Pertama · pelepasan cukai individu" o={interpolate(frame, [at(id, 0.1), at(id, 0.5)], [0, 1], clamp)} />
      {chip > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 380, transform: `scale(${chip})`, transformOrigin: '0 50%', border: `4px solid ${ACCENT}`, color: ACCENT, fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 3, padding: '6px 16px', background: C.bg}}>TIDAK DISEMAK SEJAK 2010</div>
      ) : null}
      {big > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 470, transform: `scale(${1.6 - 0.6 * big})`, transformOrigin: '0 60%', display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.mid}}>
            RM9,000
            <div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 8, background: ACCENT}} />
          </div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink}}>→</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 1, color: ACCENT, letterSpacing: -3}}>RM12,000</div>
        </div>
      ) : null}
      <Broadcast id={id} file="cukai/clips/pm_relief.mp4" segments={[{src: 0, dur: CUT_A}, {src: B_SRC, dur: 5.7}]} chunks={CHUNKS_RELIEF} label="Rakaman · Dewan Rakyat · 9 Okt 2026" credit="Video: saluran YouTube rasmi Anwar Ibrahim" />
    </AbsoluteFill>
  );
};
