import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, clamp01, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Head, Rule, WORLD, light} from './card';
import {Arc3D, LL, Stamp} from './fxBold';

// Facts: research/radar_laos_jet_facts.md (claim table, 15 Okt 2026 ~17:50). Bukit Aman (NCID, Datuk Hussein Omar Khan) only,
// per the user: the jet left Subang with no cargo, 23 bags were loaded at Luang Prabang (21 with 521 kg), meant for Manila,
// "did not originate from Malaysia". The Malaysian detainee's role is left out (Bukit Aman's 6 and 7 Okt statements differ).
// New devices: a cargo chip that reads 0 BEG at take-off, two Lao-time clock chips, a suitcase grid that loads 23 and lights
// 21 amber, a cut arc to Manila, and a charter receipt that prints row by row. Flight path and suitcases are illustrations.

const SZB: LL = [3.1306, 101.549];
const LPQ: LL = [19.8973, 102.1609];
const MNL: LL = [14.5086, 121.0198];
const DUR = 27;
const FLY: [number, number] = [3.8, 6.6];
const LOAD = {arrive: 9.0, cars: 9.9, bags: [10.4, 12.1] as [number, number], lit: 12.5, stamp: 13.0};
const ARC = {draw: 14.2, cut: 15.5};
const CARD: [number, number] = [16.4, 23.6];
const BADGE_AT = 23.8;
const BAGS = 23;
const DRUG_BAGS = 21;

const Suitcase: React.FC<{lit: boolean}> = ({lit}) => (
  <svg width={54} height={46} viewBox="0 0 54 46">
    <path d="M19 8 V4 H35 V8" fill="none" stroke={lit ? AMBER : '#8C8C88'} strokeWidth={3.5} />
    <rect x={2} y={8} width={50} height={36} rx={6} fill={lit ? AMBER : '#2A2A28'} stroke={lit ? '#050505' : '#8C8C88'} strokeWidth={2.5} />
    <line x1={15} y1={8} x2={15} y2={44} stroke={lit ? '#050505' : '#5E5D58'} strokeWidth={2.5} />
    <line x1={39} y1={8} x2={39} y2={44} stroke={lit ? '#050505' : '#5E5D58'} strokeWidth={2.5} />
  </svg>
);

const Clock: React.FC<{k: number; time: string; text: string; top: number; frame: number; seed: number}> = ({k, time, text, top, frame, seed}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 112, top, display: 'flex', alignItems: 'center', gap: 12, opacity: k, transform: `translateX(${(1 - k) * -30}px)`, fontFamily: MONO, whiteSpace: 'nowrap'}}>
      <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 24, padding: '3px 10px'}}>{time}</div>
      <div style={{fontSize: 22, fontWeight: 700, color: C.ink, background: 'rgba(5,5,5,0.8)', padding: '3px 10px'}}>{decode(text, k, frame, seed)}</div>
    </div>
  ) : null;

