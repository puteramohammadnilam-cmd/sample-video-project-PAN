import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_ai_seremban_facts.md (18 Okt 2026). Police: 5 reports (20 to 23 Ogos) over AI-edited nude images of
// schoolgirls aged 14 to 17 at a Seremban secondary school; Form 5 suspect suspended; Act 792 s.5 and Penal Code s.292.
// Parents' lawyer (18 Okt): the school admitted more than 300 victims on 15 Sep; images allegedly sold on Telegram;
// parents not told. KPM has not answered the 300 figure. No school name, no children, no images. Look v2, cover layout B.

const SEREMBAN: LL = [2.7258, 101.9424];

const OPEN: [number, number] = [0, 4.4];
const GRID: [number, number] = [4.4, 10.0];
const TIME: [number, number] = [10.2, 15.4];
const LOCK: [number, number] = [15.6, 19.2];
const CARD = 19.4;
const CARD_END = 27.0;
const ASK: [number, number] = [27.2, 30.2];
const DUR = 30.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};
const Panel: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <div style={{position: 'absolute', inset: 0, opacity: k}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(rgba(5,5,5,0.55), rgba(5,5,5,0.96) 18%, rgba(5,5,5,0.96) 60%, #050505)'}} />
    {children}
  </div>
);

// ---------- 0 to 4.4 s: where ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(...SEREMBAN);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: Math.min(560, Math.max(340, p.x)), top: p.y + 120}}>
        <Stamp text="DISIASAT POLIS" k={prog(t, 1.2, 1.5, STAMP)} size={42} rot={-6} />
      </div>
    </div>
  );
};

// ---------- 4.4 to 10 s: 5 reports, then 300 ----------
const COLS = 25;
const CELL = 26;
const GAP = 6;
const GX = 140;
const GY = 600;
const Grid: React.FC<{t: number}> = ({t}) => {
  const k = span(t, GRID[0], GRID[1], 0.35);
  if (k <= 0) return null;
  const five = prog(t, 4.8, 5.4, ARRIVE);
  const flood = prog(t, 6.8, 8.2);
  const swap = prog(t, 6.7, 7.0);
  const labelK = (a: number) => prog(t, a, a + 0.4, ARRIVE);
  return (
    <Panel k={k}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 300}, (_, i) => {
          const c = i % COLS;
          const r = Math.floor(i / COLS);
          const x = GX + c * (CELL + GAP);
          const y = GY + r * (CELL + GAP);
          if (i < 5) return <rect key={i} x={x} y={y} width={CELL} height={CELL} fill={AMBER} opacity={five} />;
          // the flood runs from the five outwards, row by row
          const on = Math.min(1, Math.max(0, (flood - (r * COLS + c) / 300) * 12));
          return <rect key={i} x={x} y={y} width={CELL} height={CELL} fill={C.ink} opacity={on * 0.85} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: GX + 25 * (CELL + GAP) - 10, top: GY + 11 * (CELL + GAP), fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, opacity: prog(t, 8.1, 8.4)}}>+</div>
      {/* label: 5 reports, swapped for the 300 claim */}
      <div style={{position: 'absolute', left: 64, top: 340, opacity: labelK(5.0) * (1 - swap)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 0.9, color: AMBER}}>5</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink, marginTop: 6}}>laporan polis</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL, marginTop: 4}}>20 hingga 23 Ogos</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 340, opacity: labelK(7.0)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 0.9, color: C.ink}}>300+</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, marginTop: 6}}>mangsa, sekolah akui</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: AMBER, marginTop: 4}}>kata peguam ibu bapa</div>
      </div>
    </Panel>
  );
};

