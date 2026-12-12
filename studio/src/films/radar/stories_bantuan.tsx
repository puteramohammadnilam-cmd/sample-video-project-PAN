import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_bantuan_prabowo_facts.md (claim table + 17 Okt double check). Prabowo said yes on 18 Sep and, per
// his Foreign Minister, again on 15 Okt; 30 days after Malaysia's 17 Sep offer the APMM CL-415 has not flown, and on 16 Okt
// Putrajaya said the package will be re-evaluated. Japan's 3 JSDF Chinooks flew in Kalbar 16 to 29 Sep (dates shown so the
// comparison stays fair). Both sides deny any refusal. Closing question chosen by the user.

const SUBANG: LL = [3.13, 101.55];
const KIJING: LL = [0.52, 108.91];
const PONTIANAK: LL = [-0.03, 109.33];
const KETAPANG: LL = [-1.85, 109.98];
const SMOKE: LL = [-0.1, 109.2]; // over Pontianak and the west Kalbar coast, where the route stops

const OPEN: [number, number] = [0, 3.4];
const JAPAN: [number, number] = [3.7, 8.8];
const ROUTE: [number, number] = [9.2, 12.4];
const YES: [number, number] = [14.6, 16.4];
const CARD = 16.6;
const CARD_END = 24.0;
const END: [number, number] = [24.2, 27.6];
const DUR = 28;
const STAMP1 = 14.9;
const STAMP2 = 15.5;

