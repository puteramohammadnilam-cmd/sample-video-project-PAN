import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, Kicker, ease, pop, smooth} from '../../components/lab/hud';
import {BigNum, Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Speech x6WwKWo0Lr8, section downloaded from 00:31:55. Cuts inside pauses; word starts re-timed on the final clip files
// (Whisper + silence snapping). "227" double-checked: official text, captions, and Whisper with a numbers prompt.
const SECTION_TC = 31 * 60 + 55;

// ---------- L01: "Sementara itu, kerajaan dan pihak Grab bersetuju untuk membiayai bersama satu pakej bernilai 160 juta ringgit." ----------
export const GRAB_AT = 1.98;
export const RM160_AT = 7.8;
const GRAB_SUBS: Sub[][] = [
  [['Sementara', 0.35], ['itu,', 0.64], ['kerajaan', 0.86], ['dan', 1.5], ['pihak', 1.6], ['Grab', GRAB_AT, true]],
  [['bersetuju', 3.08], ['untuk', 4.31], ['membiayai', 4.48], ['bersama', 5.32, true]],
  [['satu', 5.8], ['pakej', 6.2], ['bernilai', 7.17], ['160', RM160_AT, true], ['juta', 8.68, true], ['ringgit.', 9.2]],
];
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Belanjawan 2027 · pekerja gig" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, GRAB_AT, GRAB_AT + 0.25)} top={378} text="Kerajaan + Grab · biaya bersama" />
      <BigNum k={pop(t, RM160_AT, RM160_AT + 0.25)} top={448} text="RM160 juta" size={150} />
      <Chip k={pop(t, 9.2, 9.45)} top={612} text="Bermula 2027" outline />
      <FloatScreen id={id} segs={[{file: 'gig/clips/grab160.mp4', src: 0, dur: 9.95, tc: SECTION_TC + 36.1}]} chunks={GRAB_SUBS} />
    </AbsoluteFill>
  );
};

// ---------- L03: "Pekerja gig sekarang ini dah mencecah 600 ribu rakyat. E-hailing, p-hailing." ----------
export const K600_AT = 3.1;
export const EH_AT = 5.75;
export const PH_AT = 6.82;
const GIG_SUBS: Sub[][] = [
  [['Pekerja', 0.23], ['gig', 0.62, true]],
  [['sekarang', 2.03], ['ini', 2.18], ['dah', 2.44], ['mencecah', 2.6], ['600', K600_AT, true], ['ribu', 3.6, true], ['rakyat.', 4.76]],
  [['E-hailing,', EH_AT, true], ['p-hailing.', PH_AT, true]],
];
export const Clip600: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const n = Math.round(600000 * smooth(t, K600_AT, K600_AT + 1.4));
  return (
    <AbsoluteFill>
      <Kicker text="Siapa mereka?" o={ease(t, 0.1, 0.5)} />
      {t >= K600_AT ? <div style={{position: 'absolute', left: 72, top: 380, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: ACCENT, letterSpacing: -6}}>{n.toLocaleString('en-US')}</div> : null}
      <div style={{position: 'absolute', left: 72, top: 560, display: 'flex', gap: 14}}>
        {[{l: 'e-hailing · pemandu', at: EH_AT}, {l: 'p-hailing · penghantar', at: PH_AT}].map((c) => {
          const k = pop(t, c.at, c.at + 0.25);
          return k > 0 ? <div key={c.l} style={{transform: `scale(${k})`, transformOrigin: '0 50%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 36, padding: '4px 16px'}}>{c.l}</div> : null;
        })}
      </div>
      <FloatScreen id={id} segs={[{file: 'gig/clips/gig600.mp4', src: 0, dur: 8.1, tc: SECTION_TC + 6.6}]} chunks={GIG_SUBS} />
    </AbsoluteFill>
  );
};

// ---------- L05: "Ini bermakna pendapatan bersih untuk pemandu e-hailing pada tahap median dijangka meningkat sehingga 227 ringgit sebulan." ----------
export const R227_AT = 7.8;
const R227_SUBS: Sub[][] = [
  [['Ini', 0.22], ['bermakna', 0.4], ['pendapatan', 0.86, true], ['bersih', 2.32, true]],
  [['untuk', 2.84], ['pemandu', 3.1], ['e-hailing', 3.58], ['pada', 4.08], ['tahap', 4.32], ['median', 4.68, true]],
  [['dijangka', 5.73], ['meningkat', 6.26], ['sehingga', 7.35, true], ['227', R227_AT, true], ['ringgit', 8.86], ['sebulan.', 9.4, true]],
];
export const Clip227: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Pemandu e-hailing · pendapatan bersih" o={ease(t, 0.1, 0.5)} />
      <Chip k={pop(t, 4.68, 4.95)} top={378} text="Pada tahap median" outline />
      <BigNum k={pop(t, R227_AT, R227_AT + 0.25)} top={448} text="+RM227" size={150} />
      <Chip k={pop(t, 9.4, 9.65)} top={612} text="sebulan · sehingga · unjuran" />
      <FloatScreen id={id} segs={[{file: 'gig/clips/rm227.mp4', src: 0, dur: 10.45, tc: SECTION_TC + 73.1}]} chunks={R227_SUBS} />
    </AbsoluteFill>
  );
};

