import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';
import {RIVERS} from './banjir_rivers';

// Facts: research/radar_banjir_facts.md (30 Okt 2026).
// Rembau: Bernama BM 2627572 (Seremban, 29 Okt): a 74-year-old man, a government pensioner, died when the Perodua Myvi he was
// driving was swept away by floodwater near a drain beside Sungai Kampung Kundur Hulu; call from his child 9.20 pm, operation
// ended about 10 pm; BBP Rembau (Mohamad Khairul Yahaya); death confirmed by a KKM medical officer.
// PPS: Bernama 2627665 (30 Okt): 119 victims in 4 PPS, 3 states, this morning: Kuala Pilah 71 (30 families, 2 PPS, InfoBencana
// JKM 8.30 am), Kerian (SK Titi Serong) 23 (JPBN Perak), Pendang (Bukit Raya) 25 (JPBN Kedah, 8 am).
// Kelantan: Bernama 2627621 (30 Okt 9.17 am): JBPM Kelantan director Farhan Sufyan Borhan: low ground near Sungai Kelantan,
// Golok and Galas basins at risk, all 10 jajahan (not every area); readiness 90%; not enough for a flood like 2014 or 2024.
// River lines: OpenStreetMap (banjir_rivers.ts). Card advice: JBPM deputy DG, Kosmo 22 Sep 2023 ("jangan cuba menyeberang,
// termasuk dengan kenderaan"). Look v2, cover A (the post before was the FOKUS). Hero: data columns, PPS headcount on the map.
// Hero SFX: rain.

