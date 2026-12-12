import React from 'react';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {AccountNode, LightColumn, LurePhone, MoneyStream, Odometer} from './fx3d';

// Facts: research/radar_skam_pahang_facts.md (checked 13 Okt 2026, 07:10). Three police cases, all in Pahang.

const CASES = [
  {key: 'pekan', lat: 3.4936, lon: 103.3897, place: 'PEKAN', who: 'Pesara guru, 65', loss: 1_100_000, value: '>RM1.1J', lure: 'IKLAN TIKTOK', icon: 'logo_tiktok.svg', heightKm: 34, rise: 3.51, slotX: 890},
  {key: 'bera', lat: 3.25, lon: 102.45, place: 'BERA', who: 'Pesara jurutera, 56', loss: 660_000, value: 'RM660K', lure: 'IKLAN FACEBOOK', icon: 'logo_facebook.svg', heightKm: 22, rise: 4.63, slotX: 540},
  {key: 'karak', lat: 3.418, lon: 101.983, place: 'KARAK', who: 'Pelajar, 18', loss: 32_115, value: 'RM32K', lure: 'PANGGILAN "POLIS"', icon: 'icon_call.svg', heightKm: 8, rise: 5.74, slotX: 190},
] as const;
const TOTAL = 1_792_115; // >RM1.1j + RM660,000 + RM32,115 (a floor: the Pekan figure is "lebih RM1.1 juta")

/** Odometer value: each case adds its loss while its column rises. */
const counted = (t: number) => {
  const steps = [
    [3.51, 4.4, 0, 1_100_000],
    [4.63, 5.5, 1_100_000, 1_760_000],
    [5.74, 6.5, 1_760_000, TOTAL],
  ] as const;
  let v = 0;
  for (const [a, b, from, to] of steps) if (t >= a) v = from + (to - from) * (1 - (1 - ramp(t, a, b)) ** 3);
  return v;
};

/** Screen positions of where the money went, beside each column (tuned on stills). */
const NODES = {
  pekan: {dx: 170, dy: 110, count: 6, label: '6 AKAUN', sub: '22 transaksi'},
  bera: {dx: 120, dy: 170, count: 3, label: '3 AKAUN', sub: 'atas nama syarikat'},
  karak: {dx: 20, dy: 190, count: 1, label: '"PELARI"', sub: 'wanita, 21'},
} as const;

const ScamMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const streamK = span(t, 8.6, 14.0, 0.5);
  const gone = ramp(t, 11.31, 11.6); // on the beat (phonk version)
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      {CASES.map((c) => {
        const base = proj(c.lat, c.lon);
        const top = proj(c.lat, c.lon, c.heightKm);
        const k = ramp(t, c.rise, c.rise + 1.0) * (1 - ramp(t, 14.0, 14.3));
        const n = NODES[c.key];
        const node = {x: c.slotX, y: 640};
        const nk = ramp(t, 8.8 + (c.rise - 3.51) * 0.2, 9.4 + (c.rise - 3.51) * 0.2) * (1 - ramp(t, 14.0, 14.3));
        return (
          <React.Fragment key={c.key}>
            <MoneyStream from={base} to={node} t={t} k={streamK * (1 - gone * 0.7)} bend={c.key === 'pekan' ? -60 : 60} />
            <LightColumn base={base} top={top} k={k} t={t} value={c.value} label={c.place} icon={c.icon} frame={frame} slot={{x: c.slotX, y: 330}} />
            <AccountNode at={node} k={nk} count={n.count} label={n.label} sub={n.sub} gone={gone} caught={c.key === 'karak'} frame={frame} />
          </React.Fragment>
        );
      })}
      <Odometer value={counted(t)} max={TOTAL} k={span(t, 3.2, 14.2, 0.4)} x={540} y={760} label="JUMLAH LESAP · 3 MANGSA" sub="SEKURANG-KURANGNYA · MENURUT POLIS" plus={t > 6.5} />
    </div>
  );
};

const TRIO = [
  {kind: 'ad' as const, logo: 'logo_tiktok.svg', app: 'TikTok', title: 'PELABURAN SAHAM', line: 'Iklan dilihat 21 Jun', place: 'PEKAN', who: 'Pesara guru, 65', months: 4, dur: '~4 BULAN', loss: '>RM1.1 JUTA', to: '→ 6 akaun bank'},
  {kind: 'ad' as const, logo: 'logo_facebook.svg', app: 'Facebook', title: 'MODAL RM10,000 · UNTUNG 10%', line: 'Iklan dilihat 5 Feb', place: 'BERA', who: 'Pesara jurutera, 56', months: 8, dur: '~8 BULAN', loss: 'RM660,000', to: '→ 3 akaun syarikat'},
  {kind: 'call' as const, logo: 'icon_call.svg', app: '', title: '"PEGAWAI POLIS"', line: 'Kononnya terlibat pengubahan wang haram', place: 'KARAK', who: 'Pelajar, 18', months: 0.1, dur: '3 HARI', loss: 'RM32,115', to: '→ "pelari" (ditahan)'},
];

const TrioCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="3 UMPAN" tag="MENURUT POLIS" t={t} frame={frame} />
    <Rule />
    {TRIO.map((c, i) => {
      const k = ramp(t, 0.3 + i * 0.3, 0.75 + i * 0.3);
      const info = ramp(t, 1.4 + i * 0.25, 1.8 + i * 0.25);
      return (
        <div key={c.place} style={{position: 'absolute', left: 64 + i * 281, top: 192, width: 250}}>
          <LurePhone kind={c.kind} logo={c.logo} app={c.app} title={c.title} line={c.line} k={k} t={t} />
          <div style={{opacity: info, marginTop: 14}}>
            <div style={{fontSize: 26, fontWeight: 800}}>{c.place}</div>
            <div style={{fontSize: 18, color: PAPER.mid}}>{c.who}</div>
            <div style={{marginTop: 10, fontSize: 16, fontWeight: 700, color: PAPER.mid}}>TERPEDAYA</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <div style={{height: 14, width: Math.max(8, (c.months / 8) * 170) * ramp(t, 1.8 + i * 0.25, 2.6 + i * 0.25), background: PAPER.ink}} />
              <div style={{fontSize: 20, fontWeight: 800}}>{c.dur}</div>
            </div>
            <div style={{marginTop: 8, fontSize: 24, fontWeight: 800, background: AMBER, display: 'inline-block', padding: '0 6px'}}>{c.loss}</div>
            <div style={{fontSize: 17, marginTop: 4}}>{c.to}</div>
          </div>
        </div>
      );
    })}
    <div style={{position: 'absolute', left: 64, top: 808, fontSize: 14, color: PAPER.mid, opacity: ramp(t, 1.2, 1.5)}}>Paparan telefon: ilustrasi</div>
    <Band k={ramp(t, 3.9, 4.25)} big="HUBUNGI NSRC 997" small="Semak akaun & no. telefon di Semak Mule sebelum bayar (PDRM)" />
  </div>
);

const skam: Story = {
  dur: 26,
  date: '13//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: '3 MANGSA', s: 'a'}, {w: 'PAHANG', s: 'b'}],
    [{w: 'LESAP'}, {w: 'RM1.79 JUTA', s: 'a'}],
    [{w: 'TIKTOK, FB,', s: 'a'}, {w: '"POLIS"', s: 'b'}],
  ],
  brief: 'Tiga kes skam di Pahang didedahkan polis 11–12 Okt: pesara guru di Pekan (iklan TikTok, lebih RM1.1 juta), pesara jurutera di Bera (iklan Facebook, RM660,000) dan pelajar di Karak (panggilan "polis" palsu, RM32,115). Semua disiasat bawah Seksyen 420.',
  pill: 'Polis Pahang via Bernama, BH',
  sources: [
    'bernama.com/en/crime_courts/news.php?id=2618526',
    'bharian.com.my/berita/kes/2026/10/1666928/pesara-rugi-rm660000-terpedaya-pelaburan-saham-tidak-wujud',
    'bharian.com.my/berita/kes/2026/10/1666868/pelajar-diperdaya-sindiket-penipuan-serah-wang-barang-kemas-ibu-bapa',
  ],
  barcode: ['PAKSI\\RADAR', '13.10.2026', 'PEKAN/BERA/KARAK'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_pahang.png'},
    {tex: 'pahang.jpg', box: [100.9, 2.3, 104.6, 5.0], height: 'pahang_h.png', reliefKm: 30, maskA: 'pahang_pahang.png', maskB: 'pahang_3daerah.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, lat: 3.2, lon: 102.7, alt: 900, tilt: 35, head: -15},
    {t: 6.4, lat: 3.25, lon: 102.7, alt: 740, tilt: 48, head: 2},
    {t: 9.0, lat: 3.25, lon: 102.75, alt: 720, tilt: 50, head: 14},
    {t: 12.0, lat: 3.25, lon: 102.8, alt: 760, tilt: 47, head: 22},
    {t: 14.2, lat: 3.25, lon: 102.8, alt: 800, tilt: 42, head: 26},
    {t: 21.8, lat: 3.35, lon: 102.75, alt: 1100, tilt: 30, head: 16},
    {t: 24.0, lat: 3.6, lon: 103.0, alt: 2300, tilt: 12, head: 6},
    {t: 26, lat: 4.0, lon: 108, alt: 26000},
  ],
  hl: {
    'seasia_pahang.png': light(1.0, 24.6),
    'pahang_pahang.png': light(1.0, 24.6),
    'pahang_3daerah.png': light(2.3, 24.6),
  },
  badges: [{lat: 3.6, lon: 103.0, on: [[21.85, 24.6]], label: 'JANGAN BAYAR', big: '997', unit: 'NSRC', sub: 'SEMAK MULE DULU', icon: 'logo_pdrm.svg', slam: true}],
  pins: [],
  sweep: {at: 1.9, lat: 3.3, lon: 102.7, blips: CASES.map((c) => [c.lat, c.lon] as [number, number])},
  hits: [11.31, 21.9],
  overlay: ScamMap,
  card: {from: 14.2, to: 21.8, credit: 'SUMBER: POLIS PAHANG VIA BERNAMA · BH · THE STAR', Body: TrioCard},
  cues: [
    {at: 1.9, sfx: 'ping', vol: 0.7},
    {at: 2.5, sfx: 'blip', vol: 0.35},
    {at: 2.62, sfx: 'blip', vol: 0.3},
    {at: 2.74, sfx: 'blip', vol: 0.3},
    {at: 3.51, sfx: 'impact', vol: 0.55},
    {at: 4.63, sfx: 'impact', vol: 0.5},
    {at: 5.74, sfx: 'impact', vol: 0.45},
    {at: 8.6, sfx: 'flyby', vol: 0.45},
    {at: 11.31, sfx: 'impact', vol: 0.75},
    ...cardCues(14.2, 21.8),
    {at: 21.9, sfx: 'impact', vol: 0.65},
    {at: 24.0, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarSkamPahang = makeRadar(skam);
// Phonk version: CC BY 3.0 "current" by WhiteWhyne; the drop (93.44 s in the file) lands as the camera reaches Pahang (2.4 s),
// and the key hits sit on its 107.7 BPM grid (2.4 + k × 0.557 s).
export const RadarSkamPahangPhonk = makeRadar({...skam, music: {src: 'phonk_08_current_phonk_synthwave.mp3', start: 91.04, vol: 0.55}});
