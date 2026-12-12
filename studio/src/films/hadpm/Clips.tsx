import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Official Dewan Rakyat stream, 2 Mac 2026 (Parlimen Malaysia, j0pj5jTkwRo). Cuts sit inside pauses; words re-timed on the
// final files with Whisper and checked against the stream's own captions. Zooms keep the broadcaster watermark and nameplates out.
const LABEL = 'Dewan Rakyat · 2 Mac 2026';
const CREDIT = 'Video: saluran YouTube rasmi Parlimen Malaysia';

// ---------- L01: Anwar moves the bill ----------
export const KUASA_AT = 8.5;
const ANWAR_SUBS: Sub[][] = [
  [['Dalam', 0.28], ['salasilah', 0.52], ['demokrasi,', 1.06]],
  [['kematangan', 1.76], ['sesebuah', 2.44, true], ['negara', 2.86], ['tidak', 3.3, true], ['pernah', 4.06, true], ['diukur', 4.42]],
  [['pada', 5.06], ['lamanya', 5.64, true], ['seseorang', 6.44], ['memegang', 7.36], ['tampuk', 8.08], ['kuasa.', KUASA_AT, true]],
];
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="RUU had tempoh Perdana Menteri · bacaan kali kedua" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.5, 0.8)} top={378} text="Anwar Ibrahim membentangkan pindaan" />
      <BigNum k={pop(t, KUASA_AT, KUASA_AT + 0.25)} top={455} text="10 tahun" size={150} />
      <FloatScreen id={id} segs={[{file: 'hadpm/clips/anwar_kuasa.mp4', src: 0, dur: 9.8, tc: 10762.75, zoom: {s: 1.5, ox: '60%', oy: '30%'}}]} chunks={ANWAR_SUBS} label={LABEL} credit={CREDIT} />
    </AbsoluteFill>
  );
};

// ---------- L04: the Speaker reads the division result ----------
const SPEAKER = {s: 1.5, ox: '55%', oy: '20%'};
const A_DUR = 10.7;
export const VOTE_AT = {absent: 1.08, abstain: 4.94, yes: 8.2, short: A_DUR + 3.3} as const;
const VOTE_SUBS: Sub[][] = [
  [['Yang', 0.27], ['tidak', 0.44], ['hadir', 0.66], ['32,', VOTE_AT.absent, true]],
  [['yang', 3.53], ['tidak', 3.82], ['mengundi', 4.34], ['44,', VOTE_AT.abstain, true]],
  [['yang', 7.56], ['bersetuju', 7.64], ['146.', VOTE_AT.yes, true]],
  [['Jadi', A_DUR + 0.15], ['keputusannya', A_DUR + 0.3], ['ialah', A_DUR + 0.84], ['kurang', A_DUR + 2.32, true], ['daripada', A_DUR + 2.8, true], ['dua', A_DUR + 3.3, true], ['pertiga', A_DUR + 3.6, true], ['majoriti.', A_DUR + 4.1]],
];
const Tally: React.FC<{t: number}> = ({t}) => {
  const items = [
    {n: '32', label: 'tidak hadir', at: VOTE_AT.absent},
    {n: '44', label: 'tidak mengundi', at: VOTE_AT.abstain},
    {n: '146', label: 'setuju', at: VOTE_AT.yes, hot: true},
  ];
  return (
    <div style={{position: 'absolute', left: 72, top: 380, width: W - 144, display: 'flex', gap: 36, alignItems: 'flex-end'}}>
      {items.map((x) => {
        const k = pop(t, x.at, x.at + 0.25);
        return (
          <div key={x.label} style={{opacity: Math.min(1, k * 1.5), transform: `scale(${1.4 - 0.4 * k})`, transformOrigin: '0 100%'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: x.hot ? 140 : 96, lineHeight: 0.95, color: x.hot ? ACCENT : C.ink, letterSpacing: -3}}>{x.n}</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', marginTop: 4}}>{x.label}</div>
          </div>
        );
      })}
    </div>
  );
};
export const ClipVote: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const short = pop(t, VOTE_AT.short, VOTE_AT.short + 0.3);
  return (
    <AbsoluteFill>
      <Kicker text="Keputusan undi belah bahagian · Speaker Johari Abdul" o={ease(t, 0.1, 0.5)} />
      <Tally t={t} />
      {short > 0 ? <div style={{position: 'absolute', left: 72, top: 600, transform: `scale(${1.3 - 0.3 * short})`, transformOrigin: '0 50%', opacity: Math.min(1, short * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '4px 14px'}}>Perlu 148 · kurang 2 undi</div> : null}
      <FloatScreen
        id={id}
        segs={[
          {file: 'hadpm/clips/vote_a.mp4', src: 0, dur: A_DUR, tc: 31587.7, zoom: SPEAKER},
          {file: 'hadpm/clips/vote_b.mp4', src: 0, dur: 5.15, tc: 31602.6, zoom: SPEAKER},
        ]}
        chunks={VOTE_SUBS}
        label={LABEL}
        credit={CREDIT}
      />
    </AbsoluteFill>
  );
};