/** In with ARRIVE, out with LEAVE (one scene at a time). */
const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${AMBER}`, padding: '12px 18px', fontFamily: MONO, boxSizing: 'border-box'};
const lerp = (a: LL, b: LL, k: number): LL => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

/** The parked plane: real photo, leader line to Subang. */
const PlaneCard: React.FC<{t: number; k: number; proj: OverlayProps['proj']}> = ({k, proj}) => {
  if (k <= 0) return null;
  const s = proj(...SUBANG);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={s.x} y1={s.y} x2={150} y2={560} stroke={C.ink} strokeWidth={3} />
        <circle cx={s.x} cy={s.y} r={11} fill={AMBER} />
      </svg>
      <div style={{position: 'absolute', left: 80, top: 560, width: 400, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{border: `3px solid ${AMBER}`, height: 232, overflow: 'hidden', background: '#111'}}>
          <Img src={staticFile('shared/assets/cl415_apmm_m71-01_2017_ccbysa.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 60%', filter: 'saturate(0.55) contrast(1.05)'}} />
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.bg, background: AMBER, display: 'inline-block', padding: '2px 10px', marginTop: 8}}>CL-415 APMM</div>
        <div style={{fontFamily: MONO, fontSize: 17, color: '#BDBCB6', marginTop: 4}}>Foto fail: Subang, 2017</div>
      </div>
    </div>
  );
};

/** Day counter since the 17 Sep offer. */
const Days: React.FC<{t: number; k: number; from: number}> = ({t, k, from}) => {
  if (k <= 0) return null;
  const v = 1 + 29 * prog(t, from, from + 1.4, CAMERA);
  return (
    <div style={{position: 'absolute', left: 510, top: 560, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
      <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>SEJAK TAWARAN 17 SEP</div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 12}}>
        <span style={{fontSize: 30, fontWeight: 800, color: C.ink, marginBottom: 12}}>HARI KE</span>
        <RollingNumber value={v} digits={2} size={92} />
      </div>
      <div style={{fontSize: 22, fontWeight: 800, color: C.ink}}>Belum terbang</div>
    </div>
  );
};

// ---------- 0 to 3.4 s ----------
const Opening: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3);
  return (
    <>
      <PlaneCard t={t} k={k} proj={proj} />
      <Days t={t} k={k} from={0.2} />
    </>
  );
};

// ---------- 3.7 to 8.8 s: Japan's Chinooks in Kalbar ----------
const Chinook: React.FC<{x: number; y: number; rot: number; frame: number}> = ({x, y, rot, frame}) => (
  <svg width={110} height={110} viewBox="-55 -55 110 110" style={{position: 'absolute', left: x - 55, top: y - 55, transform: `rotate(${rot}deg)`, overflow: 'visible', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.6))'}}>
    <rect x={-9} y={-34} width={18} height={68} rx={9} fill={C.ink} stroke={C.bg} strokeWidth={2} />
    {[-24, 24].map((cy) => (
      <g key={cy} transform={`translate(0 ${cy}) rotate(${(frame * 37 + cy * 3) % 360})`}>
        <circle r={24} fill="rgba(240,239,233,0.16)" />
        <line x1={-24} y1={0} x2={24} y2={0} stroke={C.ink} strokeWidth={3} />
        <line x1={0} y1={-24} x2={0} y2={24} stroke={C.ink} strokeWidth={3} />
      </g>
    ))}
  </svg>
);
/** Splash ring where water drops. */
const Splash: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 1.2) return null;
  const r = 20 + 70 * ramp(t, 0, 1.2);
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: '4px solid #E8F4FF', opacity: 0.85 * (1 - t / 1.2)}} />;
};
const HELI_OFF = [[0, 0], [-60, 36], [58, 40]] as const;
const Japan: React.FC<{t: number; frame: number; proj: OverlayProps['proj']}> = ({t, frame, proj}) => {
  const k = life(t, JAPAN);
  if (k <= 0) return null;
  // legs: Kijing -> Pontianak -> Ketapang -> out to the north
  const leg1 = prog(t, 4.4, 5.5, CAMERA);
  const leg2 = prog(t, 6.0, 7.2, CAMERA);
  const leg3 = prog(t, 7.9, 8.8, CAMERA);
  const at = leg3 > 0 ? lerp(KETAPANG, [3.0, 110.6], leg3) : leg2 > 0 ? lerp(PONTIANAK, KETAPANG, leg2) : lerp(KIJING, PONTIANAK, leg1);
  const nxt = leg3 > 0 ? ([3.0, 110.6] as LL) : leg2 > 0 ? KETAPANG : PONTIANAK;
  const p = proj(...at);
  const q = proj(...nxt);
  const rot = (Math.atan2(q.x - p.x, -(q.y - p.y)) * 180) / Math.PI;
  const pon = proj(...PONTIANAK);
  const ket = proj(...KETAPANG);
  const tons = 5 + 215 * prog(t, 5.6, 7.8, CAMERA);
  const k2 = prog(t, 5.6, 6.0, ARRIVE);
  const place = (pt: {x: number; y: number}, name: string, kk: number) => (
    <div style={{position: 'absolute', left: pt.x + 26, top: pt.y - 16, opacity: kk, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.ink, background: 'rgba(5,5,5,0.7)', padding: '2px 8px'}}>{name}</div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {place(pon, 'PONTIANAK', prog(t, 5.4, 5.8, ARRIVE))}
      {place(ket, 'KETAPANG', prog(t, 7.0, 7.4, ARRIVE))}
      <Splash x={pon.x} y={pon.y} t={t - 5.6} />
      <Splash x={pon.x - 30} y={pon.y + 24} t={t - 5.9} />
      <Splash x={ket.x} y={ket.y} t={t - 7.3} />
      <Splash x={ket.x + 26} y={ket.y - 20} t={t - 7.6} />
      {HELI_OFF.map(([dx, dy], i) => (
        <Chinook key={i} x={p.x + dx} y={p.y + dy} rot={rot} frame={frame} />
      ))}
      <div style={{position: 'absolute', left: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 54, height: 54, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <Img src={staticFile('shared/assets/emblem_japan_pd.svg')} style={{width: 40, height: 40, objectFit: 'contain'}} />
          </div>
          <div>
            <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>JEPUN, 16 HINGGA 29 SEP</div>
            <div style={{fontSize: 24, fontWeight: 800, color: C.ink}}>3 helikopter Chinook</div>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 8, opacity: k2}}>
          <RollingNumber value={tons} digits={3} size={78} />
          <span style={{fontSize: 26, fontWeight: 800, color: C.ink, marginBottom: 10}}>tan air</span>
        </div>
        <div style={{fontSize: 21, color: C.ink, opacity: k2}}>40 operasi, kemudian pulang</div>
      </div>
    </div>
  );
};

// ---------- 9.2 to 12.4 s: the route stops at the smoke ----------
const Smoke: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const k = span(t, ROUTE[0] + 0.6, ROUTE[1], 0.5);
  if (k <= 0) return null;
  const c = proj(...SMOKE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, pointerEvents: 'none'}}>
      {Array.from({length: 8}, (_, i) => {
        const ang = (i / 8) * Math.PI * 2 + t * 0.15;
        const x = c.x + Math.cos(ang) * 70 + (i % 3) * 30;
        const y = c.y + Math.sin(ang) * 120;
        return <div key={i} style={{position: 'absolute', left: x - 170, top: y - 110, width: 340, height: 220, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(205,199,186,0.8), rgba(205,199,186,0) 70%)', filter: 'blur(6px)'}} />;
      })}
    </div>
  );
};
const Route: React.FC<{t: number; frame: number; proj: OverlayProps['proj']}> = ({t, frame, proj}) => {
  const k = life(t, ROUTE);
  if (k <= 0) return null;
  const draw = 0.82 * prog(t, 10.1, 11.4, CAMERA);
  const pts = Array.from({length: 33}, (_, i) => proj(...lerp(SUBANG, PONTIANAK, (i / 32) * draw)));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const end = pts[pts.length - 1];
  const kl = prog(t, 11.3, 11.7, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {draw > 0 ? <path d={d} stroke={AMBER} strokeWidth={5} strokeDasharray="16 12" fill="none" strokeLinecap="round" /> : null}
        {draw > 0.8 ? <circle cx={end.x} cy={end.y} r={10} fill="none" stroke={AMBER} strokeWidth={4} /> : null}
      </svg>
      <div style={{position: 'absolute', left: 510, top: 800, width: 490, opacity: kl, transform: `translateY(${(1 - kl) * 14}px)`, ...chipBox}}>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>INDONESIA, 14 OKT (MENURUT WISMA PUTRA)</div>
        <div style={{fontSize: 26, fontWeight: 800, color: C.ink, lineHeight: 1.2, marginTop: 4}}>{decode('Asap amat tebal dan berbahaya untuk terbang', kl, frame, 21)}</div>
      </div>
    </div>
  );
};

// ---------- 14.6 to 16.4 s: two yeses ----------
const Yes: React.FC<{t: number}> = ({t}) => {
  const k = life(t, YES, 0.35, 0.25);
  if (k <= 0) return null;
  const row = (top: number, when: string, what: string, at: number) => (
    <div style={{position: 'absolute', left: 80, right: 80, top, ...chipBox, opacity: prog(t, at - 0.35, at, ARRIVE)}}>
      <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>{when}</div>
      <div style={{fontSize: 26, fontWeight: 800, color: C.ink, marginTop: 4}}>{what}</div>
      <div style={{position: 'absolute', right: 130, top: 46}}>
        <Stamp text="SETUJU" k={prog(t, at, at + 0.3, STAMP)} size={52} rot={-8} />
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {row(640, '18 SEP, HAMBALANG', 'Prabowo sambut tawaran Malaysia', STAMP1)}
      {row(760, '15 OKT, JAKARTA', 'Menlu: Presiden sudah setuju', STAMP2)}
    </div>
  );
};

// ---------- 24.2 to 27.6 s: the user's question ----------
const End: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, END);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, borderWidth: 3}}>
      <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>BNPB, 13 OKT</div>
      <div style={{fontSize: 24, color: C.ink, marginTop: 4}}>Api di tanah gambut boleh marak semula.</div>
      <div style={{fontSize: 40, fontWeight: 800, color: AMBER, lineHeight: 1.15, marginTop: 14}}>{decode('Adakah bantuan ini berkesan untuk selesaikan masalah jerebu secara short term?', prog(t, END[0] + 0.4, END[0] + 1.3), frame, 11)}</div>
    </div>
  );
};

const BantuanMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    <Smoke t={t} proj={proj} />
    <Opening t={t} proj={proj} />
    <Japan t={t} frame={frame} proj={proj} />
    <Route t={t} frame={frame} proj={proj} />
    <PlaneCard t={t} k={life(t, ROUTE)} proj={proj} />
    <Yes t={t} />
    <End t={t} frame={frame} />
  </div>
);

const BantuanCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: React.ReactNode) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 20, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '2px 10px'}}>{who}</div>
        <div style={{fontSize: 29, lineHeight: 1.28, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SIAPA CAKAP APA" tag="17 OKT" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, 'JAKARTA, 14 OKT', <><b>"Tak ada kata kita menolak bantuan."</b> Masih berproses.</>)}
      {row(390, 1.4, 'FAHMI, 16 OKT', <>Bantuan yang ditawar sebulan lalu <b>perlu dinilai semula</b>, sebab api merebak meluas.</>)}
      {row(610, 2.4, 'ZAHID, 17 OKT', <>Terima kasih kepada Prabowo. <b>Bantuan kecil, tapi Malaysia sedia hantar.</b></>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '28px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - prog(t, 3.6, 4.0, ARRIVE)) * 100}% 0 0)`}}>
        <div style={{fontSize: 50, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1.05}}>ISNIN 19 OKT: MESYUARAT PM</div>
        <div style={{fontSize: 23, color: C.ink, marginTop: 12, lineHeight: 1.3}}>Maklumat lanjut tentang bantuan selepas mesyuarat itu, kata Fahmi.</div>
      </div>
    </div>
  );
};

