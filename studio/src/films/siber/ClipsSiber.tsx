import React from 'react';
import {W} from '../../lib/theme';
import {ARRIVE, prog} from '../../lib/motion';
import {Sub} from '../../components/clip/Karaoke';
import {Broadcast} from '../cukai/ClipViz';
import {AMBER, big, kick, rise, useT} from '../waze/VizA';

// The three official clips (Parlimen Malaysia feed via Astro AWANI, HtwJwnBETEU, 3 Nov 2026). Word times from tools/words.py on the final files, wording checked
// against the auto captions and the Sinar Harian print. research/fokus_siber_facts.md.

const CREDIT = 'Rakaman: Parlimen Malaysia via Astro AWANI';
const LABEL = 'Anwar Ibrahim, Dewan Rakyat, 3 Nov 2026';

export const CLIP_TARGET_S = 10.63;
const CHUNKS_TARGET: Sub[][] = [
  [['walaupun', 0], ['tidak', 0.74], ['semua', 0.96], ['maklumat', 1.18], ['itu', 1.7], ['boleh', 1.84], ['didedahkan,', 2.08]],
  [['tetapi', 3.37], ['Malaysia', 4.4, true], ['tentunya', 4.91], ['di', 6.45], ['antara', 7.13], ['yang', 7.61], ['dianggap', 7.77], ['menjadi', 9.21], ['sasaran.', 9.57, true]],
];
export const ClipTarget: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 340, ...kick, fontSize: 24, color: AMBER, opacity: prog(t, 0, 0.3)}}>EDISI KHAS DUNIA</div>
      <div style={{position: 'absolute', left: 72, top: 384, width: W - 150, ...big(58), lineHeight: 1.08, ...rise(prog(t, 0, 0.3, ARRIVE))}}>
        <span style={{color: AMBER}}>Empat kes siber</span> diumum dalam kurang sebulan. Anwar kata Malaysia pun antara sasaran.
      </div>
      <Broadcast id={id} file="siber/clips/target.mp4" segments={[{src: 0, dur: CLIP_TARGET_S}]} chunks={CHUNKS_TARGET} label={LABEL} credit={CREDIT} />
    </>
  );
};

export const CLIP_JAUH_S = 4.3;
const CHUNKS_JAUH: Sub[][] = [[['Jangan', 0], ['kita', 0.34], ['fikir', 0.66], ['ancaman', 1.1], ['ini', 1.58], ['ancaman', 2.26], ['yang', 2.78], ['jauh', 3.4, true], ['dari', 3.8], ['kita.', 3.96]]];
export const ClipJauh: React.FC<{id: string}> = ({id}) => (
  <Broadcast id={id} file="siber/clips/jauh.mp4" segments={[{src: 0, dur: CLIP_JAUH_S}]} chunks={CHUNKS_JAUH} label={LABEL} credit={CREDIT} />
);

export const CLIP_PANIK_S = 14.36;
const CHUNKS_PANIK: Sub[][] = [
  [['Jangan', 0, true], ['panik,', 0.38, true]],
  [['maknanya', 0.94], ['jalan,', 1.24], ['tapi', 1.86], ['harus', 2.14], ['waspada.', 2.46, true]],
  [['Kalau', 3.36], ['ada', 3.44], ['apa-apa', 3.68], ['maklumat,', 4.16], ['ataupun', 4.86], ['pencerobohan,', 5.94]],
  [['ataupun', 6.8], ['gangguan', 8.28], ['dari', 9.46], ['segi', 9.72], ['digital', 11.4], ['dan', 11.9], ['teknologi,', 12.22]],
  [['ini', 12.92], ['harus', 13.04], ['dimaklumkan', 13.2], ['segera.', 13.84, true]],
];
export const ClipPanik: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 340, ...kick, fontSize: 24, color: AMBER, opacity: prog(t, 0, 0.3)}}>PESANAN KEPADA RAKYAT</div>
      <div style={{position: 'absolute', left: 72, top: 384, width: W - 150, ...big(58), lineHeight: 1.08, ...rise(prog(t, 0, 0.3, ARRIVE))}}>
        Apa awak patut buat, kata Anwar?
      </div>
      <Broadcast id={id} file="siber/clips/panik.mp4" segments={[{src: 0, dur: 0.7}, {src: 0.7, dur: CLIP_PANIK_S - 0.7}]} chunks={CHUNKS_PANIK} label={LABEL} credit={CREDIT} />
      <div style={{position: 'absolute', left: 72, top: 1376, ...kick, fontSize: 26, color: AMBER, ...rise(prog(t, CLIP_PANIK_S - 0.1, CLIP_PANIK_S + 0.3, ARRIVE))}}>DIMAKLUMKAN KEPADA SIAPA? DIA TAK SEBUT.</div>
    </>
  );
};
