import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Row, Rule, SEASIA, WORLD, light} from './card';

// Facts: research/radar_scam_facts.md and research/radar_tudm_facts.md (checked 12 Okt 2026, 07:55).


// ---------- 1. Pesara guru rugi RM1.1 juta ----------
const ScamCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = (a: number) => ramp(t, a, a + 0.35);
  const done = Math.round(22 * ramp(t, 1.7, 3.0));
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <Head title="JEJAK WANG" tag="MENURUT POLIS" t={t} frame={frame} />
      <Rule />
      <Row y={200} k={k(0.45)} left="21 JUN">
        Nampak iklan pelaburan saham di <b>TikTok</b>
      </Row>
      <Row y={300} k={k(0.95)} left="↓">
        WhatsApp individu mengaku <b>ejen syarikat</b>
      </Row>
      <Row y={400} k={k(1.45)} left={<>21 OGOS<br />– 7 OKT</>}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(11, 44px)', gap: 7}}>
          {Array.from({length: 22}, (_, i) => (
            <div key={i} style={{height: 44, border: `2px solid ${PAPER.ink}`, background: i < done ? AMBER : 'transparent'}} />
          ))}
        </div>
        <div style={{marginTop: 12, fontSize: 40, fontWeight: 800}}>{done} TRANSAKSI</div>
      </Row>
      <Row y={600} k={k(3.0)} left="→">
        <div style={{display: 'flex', gap: 10}}>
          {Array.from({length: 6}, (_, i) => (
            <div key={i} style={{width: 78, height: 56, background: PAPER.ink, color: C.ink, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(t, 3.05 + i * 0.07, 3.2 + i * 0.07)}}>
              AKN{i + 1}
            </div>
          ))}
        </div>
        <div style={{marginTop: 10, fontSize: 30, fontWeight: 800}}>6 AKAUN BANK BERBEZA</div>
      </Row>
      <Row y={750} k={k(3.5)} left="DANA">
        <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: 24, fontWeight: 700}}>
          {['SIMPANAN', 'JUAL TANAH', 'PINJAMAN'].map((d) => (
            <span key={d} style={{border: `2px solid ${PAPER.ink}`, padding: '4px 12px'}}>{d}</span>
          ))}
        </div>
      </Row>
      <Band k={ramp(t, 3.9, 4.25)} big="RUGI > RM1.1 JUTA" small="Pulangan dijanji: TIADA · Kes Seksyen 420" />
    </div>
  );
};

