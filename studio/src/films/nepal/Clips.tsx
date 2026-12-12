import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop} from '../../components/lab/hud';
import {Chip, FloatScreen} from '../../components/lab/FloatScreen';
import {ALONG, FLOOD, MARK, clockMin, frontP, useMarkPx} from './Terrain';

// ---------- L01: cold open over the real relief — the flood front with the ERCC arrival times ----------
const STOPS: {k: keyof typeof MARK; time: string; name: string; dy: number}[] = [
  {k: 'avalanche', time: '08:37', name: 'Runtuhan ais & batu · ~5,150 m', dy: -70},
  {k: 'rasuwagadhi', time: '08:44', name: 'Rasuwagadhi · sempadan', dy: -70},
  {k: 'timure', time: '08:53', name: 'Timure', dy: 46},
  {k: 'syabrubesi', time: '~09:00', name: 'Syabrubesi', dy: -70},
];
const hhmm = (min: number) => `${String(8 + Math.floor((37 + min) / 60)).padStart(2, '0')}:${String((37 + Math.floor(min)) % 60).padStart(2, '0')}`;

export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const px = useMarkPx();
  const p = frontP(t);
  const o = ease(t, FLOOD.crack - 0.1, FLOOD.crack + 0.3);
  return (
    <AbsoluteFill>
      <Kicker text="26 Ogos 2026 · sempadan Nepal–China" o={ease(t, 0.1, 0.5)} />
      <div style={{position: 'absolute', left: 72, top: 372, opacity: o, fontFamily: MONO, fontWeight: 500, fontSize: 132, letterSpacing: -2, color: ACCENT, lineHeight: 1}}>{hhmm(clockMin(p))}</div>
      <div style={{position: 'absolute', left: 72, top: 520, width: 760, opacity: ease(t, FLOOD.start, FLOOD.start + 0.5), fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.15, color: C.ink, letterSpacing: -1}}>
        Banjir kilat menuruni lembah Bhote Koshi.
      </div>
      {STOPS.map((s) => {
        const show = s.k === 'avalanche' ? pop(t, FLOOD.crack, FLOOD.crack + 0.3) : pop(p, ALONG[s.k] - 0.005, ALONG[s.k] + 0.03);
        if (show <= 0) return null;
        const {x, y} = px(s.k);
        const up = s.dy < 0;
        return (
          <div key={s.k} style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, show)}}>
            <div style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: ACCENT, boxShadow: '0 0 24px rgba(255,176,0,0.9)', transform: `scale(${show})`}} />
            <div style={{position: 'absolute', left: -1, top: up ? s.dy + 30 : 9, width: 2, height: Math.abs(s.dy) - 39, background: ACCENT, opacity: 0.8}} />
            <div style={{position: 'absolute', left: Math.min(-14, W - 60 - x - (s.time.length + s.name.length + 1) * 12.7 - 26), top: s.dy - 6, whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.82)', border: `1px solid rgba(255,176,0,0.5)`, padding: '4px 12px', fontFamily: MONO, fontSize: 21, letterSpacing: 1, color: C.ink, textTransform: 'uppercase'}}>
              <span style={{color: ACCENT}}>{s.time}</span> {s.name}
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1500, width: 936, opacity: ease(t, 1.5, 2), fontFamily: MONO, fontSize: 17, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.5}}>
        Masa & laluan: peta ERCC / DG ECHO, 2 Sep 2026<br />Rupa bumi: AWS Terrain Tiles (SRTM) · ketinggian dibesarkan 1.3×
      </div>
    </AbsoluteFill>
  );
};

// ---------- Official Dewan Rakyat stream, 5 Okt 2026, Sesi Pagi (Parlimen Malaysia, E3BvG5lWBh0), Foreign Minister's answer ----------
// Cuts sit in silences; words re-timed on the final files (Whisper medium, checked against the auto captions).
// Zoom keeps the broadcaster watermark (left of frame) out.
const LABEL = 'Dewan Rakyat · 5 Okt 2026';
const CREDIT = 'Video: saluran YouTube rasmi Parlimen Malaysia';
const ZOOM = {s: 1.6, ox: '60%', oy: '20%'};

