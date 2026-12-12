import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';

// Facts: research/radar_roblox_facts.md (19 Okt 2026). Former deputy IGP Ayob Khan (18 Okt, MATRADE KL): children aged 12,
// 14, 15 "dikesan" being recruited through Roblox, moved into closed groups and trained for attacks. IGP 6 Mac 2026: 3 underage
// teens detained, drawn in by Roblox and war videos, active in WhatsApp, Telegram, Discord groups, planned attacks on police
// stations. Online games are not yet licensed under the Online Safety Act (Teo Nie Ching, May 2026). Literal drawings only.
// Look v2, cover layout B (map hero).

const OPEN: [number, number] = [0, 3.6];
const PATH: [number, number] = [3.6, 9.8];
const AGES: [number, number] = [10.0, 14.4];
const IGP: [number, number] = [14.6, 19.6];
const CARD = 19.8;
const CARD_END = 26.0;
const ASK: [number, number] = [26.2, 29.4];
const DUR = 29.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const KL = {lat: 3.139, lon: 101.6869};
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)'}} />;

// ---------- 0 to 3.6 s: KL pinned, warning stamp ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(KL.lat, KL.lon);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: Math.max(280, p.x + 40), top: p.y + 130}}>
        <Stamp text="AMARAN" k={prog(t, 1.0, 1.3, STAMP)} size={56} rot={-7} />
      </div>
    </div>
  );
};

/** Blocky game avatar (generic, not a brand asset). */
const Avatar: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.ink}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-18} y={-80} width={36} height={34} rx={4} fill="none" stroke={color} strokeWidth={4} />
    <rect x={-24} y={-44} width={48} height={44} rx={3} fill="none" stroke={color} strokeWidth={4} />
    <rect x={-24} y={2} width={20} height={34} rx={3} fill="none" stroke={color} strokeWidth={4} />
    <rect x={4} y={2} width={20} height={34} rx={3} fill="none" stroke={color} strokeWidth={4} />
  </g>
);

// ---------- 3.6 to 9.8 s: the route, step by step: game, chat, closed group ----------
const Route: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PATH);
  if (k <= 0) return null;
  const s1 = prog(t, 3.8, 4.2, ARRIVE);
  const s2 = prog(t, 5.2, 5.6, ARRIVE);
  const s3 = prog(t, 6.8, 7.2, ARRIVE);
  const a1 = prog(t, 4.6, 5.2, CAMERA);
  const a2 = prog(t, 6.2, 6.8, CAMERA);
  const step = (x: number, n: string, label: string, kk: number) => (
    <div style={{position: 'absolute', left: x, top: 572, width: 300, textAlign: 'center', opacity: kk, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>
      <span style={{color: AMBER, fontWeight: 800}}>{n}</span> {label}
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      {step(20, '1', 'GAME', s1)}
      {step(390, '2', 'SEMBANG', s2)}
      {step(700, '3', 'GROUP TERTUTUP', s3)}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g opacity={s1}>
          <rect x={90} y={620} width={160} height={240} rx={24} fill="#14140F" stroke={C.ink} strokeWidth={5} />
          <Avatar x={145} y={770} s={0.8} />
          <Avatar x={200} y={790} s={0.8} color={AMBER} />
          <text x={170} y={845} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} fill={C.ink}>Roblox</text>
        </g>
        <line x1={262} y1={740} x2={262 + 150 * a1} y2={740} stroke={AMBER} strokeWidth={5} />
        {a1 > 0.95 ? <path d="M 404 728 L 422 740 L 404 752 Z" fill={AMBER} /> : null}
        <g opacity={s2}>
          <rect x={430} y={680} width={250} height={110} rx={22} fill="#2A2A25" stroke={C.ink} strokeWidth={4} />
          <path d="M 460 790 L 450 822 L 500 790 Z" fill="#2A2A25" stroke={C.ink} strokeWidth={4} />
          <text x={555} y={730} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill={C.ink}>"Jom masuk</text>
          <text x={555} y={766} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill={C.ink}>group kita"</text>
        </g>
        <line x1={692} y1={740} x2={692 + 70 * a2} y2={740} stroke={AMBER} strokeWidth={5} />
        {a2 > 0.95 ? <path d="M 760 728 L 778 740 L 760 752 Z" fill={AMBER} /> : null}
        <g opacity={s3}>
          <rect x={786} y={640} width={160} height={200} rx={18} fill="#14140F" stroke={AMBER} strokeWidth={5} />
          <rect x={846} y={700} width={40} height={34} rx={6} fill={AMBER} />
          <path d="M 853 700 v -10 a 13 13 0 0 1 26 0 v 10" fill="none" stroke={AMBER} strokeWidth={6} />
          {['WhatsApp', 'Telegram', 'Discord'].map((a, i) => (
            <text key={a} x={866} y={772 + i * 26} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={LBL}>{a}</text>
          ))}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 64, right: 120, top: 868, opacity: prog(t, 7.8, 8.2, ARRIVE)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>Di situ diajar untuk lancar serangan.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: LBL, marginTop: 6}}>Kata bekas Timbalan KPN Ayob Khan.</div>
      </div>
    </div>
  );
};

