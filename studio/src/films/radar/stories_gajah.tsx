import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Rule, WORLD} from './card';
import {Arc3D, LL} from './fxBold';

// Facts: research/radar_gajah_osaka_facts.md (19 Okt 2026). Activist (with an Oxford elephant expert): Dara, Amoi and Kelat
// at Tennoji Zoo, Osaka, show repeated head swinging and shaking, a sign of severe stress; Kelat 6 to 7 musth episodes in
// 7 months vs 1 to 2 a year. MPT declined to comment today (said in August they were healthy). 25-year deal since 2022;
// NRES urged talks to bring them back in April. Literal drawings only. Look v2, cover layout C (map hero).

const OPEN: [number, number] = [0, 5.0];
const ELE: [number, number] = [5.0, 11.0];
const MUSTH: [number, number] = [11.2, 16.4];
const SIDES: [number, number] = [16.6, 21.6];
const CARD = 21.8;
const CARD_END = 27.4;
const ASK: [number, number] = [27.6, 30.6];
const DUR = 30.8;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const TAIPING: LL = [4.8495, 100.7432];
const OSAKA: LL = [34.6513, 135.5063];
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)'}} />;

// ---------- 0 to 5 s: Taiping to Osaka ----------
const Opening: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const draw = prog(t, 1.0, 2.6, CAMERA);
  const mid = proj(20.0, 118.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={TAIPING} b={OSAKA} hKm={900} draw={draw} t={t} frame={frame} />
      <div style={{position: 'absolute', left: mid.x - 20, top: mid.y - 10, opacity: prog(t, 2.4, 2.8, ARRIVE), ...chipBox, padding: '8px 16px', borderColor: AMBER}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: AMBER, whiteSpace: 'nowrap'}}>Mac 2026</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: LBL, whiteSpace: 'nowrap'}}>3 GAJAH DIHANTAR</div>
      </div>
    </div>
  );
};

/** Side-view elephant; the head swings by `swing` degrees around the neck. */
const Elephant: React.FC<{x: number; y: number; s: number; swing: number; color?: string; name: string; k: number}> = ({x, y, s, swing, color = C.ink, name, k}) => (
  <g opacity={k} transform={`translate(${x} ${y + (1 - k) * 20}) scale(${s})`}>
    {[-55, -22, 14, 42].map((lx) => (
      <rect key={lx} x={lx} y={22} width={22} height={58} rx={8} fill="#2A2A25" stroke={color} strokeWidth={4} />
    ))}
    <ellipse cx={0} cy={0} rx={72} ry={50} fill="#2A2A25" stroke={color} strokeWidth={4} />
    <path d="M -70 -6 q -16 12 -10 34" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
    <g transform={`rotate(${swing} 58 -24)`}>
      <ellipse cx={64} cy={-22} rx={20} ry={30} fill="#2A2A25" stroke={color} strokeWidth={4} />
      <circle cx={88} cy={-26} r={32} fill="#2A2A25" stroke={color} strokeWidth={4} />
      <path d="M 112 -14 q 22 34 4 70" fill="none" stroke={color} strokeWidth={13} strokeLinecap="round" />
      <path d="M 112 -14 q 22 34 4 70" fill="none" stroke="#2A2A25" strokeWidth={6} strokeLinecap="round" />
      <circle cx={98} cy={-34} r={4} fill={color} />
    </g>
    <text x={10} y={125} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} fill={color}>{name}</text>
  </g>
);

// ---------- 5 to 11 s: the behaviour, drawn literally (head swinging and shaking) ----------
const Behaviour: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ELE);
  if (k <= 0) return null;
  const sw = (ph: number) => Math.sin((t - 5.6) * 4.2 + ph) * 12 * prog(t, 5.8, 6.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>DAKWAAN AKTIVIS, 19 OKT</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Elephant x={175} y={690} s={1.15} swing={sw(0)} name="Dara" k={prog(t, 5.2, 5.6, ARRIVE)} />
        <Elephant x={480} y={706} s={0.98} swing={sw(1.3)} name="Amoi" k={prog(t, 5.4, 5.8, ARRIVE)} />
        <Elephant x={780} y={680} s={1.3} swing={sw(2.4)} name="Kelat" k={prog(t, 5.6, 6.0, ARRIVE)} />
      </svg>
      <div style={{position: 'absolute', left: 64, right: 120, top: 862, opacity: prog(t, 6.6, 7.0, ARRIVE)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>Asyik menggeleng dan mengayun kepala.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: LBL, marginTop: 6}}>Tanda tertekan teruk, kata aktivis dan pakar gajah Oxford.</div>
      </div>
    </div>
  );
};

