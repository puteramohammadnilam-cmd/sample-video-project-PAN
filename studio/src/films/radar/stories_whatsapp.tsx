import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';

// Facts: research/radar_whatsapp_ekyc_facts.md (18 Okt 2026). Fahmi: the government is studying eKYC and age checks for
// messaging apps; WhatsApp sets its own minimum age of 16, end-to-end encryption makes it hard to monitor, and it is not
// covered by the Online Safety Act 2025; MCMC will engage Meta. Social media has had compulsory age checks since 1 Jun 2026.
// Look v2, cover layout A (map hero). v2 (19 Okt): umbrella metaphor and 'hujung ke hujung' jargon replaced with a plain
// checklist and a literal sender-to-receiver drawing (user: viewers won't get them quickly).

const OPEN: [number, number] = [0, 3.6];
const UMB: [number, number] = [3.6, 9.2];
const AGE: [number, number] = [9.4, 14.2];
const ENC: [number, number] = [14.4, 18.8];
const CARD = 19.0;
const CARD_END = 24.8;
const ASK: [number, number] = [25.0, 28.0];
const DUR = 28.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const KL = {lat: 3.139, lon: 101.6869};

const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.78)', opacity: k}} />;

// ---------- 0 to 3.6 s: Malaysia lit, KL pinned ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(KL.lat, KL.lon);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: Math.max(260, p.x - 60), top: p.y + 140}}>
        <Stamp text="DIKAJI" k={prog(t, 1.0, 1.3, STAMP)} size={56} rot={-7} />
      </div>
    </div>
  );
};

/** Drawn tick or cross (no glyph fonts needed). */
const Mark: React.FC<{ok: boolean; size?: number}> = ({ok, size = 34}) => (
  <svg width={size} height={size} viewBox="0 0 34 34" style={{flexShrink: 0}}>
    <path d={ok ? 'M5 18 L14 27 L29 8' : 'M8 8 L26 26 M26 8 L8 26'} stroke={ok ? C.ink : AMBER} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---------- 3.6 to 9.2 s: plain checklist, which apps the Act covers ----------
const Coverage: React.FC<{t: number}> = ({t}) => {
  const k = life(t, UMB);
  if (k <= 0) return null;
  const apps = ['TikTok', 'Facebook', 'Instagram', 'YouTube'];
  const wa = prog(t, 5.6, 6.0, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: 64, top: 575, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, opacity: prog(t, 3.7, 4.1, ARRIVE)}}>DILIPUTI AKTA KESELAMATAN DALAM TALIAN?</div>
      {apps.map((a, i) => {
        const c = prog(t, 4.2 + i * 0.2, 4.6 + i * 0.2, ARRIVE);
        return (
          <div key={a} style={{position: 'absolute', left: i % 2 ? 480 : 64, top: 625 + Math.floor(i / 2) * 86, width: 390, opacity: c, transform: `translateY(${(1 - c) * 14}px)`, ...chipBox, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 14}}>
            <Mark ok />
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink}}>{a}</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, top: 815, width: 806, opacity: wa, transform: `scale(${1.15 - 0.15 * wa})`, transformOrigin: 'left center', ...chipBox, borderColor: AMBER, borderWidth: 3, padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 18}}>
        <Mark ok={false} size={44} />
        <div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1, color: AMBER}}>WhatsApp</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, marginTop: 6, opacity: prog(t, 6.2, 6.6, ARRIVE)}}>Belum diliputi, kata Fahmi.</div>
        </div>
      </div>
    </div>
  );
};

// ---------- 9.4 to 14.2 s: age checks since 1 Jun vs WhatsApp's own limit ----------
const AgeGate: React.FC<{t: number}> = ({t}) => {
  const k = life(t, AGE);
  if (k <= 0) return null;
  const row = (y: number, at: number, big: string, label: string, body: string, hero?: boolean) => {
    const c = prog(t, at, at + 0.4, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 150, top: y, opacity: c, transform: `translateX(${(1 - c) * -24}px)`, display: 'flex', gap: 28, alignItems: 'center', ...chipBox, borderColor: hero ? AMBER : '#3A3A37'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 0.9, color: hero ? AMBER : C.ink, letterSpacing: -4}}>{big}</div>
        <div>
          <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>{label}</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: C.ink, marginTop: 6}}>{body}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      {row(570, 9.6, '16+', 'MEDIA SOSIAL, SEJAK 1 JUN', 'Umur wajib disemak guna dokumen rasmi.', true)}
      {row(790, 11.6, '16', 'WHATSAPP', 'Had umur ditetapkan WhatsApp sendiri.')}
    </div>
  );
};

