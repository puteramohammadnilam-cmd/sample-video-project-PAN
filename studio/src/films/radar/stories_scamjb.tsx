import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Arc3D, LL, Stamp} from './fxBold';

// Facts: research/radar_scam_iskandar_facts.md (18 Okt 2026). Five people aged 18 to 41 (3 Malaysians, a Chinese national
// and an Indonesian) answered social-media ads for "customer relations officer" at about RM3,000 a month; the job was a
// call centre in a luxury house in Iskandar Puteri that allegedly lured Singaporeans, mostly seniors, into fake investments
// promising 100% to 300%. Johor: 37 scam cases a day (Jan to Sep). The job ad on the phone is an illustration.
// Look v2, front cover card layout A.

const IP: LL = [1.4265, 103.6405];
const SG: LL = [1.3521, 103.8198];

const OPEN: [number, number] = [0, 4.4];
const AD: [number, number] = [4.6, 10.6];
const CALLS: [number, number] = [10.8, 15.0];
const DIAL: [number, number] = [15.2, 18.6];
const CARD = 18.8;
const CARD_END = 26.2;
const ASK: [number, number] = [26.4, 29.2];
const DUR = 29.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};

// ---------- 0 to 4.4 s: the raid ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(...IP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: Math.min(560, Math.max(330, p.x)), top: p.y - 150}}>
        <Stamp text="DISERBU POLIS" k={prog(t, 1.2, 1.5, STAMP)} size={42} rot={-6} />
      </div>
    </div>
  );
};

// ---------- 4.6 to 10.6 s: the ad, torn open; who was caught ----------
const TEAR = 'polygon(0 0, 100% 0, 100% 52%, 88% 47%, 74% 55%, 60% 46%, 46% 56%, 32% 47%, 18% 55%, 0 48%)';
const TEAR_B = 'polygon(0 48%, 18% 55%, 32% 47%, 46% 56%, 60% 46%, 74% 55%, 88% 47%, 100% 52%, 100% 100%, 0 100%)';
const AdScreen: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#F2EFE6', color: PAPER.ink, padding: '34px 30px', boxSizing: 'border-box'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 54, height: 54, borderRadius: '50%', background: '#CFCAB9'}} />
      <div>
        <div style={{width: 190, height: 18, borderRadius: 9, background: '#CFCAB9'}} />
        <div style={{width: 110, height: 14, borderRadius: 7, background: '#DEDACC', marginTop: 10}} />
      </div>
    </div>
    <div style={{marginTop: 34, background: PAPER.ink, color: AMBER, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, padding: '8px 14px', display: 'inline-block'}}>JAWATAN KOSONG</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, marginTop: 18}}>Pegawai Khidmat Pelanggan</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 78, lineHeight: 1, marginTop: 26, letterSpacing: -2}}>RM3,000</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: PAPER.mid}}>sebulan</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, marginTop: 30}}>Iskandar Puteri, Johor</div>
  </div>
);
const Person: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y + (1 - k) * 30})`} opacity={k}>
    <circle cx={0} cy={-118} r={24} fill={C.ink} />
    <path d="M -42 0 L -42 -50 Q -42 -84 -12 -88 L 12 -88 Q 42 -84 42 -50 L 42 0 Z" fill={C.ink} />
  </g>
);
const FLAGS = ['flag_malaysia_pd.svg', 'flag_malaysia_pd.svg', 'flag_malaysia_pd.svg', 'emblem_china_2020_pd.png', 'emblem_indonesia_pd.svg'];
const Ad: React.FC<{t: number}> = ({t}) => {
  const k = span(t, AD[0], AD[1], 0.35);
  if (k <= 0) return null;
  const pin = prog(t, AD[0], AD[0] + 0.5, ARRIVE);
  const tear = prog(t, 6.9, 7.5, CAMERA);
  const real = prog(t, 7.2, 7.6, ARRIVE);
  const ppl = (i: number) => prog(t, 8.3 + i * 0.12, 8.7 + i * 0.12, ARRIVE);
  const cap = prog(t, 9.0, 9.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, height: 820, background: 'radial-gradient(ellipse 85% 60% at 45% 50%, rgba(5,5,5,0.96), rgba(5,5,5,0.7) 70%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: 70, top: 300, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: LBL, opacity: pin}}>ILUSTRASI IKLAN</div>
      {/* phone */}
      <div style={{position: 'absolute', left: 70, top: 340, width: 440, height: 620, transform: `rotate(-3deg) translateY(${(1 - pin) * 60}px)`, borderRadius: 46, background: '#141414', border: '4px solid #3A3A37', padding: 14, boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 34, overflow: 'hidden', background: C.bg}}>
          {/* what the job really was, under the ad */}
          <div style={{position: 'absolute', inset: 0, padding: '0 30px', display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: real}}>
            <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: AMBER, fontWeight: 800}}>KERJA SEBENAR</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: C.ink, marginTop: 14}}>Pujuk warga emas Singapura melabur</div>
          </div>
          <div style={{position: 'absolute', inset: 0, clipPath: TEAR, transform: `translateY(${-tear * 330}px) rotate(${-tear * 7}deg)`}}>
            <AdScreen />
          </div>
          <div style={{position: 'absolute', inset: 0, clipPath: TEAR_B, transform: `translateY(${tear * 360}px) rotate(${tear * 6}deg)`}}>
            <AdScreen />
          </div>
        </div>
      </div>
      {/* the five arrested */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {FLAGS.map((_, i) => (
          <Person key={i} x={600 + i * 92} y={800} k={ppl(i)} />
        ))}
      </svg>
      {FLAGS.map((f, i) => (
        <div key={i} style={{position: 'absolute', left: 600 + i * 92 - 26, top: 814, width: 52, height: 36, opacity: ppl(i), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Img src={staticFile(`shared/assets/${f}`)} style={{maxWidth: 52, maxHeight: 36, objectFit: 'contain'}} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 552, right: 40, top: 868, opacity: cap, transform: `translateY(${(1 - cap) * 14}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: AMBER, lineHeight: 1}}>5 ditahan</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, marginTop: 6}}>Umur 18 hingga 41</div>
      </div>
    </div>
  );
};

