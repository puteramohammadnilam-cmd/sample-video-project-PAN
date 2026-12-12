import React from 'react';
import {Sequence, useVideoConfig} from 'remotion';
import {BlenderShot, useShotAnchor} from '../../components/blender/BlenderShot';
import klcc from '../../../public/blender/th_klcc/anchors.json';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_th_hibah_facts.md (22 Okt 2026). KL Sessions Court, Judge Norma Ismail: former TH CEO Johan Abdullah (70)
// and former CFO Rozaida Omar (63) claim trial to a joint charge (s.417 read with s.34) of cheating the TH board with Working
// Paper 3/2018 on 9 Feb 2018 at Menara TH, Jalan Tun Razak: revaluing TH Platinum Park, TH Perdana and TH Selborne above market
// value to raise the 2017 profit so about RM3.3 bilion of hibah could be paid (Bernama, Sinar). RCI report 29 Jul 2026: 2017
// reported profit RM3.4 bilion should have been a RM1.4 bilion net loss (The Star). Charges only: "didakwa", no "skandal".
// Look v2, cover layout A (image hero: a frame of the Blender shot). v2 (user: 'boring, cannot 3d?'): real KL in 3D from OSM
// (tools/blender/city.py shot:th_klcc, amber=TH Platinum + TH Perdana, hero Menara TH), labels ride Blender anchors.

const OPEN: [number, number] = [0, 5.0];
const PAPER_S: [number, number] = [5.2, 11.6];
const FLIP: [number, number] = [11.8, 18.8];
const CARD = 19.0;
const CARD_END = 24.6;
const ASK: [number, number] = [24.8, 28.2];
const DUR = 28.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const MENARA_TH: LL = [3.1598, 101.7195];
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)'}} />;
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];

// ---------- 0 to 5 s: the court today, the place in 2018 ----------
const Opening: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, width: 520, top: 330, opacity: k * prog(t, 1.4, 1.8, ARRIVE), ...chipBox, borderColor: AMBER, padding: '12px 20px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink}}>Kedua-dua mengaku tidak bersalah.</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 6}}>MAHKAMAH SESYEN KL, 22 OKT</div>
    </div>
  );
};

