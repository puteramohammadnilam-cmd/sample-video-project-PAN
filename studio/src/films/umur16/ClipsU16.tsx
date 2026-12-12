import React from 'react';
import {W} from '../../lib/theme';
import {ARRIVE, prog} from '../../lib/motion';
import {Sub} from '../../components/clip/Karaoke';
import {Broadcast} from '../cukai/ClipViz';
import {AMBER, big, kick, rise, useT} from '../waze/VizA';

// Teo Nie Ching's two answers, 11 Nov 2026 (Parlimen Malaysia feed, video tEHhaQkxDh0; RTM broadcast mark on screen). Word times come from
// tools/words.py on the final files; wording checked against the YouTube auto captions and Sinar Harian's print. research/fokus_umur16_facts.md.

const CREDIT = 'Rakaman: Parlimen Malaysia, siaran RTM';
const LABEL = 'Teo Nie Ching, Timbalan Menteri Komunikasi, Dewan Rakyat, 11 Nov 2026';

// ---------- U06: "awal Januari tahun depan" ----------
export const CLIP_JAN_S = 14.12;
// Word starts from tools/words.py on awal_jan.mp4; spellings follow the YouTube captions where Whisper garbled them ('transition' for transisi, 'tempoh peralihan', 'obligasi').
const CHUNKS_JAN: Sub[][] = [
  [['Pertamanya,', 0], ['sekarang', 1.02], ['kita', 1.26], ['masih', 1.52], ['berada', 1.88], ['dalam', 2.22], ['transition', 2.64, true], ['period', 3.62, true]],
  [['ataupun', 4.04], ['kita', 4.44], ['panggil', 4.64], ['tempoh', 5.04, true], ['peralihan.', 5.7, true]],
  [['Dan', 6.75], ['kita', 6.96], ['jangka', 7.24], ['bahawa', 7.6], ['platform', 8.2], ['akan', 8.6], ['melaksanakan', 9.02]],
  [['obligasi', 10.38], ['ini', 11.1], ['pada', 11.6], ['awal', 12.12, true], ['Januari', 12.6, true], ['tahun', 13.16], ['depan.', 13.5]],
];
export const ClipJan: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 340, ...kick, fontSize: 24, color: AMBER, opacity: prog(t, 0, 0.3)}}>JAWAPAN KEPADA WONG SHU QI</div>
      <div style={{position: 'absolute', left: 72, top: 384, width: W - 150, ...big(58), lineHeight: 1.08, ...rise(prog(t, 0, 0.3, ARRIVE))}}>
        Bila platform mula laksana? <span style={{color: AMBER}}>Awal Januari</span>, kata Teo.
      </div>
      <Broadcast id={id} file="umur16/clips/awal_jan.mp4" segments={[{src: 0, dur: CLIP_JAN_S}]} chunks={CHUNKS_JAN} label={LABEL} credit={CREDIT} />
    </>
  );
};

// ---------- U09: age checks and fake accounts ----------
export const CLIP_FAKE_S = 10.8;
// A tight Whisper pass on the last phrase (ms, en and auto language) all heard 'fake account', matching the YouTube caption 'fake akaun'; 'sorry to say' agrees with the caption too.
const CHUNKS_FAKE: Sub[][] = [
  [['Dia', 0], ['tidak', 0.28], ['melibatkan', 0.58], ['pengesahan', 1.46, true], ['identiti.', 2.18, true]],
  [['Oleh', 3.08], ['sebab', 3.24], ['itu,', 3.5]],
  [['sorry', 5.18], ['to', 5.4], ['say,', 5.64], ['tetapi', 5.9], ['dia', 6.6], ['sebenarnya', 6.84]],
  [['tidak', 7.34], ['akan', 7.62], ['membantu', 7.88, true], ['untuk', 8.5], ['kurangkan', 9.02], ['fake', 10.14, true], ['account.', 10.36, true]],
];
export const ClipFake: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 340, ...kick, fontSize: 24, color: AMBER, opacity: prog(t, 0, 0.3)}}>PENGESAHAN UMUR SAHAJA, BUKAN IDENTITI AKAUN</div>
      <div style={{position: 'absolute', left: 72, top: 384, width: W - 150, ...big(58), lineHeight: 1.08, ...rise(prog(t, 0, 0.3, ARRIVE))}}>
        Akaun palsu? Ini <span style={{color: AMBER}}>tak akan membantu</span>, kata Teo.
      </div>
      <Broadcast id={id} file="umur16/clips/akaun_palsu.mp4" segments={[{src: 0, dur: CLIP_FAKE_S}]} chunks={CHUNKS_FAKE} label={LABEL} credit={CREDIT} />
    </>
  );
};
