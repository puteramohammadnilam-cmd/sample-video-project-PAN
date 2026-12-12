import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {FlapBoard, Stamp} from './fxBold';
import {LightColumn} from './fx3d';
import APIMS from './sekolah/apims_1700.json';

// Facts: research/radar_sekolah_buka_facts.md (claim table, checked 14 Okt 2026 17:00 to 17:50). Schools in Selangor, N. Sembilan,
// Melaka, Pahang and Sarawak reopen 15 Okt (JPN statements via Bernama); Johor stays shut to 16 Okt (state order). The columns are
// the real DOE APIMS readings at 17:00 (24 h running average), against KPM's closure lines (above 180, or above 150 for 3 days).
// We show readings and thresholds only: status is decided daily per area, so no claim that any rule was broken.
// Music: user-supplied "DESIRE (Slowed)", 117 BPM; its drop (28.98 s in the file) lands on the Klang 181 hit at 6.0 s.

type St = [string, string, number, number, number];
const BOX = {lat0: 1.25, lat1: 3.75, lon0: 100.9, lon1: 104.35};
const ALL = (APIMS as unknown as {stations: St[]}).stations;
const ST = ALL.filter(([, , la, lo]) => la > BOX.lat0 && la < BOX.lat1 && lo > BOX.lon0 && lo < BOX.lon1).sort((a, b) => a[4] - b[4]);
const KM_PER = 0.28; // column height per IPU point (180 = 58 km, readable from 1,200 km up)
const BEAT = 60 / 117.45;
const HIT = 6.0;
const KEY: Record<string, {label: string; slotX: number}> = {
  Klang: {label: 'KLANG', slotX: 185},
  Nilai: {label: 'NILAI', slotX: 415},
  'Bukit Rambai': {label: 'BUKIT RAMBAI', slotX: 650},
  'Pasir Gudang': {label: 'PASIR GUDANG', slotX: 890},
};
const riseAt = (i: number) => 2.8 + (i / Math.max(1, ST.length - 1)) * 2.8;
const BUKA_AT = HIT + 4 * BEAT; // 8.05
const TUTUP_AT = HIT + 6 * BEAT; // 9.07
const CARD: [number, number] = [14.2, 26.3];
const BADGE_AT = HIT + 40 * BEAT; // 26.43
const DUR = 32;

const SHEET = [
  [1.35, 101.25],
  [1.35, 104.1],
  [3.35, 104.1],
  [3.35, 101.25],
] as const;
const corners = (proj: Proj, api: number) => SHEET.map(([la, lo]) => proj(la, lo, api * KM_PER));

/** A glass sheet floating at an IPU level over the whole map: the threshold you can see the columns cross. */
const Ceiling: React.FC<{proj: Proj; api: number; k: number; hot?: boolean}> = ({proj, api, k, hot}) => {
  if (k <= 0) return null;
  const pts = corners(proj, api);
  const col = hot ? AMBER : C.ink;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: k}}>
        <polygon points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill={col} fillOpacity={hot ? 0.13 : 0.06} stroke={col} strokeWidth={hot ? 3 : 2} strokeDasharray={hot ? undefined : '10 8'} strokeOpacity={0.85} />
      </svg>
    </>
  );
};

const Thin: React.FC<{proj: Proj; st: St; k: number}> = ({proj, st, k}) => {
  if (k <= 0) return null;
  const [, , la, lo, api] = st;
  const b = proj(la, lo);
  const top = proj(la, lo, api * KM_PER * (1 - (1 - k) ** 3));
  const hot = api > 150;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <ellipse cx={b.x} cy={b.y} rx={18} ry={7} fill={hot ? AMBER : C.ink} opacity={0.35} />
      <line x1={b.x} y1={b.y} x2={top.x} y2={top.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={9} strokeLinecap="round" opacity={0.85} />
      <circle cx={top.x} cy={top.y} r={5} fill="#FFF6DA" />
    </svg>
  );
};

const AirMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = (1 - cover) * (1 - ramp(t, CARD[0] - 0.4, CARD[0])); // data layers end at the card; only map + badge after it
  if (vis <= 0.01) return null;
  const k150 = ramp(t, 3.4, 3.9);
  const k180 = ramp(t, 4.2, 4.7);
  const keyed = ST.filter(([n]) => KEY[n]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <Ceiling proj={proj} api={150} k={k150} />
      {ST.map((s, i) => (KEY[s[0]] ? null : <Thin key={s[0]} proj={proj} st={s} k={ramp(t, riseAt(i), riseAt(i) + 0.8)} />))}
      {keyed.map((s) => {
        const i = ST.indexOf(s);
        const [name, , la, lo, api] = s;
        return <LightColumn key={name} base={proj(la, lo)} top={proj(la, lo, api * KM_PER)} k={ramp(t, riseAt(i), riseAt(i) + 1.0)} t={t} value={String(api)} label={KEY[name].label} frame={frame} slot={{x: KEY[name].slotX, y: 330}} />;
      })}
      <Ceiling proj={proj} api={180} k={k180} hot />
      <Legend k150={k150} k180={k180} />
      {keyed
        .filter(([, , , , api]) => api > 180)
        .map(([name, , la, lo, api], j) => {
          const at = HIT + j * BEAT;
          const a = proj(la, lo, 180 * KM_PER);
          const b = proj(la, lo, api * KM_PER);
          const k = ramp(t, at, at + 0.3);
          return (
            <React.Fragment key={name}>
              <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#FFF6DA" strokeWidth={10} strokeLinecap="round" opacity={k} />
                <ellipse cx={a.x} cy={a.y} rx={20 + 60 * ramp(t, at, at + 0.8)} ry={(20 + 60 * ramp(t, at, at + 0.8)) * 0.35} fill="none" stroke={AMBER} strokeWidth={4} opacity={k * (1 - ramp(t, at + 0.4, at + 1.2))} />
              </svg>
              <div style={{position: 'absolute', left: KEY[name].slotX, top: 430, transform: `translateX(-50%) scale(${0.6 + 0.4 * k})`, opacity: k, background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 1.5, padding: '3px 10px', whiteSpace: 'nowrap'}}>ATAS 180</div>
            </React.Fragment>
          );
        })}
      <StateStamps t={t} proj={proj} />
    </div>
  );
};

const LEG: [number, string, boolean][] = [
  [180, 'AMBANG TUTUP KPM', true],
  [150, 'JIKA 3 HARI BERTURUT', false],
];
/** Fixed legend for the two glass ceilings (kept off the station rail and the date stamp). */
const Legend: React.FC<{k150: number; k180: number}> = ({k150, k180}) => (
  <div style={{position: 'absolute', left: 72, top: 846, display: 'flex', flexDirection: 'column', gap: 8, fontFamily: MONO}}>
    {LEG.map(([api, text, hot]) => (
      <div key={api} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: hot ? k180 : k150}}>
        <div style={{width: 46, height: 0, borderTop: `${hot ? 4 : 3}px ${hot ? 'solid' : 'dashed'} ${hot ? AMBER : C.ink}`}} />
        <div style={{fontSize: 24, fontWeight: 800, color: hot ? AMBER : C.ink}}>{api}</div>
        <div style={{fontSize: 19, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.7)', padding: '2px 8px'}}>{text}</div>
      </div>
    ))}
  </div>
);

const StateStamps: React.FC<{t: number; proj: Proj}> = ({t, proj}) => {
  const buka = proj(2.75, 102.05);
  const tutup = proj(2.0, 103.1);
  const off = 1 - ramp(t, CARD[0] - 0.4, CARD[0] - 0.1);
  return (
    <>
      <div style={{position: 'absolute', left: buka.x, top: buka.y}}>
        <Stamp text="BUKA ESOK" k={ramp(t, BUKA_AT, BUKA_AT + 0.3) * off} size={50} rot={-7} />
      </div>
      <div style={{position: 'absolute', left: tutup.x, top: tutup.y}}>
        <Stamp text="JOHOR TUTUP HINGGA 16 OKT" k={ramp(t, TUTUP_AT, TUTUP_AT + 0.3) * off} size={27} rot={5} color={C.ink} />
      </div>
    </>
  );
};

// Plain sentences, no codes (user, 14 Okt: a "PILIH" code on the board was unreadable).
const NOTES = [
  ['Selangor dan Sarawak:', 'ibu bapa boleh tak hantar anak ke sekolah, tapi wajib maklum pihak sekolah.'],
  ['Melaka:', 'buka tertakluk pengesahan bacaan IPU terkini.'],
];
const StatusCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="KHAMIS, 15 OKT" tag="STATUS SEKOLAH" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, top: 200}}>
      <FlapBoard
        t={t}
        frame={frame}
        cols={[10, 5, 6]}
        heads={['NEGERI', 'SEKOLAH', 'HINGGA']}
        rows={[
          {from: 'SELANGOR', to: 'BUKA', status: '', ok: true},
          {from: 'N.SEMBILAN', to: 'BUKA', status: '', ok: true},
          {from: 'MELAKA', to: 'BUKA', status: '', ok: true},
          {from: 'PAHANG', to: 'BUKA', status: '', ok: true},
          {from: 'SARAWAK', to: 'BUKA', status: '', ok: true},
          {from: 'JOHOR', to: 'TUTUP', status: '16 OKT', ok: false},
        ]}
      />
    </div>
    {NOTES.map(([who, text], i) => (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: 600 + i * 120, fontSize: 30, fontWeight: 700, lineHeight: 1.3, opacity: ramp(t, 2.9 + i * 0.5, 3.3 + i * 0.5)}}>
        <span style={{background: AMBER, padding: '0 6px', fontWeight: 800}}>{who}</span> {text}
      </div>
    ))}
    <Band k={ramp(t, 5.2, 5.6)} big="SEMAK NOTIS PPD" small="Status sekolah ditentukan setiap hari ikut bacaan IPU (KPM)" />
  </div>
);