const scam: Story = {
  date: '12//OKT//2026',
  tag: 'TERKINI',
  head: [
    [{w: 'PESARA GURU', s: 'b'}, {w: 'RUGI'}],
    [{w: 'RM1.1 JUTA,', s: 'a'}, {w: 'UMPAN', s: 'b'}],
    [{w: 'IKLAN DI'}, {w: 'TIKTOK', s: 'a'}],
  ],
  brief: 'Menurut polis, pesara guru, 65, nampak iklan pelaburan saham di TikTok pada 21 Jun. Dia buat 22 transaksi ke 6 akaun bank (21 Ogos–7 Okt) guna simpanan, hasil jual tanah dan pinjaman. Kes disiasat bawah Seksyen 420.',
  pill: 'Bernama · Malay Mail',
  sources: ['bernama.com/en/crime_courts/news.php?id=2618526', 'malaymail.com/news/malaysia/2026/10/11/pahang-retiree-loses-over-rm11m-in-tiktok-promoted-investment-scam/238659'],
  barcode: ['PAKSI\\RADAR', '12.10.2026', 'PAHANG/PEKAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_pahang.png'}, {tex: 'kuantan.jpg', box: [102.6, 3.0, 104.0, 4.4], maskA: 'kuantan_pahang.png'}],
  cam: [
    {t: 0, lat: 4.0, lon: 108.0, alt: 26000},
    {t: 2.4, lat: 3.7, lon: 102.6, alt: 2500},
    {t: 4.3, lat: 3.66, lon: 102.72, alt: 2150},
    {t: 6.3, lat: 3.53, lon: 103.24, alt: 380},
    {t: 7.2, lat: 3.51, lon: 103.27, alt: 340},
    {t: 11.6, lat: 3.7, lon: 102.65, alt: 2300},
    {t: 13.6, lat: 3.7, lon: 102.6, alt: 2450},
    {t: 16, lat: 4.0, lon: 108.0, alt: 26000},
  ],
  hl: {'seasia_pahang.png': light(1.2), 'kuantan_pahang.png': light(1.2)},
  badges: [{lat: 3.7, lon: 102.6, on: [[2.3, 4.6], [12.05, 14.8]], label: 'PAHANG', big: 'RM1.1', unit: 'JUTA', sub: 'RUGI'}],
  pins: [{lat: 3.4936, lon: 103.3897, from: 5.6, to: 7.1, label: 'PEKAN', sub: 'LAPORAN POLIS DIBUAT', side: 'left'}],
  card: {from: 7.0, to: 11.8, credit: 'SUMBER: POLIS PAHANG VIA BERNAMA', Body: ScamCard},
  cues: [
    {at: 2.3, sfx: 'impact', vol: 0.55},
    {at: 4.4, sfx: 'whoosh', vol: 0.35},
    {at: 5.6, sfx: 'ping', vol: 0.5},
    ...cardCues(7.0, 11.8),
    {at: 10.0, sfx: 'blip', vol: 0.4},
    {at: 12.05, sfx: 'impact', vol: 0.3},
    {at: 14.0, sfx: 'whoosh', vol: 0.45},
  ],
};

