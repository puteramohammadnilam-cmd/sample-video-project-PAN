// RADAR DUNIA, 12 berita (user, 12 Nov 2026: "all 12 in one", each country shows "title of the news" then one paragraph below it).
// One globe flight Jakarta to Washington. v2 (user, after the 248 s v1: ~5 s per country): every stop holds 5 s with the seal
// (upper left, on its land) and the card under it together. Ends on the RADAR DUNIA sign-off, no question.
// Facts: research/radar_dunia12_facts.md (claim tables in research/dunia12_facts_A/B/C.md). Corrections from the fact check:
// Portugal at least 222 flights (not 300+); Abu Dhabi: no swap size yet (the 1,000 was last year's swap); no injury line
// for Saudi (Reuters gives none); fires 'so far in 2026' (Jakarta Post); Indonesia's 154 detentions were in Yogyakarta and not tied to Gibran (left out);
// Li Qiang confirmed by China's foreign ministry Wed (FMT/AFP), summit 15-18 Nov; Lebanon "more than one million" (Al Jazeera,
// FAO/WFP joint statement Wed), not the 1.05 million / 21% read off a secondary site. Regional relief: public/radar/dunia12/.
import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, EmblemChip, MONO, PAPER} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Head, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';
import {emblem} from './emblems';
import {projector} from './globe';

type Pose = {lat: number; lon: number; alt: number};
type StopDef = {
  place: string; // emblems.json key, also the on-screen country name
  name?: string; // on-screen name when it differs from the seal's place
  alt: number; // camera height at the stop; the pose itself is solved so the seal lands at SEAL_AT
  seal?: {place?: string; lat?: number; lon?: number};
  chips?: [string, string][]; // second countries in the story: [emblems.json key, label]
  my?: true; // the card carries the Malaysia link tag
  far?: true; // long flight: two legs over a high mid key, so the globe turns instead of smearing
  title: string;
  para: string;
  src: string;
};

