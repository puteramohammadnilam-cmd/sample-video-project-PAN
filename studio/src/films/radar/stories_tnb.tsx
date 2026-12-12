import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';
import {CANVAS_H, CANVAS_TOP, Callout, HOUSE_PTS, HouseCanvas, IlusTag, houseProj, housePose, inK, tenantAt} from './tnb/House3D';

// Facts: research/radar_tnb_bitcoin_facts.md (18 Okt 2026). Tenants mined Bitcoin in rented houses in Kuantan and stole power
// from the TNB pole; they vanished and TNB is claiming from the owners, whose names are on the accounts (Cherating: about
// RM240,000, cut to RM91,650 after 2 appeals; 9 owners from 4 states, claims up to RM600,000). The government's advice since
// Feb 2026: move the account into the tenant's name. TNB has not commented. Look v2, front cover card layout B (3D still).

const OPEN: [number, number] = [0, 4.2];
const HOUSE: [number, number] = [3.9, 15.2];
const BILL: [number, number] = [10.0, 15.2];
const NAT: [number, number] = [15.4, 18.4];
const CARD = 18.4;
const CARD_END = 26.0;
const ASK: [number, number] = [26.2, 29.0];
const DUR = 29.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};

const CHERATING = {lat: 4.1265, lon: 103.3925};

// ---------- 0 to 4.2 s: Kuantan lit, 15 machines seized at Cherating ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(CHERATING.lat, CHERATING.lon);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: Math.min(640, Math.max(380, p.x - 150)), top: p.y + 100}}>
        <Stamp text="15 MESIN BITCOIN DISITA" k={prog(t, 1.0, 1.3, STAMP)} size={40} rot={-6} />
      </div>
    </div>
  );
};

