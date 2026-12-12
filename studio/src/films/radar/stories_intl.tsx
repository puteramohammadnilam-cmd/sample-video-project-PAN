import React from 'react';
import {AMBER, MONO, PAPER, PLANE_D, ramp} from './ui';
import {Story, cardCues, makeRadar} from './Radar';
import {ASIA, Band, Head, Row, Rule, SEASIA, WORLD, light} from './card';

// Facts: research/radar_riyadh_facts.md and research/radar_zahid_china_facts.md (checked 12 Okt 2026, 09:00).

const Chips: React.FC<{items: string[]; ink?: boolean}> = ({items, ink}) => (
  <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: 24, fontWeight: 700}}>
    {items.map((d) => (
      <span key={d} style={{border: `2px solid ${PAPER.ink}`, padding: '4px 12px', ...(ink ? {background: PAPER.ink, color: AMBER} : {})}}>{d}</span>
    ))}
  </div>
);


// ---------- 3. Riyadh diserang lagi; tiada rakyat Malaysia terkorban ----------
const RiyadhCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = (a: number) => ramp(t, a, a + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <Head title="AMARAN HOUTHI" tag="DUNIA → MALAYSIA" t={t} frame={frame} />
      <Rule />
      <Row y={200} k={k(0.45)} left="10 OKT">
        Lapangan terbang Riyadh diserang: <b>≥12 maut, 309 cedera</b>
      </Row>
      <Row y={310} k={k(0.95)} left="11 OKT">
        Diserang lagi: 1 maut, 11 cedera. <b>Lapangan terbang ditutup.</b>
      </Row>
      <Row y={420} k={k(1.6)} left="HOUTHI">
        Dakwa bertanggungjawab. Amaran: elak <b>semua lapangan terbang & ruang udara Saudi</b>
      </Row>
      <Row y={570} k={k(2.4)} left="KECUALI">
        <Chips items={['MAKKAH', 'MADINAH']} ink />
      </Row>
      <Row y={660} k={k(3.0)} left="NASIHAT">
        Semak status penerbangan dengan syarikat penerbangan. Daftar <b>e-Konsular</b>.
      </Row>
      <Band k={ramp(t, 3.9, 4.25)} big="0 RAKYAT MALAYSIA" small="terkorban, menurut Wisma Putra · kedutaan bantu yang terkandas" />
    </div>
  );
};