// ---------- the words (every on-screen sentence lives here, so the timing counts them) ----------
const STOPS: StopDef[] = [
  {
    place: 'Indonesia',
    alt: 3500,
    seal: {lat: -7.2, lon: 109.6}, // central Java, near the capital story
    title: 'Naib Presiden Indonesia, Gibran, letak jawatan',
    para: 'Gibran serah surat letak jawatan kepada Presiden Prabowo pada Rabu, kata pembantunya. Sehari sebelum itu, Mahkamah Agung arah sijil penyetaraan pendidikannya ditarik balik. Kira-kira 120 ahli parlimen sudah hantar petisyen untuk memecatnya.',
    src: 'REUTERS, 11 NOV',
  },
  {
    place: 'Malaysia',
    name: 'Indonesia',
    alt: 7600,
    // seal: Malaysia (the smoke's reach), Jalur Gemilang crescent and star on the peninsula
    my: true,
    title: '2.88 juta hektar terbakar di Indonesia',
    para: 'Itu anggaran satelit Nusantara Atlas setakat ini tahun 2026, lebih tiga kali keluasan Selangor. Sepanjang 2019, jumlahnya 2.63 juta hektar. Asapnya sampai ke Malaysia dan Singapura. Angka rasmi kerajaan setakat Julai: 202,000 hektar.',
    src: 'AFP, 11 NOV. SELANGOR: KIRAAN PAKSI',
  },
  {
    place: 'Filipina',
    alt: 3800,
    seal: {lat: 15.9, lon: 121.0}, // Luzon
    chips: [['China', 'CHINA'], ['Amerika Syarikat', 'AMERIKA']],
    title: 'Li Qiang dan Trump ke Sidang ASEAN di Manila',
    para: 'Perdana Menteri China Li Qiang akan hadir sidang di Manila, 15 hingga 18 Nov, kata Kementerian Luar China. Presiden Amerika Donald Trump, Lula dari Brazil dan Mark Carney dari Kanada juga disahkan hadir.',
    src: 'AFP VIA FMT, 11 NOV',
  },
  {
    place: 'Arab Saudi',
    alt: 5600,
    far: true,
    title: 'Arab Saudi pintas peluru berpandu Houthi',
    para: 'Tiga peluru berpandu jelajah menuju kawasan Riyadh dipintas dan dimusnahkan, kata gabungan pimpinan Saudi pada Rabu. Dua dron dikatakan menghala ke Mekah dan kawasan selatan. Houthi nafi sasarkan Mekah.',
    src: 'REUTERS, 11 NOV',
  },
  {
    place: 'UAE',
    alt: 2200,
    chips: [['Rusia', 'RUSIA'], ['Ukraine', 'UKRAINE'], ['Amerika Syarikat', 'AMERIKA']],
    title: 'Rusia dan Ukraine setuju tukar tawanan',
    para: 'Rundingan diatur Amerika di Abu Dhabi, 10 hingga 11 Nov, pertemuan pertama sejak Februari. Kedua-dua pihak setuju pada dasarnya untuk tukar tawanan perang. Pegawai tentera Rusia kata ia antara yang terbesar, dalam dua atau tiga minggu lagi.',
    src: 'AP, 11 NOV',
  },
  {
    place: 'Iran',
    alt: 5200,
    chips: [['Amerika Syarikat', 'AMERIKA']],
    title: 'Iran ugut serang pangkalan Amerika di Eropah',
    para: 'Setiausaha Majlis Keselamatan Negara Tertinggi Iran, Mohsen Rezaei, kata Iran mungkin serang pangkalan tentera Amerika di Eropah, jika pesawat Amerika berlepas dari situ untuk bom Iran.',
    src: 'AL MAYADEEN VIA TASS, 11 NOV',
  },
  {
    place: 'Lubnan',
    alt: 1500,
    title: 'Lebih sejuta orang di Lubnan krisis makanan',
    para: 'Agensi PBB FAO dan WFP, bersama Kementerian Pertanian Lubnan, kata jumlah ini dijangka naik ke 1.15 juta menjelang pertengahan 2027. Simpanan keluarga habis, hutang tinggi, harga makanan dan minyak masih mahal.',
    src: 'FAO, WFP VIA AL JAZEERA, 11 NOV',
  },
  {
    place: 'Kenya',
    alt: 4600,
    title: 'Pesakit Ebola terakhir Kenya keluar hospital',
    para: 'Kenya catat 9 kes dan 2 kematian sejak kes pertama disahkan pada 6 Okt. Kini bermula kiraan 42 hari. Jika tiada kes baharu hingga 23 Dis, Kenya boleh diisytihar bebas Ebola.',
    src: 'AP, WHO AFRIKA, 11 NOV',
  },
  {
    place: 'Itali',
    alt: 4300,
    far: true,
    seal: {lat: 42.9, lon: 12.6}, // Umbria: the registry point (north) sat under the date
    chips: [['United Kingdom', 'UK'], ['Ireland', 'IRELAND']],
    title: 'Ugutan bom palsu, lebih 300 sekolah Itali dikosongkan',
    para: 'E-mel ugutan bom dihantar ke sekolah di seluruh Itali pada Rabu. Perdana Menteri Giorgia Meloni kata tiada bahaya sebenar. Ugutan palsu serupa turut sampai ke sekolah di United Kingdom dan Ireland.',
    src: 'EURONEWS, REUTERS, 11 NOV',
  },
  {
    place: 'Sepanyol',
    alt: 3700,
    title: 'Mogok umum di seluruh Sepanyol',
    para: 'Mogok 24 jam pada Rabu, yang pertama di seluruh negara dalam 14 tahun, dipanggil kesatuan sekerja CCOO dan UGT. Slogannya: gaji, rumah, harga. Ia kurang tiga minggu sebelum pilihan raya umum 29 Nov.',
    src: 'CNBC, XINHUA, 11 NOV',
  },
  {
    place: 'Portugal',
    alt: 2500,
    title: 'Ribut Charles: 222 penerbangan dibatalkan',
    para: 'Portugal tutup sekolah dan batalkan ratusan penerbangan pada Rabu ketika Ribut Charles menghampiri. Sekurang-kurangnya 222 penerbangan dibatalkan di Lisbon dan Faro. Di Pulau Madeira, tiupan angin melebihi 130 km sejam.',
    src: 'ANADOLU, LUSA, IPMA, 11 NOV',
  },
  {
    place: 'Amerika Syarikat',
    name: 'Amerika',
    alt: 12500,
    far: true,
    chips: [['Rusia', 'RUSIA']],
    title: 'Duta Rusia ke Amerika meninggal dunia mengejut',
    para: 'Kementerian Luar Rusia kata Alexander Darchiev, 66, meninggal dunia secara mengejut pada Rabu. Punca kematian tidak dinyatakan. Dia baru kira-kira setahun setengah jadi duta di Washington.',
    src: 'AL JAZEERA, 11 NOV',
  },
];
const N = STOPS.length;

