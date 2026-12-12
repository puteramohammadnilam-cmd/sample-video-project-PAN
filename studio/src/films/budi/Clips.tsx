import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {Kicker, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Speech x6WwKWo0Lr8, section downloaded from about 00:21:52.6; words checked with Whisper on a short window + captions + Ucapan para 24.
const SECTION_TC = 1312.6;
export const USERS_AT = 3.08;
export const PCT_AT = 5.64;
export const FULL_AT = 10.76;
const SUBS: Sub[][] = [
  [['Berdasarkan', 0.26], ['rekod', 0.64], ['September', 1.04], ['yang', 1.54], ['lalu,', 1.84]],
  [['sekitar', 2.2], ['100', USERS_AT, true], ['ribu', 3.56, true], ['pengguna', 4.2]],
  [['atau', 4.82], ['kurang', 5.32, true], ['1', PCT_AT, true], ['peratus', 6.16, true]],
  [['menggunakan', 6.76], ['sepenuhnya', 7.64], ['BUDI95…', 8.3]],
  [['300', FULL_AT, true], ['liter.', 11.3, true]],
];

/** L01: the PM's own number — under 1% use the whole 300 litres. */
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Belanjawan 2027 · BUDI95" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, USERS_AT + 0.5, USERS_AT + 0.75)} top={378} text="≈100,000 pengguna · rekod September" />
      <BigNum k={pop(t, PCT_AT, PCT_AT + 0.25)} top={448} text="kurang 1%" size={150} />
      <Chip k={pop(t, FULL_AT, FULL_AT + 0.25)} top={612} text="guna penuh 300 liter" outline />
      <FloatScreen id={id} segs={[{file: 'budi/clips/budi300.mp4', src: 0, dur: 12.0, tc: SECTION_TC + 26.9}]} chunks={SUBS} />
    </AbsoluteFill>
  );
};
