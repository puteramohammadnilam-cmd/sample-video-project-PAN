import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {P0, P1, PuduCanvas, UNIT, mixPose, puduProj} from './pudu/Pudu3D';

// Facts: research/radar_pudu_facts.md (22 Okt 2026). JAKIM DG Sirajuddin Suhaimee, 21 Okt (Harian Metro 8.56 pm): the premises
// near Pasar Pudu shown in the viral video is registered to another entity, not Bhuiyen Sdn Bhd; the premises and its chicken
// products hold no Malaysian halal certificate (SPHM) from JAKIM or a state authority; DBKL ordered it closed from 10 Okt for
// health breaches under the 2026 food-premises licensing by-laws; JAKIM asked DBKL to confirm the licence and operator and will
// act on any breach. Bhuiyen (21 Okt, Sinar): not done by the company or any branch, "fitnah", legal action taken. Police have a
// report from the company (Sinar). The viral claim (live chickens into hot water) stays a small question, never a big line.
// v2 after double check: headline says the premises is NEAR the market (JAKIM wording), not Pasar Pudu itself; SPHM explained;
// 'imbas' dropped (unverified app feature); stamp leaves before the Bhuiyen chip. Look v2, cover layout C. Closing (user pick 22 Okt): 'Apa patut pengguna semak sebelum beli ayam?'.