// ---------- timeline (story seconds) ----------
// User, 12 Nov after v1 (248 s, 3 words/s per card): "each u just stay around 5 seconds jelah". Each country now holds HOLD_S
// with the seal (upper left, on its own land) and the card under it on screen together; viewers pause to read the paragraph.
const OPEN_S = 2.4; // headline over the still globe
const MOVE_S = 2.5; // slow-camera rule: a 4x dive takes ≥ 2.4 s
const FAR_LEG = 2.5; // each leg of a long flight (out to the high key, down to the stop)
const HOLD_S = 5.0; // the stop on screen; also the seal window (calm rule ≥ 2.6 s on a near-still map)
const CARD_IN = 0.4; // the card follows the seal's rise
const HIGH = 16000;
type Timed = StopDef & {mv: number; land: number; at: number; end: number};
const TIMED: Timed[] = STOPS.reduce<Timed[]>((acc, s) => {
  const mv = acc.length ? acc[acc.length - 1].end : OPEN_S;
  const land = mv + (s.far ? 2 * FAR_LEG : MOVE_S);
  return [...acc, {...s, mv, land, at: land + CARD_IN, end: land + HOLD_S}];
}, []);

// ---------- seal placement ----------
const SEAL_SIZE = 200;
const SEAL_AT = {x: 330, y: 440}; // clear of the date stamp (y ≤ 300), the tag chip (x ≥ 840) and the card (y ≥ 585)
const sealLL = (s: StopDef): [number, number] => {
  const e = emblem(s.seal?.place ?? s.place);
  return [s.seal?.lat ?? e.lat, s.seal?.lon ?? e.lon];
};
/** The camera pose that puts the seal's point (on its own land) at SEAL_AT: a few Newton steps on the globe's own projector. */
const aim = (s: StopDef): Pose => {
  const [la, lo] = sealLL(s);
  let c: Pose = {lat: la, lon: lo, alt: s.alt};
  for (let i = 0; i < 12; i++) {
    const p = projector({...c, tilt: 0, head: 0})(la, lo);
    const kmPx = (0.3 * c.alt) / 1080;
    c = {...c, lat: c.lat - ((p.y - SEAL_AT.y) * kmPx) / 111, lon: c.lon + ((p.x - SEAL_AT.x) * kmPx) / (111 * Math.cos(c.lat * (Math.PI / 180)))};
  }
  return c;
};
const AIM = TIMED.map(aim);
const LAST = TIMED[N - 1];
const CARD_AT = LAST.end + 0.2;
const CARD_S = 4.8;
const DUR = Math.round((CARD_AT + CARD_S + 0.3) * 20) / 20;

// ---------- look ----------
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.4, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 16): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

