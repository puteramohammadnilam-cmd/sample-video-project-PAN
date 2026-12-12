import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, decode, ramp} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Stamp} from './fxBold';
import D from './pg/data.json';

// 16 Okt follow-up to the 15 Okt night school RADAR (which ended "0 stesen cecah 200"): Pasir Gudang breaks IPU 200 at 5 am,
// the first station above 200 since KPM went back to the 200 closure line; across the Causeway Singapore's central 24 h PSI is 225.
// Facts: research/radar_pasirgudang_facts.md. Data: DOE APIMS hourly (all 68 stations) and NEA PSI (data.gov.sg), 16 Okt 11 am.
// New devices: a 24 h line chart that cracks a glass 200 bar at the 5 am crossing (shards fly), and a Causeway split where
// Malaysia's IPU columns and Singapore's PSI region chips sit on either side of the strait, each labelled with its own index.

type Data = {hours: string[]; pasirGudang: number[]; stations: [string, number, number, number][]; sg: Record<string, number>};
const DATA = D as unknown as Data;
const PG = DATA.pasirGudang;
const N = PG.length - 1; // 24 steps

const DRAW: [number, number] = [0.15, 2.3];
const CROSS_I = (() => {
  const i = PG.findIndex((v) => v > 200);
  return i - 1 + (200 - PG[i - 1]) / (PG[i] - PG[i - 1]);
})();
const CR = DRAW[0] + (CROSS_I / N) * (DRAW[1] - DRAW[0]);
const INTRO = 3.8;
const COLS = 6.4;
const SGT = 8.2;
const STAMP_AT = 10.8;
const CARD: [number, number] = [13.8, 26.0];
const BADGE_AT = 26.5;
const DUR = 33;
const KM_PER = 0.15;
const hKm = (api: number) => Math.max(0, api - 100) * KM_PER;
const ease = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
const hourLabel = (h: string) => `${h.slice(6, 8)}:00`;

// ---------- cold open: the 24 h line cracks the glass 200 bar ----------
const X0 = 120;
const X1 = 960;
const Y0 = 1200;
const Y1 = 660;
const VMIN = 176;
const VMAX = 214;
const px = (i: number) => X0 + (i / N) * (X1 - X0);
const py = (v: number) => Y0 - ((v - VMIN) / (VMAX - VMIN)) * (Y0 - Y1);
const valAt = (f: number) => {
  const i = Math.min(N - 1, Math.floor(f));
  return PG[i] + (PG[i + 1] - PG[i]) * (f - i);
};
const SHARDS = Array.from({length: 14}, (_, i) => {
  const a = -Math.PI * (0.08 + (0.84 * i) / 13) + (i % 2 ? 0.12 : -0.08);
  return {a, v: 260 + ((i * 97) % 5) * 70, s: 10 + ((i * 53) % 4) * 6, r: (i * 41) % 360};
});
const CRACKS = Array.from({length: 9}, (_, i) => ({a: (i / 9) * Math.PI * 2 + 0.3, l: 60 + ((i * 37) % 4) * 32}));