/** Faceless figure, height in px. */
const Kid: React.FC<{x: number; h: number; k: number; age: string}> = ({x, h, k, age}) => {
  const base = 820;
  const head = h * 0.16;
  return (
    <g opacity={k} transform={`translate(${x} ${(1 - k) * 20})`}>
      <circle cx={0} cy={base - h + head} r={head} fill="#2A2A25" stroke={C.ink} strokeWidth={4} />
      <rect x={-h * 0.15} y={base - h + head * 2 + 6} width={h * 0.3} height={h * 0.45} rx={h * 0.08} fill="#2A2A25" stroke={C.ink} strokeWidth={4} />
      <rect x={-h * 0.13} y={base - h * 0.32} width={h * 0.11} height={h * 0.32} rx={6} fill="#2A2A25" stroke={C.ink} strokeWidth={4} />
      <rect x={h * 0.02} y={base - h * 0.32} width={h * 0.11} height={h * 0.32} rx={6} fill="#2A2A25" stroke={C.ink} strokeWidth={4} />
      <text x={0} y={base + 64} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={60} fill={AMBER}>{age}</text>
    </g>
  );
};

// ---------- 10 to 14.4 s: three ages ----------
const Ages: React.FC<{t: number}> = ({t}) => {
  const k = life(t, AGES);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 548, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>DIKESAN DIREKRUT MELALUI ROBLOX</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Kid x={220} h={170} k={prog(t, 10.3, 10.7, ARRIVE)} age="12" />
        <Kid x={440} h={195} k={prog(t, 10.7, 11.1, ARRIVE)} age="14" />
        <Kid x={660} h={215} k={prog(t, 11.1, 11.5, ARRIVE)} age="15" />
      </svg>
      <div style={{position: 'absolute', left: 64, top: 912, opacity: prog(t, 11.8, 12.2, ARRIVE), fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL}}>Umur dalam tahun. Kata Ayob Khan, 18 Okt.</div>
    </div>
  );
};