/** One stop's card: emblem + n/12 + country, the news title, one paragraph, the source line. */
const StopCard: React.FC<{s: Timed; i: number; t: number}> = ({s, i, t}) => {
  const k = life(t, s.at, s.end + 0.15, 0.35, 0.3);
  if (k <= 0) return null;
  const kTitle = prog(t, s.at + 0.1, s.at + 0.5, ARRIVE);
  const kPara = prog(t, s.at + 0.35, s.at + 0.75, ARRIVE);
  return (
    <>
      {/* shade only under the card, so the seal and its land stay bright above */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0) 530px, rgba(5,5,5,0.86) 620px, rgba(5,5,5,0.86) 100%)', opacity: k}} />
      <div style={{position: 'absolute', left: X0, width: W0, top: 585, opacity: k}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: AMBER}}>
            {i + 1}/{N}
          </div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: INK}}>{s.name ?? s.place}</div>
          <div style={{flex: 1}} />
          {(s.chips ?? []).map(([place, label]) => (
            <div key={place} style={{display: 'flex', alignItems: 'center', gap: 6}}>
              <EmblemChip src={emblem(place).file} size={46} k={k} />
              <div style={{fontFamily: MONO, fontSize: 22, color: LBL}}>{label}</div>
            </div>
          ))}
        </div>
        {s.my ? (
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, ...rise(kTitle)}}>
            <EmblemChip src={emblem('Malaysia').file} size={42} k={kTitle} />
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: AMBER}}>KAITAN MALAYSIA</div>
          </div>
        ) : null}
        <div style={{marginTop: s.my ? 10 : 16, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.06, letterSpacing: -0.8, color: C.ink, textWrap: 'balance', ...rise(kTitle)}}>
          {s.title}
        </div>
        <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 600, fontSize: 33, lineHeight: 1.25, color: '#DAD8D0', ...rise(kPara, 10)}}>{s.para}</div>
        <div style={{marginTop: 12, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, opacity: kPara}}>SUMBER: {s.src}</div>
      </div>
    </>
  );
};

/** Words, behind the text block (motion grammar). */
const Top: React.FC<OverlayProps> = ({t, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    {TIMED.map((s, i) => (
      <StopCard key={i} s={s} i={i} t={t} />
    ))}
  </div>
);

// ---------- sign-off card (RADAR DUNIA: no question) ----------
const SignCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="BERITA DUNIA" tag="11 NOV" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, right: 64, top: 220, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.08, opacity: prog(t, 0.2, 0.6, ARRIVE)}}>
      12 berita dunia, Rabu 11 Nov.
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 310, display: 'flex', flexWrap: 'wrap', gap: '14px 16px', opacity: prog(t, 0.6, 1.0, ARRIVE)}}>
      {[...new Set(STOPS.map((s) => (s.name ?? s.place).toUpperCase()))].map((c) => (
        <div key={c} style={{fontSize: 30, fontWeight: 800, letterSpacing: 1.5, background: PAPER.ink, color: AMBER, padding: '4px 14px'}}>
          {c}
        </div>
      ))}
    </div>
    <Stamp text="SELESAI" k={prog(t, 1.6, 2.05, STAMP)} size={80} rot={-6} style={{left: 200, top: 640}} />
  </div>
);

// ---------- map ----------
const P = (tex: string, box: [number, number, number, number]) => ({tex: `dunia12/${tex}.jpg`, box});
const PATCHES = [
  WORLD,
  {tex: 'asia.jpg', box: ASIA},
  {tex: 'seasia.jpg', box: SEASIA},
  {tex: 'mideast.jpg', box: [34, 10, 60, 34] as [number, number, number, number]},
  P('luzon', [116, 4, 128, 20]),
  P('gulf', [50, 21, 58, 27]),
  P('iran', [43, 24, 64, 40]),
  P('levant', [33, 31.5, 38, 36]),
  P('kenya', [32, -6, 44, 6]),
  P('italy', [5, 36, 20, 48]),
  P('iberia', [-11, 35, 4, 44.5]),
  P('usa', [-126, 23, -66, 50]),
];
const WIDE = {lat: 2, lon: 108, alt: 14000, tilt: 0, head: 0};
const pose = (c: Pose, f = 1) => ({lat: c.lat, lon: c.lon, alt: c.alt * f, tilt: 0, head: 0});
const DRIFT = 0.97; // the camera eases in under each stop (moving background, slow enough to count as still for the seal)
const CAM = TIMED.flatMap((s, i) => {
  const prev = i ? pose(AIM[i - 1], DRIFT) : WIDE;
  const mid = {lat: (prev.lat + AIM[i].lat) / 2, lon: (prev.lon + AIM[i].lon) / 2, alt: HIGH, tilt: 0, head: 0};
  return [{t: s.mv, ...prev}, ...(s.far ? [{t: s.mv + FAR_LEG, ...mid}] : []), {t: s.land, ...pose(AIM[i])}];
});