const ColdOpen: React.FC<OverlayProps> = ({t, frame}) => {
  const out = ramp(t, INTRO - 0.3, INTRO + 0.1);
  if (out >= 1) return null;
  const f = N * ramp(t, DRAW[0], DRAW[1]);
  const v = valAt(f);
  const over = v > 200;
  const pts = Array.from({length: Math.floor(f) + 1}, (_, i) => `${px(i)},${py(PG[i])}`).concat(`${px(f)},${py(v)}`).join(' ');
  const xc = px(CROSS_I);
  const y200 = py(200);
  const dt = t - CR;
  const crack = ramp(t, CR, CR + 0.15);
  const gap = 46 * ease(ramp(t, CR, CR + 0.3));
  const hourI = Math.min(N, Math.round(f));
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + 0.3 * out})`}}>
      <AbsoluteFill style={{background: C.bg}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 45% at 50% 52%, rgba(120,100,60,0.22), rgba(5,5,5,0) 70%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: MONO}}>
        <div style={{display: 'inline-block', fontSize: 24, color: '#BDBCB6', border: '2px solid #4A4A46', padding: '4px 14px', opacity: ramp(t, 0.05, 0.3), textDecoration: t > CR ? 'line-through' : 'none', textDecorationColor: AMBER, textDecorationThickness: 4}}>KHAMIS 10 MLM: 0 STESEN CECAH 200</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 430, fontFamily: MONO, opacity: ramp(t, 0.1, 0.35)}}>
        <div style={{fontSize: 26, letterSpacing: 3, color: C.ink, fontWeight: 700}}>PASIR GUDANG, IPU 24 JAM</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 6}}>
          <div style={{fontSize: 130, fontWeight: 800, lineHeight: 1, color: over ? AMBER : C.ink, letterSpacing: -4}}>{Math.round(v)}</div>
          <div style={{fontSize: 34, fontWeight: 800, color: '#BDBCB6'}}>{hourLabel(DATA.hours[hourI])}</div>
          {over ? <div style={{fontSize: 24, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 10px'}}>{decode('SANGAT TIDAK SIHAT', ramp(t, CR, CR + 0.4), frame, 31)}</div> : null}
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <filter id="pgglow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        {[180, 190, 210].map((g) => (
          <g key={g} opacity={ramp(t, 0.1, 0.4)}>
            <line x1={X0} y1={py(g)} x2={X1} y2={py(g)} stroke="#2A2A28" strokeWidth={2} />
            <text x={X1 + 12} y={py(g) + 7} fontFamily={MONO} fontSize={20} fill="#6C6C68">{g}</text>
          </g>
        ))}
        <g opacity={ramp(t, 0.1, 0.4)}>
          <rect x={X0} y={y200 - 9} width={Math.max(0, xc - gap / 2 - X0)} height={18} fill="rgba(242,241,236,0.16)" stroke={AMBER} strokeWidth={2} />
          <rect x={xc + gap / 2} y={y200 - 9} width={Math.max(0, X1 - xc - gap / 2)} height={18} fill="rgba(242,241,236,0.16)" stroke={AMBER} strokeWidth={2} />
          <text x={X0} y={y200 - 22} fontFamily={MONO} fontSize={24} fontWeight={800} fill={AMBER}>AMBANG KPM 200</text>
        </g>
        <polyline points={pts} fill="none" stroke={AMBER} strokeWidth={14} opacity={0.35} filter="url(#pgglow)" />
        <polyline points={pts} fill="none" stroke={over ? AMBER : C.ink} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={px(f)} cy={py(v)} r={11} fill="#FFF6DA" />
        {crack > 0
          ? CRACKS.map((c, i) => (
              <line key={i} x1={xc} y1={y200} x2={xc + Math.cos(c.a) * c.l * crack} y2={y200 + Math.sin(c.a) * c.l * crack * 0.6} stroke="#F2F1EC" strokeWidth={2.5} opacity={0.85 * (1 - ramp(t, CR + 0.9, CR + 1.5))} />
            ))
          : null}
        {dt > 0 && dt < 1.4
          ? SHARDS.map((s, i) => {
              const x = xc + Math.cos(s.a) * s.v * dt;
              const y = y200 + Math.sin(s.a) * s.v * dt + 420 * dt * dt;
              return <polygon key={i} points={`0,${-s.s} ${s.s * 0.8},${s.s * 0.6} ${-s.s * 0.7},${s.s * 0.5}`} transform={`translate(${x} ${y}) rotate(${s.r + dt * 300})`} fill="rgba(242,241,236,0.8)" stroke={AMBER} strokeWidth={1.5} opacity={1 - dt / 1.4} />;
            })
          : null}
        <text x={X0} y={Y0 + 50} fontFamily={MONO} fontSize={20} fill="#8C8C88" opacity={ramp(t, 0.1, 0.4)}>11 PAGI KHAMIS</text>
        <text x={X1} y={Y0 + 50} textAnchor="end" fontFamily={MONO} fontSize={20} fill="#8C8C88" opacity={ramp(t, 0.1, 0.4)}>11 PAGI JUMAAT</text>
        <g opacity={crack}>
          <line x1={xc} y1={y200 + 16} x2={xc} y2={Y0 + 18} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" />
          <text x={xc} y={Y0 + 50} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={AMBER}>5 PAGI</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: '#BDBCB6', opacity: ramp(t, CR + 0.5, CR + 0.8)}}>Stesen pertama tembus 200 sejak KPM tetapkan ambang itu</div>
      <div style={{position: 'absolute', right: 72, bottom: 420, fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: '#6C6C68', opacity: ramp(t, 0.1, 0.4)}}>DATA: JAS (APIMS), BACAAN SETIAP JAM</div>
    </AbsoluteFill>
  );
};

// ---------- the map: Malaysia's IPU columns and Singapore's PSI regions across the strait ----------
const SG_POINTS: {key: string; name: string; lat: number; lon: number}[] = [
  {key: 'west', name: 'BARAT', lat: 1.35735, lon: 103.7},
  {key: 'central', name: 'TENGAH', lat: 1.35735, lon: 103.82},
  {key: 'east', name: 'TIMUR', lat: 1.35735, lon: 103.94},
  {key: 'north', name: 'UTARA', lat: 1.41803, lon: 103.82},
  {key: 'south', name: 'SELATAN', lat: 1.29587, lon: 103.82},
];
const SLOT: Record<string, {x: number; y: number}> = {Larkin: {x: 160, y: 400}, 'Pasir Gudang': {x: 870, y: 380}};

const StraitHUD: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = (1 - cover) * (1 - ramp(t, CARD[0] - 0.4, CARD[0]));
  if (vis <= 0.01) return null;
  const grow = ramp(t, COLS, COLS + 0.8);
  const railK = ramp(t, COLS + 0.4, COLS + 0.8) * (1 - ramp(t, STAMP_AT - 0.35, STAMP_AT - 0.1));
  const tembus = ramp(t, COLS + 0.8, COLS + 1.1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {DATA.stations.map(([name, la, lo, v]) => {
          const b = proj(la, lo);
          const tip = proj(la, lo, hKm(v) * grow);
          const bar = proj(la, lo, hKm(200));
          const hot = v > 200 && grow > 0.9;
          return (
            <g key={name} opacity={ramp(t, COLS - 0.2, COLS + 0.2)}>
              <ellipse cx={b.x} cy={b.y} rx={26} ry={9} fill={hot ? AMBER : C.ink} opacity={0.5} />
              <line x1={b.x} y1={b.y} x2={tip.x} y2={tip.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={hot ? 34 : 22} strokeLinecap="round" opacity={0.25} />
              <line x1={b.x} y1={b.y} x2={tip.x} y2={tip.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={11} strokeLinecap="round" />
              <circle cx={tip.x} cy={tip.y} r={hot ? 10 : 7} fill="#FFF6DA" />
              <line x1={bar.x - 34} y1={bar.y} x2={bar.x + 34} y2={bar.y} stroke={AMBER} strokeWidth={6} />
              <line x1={SLOT[name].x} y1={SLOT[name].y + 60} x2={tip.x} y2={tip.y} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" opacity={railK} />
            </g>
          );
        })}
      </svg>
      {DATA.stations.map(([name, , , v]) => {
        const hot = v > 200;
        return (
          <div key={name} style={{position: 'absolute', left: SLOT[name].x, top: SLOT[name].y, transform: 'translateX(-50%)', opacity: railK, textAlign: 'center', fontFamily: MONO}}>
            <div style={{background: hot ? AMBER : 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>
              <div style={{fontSize: 48, fontWeight: 800, lineHeight: 1, color: hot ? C.bg : AMBER}}>{v}</div>
              <div style={{fontSize: 18, letterSpacing: 1, marginTop: 4, color: hot ? C.bg : C.ink, fontWeight: 700}}>{name.toUpperCase()}</div>
              <div style={{fontSize: 14, letterSpacing: 1, marginTop: 2, color: hot ? C.bg : '#BDBCB6'}}>IPU (JAS), 11 PAGI</div>
              {hot ? <div style={{marginTop: 6, fontSize: 19, fontWeight: 800, letterSpacing: 1.5, color: C.bg, background: C.ink, padding: '1px 8px', opacity: tembus}}>TEMBUS 200</div> : null}
            </div>
          </div>
        );
      })}
      {SG_POINTS.map((z, i) => {
        const p = proj(z.lat, z.lon);
        const v = DATA.sg[z.key];
        const c = ramp(t, SGT + i * 0.18, SGT + 0.3 + i * 0.18);
        if (c <= 0 || !p.visible) return null;
        const hot = v > 200;
        return (
          <div key={z.key} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * ease(c)})`, opacity: c, textAlign: 'center', fontFamily: MONO, background: hot ? AMBER : 'rgba(5,5,5,0.85)', border: `2px solid ${AMBER}`, padding: '2px 10px 4px', whiteSpace: 'nowrap', boxShadow: '0 8px 18px rgba(0,0,0,0.6)'}}>
            <div style={{fontSize: 15, letterSpacing: 2, color: hot ? C.bg : '#BDBCB6', fontWeight: 700}}>{z.name}</div>
            <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1, color: hot ? C.bg : C.ink}}>{decode(String(v), c, frame, 7 + i)}</div>
            <div style={{fontSize: 12, letterSpacing: 1.5, color: hot ? C.bg : '#BDBCB6', marginTop: 2}}>PSI (NEA)</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 540, top: 392}}>
        <Stamp text="DUA BELAH TAMBAK: SANGAT TIDAK SIHAT" k={ramp(t, STAMP_AT, STAMP_AT + 0.3) * (1 - ramp(t, CARD[0] - 0.5, CARD[0] - 0.2))} size={32} rot={-4} />
      </div>
    </div>
  );
};