const riyadh: Story = {
  dur: 24,
  date: '12//OKT//2026',
  tag: 'DUNIA → MALAYSIA',
  headSize: 60,
  head: [
    [{w: 'RIYADH', s: 'a'}, {w: 'DISERANG LAGI', s: 'b'}],
    [{w: '12+ MAUT,', s: 'a'}, {w: '0 RAKYAT', s: 'b'}],
    [{w: 'MALAYSIA', s: 'a'}, {w: 'TERKORBAN'}],
  ],
  brief: 'Lapangan terbang Riyadh diserang 10 Okt (≥12 maut, 309 cedera) dan 11 Okt. Houthi dakwa bertanggungjawab dan beri amaran: elak lapangan terbang Saudi, kecuali Makkah & Madinah. Wisma Putra: tiada rakyat Malaysia terkorban.',
  pill: 'Wisma Putra · Reuters',
  sources: [
    'malaymail.com/news/malaysia/2026/10/11/no-malaysian-casualties-reported-in-saudi-arabias-king-khalid-airport-attack-in-riyadh-says-wisma-putra/238642',
    'freemalaysiatoday.com/category/bahasa/tempatan/2026/10/11/wisma-putra-sahkan-tiada-rakyat-malaysia-terkorban-serangan-di-riyadh',
    'abc.net.au/news/2026-10-11/houthi-airport-attack-saudi-arabia-riyadh-closure/107253872',
  ],
  barcode: ['PAKSI\\RADAR', '12.10.2026', 'RIYADH/KL'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_saudi.png', maskB: 'asia_yemen.png'},
    {tex: 'mideast.jpg', box: [34, 10, 60, 34], maskA: 'me_saudi.png', maskB: 'me_yemen.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
  ],
  cam: [
    {t: 0, lat: 15, lon: 90, alt: 26000},
    {t: 2.4, lat: 23.8, lon: 43.5, alt: 3900},
    {t: 4.6, lat: 23.6, lon: 43.3, alt: 3700},
    {t: 9.4, lat: 23.6, lon: 43.2, alt: 3450},
    {t: 20.4, lat: 23.7, lon: 43.4, alt: 3700},
    {t: 22.4, lat: 8, lon: 95, alt: 12000},
    {t: 24, lat: 15, lon: 90, alt: 26000},
  ],
  fillAlt: [3000, 12000],
  hl: {
    'asia_saudi.png': light(1.2, 20.4),
    'me_saudi.png': light(1.2, 20.4),
    'asia_yemen.png': light(1.6, 20.4),
    'me_yemen.png': light(1.6, 20.4),
    'seasia_malaysia.png': light(21.2, 23.0),
  },
  badges: [
    {lat: 23.8, lon: 43.5, on: [[2.3, 4.3]], label: 'ARAB SAUDI', sub: '12+ MAUT · 309 CEDERA', img: {src: 'emblem_saudi_pd.svg', fit: 'emblem'}},
    {lat: 4.0, lon: 102.0, on: [[21.4, 23.3]], label: 'RAKYAT MALAYSIA', big: '0', unit: 'TERKORBAN', sub: 'WISMA PUTRA'},
  ],
  pins: [
    {lat: 24.957, lon: 46.698, from: 4.2, to: 9.5, label: 'RIYADH', sub: 'DISERANG 10 & 11 OKT', side: 'left'},
    {lat: 24.47, lon: 39.61, from: 5.0, to: 9.5, label: 'MADINAH', sub: 'DIKECUALIKAN', tone: 'ink'},
    {lat: 21.39, lon: 39.86, from: 5.2, to: 9.5, label: 'MAKKAH', sub: 'DIKECUALIKAN', tone: 'ink'},
  ],
  flights: [
    {
      // Illustrative: an inbound flight turns away from the closed airport (no specific flight implied).
      path: [[27.2, 43.2], [26.4, 44.5], [25.95, 45.4], [25.8, 45.85], [25.95, 45.3], [26.3, 44.6], [26.6, 44.1]],
      from: 4.5,
      to: 8.0,
      tag: 'RIYADH DITUTUP',
      tagAt: 6.1,
      tagSide: 'left',
      note: 'ILUSTRASI · TIADA PENERBANGAN',
    },
  ],
  photo: {from: 9.4, to: 11.8, src: 'kkia_saudia_2008_ccby.jpg', tag: 'KKIA, RIYADH · FOTO FAIL', credit: 'FOTO FAIL 2008: NED RUSSELL · CC BY 2.0'},
  card: {from: 11.8, to: 20.4, credit: 'SUMBER: WISMA PUTRA · REUTERS · ABC', Body: RiyadhCard},
  cues: [
    {at: 2.3, sfx: 'impact', vol: 0.55},
    {at: 4.2, sfx: 'ping', vol: 0.5},
    {at: 4.55, sfx: 'whoosh', vol: 0.3},
    {at: 5.0, sfx: 'ping', vol: 0.35},
    {at: 6.1, sfx: 'blip', vol: 0.4},
    {at: 9.35, sfx: 'tear', vol: 0.5},
    ...cardCues(11.8, 20.4),
    {at: 20.5, sfx: 'whoosh', vol: 0.45},
    {at: 21.4, sfx: 'impact', vol: 0.45},
    {at: 22.5, sfx: 'whoosh', vol: 0.35},
  ],
};

// ---------- 4. TPM Zahid lawatan kerja 5 hari ke China ----------
const ZahidCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = (a: number) => ramp(t, a, a + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <Head title="AGENDA 5 HARI" tag="LAWATAN KERJA" t={t} frame={frame} />
      <Rule />
      <Row y={200} k={k(0.45)} left="12–15 OKT">
        <b>BEIJING:</b> pertemuan dengan pemimpin kerajaan China
      </Row>
      <Row y={310} k={k(0.95)} left="15 OKT">
        Naib PM <b>Ding Xuexiang</b>, Dewan Besar Rakyat
      </Row>
      <Row y={420} k={k(1.45)} left="16 OKT">
        <b>TIANJIN:</b> ucaptama WVTEDC 2026, ~21 menteri asing hadir
      </Row>
      <Row y={540} k={k(2.1)} left="FOKUS">
        <Chips items={['DAGANGAN', 'PELABURAN', 'TEKNOLOGI', 'TVET']} />
      </Row>
      <Row y={680} k={k(2.8)} left="SUSULAN">
        Lawatan PM Anwar, 22–24 Sept. Ini lawatan <b>ke-3</b> Zahid ke China sebagai TPM.
      </Row>
      <Band k={ramp(t, 3.9, 4.25)} big="RM456.68 BIL" small="dagangan Malaysia–China Jan–Ogos 2026, naik 35.1%" />
    </div>
  );
};

