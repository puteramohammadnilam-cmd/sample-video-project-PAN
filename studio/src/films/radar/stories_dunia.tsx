import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, EmblemChip, MONO, PAPER, Seal} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Head, Rule, SEASIA, WORLD} from './card';
import {Arc3D, LL, Stamp} from './fxBold';
import {offsetKm} from './fxWeather';

// RADAR DUNIA, "one take, one planet" (24 Okt 2026, user pick of creative direction 1). One continuous camera flight:
// Taiwan, the Gulf, Kalimantan, then up over Malaysia, where three amber lines arrive at once.
// Facts: research/radar_dunia_facts.md.
// Taiwan (Bernama 24 Okt 11:49, Wisma Putra): Typhoon Champi, 2 Malaysians with minor injuries, stable, helped by the Malaysian
// Friendship and Trade Centre in Taipei; flights and ferries disrupted. Iran (Bernama-Anadolu 24 Okt): Trump at a Florida rally
// (Friday, US time) said the US may launch another operation if Iran won't negotiate. Malaysia (Bernama 24 Okt 16:05): Anwar,
// crude at USD120 to 130 a barrel, RON95 stays RM1.99, subsidy RM42 to 45 billion a year. Indonesia (BNPB via Bernama 24 Okt):
// about 22,595 ha still being fought as of 22 Okt, Central Kalimantan 16,097 ha; Malaysia (KLN, NRES) still awaiting Indonesia's
// full response on help (Fahmi, Bernama 23 Okt). Ending (user, 24 Okt): no question, a sign-off "berita dunia dalam 1 minit,
// berkaitan Malaysia: selesai". Look v2, cover layout C (map hero).

const OPEN: [number, number] = [0, 3.0];
const TW: [number, number] = [3.0, 8.0];
const GULF: [number, number] = [8.0, 16.0];
const KAL: [number, number] = [16.0, 22.4];
const FIN: [number, number] = [22.4, 25.0];
const CARD = 25.2;
const CARD_END = 30.0;
const SIGN: [number, number] = [30.2, 32.6];
const DUR = 32.8;
const TW_LINE: [number, number] = [5.4, 6.8];
const OIL: [number, number] = [12.2, GULF[1]];
const KAL_SEAL: [number, number] = [18.2, 19.4];
const SMOKE: [number, number] = [19.2, 20.4];
const KAL_LINE: [number, number] = [20.2, 21.2];

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag

const TAIWAN: LL = [23.7, 121.0];
const TAIPEI: LL = [25.03, 121.56];
const IRAN: LL = [32.4, 53.7];
const KL: LL = [3.14, 101.69];
const PUTRAJAYA: LL = [2.93, 101.69];
const KALTENG: LL = [-1.6, 113.4];
// BNPB, area still under firefighting as of 22 Okt (hectares), at rough province centres
const FIRES: {name: string; at: LL; ha: number}[] = [
  {name: 'Kalimantan Tengah', at: KALTENG, ha: 16097},
  {name: 'Sumatera Selatan', at: [-3.2, 104.2], ha: 2050},
  {name: 'Kalimantan Selatan', at: [-2.9, 115.3], ha: 1506},
  {name: 'Kalimantan Barat', at: [-0.1, 110.9], ha: 1370},
  {name: 'Jambi', at: [-1.6, 103.6], ha: 379},
];
const KM_PER_HA = 0.028;

/** Which stop the film is at, as a small counter in the top-left slot. */
const StopTag: React.FC<{n: number; name: string; k: number}> = ({n, name, k}) =>
  k > 0 ? (
    <div style={{...SLOT, opacity: k, display: 'flex', alignItems: 'baseline', gap: 14}}>
      <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 2}}>{n}/3</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: C.ink}}>{name}</div>
    </div>
  ) : null;

/** Bottom chip: one line plus a mono source/sub line. */
const Chip: React.FC<{k: number; big: string; sub: string; hot?: boolean; icon?: string}> = ({k, big, sub, hot, icon}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: 830, ...chipBox, borderColor: hot ? AMBER : DIM, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
      {icon ? <EmblemChip src={icon} size={70} k={k} /> : null}
      <div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: hot ? AMBER : C.ink}}>{big}</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{sub}</div>
      </div>
    </div>
  ) : null;

/** A country's seal (silver emblem in a ring of its flag colours) sitting on its own land, from the shared emblem set. */
const SealAt: React.FC<{proj: Proj; at: LL; k: number; frame: number; src: string; name: string; ring: [string, string]; flag?: boolean; size?: number}> = ({proj, at, k, ...rest}) => {
  if (k <= 0) return null;
  const p = proj(...at);
  return p.visible ? <Seal x={p.x} y={p.y} k={k} {...rest} /> : null;
};

