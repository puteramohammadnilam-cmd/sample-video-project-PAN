import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, Badge, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {LightColumn, MoneyStream} from './fx3d';
import {Gavel, MonthGrid, NoRaidChip, PrisonBars, Stamp, VerdictTrace} from './fxBold';

// Facts: research/radar_imigresen_perak_facts.md (checked 13 Okt 2026, ~20:30). Court of Appeal reinstated the 2022 Sessions
// Court conviction (High Court had acquitted in Aug 2025): 3 years + RM85,000, serving from 13 Okt 2026. Convicted, so "rasuah".
// Music version: the user's own "The Godfather Waltz (Main Title)", from 1.0 s in the file, so its trumpet phrases land on the
// gavel strikes (11.5, 13.45 s) and the loud third phrase on the prison-bars slam (23.85 s).

const MANJUNG = {lat: 4.2066, lon: 100.6627};
const MERU = {lat: 4.6528, lon: 101.0656}; // Meru Valley Golf & Country Club, Ipoh: where the bribe was asked for and paid
const IPOH = {lat: 4.5975, lon: 101.079}; // Ipoh courts
const PJY = {lat: 2.935, lon: 101.6886}; // Istana Kehakiman, Putrajaya

const STRIKE_2022 = 9.7;
const STRIKE_2025 = 11.5;
const STRIKE_2026 = 13.45;
const PHOTO = 14.6;
const CARD = 16.8;
const CARD_END = 23.6;
const SLAM = 23.85;
const DUR = 27;

const easeInOut = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);

const BribeMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const out = 1 - ramp(t, 8.4, 8.9);
  const meru = proj(MERU.lat, MERU.lon);
  const meru2 = proj(MERU.lat - 0.06, MERU.lon + 0.1);
  const man = proj(MANJUNG.lat, MANJUNG.lon);
  const noRaid = ramp(t, 6.6, 7.1) * out;
  return (
    <>
      <LightColumn base={meru} top={proj(MERU.lat, MERU.lon, 30)} k={ramp(t, 4.0, 5.0) * out} t={t} value="RM10,000" label="DIMINTA · SEBULAN" frame={frame} slot={{x: 300, y: 330}} />
      <LightColumn base={meru2} top={proj(MERU.lat - 0.06, MERU.lon + 0.1, 21)} k={ramp(t, 5.0, 6.0) * out} t={t} value="RM7,000" label="DITERIMA · 11 NOV 2015" frame={frame} slot={{x: 780, y: 330}} />
      <MoneyStream from={man} to={meru2} t={t} k={span(t, 5.2, 8.6, 0.4)} bend={-80} />
      {noRaid > 0 ? (
        <div style={{position: 'absolute', left: man.x - 48, top: man.y + 60, display: 'flex', alignItems: 'center', gap: 12, opacity: noRaid}}>
          <NoRaidChip k={noRaid} size={92} />
          <div style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>
            <div style={{fontSize: 18, color: '#BDBCB6', letterSpacing: 2}}>JANJI</div>
            <div style={{fontSize: 30, fontWeight: 800, color: C.bg, background: AMBER, padding: '0 8px'}}>{decode('TIADA SERBUAN', noRaid, frame, 51)}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

const CourtMap: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = span(t, 8.9, PHOTO + 0.1, 0.3);
  if (k <= 0) return null;
  const ipoh = proj(IPOH.lat, IPOH.lon);
  const pjy = proj(PJY.lat, PJY.lon);
  const m = easeInOut(ramp(t, 12.0, 12.95));
  const at = {x: ipoh.x + (pjy.x - ipoh.x) * m, y: ipoh.y + (pjy.y - ipoh.y) * m};
  const strike = t < 10.5 ? ramp(t, STRIKE_2022 - 0.5, STRIKE_2022 + 0.1) : t < 12 ? ramp(t, STRIKE_2025 - 0.5, STRIKE_2025 + 0.1) : ramp(t, STRIKE_2026 - 0.5, STRIKE_2026 + 0.1);
  const trail = m > 0 && m < 1;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {m > 0 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <line x1={ipoh.x} y1={ipoh.y} x2={at.x} y2={at.y} stroke={AMBER} strokeWidth={5} strokeDasharray="14 10" opacity={0.9} />
        </svg>
      ) : null}
      <Gavel x={at.x + 30} y={at.y - 70} k={ramp(t, 9.0, 9.3)} strike={trail ? 0 : strike} size={150} />
      <div style={{position: 'absolute', left: ipoh.x + 170, top: ipoh.y + 110}}>
        <Stamp text="2022: BERSALAH" k={ramp(t, STRIKE_2022, STRIKE_2022 + 0.3) * (1 - ramp(t, STRIKE_2025 - 0.15, STRIKE_2025))} size={30} />
      </div>
      <div style={{position: 'absolute', left: ipoh.x + 170, top: ipoh.y + 110}}>
        <Stamp text="2025: BEBAS" k={ramp(t, STRIKE_2025, STRIKE_2025 + 0.3)} size={30} color={C.ink} rot={6} />
      </div>
      <div style={{position: 'absolute', left: pjy.x + 120, top: pjy.y - 120}}>
        <Stamp text="2026: BERSALAH" k={ramp(t, STRIKE_2026, STRIKE_2026 + 0.3)} size={36} />
      </div>
    </div>
  );
};