const zahid: Story = {
  dur: 24,
  date: '12//OKT//2026',
  tag: 'MALAYSIA → DUNIA',
  headSize: 60,
  head: [
    [{w: 'TPM ZAHID', s: 'a'}, {w: 'KE'}, {w: 'CHINA', s: 'b'}],
    [{w: '5 HARI,', s: 'a'}, {w: '2 BANDAR', s: 'b'}],
    [{w: 'FOKUS'}, {w: 'TVET,', s: 'a'}, {w: 'DAGANGAN', s: 'b'}],
  ],
  brief: 'TPM Ahmad Zahid Hamidi dalam lawatan kerja ke China, 12–16 Okt. Di Beijing dia dijadual bertemu Naib PM Ding Xuexiang (15 Okt); di Tianjin, beri ucaptama WVTEDC 2026 (16 Okt). Fokus: dagangan, pelaburan, teknologi dan TVET.',
  pill: 'Bernama',
  sources: ['bernama.com/en/general/news.php?id=2618676', 'malaymail.com/news/malaysia/2026/10/11/dpm-zahid-to-lead-malaysian-delegation-on-five-day-china-working-visit/238721'],
  barcode: ['PAKSI\\RADAR', '12.10.2026', 'BEIJING/TIANJIN'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_china.png', maskB: 'asia_malaysia.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskB: 'seasia_malaysia.png'},
    {tex: 'beijing.jpg', box: [114.5, 37.8, 119.0, 41.2], maskA: 'beijing_china.png'},
  ],
  cam: [
    {t: 0, lat: 22, lon: 108, alt: 26000},
    {t: 2.4, lat: 4.0, lon: 102.5, alt: 4800},
    {t: 4.4, lat: 4.4, lon: 102.6, alt: 4600},
    {t: 5.7, lat: 22, lon: 110, alt: 9000},
    {t: 7.0, lat: 39.45, lon: 116.8, alt: 900},
    {t: 10.8, lat: 39.5, lon: 116.7, alt: 760},
    {t: 20.0, lat: 39.4, lon: 116.6, alt: 1200},
    {t: 22.0, lat: 31, lon: 108, alt: 9000},
    {t: 24, lat: 22, lon: 108, alt: 26000},
  ],
  fillAlt: [3000, 14000],
  hl: {
    'asia_malaysia.png': light(1.2, 23.0),
    'seasia_malaysia.png': light(1.2, 23.0),
    'asia_china.png': light(5.0, 23.0),
    'beijing_china.png': light(5.0, 23.0),
  },
  badges: [
    {lat: 4.0, lon: 102.5, on: [[2.3, 4.5]], label: 'TPM ZAHID', sub: '12 → 16 OKT', img: {src: 'zahid_2015_usembassy_pd.png', fit: 'photo', credit: 'Foto: Kedutaan AS KL, 2015 · domain awam'}},
    {lat: 39.904, lon: 116.407, on: [[8.8, 10.8]], label: 'DING XUEXIANG', sub: 'NAIB PM · 15 OKT', img: {src: 'ding_2023_eu_ccby.jpg', fit: 'photo', credit: 'Foto: Kesatuan Eropah 2023 · CC BY 4.0'}},
    {lat: 32, lon: 106, on: [[20.6, 23.2]], label: 'CHINA', sub: 'LAWATAN KE-3 TPM', img: {src: 'emblem_china_2020_pd.png', fit: 'emblem'}},
  ],
  pins: [
    {lat: 39.904, lon: 116.407, from: 6.6, to: 8.8, label: 'BEIJING', sub: '12–15 OKT · MESYUARAT'},
    {lat: 39.084, lon: 117.201, from: 6.8, to: 8.8, label: 'TIANJIN', sub: '16 OKT · UCAPTAMA', side: 'left'},
  ],
  // Malaysia -> Beijing: the trip itself (departure point not stated, so no city label at take-off).
  flights: [{path: [[3.6, 102.0], [12, 106.5], [22, 110.5], [31, 113.8], [39.9, 116.4]], from: 4.4, to: 7.0}],
  card: {from: 10.8, to: 20.0, credit: 'SUMBER: BERNAMA (DUTA MALAYSIA KE CHINA)', Body: ZahidCard},
  cues: [
    {at: 2.3, sfx: 'impact', vol: 0.55},
    {at: 4.4, sfx: 'whoosh', vol: 0.5},
    {at: 5.8, sfx: 'whoosh', vol: 0.35},
    {at: 6.6, sfx: 'ping', vol: 0.5},
    {at: 8.8, sfx: 'impact', vol: 0.35},
    ...cardCues(10.8, 20.0),
    {at: 20.1, sfx: 'whoosh', vol: 0.4},
    {at: 20.6, sfx: 'impact', vol: 0.45},
    {at: 22.1, sfx: 'whoosh', vol: 0.35},
  ],
};

