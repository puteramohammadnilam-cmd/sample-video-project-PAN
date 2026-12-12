import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';
import {Callout} from './tnb/House3D';
import {CANVAS_H, CANVAS_TOP, FARM_PEOPLE, FARM_PTS, FARM_STRUCT, FARM_WIDE, FarmCanvas, FarmIlus, farmProj, mixPose} from './sireh/Farm3D';

// Facts: research/radar_sireh_rohingya_facts.md (18 Okt 2026). Kelantan seized a sireh farm (more than 2 ha) and a half-built
// structure at Kampung Padang Guchil, Tanah Merah, run by Rohingya on land rented from locals (RM2,000 a year; a house at RM300
// a month). Land approved for rubber and orchard. Exco: 4 at the site, 1 showed a UNHCR card, 3 showed no document. Immigration
// Kelantan: the Rohingya there are UNHCR card holders, monitored regularly. Police opened 2 investigation papers.
// Malaysia-first framing (memory feedback-myanmar-stance): land and law, no faces, police last. Look v2, cover layout C.

const OPEN: [number, number] = [0, 3.6];
const FARM: [number, number] = [3.4, 20.2];
const TITLE: [number, number] = [8.2, 11.8];
const SIGN: [number, number] = [12.0, 14.4];
const CARD = 20.4;
const CARD_END = 27.2;
const ASK: [number, number] = [27.4, 30.4];
const DUR = 30.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '16px 22px', boxSizing: 'border-box'};
const GUCHIL = {lat: 5.7896, lon: 102.1421};

// ---------- 0 to 4 s: Tanah Merah lit, the kampung pinned ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(GUCHIL.lat, GUCHIL.lon);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: Math.max(260, p.x - 220), top: p.y + 150}}>
        <Stamp text="DISITA" k={prog(t, 1.0, 1.3, STAMP)} size={56} rot={-7} />
      </div>
    </div>
  );
};

/** Paper document over the 3D (land title, then the rent). */
const Paper: React.FC<{k: number; slam: number; kicker: string; side: string; children: React.ReactNode}> = ({k, slam, kicker, side, children}) => (
  <div style={{position: 'absolute', inset: 0, opacity: k}}>
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.62)'}} />
    <div style={{position: 'absolute', left: 64, right: 64, top: 565, transform: `rotate(-1.2deg) scale(${1.2 - 0.2 * slam})`, background: '#EDEAE1', color: PAPER.ink, padding: '24px 40px 26px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, letterSpacing: 3, fontWeight: 700}}>
        <span>{kicker}</span>
        <span style={{color: PAPER.mid}}>{side}</span>
      </div>
      <div style={{height: 3, background: PAPER.ink, margin: '14px 0 22px'}} />
      {children}
    </div>
  </div>
);
const Line: React.FC<{k: number; label: string; value: string; strike?: number}> = ({k, label, value, strike = 0}) => (
  <div style={{opacity: k, transform: `translateY(${(1 - k) * 12}px)`, marginBottom: 12}}>
    <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: PAPER.mid}}>{label}</div>
    <div style={{position: 'relative', display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1, letterSpacing: -1}}>
      {value}
      {strike > 0 ? <div style={{position: 'absolute', left: -6, top: '52%', height: 7, width: `calc(${strike * 100}% + 12px)`, background: '#C8322B'}} /> : null}
    </div>
  </div>
);

const TitleCard: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TITLE, 0.35, 0.3);
  if (k <= 0) return null;
  return (
    <Paper k={k} slam={prog(t, TITLE[0], TITLE[0] + 0.35, STAMP)} kicker="SYARAT TANAH" side="KATA EXCO KELANTAN">
      <Line k={prog(t, 8.5, 8.9, ARRIVE)} label="DIBENARKAN" value="Getah dan dusun" />
      <Line k={prog(t, 9.4, 9.8, ARRIVE)} label="DIJUMPAI" value="Ladang sireh, binaan baharu" strike={prog(t, 10.0, 10.4, CAMERA)} />
 <div style={{position: 'absolute', left: '64%', bottom: -10}}>
        <Stamp text="TIADA KEBENARAN" k={prog(t, 10.2, 10.5, STAMP)} size={40} rot={-6} color="#C8322B" bg="rgba(237,234,225,0.95)" />
      </div>
    </Paper>
  );
};