// ---------- L07: PERKESO matching 35% → 50% if the platform also contributes ----------
export const P35_AT = 3.88;
export const P50_AT = 8.82;
const PERKESO_SUBS: Sub[][] = [
  [['Kerajaan', 0.44], ['bersetuju', 0.74], ['menawarkan', 1.14], ['insentif', 1.58]],
  [['caruman', 2.1], ['padanan', 2.44, true], ['PERKESO', 2.96, true], ['35%', P35_AT, true]],
  [['kepada', 4.92], ['pekerja', 5.14], ['e-hailing', 5.56], ['dan', 6.02], ['p-hailing.', 6.18]],
  [['Insentif', 7.34], ['akan', 7.88], ['ditingkatkan', 8.04], ['kepada', 8.62], ['50%', P50_AT, true]],
  [['sekiranya', 9.94], ['syarikat', 10.68], ['platform', 11.1, true], ['turut', 11.8], ['menanggung', 12.46, true], ['caruman', 12.9], ['untuk', 13.4], ['pekerja.', 13.9]],
];
export const ClipPerkeso: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const fill = 35 * smooth(t, P35_AT, P35_AT + 0.6) + 15 * smooth(t, P50_AT, P50_AT + 0.6);
  const platform = ease(t, 11.1, 11.5);
  const w = W - 144;
  return (
    <AbsoluteFill>
      <Kicker text="Padanan caruman PERKESO · e-hailing & p-hailing" o={ease(t, 0.1, 0.5)} />
      <div style={{position: 'absolute', left: 72, top: 380, width: w, opacity: ease(t, 0.3, 0.8)}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 130, lineHeight: 1, color: ACCENT, letterSpacing: -5}}>{t < P35_AT - 0.05 ? '?' : `${Math.round(fill)}%`}</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.mid, textTransform: 'uppercase'}}>dibayar kerajaan</div>
        </div>
        <div style={{position: 'relative', marginTop: 18, height: 34, background: '#1c1c1a', border: `1px solid ${C.line}`}}>
          <div style={{width: `${fill}%`, height: '100%', background: ACCENT, boxShadow: '0 0 30px rgba(255,176,0,0.5)'}} />
          {[35, 50].map((m) => <div key={m} style={{position: 'absolute', left: `${m}%`, top: -8, bottom: -8, width: 2, background: C.ink, opacity: 0.6}} />)}
        </div>
        <div style={{position: 'relative', height: 30, marginTop: 6, fontFamily: MONO, fontSize: 18, color: C.mid}}>
          <span style={{position: 'absolute', left: '35%', transform: 'translateX(-50%)'}}>35%</span>
          <span style={{position: 'absolute', left: '50%', transform: 'translateX(-10%)', color: platform > 0 ? ACCENT : C.mid, opacity: 0.4 + 0.6 * platform}}>50% · jika platform turut caruman</span>
        </div>
      </div>
      <FloatScreen id={id} segs={[{file: 'gig/clips/perkeso.mp4', src: 0, dur: 15.0, tc: SECTION_TC + 93.0}]} chunks={PERKESO_SUBS} />
    </AbsoluteFill>
  );
};