// ---------- 5. FA-50M TUDM dijangka tiba bulan ini atau bulan depan ----------
/** 18 jets: the first 2 (October) light amber, the other 16 fill in toward March 2028. */
const Fleet: React.FC<{t: number}> = ({t}) => {
  const first = ramp(t, 2.9, 3.2);
  const rest = Math.round(16 * ramp(t, 3.3, 4.6));
  return (
    <div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(9, 56px)', gap: 8}}>
        {Array.from({length: 18}, (_, i) => {
          const on = i < 2 ? first > 0.5 : i - 2 < rest;
          return (
            <svg key={i} width={56} height={56} viewBox="0 0 64 64">
              <path d={PLANE_D} fill={i < 2 ? (on ? AMBER : 'none') : on ? PAPER.ink : 'none'} stroke={PAPER.ink} strokeWidth={2.5} />
            </svg>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, marginTop: 6, width: 568}}>
        <span style={{opacity: first}}>▲ 2 PERTAMA: OKT</span>
        <span style={{opacity: ramp(t, 4.4, 4.6)}}>BERFASA → MAC 2028 ▲</span>
      </div>
    </div>
  );
};

const Fa50Card: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = (a: number) => ramp(t, a, a + 0.35);
  const bil = Math.round(4 * ramp(t, 1.0, 1.6));
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <Head title="FA-50M TUDM" tag="KONTRAK & JADUAL" t={t} frame={frame} />
      <Rule />
      <Row y={200} k={k(0.45)} left="MEI 2023">
        Kontrak dengan KAI: <b>18 pesawat</b> FA-50 Block 20 (FA-50M)
      </Row>
      <Row y={300} k={k(0.95)} left="NILAI">
        <span style={{fontSize: 44, fontWeight: 800}}>~RM{bil} BILION</span>
      </Row>
      <Row y={380} k={k(1.45)} left="JUN 2026">
        TUDM: <b>2 pesawat pertama</b> dijadual tiba Okt; baki berfasa hingga Mac 2028
      </Row>
      <Row y={505} k={k(2.1)} left="12 OKT">
        Menteri: tiba <b>bulan ini atau bulan depan</b>; tiada maklumat penangguhan
      </Row>
      <Row y={630} k={k(2.8)} left="18 PESAWAT">
        <Fleet t={t} />
      </Row>
      <Band k={ramp(t, 4.7, 5.05)} big="18 PESAWAT" small="penghantaran berfasa hingga Mac 2028 · ~RM4 bilion" />
    </div>
  );
};

