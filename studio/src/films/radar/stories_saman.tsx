import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, decode, ramp} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Stamp} from './fxBold';
import FIRMS from './jerebu2/firms.json';

// Facts: research/radar_saman_prabowo_facts.md (claim table, checked 14 Okt 2026 21:30 to 21:45).
// West Kalimantan residents and NGOs file a class action against President Prabowo and 26 officials over the haze (AFP, 14 Okt).
// Malaysia-first, facts side by side: they ask for a national emergency (minister, 12 Okt: "Belum ..."), more water bombers
// (Malaysia's CL-415 offer of 17 Sep still unanswered on 12 Okt) and probes of companies (government: 95 under investigation).
// Fires: real NASA FIRMS VIIRS, 7 to 13 Okt. Haze streams and the stopped plane are illustrations (labelled).
// Music: user-supplied "ice - slowed", 107.7 BPM; the drop (106.98 s in the file) lands as the fires ignite at 5.0 s.

type F = {pts: [number, number, number, string][]};
const KAL = (FIRMS as unknown as F).pts.filter(([, , , isl]) => isl === 'k');
const BEAT = 60 / 107.67;
const INTRO = 2.6;
const DROP = 5.0;
const beat = (k: number) => DROP + k * BEAT;
const STAMP_AT = beat(-6); // 1.66
const STREAMS = beat(6); // 8.34
const ARRIVE = [beat(8), beat(9), beat(10)]; // KL, Singapura, Timor-Leste
const PLANE: [number, number] = [beat(10), beat(13)];
const CARD: [number, number] = [13.6, 26.0];
const BADGE_AT = beat(38); // 26.17
const DUR = 33;

const SRC: [number, number] = [-0.3, 110.6]; // West Kalimantan, fire belt (illustrative source point)
type Dest = {key: string; lat: number; lon: number; name: string; line: string; at: number; slotX: number; flag?: string};
const DEST: Dest[] = [
  {key: 'kl', lat: 3.14, lon: 101.69, name: 'MALAYSIA', line: '27 stesen tak sihat, 5 ptg', at: ARRIVE[0], slotX: 64, flag: 'flag_malaysia_pd.svg'},
  {key: 'sg', lat: 1.29, lon: 103.85, name: 'SINGAPURA', line: 'PM2.5 288, very high', at: ARRIVE[1], slotX: 420},
  {key: 'tl', lat: -8.56, lon: 125.57, name: 'TIMOR-LESTE', line: 'sekolah tutup 3 hari', at: ARRIVE[2], slotX: 660},
];

// ---------- fires: real detections ignite on the drop ----------
const Fires: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const vis = (1 - cover) * ramp(t, DROP - 0.05, DROP + 0.1) * (1 - ramp(t, DUR - 3.2, DUR - 2.6));
  if (vis <= 0.01) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: vis}}>
      <defs>
        <radialGradient id="fk">
          <stop offset="0" stopColor="#FFF6DA" />
          <stop offset="0.35" stopColor={AMBER} />
          <stop offset="1" stopColor={AMBER} stopOpacity={0} />
        </radialGradient>
      </defs>
      {KAL.map(([la, lo], i) => {
        const at = DROP + (i % 40) * 0.012;
        const p = proj(la, lo);
        if (!p.visible) return null;
        const pop = 1 + 2.2 * (1 - ramp(t, at, at + 0.4));
        return <circle key={i} cx={p.x} cy={p.y} r={5 * pop} fill="url(#fk)" opacity={0.85 * ramp(t, at, at + 0.05)} />;
      })}
    </svg>
  );
};

// ---------- haze streams (illustration) and arrival chips ----------
const curve = (a: {x: number; y: number}, b: {x: number; y: number}, bend: number) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  return {x: mx - (dy / len) * bend, y: my + (dx / len) * bend};
};
const qp = (a: {x: number; y: number}, c: {x: number; y: number}, b: {x: number; y: number}, u: number) => ({
  x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u * u * b.x,
  y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u * u * b.y,
});