const WIDE = {lat: 0.8, lon: 105.9, alt: 4000, tilt: 6, head: 0};
const KALBAR = {lat: -0.5, lon: 109.4, alt: 1700, tilt: 26, head: 0};
const JKT = {lat: -7.0, lon: 106.85, alt: 1800, tilt: 10, head: 0};
export const bantuan: Story = {
  motion: 'grammar',
  label: {series: 'RADAR', topic: 'Jerebu'},
  dur: DUR,
  date: '17//OKT//2026',
  tag: 'TERKINI',
  headSize: 58,
  head: [
    [{w: 'PRABOWO SETUJU.', s: 'b'}],
    [{w: 'PESAWAT MALAYSIA', s: 'b'}],
    [{w: 'BELUM TERBANG', s: 'a'}],
  ],
  brief: 'Indonesia kata setuju terima bantuan pada 18 Sep dan 15 Okt. 30 hari selepas tawaran, pesawat Malaysia belum terbang. Helikopter Jepun pula padam api di Kalimantan Barat, 16 hingga 29 Sep.',
  pill: 'Antara, Bernama, BNPB',
  sources: [
    'bali.antaranews.com/berita/415697',
    'bernama.com/en/world/news.php?id=2621008',
    'thestar.com.my/news/nation/2026/10/17/indonesias-acceptance-of-foreign-help-on-haze-welcomed',
    'nasional.kompas.com/read/2026/09/30/16572121',
  ],
  barcode: ['PAKSI\\RADAR', '17.10.2026', 'SUBANG/KALBAR/JAKARTA'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png', maskB: 'seasia_idn.png'},
    {tex: 'kalbar.jpg', box: [108.4, -3.4, 112.8, 2.4], height: 'kalbar_h.png', reliefKm: 14, maskA: 'kalbar_idn.png'},
  ],
  cam: [
    {t: 0, ...WIDE, alt: 4300, lat: 0.9, lon: 105.7},
    {t: 3.4, ...WIDE},
    {t: 6.0, ...KALBAR},
    {t: 8.8, ...KALBAR, lat: -0.75, lon: 109.5, alt: 1650, tilt: 27, head: 2}, // near still while the Chinooks work
    {t: 11.4, ...WIDE},
    {t: 12.4, ...WIDE},
    {t: 14.8, ...JKT},
    {t: 16.4, ...JKT}, // hold still while the stamps land
    {t: CARD_END, lat: -3.0, lon: 106.0, alt: 2600, tilt: 8, head: 0},
    {t: DUR, ...WIDE, alt: 4300, lat: 0.9, lon: 105.7},
  ],
  fillAlt: [400, 4000],
  hl: {
    'seasia_malaysia.png': light(0.3, 3.4),
    'kalbar_idn.png': (t) => 0.4 * span(t, 3.8, 8.8, 0.5),
    'seasia_idn.png': light(13.0, 16.4),
  },
  badges: [],
  pins: [
    {lat: KIJING[0], lon: KIJING[1], from: 3.9, to: 6.0, label: 'KIJING', sub: 'CHINOOK TIBA 10 SEP', side: 'left'},
    {lat: -6.2, lon: 106.82, from: 14.6, to: 16.4, label: 'JAKARTA', side: 'left', tone: 'ink'},
    {lat: -6.55, lon: 106.93, from: 14.7, to: 16.4, label: 'HAMBALANG', side: 'left', tone: 'ink'},
  ],
  overlay: BantuanMap,
  hits: [STAMP1, STAMP2],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: ANTARA, BERNAMA, IDN TIMES, THE STAR, KOMPAS', Body: BantuanCard},
  cues: [
    {at: 0.2, sfx: 'blip', vol: 0.3},
    {at: 1.6, sfx: 'ping', vol: 0.4},
    {at: JAPAN[0], sfx: 'whoosh', vol: 0.35},
    {at: 4.4, sfx: 'flyby', vol: 0.4},
    {at: 5.6, sfx: 'rain', vol: 0.3},
    {at: 7.3, sfx: 'rain', vol: 0.3},
    {at: 7.9, sfx: 'flyby', vol: 0.35},
    {at: ROUTE[0], sfx: 'whoosh', vol: 0.3},
    {at: 11.3, sfx: 'type', vol: 0.3},
    {at: 12.6, sfx: 'whoosh', vol: 0.3},
    {at: STAMP1, sfx: 'impact', vol: 0.6},
    {at: STAMP2, sfx: 'impact', vol: 0.6},
    ...cardCues(CARD, CARD_END),
    {at: END[0] + 0.4, sfx: 'type', vol: 0.3},
    {at: 27.6, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarBantuanPrabowo = makeRadar(bantuan);
