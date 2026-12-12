import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {Kicker, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen, Seg} from '../../components/lab/FloatScreen';

// Official Parlimen Malaysia streams. Words checked: auto-captions + Whisper on short windows around each cut.
const PARLIMEN = 'Video: saluran YouTube rasmi Parlimen Malaysia';
const OKT7 = 'Dewan Rakyat · 7 Okt 2026 · Menteri Pertahanan (Kota Tinggi)';
const OKT8 = 'Dewan Rakyat · 8 Okt 2026 · Ahli Parlimen Tanah Merah';

// ---------- L01: "Sebaliknya, Lunas telah memberi tarikh baru bahawa LCS1 dijangka dapat diserahkan pada April 2027." + "Kita harap Lunas tidak ada apa-apa lagi alasan dan kelewatan." ----------
// Cuts sit inside pauses (silencedetect) so no word is clipped; word starts re-timed on the final clip files.
const K1 = 9.45;
export const APRIL_AT = 7.0;
export const ALASAN_AT = K1 + 3.78;
const COLD: Seg[] = [
  {file: 'lcs/clips/k1_april.mp4', src: 0, dur: K1, tc: 12070 + 30.05},
  {file: 'lcs/clips/k2_alasan.mp4', src: 0, dur: 6.7, tc: 12070 + 105.6},
];
const COLD_SUBS: Sub[][] = [
  [['Sebaliknya,', 0.05], ['Lunas', 0.6], ['telah', 0.92], ['memberi', 1.24], ['tarikh', 1.72], ['baru', 2.12, true]],
  [['bahawa', 2.44], ['LCS1', 3.55, true], ['dijangka', 4.86], ['dapat', 5.62], ['diserahkan', 5.98]],
  [['pada', 6.76], ['April', APRIL_AT, true], ['2027.', 7.5, true]],
  [['Kita', K1 + 0.32], ['harap', K1 + 0.52], ['Lunas', K1 + 0.96], ['tidak', K1 + 1.82], ['ada', K1 + 2.18]],
  [['apa-apa', K1 + 2.6], ['lagi', K1 + 3.38], ['alasan', ALASAN_AT, true], ['dan', K1 + 4.62], ['kelewatan.', K1 + 5.22, true]],
];
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="LCS · kapal tempur pesisir" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 3.55, 3.8)} top={378} text="LCS1 · tarikh serahan baharu" />
      <BigNum k={pop(t, APRIL_AT, APRIL_AT + 0.25)} top={448} text="April 2027" size={150} />
      <Chip k={pop(t, ALASAN_AT, ALASAN_AT + 0.25)} top={612} text="Asalnya: Ogos 2026 → Disember 2026" outline />
      <FloatScreen id={id} segs={COLD} chunks={COLD_SUBS} label={OKT7} credit={PARLIMEN} />
    </AbsoluteFill>
  );
};

// ---------- L07: "Kementerian akui penerimaan pada April 2027 adalah tanpa sistem Naval Strike Missile." ----------
export const NSM_AT = 5.54;
const NSM_SUBS: Sub[][] = [
  [['Kementerian', 0.34], ['akui', 0.85, true], ['penerimaan', 1.14], ['pada', 2.16], ['April', 2.36], ['2027', 2.72]],
  [['adalah', 4.06], ['tanpa', 4.44, true], ['sistem', 5.04], ['Naval', NSM_AT, true], ['Strike', 6.75, true], ['Missile.', 8.45, true]],
];
export const ClipNsm: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Laporan Audit: diserah tanpa keupayaan penuh" o={ease(t, 0.1, 0.5)} />
      <BigNum k={pop(t, 4.44, 4.7)} top={390} text="Tanpa NSM" size={140} />
      <Chip k={pop(t, NSM_AT, NSM_AT + 0.25)} top={565} text="Permit eksport NSM dibatalkan Norway (LKAN)" />
      <FloatScreen id={id} segs={[{file: 'lcs/clips/k3_nsm.mp4', src: 0, dur: 9.15, tc: 12070 + 115.1}]} chunks={NSM_SUBS} label={OKT7} credit={PARLIMEN} />
    </AbsoluteFill>
  );
};

