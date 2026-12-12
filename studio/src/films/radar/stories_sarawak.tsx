import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, clamp01, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Head, SEASIA, WORLD, light} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_sarawak_chong_facts.md (claim table, 15 Okt 2026 ~20:15). Chong's jet figures are shown only as
// "dakwaan" and only where two outlets agree (at least RM300 juta, 2016 Falcon 8X, no open tender); the market value and
// lease or purchase wording conflict between outlets and are left out. Responses shown are the ones made in the House.
// New devices: an 82-seat DUN hemicycle that fills 62 amber with a live tally, Chong's empty seat tagged to Parliament in KL,
// and a two-column "dakwaan vs jawapan" card.

const DUN: LL = [1.5639, 110.346];
const PARL: LL = [3.1497, 101.688];
const DUR = 32;
const WIDE: [number, number] = [5.0, 9.2];
const HEMI = {in: 9.8, seats: [10.6, 12.4] as [number, number], no: 12.7, abst: 13.0, chong: 13.4, stamp: 14.3, out: 15.9};
const PHOTO: [number, number] = [16.0, 18.4];
const CARD: [number, number] = [18.6, 28.6];
const BADGE_AT = 28.8;

// ---------- Chong at Parliament, KL (during the wide shot) ----------
const AtParliament: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const k = (1 - cover) * span(t, WIDE[0] + 0.8, WIDE[1], 0.35);
  const p = proj(...PARL);
  if (k <= 0.01 || !p.visible) return null;
  return (
    <div style={{position: 'absolute', left: p.x - 40, top: p.y - 210, opacity: k, transform: `translateY(${(1 - ramp(t, WIDE[0] + 0.8, WIDE[0] + 1.2)) * 20}px)`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, whiteSpace: 'nowrap'}}>
      <div style={{width: 92, height: 92, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${AMBER}`, flexShrink: 0, boxShadow: '0 10px 24px rgba(0,0,0,0.7)'}}>
        <Img src={staticFile('shared/assets/chong_dayakdaily_2026-10.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '62% 22%', filter: 'grayscale(1) contrast(1.1)'}} />
      </div>
      <div>
        <div style={{fontSize: 30, fontWeight: 800, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '2px 10px'}}>{decode('CHONG DI SINI', k, frame, 21)}</div>
        <div style={{fontSize: 20, fontWeight: 700, color: C.bg, background: AMBER, padding: '3px 10px', marginTop: 4, display: 'inline-block'}}>KETIKA UNDIAN DI DUN</div>
      </div>
    </div>
  );
};

// ---------- the hemicycle: 82 seats, 62 for, 1 against, 1 abstained, Chong away ----------
const ROWS = [16, 19, 22, 25]; // 82 seats
const CX = 540;
const CY = 868;
const RADII = [180, 226, 272, 318];
type Seat = {x: number; y: number; ang: number};
const SEATS: Seat[] = ROWS.flatMap((n, r) =>
  Array.from({length: n}, (_, i) => {
    const ang = Math.PI - (Math.PI * (i + 0.5)) / n;
    return {x: CX + RADII[r] * Math.cos(ang), y: CY - RADII[r] * Math.sin(ang), ang};
  }),
).sort((a, b) => b.ang - a.ang);
if (SEATS.length !== 82) throw new Error('82 seats');
const FOR = 62;
const NO = 80; // indices from the right end: 79 abstained, 80 against, 81 Chong
const ABST = 79;
const CHONG = 81;

const Hemicycle: React.FC<OverlayProps> = ({t, frame, cover}) => {
  const k = (1 - cover) * span(t, HEMI.in, HEMI.out, 0.35);
  if (k <= 0.01) return null;
  const lit = Math.floor(clamp01((t - HEMI.seats[0]) / (HEMI.seats[1] - HEMI.seats[0])) * FOR + 0.0001);
  const noK = ramp(t, HEMI.no, HEMI.no + 0.3);
  const abK = ramp(t, HEMI.abst, HEMI.abst + 0.3);
  const chK = ramp(t, HEMI.chong, HEMI.chong + 0.3);
  const ch = SEATS[CHONG];
  const ring = ((t - HEMI.chong) * 0.9) % 1;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 60, right: 60, top: 336, height: 600, background: 'linear-gradient(160deg, rgba(34,28,16,0.9), rgba(8,8,8,0.94))', border: '1px solid rgba(255,176,0,0.35)', boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}} />
      <div style={{position: 'absolute', left: 92, top: 356, fontSize: 20, letterSpacing: 2, color: '#BDBCB6'}}>UNDIAN USUL GANTUNG, DUN SARAWAK, 15 OKT</div>
      {/* tallies */}
      <div style={{position: 'absolute', left: 92, top: 392, display: 'flex', gap: 34, alignItems: 'flex-end'}}>
        <div>
          <div style={{fontSize: 96, fontWeight: 800, color: AMBER, lineHeight: 0.9, letterSpacing: -3}}>{lit}</div>
          <div style={{fontSize: 22, fontWeight: 800, color: C.ink, letterSpacing: 2}}>SETUJU</div>
        </div>
        <div style={{opacity: noK}}>
          <div style={{fontSize: 60, fontWeight: 800, color: C.ink, lineHeight: 0.9}}>1</div>
          <div style={{fontSize: 18, fontWeight: 700, color: '#BDBCB6', letterSpacing: 1.5}}>TIDAK SETUJU</div>
        </div>
        <div style={{opacity: abK}}>
          <div style={{fontSize: 60, fontWeight: 800, color: C.ink, lineHeight: 0.9}}>1</div>
          <div style={{fontSize: 18, fontWeight: 700, color: '#BDBCB6', letterSpacing: 1.5}}>BERKECUALI</div>
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <pattern id="abst" width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={3} height={6} fill="#BDBCB6" />
          </pattern>
        </defs>
        {SEATS.map((s, i) => {
          const appear = ramp(t, HEMI.in + 0.2 + (i / 82) * 0.6, HEMI.in + 0.4 + (i / 82) * 0.6);
          if (appear <= 0) return null;
          const isFor = i < FOR && i < lit;
          const isNo = i === NO && noK > 0;
          const isAb = i === ABST && abK > 0;
          const isCh = i === CHONG;
          const fill = isFor ? AMBER : isNo ? C.ink : isAb ? 'url(#abst)' : isCh ? 'none' : '#2A2A28';
          return (
            <g key={i} opacity={appear}>
              <circle cx={s.x} cy={s.y} r={12} fill={fill} stroke={isCh ? AMBER : isNo || isAb ? C.ink : 'none'} strokeWidth={isCh ? 3 : 2} strokeDasharray={isCh ? '4 3' : undefined} />
              {isNo ? (
                <path d={`M${s.x - 6} ${s.y - 6} L${s.x + 6} ${s.y + 6} M${s.x + 6} ${s.y - 6} L${s.x - 6} ${s.y + 6}`} stroke="#050505" strokeWidth={3} />
              ) : null}
            </g>
          );
        })}
        {chK > 0 ? <circle cx={ch.x} cy={ch.y} r={14 + 26 * ring} fill="none" stroke={AMBER} strokeWidth={3} opacity={(1 - ring) * chK} /> : null}
      </svg>
      {chK > 0 ? (
        <div style={{position: 'absolute', right: 1080 - (ch.x + 26), top: 892, display: 'flex', alignItems: 'center', gap: 10, opacity: chK, whiteSpace: 'nowrap'}}>
          <div style={{fontSize: 19, fontWeight: 800, color: AMBER}}>{decode('KERUSI CHONG: TIDAK HADIR, DI PARLIMEN', chK, frame, 41)}</div>
          <div style={{width: 40, height: 40, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${AMBER}`, flexShrink: 0}}>
            <Img src={staticFile('shared/assets/chong_dayakdaily_2026-10.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '62% 22%', filter: 'grayscale(1) contrast(1.1)'}} />
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 820, top: 452}}>
        <Stamp text="DIGANTUNG" k={ramp(t, HEMI.stamp, HEMI.stamp + 0.25)} size={46} rot={-8} />
      </div>
      <div style={{position: 'absolute', left: 92, top: 512, fontSize: 17, letterSpacing: 1.5, color: '#9C9B95'}}>82 KERUSI DUN. GPS PEGANG 80.</div>
    </div>
  );
};