/** Rolling digits with thousands commas (odometer carry: a wheel moves only while every lower wheel rolls 9 to 0). */
const BigOdo: React.FC<{value: number; size: number; color: string}> = ({value, size, color}) => {
  const L = 6;
  const v = Math.max(0, value);
  const lead = Math.floor(v).toString().length;
  return (
    <div style={{display: 'flex', alignItems: 'flex-start', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color, letterSpacing: -size * 0.03, fontVariantNumeric: 'tabular-nums'}}>
      <span style={{fontSize: size * 0.55, marginTop: size * 0.08, marginRight: 8}}>RM</span>
      {Array.from({length: L}, (_, i) => {
        const p = L - 1 - i;
        if (p >= lead && p > 0) return null;
        const unit = 10 ** p;
        const wheel = (Math.floor(v / unit) % 10) + Math.max(0, (v % unit) - (unit - 1));
        return (
          <React.Fragment key={p}>
            <div style={{height: size, overflow: 'hidden'}}>
              <div style={{transform: `translateY(${-wheel * size}px)`}}>
                {Array.from({length: 11}, (_, d) => (
                  <div key={d} style={{height: size}}>{d % 10}</div>
                ))}
              </div>
            </div>
            {p === 3 ? <span>,</span> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** RM30 bill climbs to the TNB claim, the appeal stamp knocks it down to RM91,650. */
const claimAt = (t: number) => {
  const up = prog(t, 10.5, 12.1, CAMERA);
  const down = prog(t, 12.9, 13.9, CAMERA);
  return 30 + (240000 - 30) * up - (240000 - 91650) * down;
};
const Bill: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BILL, 0.35, 0.3);
  if (k <= 0) return null;
  const slam = prog(t, BILL[0], BILL[0] + 0.35, STAMP);
  const ghost = prog(t, 13.0, 13.4, ARRIVE);
  const inst = prog(t, 14.0, 14.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.62)'}} />
      <div style={{position: 'absolute', left: 64, right: 64, top: 600, transform: `rotate(-1.5deg) scale(${1.25 - 0.25 * slam})`, background: '#EDEAE1', color: PAPER.ink, padding: '28px 40px 32px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, letterSpacing: 3, fontWeight: 700}}>
          <span>TUNTUTAN TNB</span>
          <span style={{color: PAPER.mid}}>AKAUN ATAS NAMA PEMILIK</span>
        </div>
        <div style={{height: 3, background: PAPER.ink, margin: '14px 0 18px'}} />
        <div style={{height: 34, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: PAPER.mid, opacity: ghost, textDecoration: 'line-through', textDecorationThickness: 4}}>RM240,000</div>
        <BigOdo value={claimAt(t)} size={150} color={PAPER.ink} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, marginTop: 14, opacity: inst, transform: `translateY(${(1 - inst) * 12}px)`}}>Ansuran ditawar: RM3,500 sebulan, 18 bulan</div>
      </div>
      <div style={{position: 'absolute', left: 380, top: 540}}>
        <Stamp text="SELEPAS 2 RAYUAN" k={prog(t, 12.5, 12.8, STAMP)} size={38} rot={-8} />
      </div>
    </div>
  );
};

// ---------- 3.9 to 15.2 s: the 3D cutaway, then the bill over it ----------
const TENANT = (t: number) => prog(t, 4.4, 8.4);
const HouseBeat: React.FC<{t: number}> = ({t}) => {
  const k = span(t, HOUSE[0], HOUSE[1], 0.35);
  if (k <= 0) return null;
  const move = prog(t, 4.2, 10.0, CAMERA) + 0.12 * prog(t, 10.0, 15.2, CAMERA);
  const pose = housePose(move);
  const P = houseProj(pose);
  const c = (a: number, b: number) => inK(t, a) * (1 - prog(t, b - 0.3, b, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: C.bg}} />
      <HouseCanvas t={t} pose={pose} cable={prog(t, 4.6, 6.2, CAMERA)} pulse={ramp(t, 5.8, 6.3)} leds={ramp(t, 4.4, 5.0)} tenant={TENANT(t)} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP + CANVAS_H - 120, height: 120, background: `linear-gradient(rgba(5,5,5,0), ${C.bg})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP, height: 80, background: `linear-gradient(${C.bg}, rgba(5,5,5,0))`}} />
      <Callout k={c(4.8, 8.2)} x={300} y={910} to={{x: P(tenantAt(TENANT(t))).x, y: P(tenantAt(TENANT(t))).y - 70}} text="Penyewa lesap" />
      <Callout k={c(6.0, 8.4)} x={790} y={910} to={P(HOUSE_PTS.rigs)} big="15" text="mesin lombong Bitcoin" />
      <Callout k={c(7.0, 10.0)} x={320} y={420} to={P(HOUSE_PTS.tap)} text="Kabel terus dari tiang TNB" hero />
      <Callout k={c(8.5, 10.0)} x={540} y={910} to={P(HOUSE_PTS.meter)} text="Bil di meter: kira-kira RM30 sebulan" />
      <IlusTag k={c(4.4, 10.0)} y={300} />
      <Bill t={t} />
    </div>
  );
};

// ---------- 15.4 to 18.4 s: not just Kuantan ----------
/** Looping amber ring on a lit state (each state its own phase). */
const Pulse: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const u = (t * 0.8) % 1;
  const r = 14 + 70 * u;
  return (
    <>
      <div style={{position: 'absolute', left: x - r, top: y - r * 0.6, width: 2 * r, height: 1.2 * r, borderRadius: '50%', border: `4px solid ${AMBER}`, opacity: 0.9 * (1 - u)}} />
      <div style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: '50%', background: AMBER, boxShadow: `0 0 18px ${AMBER}`}} />
    </>
  );
};
const STATES: [number, number][] = [[6.12, 100.6], [5.1, 102.9], [3.35, 101.5], [3.8, 103.3]];
const Nat: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, NAT);
  if (k <= 0) return null;
  const k2 = prog(t, NAT[0] + 0.6, NAT[0] + 1.0, ARRIVE);
  return (
    <>
    {STATES.map(([la, lo], i) => {
      const q = proj(la, lo);
      return <div key={i} style={{opacity: k * prog(t, NAT[0] + 0.6 + i * 0.2, NAT[0] + 0.9 + i * 0.2)}}><Pulse x={q.x} y={q.y} t={t + i * 0.3} /></div>;
    })}
    <div style={{position: 'absolute', left: 64, right: 64, top: 780, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox, borderColor: AMBER}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: AMBER, lineHeight: 1}}>9 pemilik mengadu</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.ink, marginTop: 8, opacity: k2}}>Dari Pahang, Kedah, Selangor dan Terengganu. Tuntutan sehingga RM600,000.</div>
    </div>
    </>
  );
};

// ---------- 26.2 to 29 s: who pays ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 640, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>PENYEWA LESAP, AKAUN ATAS NAMA PEMILIK</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Siapa patut tanggung elektrik yang dicuri penyewa?</div>
    </div>
  );
};

const TnbOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <HouseBeat t={p.t} />
    <Nat {...p} />
    <Ask t={p.t} />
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
      <Head title="TUAN RUMAH?" tag="18 OKT" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, 'PERTAMA', 'Tukar akaun TNB ke nama penyewa.', 'Nasihat Timbalan Menteri, Mei 2026')}
      {row(380, 1.6, 'KEDUA', 'Semak identiti penyewa.', 'Polis syak IC palsu digunakan.')}
      {row(560, 2.8, 'KETIGA', 'Dituntut? Hantar rayuan bertulis kepada TNB.')}
      <Band k={ramp(t, 4.4, 4.8)} big="TNB BELUM KOMEN" small="Isu sudah dibawa kepada kementerian." />
    </div>
  );
};

const KTN = {lat: 4.06, lon: 103.25, alt: 520, tilt: 24, head: 0};
const NATION = {lat: 4.04, lon: 102.6, alt: 2660, tilt: 16, head: 0};
export const tnb: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'RUMAH SEWA JADI LOMBONG BITCOIN',
    big: [{w: 'TUAN RUMAH'}, {w: 'DITUNTUT', s: 'a'}],
    sub: 'Penyewa curi elektrik dan lesap, bil TNB atas nama pemilik',
    hero: {kind: 'image', src: 'radar/tnb_cover_house.png', w: 1080, top: 760},
  },
  dur: DUR,
  date: '18//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Penyewa curi elektrik,', s: 'b'}],
    [{w: 'tuan rumah dituntut', s: 'b'}],
    [{w: 'RM240,000', s: 'a'}],
  ],
  brief: 'Selepas 2 rayuan, TNB kurangkan ke RM91,650.',
  pill: 'Utusan, Sinar Harian',
  sources: [
    'utusan.com.my/berita/2026/10/pemilik-rumah-sewa-jadi-mangsa-pelombongan-bitcoin-berdepan-tuntutan-tnb-ratusan-ribu-ringgit',
    'sinarharian.com.my via newswav.com/article/A2610_b6foO0',
    'berita.rtm.gov.my (1 Okt 2026), Bernama (5 Mei 2026)',
  ],
  barcode: ['PAKSI\\RADAR', '18.10.2026', 'KUANTAN'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_4negeri.png'},
    {tex: 'pahang.jpg', box: [100.9, 2.3, 104.6, 5.0], height: 'pahang_h.png', reliefKm: 30, maskA: 'pahang_kuantan.png', maskB: 'pahang_4negeri.png', colB: [1, 0.69, 0]},
  ],
  cam: [
    {t: 0, ...KTN},
    {t: 1.6, ...KTN},
    {t: 4.2, lat: 4.16, lon: 103.43, alt: 120, tilt: 30, head: 0},
    {t: 14.8, ...KTN, alt: 260},
    {t: NAT[0], ...KTN, alt: 260},
    {t: 17.8, ...NATION},
    {t: CARD_END, ...NATION, alt: 2560},
    {t: DUR, ...NATION, lat: 4.1, alt: 2450},
  ],
  fillAlt: [100, 3000],
  hl: {
    'pahang_kuantan.png': (t) => 0.5 * span(t, 0.2, 17.0, 0.5),
    'seasia_4negeri.png': (t) => 0.5 * span(t, 15.6, DUR - 0.6, 0.6),
    'pahang_4negeri.png': (t) => 0.55 * span(t, 15.6, DUR - 0.6, 0.6),
  },
  badges: [],
  pins: [
    {lat: CHERATING.lat, lon: CHERATING.lon, from: 0.4, to: 4.0, label: 'Cherating', tone: 'amber', side: 'left'},
    {lat: 3.7974, lon: 103.3219, from: 0.9, to: 4.0, label: 'Kuantan', side: 'right'},
    {lat: 3.7072, lon: 103.0965, from: 1.3, to: 4.0, label: 'Gambang', side: 'left'},
  ],
  overlay: TnbOverlay,
  hits: [1.0, 4.1, 10.05, 12.55],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: TIMBALAN MENTERI PETRA (BERNAMA, 5 MEI 2026), POLIS VIA UTUSAN, SINAR HARIAN', Body: DoCard},
  cues: [
    {at: 1.0, sfx: 'impact', vol: 0.55},
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 2.6, sfx: 'whoosh', vol: 0.35},
    {at: 4.1, sfx: 'impact', vol: 0.5},
    {at: 4.6, sfx: 'blip', vol: 0.3},
    {at: 5.8, sfx: 'ping', vol: 0.35},
    {at: 7.2, sfx: 'ping', vol: 0.3},
    {at: 8.6, sfx: 'ping', vol: 0.3},
    {at: 10.0, sfx: 'impact', vol: 0.55},
    {at: 10.5, sfx: 'decode', vol: 0.3},
    {at: 12.55, sfx: 'impact', vol: 0.6},
    {at: 12.9, sfx: 'decode', vol: 0.28},
    {at: 14.0, sfx: 'type', vol: 0.3},
    {at: NAT[0], sfx: 'whoosh', vol: 0.4},
    ...[0, 1, 2, 3].map((i) => ({at: 16.0 + i * 0.2, sfx: 'ping', vol: 0.3})),
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarTnbBitcoin = makeRadar(tnb);