// ---------- 5.2 to 11.6 s: real KL in 3D (Blender, OSM footprints), the TH buildings in amber ----------
const Tag3D: React.FC<{anchor: string; label: string; sub?: string; k: number; dy?: number; side?: 'left' | 'right'}> = ({anchor, label, sub, k, dy = -110, side = 'right'}) => {
  const a = useShotAnchor(anchor);
  if (!a.visible || k <= 0) return null;
  const y = a.y + dy;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={a.x} y1={a.y} x2={a.x} y2={y} stroke={AMBER} strokeWidth={3} />
        <circle cx={a.x} cy={a.y} r={9} fill={AMBER} />
      </svg>
      <div style={{position: 'absolute', top: dy > 0 ? y : y - 62, ...(side === 'right' ? {left: Math.min(a.x - 6, 1080 - 340)} : {right: Math.max(1080 - a.x - 6, 40)}), background: 'rgba(5,5,5,0.9)', border: `2px solid ${AMBER}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink}}>{label}</div>
        {sub ? <div style={{fontFamily: MONO, fontSize: 22, color: AMBER, marginTop: 2}}>{sub}</div> : null}
      </div>
    </div>
  );
};
const Klcc3D: React.FC<{t: number}> = ({t}) => {
  const {fps} = useVideoConfig();
  const k = life(t, PAPER_S, 0.5, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Sequence from={Math.round(PAPER_S[0] * fps)} durationInFrames={Math.round((PAPER_S[1] - PAPER_S[0] + 0.4) * fps)} layout="none">
        <BlenderShot shot="th_klcc" data={klcc}>
          <Tag3D anchor="th_platinum" label="TH Platinum Park" sub="DIDAKWA: NILAI DINAIKKAN" k={prog(t, 6.0, 6.4, ARRIVE)} dy={56} side="left" />
          <Tag3D anchor="menara_th" label="Menara TH" sub="KERTAS KERJA, 9 FEB 2018" k={prog(t, 7.4, 7.8, ARRIVE) * (1 - prog(t, 9.6, 9.9))} dy={150} side="left" />
        </BlenderShot>
      </Sequence>
      <div style={{position: 'absolute', left: 64, width: 520, top: 330, ...chipBox, padding: '12px 20px', opacity: prog(t, 9.0, 9.4, ARRIVE)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.15, color: C.ink}}>Pertuduhan: nilai 3 hartanah TH dinaikkan, walau tahu patut lebih rendah.</div>
        <div style={{fontFamily: MONO, fontSize: 20, color: LBL, marginTop: 6}}>TH PERDANA, TH SELBORNE: LUAR GAMBAR</div>
      </div>
      <div style={{position: 'absolute', right: 64, top: 556, fontFamily: MONO, fontSize: 18, color: LBL, opacity: 0.8}}>MODEL 3D: OPENSTREETMAP</div>
    </div>
  );
};

// ---------- 11.8 to 18.8 s: reported profit vs the RCI's loss ----------
const Flip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FLIP);
  if (k <= 0) return null;
  const zero = 770;
  const px = 55; // px per RM1 bilion
  const grow = prog(t, 12.4, 13.4, ARRIVE);
  const drop = prog(t, 14.8, 16.0, CAMERA);
  const v = 3.4 * grow * (1 - drop) - 1.4 * drop;
  const h = Math.abs(v) * px;
  const loss = v < 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 548, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>TABUNG HAJI, TAHUN KEWANGAN 2017</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: zero, height: 3, background: C.ink}} />
      <div style={{position: 'absolute', left: 120, width: 220, top: loss ? zero + 3 : zero - h, height: h, background: loss ? AMBER : C.ink}} />
      <div style={{position: 'absolute', left: 380, top: 600, opacity: prog(t, 12.8, 13.2) * (1 - prog(t, 14.6, 14.9))}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>DILAPOR DALAM AKAUN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.ink}}>Untung RM3.4 bilion</div>
      </div>
      <div style={{position: 'absolute', left: 380, top: 590, opacity: prog(t, 16.0, 16.4, ARRIVE)}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: AMBER}}>LAPORAN RCI, 29 JUL 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: AMBER}}>Sepatutnya rugi</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: AMBER}}>RM1.4 bilion</div>
      </div>
      <Stamp text="HIBAH TETAP DIBAYAR" k={prog(t, 17.0, 17.5, STAMP)} size={38} rot={-6} style={{left: 690, top: 845}} />
    </div>
  );
};

// ---------- 24.8 to 28.2 s: the ask ----------
export const ASK_TEXT = {premise: 'RCI: HIBAH 2014 HINGGA 2017 MELEBIHI KEMAMPUAN KEWANGAN TH', q: 'Siapa patut tanggung hibah yang melebihi untung sebenar?'};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>{ASK_TEXT.q}</div>
    </div>
  );
};

const ThOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Klcc3D t={p.t} />
    <Flip t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the charge ----------
export const CHARGE_ROWS: [string, string][] = [
  ['SEKSYEN 417', 'Menipu: penjara hingga 5 tahun, denda, atau kedua-duanya.'],
  ['JAMINAN', 'RM60,000 seorang. Sebutan semula 8 Dis.'],
];
const ChargeCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="DIDAKWA" tag="22 OKT" t={t} frame={frame} />
      <Rule />
      {CHARGE_ROWS.map(([who, body], i) => row(205 + i * 200, 0.4 + i * 1.2, who, body))}
      <div style={{position: 'absolute', left: 64, right: 64, top: 640, fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.25, color: PAPER.mid, opacity: prog(t, 2.6, 3.0, ARRIVE)}}>Johan Abdullah, bekas CEO. Rozaida Omar, bekas CFO.</div>
      <Band k={ramp(t, 3.2, 3.6)} big="MOHON DIBICARA" small="Kedua-dua mengaku tidak bersalah." />
    </div>
  );
};

const VIEW = {lat: 3.16, lon: 101.71, alt: 220, tilt: 12, head: 0};
export const th: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Mahkamah'},
  coverCard: {
    layout: 'A',
    kicker: 'MAHKAMAH SESYEN KL, 22 OKT',
    big: [{w: 'HIBAH TH'}, {w: 'RM3.3 BILION', s: 'a'}],
    sub: 'Bekas CEO dan CFO Tabung Haji didakwa tipu lembaga pengarah',
    hero: {kind: 'image', src: 'radar/th_cover.png', w: 1080, top: -120},
  },
  dur: DUR,
  date: '22//OKT//2026',
  tag: 'TERKINI',
  headSize: 76,
  head: [
    [{w: 'Hibah TH 2017', s: 'b'}],
    [{w: 'RM3.3 bilion,', s: 'a'}],
    [{w: '2 bekas bos didakwa', s: 'b'}],
  ],
  brief: 'Bekas CEO dan CFO didakwa menipu lembaga pengarah Tabung Haji.',
  pill: 'Bernama, Sinar Harian, The Star',
  sources: ['bernama.com/en/crime_courts/news.php?id=2624057', 'sinarharian.com.my/article/801507', 'thestar.com.my/news/nation/2026/07/29 (laporan RCI)'],
  barcode: ['PAKSI\\RADAR', '22.10.2026', 'KUALA LUMPUR'],
  patches: [WORLD, {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_kl.png'}],
  cam: [
    {t: 0, lat: 3.4, lon: 101.6, alt: 900, tilt: 6},
    {t: 0.6, lat: 3.4, lon: 101.6, alt: 900, tilt: 6},
    {t: 3.4, ...VIEW},
    {t: DUR, ...VIEW, alt: 300},
  ],
  fillAlt: [100, 2000],
  hl: {
    'pantaibarat_kl.png': (t) => 0.7 * span(t, 1.6, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [
    {lat: MENARA_TH[0], lon: MENARA_TH[1], from: 2.4, to: 5.1, label: 'Menara TH', sub: 'JLN TUN RAZAK, 9 FEB 2018', tone: 'amber', side: 'right'},
  ],
  overlay: ThOverlay,
  hits: [1.0, 6.0, 16.0],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: BERNAMA, SINAR HARIAN, THE STAR (22 OKT 2026); LAPORAN RCI (THE STAR, 29 JUL 2026)', Body: ChargeCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.5},
    {at: 0.6, sfx: 'whoosh', vol: 0.3},
    {at: 2.4, sfx: 'ping', vol: 0.3},
    {at: PAPER_S[0], sfx: 'whoosh', vol: 0.35},
    {at: 6.0, sfx: 'impact', vol: 0.45},
    {at: 7.4, sfx: 'ping', vol: 0.3},
    {at: 9.0, sfx: 'type', vol: 0.3},
    {at: FLIP[0], sfx: 'whoosh', vol: 0.35},
    {at: 12.4, sfx: 'decode', vol: 0.3},
    {at: 14.8, sfx: 'tear', vol: 0.35},
    {at: 16.0, sfx: 'impact', vol: 0.5},
    {at: 17.0, sfx: 'tear', vol: 0.35},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarThHibah = makeRadar(th);