/** Paper "rent" sign with a leader to the plot corner. */
const RentSign: React.FC<{k: number; to: {x: number; y: number}}> = ({k, to}) => {
  if (k <= 0) return null;
  const x = 330;
  const y = 860;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
        <line x1={x} y1={y} x2={to.x} y2={to.y} stroke={AMBER} strokeWidth={3} strokeDasharray="8 7" />
        <circle cx={to.x} cy={to.y} r={9} fill={AMBER} />
      </svg>
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(-2deg) translateY(${(1 - k) * 18}px)`, opacity: k, background: '#EDEAE1', color: PAPER.ink, padding: '16px 26px 18px', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: PAPER.mid, fontWeight: 700}}>DISEWA, KATA EXCO</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.05, letterSpacing: -1}}>RM2,000 setahun</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, marginTop: 4}}>daripada pemilik tanah tempatan</div>
      </div>
    </>
  );
};

/** Second official signal on the people. */
const ImmChip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, [17.6, FARM[1]], 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 770, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>IMIGRESEN KELANTAN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.08, color: C.ink, marginTop: 6}}>Rohingya di kampung itu pemegang kad UNHCR</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL, marginTop: 4}}>Dipantau berkala.</div>
    </div>
  );
};

// ---------- 3.4 to 20.2 s: the farm in 3D, the land title over it, the rent, then the people ----------
const farmPose = (t: number) => {
  const a = prog(t, 3.6, 8.0, CAMERA);
  const b = prog(t, 14.0, 16.4, CAMERA);
  return b > 0 ? mixPose(FARM_STRUCT, FARM_PEOPLE, b) : mixPose(FARM_WIDE, FARM_STRUCT, a);
};
const FarmBeat: React.FC<{t: number}> = ({t}) => {
  const k = span(t, FARM[0], FARM[1], 0.35);
  if (k <= 0) return null;
  const pose = farmPose(t);
  const P = farmProj(pose);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: C.bg}} />
      <FarmCanvas t={t} pose={pose} tape={prog(t, 6.0, 7.6, CAMERA)} figs={prog(t, 14.6, 15.4, ARRIVE)} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP + CANVAS_H - 120, height: 120, background: `linear-gradient(rgba(5,5,5,0), ${C.bg})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CANVAS_TOP, height: 80, background: `linear-gradient(${C.bg}, rgba(5,5,5,0))`}} />
      <Callout k={c(4.0, 8.0)} x={300} y={900} to={P(FARM_PTS.stakes)} big="2 hektar+" text="ladang sireh" />
      <Callout k={c(5.0, 8.0)} x={790} y={920} to={P(FARM_PTS.frame)} text="Binaan sedang dibina" />
      <div style={{position: 'absolute', left: 540, top: 640}}>
        <Stamp text="DISITA PBT" k={prog(t, 7.4, 7.7, STAMP) * (1 - prog(t, 7.9, 8.2, LEAVE))} size={52} rot={-6} />
      </div>
      <RentSign k={c(SIGN[0], SIGN[1])} to={P(FARM_PTS.tape)} />
      <Callout k={c(15.6, 17.6)} x={290} y={910} to={P(FARM_PTS.card)} text="1 tunjuk kad UNHCR" hero />
      <Callout k={c(16.2, 17.6)} x={790} y={880} to={P(FARM_PTS.nodoc)} big="3" text="tidak tunjuk dokumen" />
      <div style={{position: 'absolute', left: 64, top: 350, opacity: c(14.8, 17.6), ...chipBox}}><div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>SEMASA PEMERIKSAAN</div><div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: C.ink, lineHeight: 1, marginTop: 8}}><span style={{color: AMBER}}>4</span> Rohingya di lokasi</div></div>
      <FarmIlus k={c(3.6, 20.2)} y={300} />
      <ImmChip t={t} />
      <TitleCard t={t} />
    </div>
  );
};

// ---------- 27.4 to 30.4 s: the landowner ----------
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>TANAH UNTUK GETAH DAN DUSUN, DISEWA RM2,000 SETAHUN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>Bila patut pemilik tanah itu dikenakan tindakan?</div>
    </div>
  );
};

const SirehOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <FarmBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

const DoCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.16, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 30, color: PAPER.mid, marginTop: 6, lineHeight: 1.2}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="NAK SEWA TANAH?" tag="18 OKT" t={t} frame={frame} />
      <Rule />
      {row(210, 0.4, 'PERTAMA', 'Guna tanah ikut syarat.', 'Tanpa kebenaran, PBT boleh sita.')}
      {row(450, 1.8, 'KEDUA', 'Semak dokumen penyewa.', 'Akta Imigresen s.55E: denda RM5,000 hingga RM30,000 bagi setiap orang tanpa dokumen sah.')}
      <Band k={ramp(t, 4.0, 4.4)} big="POLIS SIASAT 2 KES" small="Isu tular aktivis media sosial dan komuniti Rohingya." />
    </div>
  );
};