// ---------- L08: Khaled answers Tanah Merah ----------
export const LUPA_AT = 8.93;
const LUPA_SUBS: Sub[][] = [
  [['…yang', 0.38], ['diluluskan', 0.48, true], ['oleh', 1.08], ['kerajaan', 1.22, true], ['mana?', 1.66, true]],
  [['Ia', 2.56], ['dilakukan', 2.74], ['oleh', 3.16], ['kerajaan', 3.48], ['Yang', 4.06], ['Berhormat', 4.22]],
  [['adalah', 4.84], ['Timbalan', 5.14, true], ['Menteri', 5.68, true], ['Pertahanan.', 6.06, true]],
  [['Jadi', 7.43], ['Yang', 7.56], ['Berhormat', 7.8], ['mudah', LUPA_AT, true], ['lupa,', 9.18, true]],
  [['Yang', 9.46], ['Berhormat', 9.75], ['sebahagian', 10.34], ['daripada', 10.88], ['yang', 11.26], ['membuat', 11.44], ['keputusan', 11.74], ['dahulu.', 12.32]],
];
export const ClipLupa: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Soalan: kerajaan mana luluskan peruntukan tambahan?" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.6, 0.9)} top={378} text="Khaled Nordin · Menteri Pertahanan" />
      <BigNum k={pop(t, LUPA_AT, LUPA_AT + 0.25)} top={448} text="“mudah lupa”" size={140} />
      <Chip k={pop(t, 10.34, 10.6)} top={612} text="Ditujukan kepada Ahli Parlimen Tanah Merah" outline />
      <FloatScreen id={id} segs={[{file: 'lcs/clips/k4_lupa.mp4', src: 0, dur: 13.35, tc: 12478 + 14.0}]} chunks={LUPA_SUBS} label={OKT7} credit={PARLIMEN} />
    </AbsoluteFill>
  );
};

// ---------- L09: Ikmal's reply — one jump cut over "termasuk mengurangkan jumlah kapal daripada 6 kepada 5 buah kapal" ----------
const I1 = 5.95;
export const IKMAL_KOS_AT = 3.12;
export const TARIKH_AT = I1 + 7.32;
const IKMAL: Seg[] = [
  {file: 'lcs/clips/i1a_kos.mp4', src: 0, dur: I1, tc: 208 + 52.5},
  {file: 'lcs/clips/i1b_kabinet.mp4', src: 0, dur: 9.5, tc: 208 + 62.8},
];
const IKMAL_SUBS: Sub[][] = [
  [['Keputusan', 0.34], ['untuk', 0.68], ['menambah', 0.88], ['peruntukan', 1.4], ['projek', 1.88], ['LCS', 2.16]],
  [['daripada', 2.62], ['9.2', IKMAL_KOS_AT, true], ['kepada', 3.78], ['11.3', 4.04, true], ['bilion…', 5.14, true]],
  [['…telah', I1 + 0.2], ['dibuat', I1 + 0.42], ['di', I1 + 0.68], ['bawah', I1 + 0.82], ['Kerajaan', I1 + 1.04, true], ['Perpaduan', I1 + 1.42, true], ['MADANI', I1 + 1.88, true]],
  [['iaitu', I1 + 2.81], ['melalui', I1 + 3.1], ['mesyuarat', I1 + 3.44], ['Jemaah', I1 + 3.78, true], ['Menteri', I1 + 4.08, true]],
  [['yang', I1 + 4.48], ['dipengerusikan', I1 + 4.58], ['oleh', I1 + 5.14], ['Yang', I1 + 5.32], ['Amat', I1 + 5.58], ['Berhormat', I1 + 5.76], ['Tambun', I1 + 6.26, true]],
  [['pada', I1 + 6.72], ['19', TARIKH_AT, true], ['April', I1 + 7.68, true], ['2023.', I1 + 8.14, true]],
];
export const ClipIkmal: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Jawapan keesokan harinya" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.4, 0.7)} top={378} text="Ikmal Hisham · bekas Timbalan Menteri" />
      <BigNum k={pop(t, TARIKH_AT, TARIKH_AT + 0.25)} top={448} text="19 April 2023" size={130} />
      <Chip k={pop(t, I1 + 6.26, I1 + 6.5)} top={612} text="YAB Tambun = PM Anwar Ibrahim" outline />
      <FloatScreen id={id} segs={IKMAL} chunks={IKMAL_SUBS} label={OKT8} credit={PARLIMEN} />
    </AbsoluteFill>
  );
};