const sekolah: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: 'SEKOLAH', s: 'b'}, {w: 'BUKA ESOK', s: 'a'}],
    [{w: 'IPU KLANG'}, {w: '181', s: 'a'}],
    [{w: 'PUKUL 5 PETANG', s: 'b'}],
  ],
  brief: 'Sekolah di Selangor, N. Sembilan, Melaka, Pahang dan Sarawak buka esok. Pukul 5 petang, 27 daripada 68 stesen masih tidak sihat. Klang 181, Nilai 177, Bukit Rambai 174. Ambang tutup KPM: IPU melebihi 180, atau 150 tiga hari berturut.',
  pill: 'JPN via Bernama, JAS',
  sources: [
    'prn.bernama.com/n9/news.php?id=2620241',
    'bernama.com/bm/news.php?id=2620225',
    'eqms.doe.gov.my/APIMS/main (14 Okt, 5 ptg)',
    'malaysiakini.com/news/886611',
    'nst.com.my/news/nation/2026/10/1552533',
  ],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'SEMENANJUNG'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18, maskA: 'selatan_buka.png', maskB: 'selatan_johor.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, lat: 2.7, lon: 102.55, alt: 1320, tilt: 30, head: -18},
    {t: 6.4, lat: 2.7, lon: 102.55, alt: 1280, tilt: 33, head: -14},
    {t: 9.5, lat: 2.7, lon: 102.6, alt: 1260, tilt: 35, head: -10},
    {t: 12.5, lat: 2.7, lon: 102.6, alt: 1280, tilt: 34, head: -6},
    {t: CARD[0], lat: 2.7, lon: 102.6, alt: 1300, tilt: 33, head: -4},
    {t: CARD[1], lat: 2.7, lon: 102.6, alt: 1450, tilt: 26, head: -10},
    {t: 29.0, lat: 3.0, lon: 103.0, alt: 2800, tilt: 10, head: 10},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [600, 3000],
  hl: {
    'seasia_malaysia.png': light(0.8, 27.4),
    'selatan_buka.png': (t) => (0.25 * ramp(t, 2.6, 3.2) + 0.75 * light(BUKA_AT, 99)(t)) * (1 - ramp(t, 27.4, 28.2)),
    'selatan_johor.png': light(TUTUP_AT, 27.4),
  },
  badges: [{lat: 2.5, lon: 102.6, on: [[BADGE_AT, DUR - 2.6]], label: 'PUKUL 5 PETANG', big: '27', unit: 'STESEN', sub: 'TIDAK SIHAT DARIPADA 68', slam: true}],
  pins: [],
  hits: [HIT, HIT + BEAT, BUKA_AT, BADGE_AT],
  overlay: AirMap,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: JPN VIA BERNAMA, KPM, JAS', Body: StatusCard},
  cues: [
    {at: 1.9, sfx: 'ping', vol: 0.55},
    ...ST.map((_, i) => ({at: riseAt(i), sfx: 'blip', vol: 0.14})),
    {at: 3.4, sfx: 'whoosh', vol: 0.3},
    {at: 4.2, sfx: 'whoosh', vol: 0.35},
    {at: HIT, sfx: 'impact', vol: 0.7},
    {at: HIT + BEAT, sfx: 'impact', vol: 0.5},
    {at: BUKA_AT, sfx: 'impact', vol: 0.6},
    {at: TUTUP_AT, sfx: 'impact', vol: 0.45},
    ...cardCues(CARD[0], CARD[1]),
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 29.0, sfx: 'whoosh', vol: 0.35},
  ],
  music: {src: 'user/desire_slowed.mp3', start: 28.98 - HIT, vol: 0.55},
};

// Only the music version (user, 14 Okt 2026): "DESIRE (Slowed)" from ~/Downloads.
export const RadarSekolahBukaDesire = makeRadar(sekolah);