/** A small jet parked beside a neighbour's pin (they also fly the FA-50). */
const parked = (lat: number, lon: number, from: number) => ({path: [[lat - 0.4, lon], [lat + 0.4, lon]] as [number, number][], from, to: from + 0.8, hold: 1.4});

const fa50: Story = {
  dur: 26,
  date: '12//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: 'FA-50M', s: 'a'}, {w: 'PERTAMA', s: 'b'}],
    [{w: 'TIBA'}, {w: 'BULAN INI', s: 'a'}, {w: 'ATAU'}],
    [{w: 'BULAN DEPAN', s: 'b'}],
  ],
  brief: 'Menteri Pertahanan Khaled Nordin berkata FA-50M TUDM dijangka tiba bulan ini atau bulan depan, ikut jadual; tarikh akan diumumkan. Malaysia tempah 18 pesawat daripada KAI, Korea Selatan, bernilai hampir RM4 bilion.',
  pill: 'Bernama',
  sources: ['freemalaysiatoday.com/category/bahasa/tempatan/2026/10/12/penghantaran-pesawat-tempur-dari-korea-selatan-ikut-jadual', 'kosmo.com.my/2026/10/12/pesawat-fa-50m-dijangka-tiba-bulan-ini'],
  barcode: ['PAKSI\\RADAR', '12.10.2026', 'SACHEON/MY'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_my_kr.png', maskB: 'asia_fa50_nb.png'},
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png', maskB: 'seasia_fa50_nb.png'},
    {tex: 'korea.jpg', box: [124, 33, 131, 39.5], maskA: 'korea_skorea.png'},
  ],
  cam: [
    {t: 0, lat: 20, lon: 115, alt: 26000},
    {t: 2.4, lat: 36.0, lon: 127.9, alt: 2400},
    {t: 4.6, lat: 35.7, lon: 127.95, alt: 2200},
    {t: 6.6, lat: 22, lon: 117, alt: 6500},
    {t: 8.6, lat: 4.4, lon: 103.0, alt: 3600},
    {t: 11.0, lat: 4.4, lon: 103.0, alt: 3500},
    {t: 12.2, lat: 6, lon: 110, alt: 11000},
    {t: 23.2, lat: 6, lon: 110, alt: 11500},
    {t: 26, lat: 20, lon: 115, alt: 26000},
  ],
  chase: {flight: 0, from: 4.9, to: 8.6},
  hl: {
    'asia_my_kr.png': light(1.2, 25.0),
    'korea_skorea.png': light(1.2, 25.0),
    'seasia_malaysia.png': light(7.8, 25.0),
    'asia_fa50_nb.png': light(11.8, 13.6),
    'seasia_fa50_nb.png': light(11.8, 13.6),
  },
  badges: [
    {lat: 36.0, lon: 127.9, on: [[2.3, 3.7]], label: 'KOREA SELATAN', sub: '18 × FA-50M · ~RM4 BIL', img: {src: 'emblem_korea_pd.svg', fit: 'emblem'}},
    {lat: 4.4, lon: 103.0, on: [[9.1, 11.0]], label: 'KETIBAAN', big: 'OKT', unit: 'ATAU NOV', sub: 'MENURUT MENTERI', slam: true, icon: 'flag_malaysia_pd.svg'},
    {lat: 4.3, lon: 102.6, on: [[23.4, 25.2]], label: 'SEMUA 18 PESAWAT', big: 'MAC', unit: '2028', sub: 'BERFASA (TUDM)', icon: 'flag_malaysia_pd.svg'},
  ],
  pins: [
    {lat: 35.087, lon: 128.089, from: 3.7, to: 5.2, label: 'KAI · SACHEON', sub: 'PEMBUAT FA-50'},
    {lat: 13.75, lon: 100.5, from: 12.0, to: 13.7, label: 'THAILAND', sub: 'GUNA FA-50', tone: 'ink', icon: 'emblem_thailand_pd.svg'},
    {lat: 12.0, lon: 122.5, from: 12.15, to: 13.7, label: 'FILIPINA', sub: 'GUNA FA-50', tone: 'ink', side: 'left', icon: 'emblem_philippines_pd.svg'},
    {lat: -1.0, lon: 114.0, from: 12.3, to: 13.7, label: 'INDONESIA', sub: 'GUNA FA-50', tone: 'ink', icon: 'emblem_indonesia_pd.svg'},
  ],
  flights: [
    // Illustrative: the first two jets (scheduled for October, RMAF in June) as a pair; no base or route was stated.
    {path: [[35.05, 128.05], [30.5, 124.5], [22, 117.5], [12, 109], [5.2, 103.6], [4.2, 102.3]], from: 4.8, to: 8.6, tag: '2 PESAWAT PERTAMA', tagAt: 6.0, note: 'ILUSTRASI · JADUAL OKT (TUDM)', hero: true, formation: true},
    parked(10.0, 99.0, 12.0),
    parked(9.5, 123.0, 12.15),
    parked(1.0, 115.6, 12.3),
  ],
  sweep: {at: 8.55, lat: 4.3, lon: 102.6, blips: [[4.2, 102.3], [4.55, 101.95]]},
  hits: [9.1],
  photo: {from: 13.6, to: 16.0, src: 'fa50_paf_2022_pd.jpg', tag: 'FA-50 · TU FILIPINA · FOTO FAIL', credit: 'FOTO FAIL 2022: TENTERA UDARA FILIPINA · DOMAIN AWAM', h: 530, reticle: [0.49, 0.6]},
  card: {from: 16.0, to: 23.2, credit: 'SUMBER: BERNAMA (FMT) · KOSMO', Body: Fa50Card},
  cues: [
    {at: 2.3, sfx: 'impact', vol: 0.55},
    {at: 3.7, sfx: 'ping', vol: 0.45},
    {at: 4.8, sfx: 'flyby', vol: 0.65},
    {at: 6.0, sfx: 'blip', vol: 0.4},
    {at: 7.4, sfx: 'flyby', vol: 0.5},
    {at: 8.55, sfx: 'ping', vol: 0.75},
    {at: 9.1, sfx: 'impact', vol: 0.75},
    {at: 11.0, sfx: 'whoosh', vol: 0.35},
    {at: 12.0, sfx: 'ping', vol: 0.3},
    {at: 13.55, sfx: 'tear', vol: 0.5},
    {at: 13.9, sfx: 'blip', vol: 0.35},
    ...cardCues(16.0, 23.2),
    {at: 19.2, sfx: 'type', vol: 0.3},
    {at: 23.4, sfx: 'impact', vol: 0.4},
    {at: 24.4, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarRiyadh = makeRadar(riyadh);
export const RadarZahid = makeRadar(zahid);
export const RadarFa50 = makeRadar(fa50);