const OPEN: [number, number] = [0, 4.6];
const CLAIM: [number, number] = [4.8, 11.2];
const SCAN: [number, number] = [11.4, 18.0];
const CARD = 18.2;
const CARD_END = 23.6;
const ASK: [number, number] = [23.8, 27.4];
const DUR = 27.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const PUDU: LL = [3.1440, 101.7040];
const Scrim: React.FC<{o?: number}> = ({o = 0.86}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${o})`}} />;
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];

// ---------- 0 to 4.6 s: where ----------
const Opening: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, width: 520, top: 330, opacity: k * prog(t, 1.2, 1.6, ARRIVE), ...chipBox, borderColor: AMBER, padding: '12px 20px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink}}>Video tular dari belakang Pasar Pudu.</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 6}}>DIKONGSI 19 HINGGA 20 OKT</div>
    </div>
  );
};

// ---------- 4.8 to 11.2 s: the viewer's question small, the official answers big ----------
const Claim: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLAIM);
  if (k <= 0) return null;
  const card = (y: number, at: number, who: string, body: string, hot?: boolean) => {
    const c = prog(t, at, at + 0.4, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 120, top: y, opacity: c, transform: `translateX(${(1 - c) * -20}px)`, ...chipBox, borderColor: hot ? AMBER : '#3A3A37'}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: hot ? AMBER : LBL}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: C.ink, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, right: 120, top: 552, opacity: prog(t, 5.0, 5.4, ARRIVE)}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>DAKWAAN DALAM VIDEO, BELUM DISAHKAN</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: LBL, marginTop: 6}}>Ayam dimasukkan ke air panas ketika masih hidup?</div>
      </div>
      {card(650, 6.6, 'JAKIM, 21 OKT', 'Premis dan ayamnya tiada sijil halal Malaysia.', true)}
      <div style={{position: 'absolute', left: 64, top: 775, fontFamily: MONO, fontSize: 20, color: LBL, opacity: prog(t, 7.4, 7.8)}}>SPHM: SIJIL HALAL RASMI JAKIM ATAU MAJLIS AGAMA NEGERI</div>
      {card(818, 8.6, 'JAKIM, 21 OKT', 'DBKL arah premis ditutup sejak 10 Okt, langgar syarat kesihatan.')}
    </div>
  );
};

// ---------- 11.4 to 18 s: the 3D scan of the unit, and the company's side ----------
const Scan: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SCAN, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = mixPose(P0, P1, prog(t, SCAN[0], SCAN[1], CAMERA));
  const P = puduProj(pose);
  const u = P([UNIT[0], 12.6, 9.4]);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim o={0.94} />
      <PuduCanvas t={t} pose={pose} scan={prog(t, 12.0, 13.8)} closed={prog(t, 14.2, 14.6)} mark={prog(t, 13.8, 14.4)} />
      <Stamp text="TIADA SIJIL HALAL" k={prog(t, 13.9, 14.4, STAMP) * (1 - prog(t, 15.2, 15.5))} size={38} rot={-6} style={{left: Math.min(Math.max(u.x, 260), 820), top: Math.max(u.y - 40, 600)}} />
      <div style={{position: 'absolute', left: 64, top: 880, ...chipBox, borderColor: AMBER, opacity: c(14.6, SCAN[1])}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink}}>Ditutup DBKL sejak 10 Okt</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 560, ...chipBox, opacity: c(15.6, SCAN[1])}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>BHUIYEN SDN BHD, 21 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.15, color: C.ink, marginTop: 6}}>Bukan kami. JAKIM: premis didaftar atas nama entiti lain.</div>
      </div>
      <div style={{position: 'absolute', right: 64, top: 974, fontFamily: MONO, fontSize: 18, color: LBL}}>ILUSTRASI 3D, BUKAN BANGUNAN SEBENAR</div>
    </div>
  );
};

// ---------- 23.8 to 27.4 s: the ask ----------
export const ASK_TEXT = {premise: 'JAKIM NASIHAT SEMAK STATUS HALAL DI PORTAL ATAU APLIKASI', q: 'Apa patut pengguna semak sebelum beli ayam?'};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>{ASK_TEXT.q}</div>
    </div>
  );
};

const PuduOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Claim t={p.t} />
    <Scan t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: how to check halal yourself ----------
export const CHECK_ROWS: [string, string, string?][] = [
  ['PORTAL HALAL MALAYSIA', 'Cari nama premis atau produk.', 'Laman rasmi JAKIM.'],
  ['APLIKASI VERIFY HALAL', 'Cari sijil halal di telefon.'],
];
const CheckCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 28, color: PAPER.mid, marginTop: 6, lineHeight: 1.2}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SEMAK HALAL" tag="JAKIM" t={t} frame={frame} />
      <Rule />
      {CHECK_ROWS.map(([who, body, small], i) => row(205 + i * 220, 0.4 + i * 1.2, who, body, small))}
      <Band k={ramp(t, 3.2, 3.6)} big="SIASATAN BERJALAN" small="JAKIM akan ambil tindakan jika ada kesalahan." />
    </div>
  );
};

const VIEW = {lat: 3.15, lon: 101.70, alt: 110, tilt: 14, head: 0};
export const pudu: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'C',
    kicker: 'BERHAMPIRAN PASAR PUDU, KL',
    big: [{w: 'AYAM TULAR'}, {w: 'APA KATA JAKIM?', s: 'a'}],
    sub: 'Premis tiada sijil halal, ditutup DBKL sejak 10 Okt',
    hero: {kind: 'map', pose: {...VIEW, alt: 160}, hl: {'pantaibarat_kl.png': 0.6}, marks: [{lat: PUDU[0], lon: PUDU[1], label: 'Pasar Pudu', side: 'right'}]},
  },
  dur: DUR,
  date: '22//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 70,
  head: [
    [{w: 'Dekat Pasar Pudu:', s: 'a'}],
    [{w: 'premis ayam tiada', s: 'b'}],
    [{w: 'sijil halal, kata JAKIM', s: 'b'}],
  ],
  brief: 'Premis diarah tutup DBKL sejak 10 Okt. Siasatan JAKIM masih berjalan.',
  pill: 'JAKIM, Harian Metro, Sinar Harian',
  sources: ['hmetro.com.my/mutakhir/2026/10/1426127', 'sinarharian.com.my/article/801376', 'sinarharian.com.my/article/801364'],
  barcode: ['PAKSI\\RADAR', '22.10.2026', 'PASAR PUDU'],
  patches: [WORLD, {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_kl.png'}],
  cam: [
    {t: 0, lat: 3.4, lon: 101.6, alt: 700, tilt: 6},
    {t: 0.5, lat: 3.4, lon: 101.6, alt: 700, tilt: 6},
    {t: 3.2, ...VIEW},
    {t: DUR, ...VIEW, alt: 160},
  ],
  fillAlt: [60, 2000],
  hl: {'pantaibarat_kl.png': (t) => 0.6 * span(t, 0.8, DUR - 0.6, 0.5)},
  badges: [],
  pins: [{lat: PUDU[0], lon: PUDU[1], from: 2.4, to: 4.7, label: 'Pasar Pudu', sub: 'PREMIS BERHAMPIRAN', tone: 'amber', side: 'right'}],
  overlay: PuduOverlay,
  hits: [1.0, 6.6, 13.9],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: JAKIM VIA HARIAN METRO (21 OKT), BHUIYEN SDN BHD VIA SINAR HARIAN (21 OKT)', Body: CheckCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.5},
    {at: 0.5, sfx: 'whoosh', vol: 0.3},
    {at: 2.4, sfx: 'ping', vol: 0.3},
    {at: CLAIM[0], sfx: 'whoosh', vol: 0.35},
    {at: 5.0, sfx: 'type', vol: 0.25},
    {at: 6.6, sfx: 'impact', vol: 0.4},
    {at: 8.6, sfx: 'type', vol: 0.3},
    {at: SCAN[0], sfx: 'whoosh', vol: 0.35},
    {at: 12.0, sfx: 'decode', vol: 0.3},
    {at: 13.9, sfx: 'impact', vol: 0.5},
    {at: 14.2, sfx: 'blip', vol: 0.3},
    {at: 15.6, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarPudu = makeRadar(pudu);