// ---------- the card: two closure lines, then what Johor parents know ----------
const Twin: React.FC<{t: number}> = ({t}) => {
  const cells: [string, string, string, number][] = [
    ['MALAYSIA (KPM)', 'Sekolah tutup bila IPU cecah', '200', 0.6],
    ['SINGAPURA (MOE)', 'Pertimbang tutup bila ramalan PSI esok melebihi', '300', 1.0],
  ];
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 200, display: 'flex', gap: 18}}>
      {cells.map(([who, rule, n, at]) => (
        <div key={who} style={{flex: 1, height: 250, boxSizing: 'border-box', background: PAPER.ink, color: C.ink, padding: '18px 20px', opacity: ramp(t, at, at + 0.3), transform: `translateY(${(1 - ramp(t, at, at + 0.3)) * 30}px)`}}>
          <div style={{fontSize: 20, letterSpacing: 2, color: AMBER, fontWeight: 800}}>{who}</div>
          <div style={{fontSize: 22, lineHeight: 1.3, marginTop: 10}}>{rule}</div>
          <div style={{fontSize: 92, fontWeight: 800, lineHeight: 1, color: AMBER, marginTop: 6}}>{n}</div>
        </div>
      ))}
    </div>
  );
};
const ROWS: [string, string][] = [
  ['JOHOR', 'Semua sekolah tutup hingga Jumaat 16 Okt. PdPR diteruskan.'],
  ['ISNIN', 'Status sekolah Isnin 19 Okt belum diumumkan setakat tengah hari.'],
  ['N95', 'KKM: pakai pelitup N95 jika perlu keluar.'],
];
const ParentCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="DUA AMBANG" tag="TUTUP SEKOLAH" t={t} frame={frame} />
    <Rule />
    <Twin t={t} />
    <div style={{position: 'absolute', left: 64, top: 484, fontSize: 15, letterSpacing: 1.5, color: PAPER.mid, opacity: ramp(t, 1.4, 1.7)}}>IPU (JAS) DAN PSI (NEA) IALAH INDEKS BERBEZA</div>
    {ROWS.map(([tag, text], i) => (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: 540 + i * 96, display: 'flex', gap: 16, alignItems: 'flex-start', opacity: ramp(t, 2.6 + i * 0.6, 3.0 + i * 0.6)}}>
        <div style={{flex: '0 0 96px', textAlign: 'center', background: AMBER, fontWeight: 800, fontSize: 22, padding: '4px 0'}}>{tag}</div>
        <div style={{fontSize: 27, fontWeight: 700, lineHeight: 1.28}}>{text}</div>
      </div>
    ))}
    <Band k={ramp(t, 5.4, 5.8)} big="SEMAK NOTIS JPN JOHOR" small="KPM: sekolah ditutup serta merta bila IPU cecah 200." />
  </div>
);

