import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Editorial rule: suspects are not convicted — "ditahan / disyaki / dakwaan" only, no names, no faces
// (the Japanese footage used here shows only the seized shoes and packets).
const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};

// ---------- L01: cold open — FNN footage, Tokyo customs lift an insole: 500 g of cocaine under each ----------
// fnn_insole.mp4 = FNN Prime Online (uUp8hLhrN0E) 37.8–45.6 s, muted (Japanese narration): insole lifted ~0.4 s,
// powder in view from ~2.2 s, the "unnaturally thick soles" shot from ~5.2 s.
export const COLD = {head: 0.15, gram: 2.3, kg: 3.4, total: 4.6} as const;
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const h = pop(t, COLD.head, COLD.head + 0.3);
  return (
    <AbsoluteFill>
      <Kicker text="Lapangan Terbang Haneda, Tokyo · 10 Okt 2026" o={ease(t, 0.05, 0.4)} />
      {h > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 380, width: W - 144, fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5, color: C.ink, opacity: Math.min(1, h * 1.5), transform: `translateY(${(1 - h) * 24}px)`}}>
          5 rakyat Malaysia <span style={{color: ACCENT}}>ditahan.</span>
        </div>
      ) : null}
      <FloatScreen id={id} segs={[{file: 'keldai/clips/fnn_insole.mp4', src: 0, dur: 7.8, tc: 37.8}]} chunks={[]} label="Rakaman berita · FNN · 12 Okt 2026" credit="Video: FNN Prime Online (Fuji TV)" tag="BUKTI POLIS TOKYO" />
      <Chip k={pop(t, COLD.gram, COLD.gram + 0.25)} top={1300} text="500 g bawah setiap tapak kasut" />
      <BigNum k={pop(t, COLD.kg, COLD.kg + 0.25)} top={1385} text="1 kg seorang." size={110} />
      <div style={{position: 'absolute', left: 72, top: 1515, width: W - 144, ...SRC, color: C.ink, opacity: ease(t, COLD.total, COLD.total + 0.4)}}>~5 kg kokain · ¥120 juta (~RM3.1 juta) · dari KLIA</div>
    </AbsoluteFill>
  );
};

// ---------- L02: Bukit Aman narcotics director on how syndicates work (Bernama Radio WASPADA, 5 Ogos 2026, se2aRdzuxg4) ----------
// Cut 03:16.62–03:25.30 inside silences. Words: Whisper medium on the source (offset to the clip) vs YouTube captions;
// both agree except the courier word (Whisper "karya", captions "karier") — said "kurier" (perkhidmatan kurier).
export const PLATFORM_AT = 4.22;
const H_SUBS: Sub[][] = [
  [['perkhidmatan', 0.1], ['kurier,', 0.74], ['keldai', 1.68, true], ['dadah,', 1.94, true]],
  [['malah', 3.16], ['memanfaatkan', 3.38], ['platform', PLATFORM_AT, true], ['digital', 4.8, true]],
  [['untuk', 5.48], ['mengembangkan', 6.44], ['rangkaian', 7.04], ['pengedaran', 7.52], ['mereka.', 7.9]],
];
export const ClipHussein: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Bukit Aman · modus operandi sindiket" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Pengarah JSJN Bukit Aman:" />
      <div style={{position: 'absolute', left: 72, top: 462, ...SRC, color: C.ink, opacity: ease(t, 0.4, 0.8)}}>Datuk Hussein Omar Khan · 5 Ogos 2026</div>
      <FloatScreen
        id={id}
        segs={[{file: 'keldai/clips/hussein_platform.mp4', src: 0, dur: 8.7, tc: 196.62, zoom: {s: 1.4, ox: '45%', oy: '20%'}}]}
        chunks={H_SUBS}
        label="Bernama Radio · WASPADA · 5 Ogos 2026"
        credit="Video: saluran YouTube rasmi Bernama Radio"
      />
    </AbsoluteFill>
  );
};