// ---------- 2. Pesawat TUDM terbang rendah, Kota Belud & Labuan ----------
const DAYS = [12, 13, 14, 15, 16, 17, 18, 19, 20];
const TudmCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const lit = Math.round(9 * ramp(t, 0.6, 1.9));
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="AMTOP 2/26" tag="LATIHAN TENTERA" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, top: 188, fontSize: 24, color: PAPER.mid}}>Air Mobility Tactical Operation · Siri 2/26</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 240, display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 8}}>
        {DAYS.map((d, i) => (
          <div key={d} style={{height: 112, border: `2px solid ${PAPER.ink}`, background: i < lit ? AMBER : 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontSize: 16, fontWeight: 700}}>OKT</div>
            <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1}}>{d}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 364, display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800, opacity: ramp(t, 1.9, 2.1)}}>
        <span>▲ MULA</span>
        <span>{lit} HARI</span>
        <span>TAMAT ▲</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 430, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: PAPER.mid, opacity: ramp(t, 2.0, 2.2)}}>TERBABIT</div>
      {['TUDM', 'TENTERA DARAT', 'TLDM'].map((n, i) => {
        const k = ramp(t, 2.1 + i * 0.18, 2.4 + i * 0.18);
        return (
          <div key={n} style={{position: 'absolute', left: 64, top: 470 + i * 68, height: 56, width: 520 * k, background: PAPER.ink, color: C.ink, fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', paddingLeft: 18, overflow: 'hidden', whiteSpace: 'nowrap', boxSizing: 'border-box', opacity: k > 0.05 ? 1 : 0}}>
            {n}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, right: 64, top: 690, fontSize: 28, lineHeight: 1.5, opacity: ramp(t, 3.0, 3.3)}}>
        {['Pesawat terbang rendah (taktikal)', 'Aset maritim bergerak', 'Dalam kawasan latihan diwartakan'].map((x) => (
          <div key={x}>
            <span style={{color: AMBER, WebkitTextStroke: `1px ${PAPER.ink}`}}>■</span> {x}
          </div>
        ))}
      </div>
      <Band k={ramp(t, 3.9, 4.25)} big="JANGAN PANIK" small="Ini latihan · 12–20 Okt · Kota Belud & Labuan" />
    </div>
  );
};

const tudm: Story = {
  date: '12//OKT//2026',
  tag: 'TERKINI',
  head: [
    [{w: 'PESAWAT'}, {w: 'TUDM', s: 'a'}],
    [{w: 'TERBANG RENDAH', s: 'b'}, {w: 'DI'}],
    [{w: 'KOTA BELUD,', s: 'a'}, {w: 'LABUAN', s: 'a'}],
  ],
  brief: 'TUDM minta orang ramai tidak panik jika nampak pesawat terbang rendah sekitar Kota Belud dan Labuan, 12–20 Okt. Ia latihan AMTOP Siri 2/26 bersama Tentera Darat dan TLDM, dalam kawasan latihan yang diwartakan.',
  pill: 'TUDM via Bernama',
  sources: [
    'bernama.com/bm/am/news.php?id=2618715',
    'thestar.com.my/news/nation/2026/10/11/rmaf-urges-public-not-to-panic-over-low-altitude-flights-in-kota-belud-labuan',
    'kosmo.com.my/2026/10/11/jangan-panik-lihat-pesawat-tudm-terbang-rendah-di-sabah-esok/',
  ],
  barcode: ['PAKSI\\RADAR', '12.10.2026', 'SABAH/LABUAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sabah.png', maskB: 'seasia_labuan.png'}, {tex: 'sabah.jpg', box: [114.6, 4.8, 117.0, 7.2], maskA: 'sabah_sabah.png', maskB: 'sabah_labuan.png'}],
  cam: [
    {t: 0, lat: 5.0, lon: 112.0, alt: 26000},
    {t: 2.4, lat: 5.4, lon: 116.9, alt: 2500},
    {t: 4.3, lat: 5.45, lon: 116.8, alt: 2150},
    {t: 6.2, lat: 5.78, lon: 115.84, alt: 980},
    {t: 7.2, lat: 5.8, lon: 115.86, alt: 930},
    {t: 11.6, lat: 5.45, lon: 116.85, alt: 2300},
    {t: 13.6, lat: 5.4, lon: 116.9, alt: 2450},
    {t: 16, lat: 5.0, lon: 112.0, alt: 26000},
  ],
  hl: {'seasia_sabah.png': light(1.2), 'sabah_sabah.png': light(1.2), 'seasia_labuan.png': light(1.6), 'sabah_labuan.png': light(1.6)},
  badges: [{lat: 5.4, lon: 116.9, on: [[2.3, 4.6], [12.05, 14.8]], label: 'SABAH·LABUAN', big: '9', unit: 'HARI', sub: '12 → 20 OKT'}],
  pins: [
    {lat: 6.351, lon: 116.431, from: 5.4, to: 7.1, label: 'KOTA BELUD', side: 'left'},
    {lat: 5.28, lon: 115.241, from: 5.6, to: 7.1, label: 'LABUAN'},
  ],
  // Illustrative low pass between the two areas named in the TUDM statement (no route was given).
  flights: [{path: [[6.62, 116.72], [6.35, 116.4], [6.0, 116.0], [5.75, 115.72], [5.55, 115.5]], from: 4.6, to: 6.8, tag: 'TERBANG RENDAH', tagAt: 5.7, note: 'ILUSTRASI · 12–20 OKT'}],
  card: {from: 7.0, to: 11.8, credit: 'SUMBER: TUDM VIA BERNAMA', Body: TudmCard},
  cues: [
    {at: 2.3, sfx: 'impact', vol: 0.55},
    {at: 4.4, sfx: 'whoosh', vol: 0.35},
    {at: 4.7, sfx: 'whoosh', vol: 0.25},
    {at: 5.4, sfx: 'ping', vol: 0.5},
    ...cardCues(7.0, 11.8),
    {at: 8.9, sfx: 'blip', vol: 0.4},
    {at: 12.05, sfx: 'impact', vol: 0.3},
    {at: 14.0, sfx: 'whoosh', vol: 0.45},
  ],
};

export const RadarScam = makeRadar(scam);
export const RadarTudm = makeRadar(tudm);