export const dunia12: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 139},
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'B',
    kicker: 'RABU 11 NOV, 12 NEGARA',
    big: [{w: '12 BERITA', s: 'a'}, {w: 'DUNIA', s: 'b'}],
    sub: 'Gibran letak jawatan, asap Indonesia, Houthi, Iran, Lubnan, Eropah, Ebola.',
    hero: {kind: 'map', pose: {lat: 22, lon: 40, alt: 26000, tilt: 0, head: 0}},
  },
  dur: DUR,
  date: '11//NOV//2026',
  tag: 'BERITA DUNIA',
  headSize: 50,
  head: [
    [{w: '12 berita dunia, Rabu 11 Nov:', s: 'a'}],
    [{w: 'Naib Presiden Indonesia', s: 'b'}],
    [{w: 'letak jawatan, dan 11 lagi.', s: 'b'}],
  ],
  brief: 'Asap Indonesia sampai Malaysia, Houthi, Iran, Lubnan, Eropah dan Ebola.',
  pill: 'REUTERS, AFP, AP, AL JAZEERA',
  sources: ['reuters.com (11 Nov)', 'france24.com (AFP, 11 Nov)', 'freemalaysiatoday.com (11 Nov)', 'aljazeera.com (11 Nov)', 'tass.com (11 Nov)', 'euronews.com (11 Nov)', 'cnbc.com (11 Nov)', 'aa.com.tr (11 Nov)', 'afro.who.int (11 Nov)'],
  barcode: ['PAKSI\\RADAR', '11.11.2026', '12 NEGARA'],
  patches: PATCHES,
  cam: [{t: 0, ...WIDE}, ...CAM, {t: LAST.end, ...pose(AIM[N - 1], DRIFT)}, {t: DUR, ...pose(AIM[N - 1], DRIFT * 0.98)}],
  fillAlt: [400, 26000],
  hl: {},
  seals: TIMED.map((s) => {
    const [lat, lon] = sealLL(s);
    return {place: s.seal?.place ?? s.place, from: s.land, to: s.end, size: SEAL_SIZE, lat, lon};
  }),
  badges: [],
  pins: [],
  top: Top,
  card: {
    from: CARD_AT,
    to: CARD_AT + CARD_S,
    credit: 'SUMBER: REUTERS, AFP, AP, AL JAZEERA, TASS, EURONEWS, CNBC, ANADOLU, WHO AFRIKA (11 NOV). LAMBANG: WIKIMEDIA COMMONS. PETA: AWS TERRAIN TILES',
    Body: SignCard,
  },
  cues: [
    ...TIMED.flatMap((s) => [
      {at: s.mv + 0.05, sfx: 'whoosh', vol: 0.3},
      {at: s.land + 0.1, sfx: 'ping', vol: 0.28},
      {at: s.at + 0.1, sfx: 'type', vol: 0.22},
    ]),
    ...cardCues(CARD_AT, CARD_AT + CARD_S).filter((c) => c.sfx !== 'impact'),
    {at: CARD_AT + 1.6, sfx: 'impact', vol: 0.5},
  ],
};

export const RadarDunia12 = makeRadar(dunia12);