/** Final beat: prison bars slam down on the music, then the sentence badge and a 36-month grid sit on top. */
const Sentence: React.FC<OverlayProps> = ({t, frame}) => {
  if (t < SLAM - 0.5) return null;
  const down = ramp(t, SLAM - 0.4, SLAM + 0.17);
  const bars = t < 25.5 ? down : 0.7 * (1 - ramp(t, 25.5, 26.2));
  const bk = ramp(t, SLAM, SLAM + 0.55) * (1 - ramp(t, 25.6, 25.9));
  return (
    <>
      <PrisonBars k={bars} frame={frame} bottom={930} />
      <Badge x={720} y={560} k={bk} frame={frame} label="HUKUMAN" big="3" unit="TAHUN" sub="+ DENDA RM85,000" icon="logo_sprm.svg" slam />
      <MonthGrid n={36} cols={6} k={ramp(t, SLAM + 0.3, SLAM + 0.8) * (1 - ramp(t, 25.6, 25.9))} fill={1 / 36} x={300} y={400} label="36 BULAN" sub="MULA 13 OKT 2026" frame={frame} />
    </>
  );
};

const PerakOverlay: React.FC<OverlayProps> = (p) => (
  <>
    <BribeMap {...p} />
    <CourtMap {...p} />
    <Sentence {...p} />
  </>
);

const PerakCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, left: string, body: React.ReactNode) => (
    <div style={{position: 'absolute', left: 64, right: 64, top: y, display: 'flex', gap: 20, opacity: ramp(t, at, at + 0.3), transform: `translateX(${(1 - ramp(t, at, at + 0.3)) * -24}px)`}}>
      <div style={{width: 150, flexShrink: 0, fontSize: 22, fontWeight: 800}}>{left}</div>
      <div style={{flex: 1, fontSize: 24, lineHeight: 1.25}}>{body}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="3 MAHKAMAH" tag="AKTA SPRM 2009" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, top: 186, fontSize: 21, color: PAPER.mid, opacity: ramp(t, 0.3, 0.6)}}>
        <b style={{color: PAPER.ink}}>ZAIDI DALI, 58</b> · bekas Ketua Unit Pendakwaan, Imigresen Perak
      </div>
      <div style={{position: 'absolute', left: 64, top: 300}}>
        <VerdictTrace
          t={t}
          frame={frame}
          w={812}
          h={230}
          nodes={[
            {year: 'NOV 2015', court: 'MINTA & TERIMA', v: 'mid', at: 0.5},
            {year: '2022', court: 'SESYEN IPOH', v: 'up', stamp: 'BERSALAH', at: 1.2},
            {year: '2025', court: 'TINGGI IPOH', v: 'down', stamp: 'BEBAS', at: 1.9},
            {year: '13 OKT 2026', court: 'MAHKAMAH RAYUAN', v: 'up', stamp: 'BERSALAH', at: 2.6},
          ]}
        />
      </div>
      {row(600, 0.9, 'DIMINTA', <><b>RM10,000 sebulan</b> supaya pusat hiburan di Seri Manjung tidak diperiksa atau diserbu</>)}
      {row(690, 1.5, 'DITERIMA', <><b>RM7,000</b> · 11 Nov 2015, Meru Valley, Ipoh</>)}
      {row(750, 2.9, 'RAYUAN', <>Sebulat suara: hakim Mahkamah Tinggi <b>"terkhilaf"</b> membebaskannya</>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '30px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - ramp(t, 3.9, 4.25)) * 100}% 0 0)`}}>
        <div style={{fontSize: 60, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>PENJARA 3 TAHUN</div>
        <div style={{fontSize: 22, color: C.ink, marginTop: 14, lineHeight: 1.3}}>+ denda RM85,000 · mula hari ini · "Rasuah boleh merosakkan keyakinan awam" (Mahkamah Rayuan)</div>
      </div>
    </div>
  );
};

const perak: Story = {
  dur: DUR,
  date: '13//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: 'PENJARA', s: 'b'}, {w: '3 TAHUN', s: 'a'}],
    [{w: 'EKS-PEGAWAI', s: 'b'}, {w: 'IMIGRESEN'}],
    [{w: 'MINTA'}, {w: 'RM10K SEBULAN', s: 'a'}],
  ],
  brief: 'Mahkamah Rayuan kembalikan sabitan rasuah Zaidi Dali, bekas Ketua Unit Pendakwaan Imigresen Perak: penjara 3 tahun, denda RM85,000. Dia minta RM10,000 sebulan, terima RM7,000 supaya pusat hiburan di Manjung tidak diserbu.',
  pill: 'Bernama · 13 Okt',
  sources: ['bernama.com/bm/jenayah_mahkamah/news.php?id=2619783', 'kosmo.com.my/?p=329140'],
  barcode: ['PAKSI\\RADAR', '13.10.2026', 'MANJUNG/IPOH/PJY'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_perak.png'},
    {tex: 'perak.jpg', box: [100.1, 2.6, 102.1, 6.0], height: 'perak_h.png', reliefKm: 25, maskA: 'perak_perak.png', maskB: 'perak_2daerah.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, lat: 4.4, lon: 100.92, alt: 950, tilt: 38, head: -8},
    {t: 5.2, lat: 4.44, lon: 100.91, alt: 760, tilt: 46, head: -3},
    {t: 8.5, lat: 4.45, lon: 100.92, alt: 740, tilt: 48, head: 6},
    {t: 10.6, lat: 3.76, lon: 101.36, alt: 1650, tilt: 24, head: 3},
    {t: PHOTO, lat: 3.75, lon: 101.37, alt: 1600, tilt: 26, head: -2},
    {t: CARD_END - 0.4, lat: 3.9, lon: 101.25, alt: 1500, tilt: 22, head: 0},
    {t: 25.6, lat: 3.95, lon: 101.2, alt: 1600, tilt: 20, head: 4},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  hl: {
    'seasia_perak.png': light(1.0, 25.8),
    'perak_perak.png': light(1.0, 25.8),
    'perak_2daerah.png': light(2.2, 25.8),
  },
  badges: [],
  pins: [
    {lat: MANJUNG.lat, lon: MANJUNG.lon, from: 2.9, to: 8.7, label: 'SERI MANJUNG', sub: 'PUSAT HIBURAN', side: 'left'},
    {lat: MERU.lat, lon: MERU.lon, from: 3.3, to: 8.7, label: 'MERU VALLEY', sub: 'IPOH · NOV 2015', side: 'right', icon: 'logo_imigresen.svg'},
    {lat: IPOH.lat, lon: IPOH.lon, from: 9.0, to: PHOTO, label: 'MAHKAMAH IPOH', sub: 'SESYEN · TINGGI', side: 'left'},
    {lat: PJY.lat, lon: PJY.lon, from: 12.6, to: PHOTO, label: 'MAHKAMAH RAYUAN', sub: 'PUTRAJAYA · HARI INI', side: 'left'},
  ],
  sweep: {at: 2.0, lat: 4.4, lon: 100.9, blips: [[MANJUNG.lat, MANJUNG.lon], [MERU.lat, MERU.lon]]},
  hits: [STRIKE_2026, SLAM],
  overlay: PerakOverlay,
  photo: {from: PHOTO, to: CARD, src: 'istana_kehakiman_2026_cc0.jpg', tag: 'MAHKAMAH RAYUAN, PUTRAJAYA · FOTO FAIL', credit: 'FOTO FAIL 2026: WOLFIEWHITE · CC0'},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: BERNAMA · 13 OKT 2026 · KOSMO 2022', Body: PerakCard},
  cues: [
    {at: 2.0, sfx: 'ping', vol: 0.6},
    {at: 2.6, sfx: 'blip', vol: 0.35},
    {at: 2.75, sfx: 'blip', vol: 0.3},
    {at: 4.0, sfx: 'impact', vol: 0.45},
    {at: 5.0, sfx: 'impact', vol: 0.4},
    {at: 5.3, sfx: 'flyby', vol: 0.3},
    {at: 6.6, sfx: 'impact', vol: 0.4},
    {at: 8.7, sfx: 'whoosh', vol: 0.35},
    {at: STRIKE_2022, sfx: 'impact', vol: 0.5},
    {at: STRIKE_2025, sfx: 'impact', vol: 0.45},
    {at: 12.0, sfx: 'whoosh', vol: 0.3},
    {at: STRIKE_2026, sfx: 'impact', vol: 0.75},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END),
    {at: CARD + 1.2, sfx: 'impact', vol: 0.3},
    {at: CARD + 1.9, sfx: 'impact', vol: 0.3},
    {at: CARD + 2.6, sfx: 'impact', vol: 0.4},
    {at: SLAM, sfx: 'impact', vol: 0.8},
    {at: SLAM + 0.05, sfx: 'thunder', vol: 0.25},
    {at: 25.6, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarPerak = makeRadar(perak);
export const RadarPerakGodfather = makeRadar({...perak, music: {src: 'user/godfather_waltz.mp3', start: 1.0, vol: 0.9}});