const Layers: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  // Subang: the cargo chip at take-off
  const sz = proj(...SZB);
  const cargo = span(t, 2.7, 5.4, 0.3);
  // Luang Prabang: clocks, suitcases, verdict stamp
  const loadK = span(t, LOAD.arrive - 0.2, ARC.draw - 0.3, 0.35);
  const n = Math.floor(clamp01((t - LOAD.bags[0]) / (LOAD.bags[1] - LOAD.bags[0])) * BAGS + 0.0001);
  const lit = ramp(t, LOAD.lit, LOAD.lit + 0.6);
  // Laos to Manila, cut
  const arcK = span(t, ARC.draw - 0.1, CARD[0] + 0.2, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      {cargo > 0 && sz.visible ? (
        <div style={{position: 'absolute', right: 1080 - (sz.x - 46), top: sz.y - 40, opacity: cargo, fontFamily: MONO, whiteSpace: 'nowrap', textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '6px 14px'}}>
            <div style={{fontSize: 18, letterSpacing: 2, color: '#BDBCB6'}}>KARGO</div>
            <div style={{fontSize: 40, fontWeight: 800, color: AMBER, lineHeight: 1}}>0</div>
            <div style={{fontSize: 22, fontWeight: 800, color: C.ink}}>BEG</div>
          </div>
          <div style={{fontSize: 18, color: C.ink, background: 'rgba(5,5,5,0.7)', padding: '3px 10px', marginTop: 6, display: 'inline-block'}}>TANPA KARGO, KATA BUKIT AMAN</div>
        </div>
      ) : null}
      {loadK > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: loadK}}>
          <Clock k={ramp(t, LOAD.arrive, LOAD.arrive + 0.4)} time="11:30 PG" text="JET TIBA DARI SUBANG" top={360} frame={frame} seed={11} />
          <Clock k={ramp(t, LOAD.cars, LOAD.cars + 0.4)} time="1:30 PTG" text="2 KENDERAAN BAWA BEG" top={416} frame={frame} seed={13} />
          <div style={{position: 'absolute', left: 612, top: 470, fontFamily: MONO, whiteSpace: 'nowrap', opacity: ramp(t, LOAD.bags[0] - 0.3, LOAD.bags[0])}}>
            <div style={{fontSize: 20, letterSpacing: 2, color: '#BDBCB6'}}>
              BEG DIMUAT <span style={{fontSize: 30, fontWeight: 800, color: C.ink, marginLeft: 8}}>{n}</span>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 58px)', gap: 8, marginTop: 10}}>
              {Array.from({length: BAGS}, (_, i) => {
                const bk = ramp(t, LOAD.bags[0] + (i / BAGS) * (LOAD.bags[1] - LOAD.bags[0]), LOAD.bags[0] + (i / BAGS) * (LOAD.bags[1] - LOAD.bags[0]) + 0.18);
                const isDrug = i < DRUG_BAGS;
                return (
                  <div key={i} style={{opacity: bk, transform: `translateY(${(1 - bk) * -40}px)`}}>
                    <Suitcase lit={isDrug && lit > (i / DRUG_BAGS) * 0.8} />
                  </div>
                );
              })}
            </div>
            <div style={{marginTop: 12, opacity: lit, display: 'flex', alignItems: 'baseline', gap: 12}}>
              <span style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 30, padding: '2px 10px'}}>21 BEG: 521 KG</span>
              <span style={{fontSize: 18, color: '#BDBCB6'}}>ILUSTRASI</span>
            </div>
          </div>
          <div style={{position: 'absolute', left: 330, top: 820}}>
            <Stamp text="DIMUAT DI LAOS" k={ramp(t, LOAD.stamp, LOAD.stamp + 0.25)} size={30} rot={-7} />
          </div>
        </div>
      ) : null}
      {arcK > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: arcK}}>
          <Arc3D proj={proj} a={LPQ} b={MNL} hKm={700} draw={ramp(t, ARC.draw, ARC.draw + 1.0)} ride={t < ARC.cut + 0.3 ? 0.03 + 0.5 * ramp(t, ARC.draw + 0.2, ARC.cut) : undefined} rideK={1 - ramp(t, ARC.cut, ARC.cut + 0.25)} cut={ramp(t, ARC.cut, ARC.cut + 0.3)} t={t} frame={frame} stamp="DIRAMPAS" stampAt={0.32} />
        </div>
      ) : null}
    </div>
  );
};

// ---------- the card: the charter, printed as a receipt (Bukit Aman, 9 and 13 Okt) ----------
const ROWS: [string, string, string?][] = [
  ['PESAWAT', 'Learjet N73GP'],
  ['DISEWA OLEH', 'Lelaki Filipina, 54', 'bekas juruterbang'],
  ['BAYARAN', 'US$49,500'],
  ['PENYELARAS', 'Wanita Filipina, 51'],
  ['DITAHAN DI LAOS', '13 orang', 'termasuk seorang rakyat Malaysia'],
];
const RC = {print: [0.4, 3.0] as [number, number], stamp: 3.4, band: 4.1};

const ReceiptCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const p = ramp(t, RC.print[0], RC.print[1]);
  const band = ramp(t, RC.band, RC.band + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SEWA JET" tag="BUKIT AMAN, 9 & 13 OKT" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 120, width: 700, top: 196, height: 610 * p, overflow: 'hidden', background: '#FBFAF6', boxShadow: '0 14px 30px rgba(0,0,0,0.18)', borderTop: `6px dashed ${PAPER.line}`}}>
        <div style={{padding: '22px 30px'}}>
          <div style={{textAlign: 'center', fontSize: 22, letterSpacing: 4, color: PAPER.mid}}>RESIT SEWA, PESAWAT PERSENDIRIAN</div>
          <div style={{textAlign: 'center', fontSize: 18, letterSpacing: 2, color: PAPER.mid, marginTop: 4}}>SUBANG KE LUANG PRABANG, 1 OKT 2026</div>
          <div style={{borderTop: `2px dashed ${PAPER.line}`, margin: '16px 0 6px'}} />
          {ROWS.map(([k, v, sub], i) => (
            <div key={k} style={{display: 'flex', gap: 18, padding: '10px 0', borderBottom: `1px dashed ${PAPER.line}`, opacity: ramp(t, RC.print[0] + 0.3 + i * 0.45, RC.print[0] + 0.5 + i * 0.45)}}>
              <div style={{width: 210, fontSize: 18, letterSpacing: 1.5, color: PAPER.mid, paddingTop: 6}}>{k}</div>
              <div>
                <div style={{fontSize: 32, fontWeight: 800, color: PAPER.ink}}>{v}</div>
                {sub ? <div style={{fontSize: 19, color: PAPER.mid, marginTop: 2}}>{sub}</div> : null}
              </div>
            </div>
          ))}
          <div style={{display: 'flex', gap: 3, marginTop: 16, height: 46, justifyContent: 'center'}}>
            {Array.from({length: 46}, (_, i) => (
              <div key={i} style={{width: 1 + ((i * 7) % 4), background: PAPER.ink}} />
            ))}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 620, top: 772}}>
        <Stamp text="DIRAMPAS 1 OKT" k={ramp(t, RC.stamp, RC.stamp + 0.25)} size={40} rot={-9} color="#B8320F" bg="rgba(251,250,246,0.92)" />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '34px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`}}>
        <div style={{fontSize: 60, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>BUKAN DARI MALAYSIA</div>
        <div style={{fontSize: 24, color: C.ink, marginTop: 14}}>Bukit Aman: syabu dimuat di Laos, untuk pasaran Manila.</div>
      </div>
    </div>
  );
};

