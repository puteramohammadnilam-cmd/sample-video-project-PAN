// RADAR, Isnin 7 Dis 2026: an 18-year-old Bangladeshi student was charged at Mahkamah Majistret Ayer Keroh under s.41(1)
// Akta Pengangkutan Jalan 1987 (driving at a speed that caused death) over the crash at the Hospital Pantai traffic lights,
// Jalan Tun Abdul Razak, Melaka, Sabtu 5 Dis about 4 pm, that killed security guard Muhammad Helmi Md Nor, 44. Not guilty plea;
// DPP asked for no bail (foreigner, flight risk); RM15,000 bail, two Malaysian sureties, passport, fortnightly reporting, all
// licences suspended; mention 12 Jan 2027 (Bernama). Police account: JSPT Melaka chief Supt Muhammad Zaki Ramat via
// MalaysiaGazette 5 Dis (six vehicles, Lexus RX300 from the Mozac junction towards the MBMB junction, "dipercayai" failed to
// obey the red light, valid probationary DA licence, no summons, urine and breath tests negative). Family + JKM aid: Sinar Harian.
// Facts and claim table: research/radar_helmi_facts.md.
// Not shown, on purpose: the accused's name and face (charged, not convicted), any victim photo, the 45 m detail, the plate.
// The red light stays the police's belief ("dipercayai"); it is not in the charge. Junction points are LOKASI ANGGARAN.
// Open: whole Melaka with the orbit seal, one dive (mission calm). Hero: the bail ledger (new family): what the DPP asked,
// what her lawyer said, what the court set. Fable plan review applied (7 Dis): arrow stops short of the junction (no alleged act
// animated), dated police belief, "Dua lagi cedera" dropped, DPP line as an application not a fact, defence row, "jaminan bukan
// pembebasan", Bernama condition wording, 12 Jan once (serahan dokumen), six-vehicle row, fine and JKM sums to the caption.
import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './helmi/dive.json';

type LL = [number, number];
const JUNCTION: LL = [2.23774, 102.28672]; // Pantai Hospital Ayer Keroh (OSM way 648898131); the signal itself is near: LOKASI ANGGARAN
const MOZAC: LL = [2.24413, 102.28773]; // SMS Muzaffar Syah (Nominatim); the police name its junction as where the Lexus came from
const OPEN = stateView('Melaka');
const LANDED = {lat: 2.2392, lon: 102.2884, alt: 7.0, tilt: 0, head: 0}; // landing: junction above the mission title (HD stretch ≤1.5 at 7 km)
// route view: ~2 m per px, the map centre sits at y ~590, so the junction (820 m south of centre) lands at y ~1000 and the Mozac
// junction at y ~645, both below the text block (470 to 640) and above the headline block (1050)
const ROUTE_VIEW = {...LANDED, lat: 2.2451};

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));

// ---------- timeline (story seconds) ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.round(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10); // diveRule, slow camera
const ROUTE: [number, number] = [LAND + 2.3, LAND + 2.3 + 5.0]; // the mission title holds until LAND + 2.3
const R_ARROW: [number, number] = [ROUTE[0] + 0.4, ROUTE[0] + 1.8];
const VICTIM: [number, number] = [ROUTE[1], ROUTE[1] + 4.2];
const DRIVER: [number, number] = [VICTIM[1], VICTIM[1] + 5.4];
const CHARGE: [number, number] = [DRIVER[1], DRIVER[1] + 6.8];
const C_STAMP = CHARGE[0] + 2.3;
const C_PEN = CHARGE[0] + 3.4;
const BAIL: [number, number] = [CHARGE[1], CHARGE[1] + 14.0]; // two scenes: the two sides (to B_COURT), then the court
const B_LAW = BAIL[0] + 3.0;
const B_COURT = BAIL[0] + 6.0;
const B_COND = B_COURT + 1.0; // four conditions, one every 0.9 s
const B_NOTE = B_COURT + 5.2;
const FAMILY: [number, number] = [BAIL[1], BAIL[1] + 3.8];
const SUM_FROM = FAMILY[1] + 0.2;

// ---------- closing summary (Fable pick, user OK) ----------
const ASK = 'Siapa patut membantu menyara keluarga Muhammad Helmi sementara kes ini berjalan?'; // Fable pick, user OK 7 Dis
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Sebutan semula 12 Jan 2027 untuk serahan dokumen.', src: 'BERNAMA, 7 DIS'}],
  unknown: ['Kelajuan Lexus ketika kejadian'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, ROUTE, VICTIM, DRIVER, CHARGE, BAIL, B_COURT, FAMILY, SUM_FROM, DUR};

