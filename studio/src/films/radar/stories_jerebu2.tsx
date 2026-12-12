import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, Badge, MONO, PAPER, Pin, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {Arc3D, LL, Stamp} from './fxBold';
import FIRMS from './jerebu2/firms.json';

// Facts: research/jerebu_syarikat_facts.md (double-checked 14 Okt 2026). Answers a viewer comment: "dakwaan jerebu Indonesia tu
// betul ke ada company Malaysia". v2 (after a viewer test): the literal answer comes first and stays on screen: yes, a Malaysian
// group is named (KLK, in the Greenpeace / Pantau Gambut report) and WALHI claims about 26 more; KLK denies; Indonesia has named nobody.
// Hotspots are real NASA FIRMS VIIRS (NOAA-20) detections, 7 to 13 Okt (37,105 in Sumatera and Kalimantan), shown only as context.
// PT MJSP is placed at province level (exact site not public). Music version: phonk #9 "UFO" (CC), drop (9.84 s in the file) at 2.6 s.

type F = {count: number; by_date: Record<string, number>; pts: [number, number, number, string][]};
const DATA = FIRMS as unknown as F;
const MJSP: LL = [-1.7, 113.4]; // Kalimantan Tengah, province centre (site not public)
const IPOH: LL = [4.5964, 101.0791]; // Wisma Taiko, KLK head office

const ARC = 3.8; // KLK link
const WALHI = 7.0; // about 26 more
const PROOF: [number, number] = [9.8, 13.8]; // what the data does and doesn't show
const dayAt = (d: number) => PROOF[0] + 0.3 + ((d - 7) / 6) * 1.8;
const CARD = 14.0;
const CARD_END = 20.2;
const DUR = 26;

