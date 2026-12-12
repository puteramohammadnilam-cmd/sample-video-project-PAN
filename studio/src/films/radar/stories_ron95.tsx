import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';

// Facts: research/radar_ron95_air_facts.md (17 Okt 2026). KPDN Selangor is investigating 7 petrol stations after 10 complaints
// that RON95 had water in it (inspected 16 Okt, 27 cans seized for the Chemistry Department, lab results pending, stations
// unnamed). What to do if affected: receipt, workshop report, KPDN complaint. Cause not established: the glass is only an
// illustration that water is heavier than petrol. Look v2, front cover card layout A.

const OPEN: [number, number] = [0, 5.0];
const GLASS: [number, number] = [5.2, 7.8];
const CANS: [number, number] = [8.0, 10.4];
const SYMPTOMS: [number, number] = [10.6, 14.6];
const CARD = 14.8;
const CARD_END = 22.2;
const ASK: [number, number] = [22.4, 26.0];
const DUR = 26.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const WATER = '#9FB7C9';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};
const Pool: React.FC = () => <div style={{position: 'absolute', left: 0, right: 0, top: 440, height: 600, background: 'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(5,5,5,0.94), rgba(5,5,5,0.5) 70%, rgba(5,5,5,0) 100%)'}} />;

// ---------- 0 to 5 s: Selangor lit, names withheld, 10 complaints ----------
const Opening: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OPEN, 0.3);
  if (k <= 0) return null;
  const k2 = prog(t, 2.4, 2.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 540, top: 610}}>
        <Stamp text="NAMA STESEN BELUM DIDEDAH" k={prog(t, 0.8, 1.1, STAMP)} size={40} rot={-5} />
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 720, opacity: k2, transform: `translateY(${(1 - k2) * 20}px)`, ...chipBox, display: 'flex', alignItems: 'baseline', gap: 18}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: AMBER, lineHeight: 1}}>10 aduan</span>
        <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink}}>KPDN periksa 16 Okt</span>
      </div>
    </div>
  );
};

// ---------- 5.2 to 7.8 s: illustration, water sinks below petrol ----------
const Glass: React.FC<{t: number}> = ({t}) => {
  const k = life(t, GLASS);
  if (k <= 0) return null;
  const sink = prog(t, GLASS[0] + 0.3, GLASS[0] + 1.6, ARRIVE);
  const drops = Array.from({length: 7}, (_, i) => {
    const s = prog(t, GLASS[0] + 0.2 + i * 0.12, GLASS[0] + 0.9 + i * 0.12, ARRIVE);
    return {x: 410 + ((i * 53) % 260), y: 560 + s * 240, o: s < 1 ? 1 : 0};
  });
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Pool />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect x={380} y={520} width={320} height={370} rx={18} fill="rgba(255,176,0,0.55)" stroke={C.ink} strokeWidth={5} />
        <rect x={385} y={885 - 95 * sink} width={310} height={95 * sink} rx={14} fill={WATER} />
        {drops.map((d, i) => (d.o ? <circle key={i} cx={d.x} cy={d.y} r={11} fill={WATER} /> : null))}
      </svg>
      <div style={{position: 'absolute', left: 724, top: 600, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: AMBER}}>RON95</div>
      <div style={{position: 'absolute', left: 724, top: 820, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: WATER, opacity: sink}}>AIR</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 905, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: LBL}}>ILUSTRASI: AIR LEBIH BERAT, MENDAP DI BAWAH</div>
    </div>
  );
};

// ---------- 8 to 10.4 s: 27 cans seized for the lab ----------
const Cans: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CANS);
  if (k <= 0) return null;
  const n = Math.round(prog(t, CANS[0] + 0.2, CANS[0] + 1.3, ARRIVE) * 27);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Pool />
      <div style={{position: 'absolute', left: 64, right: 64, top: 570, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center'}}>
        {Array.from({length: 27}, (_, i) => (
          <div key={i} style={{width: 60, height: 78, borderRadius: 8, border: `3px solid ${C.ink}`, background: i < n ? 'rgba(255,176,0,0.85)' : 'transparent', opacity: i < n ? 1 : 0.18}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 860, textAlign: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: C.ink}}>{n > 0 ? n : ''} tin RON95 disita</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL, marginTop: 6}}>untuk diuji Jabatan Kimia</div>
      </div>
    </div>
  );
};