// ---------- shared bits ----------
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const X0 = 64;
const TOP = 470;
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.9)', border: `2px solid ${DIM}`, padding: '14px 22px', boxSizing: 'border-box'};
const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);
const Src: React.FC<{text: string}> = ({text}) => <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>SUMBER: {text}</div>;
const Kick: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: LBL, opacity: k, marginBottom: 14}}>{children}</div>
);
const Line: React.FC<{k: number; size?: number; amber?: boolean; children: React.ReactNode}> = ({k, size = 46, amber, children}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: amber ? AMBER : C.ink, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>{children}</div>
);
const am: React.CSSProperties = {color: AMBER};
const inK = (t: number, a: number) => prog(t, a, a + 0.4, ARRIVE);

// ---------- route: the police direction, drawn on the satellite, stopping short of the junction ----------
const STOP = 0.78; // the arrow ends before the junction: the alleged act itself is not animated
const RouteBeat: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, ROUTE[0], ROUTE[1]);
  if (k <= 0) return null;
  const a = proj(MOZAC[0], MOZAC[1]);
  const j = proj(JUNCTION[0], JUNCTION[1]);
  const draw = prog(t, R_ARROW[0], R_ARROW[1], ARRIVE);
  const ex = a.x + (j.x - a.x) * STOP * draw;
  const ey = a.y + (j.y - a.y) * STOP * draw;
  const ang = (Math.atan2(j.y - a.y, j.x - a.x) * 180) / Math.PI;
  const mx = a.x + (j.x - a.x) * STOP * 0.5;
  const my = a.y + (j.y - a.y) * STOP * 0.5;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 900, background: 'linear-gradient(rgba(5,5,5,0.82) 72%, rgba(5,5,5,0))'}} />
      {a.visible && j.visible ? (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke={AMBER} strokeWidth={10} strokeLinecap="round" style={{filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.9))'}} />
            {draw > 0.05 ? <path d="M-6 -20 L26 0 L-6 20 Z" fill={AMBER} transform={`translate(${ex} ${ey}) rotate(${ang})`} /> : null}
          </svg>
          <div style={{position: 'absolute', left: mx + 30, top: my - 18, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.85)', padding: '3px 10px', whiteSpace: 'nowrap', opacity: prog(t, R_ARROW[1] - 0.4, R_ARROW[1])}}>
            ARAH LEXUS, MENURUT POLIS
          </div>
        </>
      ) : null}
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <Kick k={inK(t, ROUTE[0])}>KATA POLIS, SABTU 5 DIS</Kick>
        <Line k={inK(t, ROUTE[0] + 0.3)}>
          Pemandu Lexus dari arah Mozac <span style={am}>dipercayai gagal mematuhi lampu merah.</span>
        </Line>
        <Src text="JSPT MELAKA VIA MALAYSIAGAZETTE, 5 DIS" />
      </div>
    </div>
  );
};

// ---------- the victim ----------
const VictimBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, VICTIM[0], VICTIM[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP + 40}}>
        <Kick k={1}>MANGSA</Kick>
        <Line k={inK(t, VICTIM[0] + 0.2)} size={58}>
          <span style={am}>Muhammad Helmi Md Nor</span>, 44, pengawal keselamatan, maut di tempat kejadian.
        </Line>
        <Src text="SINAR HARIAN, 7 DIS; MALAYSIAGAZETTE, 5 DIS" />
      </div>
    </div>
  );
};

// ---------- the driver, police facts only ----------
const FACTS = ['Lesen memandu percubaan (P) yang sah', 'Ujian air kencing dan pernafasan: negatif dadah dan alkohol'];
const DriverBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DRIVER[0], DRIVER[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP + 40}}>
        <Kick k={1}>PEMANDU LEXUS. KATA POLIS, 5 DIS</Kick>
        <Line k={inK(t, DRIVER[0] + 0.2)} size={58}>
          Pelajar warga Bangladesh, <span style={am}>18 tahun.</span>
        </Line>
        <div style={{marginTop: 30}}>
          {FACTS.map((f, i) => {
            const a = DRIVER[0] + 1.4 + i * 1.2;
            const on = inK(t, a);
            return (
              <div key={f} style={{display: 'flex', gap: 18, alignItems: 'baseline', marginBottom: 16, opacity: on, transform: `translateY(${(1 - on) * 12}px)`}}>
                <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: AMBER}}>{`0${i + 1}`}</div>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: C.ink}}>{f}</div>
              </div>
            );
          })}
        </div>
        <Src text="JSPT MELAKA VIA MALAYSIAGAZETTE, 5 DIS" />
      </div>
    </div>
  );
};