// ---------- 10.2 to 15.4 s: how it unfolded ----------
const STEPS: {d: string; s: string; hot?: boolean}[] = [
  {d: '12 OGOS', s: 'Telefon dijumpai di surau sekolah'},
  {d: '20 OGOS', s: '5 laporan polis dibuat'},
  {d: '15 SEP', s: 'Sekolah akui 300+ mangsa, kata peguam', hot: true},
  {d: '18 OKT', s: 'KPM belum beri kenyataan'},
];
const Timeline: React.FC<{t: number}> = ({t}) => {
  const k = span(t, TIME[0], TIME[1], 0.35);
  if (k <= 0) return null;
  const rail = prog(t, TIME[0] + 0.2, TIME[0] + 3.6);
  return (
    <Panel k={k}>
      <div style={{position: 'absolute', left: 64, top: 540, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>MENURUT POLIS DAN PEGUAM IBU BAPA</div>
      <div style={{position: 'absolute', left: 92, top: 610, width: 6, height: 300 * rail, background: AMBER}} />
      {STEPS.map((st, i) => {
        const kk = prog(t, TIME[0] + 0.3 + i * 0.95, TIME[0] + 0.7 + i * 0.95, ARRIVE);
        return (
          <div key={st.d} style={{position: 'absolute', left: 74, top: 596 + i * 98, opacity: kk, transform: `translateX(${(1 - kk) * -20}px)`, display: 'flex', alignItems: 'flex-start', gap: 26}}>
            <div style={{width: 42, height: 42, borderRadius: '50%', background: st.hot ? AMBER : C.bg, border: `5px solid ${AMBER}`, boxSizing: 'border-box', flexShrink: 0}} />
            <div>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: AMBER}}>{st.d}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.1, color: st.hot ? AMBER : C.ink, marginTop: 2, whiteSpace: 'nowrap'}}>{st.s}</div>
            </div>
          </div>
        );
      })}
    </Panel>
  );
};