// ---------- 10.6 to 14.6 s: what drivers reported ----------
const SYM = ['Bunyi pelik', 'Tersengguk-sengguk', 'Hilang kuasa', 'Enjin tak boleh hidup'];
const Symptoms: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SYMPTOMS);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Pool />
      <div style={{position: 'absolute', left: 64, right: 64, top: 560, ...chipBox}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>ADUAN PEMANDU</div>
        {SYM.map((s, i) => {
          const kk = prog(t, SYMPTOMS[0] + 0.4 + i * 0.5, SYMPTOMS[0] + 0.8 + i * 0.5, ARRIVE);
          return (
            <div key={s} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: kk, transform: `translateX(${(1 - kk) * -20}px)`}}>
              <div style={{width: 18, height: 18, background: AMBER}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, color: C.ink}}>{s}</div>
            </div>
          );
        })}
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: LBL, marginTop: 14, opacity: prog(t, 13.0, 13.4, ARRIVE)}}>Satu kes, injap enjin terbakar.</div>
      </div>
    </div>
  );
};

// ---------- 22.4 to 26 s: who pays ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 660, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>KEPUTUSAN MAKMAL BELUM KELUAR</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Siapa patut tanggung kos baiki enjin?</div>
    </div>
  );
};

const FuelMap: React.FC<OverlayProps> = ({t, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    <Opening t={t} />
    <Glass t={t} />
    <Cans t={t} />
    <Symptoms t={t} />
    <Ask t={t} />
  </div>
);

const DoCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.18, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 30, color: PAPER.mid, marginTop: 6}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="KERETA TERJEJAS?" tag="17 OKT" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, 'PERTAMA', 'Simpan resit isi minyak.')}
      {row(350, 1.4, 'KEDUA', 'Minta laporan pemeriksaan bengkel.')}
      {row(520, 2.4, 'KETIGA', 'Buat aduan kepada KPDN.', 'WhatsApp 019-848 8000 atau 1-800-886-800')}
      <Band k={ramp(t, 4.4, 4.8)} big="KEPUTUSAN MAKMAL BELUM KELUAR" small="Nama 7 stesen belum didedahkan oleh KPDN." />
    </div>
  );
};

const SEL = {lat: 3.2, lon: 101.45, alt: 520, tilt: 24, head: 0};
export const ron95: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'A',
    kicker: 'KPDN SELANGOR SIASAT 7 STESEN',
    big: [{w: 'RON95'}, {w: 'BERAIR?', s: 'a'}],
    sub: '10 aduan enjin rosak, keputusan makmal belum keluar',
    hero: {kind: 'map', pose: {lat: 3.15, lon: 101.45, alt: 620, tilt: 20}, hl: {'sel15_sel.png': 1}},
  },
  dur: DUR,
  date: '17//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Selangor: RON95', s: 'b'}],
    [{w: 'disyaki bercampur', s: 'b'}],
    [{w: 'air', s: 'a'}, {w: 'di 7 stesen', s: 'b'}],
  ],
  brief: 'Keputusan makmal belum keluar.',
  pill: 'KPDN Selangor',
  sources: [
    'mediaselangor.com/ms/2026/10/401652',
    'thestar.com.my/news/nation/2026/10/17/seven-petrol-stations-in-selangor-probed-over-ron95-water-contamination',
    'freemalaysiatoday.com/category/bahasa/tempatan/2026/10/17/kpdn-siasat-aduan-petrol-campur-air-di-selangor',
  ],
  barcode: ['PAKSI\\RADAR', '17.10.2026', 'SELANGOR'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_sel.png'},
  ],
  cam: [
    {t: 0, ...SEL},
    {t: 5.0, ...SEL, lat: 3.22, lon: 101.5, alt: 500, tilt: 26},
    {t: 10.4, ...SEL, lat: 3.24, lon: 101.55, alt: 470, tilt: 28, head: 3},
    {t: 14.6, ...SEL, lat: 3.25, lon: 101.55, alt: 460, tilt: 28, head: 4},
    {t: CARD_END, ...SEL, alt: 560, tilt: 22},
    {t: 24.4, ...SEL, lat: 3.18, lon: 101.42, alt: 540, tilt: 23},
    {t: DUR, ...SEL},
  ],
  fillAlt: [100, 600],
  hl: {'sel15_sel.png': (t) => 0.45 * span(t, 0.2, DUR - 0.6, 0.5)},
  badges: [],
  pins: [],
  overlay: FuelMap,
  hits: [0.8],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KPDN SELANGOR VIA MEDIA SELANGOR DAN THE STAR', Body: DoCard},
  cues: [
    {at: 0.8, sfx: 'impact', vol: 0.55},
    {at: 2.4, sfx: 'ping', vol: 0.4},
    {at: GLASS[0], sfx: 'whoosh', vol: 0.3},
    {at: GLASS[0] + 0.4, sfx: 'rain', vol: 0.25},
    {at: CANS[0] + 0.2, sfx: 'blip', vol: 0.3},
    ...[0, 1, 2, 3].map((i) => ({at: SYMPTOMS[0] + 0.4 + i * 0.5, sfx: 'ping', vol: 0.3})),
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
    {at: 24.4, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarRon95Air = makeRadar(ron95);
