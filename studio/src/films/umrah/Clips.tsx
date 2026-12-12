import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, GLASS, Kicker, ease, pop} from '../../components/lab/hud';
import {Chip, FloatScreen} from '../../components/lab/FloatScreen';
import {FlapRow} from './Flap';

// ---------- L01: cold open — a travel-advice board flips to TANGGUH (the Riyadh attack itself was already on PAKSI Radar) ----------
export const BOARD = {head: 0.2, row1: 0.6, row2: 1.3, quote: 3.6} as const;
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const f0 = at(id);
  const row = (place: string, status: string, start: number) => (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <FlapRow text={place} startF={f0 + start * fps} w={44} h={68} />
      <FlapRow text={status} startF={f0 + (start + 0.9) * fps} w={44} h={68} color={ACCENT} />
    </div>
  );
  return (
    <AbsoluteFill>
      <Kicker text="12 Okt 2026 · nasihat Wisma Putra" o={ease(t, 0.1, 0.5)} />
      <div style={{position: 'absolute', left: 60, top: 390, width: W - 120, background: '#0b0a09', border: '2px solid #26231d', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', padding: '20px 22px 26px', boxSizing: 'border-box', opacity: ease(t, BOARD.head, BOARD.head + 0.3)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 19, letterSpacing: 2, color: C.mid, textTransform: 'uppercase', marginBottom: 16}}>
          <span>Destinasi</span>
          <span>Nasihat perjalanan</span>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          {row('MAKKAH ', 'TANGGUH', BOARD.row1)}
          {row('MADINAH', 'TANGGUH', BOARD.row2)}
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 680, width: W - 144, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', opacity: ease(t, BOARD.quote, BOARD.quote + 0.5), transform: `translateY(${(1 - ease(t, BOARD.quote, BOARD.quote + 0.5)) * 20}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.2}}>“…elok tangguhkan dahulu perjalanan kita ke sana.”</div>
        <div style={{fontFamily: MONO, fontSize: 17, color: C.mid, marginTop: 10, textTransform: 'uppercase', lineHeight: 1.45}}>Mohamad Hasan, Menteri Luar Negeri · KLIA, 12 Okt 2026 (Bernama)<br />Susulan serangan di Riyadh · tiada insiden di Makkah</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Official Dewan Rakyat stream, 5 Okt 2026, Sesi Pagi (Parlimen Malaysia, E3BvG5lWBh0) ----------
// Pekan MP asked what help there is for Malaysians stranded abroad without travel insurance. Cuts in silences;
// words re-timed on the final files (Whisper medium, checked against the auto captions).
const LABEL = 'Dewan Rakyat · 5 Okt 2026';
const CREDIT = 'Video: saluran YouTube rasmi Parlimen Malaysia';
const ZOOM = {s: 1.6, ox: '60%', oy: '20%'};

export const BEBAN_AT = 6.3;
const A_SUBS: Sub[][] = [
  [['Tetapi', 0.12], ['kita', 1.44], ['tidaklah', 2.14, true]],
  [['sehingga', 3.24], ['terpaksa', 5.13, true], ['menanggung', 5.8, true]],
  [['bebanan', BEBAN_AT, true], ['kewangan.', 6.86, true]],
];
export const ClipBeban: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Soalan: bantuan untuk rakyat terkandas tanpa insurans?" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Menteri Luar Negeri, 5 Okt 2026:" />
      <FloatScreen id={id} segs={[{file: 'umrah/clips/tokmat_beban.mp4', src: 0, dur: 7.93, tc: 3628.75, zoom: ZOOM}]} chunks={A_SUBS} label={LABEL} credit={CREDIT} />
    </AbsoluteFill>
  );
};

const B1 = 6.2;
export const TIKET_AT = 10.78;
const B_SUBS: Sub[][] = [
  [['rakyat', 0.22], ['Malaysia', 0.52], ['yang', 0.9], ['banyak,', 1.22]],
  [['yang', 2.62], ['telah', 2.86], ['pun', 3.26], ['tertipu', 3.7, true], ['oleh', 4.7], ['ejen-ejen', 5.1, true]],
  [['menguruskan', 6.42], ['mereka', 7.06], ['pergi', 7.32], ['umrah,', 7.52, true]],
  [['tapi', 8.38], ['beli', 8.5], ['tiket', 8.78, true], ['pergi', 9.06, true], ['saja,', 9.34, true]],
  [['balik', 10.34, true], ['tak', 10.5, true], ['ada', 10.64, true], ['tiket.', TIKET_AT, true]],
];
export const ClipEjen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Jawapan yang sama, beberapa saat kemudian" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Kes yang banyak di Jeddah dan Madinah:" />
      <FloatScreen
        id={id}
        segs={[
          {file: 'umrah/clips/tokmat_ejen.mp4', src: 0, dur: B1, tc: 3667.0, zoom: ZOOM},
          {file: 'umrah/clips/tokmat_ejen.mp4', src: B1, dur: 4.87, tc: 3679.2, zoom: ZOOM},
        ]}
        chunks={B_SUBS}
        label={LABEL}
        credit={CREDIT}
      />
    </AbsoluteFill>
  );
};