/** Typhoon: four cloud bands spiralling into the eye over Taiwan, turning slowly. */
const Spiral: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0) return null;
  const spin = -t * 22; // degrees per second, anticlockwise in the north
  const arms = [0, 90, 180, 270].map((a0) => {
    const pts = Array.from({length: 40}, (_, i) => {
      const r = 40 + i * 11; // km
      const ang = a0 + spin + i * 9;
      return proj(...offsetKm(TAIWAN[0], TAIWAN[1], r, ang));
    });
    return pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  });
  const eye = proj(...TAIWAN);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <defs>
        <filter id="cloudblur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      {arms.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#F2F1EC" strokeWidth={46} strokeLinecap="round" opacity={0.18} filter="url(#cloudblur)" />
          <path d={d} fill="none" stroke="#F2F1EC" strokeWidth={6} strokeLinecap="round" opacity={0.55} strokeDasharray="30 18" strokeDashoffset={-t * 40} />
        </g>
      ))}
      <circle cx={eye.x} cy={eye.y} r={14} fill="none" stroke={AMBER} strokeWidth={4} />
    </svg>
  );
};

/** Pulse rings over Iran (where the threat is aimed), no route implied. */
const Pulse: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0) return null;
  const c = proj(...IRAN);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      {[0, 1, 2].map((i) => {
        const f = (t * 0.7 + i / 3) % 1;
        return <circle key={i} cx={c.x} cy={c.y} r={30 + f * 180} fill="none" stroke={AMBER} strokeWidth={4} opacity={0.8 * (1 - f)} />;
      })}
      <circle cx={c.x} cy={c.y} r={10} fill={AMBER} />
    </svg>
  );
};