/** Month boxes with dots: the literal count comparison. */
const Strip: React.FC<{y: number; k: number; months: number; dots: number; label: string; big: string; hero?: boolean; t: number; at: number}> = ({y, k, months, dots, label, big, hero, t, at}) => {
  const W = 840 / 12;
  return (
    <div style={{position: 'absolute', left: 64, top: y, opacity: k}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: hero ? AMBER : LBL}}>{label}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: hero ? AMBER : C.ink, marginTop: 4}}>{big}</div>
      <svg width={900} height={70} style={{marginTop: 8}}>
        {Array.from({length: 12}, (_, i) => (
          <rect key={i} x={i * W} y={4} width={W - 8} height={56} rx={6} fill={i < months ? '#2A2A25' : 'none'} stroke={i < months ? '#5E5D58' : '#2A2A25'} strokeWidth={2} />
        ))}
        {Array.from({length: dots}, (_, i) => {
          const pos = ((i + 0.5) / dots) * months;
          const c = prog(t, at + i * 0.18, at + i * 0.18 + 0.2, ARRIVE);
          const maybe = i === dots - 1;
          return <circle key={i} cx={pos * W - 4} cy={32} r={14 * c} fill={maybe ? 'none' : hero ? AMBER : C.ink} stroke={hero ? AMBER : C.ink} strokeWidth={4} strokeDasharray={maybe ? '5 4' : undefined} />;
        })}
      </svg>
    </div>
  );
};

// ---------- 11.2 to 16.4 s: Kelat's count vs normal ----------
const Musth: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MUSTH);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, right: 120, top: 560, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL, opacity: prog(t, 11.3, 11.7, ARRIVE)}}>Musth: tempoh hormon gajah jantan memuncak.</div>
      <Strip y={620} k={prog(t, 11.6, 12.0, ARRIVE)} months={7} dots={7} label="KELAT, MAC HINGGA OKT" big="6 hingga 7 kali dalam 7 bulan" hero t={t} at={12.1} />
      <Strip y={810} k={prog(t, 13.8, 14.2, ARRIVE)} months={12} dots={2} label="BIASA, GAJAH JANTAN" big="1 hingga 2 kali setahun" t={t} at={14.3} />
    </div>
  );
};

// ---------- 16.6 to 21.6 s: both sides ----------
const Sides: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SIDES);
  if (k <= 0) return null;
  const col = (x: number, at: number, who: string, big: string, small: string, hero?: boolean) => {
    const c = prog(t, at, at + 0.4, ARRIVE);
    return (
      <div style={{position: 'absolute', left: x, top: 600, width: 456, minHeight: 330, opacity: c, transform: `translateY(${(1 - c) * 20}px)`, ...chipBox, borderColor: hero ? AMBER : '#3A3A37'}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: hero ? AMBER : LBL}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.1, color: C.ink, marginTop: 10}}>{big}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.2, color: LBL, marginTop: 10}}>{small}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      {col(64, 16.8, 'AKTIVIS', 'Tertekan. Bawa pulang.', 'Minta penilaian veterinar bebas.', true)}
      {col(560, 17.9, 'MPT, OGOS LALU', 'Sihat dan aktif.', 'Dipantau doktor haiwan Zoo Tennoji.')}
      <div style={{position: 'absolute', left: 64, top: 945, opacity: prog(t, 19.2, 19.6, ARRIVE), fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink}}>Hari ini, MPT enggan komen.</div>
    </div>
  );
};

// ---------- 27.6 to 30.6 s: the ask ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>AKTIVIS GESA, MPT BELUM KOMEN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Bila patut penilaian veterinar bebas dibuat?</div>
    </div>
  );
};

const GajahOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Behaviour t={p.t} />
    <Musth t={p.t} />
    <Sides t={p.t} />
    <Ask t={p.t} />
  </div>
);

const DealCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const bar = prog(t, 0.6, 1.8, CAMERA);
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.16, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="25 TAHUN" tag="PERJANJIAN 2022" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, right: 64, top: 205}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44}}>Baru 7 bulan di Osaka</div>
        <div style={{height: 34, background: '#D9D6CC', marginTop: 12, position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(7 / 300) * 100 * bar}%`, minWidth: bar > 0 ? 8 : 0, background: PAPER.ink}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 22, color: PAPER.mid, marginTop: 6}}><span>MAC 2026</span><span>2051</span></div>
      </div>
      {row(400, 1.8, 'DITANDATANGANI', 'Zoo Taiping dengan Zoo Tennoji, 2022.')}
      {row(560, 3.0, 'APRIL LALU', 'Menteri NRES gesa Zoo Taiping runding bawa pulang.')}
      <Band k={ramp(t, 4.4, 4.8)} big="MPT BELUM KOMEN" small="Kenyataan rasmi akan dikeluarkan 'bila tiba masanya'." />
    </div>
  );
};

const VIEW = {lat: 16.4, lon: 117.5, alt: 21000, tilt: 0, head: -15};
export const gajah: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Haiwan'},
  coverCard: {
    layout: 'C',
    kicker: 'DARA, AMOI, KELAT DI OSAKA',
    big: [{w: 'GAJAH KITA'}, {w: 'TERTEKAN?', s: 'a'}],
    sub: 'Aktivis gesa penilaian veterinar bebas',
    hero: {kind: 'map', pose: {...VIEW, alt: 20500}, hl: {'asia_my_jp.png': 0.5}, marks: [{lat: TAIPING[0], lon: TAIPING[1], label: 'Zoo Taiping', side: 'right'}, {lat: OSAKA[0], lon: OSAKA[1], label: 'Zoo Tennoji, Osaka', side: 'left'}]},
  },
  dur: DUR,
  date: '19//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Gajah kita di Osaka', s: 'b'}],
    [{w: 'tunjuk tanda tertekan,', s: 'a'}],
    [{w: 'kata aktivis', s: 'b'}],
  ],
  brief: 'Dara, Amoi dan Kelat dihantar ke Jepun Mac lalu bawah perjanjian 25 tahun.',
  pill: 'Harian Metro, Kosmo',
  sources: [
    'hmetro.com.my/mutakhir/2026/10/1424856 (19 Okt)',
    'kosmo.com.my/2026/05/06/dara-amoi-dan-kelat-akan-berada-di-jepun-selama-25-tahun-2',
    'kosmo.com.my/2026/04/29/nres-desak-zoo-taiping-mula-rundingan-bawa-pulang-dak',
  ],
  barcode: ['PAKSI\\RADAR', '19.10.2026', 'OSAKA'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA, maskA: 'asia_my_jp.png'}],
  cam: [
    {t: 0, ...VIEW},
    {t: DUR, ...VIEW, alt: 20500},
  ],
  fillAlt: [100, 30000],
  hl: {'asia_my_jp.png': (t) => 0.5 * span(t, 0.2, DUR - 0.6, 0.5)},
  badges: [],
  pins: [
    {lat: TAIPING[0], lon: TAIPING[1], from: 0.4, to: 4.9, label: 'Zoo Taiping', sub: 'Perak', tone: 'amber', side: 'right'},
    {lat: OSAKA[0], lon: OSAKA[1], from: 2.4, to: 4.9, label: 'Osaka', sub: 'Zoo Tennoji', tone: 'amber', side: 'left'},
  ],
  overlay: GajahOverlay,
  hits: [2.6, 12.1, 16.8],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: AKTIVIS VIA HARIAN METRO (19 OKT 2026); MPT (KOSMO, 6 MEI 2026); NRES (KOSMO, 29 APR 2026)', Body: DealCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'whoosh', vol: 0.4},
    {at: 2.4, sfx: 'ping', vol: 0.35},
    {at: 2.6, sfx: 'impact', vol: 0.5},
    {at: ELE[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2].map((i) => ({at: 5.2 + i * 0.2, sfx: 'blip', vol: 0.28})),
    {at: 6.6, sfx: 'type', vol: 0.3},
    {at: MUSTH[0], sfx: 'whoosh', vol: 0.35},
    ...Array.from({length: 7}, (_, i) => ({at: 12.1 + i * 0.18, sfx: 'ping', vol: 0.22})),
    {at: 14.3, sfx: 'ping', vol: 0.25},
    {at: SIDES[0], sfx: 'whoosh', vol: 0.35},
    {at: 16.8, sfx: 'impact', vol: 0.45},
    {at: 19.2, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarGajahOsaka = makeRadar(gajah);
