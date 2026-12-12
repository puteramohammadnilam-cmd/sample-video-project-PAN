import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Official Dewan Rakyat stream, 3 Mac 2026, Prime Minister's Question Time (Parlimen Malaysia, yilNlmQtFDs).
// Clip A starts at "prematur": the word just before it is unclear (heard as "juga"/"ikut"/"agak"), so it is left out.
// Cuts sit in silences; words re-timed on the final files. Zoom keeps the broadcaster watermark and nameplates out.
const LABEL = 'Dewan Rakyat · 3 Mac 2026';
const CREDIT = 'Video: saluran YouTube rasmi Parlimen Malaysia';
const ZOOM = {s: 1.5, ox: '60%', oy: '15%'};

// ---------- L01: "premature, too early … the AG-led probe will be done this week" ----------
export const MINGGU_AT = 8.42;
const A_SUBS: Sub[][] = [
  [['prematur,', 0.16, true], ['terlalu', 1.06, true], ['awal', 1.3, true]],
  [['kerana', 2.25], ['pertama', 2.48], ['siasatan', 3.0], ['yang', 3.98], ['diketuai', 4.78], ['oleh', 5.22], ['Peguam', 5.44], ['Negara', 5.88]],
  [['itu', 6.2], ['akan', 6.56], ['siap', 7.94, true], ['minggu', MINGGU_AT, true], ['ini.', 8.68, true]],
];
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const now = pop(t, MINGGU_AT + 0.3, MINGGU_AT + 0.55);
  return (
    <AbsoluteFill>
      <Kicker text="Waktu Pertanyaan Perdana Menteri" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Anwar, mengenai cadangan RCI:" />
      {now > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 455, opacity: Math.min(1, now * 1.5), transform: `scale(${1.3 - 0.3 * now})`, transformOrigin: '0 50%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, color: ACCENT, letterSpacing: -2, lineHeight: 1}}>Itu 3 Mac.</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 8, textTransform: 'uppercase'}}>Hari ini: 11 Okt 2026</div>
        </div>
      ) : null}
      <FloatScreen id={id} segs={[{file: 'mafia/clips/pm_prematur.mp4', src: 0, dur: 9.1, tc: 977.95, zoom: ZOOM}]} chunks={A_SUBS} label={LABEL} credit={CREDIT} />
    </AbsoluteFill>
  );
};

// ---------- L06: same answer, minutes later — "there must be a transparent process … neither has been closed" ----------
export const TUTUP_AT = 11.6;
const B_SUBS: Sub[][] = [
  [['Saya', 0.0], ['tanya', 0.34], ['dan', 1.2], ['mesti', 1.84, true], ['ada', 2.18], ['proses', 2.5], ['siasatan', 2.96], ['yang', 3.6], ['telus,', 3.8, true]],
  [['termasuk', 4.44], ['pemilikan', 4.88], ['saham', 5.42, true], ['dan', 6.33], ['tuduhan,', 6.42], ['tohmahan', 6.98]],
  [['tentang', 8.04], ['mafia', 8.5, true], ['korporat.', 9.26, true]],
  [['Kedua-duanya', 10.52], ['itu', 11.1], ['tidak', 11.34, true], ['ditutup.', TUTUP_AT, true]],
];
export const ClipTelus: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Jawapan yang sama, beberapa minit kemudian" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Anwar, 3 Mac 2026:" />
      <Chip k={pop(t, TUTUP_AT, TUTUP_AT + 0.3)} top={460} text="“Kedua-duanya itu tidak ditutup.”" outline />
      <FloatScreen id={id} segs={[{file: 'mafia/clips/pm_telus.mp4', src: 0, dur: 12.5, tc: 1099.5, zoom: ZOOM}]} chunks={B_SUBS} label={LABEL} credit={CREDIT} />
    </AbsoluteFill>
  );
};