const SEAL: [number, number] = [0.15, 2.75];
const ZOOM: [number, number] = [2.75, 4.8];
const PINS_AT = 4.3;
const T0 = 6.6;
const DEATH: [number, number] = [T0, T0 + 7.0];
const PPS: [number, number] = [DEATH[1] + 0.2, DEATH[1] + 6.8];
const KEL: [number, number] = [PPS[1] + 0.2, PPS[1] + 8.0];
const CARD = KEL[1] + 0.2;
const CARD_END = CARD + 7.0;
const ASK: [number, number] = [CARD_END + 0.2, CARD_END + 5.6];
const DUR = ASK[1] + 0.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Kicker: React.FC<{k: number; text: string}> = ({k, text}) => <div style={{position: 'absolute', left: 64, top: 392, maxWidth: 580, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, opacity: k}}>{text}</div>;
const Big: React.FC<{k: number; text: string; top?: number; w?: number}> = ({k, text, top = 432, w = 580}) => (
  <div style={{position: 'absolute', left: 64, top, maxWidth: w, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.08, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>{text}</div>
);

const REMBAU: LL = [2.59, 102.09];
const PILAH: LL = [2.6, 102.3];
const KERIAN: LL = [5.08, 100.52];
const PENDANG: LL = [5.99, 100.49];

// ---------- 6.6 to 13.0 s: the death in Rembau, with the Bomba photo of the car in the water ----------
const Death: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DEATH, 0.4, 0.35);
  if (k <= 0) return null;
  const c = (a: number) => prog(t, DEATH[0] + a, DEATH[0] + a + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kicker k={c(0)} text="REMBAU, KHAMIS 29 OKT, 9.20 MALAM" />
      <Big k={c(0.1)} text="Warga emas 74 tahun maut, Myvi dihanyutkan arus" />
      <div style={{position: 'absolute', left: 64, top: 650, maxWidth: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, lineHeight: 1.4, color: AMBER, opacity: c(1.6)}}>
        SEDANG MEMANDU DI JALAN TEPI SUNGAI KAMPUNG KUNDUR HULU
      </div>
      <div style={{position: 'absolute', left: 700, top: 560, width: 200, height: 380, overflow: 'hidden', border: `3px solid ${C.ink}`, opacity: c(0.9), transform: `translateY(${(1 - c(0.9)) * 16}px)`}}>
        <Img src={staticFile('radar/banjir_rembau_myvi.jpg')} style={{width: 200, height: 380, objectFit: 'cover', transform: `scale(${1.04 + 0.04 * prog(t, DEATH[0], DEATH[1])})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(5,5,5,0.8)', fontFamily: MONO, fontSize: 18, color: C.ink, padding: '4px 8px'}}>FOTO: BERNAMA</div>
      </div>
    </div>
  );
};

// ---------- 13.8 to 20.6 s: the hero, 119 people in PPS as columns on the map, height by headcount ----------
type Site = {name: string; at: LL; n: number; slot: {x: number; y: number}};
const SITES: Site[] = [
  {name: 'Kuala Pilah', at: PILAH, n: 71, slot: {x: 700, y: 700}},
  {name: 'Pendang', at: PENDANG, n: 25, slot: {x: 64, y: 600}},
  {name: 'Kerian', at: KERIAN, n: 23, slot: {x: 64, y: 760}},
];
const PX_PER_HEAD = 3; // bars drawn upright in screen space so the three heights compare honestly under the camera tilt
const Columns: React.FC<{proj: Proj; t: number}> = ({proj, t}) => {
  const k = life(t, PPS, 0.4, 0.35);
  if (k <= 0) return null;
  const rise = prog(t, PPS[0] + 0.6, PPS[0] + 2.4, CAMERA);
  const c = (a: number) => prog(t, PPS[0] + a, PPS[0] + a + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Big k={c(0.1)} text="119 mangsa di 4 PPS" top={322} />
      <div style={{position: 'absolute', left: 700, top: 820, width: 230, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, lineHeight: 1.35, color: LBL, opacity: c(3.4)}}>SETAKAT PAGI JUMAAT, 30 OKT</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {SITES.map((s, i) => {
          const kk = Math.max(0, Math.min(1, rise * 1.4 - i * 0.15));
          const b = proj(s.at[0], s.at[1], 0);
          const tp = {x: b.x, y: b.y - s.n * PX_PER_HEAD * kk};
          const lab = c(2.4 + i * 0.35);
          return (
            <g key={s.name}>
              <ellipse cx={b.x} cy={b.y} rx={14} ry={5} fill={AMBER} opacity={0.5} />
              <line x1={b.x} y1={b.y} x2={tp.x} y2={tp.y} stroke={AMBER} strokeWidth={18} strokeLinecap="round" />
              <line x1={s.slot.x > 500 ? s.slot.x : s.slot.x + 280} y1={s.slot.y + 44} x2={tp.x} y2={tp.y} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" opacity={lab} />
            </g>
          );
        })}
      </svg>
      {SITES.map((s, i) => (
        <div key={s.name} style={{position: 'absolute', left: s.slot.x, top: s.slot.y, width: s.slot.x > 500 ? 230 : 280, ...chipBox, padding: '8px 14px', borderColor: AMBER, opacity: c(2.4 + i * 0.35)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: AMBER}}>{s.n} orang</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 6}}>{s.name.toUpperCase()}</div>
        </div>
      ))}
    </div>
  );
};

// ---------- 20.2 to 27.0 s: Kelantan, the three river basins Bomba named, drawn from OpenStreetMap ----------
const Rivers: React.FC<{proj: Proj; t: number}> = ({proj, t}) => {
  const k = life(t, KEL, 0.4, 0.35);
  if (k <= 0) return null;
  const draw = prog(t, KEL[0] + 0.5, KEL[0] + 3.0, CAMERA);
  const c = (a: number) => prog(t, KEL[0] + a, KEL[0] + a + 0.4, ARRIVE);
  const LABELS: Record<string, LL> = {'Sungai Golok': [6.05, 101.93], 'Sungai Kelantan': [5.9, 102.26], 'Sungai Galas': [5.05, 102.06]};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kicker k={c(0)} text="BOMBA KELANTAN, 30 OKT" />
      <Big k={c(0.1) * (1 - prog(t, KEL[0] + 3.4, KEL[0] + 3.7, LEAVE))} text="Kawasan rendah dekat 3 lembangan sungai berisiko banjir" />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {RIVERS.map((r) =>
          r.segs.map((seg, j) => {
            const pts = seg.map(([la, lo]) => proj(la, lo, 0));
            const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
            return <path key={`${r.name}${j}`} d={d} fill="none" stroke={AMBER} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />;
          }),
        )}
      </svg>
      {Object.entries(LABELS).map(([name, at], i) => {
        const p = proj(at[0], at[1], 0);
        return (
          <div key={name} style={{position: 'absolute', left: p.x + 16, top: p.y - 18, fontFamily: MONO, fontSize: 22, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '2px 8px', opacity: c(2.4 + i * 0.3)}}>
            {name.toUpperCase()}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, width: 580, top: 432, ...chipBox, borderColor: AMBER, padding: '10px 18px', opacity: c(3.7), transform: `translateY(${(1 - c(3.7)) * 10}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>KESIAGAAN BOMBA KELANTAN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.12, color: C.ink, marginTop: 4}}>90%, tapi tak cukup untuk banjir sebesar 2014 atau 2024</div>
      </div>
    </div>
  );
};

// ---------- the ask (pending the user's OK) ----------
export const ASK_TEXT = {premise: 'WARGA EMAS MAUT, MYVI DIHANYUTKAN ARUS KETIKA MEMANDU DI REMBAU', lines: ['Siapa patut tutup jalan', 'bila air naik?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const BanjirOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Death t={p.t} />
    <Columns proj={p.proj} t={p.t} />
    <Rivers proj={p.proj} t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: before driving into water ----------
export const CARD_ROWS: [string, string][] = [
  ['JANGAN CUBA MENYEBERANG', 'Air naik mendadak, termasuk dengan kenderaan.'],
  ['SEMAK PPS DAN AMARAN', 'InfoBencana JKM, Public InfoBanjir JPS, app myCuaca.'],
];
const BanjirCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="AIR NAIK?" tag="NASIHAT BOMBA" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(235 + i * 330, 0.4 + i * 2.4, tag, body))}
    </div>
  );
};

