// Beats for RADAR 'Kerajaan ambil semula 59 lot tanah River of Life' (post Sat 5 Dis 2026).
// Facts research/radar_rol59_facts.md, plan + Fable MUSTs research/plan_rol59.md. DBP standard Malay (user rule, 5 Dis 2026).
// No Cabinet decision date on screen (only the 4 Dis announcement date). RM467.35 juta dropped (not confirmable in LKAN).
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {LightColumn} from '../fx3d';
import {AMBER, MONO} from '../ui';
import {OverlayProps} from '../Radar';
import {life, readS, wordsOf} from '../sbpkk/Beats';
import {LOTS_LEN, LotChip} from './Lots3D';

export type LL = [number, number];
export const PERTEMUAN: LL = [3.1489, 101.6957]; // Klang and Gombak confluence, Masjid Jamek: the project area, not a lot
const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X = 112;
const W = 856;
const r20 = (s: number) => Math.round(s * 20) / 20;
const rise = (k: number): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * 12}px)`});

export const S = {
  head1: 'Kerajaan mengambil semula 59 lot',
  head2: 'tanah projek Sungai Nadi',
  head3: 'Kehidupan (River of Life).',
  brief: 'Perdana Menteri berkata Kabinet memutuskannya kerana syarat tidak dipatuhi.',
};

// ---------- 1. landed map: the project area + the real river photo ----------
export const AREA_LINE = 'Projek ini bernilai RM4.363 bilion dan RM3.915 bilion telah dibelanjakan.';
const AREA_SRC = 'SUMBER: LAPORAN KETUA AUDIT NEGARA 2/2024, DIPETIK THE STAR';
const PHOTO_AT = readS(wordsOf(AREA_LINE)) + 0.2;
export const AREA_S = r20(PHOTO_AT + 3.0);
export const AREA_CUES = {photo: PHOTO_AT};
const GROUND_KM = 0.02;
const COL_KM = 0.6;
export const AreaMap: React.FC<OverlayProps & {at: number; to: number}> = ({t, proj, at, to}) => {
  const frame = useCurrentFrame();
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  const base = proj(PERTEMUAN[0], PERTEMUAN[1], GROUND_KM);
  if (!base.visible) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k * (1 - prog(t, at + PHOTO_AT - 0.2, at + PHOTO_AT + 0.3, ARRIVE))}}>
      <LightColumn base={base} top={proj(PERTEMUAN[0], PERTEMUAN[1], COL_KM)} k={prog(t, at + 0.2, at + 1.4, CAMERA)} t={t} value="KAWASAN PROJEK" label="BUKAN LOKASI LOT" frame={frame} />
    </div>
  );
};
export const AreaText: React.FC<{t: number; at: number; to: number}> = ({t, at, to}) => {
  const k = life(t, at, to, 0.35, 0.3);
  if (k <= 0) return null;
  const T = t - at;
  const kp = prog(T, PHOTO_AT, PHOTO_AT + 0.5, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X, top: 412, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: AMBER}}>PERTEMUAN SUNGAI KLANG DAN SUNGAI GOMBAK</div>
      <div style={{position: 'absolute', left: X, top: 466, width: 840, fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5, color: INK, ...rise(prog(T, 0.1, 0.5, ARRIVE))}}>{AREA_LINE}</div>
      <div style={{position: 'absolute', left: X, top: 590, width: W, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL}}>{AREA_SRC}</div>
      {/* real photo of the river at Masjid Jamek, Jan 2026 */}
      <div style={{position: 'absolute', left: X, top: 650, width: W, ...rise(kp)}}>
        <div style={{border: '2px solid #3A3A37', background: '#050505', padding: 6}}>
          <Img src={staticFile('radar/rol59/masjidjamek_crop.jpg')} style={{display: 'block', width: '100%', height: 260, objectFit: 'cover'}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL, marginTop: 8}}>SUNGAI KLANG DAN SUNGAI GOMBAK DI MASJID JAMEK, JANUARI 2026. FOTO: AWAN SENJA, WIKIMEDIA COMMONS, CC BY-SA 3.0</div>
      </div>
    </div>
  );
};

// ---------- 2. hero: 3D counting board, see Lots3D.tsx ----------
const AUDIT = 'SUMBER: LKAN 2/2024, DIPETIK MALAY MAIL DAN FMT';
const PM = 'SUMBER: PERDANA MENTERI, MELALUI BERNAMA, 4 DIS 2026';
export const LOT_CHIPS: LotChip[] = [
  {text: 'Pada tahun 2017, sebanyak 59 lot tanah ditetapkan untuk projek ini.', src: 'SUMBER: BERNAMA DAN FMT, 4 DIS 2026', from: 0.3, to: 4.4},
  {text: 'Laporan Ketua Audit Negara mendapati hanya 7 lot telah dijual atau dilupuskan.', src: AUDIT, from: 4.4, to: 8.8},
  {text: 'Daripada 7 lot itu, hanya 1 lot yang siap dibangunkan sepenuhnya.', src: AUDIT, from: 8.8, to: 12.8},
  {text: 'Kini, kesemua 59 lot diambil semula oleh kerajaan.', src: PM, from: 12.8, to: 16.2, amber: true},
  {text: 'Nasib 7 lot yang telah dilupuskan belum dijelaskan.', src: 'SUMBER: EDGEPROP, 4 DIS 2026', from: 16.2, to: 19.3, amber: true},
  {text: 'Menurut Perdana Menteri, lot yang kecil akan dijadikan kawasan hijau.', src: PM, from: 19.3, to: 23.1},
  {text: 'Lot lain akan dibangunkan untuk rakyat, terutamanya golongan berpendapatan rendah.', src: 'SUMBER: PERDANA MENTERI, MELALUI FMT, 4 DIS 2026', from: 23.1, to: LOTS_LEN},
];
LOT_CHIPS.forEach((c) => {
  const need = readS(wordsOf(c.text));
  if (c.to - c.from < need) throw new Error(`rol59 chip too short: ${(c.to - c.from).toFixed(2)} s < ${need} s for "${c.text}"`);
});

// ---------- 3. ending (Fable pick, DBP) ----------
export const ASK = 'Siapa patut menjelaskan syarat yang tidak dipatuhi bagi 59 lot ini?';