// ---------- 15.6 to 19.2 s: the images, locked away ----------
const Lock: React.FC<{t: number}> = ({t}) => {
  const k = span(t, LOCK[0], LOCK[1], 0.35);
  if (k <= 0) return null;
  const a = prog(t, LOCK[0] + 0.4, LOCK[0] + 0.8, ARRIVE);
  const b = prog(t, LOCK[0] + 1.6, LOCK[0] + 2.0, ARRIVE);
  return (
    <Panel k={k}>
      <div style={{position: 'absolute', left: 70, top: 360, width: 360, height: 560, transform: 'rotate(-3deg)', borderRadius: 40, background: '#141414', border: '4px solid #3A3A37', padding: 12, boxSizing: 'border-box'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 30, overflow: 'hidden', background: '#1C1C1A'}}>
          <div style={{position: 'absolute', inset: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, filter: 'blur(6px)'}}>
            {Array.from({length: 15}, (_, i) => (
              <div key={i} style={{background: i % 4 === 0 ? '#4A4740' : '#35332E', borderRadius: 6}} />
            ))}
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            <svg width={120} height={140} viewBox="0 0 120 140">
              <path d="M30 60 V40 a30 30 0 0 1 60 0 V60" fill="none" stroke={AMBER} strokeWidth={12} />
              <rect x={14} y={60} width={92} height={74} rx={12} fill={AMBER} />
            </svg>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: AMBER, background: C.bg, padding: '4px 12px'}}>TIDAK DITUNJUK</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 470, right: 48, top: 610, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, display: 'flex', alignItems: 'center', gap: 18}}>
        <Img src={staticFile('shared/assets/logo_telegram.svg')} style={{width: 72, height: 72, flexShrink: 0}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink}}>Didakwa dijual di Telegram</div>
      </div>
      <div style={{position: 'absolute', left: 470, right: 48, top: 760, opacity: b, transform: `translateY(${(1 - b) * 14}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: AMBER}}>Ibu bapa tidak dimaklumkan</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: LBL, marginTop: 8}}>kata peguam ibu bapa</div>
      </div>
    </Panel>
  );
};

// ---------- 27.2 to 30.2 s: the question ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 640, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>POLIS: 5 LAPORAN. PEGUAM: LEBIH 300 MANGSA.</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Bila patut KPM jelaskan jumlah sebenar mangsa?</div>
    </div>
  );
};

const AiOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Ask t={p.t} />
  </div>
);
/** Unblurred layer for the full panels. */
const AiTop: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Grid t={p.t} />
    <Timeline t={p.t} />
    <Lock t={p.t} />
  </div>
);

const DoCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.18, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 28, color: PAPER.mid, marginTop: 6}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="IBU BAPA" tag="18 OKT" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, 'PERTAMA', 'Buat laporan polis.')}
      {row(330, 1.4, 'KEDUA', 'Jangan simpan atau kongsi gambar itu, walaupun untuk tunjuk.', 'Akta 792 seksyen 10: penjara hingga 5 tahun atau denda RM10,000.')}
      {row(600, 3.0, 'KETIGA', 'Perlukan sokongan? Talian Kasih 15999.')}
      <Band k={ramp(t, 4.6, 5.0)} big="KPM BELUM KOMEN" small="Tiada kenyataan awam ditemui, setakat 18 Okt." />
    </div>
  );
};

const SRB = {lat: 2.72, lon: 102.0, alt: 180, tilt: 24, head: 0};
export const aiseremban: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Sekolah'},
  coverCard: {
    layout: 'B',
    kicker: 'GAMBAR BOGEL AI, SEBUAH SEKOLAH DI SEREMBAN',
    big: [{w: 'LEBIH'}, {w: '300', s: 'a'}, {w: 'MANGSA?'}],
    sub: 'Kata peguam ibu bapa. Polis terima 5 laporan.',
    hero: {kind: 'image', src: 'radar/aiseremban_grid.png', w: 1080, top: 980},
  },
  dur: DUR,
  date: '18//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Peguam: lebih', s: 'b'}, {w: '300', s: 'a'}],
    [{w: 'pelajar jadi mangsa', s: 'b'}],
    [{w: 'gambar bogel AI', s: 'b'}],
  ],
  brief: 'Polis terima 5 laporan. KPM belum komen.',
  pill: 'Polis N9',
  sources: [
    'hmetro.com.my/mutakhir/2026/10/1424617/lebih-300-pelajar-perempuan-jadi-mangsa-gambar-bogel-ai',
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2621837',
    'Akta Kesalahan-Kesalahan Seksual terhadap Kanak-Kanak 2017 (Akta 792), seksyen 4, 5 dan 10',
  ],
  barcode: ['PAKSI\\RADAR', '18.10.2026', 'SEREMBAN'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'n9.jpg', box: [100.6, 1.3, 103.4, 4.2], height: 'n9_h.png', reliefKm: 8, maskA: 'n9_seremban.png'},
  ],
  cam: [
    {t: 0, ...SRB},
    {t: 4.4, ...SRB, alt: 165},
    {t: 18.8, ...SRB, lat: 2.74, alt: 210},
    {t: CARD_END, ...SRB, lat: 2.74, alt: 220},
    {t: DUR, ...SRB, alt: 200},
  ],
  fillAlt: [60, 800],
  hl: {'n9_seremban.png': (t) => 0.55 * span(t, 0.2, DUR - 0.6, 0.5)},
  badges: [],
  pins: [{lat: SEREMBAN[0], lon: SEREMBAN[1], from: 0.4, to: 4.2, label: 'Seremban', tone: 'amber', side: 'left'}],
  overlay: AiOverlay,
  top: AiTop,
  hits: [1.2, 6.8],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS NEGERI SEMBILAN VIA BERNAMA, AKTA 792, KPWKM', Body: DoCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.2, sfx: 'impact', vol: 0.55},
    {at: GRID[0], sfx: 'whoosh', vol: 0.4},
    {at: 4.8, sfx: 'blip', vol: 0.35},
    {at: 6.8, sfx: 'impact', vol: 0.6},
    {at: 6.9, sfx: 'rain', vol: 0.3},
    ...STEPS.map((_, i) => ({at: TIME[0] + 0.3 + i * 0.95, sfx: 'ping', vol: 0.3})),
    {at: LOCK[0] + 0.4, sfx: 'blip', vol: 0.3},
    {at: LOCK[0] + 1.6, sfx: 'blip', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarAiSeremban = makeRadar(aiseremban);
