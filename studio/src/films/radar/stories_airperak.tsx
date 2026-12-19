import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {Img, staticFile} from 'remotion';
import {SANS, MONO} from '../../lib/fonts';
import {shapeOf} from './emblems';
import {AMBER} from './ui';

const ASK = 'Bilakah kerajaan patut mengumumkan jadual terkini?';
const MY = MY_VIEW;
const HOLD = 2.9;
const HERO_FROM = 9;
const SUM_FROM = 51;
const DUR = 68;
const MY_CHIP: [number, number] = [3.4, 108.2];
const beats = [
  {
    at: HERO_FROM, title: 'Dua negeri, dua keperluan',
    rows: ['Perak', 'Pulau Pinang'],
    notes: ['Air mentah dari Sungai Perak akan disalurkan ke Empangan Bukit Merah untuk bekalan di utara Perak.', 'Pulau Pinang pula bercadang membeli air terawat dari Perak.'],
    source: 'Penyata Rasmi Dewan Rakyat, 17 Nov 2026',
  },
  {
    at: 22, title: 'Penggunaan air di Pulau Pinang',
    rows: ['2025', 'Unjuran 2032'],
    notes: ['865 juta liter sehari', '1,100 juta liter sehari'],
    source: 'PBAPP, 24 Nov 2026',
  },
  {
    at: 31, title: 'Mengapa perlu sumber kedua?',
    rows: ['Sungai Muda', 'Bekalan dari Perak'],
    notes: ['Inilah sumber utama air mentah Pulau Pinang.', 'Bekalan tambahan dijangka mengurangkan kebergantungan itu.'],
    source: 'PBA Holdings, 12 Nov 2026',
  },
  {
    at: 41, title: 'Daerah mana yang terlibat?',
    rows: ['Seberang Perai Selatan', 'Seberang Perai Tengah'],
    notes: ['PBAPP merancang penambahan bekalan air di sini.', 'Bekalan tambahan juga dirancang di sini.'],
    source: 'PBAPP, 24 Nov 2026',
  },
];

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 1.2} chipAt={MY_CHIP} />;
// State outlines use the same latitude/longitude scale, with north up.
const states = ['Perak', 'Pulau Pinang'].map(name =>
  shapeOf(name).map(ring => 'M' + ring.map(([lat, lon]) =>
    [(lon - 99.8) * 370, (6.1 - lat) * 370].join(' ')).join('L') + 'Z').join(' '));

const Briefing: React.FC<OverlayProps> = ({t}) => {
  if (t < HERO_FROM || t >= SUM_FROM) return null;
  const i = beats.filter(b => b.at <= t).length - 1;
  const b = beats[i];
  const u = t - b.at;
  const remaining = (beats[i+1]?.at ?? SUM_FROM) - t;
  const chart = i === 1;
  return <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#101a20, #05121a)', color: 'white', fontFamily: SANS}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(${142 + 22 * Math.sin(t/5)} ${320 - 4*u}) scale(1.12)`}>
        {states.map((d,j) => <path key={j} d={d} stroke={j ? AMBER : '#97e4ff'}
          strokeWidth={3} strokeOpacity={0.28} fill={j ? AMBER : '#97e4ff'} fillOpacity={0.065}/>)}
      </g>
    </svg>
    <div style={{position: 'absolute', left: 112, top: 262, width: 810, opacity: prog(u,0,0.3)*prog(remaining,0,0.25)}}>
      <div style={{fontFamily: MONO, fontSize: 30, color: AMBER}}>PAKSI FOKUS</div>
      <div style={{fontSize: 78, fontWeight: 800, lineHeight: 1.05, marginTop: 72, height: 235}}>{b.title}</div>
      {b.rows.map((row,j) => {
        const k = prog(u, 0.3+j*0.6, 0.8+j*0.6, ARRIVE);
        return <div key={row} style={{height: 345, opacity: k, transform: `translateY(${18*(1-k)}px)`, borderTop: '2px solid #486371', paddingTop: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 28, fontSize: 53, fontWeight: 750, color: j ? AMBER : '#97e4ff'}}>
            {i===0 && <Img src={staticFile(j ? 'shared/assets/emblem_pulau_pinang_pd.png' : 'shared/assets/emblem_perak_pd.png')} style={{width: 88, height: 88, objectFit: 'contain'}}/>}
            {row}
          </div>
          {chart && <div style={{height: 54, marginTop: 26, width: 795 * [865,1100][j]/1100 * prog(u,0.4,2,ARRIVE), background: j ? 'repeating-linear-gradient(120deg,#ffb000 0 12px,#bb7800 12px 18px)' : '#97e4ff'}}/>}
          <div style={{fontSize: chart ? 66 : 43, fontWeight: chart ? 800 : 550, marginTop: 20, lineHeight: 1.18}}>{b.notes[j]}</div>
        </div>;
      })}
      <div style={{fontFamily: MONO, fontSize: 26, color: '#bfd0dd'}}>{b.source}</div>
    </div>
  </div>;
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);

export const airperak: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 294},
  label: {series: 'FOKUS', topic: 'Bekalan air'},
  coverCard: {
    layout: 'B',
    kicker: 'KERIAN DAN PULAU PINANG',
    big: [{w: 'AIR DARI'}, {w: '\nSUNGAI PERAK', s: 'a'}],
    bigSize: 88,
    sub: 'Anwar mahu projek ini dipercepat.',
    hero: {kind: 'map', pose: MY, hl: {'seasia_malaysia.png': 0.3}, marks: []},
  },
  dur: DUR,
  date: '12//DIS//2026',
  tag: 'KERIAN DAN PULAU PINANG',
  headSize: 54,
  head: [[{w: 'Anwar mahu projek air', s: 'a'}], [{w: 'Sungai Perak dipercepat.', s: 'b'}]],
  brief: 'Projek ini melibatkan penduduk Kerian dan Pulau Pinang.',
  pill: 'PMO, 12 DIS 2026',
  sources: ['Pejabat Perdana Menteri, 12 Dis 2026', 'Dewan Rakyat, 17 Nov 2026', 'PBAPP, 24 Nov 2026', 'PBA Holdings, 12 Nov 2026'],
  barcode: ['PAKSI\\FOKUS', '12.12.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...MY, alt: MY.alt * 0.86},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  front: Briefing,
  summary: {
    beats: [{kind: 'panel', from: SUM_FROM, to: DUR - 0.4, title: 'Pembelian air terawat dari Perak',
      rows: [
        {k: 'Cadangan harian', v: '300 hingga 500 juta liter', src: 'PBAHB, 12 NOV 2026'},
        {k: 'Sasaran mula membeli', v: '31 Mac 2032', src: 'PBAHB, 12 NOV 2026'},
      ],
      status: 'Anwar tidak menyebut tarikh baharu.',
    }],
    ask: ASK,
    credit: 'UCAPAN PERDANA MENTERI, 12 DIS 2026. PETA: ESRI. LAMBANG: WIKIMEDIA COMMONS.',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    ...beats.map(b => ({at: b.at, sfx: 'cut', vol: 0.22})),
    {at: 24, sfx: 'tick', vol: 0.18},
  ],
};

export const FokusAirPerak = makeRadar(airperak);
