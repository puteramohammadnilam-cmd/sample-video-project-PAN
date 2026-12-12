import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {Broadcast} from '../cukai/ClipViz';
import {Sub} from '../../components/clip/Karaoke';

// Official speech clips (research/fokus_perancis_facts.md E1, F4). Word times are seconds on the final clip file,
// from Whisper checked against the source captions. Macron speaks French: the Malay line shows phrase by phrase at
// the French phrase starts, and the French original sits under it in small type.

const Kicker: React.FC<{id: string; text: string}> = ({id, text}) => {
  const {frame, fps, at} = useBeat();
  return <div style={{position: 'absolute', left: 72, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid, textTransform: 'uppercase', opacity: prog((frame - at(id)) / fps, 0.1, 0.5, ARRIVE)}}>{text}</div>;
};

// Macron, 18 Okt: «Ceux qui ont détruit doivent payer. Ceux qui ont pillé doivent rembourser.» Malay words keyed to
// the French word starts of the same phrase (macron_paye_words.json).
const MACRON: Sub[][] = [
  [['Yang', 0.42], ['merosakkan', 0.94], ['mesti', 1.36], ['bayar.', 1.6]],
  [['Yang', 2.52], ['menjarah', 3.0], ['mesti', 3.45], ['bayar', 3.64, true], ['balik.', 3.85, true]],
];
const FRENCH: [string, number][] = [
  ['«Ceux qui ont détruit doivent payer.»', 0.42],
  ['«Ceux qui ont pillé doivent rembourser.»', 2.52],
];
const French: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const line = FRENCH.filter(([, s]) => t >= s - 0.1).pop();
  return line ? <div style={{position: 'absolute', left: 72, top: 1380, fontFamily: MONO, fontSize: 22, letterSpacing: 0.5, color: C.mid}}>{line[0]}</div> : null;
};
export const ClipMacron: React.FC<{id: string}> = ({id}) => (
  <AbsoluteFill>
    <Kicker id={id} text="Emmanuel Macron, ucapan kepada rakyat" />
    <Broadcast id={id} file="perancis/clips/macron_paye.mp4" segments={[{src: 0, dur: 5.13}]} chunks={MACRON} label="Rakaman, ucapan kepada rakyat, 18 Okt 2026" credit="Video: saluran YouTube rasmi Emmanuel Macron" />
    <French id={id} />
  </AbsoluteFill>
);

// Budget speech para 188, 9 Okt (anwar_subsidi40_words.json). Whisper heard the last word as "rupiah" three times while
// the captions ("RM40 bilion") and the printed speech say ringgit, so the second chunk is a static quote of the printed
// wording (all words in at once), not word-timed karaoke (memory paksi-video-clips).
const ANWAR: Sub[][] = [
  [['Krisis', 0.44], ['Asia', 0.82], ['Barat', 1.12], ['meningkatkan', 1.36]],
  [['subsidi', 2.04], ['bahan', 2.04], ['api', 2.04], ['hingga', 2.04], ['40', 2.04, true], ['bilion', 2.04, true], ['ringgit.', 2.04, true]],
];
const QuoteNote: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return <div style={{position: 'absolute', left: 72, top: 1440, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, opacity: prog((frame - at(id)) / fps, 2.0, 2.4)}}>TEKS UCAPAN RASMI, PERENGGAN 188</div>;
};
export const ClipAnwar: React.FC<{id: string}> = ({id}) => (
  <AbsoluteFill>
    <Kicker id={id} text="Anwar Ibrahim, Belanjawan 2027" />
    <Broadcast id={id} file="perancis/clips/anwar_subsidi40.mp4" segments={[{src: 0, dur: 6.25}]} chunks={ANWAR} label="Rakaman, Dewan Rakyat, 9 Okt 2026" credit="Video: RTM, saluran YouTube rasmi Anwar Ibrahim" />
    <QuoteNote id={id} />
  </AbsoluteFill>
);