// ---------- 0 to 3.6 s: the viewer's question and the literal answer ----------
const Answer: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = ramp(t, 0.3, 0.7) * (1 - ramp(t, 3.4, 3.8));
  if (k <= 0) return null;
  const yes = ramp(t, 1.5, 1.8);
  const chip = ramp(t, 2.0, 2.4);
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: 330, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * -30}px)`}}>
      <div style={{display: 'flex', gap: 16, background: 'rgba(12,12,11,0.92)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 22, padding: '18px 22px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
        <div style={{width: 52, height: 52, borderRadius: '50%', background: '#3A3A37', flexShrink: 0}} />
        <div style={{fontFamily: MONO}}>
          <div style={{fontSize: 18, color: '#8C8C88'}}>Soalan penonton</div>
          <div style={{fontSize: 27, lineHeight: 1.3, color: C.ink, marginTop: 4, fontWeight: 700}}>{decode('"Dakwaan jerebu Indonesia tu, betul ke ada company Malaysia?"', ramp(t, 0.35, 1.1), frame, 13)}</div>
        </div>
      </div>
      <div style={{position: 'relative', height: 300}}>
        <div style={{position: 'absolute', left: '26%', top: 95}}>
          <Stamp text="YA, ADA" k={yes} size={84} rot={-6} />
        </div>
        {chip > 0 ? (
          <div style={{position: 'absolute', right: 0, top: 150, display: 'flex', alignItems: 'center', gap: 14, opacity: chip, transform: `translateX(${(1 - chip) * 40}px)`, background: 'rgba(5,5,5,0.92)', border: `3px solid ${AMBER}`, padding: '10px 18px 10px 10px', fontFamily: MONO}}>
            <div style={{width: 70, height: 70, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
              <Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{width: 50, height: 50, objectFit: 'contain'}} />
            </div>
            <div>
              <div style={{fontSize: 40, fontWeight: 800, color: C.ink, lineHeight: 1}}>KUMPULAN KLK</div>
              <div style={{fontSize: 18, color: AMBER, marginTop: 6}}>disebut dalam laporan Greenpeace</div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- 3.8 to 9.6 s: the KLK link on the map, then WALHI's ~26 ----------
const Link: React.FC<{t: number; frame: number; proj: OverlayProps['proj']}> = ({t, frame, proj}) => {
  const k = span(t, ARC - 0.2, PROOF[0] + 0.2, 0.3);
  if (k <= 0) return null;
  const a = proj(...MJSP);
  const b = proj(...IPOH);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={MJSP} b={IPOH} hKm={300} draw={ramp(t, ARC + 0.4, ARC + 1.6)} cut={ramp(t, ARC + 2.2, ARC + 2.5)} stamp="DAKWAAN NGO" stampAt={0.5} t={t} frame={frame} />
      <Pin x={a.x} y={a.y} k={ramp(t, ARC, ARC + 0.4)} t={t} frame={frame} label="KALIMANTAN TENGAH" sub="PT MENTENG JAYA SAWIT PERDANA" side="left" />
      <Pin x={b.x} y={b.y} k={ramp(t, ARC + 1.4, ARC + 1.8)} t={t} frame={frame} label="IPOH" sub="IBU PEJABAT KUMPULAN KLK" side="right" icon="flag_malaysia_pd.svg" />
    </div>
  );
};

const House: React.FC<{lit: number}> = ({lit}) => (
  <svg width={26} height={25} viewBox="0 0 46 44" style={{opacity: 0.25 + 0.75 * lit, transform: `scale(${0.7 + 0.3 * lit})`}}>
    <rect x={4} y={10} width={38} height={32} fill={lit > 0.5 ? AMBER : '#3A3A37'} />
    <rect x={10} y={2} width={10} height={10} fill={lit > 0.5 ? AMBER : '#3A3A37'} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={9 + c * 11} y={16 + r * 8} width={6} height={4} fill="#050505" />))}
  </svg>
);
const WalhiGrid: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = span(t, WALHI, PROOF[0] + 0.2, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 90, top: 640, width: 410, opacity: k, fontFamily: MONO, background: 'rgba(5,5,5,0.92)', border: `2px solid ${AMBER}`, padding: '10px 14px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 16, letterSpacing: 2, color: '#BDBCB6'}}>WALHI, NGO INDONESIA</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 2}}>
        <span style={{fontSize: 64, fontWeight: 800, color: AMBER, lineHeight: 1}}>~{Math.round(26 * ramp(t, WALHI + 0.2, WALHI + 1.4))}</span>
        <span style={{fontSize: 22, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>lagi syarikat<br />berkaitan Malaysia</span>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(13, 26px)', gap: 3, marginTop: 6}}>
        {Array.from({length: 26}, (_, i) => (
          <House key={i} lit={ramp(t, WALHI + 0.2 + i * 0.045, WALHI + 0.4 + i * 0.045)} />
        ))}
      </div>
      <div style={{fontSize: 15, color: '#8C8C88', marginTop: 6}}>{decode('dakwaan, ikut titik panas dan pemilikan', ramp(t, WALHI + 1.2, WALHI + 1.8), frame, 7)}</div>
    </div>
  );
};

// ---------- 9.8 to 13.8 s: the evidence behind the claim, and its limit ----------
const Hotspots: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const fade = span(t, PROOF[0], CARD + 0.4, 0.4);
  if (fade <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: fade}}>
      <defs>
        <radialGradient id="hs">
          <stop offset="0" stopColor="#FFF6DA" />
          <stop offset="0.35" stopColor={AMBER} />
          <stop offset="1" stopColor={AMBER} stopOpacity={0} />
        </radialGradient>
      </defs>
      {DATA.pts.map(([la, lo, day], i) => {
        const at = dayAt(day);
        if (t < at) return null;
        const p = proj(la, lo);
        return <circle key={i} cx={p.x} cy={p.y} r={5.5 * (1 + 1.6 * (1 - ramp(t, at, at + 0.35)))} fill="url(#hs)" opacity={0.85} />;
      })}
    </svg>
  );
};
const Proof: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = span(t, PROOF[0], PROOF[1] + 0.3, 0.3);
  if (k <= 0) return null;
  const n = Math.round(DATA.count * ramp(t, PROOF[0] + 0.3, PROOF[0] + 2.1));
  const limit = ramp(t, PROOF[0] + 2.2, PROOF[0] + 2.6);
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: 330, opacity: k, fontFamily: MONO}}>
      <div style={{background: 'rgba(5,5,5,0.9)', border: `2px solid ${AMBER}`, padding: '14px 20px'}}>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>BUKTINYA APA? DATA TITIK API</div>
        <div style={{display: 'flex', gap: 26, marginTop: 6}}>
          <div>
            <div style={{fontSize: 56, fontWeight: 800, color: AMBER, lineHeight: 1}}>{n.toLocaleString('en-US')}</div>
            <div style={{fontSize: 17, color: C.ink}}>titik panas satelit NASA, 7 hingga 13 Okt</div>
          </div>
          <div>
            <div style={{fontSize: 56, fontWeight: 800, color: C.ink, lineHeight: 1}}>{decode('1,633', ramp(t, PROOF[0] + 1.0, PROOF[0] + 1.6), frame, 9)}</div>
            <div style={{fontSize: 17, color: C.ink}}>titik asap dalam konsesi (Greenpeace)</div>
          </div>
        </div>
      </div>
      {limit > 0 ? (
        <div style={{marginTop: 14, display: 'inline-block', background: AMBER, color: C.bg, fontWeight: 800, fontSize: 28, padding: '6px 14px', opacity: limit, transform: `translateY(${(1 - limit) * 14}px)`}}>
          Titik api dalam konsesi bukan bukti siapa yang membakar
        </div>
      ) : null}
    </div>
  );
};

/** Light haze drifting north-east across the map (atmosphere only). */
const HazeDrift: React.FC<OverlayProps> = ({t, cover}) => {
  const k = span(t, 2.4, CARD_END + 1.2, 0.8) * (1 - cover);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 0.5 * k, pointerEvents: 'none'}}>
      {Array.from({length: 9}, (_, i) => {
        const x = ((i * 137 + t * 38) % 1500) - 300;
        const y = 1050 - ((i * 211 + t * 26) % 900);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 520, height: 260, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(190,184,170,0.35), rgba(190,184,170,0) 70%)', filter: 'blur(6px)'}} />;
      })}
    </div>
  );
};

const JerebuMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => (
  <>
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <Hotspots t={t} proj={proj} />
      <Link t={t} frame={frame} proj={proj} />
      <WalhiGrid t={t} frame={frame} />
      <Proof t={t} frame={frame} />
      <Answer t={t} frame={frame} />
    </div>
    <Badge x={720} y={560} k={ramp(t, CARD_END + 0.05, CARD_END + 0.6) * (1 - ramp(t, 22.6, 22.9))} frame={frame} label="DISEBUT NGO" big="KLK" unit="+ ~26 LAGI" sub="BELUM DISAHKAN" icon="flag_malaysia_pd.svg" slam />
  </>
);

const JerebuCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: React.ReactNode) => (
    <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: ramp(t, at, at + 0.3), transform: `translateX(${(1 - ramp(t, at, at + 0.3)) * -24}px)`}}>
      <div style={{fontSize: 20, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '2px 10px'}}>{who}</div>
      <div style={{fontSize: 27, lineHeight: 1.28, marginTop: 8}}>{body}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="3 JAWAPAN" tag="SEMAK FAKTA" t={t} frame={frame} />
      <Rule />
      {row(196, 0.4, 'KLK NAFI, 6 OKT', <>Kebanyakan kebakaran bermula di luar konsesinya, semua sudah dipadam. Amalkan dasar tanpa bakar.</>)}
      {row(400, 1.2, 'PM ANWAR, 8 SEP', <><b>"Kalau ada syarikat Malaysia yang terlibat, kita beri ruang Indonesia ambil tindakan."</b></>)}
      {row(610, 2.0, 'KERAJAAN INDONESIA', <>Siasat 57 syarikat, tapi belum namakan mana-mana syarikat Malaysia.</>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '28px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - ramp(t, 3.4, 3.75)) * 100}% 0 0)`}}>
        <div style={{fontSize: 52, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1.05}}>DISEBUT, BELUM DISAHKAN</div>
        <div style={{fontSize: 22, color: C.ink, marginTop: 12, lineHeight: 1.3}}>KLK disebut dalam laporan NGO. Pada 2019, Indonesia pernah segel tanah 4 unit syarikat berkaitan Malaysia.</div>
      </div>
    </div>
  );
};

