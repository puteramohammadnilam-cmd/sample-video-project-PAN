import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen, Seg} from '../../components/lab/FloatScreen';

// ---------- L01: allocation RM16b, then "sehingga 150 ringgit sebulan" (SARA) ----------
export const B16_AT = 5.96;
export const R150_AT = 8.54;
export const COLD_CUT_AT = 8.0;
const COLD: Seg[] = [
  {file: 'sara/clips/str16b.mp4', src: 0, dur: 8.0, tc: 23 * 60 + 25},
  {file: 'sara/clips/str150.mp4', src: 0, dur: 3.3, tc: 23 * 60 + 39},
];
const COLD_SUBS: Sub[][] = [
  [['Peruntukan', 0.16], ['STR', 0.62], ['SARA', 1.34], ['2027', 2.18]],
  [['terus', 3.62], ['ditingkatkan', 4.64]],
  [['kepada', 5.64], ['16', B16_AT, true], ['bilion', 6.96, true], ['ringgit…', 7.42]],
  [['…sehingga', 8.16], ['150', R150_AT, true], ['ringgit', 9.3], ['sebulan.', 10.44]],
];

export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return (
    <AbsoluteFill>
      <Kicker text="Belanjawan 2027 · STR & SARA" o={ease(frame, at(id, 0.1), at(id, 0.5))} />
      <BigNum k={pop(frame, at(id, B16_AT), at(id, B16_AT) + 0.25 * fps)} top={380} text="RM16 bilion" size={150} />
      <Chip k={pop(frame, at(id, R150_AT), at(id, R150_AT) + 0.25 * fps)} top={575} text="SARA: sehingga RM150 sebulan" />
      <FloatScreen id={id} segs={COLD} chunks={COLD_SUBS} />
    </AbsoluteFill>
  );
};

// ---------- L06: SARA MADANI for those who are NOT STR recipients ----------
export const SELAIN_AT = 1.66;
export const MADANI_100_AT = 6.22;
const MADANI_SUBS: Sub[][] = [
  [['Selain', 0.05], ['penerima', 1.24], ['STR', SELAIN_AT, true]],
  [['yang', 2.18], ['berumur', 2.32], ['18', 2.62], ['tahun', 2.88], ['ke', 3.56], ['atas', 3.86]],
  [['akan', 4.38], ['menerima', 4.9], ['SARA', 5.34, true], ['MADANI', 5.68, true]],
  [['100', MADANI_100_AT, true], ['ringgit', 6.62], ['sebanyak', 7.26], ['dua', 7.96, true], ['kali.', 8.26, true]],
];

export const ClipMadani: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const big = pop(frame, at(id, MADANI_100_AT), at(id, MADANI_100_AT) + 0.25 * fps);
  return (
    <AbsoluteFill>
      <Kicker text="Belanjawan 2027 · SARA MADANI" o={ease(frame, at(id, 0.1), at(id, 0.5))} />
      <Chip k={pop(frame, at(id, SELAIN_AT), at(id, SELAIN_AT) + 0.25 * fps)} top={378} text="SELAIN PENERIMA STR" outline />
      <BigNum k={big} top={448} text="RM100 × 2" size={150} />
      <div style={{position: 'absolute', left: 72, top: 612, opacity: big, fontFamily: MONO, fontSize: 21, letterSpacing: 1.5, color: C.ink, textTransform: 'uppercase'}}>Dianggar Februari & Ogos 2027 · Touchpoint MOF</div>
      <FloatScreen id={id} segs={[{file: 'sara/clips/madani.mp4', src: 0, dur: 8.7, tc: 23 * 60 + 53}]} chunks={MADANI_SUBS} />
    </AbsoluteFill>
  );
};

// ---------- L08: "8 bilion ringgit pada tahun 2022 kepada STR SARA 15 bilion ringgit" + staircase ----------
export const GROWTH_AT = [0.48, 6.5, 7.6];
const BARS = [
  {year: '2022', v: 8, label: 'RM8b'},
  {year: '2026', v: 15, label: 'RM15b'},
  {year: '2027', v: 16, label: 'RM16b'},
];
const GROWTH_SUBS: Sub[][] = [
  [['…iaitu', 0.16], ['8', GROWTH_AT[0], true], ['bilion', 1.02, true], ['ringgit', 1.96]],
  [['pada', 2.36], ['tahun', 2.58], ['2022', 2.88, true]],
  [['kepada', 4.02], ['STR', 4.92], ['SARA', 5.88]],
  [['15', GROWTH_AT[1], true], ['bilion', 7.14, true], ['ringgit.', 8.0]],
];

export const ClipGrowth: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return (
    <AbsoluteFill>
      <Kicker text="Peruntukan STR + SARA setahun" o={ease(frame, at(id, 0.1), at(id, 0.5))} />
      {BARS.map((b, i) => {
        const k = ease(frame, at(id, GROWTH_AT[i]), at(id, GROWTH_AT[i]) + 0.5 * fps);
        if (k <= 0) return null;
        const last = i === BARS.length - 1;
        return (
          <div key={b.year} style={{position: 'absolute', left: 72, top: 384 + i * 92, display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(1, k * 2)}}>
            <div style={{width: 96, fontFamily: MONO, fontSize: 28, color: C.ink}}>{b.year}</div>
            <div style={{width: (b.v / 16) * 560 * k, height: 54, background: last ? ACCENT : i === 0 ? '#3A3A37' : '#8C6A1E', boxShadow: last ? '0 0 40px rgba(255,176,0,0.5)' : 'none'}} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: last ? ACCENT : C.ink, letterSpacing: -1}}>{b.label}</div>
          </div>
        );
      })}
      <FloatScreen id={id} segs={[{file: 'sara/clips/str8to15.mp4', src: 0, dur: 8.3, tc: 19 * 60 + 14}]} chunks={GROWTH_SUBS} />
    </AbsoluteFill>
  );
};