const Streams: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = (1 - cover) * ramp(t, STREAMS - 0.2, STREAMS + 0.2) * (1 - ramp(t, CARD[0] - 0.4, CARD[0]));
  if (vis <= 0.01) return null;
  const a = proj(...SRC);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <radialGradient id="hz2">
            <stop offset="0" stopColor="#D8CDB2" stopOpacity={0.9} />
            <stop offset="1" stopColor="#D8CDB2" stopOpacity={0} />
          </radialGradient>
        </defs>
        {DEST.map((d, j) => {
          const b = proj(d.lat, d.lon);
          const c = curve(a, b, j === 2 ? -90 : 70);
          const reach = ramp(t, STREAMS, d.at);
          const pts = Array.from({length: 26}, (_, i) => {
            const u = ((i / 26 + t * 0.22) % 1) * reach;
            return qp(a, c, b, u);
          });
          const path = `M${a.x},${a.y} Q${c.x},${c.y} ${qp(a, c, b, reach).x},${qp(a, c, b, reach).y}`;
          const ring = ramp(t, d.at, d.at + 0.8);
          return (
            <g key={d.key}>
              <path d={path} fill="none" stroke="#D8CDB2" strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />
              {pts.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={12 + (i % 4) * 5} fill="url(#hz2)" opacity={0.5} />
              ))}
              {t >= d.at ? <circle cx={b.x} cy={b.y} r={20 + 70 * ring} fill="none" stroke={AMBER} strokeWidth={4} opacity={1 - ring} /> : null}
              {t >= d.at ? <circle cx={b.x} cy={b.y} r={10} fill={AMBER} /> : null}
            </g>
          );
        })}
      </svg>
      {DEST.map((d) => {
        const b = proj(d.lat, d.lon);
        const k = ramp(t, d.at, d.at + 0.35);
        if (k <= 0) return null;
        return (
          <React.Fragment key={d.key}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: k}}>
              <line x1={d.slotX + 40} y1={846} x2={b.x} y2={b.y + 12} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" />
            </svg>
            <div style={{position: 'absolute', top: 846, left: d.slotX, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 14px 6px 8px', fontFamily: MONO, whiteSpace: 'nowrap'}}>
              {d.flag ? (
                <div style={{width: 54, height: 54, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
                  <Img src={staticFile(`shared/assets/${d.flag}`)} style={{width: 38, height: 38, objectFit: 'contain'}} />
                </div>
              ) : null}
              <div>
                <div style={{fontSize: 21, fontWeight: 800, color: C.ink}}>{decode(d.name, k, frame, 7)}</div>
                <div style={{fontSize: 16, color: AMBER}}>{d.line}</div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', right: 72, top: 336, fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: '#8C8C88'}}>ALIRAN JEREBU: ILUSTRASI</div>
    </div>
  );
};

/** The offered Malaysian water bomber stops halfway: an offer not yet deployed (illustration). */
const PlaneStop: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = (1 - cover) * ramp(t, PLANE[1], PLANE[1] + 0.25) * (1 - ramp(t, CARD[0] - 0.4, CARD[0]));
  if (k <= 0) return null;
  const p = proj(1.2, 106.4);
  return (
    <div style={{position: 'absolute', left: p.x + 70, top: p.y + 190}}>
      <Stamp text="BELUM BERJAWAB" k={k} size={34} rot={-6} />
    </div>
  );
};

const Layers: React.FC<OverlayProps> = (o) => (
  <>
    <Streams {...o} />
    <PlaneStop {...o} />
  </>
);

// ---------- cold open: the filing, as reported by AFP ----------
// Case details: Katadata 18 Sep (no. 292/Pdt.G/2026/PN Pontianak, filed 16 Sep, 10 tergugat + 17 turut tergugat),
// AFP 7 Okt and Bernama 9 Okt (first hearing adjourned to 21 Okt, government side absent), AFP 14 Okt (wording of the claims).
const FILING: [string, string][] = [
  ['PENGGUGAT', '4, termasuk NGO orang asal AMAN'],
  ['TERGUGAT', '10, termasuk Presiden Prabowo'],
  ['DAKWAAN', 'kecuaian, pengabaian, kegagalan'],
];
const ColdOpen: React.FC<OverlayProps> = ({t, frame}) => {
  const out = ramp(t, INTRO - 0.25, INTRO + 0.15);
  if (out >= 1) return null;
  const k = ramp(t, 0.05, 0.4);
  const quote = ramp(t, STAMP_AT + 0.25, STAMP_AT + 0.55);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + 0.2 * out})`}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #2A1A08 0%, #050505 70%)'}} />
      <div style={{position: 'absolute', left: 90, top: 380, width: 900, background: '#ECEAE3', color: PAPER.ink, padding: '34px 40px 130px', boxSizing: 'border-box', transform: `translateY(${(1 - k) * 300}px) rotate(${-1.5 * k}deg)`, boxShadow: '0 40px 90px rgba(0,0,0,0.7)', fontFamily: MONO}}>
        <div style={{fontSize: 20, letterSpacing: 3, color: PAPER.mid}}>PN PONTIANAK, KALIMANTAN BARAT</div>
        <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1, marginTop: 6}}>SAMAN BERKUMPULAN</div>
        <div style={{fontSize: 18, color: PAPER.mid, marginTop: 4}}>No. 292/Pdt.G/2026/PN Pontianak, didaftar September</div>
        <div style={{height: 3, background: PAPER.ink, margin: '14px 0 18px'}} />
        {FILING.map(([a, b], i) => (
          <div key={a} style={{display: 'flex', gap: 18, marginTop: i ? 14 : 0, fontSize: 28}}>
            <div style={{width: 190, fontWeight: 800, flexShrink: 0}}>{a}</div>
            <div style={{fontWeight: 600}}>{decode(b, ramp(t, 0.35 + i * 0.35, 0.85 + i * 0.35), frame, 3 + i)}</div>
          </div>
        ))}
        <div style={{fontSize: 15, color: PAPER.mid, marginTop: 22}}>RINGKASAN KES: KATADATA, AFP, BERNAMA</div>
        <div style={{position: 'absolute', right: 230, bottom: 62}}>
          <Stamp text="DIFAILKAN" k={ramp(t, STAMP_AT, STAMP_AT + 0.25)} size={62} rot={-9} color="#B8320F" bg="rgba(236,234,227,0.9)" />
        </div>
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 1130, opacity: quote, transform: `translateY(${(1 - quote) * 20}px)`, fontFamily: MONO, color: C.ink}}>
        <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.2}}>"Kami mahu hirup udara segar."</div>
        <div style={{fontSize: 20, color: AMBER, marginTop: 10}}>SISILIUS RAMI, 29, PENGGUGAT (AFP, DITERJEMAH)</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- the card: what the plaintiffs ask for or say, and the answers so far (row 2 is AMAN's view, not a formal claim) ----------
const ROWS: [string, string, string][] = [
  ['Minta status bencana nasional', '"Belum, kita masih mampu menangani."', 'Menko Polkam Indonesia, 12 Okt'],
  ['Patut ada lebih banyak pesawat pengebom air', 'Tawaran pesawat Malaysia sejak 17 Sep masih belum berjawab', 'Bernama, 12 Okt'],
  ['Minta punca kebakaran disiasat', '95 syarikat sedang disiasat', 'Kerajaan Indonesia via AFP'],
];
const VersusCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="KATA PENGGUGAT" tag="SAMAN JEREBU" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, right: 64, top: 186, display: 'flex', fontSize: 18, letterSpacing: 2, color: PAPER.mid}}>
      <div style={{width: 300}}>PENGGUGAT</div>
      <div>JAWAPAN SETAKAT INI</div>
    </div>
    {ROWS.map(([ask, ans, src], i) => {
      const k = ramp(t, 0.6 + i * 1.2, 1.0 + i * 1.2);
      const k2 = ramp(t, 1.1 + i * 1.2, 1.5 + i * 1.2);
      return (
        <div key={ask} style={{position: 'absolute', left: 64, right: 64, top: 226 + i * 196, display: 'flex', gap: 24, borderTop: `2px solid ${PAPER.line}`, paddingTop: 18}}>
          <div style={{width: 276, flexShrink: 0, fontSize: 30, fontWeight: 800, lineHeight: 1.2, opacity: k, transform: `translateX(${(1 - k) * -30}px)`}}>{ask}</div>
          <div style={{flex: 1, opacity: k2, transform: `translateX(${(1 - k2) * 30}px)`}}>
            <div style={{fontSize: 30, fontWeight: 700, lineHeight: 1.25, background: i === 1 ? AMBER : 'transparent', display: 'inline', padding: i === 1 ? '0 6px' : 0, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{ans}</div>
            <div style={{fontSize: 17, color: PAPER.mid, marginTop: 8}}>{src}</div>
          </div>
        </div>
      );
    })}
    <Band k={ramp(t, 5.0, 5.4)} big="21 OKT" small="Sidang seterusnya. Sidang 7 Okt ditangguh kerana wakil kerajaan tidak hadir (Bernama)." />
  </div>
);

const saman: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  textDelay: INTRO,
  head: [
    [{w: 'WARGA INDONESIA', s: 'b'}],
    [{w: 'SAMAN PRABOWO', s: 'a'}],
    [{w: 'KERANA JEREBU'}],
  ],
  brief: 'Empat penggugat dari Kalimantan Barat, termasuk NGO orang asal AMAN, saman Presiden Prabowo dan 9 tergugat lain atas dakwaan kecuaian. Sidang 7 Okt ditangguh kerana wakil kerajaan tidak hadir. Mereka minta status bencana nasional.',
  pill: 'AFP, Katadata, Bernama',
  sources: [
    'malaymail.com/news/world/2026/10/14/239050',
    'katadata.co.id (gugatan, 18 Sep; Menko Polkam, 12 Okt)',
    'bernama.com/en/world/news.php?id=2617646',
    'bernama.com/en/world/news.php?id=2619000',
    'malaymail.com/news/world/2026/10/14/239120',
  ],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'KALIMANTAN BARAT'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'},
    {tex: 'kalbar.jpg', box: [108.4, -3.4, 112.8, 2.4], height: 'kalbar_h.png', reliefKm: 14, maskA: 'kalbar_idn.png', maskB: 'kalbar_my.png'},
  ],
  cam: [
    {t: 0, lat: 2.0, lon: 110, alt: 26000},
    {t: 2.2, lat: 2.0, lon: 110, alt: 26000},
    {t: 4.7, lat: 0.1, lon: 110.1, alt: 2400, tilt: 22, head: 0},
    {t: 7.8, lat: 0.1, lon: 110.2, alt: 2250, tilt: 26, head: 4},
    {t: 10.6, lat: -2.7, lon: 113.6, alt: 11500, tilt: 0, head: 0},
    {t: CARD[0], lat: -2.7, lon: 113.6, alt: 11000, tilt: 0, head: 0},
    {t: CARD[1], lat: -1.5, lon: 111.5, alt: 7000, tilt: 6, head: 0},
    {t: 29.6, lat: 0.5, lon: 109.5, alt: 6000, tilt: 10, head: 0},
    {t: DUR, lat: 2.0, lon: 110, alt: 26000},
  ],
  fillAlt: [1500, 9000],
  hl: {
    'seasia_idn.png': light(DROP, 30.4),
    'kalbar_idn.png': light(DROP, 30.4),
    'seasia_malaysia.png': light(ARRIVE[0], 30.4),
    'kalbar_my.png': light(ARRIVE[0], 30.4),
  },
  badges: [{lat: -0.3, lon: 110.6, on: [[BADGE_AT, DUR - 2.6]], label: 'SIDANG SETERUSNYA', big: '21', unit: 'OKT', sub: 'PN PONTIANAK', slam: true}],
  pins: [{lat: -0.026, lon: 109.343, from: DROP + 0.3, to: 7.9, label: 'PONTIANAK', sub: 'SAMAN DI PN PONTIANAK', side: 'right', icon: 'emblem_indonesia_pd.svg'}],
  flights: [{path: [[3.13, 101.55], [2.2, 103.9], [1.2, 106.4]], from: PLANE[0], to: PLANE[1], tag: 'PESAWAT MALAYSIA', tagAt: PLANE[0] + 0.4, note: 'ILUSTRASI', hold: CARD[0] - PLANE[1] - 0.3, hero: true}],
  hits: [STAMP_AT, DROP, PLANE[1], BADGE_AT],
  underlay: Fires,
  overlay: Layers,
  top: ColdOpen,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: AFP, KATADATA, BERNAMA', Body: VersusCard},
  cues: [
    {at: 0.3, sfx: 'type', vol: 0.35},
    {at: STAMP_AT, sfx: 'impact', vol: 0.75},
    {at: 2.3, sfx: 'whoosh', vol: 0.5},
    {at: DROP, sfx: 'impact', vol: 0.8},
    {at: STREAMS, sfx: 'whoosh', vol: 0.4},
    ...ARRIVE.map((at) => ({at, sfx: 'ping', vol: 0.45})),
    {at: PLANE[0], sfx: 'flyby', vol: 0.45},
    {at: PLANE[1], sfx: 'impact', vol: 0.55},
    ...cardCues(CARD[0], CARD[1]),
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 29.6, sfx: 'whoosh', vol: 0.35},
  ],
  music: {src: 'user/ice_slowed.mp3', start: 106.98 - DROP, vol: 0.55},
};

// Only the music version (user, 14 Okt 2026): "ice - slowed" from ~/Downloads.
export const RadarSamanPrabowoIce = makeRadar(saman);