const laos: Story = {
  dur: DUR,
  date: '15//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 60,
  head: [
    [{w: '521 KG SYABU', s: 'a'}, {w: 'DI LAOS'}],
    [{w: 'BUKIT AMAN:', s: 'b'}],
    [{w: 'BUKAN DARI MALAYSIA', s: 'a'}],
  ],
  brief: 'Jet sewa dari Subang tiba di Luang Prabang, Laos, tanpa kargo pada 1 Okt. Menurut Bukit Aman, 521 kg syabu dimuat di Laos dan dipercayai untuk Manila. 13 ditahan di Laos, termasuk seorang rakyat Malaysia.',
  pill: 'Bukit Aman via Bernama, The Star',
  sources: [
    'bernama.com/en/crime_courts/news.php?id=2616369',
    'thestar.com.my/news/nation/2026/10/06/bukit-aman-confirms-malaysian-among-13-detained-over-521kg-drug-seizure-in-laos',
    'malaymail.com/news/malaysia/2026/10/14/malaysian-police-trace-syndicate-behind-521kg-syabu-seizure-in-laos-on-jet-from-subang/239004',
  ],
  barcode: ['PAKSI\\RADAR', '15.10.2026', 'SZB LPQ MNL'],
  patches: [
    WORLD,
    {tex: 'indo.jpg', box: [95, 0, 125, 23], maskA: 'indo_my.png', maskB: 'indo_la.png'},
    {tex: 'lpq.jpg', box: [101.5, 19.4, 102.9, 20.4], height: 'lpq_h.png', reliefKm: 6, maskB: 'lpq_la.png'},
  ],
  cam: [
    {t: 0, lat: 8, lon: 110, alt: 26000},
    {t: 2.4, lat: 3.4, lon: 101.6, alt: 1600, tilt: 22},
    {t: FLY[0], lat: 3.7, lon: 101.6, alt: 1700, tilt: 20},
    {t: 5.6, lat: 11.8, lon: 101.9, alt: 4300, tilt: 8},
    {t: 6.4, lat: 12.6, lon: 101.95, alt: 4300, tilt: 8},
    {t: 8.8, lat: 19.93, lon: 102.16, alt: 170, tilt: 42, head: -10},
    {t: 12.8, lat: 19.93, lon: 102.16, alt: 155, tilt: 44, head: 8},
    {t: 15.2, lat: 15.8, lon: 111.6, alt: 9000, tilt: 6, head: 0},
    {t: CARD[0], lat: 15.8, lon: 111.6, alt: 9000, tilt: 6},
    {t: CARD[1], lat: 19.9, lon: 102.2, alt: 3600, tilt: 8},
    {t: 25.6, lat: 19.0, lon: 103.0, alt: 5000, tilt: 6},
    {t: DUR, lat: 8, lon: 110, alt: 26000},
  ],
  fillAlt: [1500, 9000],
  hl: {
    'indo_my.png': light(1.0, 7.0),
    'indo_la.png': light(5.8, DUR - 1.4),
    // the close-up patch takes the Laos tint only once the camera has climbed out, so the 3D dive stays clean grey
    'lpq_la.png': (t) => light(5.8, DUR - 1.4)(t) * ramp(t, 13.2, 14.2),
  },
  badges: [{lat: LPQ[0], lon: LPQ[1], on: [[BADGE_AT, DUR - 1.2]], label: 'BUKIT AMAN', big: '521', unit: 'KG', sub: 'BUKAN DARI MALAYSIA', dx: 0, dy: -10, slam: true}],
  pins: [
    {lat: SZB[0], lon: SZB[1], from: 2.4, to: 6.2, label: 'SUBANG', sub: 'SELANGOR', side: 'right', icon: 'flag_malaysia_pd.svg'},
    {lat: LPQ[0], lon: LPQ[1], from: 6.4, to: 13.4, label: 'LUANG PRABANG', sub: 'LAOS', side: 'left', icon: 'emblem_laos_pd.svg'},
    {lat: MNL[0], lon: MNL[1], from: 14.4, to: CARD[0] + 0.2, label: 'MANILA', sub: 'SASARAN, FILIPINA', side: 'left', icon: 'emblem_philippines_pd.svg'},
  ],
  flights: [{path: [SZB, [8.5, 101.6], [14, 101.9], LPQ], from: FLY[0], to: FLY[1], tag: 'N73GP, 1 OKT', tagAt: 4.5, note: 'LALUAN ILUSTRASI', hero: true, hold: 0.4}],
  hits: [LOAD.stamp, ARC.cut, BADGE_AT],
  overlay: Layers,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: BUKIT AMAN VIA MALAY MAIL, FMT, THE STAR', Body: ReceiptCard},
  cues: [
    {at: 2.4, sfx: 'whoosh', vol: 0.4},
    {at: 2.7, sfx: 'blip', vol: 0.35},
    {at: FLY[0], sfx: 'flyby', vol: 0.5},
    {at: 6.4, sfx: 'whoosh', vol: 0.4},
    {at: LOAD.arrive, sfx: 'ping', vol: 0.4},
    {at: LOAD.cars, sfx: 'ping', vol: 0.35},
    {at: LOAD.bags[0], sfx: 'type', vol: 0.35},
    {at: LOAD.lit, sfx: 'blip', vol: 0.4},
    {at: LOAD.stamp, sfx: 'impact', vol: 0.7},
    {at: ARC.draw, sfx: 'flyby', vol: 0.35},
    {at: ARC.cut, sfx: 'impact', vol: 0.65},
    {at: CARD[0] - 0.05, sfx: 'tear', vol: 0.55},
    {at: CARD[0] + RC.print[0], sfx: 'type', vol: 0.35},
    {at: CARD[0] + RC.stamp, sfx: 'impact', vol: 0.55},
    {at: CARD[0] + RC.band, sfx: 'impact', vol: 0.45},
    {at: CARD[1] - 0.15, sfx: 'tear', vol: 0.4},
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 25.6, sfx: 'whoosh', vol: 0.35},
  ],
};

// No-music version (user adds a sound in-app).
export const RadarLaosJet = makeRadar(laos);