// L04: "… 54 orang rakyat Malaysia itu masih dalam kategori hilang dan tak dapat dikesan."
const A_SUBS: Sub[][] = [
  [['bahawa', 0.0], ['54', 0.54, true], ['orang', 1.1, true], ['rakyat', 2.09, true], ['Malaysia', 2.36, true], ['itu', 2.8]],
  [['masih', 3.18], ['dalam', 3.4], ['kategori', 3.72], ['hilang', 5.56, true]],
  [['dan', 6.06], ['tak', 6.32, true], ['dapat', 6.44, true], ['dikesan.', 6.66, true]],
];
export const Clip54: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Jawapan Menteri Luar Negeri di Dewan Rakyat" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Mohamad Hasan, 5 Okt 2026:" />
      <FloatScreen id={id} segs={[{file: 'nepal/clips/tokmat_54.mp4', src: 0, dur: 7.55, tc: 4136.75, zoom: ZOOM}]} chunks={A_SUBS} label={LABEL} credit={CREDIT} />
    </AbsoluteFill>
  );
};

// L05: why there is nothing to recover — "… banjir lumpur … menjadi simen. Jadi tak dapat apa yang dilakukan."
export const SIMEN_AT = 5.92;
const B_SUBS: Sub[][] = [
  [['Beberapa', 0.0], ['hari', 0.72], ['kemudian,', 0.9]],
  [['banjir', 2.1, true], ['lumpur', 2.34, true], ['dan', 2.8], ['yang', 3.0], ['berbatu-batu', 3.18], ['itu', 4.16]],
  [['telah', 4.42], ['menjadi', 4.68], ['keras,', 4.9, true], ['menjadi', 5.74], ['simen.', SIMEN_AT, true]],
  [['Jadi', 6.38], ['tak', 6.54, true], ['dapat', 6.76, true], ['apa', 7.04], ['yang', 7.32], ['dilakukan.', 7.44, true]],
];
export const ClipSimen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Pasukan SMART Malaysia dihantar ke lokasi" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Di lokasi isyarat telefon terakhir:" />
      <FloatScreen id={id} segs={[{file: 'nepal/clips/tokmat_simen.mp4', src: 0, dur: 8.6, tc: 4052.3, zoom: ZOOM}]} chunks={B_SUBS} label={LABEL} credit={CREDIT} />
    </AbsoluteFill>
  );
};

// L08: how they are being traced — the logbooks at every trekking post (two takes from the same answer; the cut flashes)
const BUKU_A = 6.5;
export const MASA_AT = BUKU_A + 1.88;
const C_SUBS: Sub[][] = [
  [['Mereka', 0.16], ['perlu', 0.52], ['mendaftar', 0.88, true], ['dan', 1.48], ['tulis', 1.62, true], ['nama', 1.88, true]],
  [['di', 2.86], ['buku', 3.1, true], ['catatan', 3.48, true], ['di', 4.12], ['setiap', 4.42], ['pos', 4.8, true]],
  [['yang', 5.04], ['mereka', 5.52], ['lalui.', 5.8]],
  [['Tetapi', BUKU_A + 0.2], ['ia', BUKU_A + 0.82], ['memerlukan', BUKU_A + 1.32, true], ['masa.', MASA_AT, true]],
];
export const ClipBuku: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Bagaimana mereka dijejak sekarang" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Polis Nepal semak buku log pendaki:" />
      <FloatScreen
        id={id}
        segs={[
          {file: 'nepal/clips/tokmat_buku.mp4', src: 0, dur: BUKU_A, tc: 4109.7, zoom: ZOOM},
          {file: 'nepal/clips/tokmat_buku.mp4', src: BUKU_A, dur: 2.72, tc: 4118.4, zoom: ZOOM},
        ]}
        chunks={C_SUBS}
        label={LABEL}
        credit={CREDIT}
      />
    </AbsoluteFill>
  );
};