// ---------- 10.8 to 15 s: calls across the strait ----------
const Calls: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = life(t, CALLS);
  if (k <= 0) return null;
  const pct = 100 + 200 * prog(t, CALLS[0] + 0.8, CALLS[0] + 2.0, CAMERA);
  const k2 = prog(t, CALLS[0] + 0.5, CALLS[0] + 0.9, ARRIVE);
  const k3 = prog(t, CALLS[0] + 2.2, CALLS[0] + 2.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {[0, 1, 2].map((i) => (
        <Arc3D key={i} proj={proj} a={IP} b={[SG[0] + (i - 1) * 0.03, SG[1] + (i - 1) * 0.02]} hKm={0.4 + i * 0.3} draw={prog(t, CALLS[0] + 0.1 + i * 0.25, CALLS[0] + 1.0 + i * 0.25, CAMERA)} live t={t} frame={frame} thin={i !== 1} />
      ))}
      <div style={{position: 'absolute', left: 64, right: 64, top: 760, opacity: k2, transform: `translateY(${(1 - k2) * 16}px)`, ...chipBox, borderColor: AMBER}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>JANJI UNTUNG PELABURAN</div>
        <div style={{display: 'flex', alignItems: 'flex-start', marginTop: 4, color: AMBER}}>
          <RollingNumber value={pct} digits={3} size={96} color={AMBER} />
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1}}>%</span>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, marginTop: 8, opacity: k3}}>Mangsa kebanyakannya warga emas, kata polis.</div>
      </div>
    </div>
  );
};

// ---------- 15.2 to 18.6 s: Johor's day ----------
const Dial: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DIAL);
  if (k <= 0) return null;
  const n = Math.round(37 * prog(t, DIAL[0] + 0.3, DIAL[0] + 1.5, CAMERA));
  const k2 = prog(t, DIAL[0] + 1.4, DIAL[0] + 1.8, ARRIVE);
  const cx = 250;
  const cy = 760;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, height: 420, background: 'linear-gradient(rgba(5,5,5,0), rgba(5,5,5,0.9) 25%, rgba(5,5,5,0.9) 75%, rgba(5,5,5,0))'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={cx} cy={cy} r={168} fill="rgba(5,5,5,0.85)" stroke="#3A3A37" strokeWidth={3} />
        {Array.from({length: 37}, (_, i) => {
          const a = (i / 37) * Math.PI * 2 - Math.PI / 2;
          const on = i < n;
          return <line key={i} x1={cx + Math.cos(a) * 128} y1={cy + Math.sin(a) * 128} x2={cx + Math.cos(a) * 158} y2={cy + Math.sin(a) * 158} stroke={on ? AMBER : '#2A2A28'} strokeWidth={9} strokeLinecap="round" />;
        })}
        <text x={cx} y={cy + 36} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={110} fill={AMBER}>37</text>
      </svg>
      <div style={{position: 'absolute', left: 460, right: 48, top: 640}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: C.ink}}>kes scam sehari di Johor</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: LBL, marginTop: 14, opacity: k2}}>9,897 kes Jan hingga Sep, naik 44% berbanding tahun lalu</div>
      </div>
    </div>
  );
};

// ---------- 26.4 to 29.2 s: who should filter the ads ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 640, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>MEREKA DIREKRUT MELALUI MEDIA SOSIAL</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Siapa patut tapis iklan kerja palsu di media sosial?</div>
    </div>
  );
};

const ScamOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Calls {...p} />
    <Ask t={p.t} />
  </div>
);
/** Unblurred layer: the ad and the dial stay sharp while the map camera moves behind them. */
const ScamTop: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Ad t={p.t} />
    <Dial t={p.t} />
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
      <Head title="IKLAN KERJA?" tag="18 OKT" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, 'PERTAMA', 'Semak nama syarikat dan nombor telefon di Semakmule PDRM.')}
      {row(370, 1.6, 'KEDUA', 'Semak dengan syarikat sebelum terima tawaran.')}
      {row(540, 2.8, 'KETIGA', 'Iklan di media sosial, temu duga di WhatsApp atau Telegram? Berhati-hati.')}
      <Band k={ramp(t, 4.4, 4.8)} big="SUDAH TERTIPU? 997" small="Pusat Respons Scam Kebangsaan" />
    </div>
  );
};

const JB = {lat: 1.36, lon: 103.68, alt: 200, tilt: 24, head: 0};
const STRAIT = {lat: 1.36, lon: 103.68, alt: 185, tilt: 26, head: 0};
const JOHOR = {lat: 1.95, lon: 103.35, alt: 520, tilt: 20, head: 0};
export const scamjb: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Scam'},
  coverCard: {
    layout: 'A',
    kicker: 'IKLAN KERJA RM3,000 SEBULAN',
    big: [{w: 'RUPANYA'}, {w: 'SCAM', s: 'a'}],
    sub: '5 ditahan di rumah mewah Iskandar Puteri, termuda 18 tahun',
    hero: {kind: 'map', pose: {lat: 1.36, lon: 103.68, alt: 200, tilt: 24}, hl: {'selatan_johor.png': 0.6}, marks: [{lat: IP[0], lon: IP[1], label: 'ISKANDAR PUTERI', side: 'left'}, {lat: SG[0], lon: SG[1], label: 'SINGAPURA', side: 'left'}]},
  },
  dur: DUR,
  date: '18//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Iklan kerja RM3,000', s: 'b'}],
    [{w: 'rupanya pusat', s: 'b'}],
    [{w: 'scam', s: 'a'}],
  ],
  brief: '5 ditahan di rumah mewah Iskandar Puteri, termuda 18 tahun.',
  pill: 'The Star',
  sources: [
    'malaymail.com/news/malaysia/2026/10/18/five-held-after-luxury-home-in-iskandar-puteri-allegedly-used-to-scam-singaporeans/239526',
    'asiaone.com/malaysia/5-arrested-after-luxury-home-johor-allegedly-used-scam-singaporeans',
    'thestar.com.my/news/nation/2026/10/14/average-of-37-scams-reported-daily-in-johor',
  ],
  barcode: ['PAKSI\\RADAR', '18.10.2026', 'ISKANDAR PUTERI'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 14, maskA: 'selatan_johor.png'},
  ],
  cam: [
    {t: 0, ...JB},
    {t: 4.2, ...JB, alt: 192},
    {t: 10.4, ...STRAIT},
    {t: CALLS[1], ...STRAIT, alt: 178},
    {t: 17.8, ...JOHOR},
    {t: CARD_END, ...JOHOR, alt: 560},
    {t: DUR, ...JOHOR, lat: 1.9, alt: 540},
  ],
  fillAlt: [60, 800],
  hl: {
    'selatan_johor.png': (t) => 0.5 * span(t, 0.2, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [
    {lat: IP[0], lon: IP[1], from: 0.4, to: 4.2, label: 'Iskandar Puteri', tone: 'amber', side: 'left'},
    {lat: SG[0], lon: SG[1], from: 0.9, to: 4.2, label: 'Singapura', side: 'left', icon: 'flag_singapore_pd.svg'},
    {lat: IP[0], lon: IP[1], from: 10.9, to: 15.0, label: 'ISKANDAR PUTERI', tone: 'amber', side: 'left'},
    {lat: SG[0], lon: SG[1], from: 11.2, to: 15.0, label: 'SINGAPURA', side: 'left', icon: 'flag_singapore_pd.svg'},
  ],
  overlay: ScamOverlay,
  top: ScamTop,
  hits: [1.2, 6.9],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: PDRM, POLIS JOHOR VIA THE STAR', Body: DoCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.2, sfx: 'impact', vol: 0.6},
    {at: AD[0], sfx: 'whoosh', vol: 0.4},
    {at: 6.9, sfx: 'tear', vol: 0.6},
    {at: 7.3, sfx: 'impact', vol: 0.4},
    ...[0, 1, 2, 3, 4].map((i) => ({at: 8.3 + i * 0.12, sfx: 'blip', vol: 0.25})),
    {at: CALLS[0] + 0.1, sfx: 'whoosh', vol: 0.35},
    {at: CALLS[0] + 0.8, sfx: 'decode', vol: 0.3},
    {at: DIAL[0] + 0.3, sfx: 'decode', vol: 0.3},
    {at: DIAL[0] + 1.5, sfx: 'ping', vol: 0.35},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarScamIskandar = makeRadar(scamjb);
