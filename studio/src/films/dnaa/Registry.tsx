import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, Kicker, ease, pop} from '../../components/lab/hud';
import {PhotoCard, ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read
const COLS = 4;
const CW = 222;
const GAP = 16;
const cellX = (i: number) => 72 + (i % COLS) * (CW + GAP);

/** Black redaction bar that sweeps across (k 0..1). */
const Bar: React.FC<{k: number; w: number}> = ({k, w}) => (
  <div style={{width: w, height: 16, background: '#1d1b17', position: 'relative'}}>
    <div style={{position: 'absolute', left: 0, top: -2, bottom: -2, width: w * k, background: '#000', boxShadow: k > 0 ? '0 0 0 1px #2c2a25' : 'none'}} />
  </div>
);

/** Rubber stamp that slams down (k from pop). */
export const Stamp: React.FC<{k: number; text: string; size?: number; rotate?: number; style?: React.CSSProperties}> = ({k, text, size = 44, rotate = -12, style}) =>
  k > 0 ? (
    <div style={{position: 'absolute', transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${1.8 - 0.8 * k})`, opacity: Math.min(1, k * 1.6), border: `4px solid ${ACCENT}`, color: ACCENT, fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: 2, padding: '2px 12px', whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.35)', ...style}}>{text}</div>
  ) : null;

// ---------- L01 cold open: 19 case files, each stamped DNAA ----------
export const FOLDER_TOP = 430;
export const STAMP_AT = Array.from({length: 19}, (_, i) => 0.9 + i * 0.16);
export const TALLY_AT = 4.3;
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const tally = pop(t, TALLY_AT, TALLY_AT + 0.3);
  return (
    <AbsoluteFill>
      <Kicker text="Jawapan bertulis Dewan Rakyat · 8 Okt 2026" o={ease(t, 0.1, 0.5)} />
      {STAMP_AT.map((s, i) => {
        const k = ease(t, 0.2 + i * 0.04, 0.6 + i * 0.04);
        if (k <= 0) return null;
        const x = cellX(i);
        const y = FOLDER_TOP + Math.floor(i / COLS) * 154;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: CW, height: 138, opacity: k * (tally > 0 ? 1 - 0.55 * tally : 1), transform: `translateY(${(1 - k) * 40}px)`}}>
            <div style={{position: 'absolute', left: 0, top: -14, width: 84, height: 16, background: '#2a251c', borderRadius: '6px 6px 0 0'}} />
            <div style={{position: 'absolute', inset: 0, background: '#15130f', border: '1.5px solid #3a352b', padding: '12px 14px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 16, color: C.ink}}>KES {String(i + 1).padStart(2, '0')}</div>
              <div style={{fontFamily: MONO, fontSize: 12, color: C.mid, marginTop: 10}}>NAMA</div>
              <Bar k={1} w={150} />
              <div style={{fontFamily: MONO, fontSize: 12, color: C.mid, marginTop: 8}}>PERTUDUHAN</div>
              <Bar k={1} w={110} />
            </div>
            <div style={{position: 'absolute', left: CW / 2 + 20, top: 80}}>
              <Stamp k={pop(t, s, s + 0.14)} text="DNAA" />
            </div>
          </div>
        );
      })}
      {tally > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1225, width: W - 144, opacity: Math.min(1, tally * 1.5), transform: `scale(${1.25 - 0.25 * tally})`, transformOrigin: '0 50%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 0.95, color: ACCENT, letterSpacing: -5}}>19 kes</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: -1.5}}>12 ahli politik</div>
          <div style={{fontFamily: MONO, fontSize: 20, color: C.mid, marginTop: 6, textTransform: 'uppercase'}}>2010 – Julai 2026 · dilepas tanpa dibebaskan</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L03: the written answer ----------
export const ANSWER = {photo: 0.3, head: 2.0, data: 4.2} as const;
export const Answer: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const head = 'fmt_dnaa19_2026-10-08.jpg';
  const data = ease(t, ANSWER.data, ANSWER.data + 0.4);
  return (
    <AbsoluteFill>
      <PhotoCard src="shared/assets/azalina_2022_parlimen_ccby.png" credit={lic['azalina_2022_parlimen_ccby.png'].credit} name="Azalina Othman Said" role="Menteri Undang-Undang & Reformasi Institusi" tag="Jawapan bertulis · 8 Okt" k={ease(t, ANSWER.photo, ANSWER.photo + 0.5)} x={72} y={690} w={300} ratio={393 / 502} />
      <ScreenshotCard src={`shared/assets/${head}`} credit={lic[head].credit} k={ease(t, ANSWER.head, ANSWER.head + 0.45)} x={72} y={1020} w={W - 144} ratio={230 / 1171} rotate={-1} />
      {data > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1270, width: W - 144, ...GLASS, padding: '14px 20px', boxSizing: 'border-box', opacity: data, transform: `translateY(${(1 - data) * 24}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase'}}>Sumber data</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, marginTop: 4}}>Pejabat Ketua Pendaftar Mahkamah Persekutuan</div>
          <div style={{fontFamily: MONO, fontSize: 17, color: ACCENT, marginTop: 6, textTransform: 'uppercase'}}>Mahkamah Tinggi & mahkamah rendah · 2010 – Julai 2026</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L04: names withheld ----------
const Person: React.FC = () => (
  <svg width={70} height={70} viewBox="0 0 70 70">
    <circle cx={35} cy={24} r={14} fill={C.dim} />
    <path d="M8,70 C8,48 20,40 35,40 C50,40 62,48 62,70 Z" fill={C.dim} />
  </svg>
);
export const REDACT_AT = Array.from({length: 12}, (_, i) => 0.6 + i * 0.13);
export const WITHHELD_AT = 3.9;
export const AGC_AT = 5.2;
export const Redacted: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const agc = ease(t, AGC_AT, AGC_AT + 0.4);
  return (
    <AbsoluteFill>
      {REDACT_AT.map((r, i) => {
        const k = ease(t, 0.1 + i * 0.03, 0.5 + i * 0.03);
        const x = cellX(i);
        const y = 690 + Math.floor(i / COLS) * 214;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: CW, height: 198, opacity: k, background: '#121110', border: `1.5px solid ${C.line}`, padding: '12px 14px', boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Person />
              <div style={{fontFamily: MONO, fontSize: 15, color: C.mid, lineHeight: 1.3}}>AHLI<br />POLITIK<br /><span style={{color: C.ink}}>{String(i + 1).padStart(2, '0')}</span></div>
            </div>
            <div style={{fontFamily: MONO, fontSize: 12, color: C.mid, marginTop: 10}}>NAMA</div>
            <Bar k={ease(t, r, r + 0.25)} w={190} />
            <div style={{fontFamily: MONO, fontSize: 12, color: C.mid, marginTop: 8}}>PERTUDUHAN</div>
            <Bar k={ease(t, r + 0.15, r + 0.4)} w={150} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: W / 2, top: 1010}}>
        <Stamp k={pop(t, WITHHELD_AT, WITHHELD_AT + 0.18)} text="NAMA TIDAK DIDEDAHKAN" size={50} rotate={-7} />
      </div>
      {agc > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1360, width: W - 144, display: 'flex', gap: 14, alignItems: 'baseline', opacity: agc}}>
          <div style={{flex: 'none', background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 16, padding: '3px 10px'}}>JAWAPAN</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink}}>Rujuk terus <span style={{color: ACCENT}}>Jabatan Peguam Negara</span>.</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