const TRACE_CAM = {lat: 1.45, lon: 107.7, alt: 5600, tilt: 6, head: 0};
const jerebu2: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 58,
  head: [
    [{w: 'YA, ADA', s: 'a'}, {w: 'SYARIKAT', s: 'b'}],
    [{w: 'MALAYSIA DISEBUT', s: 'b'}],
    [{w: 'TAPI BELUM'}, {w: 'DISAHKAN', s: 'a'}],
  ],
  brief: 'Laporan Greenpeace (5 Okt) senaraikan kumpulan KLK, melalui anak syarikatnya di Kalimantan Tengah. WALHI dakwa kira-kira 26 lagi syarikat berkaitan Malaysia. KLK nafi. Kerajaan Indonesia belum namakan sesiapa.',
  pill: 'Greenpeace, WALHI, KLK',
  sources: [
    'greenpeace.org/malaysia/press/84676/malaysian-and-singaporean-in-top-20-entities-linked-to-fires-in-indonesia/',
    'nst.com.my/business/corporate/2026/10/1549204/klk-majority-fires-originated-beyond-concession-area-all-have',
    'firms.modaps.eosdis.nasa.gov (VIIRS, 7 hingga 13 Okt)',
  ],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'KALIMANTAN/IPOH'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, ...TRACE_CAM},
    {t: PROOF[0] - 0.2, ...TRACE_CAM, alt: 5500, tilt: 8},
    {t: PROOF[0] + 1.6, lat: 0.5, lon: 108.2, alt: 5400, tilt: 14, head: 2},
    {t: CARD, lat: 0.5, lon: 108.2, alt: 5300, tilt: 16, head: 2},
    {t: CARD_END, ...TRACE_CAM},
    {t: 24.0, ...TRACE_CAM, alt: 6400},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [4000, 14000],
  hl: {
    'seasia_idn.png': light(1.0, 24.4),
    'seasia_malaysia.png': light(1.3, 24.4),
  },
  badges: [],
  pins: [],
  underlay: HazeDrift,
  overlay: JerebuMap,
  hits: [1.5, ARC + 2.2, CARD_END + 0.05],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KLK VIA NST & FMT · UTUSAN · KEDUTAAN INDONESIA VIA FMT', Body: JerebuCard},
  cues: [
    {at: 0.35, sfx: 'blip', vol: 0.35},
    {at: 0.4, sfx: 'type', vol: 0.3},
    {at: 1.5, sfx: 'impact', vol: 0.75},
    {at: 2.0, sfx: 'ping', vol: 0.45},
    {at: ARC, sfx: 'ping', vol: 0.4},
    {at: ARC + 0.4, sfx: 'flyby', vol: 0.35},
    {at: ARC + 1.4, sfx: 'blip', vol: 0.35},
    {at: ARC + 2.2, sfx: 'impact', vol: 0.6},
    {at: WALHI, sfx: 'whoosh', vol: 0.3},
    ...Array.from({length: 6}, (_, i) => ({at: WALHI + 0.25 + i * 0.2, sfx: 'blip', vol: 0.18})),
    {at: PROOF[0], sfx: 'whoosh', vol: 0.35},
    {at: PROOF[0] + 0.3, sfx: 'type', vol: 0.3},
    {at: PROOF[0] + 2.2, sfx: 'impact', vol: 0.45},
    ...cardCues(CARD, CARD_END),
    {at: CARD_END + 0.05, sfx: 'impact', vol: 0.65},
    {at: 24.0, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarJerebuSyarikat = makeRadar(jerebu2);
export const RadarJerebuSyarikatPhonk = makeRadar({...jerebu2, music: {src: 'phonk_09_ufo_krushfunk.opus', start: 9.84 - 2.6, vol: 0.5}});