const Layers: React.FC<OverlayProps> = (o) => (
  <>
    <AtParliament {...o} />
    <Hemicycle {...o} />
  </>
);

// ---------- the card: claims vs responses in the House ----------
const CLAIMS = ['Sekurang-kurangnya RM300 juta untuk jet VVIP', 'Falcon 8X terpakai, buatan 2016', 'Tanpa tender terbuka'];
const REPLIES: [string, string][] = [
  ['Lee Kim Shin, menteri', 'Dakwaan berulang yang tidak disahkan'],
  ['Timbalan Speaker', 'Minta Chong buktikan'],
  ['Wilfred Yap, GPS', 'Bawa ke SPRM, bukan ke Dewan'],
];
const CC = {left: 0.5, right: 2.6, band: 5.4};

const TwoSides: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const band = ramp(t, CC.band, CC.band + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="DUA PIHAK" tag="DUN SARAWAK, 14 & 15 OKT" t={t} frame={frame} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 168, height: 3, background: PAPER.ink}} />
      <div style={{position: 'absolute', left: 470, top: 196, width: 2, height: 600, background: PAPER.line}} />
      <div style={{position: 'absolute', left: 64, width: 380, top: 200}}>
        <div style={{display: 'inline-block', background: AMBER, fontWeight: 800, fontSize: 22, padding: '3px 10px', letterSpacing: 1}}>DAKWAAN CHONG</div>
        {CLAIMS.map((c, i) => {
          const k = ramp(t, CC.left + i * 0.55, CC.left + i * 0.55 + 0.35);
          return (
            <div key={c} style={{marginTop: 22, opacity: k, transform: `translateX(${(1 - k) * -20}px)`, fontSize: 28, fontWeight: 800, lineHeight: 1.25}}>
              {c}
            </div>
          );
        })}
        <div style={{marginTop: 20, fontSize: 16, color: PAPER.mid, letterSpacing: 1, opacity: ramp(t, CC.left + 1.6, CC.left + 2.0)}}>BELUM DISAHKAN SECARA BEBAS</div>
      </div>
      <div style={{position: 'absolute', left: 500, width: 376, top: 200}}>
        <div style={{display: 'inline-block', background: PAPER.ink, color: AMBER, fontWeight: 800, fontSize: 22, padding: '3px 10px', letterSpacing: 1}}>JAWAPAN DI DEWAN</div>
        {REPLIES.map(([who, what], i) => {
          const k = ramp(t, CC.right + i * 0.55, CC.right + i * 0.55 + 0.35);
          return (
            <div key={who} style={{marginTop: 22, opacity: k, transform: `translateX(${(1 - k) * 20}px)`}}>
              <div style={{fontSize: 17, letterSpacing: 1.5, color: PAPER.mid}}>{who.toUpperCase()}</div>
              <div style={{fontSize: 27, fontWeight: 800, lineHeight: 1.2}}>{what}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '34px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`}}>
        <div style={{fontSize: 54, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>DIGANTUNG HINGGA 21 OKT</div>
        <div style={{fontSize: 23, color: C.ink, marginTop: 14}}>Speaker: ucapan 13 dan 14 Okt langgar peraturan Dewan.</div>
      </div>
    </div>
  );
};

const sarawak: Story = {
  dur: DUR,
  date: '15//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: '62 LAWAN 1', s: 'a'}],
    [{w: 'DUN SARAWAK GANTUNG'}],
    [{w: 'CHONG CHIENG JEN', s: 'a'}],
  ],
  brief: 'DUN Sarawak gantung Chong Chieng Jen hingga 21 Okt ketika dia di Parlimen. Usul kata dia ulang dakwaan tidak disahkan tentang jet VVIP. Chong kata dia dihukum kerana mempersoal dokumen Bajet Sarawak 2027.',
  pill: 'The Star, Borneo Post, DayakDaily',
  sources: [
    'thestar.com.my/news/nation/2026/10/15/sarawak-assembly-suspends-daps-chong-chieng-jen-over-vvip-jet-remarks',
    'theborneopost.com/2026/10/15/chong-cries-foul-over-suspension-from-dun-sitting/',
    'dayakdaily.com/deputy-speaker-presses-padungan-rep-to-substantiate-jet-deal-claims-amid-heated-duns-exchange/',
  ],
  barcode: ['PAKSI\\RADAR', '15.10.2026', 'DUN SARAWAK'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sarawak.png'},
    {tex: 'swk.jpg', box: [109.5, 0.8, 115.8, 5.2], height: 'swk_h.png', reliefKm: 10, maskA: 'swk_swk.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.4, lat: 2.25, lon: 110.6, alt: 1300, tilt: 28, head: -6},
    {t: WIDE[0], lat: 2.2, lon: 110.5, alt: 1250, tilt: 30, head: -4},
    {t: 6.6, lat: 3.0, lon: 106.0, alt: 6000, tilt: 8, head: 0},
    {t: WIDE[1], lat: 3.0, lon: 106.0, alt: 6000, tilt: 8},
    {t: 10.4, lat: 2.05, lon: 110.4, alt: 420, tilt: 34, head: 4},
    {t: CARD[1], lat: 2.05, lon: 110.38, alt: 400, tilt: 36, head: 10},
    {t: 30.4, lat: 2.4, lon: 110.6, alt: 1400, tilt: 24, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  hl: {
    'seasia_sarawak.png': light(1.0, DUR - 1.4),
    'swk_swk.png': (t) => light(2.2, DUR - 1.4)(t) * (1 - 0.55 * ramp(t, 3.6, 4.6)),
  },
  badges: [{lat: DUN[0], lon: DUN[1], on: [[BADGE_AT, DUR - 1.2]], label: 'UNDI GANTUNG', big: '62', unit: 'LAWAN 1', sub: 'DIGANTUNG HINGGA 21 OKT', dx: 0, dy: -60, slam: true}],
  pins: [
    {lat: DUN[0], lon: DUN[1], from: 2.4, to: HEMI.in, label: 'DUN SARAWAK', sub: 'KUCHING', side: 'left', icon: 'flag_sarawak_ccbysa.svg'},
    {lat: PARL[0], lon: PARL[1], from: WIDE[0] + 0.6, to: WIDE[1] + 0.2, label: 'PARLIMEN', sub: 'KUALA LUMPUR', side: 'right', icon: 'flag_malaysia_pd.svg'},
  ],
  photo: {from: PHOTO[0], to: PHOTO[1], src: 'falcon8x_2019_commons.jpg', tag: 'FALCON 8X, FOTO FAIL, BUKAN JET SARAWAK', credit: 'FOTO FAIL 2019: MATTI BLUME, CC BY-SA 4.0', h: 560, reticle: [0.46, 0.5]},
  hits: [HEMI.stamp, BADGE_AT],
  overlay: Layers,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: THE STAR, DAYAKDAILY, BORNEO POST', Body: TwoSides},
  cues: [
    {at: 2.4, sfx: 'whoosh', vol: 0.4},
    {at: WIDE[0] + 0.6, sfx: 'ping', vol: 0.4},
    {at: WIDE[0] + 0.9, sfx: 'blip', vol: 0.35},
    {at: 9.4, sfx: 'whoosh', vol: 0.4},
    {at: HEMI.in, sfx: 'decode', vol: 0.3},
    {at: HEMI.seats[0], sfx: 'type', vol: 0.35},
    {at: HEMI.no, sfx: 'blip', vol: 0.4},
    {at: HEMI.abst, sfx: 'blip', vol: 0.35},
    {at: HEMI.chong, sfx: 'ping', vol: 0.45},
    {at: HEMI.stamp, sfx: 'impact', vol: 0.75},
    {at: PHOTO[0] - 0.05, sfx: 'tear', vol: 0.5},
    {at: CARD[0] - 0.05, sfx: 'tear', vol: 0.55},
    {at: CARD[0] + CC.left, sfx: 'type', vol: 0.3},
    {at: CARD[0] + CC.right, sfx: 'type', vol: 0.3},
    {at: CARD[0] + CC.band, sfx: 'impact', vol: 0.5},
    {at: CARD[1] - 0.15, sfx: 'tear', vol: 0.4},
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 30.4, sfx: 'whoosh', vol: 0.35},
  ],
};

// No-music version (user adds a sound in-app).
export const RadarSarawakChong = makeRadar(sarawak);