// px per km at the target is about 3582 / alt (FOV 30 over 1920 px); the target sits at y 634.
const OPEN_VIEW = {lat: 4.6, lon: 101.6, alt: 2600, tilt: 0, head: 0}; // the four states, still under the seals
const WEST = {lat: 5.1, lon: 101.4, alt: 3400, tilt: 25, head: 0}; // Pendang to Kuala Pilah between y 580 and 940
const N9 = {lat: 2.85, lon: 102.05, alt: 600, tilt: 20, head: 0}; // Rembau below the death text
const KELV = {lat: 6.0, lon: 102.0, alt: 1500, tilt: 12, head: 0}; // the three rivers below the top text slot
const PATCHES = [
  WORLD,
  {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_banjir3.png', maskB: 'seasia_banjir_kel.png'},
  {tex: 'n9.jpg', box: [100.6, 1.3, 103.4, 4.2] as [number, number, number, number], height: 'n9_h.png', reliefKm: 8},
  {tex: 'kelantan.jpg', box: [101.1, 4.1, 102.9, 6.3] as [number, number, number, number], height: 'kelantan_h.png', reliefKm: 25},
];
export const banjir: Story = {
  motion: 'grammar',
  look: 'v2',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Cuaca'},
  coverCard: {
    layout: 'A',
    kicker: 'BANJIR MONSUN, 29-30 OKT',
    big: [{w: 'Warga emas'}, {w: 'MAUT', s: 'a'}],
    sub: 'Myvi dihanyutkan arus di Rembau. 119 di PPS.',
    hero: {kind: 'map', pose: {lat: 4.3, lon: 101.7, alt: 1300, tilt: 10, head: 0}, hl: {'seasia_banjir3.png': 0.45, 'seasia_banjir_kel.png': 0.3}},
  },
  dur: DUR,
  date: '30//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Banjir: warga emas', s: 'b'}],
    [{w: '74 tahun maut', s: 'a'}, {w: 'di Rembau', s: 'b'}],
  ],
  brief: '119 mangsa di PPS tiga negeri. Bomba Kelantan beri amaran tiga lembangan sungai.',
  pill: 'Bernama',
  sources: ['bernama.com/bm/am/news.php?id=2627572', 'prn.bernama.com/n9/news.php?id=2627665', 'bernama.com/bm/news.php?id=2627621'],
  barcode: ['PAKSI\\RADAR', '30.10.2026', 'MALAYSIA'],
  patches: PATCHES,
  // The map keeps moving under every beat (feedback-moving-background), gentle moves only (feedback-slower-camera).
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: ZOOM[0], ...OPEN_VIEW},
    {t: ZOOM[1], ...WEST},
    {t: T0, ...WEST},
    {t: T0 + 2.6, ...N9},
    {t: DEATH[1], ...N9, lat: 2.9, lon: 102.15, head: -8},
    {t: PPS[0] + 2.4, ...WEST}, // climb out 5.7x over 2.4 s
    {t: PPS[1], ...WEST, lat: 4.05, lon: 101.4, head: 4},
    {t: KEL[0] + 2.4, ...KELV},
    {t: CARD_END, ...KELV, lat: 5.3, lon: 102.1, head: -6},
    {t: DUR, ...KELV, alt: 700, tilt: 14, head: 0},
  ],
  fillAlt: [100, 4000],
  hl: {
    'seasia_banjir3.png': (t) => 0.42 * life(t, [0.1, PPS[1]], 0.5, 0.8),
    'seasia_banjir_kel.png': (t) => 0.3 * Math.max(life(t, [0.1, ZOOM[1] + 0.6], 0.5, 0.8), life(t, [KEL[0], DUR], 0.6, 0.5)),
  },
  seals: [
    {place: 'Kedah', from: SEAL[0], to: SEAL[1], lat: 6.1, lon: 100.55, size: 180},
    {place: 'Perak', from: SEAL[0], to: SEAL[1], lat: 4.6, lon: 100.95, size: 180},
    {place: 'Kelantan', from: SEAL[0], to: SEAL[1], lat: 5.0, lon: 102.1, size: 180},
    {place: 'Negeri Sembilan', from: SEAL[0], to: SEAL[1], lat: 2.95, lon: 102.2, size: 180},
  ],
  badges: [],
  pins: [
    {lat: PENDANG[0], lon: PENDANG[1], from: PINS_AT, to: T0 + 0.1, label: 'Pendang', sub: 'PPS', tone: 'ink', side: 'left', icon: emblem('Kedah').file},
    {lat: KERIAN[0], lon: KERIAN[1], from: PINS_AT, to: T0 + 0.1, label: 'Kerian', sub: 'PPS', tone: 'ink', side: 'left', icon: emblem('Perak').file},
    {lat: REMBAU[0], lon: REMBAU[1], from: PINS_AT, to: DEATH[1], label: 'Rembau', sub: 'WARGA EMAS MAUT', tone: 'amber', side: 'left', icon: emblem('Negeri Sembilan').file},
    {lat: PILAH[0], lon: PILAH[1], from: PINS_AT, to: T0 + 0.1, label: 'Kuala Pilah', sub: 'PPS', tone: 'ink', side: 'right'},
  ],
  overlay: BanjirOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: TIMBALAN KP JBPM VIA KOSMO (2023); JKM; JPS; METMALAYSIA', Body: BanjirCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: PINS_AT, sfx: 'ping', vol: 0.3},
    {at: PINS_AT + 0.3, sfx: 'ping', vol: 0.22},
    {at: DEATH[0], sfx: 'whoosh', vol: 0.28},
    {at: DEATH[0] + 0.9, sfx: 'tear', vol: 0.3},
    {at: PPS[0], sfx: 'whoosh', vol: 0.3},
    {at: PPS[0] + 0.6, sfx: 'chart', vol: 0.32},
    {at: PPS[0] + 2.4, sfx: 'blip', vol: 0.26},
    {at: KEL[0], sfx: 'whoosh', vol: 0.3},
    {at: KEL[0] + 0.5, sfx: 'rain', vol: 0.42},
    {at: KEL[0] + 3.6, sfx: 'type', vol: 0.26},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarBanjir = makeRadar(banjir);