const KTN = {lat: 5.68, lon: 102.1, alt: 430, tilt: 18, head: 0};
const DIVE = {lat: 5.7896, lon: 102.1421, alt: 62, tilt: 34, head: 0};
export const sireh: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'WargaAsing'},
  coverCard: {
    layout: 'C',
    kicker: 'TANAH MERAH, KELANTAN',
    big: [{w: 'LADANG SIREH'}, {w: 'DISITA', s: 'a'}],
    sub: 'Rohingya sewa tanah RM2,000 setahun',
    hero: {kind: 'image', src: 'radar/sireh_cover.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '18//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Rohingya sewa tanah', s: 'b'}],
    [{w: 'RM2,000 setahun,', s: 'a'}],
    [{w: 'ladang sireh disita', s: 'b'}],
  ],
  brief: 'Di Tanah Merah, Kelantan. Syarat tanah cuma untuk getah dan dusun.',
  pill: 'Harian Metro, Utusan',
  sources: [
    'hmetro.com.my/mutakhir/2026/10/1424728 (Exco Kelantan)',
    'hmetro.com.my/utama/2026/10/1424664 (Imigresen Kelantan)',
    'utusan.com.my/berita/2026/10/ladang-sireh-milik-etnik-rohingya-di-sita',
    'kosmo.com.my/2026/10/18 (Polis Kelantan)',
  ],
  barcode: ['PAKSI\\RADAR', '18.10.2026', 'TANAH MERAH'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_kelantan.png'},
    {tex: 'kelantan.jpg', box: [101.1, 4.1, 102.9, 6.3], height: 'kelantan_h.png', reliefKm: 25, maskA: 'kelantan_tmerah.png'},
    {tex: 'tmerah.jpg', box: [101.85, 5.55, 102.45, 6.05], height: 'tmerah_h.png', reliefKm: 4, maskA: 'tmerah_tm.png'},
  ],
  cam: [
    {t: 0, ...KTN},
    {t: 1.1, ...KTN},
    {t: 3.6, ...DIVE},
    {t: FARM[1], ...DIVE},
    {t: 22.8, ...KTN},
    {t: DUR, ...KTN, alt: 410},
  ],
  fillAlt: [60, 3000],
  hl: {
    'kelantan_tmerah.png': (t) => 0.5 * span(t, 0.2, DUR - 0.6, 0.5),
    'tmerah_tm.png': (t) => 0.5 * span(t, 2.6, FARM[1], 0.5),
    'seasia_kelantan.png': (t) => 0.4 * span(t, 0.2, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [
    {lat: GUCHIL.lat, lon: GUCHIL.lon, from: 0.4, to: 3.5, label: 'Kg Padang Guchil', sub: 'Tanah Merah', tone: 'amber', side: 'left'},
  ],
  overlay: SirehOverlay,
  hits: [1.0, 3.5, 7.4, 10.2],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: EXCO KELANTAN, IMIGRESEN KELANTAN, POLIS KELANTAN (18 OKT 2026); AKTA IMIGRESEN 1959/63 s.55E', Body: DoCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.55},
    {at: 1.3, sfx: 'whoosh', vol: 0.35},
    {at: 3.5, sfx: 'impact', vol: 0.5},
    {at: 4.0, sfx: 'blip', vol: 0.3},
    {at: 5.0, sfx: 'blip', vol: 0.3},
    {at: 6.0, sfx: 'decode', vol: 0.3},
    {at: 7.4, sfx: 'impact', vol: 0.55},
    {at: TITLE[0], sfx: 'whoosh', vol: 0.35},
    {at: 8.5, sfx: 'type', vol: 0.3},
    {at: 9.4, sfx: 'type', vol: 0.3},
    {at: 10.2, sfx: 'impact', vol: 0.55},
    {at: SIGN[0], sfx: 'ping', vol: 0.35},
    {at: 14.0, sfx: 'whoosh', vol: 0.3},
    {at: 14.8, sfx: 'ping', vol: 0.35},
    {at: 15.6, sfx: 'ping', vol: 0.3},
    {at: 16.2, sfx: 'ping', vol: 0.3},
    {at: 17.6, sfx: 'blip', vol: 0.32},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarSirehRohingya = makeRadar(sireh);
