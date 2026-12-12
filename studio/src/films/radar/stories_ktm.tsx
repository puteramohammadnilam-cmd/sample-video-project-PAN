import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, Badge, MONO, PAPER, Pin, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {Stamp} from './fxBold';
import {Buildings3D, CarTop, ClockHUD, LL, StreetNet, Tape, TrackCloseUp, Way, alongLL} from './fxStreet';
import GEO from './ktm/geo.json';

// Facts: research/radar_ktm_landasan_facts.md (checked 14 Okt 2026). Police (ACP Lim Jit Huey via Bernama): a 60-year-old man
// drove about 130 m on the line to the KTMB Jalan Limbungan station, Pelabuhan Klang, at 11.40 pm on 11 Okt; KTMB removed the
// car at 1.40 am and is investigating under s.62 Railways Act 1991. Drunk claim: viral, not confirmed. Map from OpenStreetMap;
// the 130 m is drawn along the main line into the station as an illustration (the entry point was not reported).
// Music version: phonk #1 "drift phonk" (CC), drop (10.02 s in the file) lands as the camera reaches Klang (2.6 s).

const PATH = GEO.path as unknown as LL[];
const STATION = GEO.station as unknown as LL;
const ROADS = GEO.roads as unknown as Way[];
const RAILS = GEO.rails as unknown as Way[];
const BLDG = GEO.buildings as unknown as {p: LL[]; h: number; a: number}[];

const BEAT = 0.626; // drift phonk, 95.8 BPM, drop at 2.6 s in the film
const beat = (k: number) => 2.6 + k * BEAT;
const DRIVE: [number, number] = [beat(5), beat(11)];
const CLOCK: [number, number] = [10.3, 12.4];
const OUT = beat(16); // car removed
const PHOTO = 13.0;
const CARD = beat(20);
const CARD_END = beat(30);
const DUR = 25;
const easeInOut = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);

const KtmMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const s = easeInOut(ramp(t, DRIVE[0], DRIVE[1]));
  const car = proj(...alongLL(PATH, s));
  const a = proj(...alongLL(PATH, Math.max(0, s - 0.02)));
  const b = proj(...alongLL(PATH, Math.min(1, s + 0.02)));
  const head = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  const carK = ramp(t, 5.3, 5.7) * (1 - ramp(t, OUT, OUT + 0.5));
  const street = 1 - ramp(t, 23.0, 23.8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <div style={{position: 'absolute', inset: 0, opacity: street}}>
        <StreetNet proj={proj} roads={ROADS} rails={RAILS} kRoads={ramp(t, 2.2, 4.6)} kRails={ramp(t, 1.4, 3.6)} glow={ramp(t, 2.0, 3.0)} />
        <TrackCloseUp proj={proj} path={PATH} k={ramp(t, 4.8, 5.6)} stepM={3} />
        <Buildings3D proj={proj} items={BLDG} k={ramp(t, 4.0, 5.4)} lift={3} />
      </div>
      <Tape proj={proj} path={PATH} s={s} k={span(t, DRIVE[0], OUT + 0.4, 0.3)} total={130} frame={frame} labelAt={{x: 780, y: 420}} />
      <CarTop at={car} head={head} k={carK} size={118} lights={t < OUT ? 1 : 0} />
      {(() => {
        const st = proj(STATION[0], STATION[1]);
        const pk = ramp(t, 9.3, 9.8) * (1 - ramp(t, PHOTO - 0.3, PHOTO));
        return pk > 0 ? <Pin x={st.x} y={st.y} k={pk} t={t} frame={frame} label="STESEN KTMB" sub="JALAN LIMBUNGAN" side="left" /> : null;
      })()}
      <Badge x={720} y={560} k={ramp(t, CARD_END + 0.05, CARD_END + 0.6) * (1 - ramp(t, 23.1, 23.4))} frame={frame} label="STESEN KTMB" big="130" unit="METER" sub="ATAS LANDASAN" icon="logo_ktmb.svg" slam />
      <ClockHUD x={112} y={318} k={span(t, 5.2, PHOTO, 0.4)} startMin={23 * 60 + 40} mins={120 * easeInOut(ramp(t, CLOCK[0], CLOCK[1]))} label={t < CLOCK[0] ? '11 OKT' : '12 OKT'} sub={t < CLOCK[1] ? 'kereta masuk landasan' : 'KTMB keluarkan kereta'} frame={frame} />
      <div style={{position: 'absolute', left: car.x, top: car.y + 110}}>
        <Stamp text="DIKELUARKAN 1:40 PAGI" k={ramp(t, OUT, OUT + 0.3) * (1 - ramp(t, PHOTO - 0.2, PHOTO))} size={30} />
      </div>
    </div>
  );
};

const KtmCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, left: string, body: React.ReactNode) => (
    <div style={{position: 'absolute', left: 64, right: 64, top: y, display: 'flex', gap: 22, opacity: ramp(t, at, at + 0.3), transform: `translateX(${(1 - ramp(t, at, at + 0.3)) * -24}px)`}}>
      <div style={{width: 190, flexShrink: 0, fontSize: 30, fontWeight: 800, background: AMBER, padding: '0 8px', alignSelf: 'flex-start'}}>{left}</div>
      <div style={{flex: 1, fontSize: 26, lineHeight: 1.25}}>{body}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="KRONOLOGI" tag="KTMB SIASAT" t={t} frame={frame} />
      <Rule />
      {row(200, 0.4, '11:40 MLM', <>Lelaki 60 tahun dalam perjalanan pulang dari Kuala Lumpur pandu SUV masuk landasan</>)}
      {row(340, 1.0, '130 M', <>Dipandu atas landasan sebelum sampai Stesen KTMB Jalan Limbungan</>)}
      {row(480, 1.6, '1:40 PGI', <>KTMB keluarkan kereta dari landasan</>)}
      {row(580, 2.2, 'SEKSYEN 62', <>Akta Kereta Api 1991. Kes disiasat oleh KTMB, kata polis Klang Selatan</>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '30px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - ramp(t, 3.4, 3.75)) * 100}% 0 0)`}}>
        <div style={{fontSize: 60, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>MABUK? BELUM SAH</div>
        <div style={{fontSize: 23, color: C.ink, marginTop: 14, lineHeight: 1.3}}>Itu dakwaan dalam video tular. Polis belum sahkan.</div>
      </div>
    </div>
  );
};

const ktm: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'VIRAL',
  headSize: 56,
  head: [
    [{w: '130 METER', s: 'a'}, {w: 'ATAS LANDASAN'}],
    [{w: 'KERETA MASUK', s: 'b'}, {w: 'STESEN KTM', s: 'b'}],
    [{w: 'PELABUHAN KLANG', s: 'a'}],
  ],
  brief: 'Lelaki 60 tahun pandu SUV 130 meter atas landasan sampai ke Stesen KTMB Jalan Limbungan, 11 Okt, 11:40 malam. Kereta dikeluarkan 1:40 pagi. KTMB siasat bawah Seksyen 62 Akta Kereta Api. Dakwaan mabuk belum disahkan.',
  pill: 'Polis Klang Selatan via Bernama',
  sources: ['bernama.com/bm/jenayah_mahkamah/news.php?id=2619870', 'kosmo.com.my/2026/10/13/video-warga-emas-pandu-kereta-130-meter-di-landasan-ktmb/'],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'PELABUHAN KLANG'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'klang.jpg', box: [101.2, 2.85, 101.6, 3.2]},
    {tex: 'pklang.jpg', box: [101.375, 2.985, 101.41, 3.015]},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, lat: 3.0, lon: 101.40, alt: 40, tilt: 30, head: -10},
    {t: 5.0, lat: 3.0003, lon: 101.3917, alt: 1.5, tilt: 55, head: -25},
    {t: 9.8, lat: 3.0001, lon: 101.3915, alt: 1.3, tilt: 58, head: -12},
    {t: PHOTO, lat: 3.0, lon: 101.3914, alt: 1.35, tilt: 56, head: -4},
    {t: CARD_END, lat: 3.0001, lon: 101.3916, alt: 1.7, tilt: 50, head: 4},
    {t: 23.6, lat: 3.0, lon: 101.394, alt: 4, tilt: 35, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  hl: {
    'seasia_malaysia.png': light(1.0, 23.8),
  },
  badges: [],
  pins: [],
  sweep: {at: 1.9, lat: 3.0, lon: 101.40, blips: [STATION]},
  hits: [DRIVE[1], CARD_END + 0.05],
  overlay: KtmMap,
  photo: {from: PHOTO, to: CARD, src: 'pklang_ktm_tracks_2022_ccbysa.jpg', tag: 'LANDASAN PELABUHAN KLANG · FOTO FAIL', credit: 'FOTO FAIL 2022: *ANGYS* · CC BY-SA 4.0'},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS KLANG SELATAN VIA BERNAMA · KOSMO', Body: KtmCard},
  cues: [
    {at: 1.9, sfx: 'ping', vol: 0.6},
    {at: 2.6, sfx: 'whoosh', vol: 0.4},
    {at: 4.2, sfx: 'impact', vol: 0.35},
    {at: 5.3, sfx: 'blip', vol: 0.35},
    {at: DRIVE[0], sfx: 'flyby', vol: 0.4},
    {at: DRIVE[1], sfx: 'impact', vol: 0.65},
    {at: 9.6, sfx: 'ping', vol: 0.4},
    {at: CLOCK[0], sfx: 'type', vol: 0.3},
    {at: OUT, sfx: 'impact', vol: 0.5},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END),
    {at: CARD_END + 0.05, sfx: 'impact', vol: 0.65},
    {at: 23.6, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarKtm = makeRadar(ktm);
export const RadarKtmPhonk = makeRadar({...ktm, music: {src: 'phonk_01_drift_phonk_jh.mp3', start: 10.02 - 2.6, vol: 0.55}});