// ---------- the charge ----------
const ChargeBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CHARGE[0], CHARGE[1]);
  if (k <= 0) return null;
  const st = prog(t, C_STAMP, C_STAMP + 0.25, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <Kick k={1}>MAHKAMAH MAJISTRET AYER KEROH, ISNIN 7 DIS</Kick>
        <Line k={inK(t, CHARGE[0] + 0.2)} size={52}>
          Didakwa memandu dengan <span style={am}>kelajuan yang menyebabkan kematian.</span>
        </Line>
        <Src text="BERNAMA. SEKSYEN 41(1) AKTA PENGANGKUTAN JALAN 1987" />
        <div style={{display: 'flex', marginTop: 30}}>
          <div style={{border: `6px solid ${AMBER}`, padding: '12px 24px', transform: `rotate(-3deg) scale(${1.25 - 0.25 * st})`, opacity: st}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: AMBER}}>MENGAKU TIDAK BERSALAH</div>
          </div>
        </div>
        {t >= C_PEN ? (
          <div style={{...chipBox, marginTop: 34, opacity: inK(t, C_PEN)}}>
            <Line k={1} size={42}>Jika sabit kesalahan: penjara 5 hingga 10 tahun.</Line>
            <Src text="BERNAMA, SINAR HARIAN, 7 DIS" />
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- HERO: the bail ledger, what each side said and what the court set ----------
const CONDS = ['Dua penjamin warganegara Malaysia', 'Serah pasport kepada mahkamah', 'Lapor diri di balai polis setiap dua minggu', 'Semua lesen memandu digantung'];
const ROW: React.CSSProperties = {...chipBox, marginBottom: 16};
const Who: React.FC<{c?: string; children: React.ReactNode}> = ({c = LBL, children}) => (
  <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: c, marginBottom: 6}}>{children}</div>
);
const BailBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BAIL[0], BAIL[1], 0.5, 0.35);
  if (k <= 0) return null;
  const dpp = inK(t, BAIL[0] + 0.4);
  const law = inK(t, B_LAW);
  const court = inK(t, B_COURT);
  const sides = 1 - prog(t, B_COURT - 0.45, B_COURT - 0.05, LEAVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP}}>
        <Kick k={1}>PERMOHONAN JAMINAN, 7 DIS</Kick>
        {sides > 0 ? (
          <div style={{...ROW, opacity: dpp * sides}}>
            <Who>TIMBALAN PENDAKWA RAYA MOHON</Who>
            <Line k={1} size={40}>Tiada jaminan. Hujahnya: warga asing, berisiko melarikan diri.</Line>
          </div>
        ) : null}
        {t >= B_LAW && sides > 0 ? (
          <div style={{...ROW, opacity: law * sides, transform: `translateY(${(1 - law) * 14}px)`}}>
            <Who>KATA PEGUAMNYA</Who>
            <Line k={1} size={40}>Pemegang visa MM2H, sudah dua tahun tinggal di Malaysia.</Line>
          </div>
        ) : null}
        {t >= B_COURT ? (
          <div style={{...ROW, border: `3px solid ${AMBER}`, opacity: court, transform: `translateY(${(1 - court) * 16}px)`}}>
            <Who c={AMBER}>MAHKAMAH BENARKAN</Who>
            <Line k={1} size={54} amber>
              Jaminan RM15,000
            </Line>
            <div style={{marginTop: 12}}>
              {CONDS.map((c, i) => {
                const a = B_COND + i * 0.9;
                return (
                  <div key={c} style={{display: 'flex', gap: 16, alignItems: 'center', marginBottom: 8, opacity: inK(t, a)}}>
                    <svg width={32} height={32} viewBox="0 0 34 34" style={{flex: 'none'}}>
                      <rect x={2} y={2} width={30} height={30} fill="none" stroke={C.ink} strokeWidth={3} />
                      <path d="M8 17 L15 24 L27 9" fill="none" stroke={AMBER} strokeWidth={5} strokeDasharray={30} strokeDashoffset={30 * (1 - prog(t, a + 0.15, a + 0.4))} />
                    </svg>
                    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink}}>{c}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
        <Src text="BERNAMA, KOSMO, 7 DIS" />
        {t >= B_NOTE ? (
          <div style={{marginTop: 18, display: 'inline-block', background: AMBER, padding: '8px 16px', opacity: inK(t, B_NOTE)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.bg}}>Jaminan bukan pembebasan. Kes masih berjalan.</div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- the family ----------
const FamilyBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FAMILY[0], FAMILY[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, right: X0, top: TOP + 40}}>
        <Kick k={1}>KELUARGA MANGSA</Kick>
        <Line k={inK(t, FAMILY[0] + 0.2)} size={54}>
          Helmi meninggalkan isteri dan <span style={am}>lima anak</span>; tiga masih bersekolah.
        </Line>
        <Src text="SINAR HARIAN, 7 DIS" />
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    {/* one scrim across all card scenes: per-scene scrims dip between scenes and the map flashes */}
    <Scrim k={life(p.t, VICTIM[0], FAMILY[1], 0.4, 0.35)} a={0.86} />
    <RouteBeat {...p} />
    <VictimBeat t={p.t} />
    <DriverBeat t={p.t} />
    <ChargeBeat t={p.t} />
    <BailBeat t={p.t} />
    <FamilyBeat t={p.t} />
  </div>
);

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(ROUTE_VIEW, ROUTE[1], SUM_FROM, 30, 26); // still under the route, a slow orbit under the cards
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const helmi: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 273},
  label: {series: 'RADAR', topic: 'Mahkamah'},
  coverCard: {
    layout: 'C',
    kicker: 'MAHKAMAH MAJISTRET AYER KEROH, 7 DIS',
    big: [{w: 'PELAJAR BANGLADESH, 18, DIDAKWA'}, {w: '\nMENGAKU TIDAK BERSALAH', s: 'a'}],
    bigSize: 84,
    sub: 'Pertuduhan: memandu dengan kelajuan yang menyebabkan kematian Muhammad Helmi Md Nor, 44, di Melaka.',
    hero: {kind: 'image', src: 'radar/helmi/cover.jpg', w: 1080, top: 0},
  },
  dur: DUR,
  date: '07//DIS//2026',
  tag: 'ISNIN 7 DIS',
  headSize: 52,
  head: [
    [{w: 'Pelajar Bangladesh, 18,', s: 'b'}],
    [{w: 'didakwa memandu laju', s: 'a'}],
    [{w: 'hingga menyebabkan kematian.', s: 'b'}],
  ],
  brief: 'Muhammad Helmi Md Nor, 44, pengawal keselamatan, maut di Ayer Keroh, Melaka.',
  pill: 'MAHKAMAH MAJISTRET AYER KEROH',
  sources: [
    'bernama.com (7 Dis)',
    'malaysiagazette.com (5 Dis, kenyataan JSPT Melaka)',
    'sinarharian.com.my (7 Dis)',
  ],
  barcode: ['PAKSI\\RADAR', '07.12.2026', 'AYER KEROH, MELAKA'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: JUNCTION, land: LAND, place: 'LAMPU ISYARAT HOSPITAL PANTAI', region: 'AYER KEROH, MELAKA TENGAH', time: '5 DIS, KIRA-KIRA 4 PETANG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: LAND + 1.2, ...LANDED}, // junction pin held on a still map under the mission title
    {t: ROUTE[0] + 1.0, ...ROUTE_VIEW}, // slow drift north so both junctions sit below the text block
    {t: ROUTE[1], ...ROUTE_VIEW},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Melaka', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'KEMALANGAN MAUT, AYER KEROH'}],
  badges: [],
  pins: [
    {lat: JUNCTION[0], lon: JUNCTION[1], from: LAND - 0.3, to: ROUTE[1] - 0.2, label: 'Hospital Pantai', sub: 'LOKASI ANGGARAN', tone: 'amber', side: 'right'},
    {lat: MOZAC[0], lon: MOZAC[1], from: ROUTE[0] + 0.3, to: ROUTE[1] - 0.2, label: 'Simpang Mozac', sub: 'SMS MUZAFFAR SYAH', tone: 'ink', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'MELAKA', at: 0.3},
      {name: 'MELAKA TENGAH', at: DIVE_FROM + 1.0},
      {name: 'AYER KEROH', at: DIVE_FROM + 1.9},
    ],
    anchors: [],
    box: {at: JUNCTION, km: 0.6, from: 0.4, to: LAND + 0.4},
    until: ROUTE[0],
  },
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, SINAR HARIAN (7 DIS); KENYATAAN JSPT MELAKA VIA MALAYSIAGAZETTE (5 DIS). LOKASI SIMPANG: ANGGARAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.26},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.32},
    {at: R_ARROW[0], sfx: 'scan', vol: 0.24},
    {at: VICTIM[0], sfx: 'cut', vol: 0.2},
    {at: DRIVER[0], sfx: 'cut', vol: 0.2},
    {at: C_STAMP, sfx: 'stamp', vol: 0.3},
    {at: BAIL[0], sfx: 'paper_slide', vol: 0.26},
    {at: B_LAW, sfx: 'tick', vol: 0.2},
    {at: B_COURT, sfx: 'tick', vol: 0.24},
    {at: B_COND, sfx: 'type', vol: 0.2},
    {at: FAMILY[0], sfx: 'cut', vol: 0.18},
  ],
};

export const RadarHelmi = makeRadar(helmi);