const pg: Story = {
  dur: DUR,
  date: '16//OKT//2026',
  tag: 'TERKINI',
  headSize: 58,
  textDelay: INTRO,
  head: [
    [{w: 'PASIR GUDANG', s: 'b'}, {w: 'TEMBUS 200', s: 'a'}],
    [{w: 'PSI SINGAPURA'}, {w: '225', s: 'a'}],
    [{w: 'SANGAT TIDAK SIHAT', s: 'a'}],
  ],
  brief: 'Pasir Gudang tembus IPU 200 pukul 5 pagi Jumaat, stesen pertama sejak KPM tetapkan sekolah tutup bila IPU cecah 200. Di seberang Tambak, PSI 24 jam tengah Singapura 225 pukul 11 pagi.',
  pill: 'JAS, NEA, KPM',
  sources: [
    'eqms.doe.gov.my/APIMS/main (15 hingga 16 Okt)',
    'data.gov.sg PSI (NEA), 16 Okt 11 pagi',
    'bernama.com/bm/am/news.php?id=2620849',
    'mothership.sg/2026/10/psi-exceed-300-moe-consider-closing-schools',
    'bernama.com/bm/news.php?id=2618094',
  ],
  barcode: ['PAKSI\\RADAR', '16.10.2026', 'JOHOR/SG'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 14},
    {tex: 'sing.jpg', box: [103.5, 1.1, 104.15, 1.6], height: 'sing_h.png', reliefKm: 2.5, maskA: 'sing_sg.png', maskB: 'sing_my.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 3.4, lat: 4.0, lon: 108, alt: 26000},
    {t: 6.2, lat: 1.461, lon: 103.84, alt: 230, tilt: 40, head: 0},
    {t: 12.8, lat: 1.461, lon: 103.86, alt: 220, tilt: 42, head: 4},
    {t: CARD[0], lat: 1.461, lon: 103.86, alt: 220, tilt: 42, head: 4},
    {t: CARD[1], lat: 1.42, lon: 103.84, alt: 230, tilt: 30, head: 0},
    {t: 29.6, lat: 1.8, lon: 103.5, alt: 1500, tilt: 10, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [60, 400],
  hl: {
    'seasia_malaysia.png': light(INTRO - 0.4, 4.0),
    'sing_sg.png': (t) => 0.45 * ramp(t, SGT - 0.3, SGT + 0.3) * (1 - ramp(t, 27.5, 28.3)),
    'sing_my.png': (t) => 0.35 * ramp(t, COLS - 0.3, COLS + 0.3) * (1 - ramp(t, 27.5, 28.3)),
  },
  badges: [{lat: 1.47, lon: 103.89, on: [[BADGE_AT, DUR - 2.6]], label: 'PASIR GUDANG', big: '209', unit: 'IPU', sub: '10 PAGI, 16 OKT', slam: true}],
  pins: [],
  hits: [CR, COLS + 0.8, STAMP_AT, BADGE_AT],
  overlay: StraitHUD,
  top: ColdOpen,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: JAS, NEA, KPM, MOE SINGAPURA, KKM', Body: ParentCard},
  cues: [
    ...Array.from({length: N + 1}, (_, i) => ({at: DRAW[0] + (i / N) * (DRAW[1] - DRAW[0]), sfx: 'blip', vol: 0.1})),
    {at: CR, sfx: 'impact', vol: 0.85},
    {at: CR + 0.02, sfx: 'tear', vol: 0.55},
    {at: CR + 0.3, sfx: 'bell', vol: 0.35},
    {at: 3.5, sfx: 'whoosh', vol: 0.5},
    {at: COLS, sfx: 'ping', vol: 0.4},
    {at: COLS + 0.8, sfx: 'impact', vol: 0.6},
    ...SG_POINTS.map((_, i) => ({at: SGT + i * 0.18, sfx: 'blip', vol: 0.3})),
    {at: STAMP_AT, sfx: 'impact', vol: 0.65},
    ...cardCues(CARD[0], CARD[1]),
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 29.6, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarPasirGudang = makeRadar(pg);
