import React from 'react';
import {AMBER, MONO, PAPER, decode, ramp} from './ui';
import {Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Row, Rule, SEASIA, WORLD, light} from './card';

// Facts: research/radar_sijil_lahir_facts.md (checked 12 Okt 2026, 16:30).

/** Rubber stamp that slams onto the viral claim. */
const Stamp: React.FC<{t: number; frame: number; text: string}> = ({t, frame, text}) => {
  const k = ramp(t, 0, 0.25);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', right: 70, top: 225, transform: `rotate(-9deg) scale(${1 + 0.9 * (1 - k)})`, opacity: k, border: `6px solid ${AMBER}`, color: AMBER, background: 'rgba(13,13,12,0.92)', fontFamily: MONO, fontWeight: 800, fontSize: 46, letterSpacing: 3, padding: '6px 18px'}}>
      {decode(text, ramp(t, 0.05, 0.4), frame, 71)}
    </div>
  );
};

const SijilCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = (a: number) => ramp(t, a, a + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <Head title="SEMAK FAKTA" tag="JPN · 12 OKT" t={t} frame={frame} />
      <Rule />
      <Row y={200} k={k(0.4)} left="DAKWAAN">
        <span style={{textDecoration: t > 1.2 ? 'line-through' : 'none', textDecorationThickness: 3}}>Sijil kelahiran tulisan tangan tidak sah untuk urusan rasmi</span>
      </Row>
      <Stamp t={t - 1.2} frame={frame} text="TIDAK TEPAT" />
      <Row y={340} k={k(1.7)} left="FAKTA">
        Semua sijil lama (kertas, tulisan tangan) <b>kekal sah</b>. Tak perlu tukar.
      </Row>
      <Row y={460} k={k(2.3)} left="BAHARU?">
        Cabutan format baharu di <b>mana-mana pejabat JPN</b>
      </Row>
      <Row y={560} k={k(2.8)} left="KOS">
        <span style={{fontSize: 44, fontWeight: 800}}>RM5</span> <span style={{fontSize: 28}}>· siap &lt; 5 minit</span>
      </Row>
      <Row y={650} k={k(3.3)} left="NASIHAT">
        Rosak atau pudar? Buat cabutan. <b>Elak laminate</b> dokumen (JPN).
      </Row>
      <Band k={ramp(t, 3.9, 4.25)} big="SIJIL LAMA = SAH" small={'"Sijil lahir tidak pernah tidak sah" - KP JPN'} />
    </div>
  );
};

const GUA_MUSANG = {lat: 4.9038, lon: 101.9644};

const sijil: Story = {
  dur: 24,
  date: '12//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 60,
  head: [
    [{w: 'SIJIL LAHIR', s: 'b'}, {w: 'LAMA'}],
    [{w: 'MASIH SAH', s: 'a'}],
    [{w: 'BAHARU:'}, {w: 'RM5,', s: 'a'}, {w: '<5 MINIT', s: 'a'}],
  ],
  brief: 'Dakwaan tular kononnya sijil kelahiran tulisan tangan tidak sah lagi adalah tidak tepat, kata KP JPN Datuk Badrul Hisham Alias. Sijil lama kekal sah. Mahu format baharu? Cabutan di mana-mana pejabat JPN, RM5, siap kurang 5 minit.',
  pill: 'Bernama · JPN',
  sources: [
    'utusansarawak.com.my/sijil-kelahiran-lama-masih-sah-cabutan-baharu-boleh-diperoleh-pada-harga-rm5-kp-jpn/',
    'scoop.my/berita/300607/sijil-kelahiran-tulisan-tangan-kertas-lama-kekal-sah-kp-jpn/',
    'threads.com/@jpnppofficial/post/DW9JGz-mkBS',
  ],
  barcode: ['PAKSI\\RADAR', '12.10.2026', 'GUA MUSANG/MY'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png', maskB: 'seasia_kelantan.png'},
    {tex: 'kelantan.jpg', box: [101.1, 4.1, 102.9, 6.3], maskB: 'kelantan_kelantan.png'},
  ],
  cam: [
    {t: 0, lat: 5, lon: 108, alt: 26000},
    {t: 2.4, lat: 4.3, lon: 102.2, alt: 2600},
    {t: 4.6, lat: 4.4, lon: 102.1, alt: 2300},
    {t: 6.4, lat: 4.95, lon: 101.9, alt: 520},
    {t: 8.8, lat: 4.97, lon: 101.88, alt: 470},
    {t: 10.0, lat: 4.4, lon: 102.2, alt: 2500},
    {t: 21.0, lat: 4.4, lon: 102.2, alt: 2600},
    {t: 24, lat: 5, lon: 108, alt: 26000},
  ],
  hl: {
    'seasia_malaysia.png': light(1.0, 23.0),
    'seasia_kelantan.png': light(4.6, 10.2),
    'kelantan_kelantan.png': light(4.6, 10.2),
  },
  badges: [
    {lat: 4.3, lon: 102.2, on: [[2.45, 4.5]], label: 'SIJIL LAHIR LAMA', big: 'SAH', sub: 'KP JPN · 12 OKT', icon: 'logo_jpn.png', slam: true},
    {...GUA_MUSANG, dx: -255, dy: -20, on: [[7.0, 9.4]], label: 'KP JPN', sub: 'BADRUL HISHAM ALIAS', img: {src: 'kp_jpn_badrul_2026-10-12_bernama.jpg', fit: 'photo', credit: 'Foto: Bernama, 12 Okt 2026'}},
    {lat: 4.4, lon: 102.2, on: [[10.2, 12.0]], label: 'CABUTAN BAHARU', big: 'RM5', unit: '< 5 MINIT', sub: 'DI MANA-MANA JPN', icon: 'logo_jpn.png'},
    {lat: 4.4, lon: 102.2, on: [[21.3, 23.2]], label: 'DAKWAAN TULAR', big: 'TIDAK', unit: 'TEPAT', sub: 'KATA KP JPN', slam: true},
  ],
  pins: [{...GUA_MUSANG, from: 6.0, to: 9.6, label: 'GUA MUSANG', sub: 'POS BALAR · 12 OKT'}],
  hits: [2.5, 21.35],
  photo: {from: 12.0, to: 14.2, src: 'jpn_kaunter_utc_sentul_bernama.jpg', tag: 'KAUNTER JPN · FOTO HIASAN', credit: 'FOTO HIASAN: BERNAMA', h: 588},
  card: {from: 14.2, to: 21.0, credit: 'SUMBER: KP JPN VIA BERNAMA · JPN', Body: SijilCard},
  cues: [
    {at: 2.5, sfx: 'impact', vol: 0.75},
    {at: 4.6, sfx: 'whoosh', vol: 0.35},
    {at: 6.0, sfx: 'ping', vol: 0.5},
    {at: 7.0, sfx: 'blip', vol: 0.4},
    {at: 9.6, sfx: 'whoosh', vol: 0.35},
    {at: 10.2, sfx: 'impact', vol: 0.45},
    {at: 11.95, sfx: 'tear', vol: 0.5},
    ...cardCues(14.2, 21.0),
    {at: 15.4, sfx: 'impact', vol: 0.65},
    {at: 21.35, sfx: 'impact', vol: 0.7},
    {at: 22.5, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarSijil = makeRadar(sijil);