// ---------- 14.4 to 18.8 s: end-to-end, drawn literally: sender phone to receiver phone, the middle can't read ----------
const Phone: React.FC<{x: number; label: string}> = ({x, label}) => (
  <g transform={`translate(${x} 560)`}>
    <rect width={150} height={210} rx={24} fill="#14140F" stroke={C.ink} strokeWidth={5} />
    <rect x={55} y={14} width={40} height={6} rx={3} fill="#3A3A37" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={22} y={60 + i * 36} width={[100, 80, 106][i]} height={14} rx={7} fill="#3A3A37" />
    ))}
    <text x={75} y={250} textAnchor="middle" fontFamily={MONO} fontSize={22} letterSpacing={2} fill={LBL}>{label}</text>
  </g>
);
const Encrypted: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ENC);
  if (k <= 0) return null;
  const phones = prog(t, 14.5, 14.9, ARRIVE);
  const u = prog(t, 15.0, 16.8, CAMERA);
  const bx = 240 + (680 - 240) * u;
  const glass = prog(t, 15.2, 15.6, ARRIVE);
  const hit = Math.max(0, t - 15.9);
  const knock = t > 15.9 ? Math.sin(hit * 20) * Math.exp(-hit * 5) * 16 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g opacity={phones}>
          <Phone x={90} label="PENGIRIM" />
          <Phone x={760} label="PENERIMA" />
          <line x1={250} y1={665} x2={750} y2={665} stroke="#3A3A37" strokeWidth={3} strokeDasharray="10 10" />
        </g>
        <g opacity={u > 0 ? Math.min(1, u * 8) : 0} transform={`translate(${bx} 632)`}>
          <rect width={100} height={66} rx={16} fill="#2A2A25" stroke={C.ink} strokeWidth={3} />
          <rect x={34} y={30} width={32} height={26} rx={5} fill={AMBER} />
          <path d="M 40 30 v -8 a 10 10 0 0 1 20 0 v 8" fill="none" stroke={AMBER} strokeWidth={5} />
        </g>
        <g opacity={glass} transform={`translate(${520 + knock} ${590 - 30 * (1 - glass)})`}>
          <circle r={46} fill="rgba(255,255,255,0.05)" stroke={C.ink} strokeWidth={7} />
          <line x1={33} y1={-33} x2={80} y2={-80} stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 90, right: 60, top: 845, opacity: prog(t, 15.4, 15.8, ARRIVE)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink, whiteSpace: 'nowrap'}}>Cuma pengirim dan penerima boleh baca mesej.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL, marginTop: 6}}>Sukar dipantau, kata Fahmi.</div>
      </div>
    </div>
  );
};

// ---------- 25 to 28 s: the ask ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>TIKTOK, FACEBOOK SUDAH DIKAWAL SEJAK 1 JUN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>WhatsApp belum dikawal Akta. Bila, dan siapa patut kawal?</div>
    </div>
  );
};

const WaOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Coverage t={p.t} />
    <AgeGate t={p.t} />
    <Encrypted t={p.t} />
    <Ask t={p.t} />
  </div>
);

const NextCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.16, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="APA SETERUSNYA?" tag="18 OKT" t={t} frame={frame} />
      <Rule />
      {row(220, 0.4, 'KERAJAAN', 'Kaji eKYC dan semakan umur untuk aplikasi mesej.')}
      {row(450, 1.6, 'MCMC', 'Akan berbincang dengan Meta, pemilik WhatsApp.')}
      <Band k={ramp(t, 3.4, 3.8)} big="DIBULI SIBER?" small="Buat laporan polis dan aduan kepada MCMC, kata Fahmi." />
    </div>
  );
};

const MY = {lat: 3.4, lon: 109.0, alt: 7400, tilt: 4, head: 0};
export const whatsapp: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Digital'},
  coverCard: {
    layout: 'A',
    kicker: 'AKTA KESELAMATAN DALAM TALIAN',
    big: [{w: 'WHATSAPP'}, {w: 'PULA?', s: 'a'}],
    sub: 'Kerajaan kaji eKYC dan semakan umur',
    hero: {kind: 'map', pose: {...MY, alt: 7000}, hl: {'seasia_malaysia.png': 0.5}, marks: [{lat: KL.lat, lon: KL.lon, label: 'Kuala Lumpur', side: 'right'}]},
  },
  dur: DUR,
  date: '18//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'WhatsApp pula?', s: 'b'}],
    [{w: 'Kerajaan kaji eKYC', s: 'a'}],
    [{w: 'dan semakan umur', s: 'b'}],
  ],
  brief: 'Fahmi ulas buli siber pelajar UM. WhatsApp belum diliputi Akta Keselamatan Dalam Talian.',
  pill: 'Bernama, RTM',
  sources: [
    'mediaselangor.com/en/2026/10/401881 (Bernama, 18 Okt)',
    'berita.rtm.gov.my (18 Okt 2026)',
    'malaysiakini.com/news/776441 (MCMC, 1 Jun 2026)',
  ],
  barcode: ['PAKSI\\RADAR', '18.10.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, ...MY},
    {t: DUR, ...MY, alt: 7000},
  ],
  fillAlt: [100, 9000],
  hl: {'seasia_malaysia.png': (t) => 0.5 * span(t, 0.2, DUR - 0.6, 0.5)},
  badges: [],
  pins: [{lat: KL.lat, lon: KL.lon, from: 0.4, to: 3.5, label: 'Kuala Lumpur', tone: 'amber', side: 'right'}],
  overlay: WaOverlay,
  hits: [1.0, 5.6, 16.2],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MENTERI KOMUNIKASI FAHMI FADZIL (BERNAMA, RTM, 18 OKT 2026); MCMC (1 JUN 2026)', Body: NextCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.55},
    {at: UMB[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2, 3].map((i) => ({at: 4.5 + i * 0.2, sfx: 'blip', vol: 0.28})),
    {at: 5.6, sfx: 'impact', vol: 0.5},
    {at: AGE[0], sfx: 'whoosh', vol: 0.35},
    {at: 9.6, sfx: 'type', vol: 0.3},
    {at: 11.6, sfx: 'type', vol: 0.3},
    {at: ENC[0], sfx: 'whoosh', vol: 0.35},
    {at: 16.2, sfx: 'impact', vol: 0.5},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarWhatsappEkyc = makeRadar(whatsapp);