/** Oil vs pump: the barrel price rises, the Malaysian pump stays at RM1.99, and the subsidy bar fills the gap. */
const OilPanel: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OIL, 0.45, 0.35);
  if (k <= 0) return null;
  const rise = prog(t, OIL[0] + 0.3, OIL[0] + 1.6, CAMERA);
  const gap = prog(t, OIL[0] + 1.6, OIL[0] + 2.8, CAMERA);
  const H = 300;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 520, height: 430, opacity: k, ...chipBox, padding: '18px 24px'}}>
      <div style={{position: 'absolute', left: 24, top: 18, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>HARGA DUNIA NAIK, HARGA PAM TETAP</div>
      {/* barrel gauge */}
      <div style={{position: 'absolute', left: 40, bottom: 70, width: 150, height: H, border: `2px solid ${DIM}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: H * (0.45 + 0.55 * rise), background: C.ink, opacity: 0.85}} />
      </div>
      <div style={{position: 'absolute', left: 40, bottom: 22, width: 150, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: LBL}}>MINYAK MENTAH</div>
      {/* the figure appears once the bar has risen: no made-up starting price */}
      <div style={{position: 'absolute', left: 200, top: 70, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink, opacity: prog(t, OIL[0] + 1.3, OIL[0] + 1.7, ARRIVE)}}>USD120–130</div>
      <div style={{position: 'absolute', left: 200, top: 122, fontFamily: MONO, fontSize: 22, color: LBL, opacity: prog(t, OIL[0] + 1.3, OIL[0] + 1.7, ARRIVE)}}>SETONG, KATA ANWAR</div>
      {/* pump */}
      <div style={{position: 'absolute', right: 40, bottom: 70, width: 220, height: H * 0.45, border: `3px solid ${AMBER}`, background: 'rgba(255,176,0,0.12)'}} />
      <div style={{position: 'absolute', right: 40, bottom: 70 + H * 0.45 + 10, width: 220, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 52, color: AMBER}}>RM1.99</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: LBL}}>RON95, KEKAL</div>
      {/* subsidy gap */}
      {gap > 0 ? (
        <div style={{position: 'absolute', right: 40, bottom: 70 + H * 0.45 + 74, width: 220, height: (H * 0.55 - 74) * gap, background: `repeating-linear-gradient(45deg, ${AMBER} 0 10px, transparent 10px 20px)`, opacity: 0.8}} />
      ) : null}
      <div style={{position: 'absolute', left: 200, top: 190, width: 300, opacity: gap, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: AMBER}}>Subsidi RM42–45 bilion setahun</div>
      <div style={{position: 'absolute', left: 200, top: 278, width: 300, opacity: gap, fontFamily: MONO, fontSize: 22, color: LBL}}>DITANGGUNG KERAJAAN</div>
    </div>
  );
};

/** Smoke columns per province (height = hectares still burning), grey with an ember base. */
const Smoke: React.FC<{proj: Proj; t: number; k: number}> = ({proj, t, k}) => {
  if (k <= 0) return null;
  const rise = prog(t, SMOKE[0], SMOKE[1], CAMERA);
  const cols = FIRES.map((f) => {
    const b = proj(...f.at);
    const tp = proj(f.at[0], f.at[1], f.ha * KM_PER_HA * rise);
    return {f, b, tp};
  }).sort((a, b) => a.b.y - b.b.y);
  const big = cols.find((c) => c.f.ha === 16097)!;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="smokecol" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F2F1EC" stopOpacity={0.75} />
            <stop offset="1" stopColor="#F2F1EC" stopOpacity={0.08} />
          </linearGradient>
          <filter id="smokeblur" x="-50%" y="-20%" width="200%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        {cols.map(({f, b, tp}) =>
          b.visible ? (
            <g key={f.name}>
              <ellipse cx={b.x} cy={b.y} rx={18} ry={7} fill={AMBER} opacity={0.85} />
              <line x1={b.x} y1={b.y} x2={tp.x} y2={tp.y} stroke="#F2F1EC" strokeOpacity={0.45} strokeWidth={f.ha > 5000 ? 40 : 22} strokeLinecap="round" filter="url(#smokeblur)" />
              <line x1={b.x} y1={b.y} x2={tp.x} y2={tp.y} stroke="#F2F1EC" strokeOpacity={0.7} strokeWidth={f.ha > 5000 ? 10 : 6} strokeLinecap="round" />
              {[0, 1, 2].map((i) => {
                const ph = (t * 0.5 + i / 3) % 1;
                return <circle key={i} cx={b.x + (tp.x - b.x) * ph + Math.sin(t + i) * 6} cy={b.y + (tp.y - b.y) * ph} r={10 + ph * 22} fill="#F2F1EC" opacity={0.18 * (1 - ph) * rise} />;
              })}
            </g>
          ) : null,
        )}
      </svg>
      {big.b.visible && rise > 0.6 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: prog(t, SMOKE[1] - 0.4, SMOKE[1], ARRIVE)}}>
          <line x1={330} y1={640} x2={big.tp.x} y2={big.tp.y} stroke={AMBER} strokeWidth={2.5} strokeDasharray="6 6" />
        </svg>
      ) : null}
      {big.b.visible && rise > 0.6 ? (
        <div style={{position: 'absolute', left: 64, top: 600, width: 270, opacity: prog(t, SMOKE[1] - 0.4, SMOKE[1], ARRIVE), ...chipBox, padding: '6px 12px', borderColor: AMBER}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1, color: AMBER}}>16,097 ha</div>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 4}}>KALIMANTAN TENGAH</div>
        </div>
      ) : null}
    </div>
  );
};

/** Map-bound layers (they move and blur with the camera). */
const DuniaOverlay: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const tw = life(t, TW, 0.3, 0.35);
  const gulf = life(t, GULF, 0.3, 0.35);
  const kal = life(t, KAL, 0.3, 0.35);
  const fin = life(t, [FIN[0], CARD], 0.3, 0.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <Spiral proj={proj} t={t} k={tw} />
      {tw > 0 ? <Arc3D proj={proj} a={TAIPEI} b={KL} hKm={700} draw={prog(t, TW_LINE[0], TW_LINE[1], CAMERA)} live t={t} frame={frame} /> : null}
      <Pulse proj={proj} t={t} k={gulf * (1 - prog(t, OIL[0], OIL[0] + 0.4, LEAVE))} />
      <Smoke proj={proj} t={t} k={kal} />
      {kal > 0 ? <Arc3D proj={proj} a={KALTENG} b={PUTRAJAYA} hKm={350} draw={prog(t, KAL_LINE[0], KAL_LINE[1], CAMERA)} live t={t} frame={frame} /> : null}
      {fin > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fin}}>
          <Arc3D proj={proj} a={TAIPEI} b={KL} hKm={700} draw={1} live t={t} frame={frame} thin />
          <Arc3D proj={proj} a={IRAN} b={KL} hKm={1500} draw={prog(t, FIN[0], FIN[0] + 1.2, CAMERA)} live t={t} frame={frame} thin />
          <Arc3D proj={proj} a={KALTENG} b={PUTRAJAYA} hKm={350} draw={1} live t={t} frame={frame} thin />
        </div>
      ) : null}
    </div>
  );
};

/** Words (stop tags, chips, the oil panel, the stamp, the sign-off): drawn on top and never blurred. */
const DuniaTop: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const tw = life(t, TW, 0.3, 0.35);
  const gulf = life(t, GULF, 0.3, 0.35);
  const kal = life(t, KAL, 0.3, 0.35);
  const fin = life(t, [FIN[0], CARD], 0.3, 0.2);
  const sign = life(t, SIGN, 0.4, 0.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <SealAt proj={proj} at={TAIWAN} k={life(t, [TW[0] + 0.4, TW_LINE[0] + 0.2], 0.9, 0.35)} frame={frame} src="silver_emblem_taiwan_pd.png" name="Taiwan" ring={['#FE0000', '#000095']} size={230} />
      <SealAt proj={proj} at={IRAN} k={life(t, [10.6, OIL[0]], 0.9, 0.35)} frame={frame} src="silver_emblem_iran_pd.png" name="Iran" ring={['#239F40', '#DA0000']} size={250} />
      <SealAt proj={proj} at={[-0.6, 111.0]} k={life(t, KAL_SEAL, 0.9, 0.35)} frame={frame} src="silver_emblem_indonesia_pd.png" name="Indonesia" ring={['#CE1126', '#F2F1EC']} size={250} />
      <SealAt proj={proj} at={[4.6, 101.9]} k={life(t, [FIN[0] + 1.0, CARD], 0.9, 0.2)} frame={frame} src="flag_malaysia_pd.svg" name="Malaysia" ring={['#010066', '#CC0001']} flag size={200} />
      <StopTag n={1} name="Taiwan" k={tw} />
      <Chip k={life(t, [TW[0] + 0.6, TW_LINE[0] + 0.4])} big="Taufan Champi landa Taiwan" sub="PENERBANGAN DAN FERI TERJEJAS" />
      <Chip k={life(t, [TW_LINE[0] + 0.6, TW[1]])} big="2 rakyat Malaysia cedera ringan, stabil" sub="WISMA PUTRA, 24 OKT: PEJABAT DI TAIPEI BANTU" hot />
      <StopTag n={2} name="Iran" k={gulf} />
      <Chip k={life(t, [GULF[0] + 2.8, OIL[0]])} big="Trump beri amaran operasi tentera baharu" sub="KE ATAS IRAN JIKA ENGGAN BERUNDING" icon="silver_emblem_amerika_syarikat_pd.png" />
      <OilPanel t={t} />
      <StopTag n={3} name="Indonesia" k={kal} />
      <Chip k={life(t, [KAL[0] + 1.6, KAL_LINE[0] + 0.3])} big="22,595 hektar masih terbakar" sub="BNPB INDONESIA, SETAKAT 22 OKT" />
      <Chip k={life(t, [KAL_LINE[0] + 0.4, KAL[1]])} big="Malaysia tunggu jawapan penuh Indonesia" sub="TAWARAN BANTUAN ASET, KATA FAHMI 23 OKT" hot />
      {fin > 0 ? (
        <div style={{position: 'absolute', left: 560, top: 640, opacity: fin}}>
          <Stamp text="3 BERITA, 3 KAITAN MALAYSIA" k={prog(t, FIN[0] + 1.3, FIN[0] + 1.75, STAMP)} size={34} rot={-4} />
        </div>
      ) : null}
      {sign > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 600, opacity: sign, transform: `translateY(${(1 - sign) * 20}px)`, ...chipBox, padding: '20px 24px'}}>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>BERITA DUNIA DALAM 1 MINIT</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: C.ink, marginTop: 8}}>Berkaitan Malaysia.</div>
          <div style={{position: 'relative', height: 110, marginTop: 10}}>
            <Stamp text="SELESAI" k={prog(t, SIGN[0] + 0.5, SIGN[0] + 0.95, STAMP)} size={64} rot={-6} style={{left: 190, top: 55}} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- card: the three links ----------
export const RECAP_ROWS: [string, string][] = [
  ['TAIWAN', '2 rakyat Malaysia cedera ringan, stabil.'],
  ['IRAN', 'Minyak naik. RON95 kekal RM1.99.'],
  ['INDONESIA', 'Tawaran bantuan Malaysia belum dijawab penuh.'],
];
const RecapCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="KAITAN MALAYSIA" tag="24 OKT" t={t} frame={frame} />
    <Rule />
    {RECAP_ROWS.map(([who, body], i) => {
      const k = prog(t, 0.4 + i * 1.1, 0.75 + i * 1.1, ARRIVE);
      return (
        <div key={who} style={{position: 'absolute', left: 64, right: 64, top: 205 + i * 165, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
          <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.12, marginTop: 8}}>{body}</div>
        </div>
      );
    })}
  </div>
);

const FIN_VIEW = {lat: 10, lon: 108, alt: 12000, tilt: 0, head: 0};
export const dunia: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'C',
    kicker: 'TAIWAN, IRAN, INDONESIA',
    big: [{w: '3 BERITA'}, {w: 'DUNIA', s: 'a'}],
    sub: 'Apa kaitan dengan Malaysia?',
    hero: {kind: 'map', pose: FIN_VIEW, hl: {'seasia_malaysia.png': 0.7, 'asia_malaysia.png': 0.7}},
  },
  dur: DUR,
  date: '24//OKT//2026',
  tag: 'DUNIA',
  headSize: 80,
  head: [
    [{w: '3 berita dunia,', s: 'b'}],
    [{w: 'apa kaitan', s: 'b'}],
    [{w: 'Malaysia?', s: 'a'}],
  ],
  brief: 'Taiwan, Iran dan Indonesia. Setiap satu ada kesan kepada rakyat Malaysia.',
  pill: 'Bernama',
  sources: ['bernama.com/bm/news.php?id=2624917', 'bernama.com/bm/news.php?id=2624856', 'bernama.com/bm/news.php?id=2625022', 'bernama.com/bm/news.php?id=2625015'],
  barcode: ['PAKSI\\RADAR', '24.10.2026', 'DUNIA'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'}, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, lat: 8, lon: 108, alt: 9000, tilt: 0, head: 0},
    {t: 0.4, lat: 8, lon: 108, alt: 9000, tilt: 0, head: 0},
    {t: 3.0, lat: 24.0, lon: 121.0, alt: 2200, tilt: 18, head: 0},
    {t: 5.0, lat: 24.0, lon: 121.0, alt: 2100, tilt: 18, head: 0},
    {t: 7.4, lat: 13.5, lon: 111.5, alt: 5600, tilt: 6, head: 0},
    {t: 8.0, lat: 13.5, lon: 111.5, alt: 5600, tilt: 6, head: 0},
    {t: 10.6, lat: 32.6, lon: 53.5, alt: 2600, tilt: 16, head: 0},
    {t: GULF[1], lat: 32.6, lon: 53.8, alt: 2500, tilt: 16, head: 0},
    // tilted so the smoke columns stand up off the land
    {t: 18.4, lat: -0.2, lon: 111.2, alt: 3600, tilt: 40, head: 0},
    {t: FIN[0], lat: -0.2, lon: 111.2, alt: 3500, tilt: 40, head: 0},
    {t: FIN[0] + 2.4, ...FIN_VIEW},
    {t: DUR, ...FIN_VIEW, alt: 12500},
  ],
  fillAlt: [400, 14000],
  hl: {
    'seasia_malaysia.png': (t) => 0.55 * prog(t, FIN[0], FIN[0] + 1.0, ARRIVE),
    'asia_malaysia.png': (t) => 0.55 * prog(t, FIN[0], FIN[0] + 1.0, ARRIVE),
  },
  badges: [],
  pins: [
  ],
  overlay: DuniaOverlay,
  top: DuniaTop,
  hits: [FIN[0] + 1.3],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: WISMA PUTRA, ANWAR, BNPB DAN FAHMI VIA BERNAMA (23 HINGGA 24 OKT)', Body: RecapCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.35},
    {at: TW[0], sfx: 'ping', vol: 0.35},
    {at: TW_LINE[0], sfx: 'decode', vol: 0.3},
    {at: GULF[0], sfx: 'whoosh', vol: 0.4},
    {at: 10.6, sfx: 'ping', vol: 0.35},
    {at: OIL[0], sfx: 'type', vol: 0.3},
    {at: OIL[0] + 1.6, sfx: 'blip', vol: 0.35},
    {at: KAL[0], sfx: 'whoosh', vol: 0.4},
    {at: SMOKE[0], sfx: 'decode', vol: 0.3},
    {at: KAL_LINE[0], sfx: 'decode', vol: 0.3},
    {at: FIN[0], sfx: 'whoosh', vol: 0.4},
    {at: FIN[0] + 1.3, sfx: 'impact', vol: 0.55},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: SIGN[0] + 0.5, sfx: 'impact', vol: 0.5},
  ],
};

export const RadarDunia = makeRadar(dunia);