// ---------- 14.6 to 19.6 s: the official record, March ----------
const Official: React.FC<{t: number}> = ({t}) => {
  const k = life(t, IGP);
  if (k <= 0) return null;
  const row = (y: number, at: number, big: string) => {
    const c = prog(t, at, at + 0.4, ARRIVE);
    return <div style={{position: 'absolute', left: 64, right: 120, top: y, opacity: c, transform: `translateX(${(1 - c) * -20}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: 1.12, color: C.ink}}>{big}</div>;
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 572, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: AMBER, opacity: prog(t, 14.7, 15.1, ARRIVE)}}>MAC 2026, KETUA POLIS NEGARA</div>
      {row(625, 15.0, '3 remaja bawah umur ditahan.')}
      {row(735, 16.0, 'Terpengaruh Roblox dan video perang.')}
      {row(845, 17.2, 'Rancang serang balai polis.')}
    </div>
  );
};

// ---------- 26.2 to 29.4 s: the ask ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>GAME ONLINE BELUM DILESENKAN BAWAH AKTA, KATA TIMBALAN MENTERI</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Bila patut game online seperti Roblox dikawal Akta?</div>
    </div>
  );
};

const RobloxOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Route t={p.t} />
    <Ages t={p.t} />
    <Official t={p.t} />
    <Ask t={p.t} />
  </div>
);

const ParentCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 28, color: PAPER.mid, marginTop: 6, lineHeight: 1.2}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="IBU BAPA" tag="19 OKT" t={t} frame={frame} />
      <Rule />
      {row(205, 0.4, 'PERTAMA', 'Tanya siapa kawan anak dalam game.')}
      {row(370, 1.5, 'KEDUA', 'Hati-hati bila anak diajak masuk group tertutup.', 'WhatsApp, Telegram atau Discord.')}
      {row(590, 2.8, 'KETIGA', 'Roblox: sembang perlu semakan umur.', 'Sejak Jan 2026. Guna kawalan ibu bapa.')}
      <Band k={ramp(t, 4.4, 4.8)} big="NAMPAK TANDA?" small="Laporkan kepada polis." />
    </div>
  );
};

const MY = {lat: 4.1, lon: 102.0, alt: 2700, tilt: 10, head: 0};
export const roblox: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Digital'},
  coverCard: {
    layout: 'B',
    kicker: 'AMARAN BEKAS TIMBALAN KPN',
    big: [{w: 'DIREKRUT'}, {w: 'MELALUI ROBLOX', s: 'a'}],
    sub: 'Budak 12, 14 dan 15 tahun dikesan',
    hero: {kind: 'map', pose: {...MY, alt: 2500}, hl: {'seasia_malaysia.png': 0.5}, marks: [{lat: KL.lat, lon: KL.lon, label: 'Kuala Lumpur', side: 'right'}]},
  },
  dur: DUR,
  date: '19//OKT//2026',
  tag: 'TERKINI',
  headSize: 76,
  head: [
    [{w: 'Budak 12, 14, 15 tahun', s: 'a'}],
    [{w: 'dikesan direkrut', s: 'b'}],
    [{w: 'ekstremis melalui Roblox', s: 'b'}],
  ],
  brief: 'Kata bekas Timbalan KPN Ayob Khan di Kuala Lumpur, 18 Okt.',
  pill: 'Utusan, Kosmo',
  sources: [
    'utusan.com.my/terkini/2026/10/ancaman-militan-rekrut-budak-12-tahun-guna-roblox',
    'kosmo.com.my/2026/03/06/ketagih-roblox-video-perang-punca-3-remaja-sertai-militan',
    'ir.roblox.com (7 Jan 2026), scoop.my (6 Mei 2026)',
  ],
  barcode: ['PAKSI\\RADAR', '19.10.2026', 'KUALA LUMPUR'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, ...MY},
    {t: DUR, ...MY, alt: 2500},
  ],
  fillAlt: [100, 9000],
  hl: {'seasia_malaysia.png': (t) => 0.5 * span(t, 0.2, DUR - 0.6, 0.5)},
  badges: [],
  pins: [{lat: KL.lat, lon: KL.lon, from: 0.4, to: 3.5, label: 'Kuala Lumpur', sub: 'MATRADE, 18 Okt', tone: 'amber', side: 'right'}],
  overlay: RobloxOverlay,
  hits: [1.0, 7.8, 15.0],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: AYOB KHAN (UTUSAN, 18 OKT 2026); KETUA POLIS NEGARA (KOSMO, 6 MAC 2026); ROBLOX (7 JAN 2026)', Body: ParentCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.55},
    {at: PATH[0], sfx: 'whoosh', vol: 0.35},
    {at: 3.8, sfx: 'blip', vol: 0.3},
    {at: 5.2, sfx: 'blip', vol: 0.3},
    {at: 6.8, sfx: 'blip', vol: 0.32},
    {at: 7.8, sfx: 'impact', vol: 0.5},
    {at: AGES[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2].map((i) => ({at: 10.3 + i * 0.4, sfx: 'ping', vol: 0.3})),
    {at: IGP[0], sfx: 'whoosh', vol: 0.35},
    {at: 15.0, sfx: 'type', vol: 0.3},
    {at: 16.0, sfx: 'type', vol: 0.3},
    {at: 17.2, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarRobloxRekrut = makeRadar(roblox);
