// FOKUS, 28 Nov 2026: PRN Sarawak after nomination day (Sat 28 Nov). Facts: research/fokus_prnsarawak_facts_A.md (counts: SPR
// chairman Ramlan Harun via FMT 12:59; walkover list FMT 11:26; Tanjong Batu FMT 20:40), _B.md (Anglican advisory: Borneo Post
// 15:50 + FMT 19:45; dates + voters: SPR via RTM 6 Nov), _C.md (second-outlet check). Built against a midnight post (user, 23:00):
// no Fable round, no netizen pass. Hero: seat map (82 DOSM seats, the 29 walkovers fill amber one by one), none in the last 5.
// Then a majority meter, three ballot-paper sizes, the candidate roster, Tanjong Batu 23 votes, the church card. Cover A.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {SeatMap} from './prnswk/SeatMap';

const MY = MY_VIEW;
const SWK = stateView('Sarawak');
const MOVE: [number, number] = [3.7, 7.0];

// FMT 11:26 walkover list (GPS, no opponent at nomination)
const WALK = ['N03', 'N04', 'N05', 'N06', 'N07', 'N08', 'N15', 'N16', 'N24', 'N25', 'N26', 'N27', 'N28', 'N29', 'N33', 'N35', 'N36', 'N37', 'N41', 'N42', 'N43', 'N45', 'N56', 'N57', 'N62', 'N63', 'N71', 'N72', 'N82'];
const TB = {lat: 3.19391, lon: 113.07814}; // N68 Tanjong Batu, DOSM representative point

// Scene clock. At most 3 words a second over every line of a scene.
const FILL: [number, number] = [7.2, 10.4];
const CHIP29 = 8.0;
const REST_AT = 11.6; // the 53 contested seats light up
const CHIP53 = 11.9;
const METER_AT = 15.4;
const METER_S = 8.4; // 25 words incl. labels
const BALLOT_AT = METER_AT + METER_S;
const BALLOT_S = 7.6; // 3 rows of ~5 words + header
const ROSTER_AT = BALLOT_AT + BALLOT_S;
const ROSTER_S = 8.2; // header 9 words + 7 party rows
const TB_AT = ROSTER_AT + ROSTER_S;
const TB_S = 8.0; // 16 words + 2 numbers
const CHURCH_AT = TB_AT + TB_S;
const CHURCH_S = 15.0; // 14 + 6 + 9 + quote 10 EN + 9 BM + 6 = 54 words
const SUM_FROM = CHURCH_AT + CHURCH_S;

const ASK = 'Siapa patut beri pengundi di 29 kerusi ini pilihan pada PRN akan datang?';
const PANEL: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'PRN SARAWAK',
  rows: [
    {k: 'UNDI AWAL', v: 'Selasa, 8 Disember', src: 'SPR'},
    {k: 'MENGUNDI', v: 'Sabtu, 12 Disember', src: 'SPR'},
    {k: 'PENGUNDI', v: '2.06 juta orang', src: 'SPR'},
    {k: 'TIDAK PERLU MENGUNDI', v: '632,149 pengundi di 29 kerusi', src: 'SPR VIA BORNEO POST'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(PANEL.kind === 'panel' ? PANEL.rows.flatMap((r) => [r.k, r.v]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(PANEL, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const KICK_Y = 456;
const BODY_Y = 500;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

/** Seat count chip over the map. */
const Chip: React.FC<{t: number; at: number; out: number; y: number; n: string; text: string; note?: string; tone: string}> = ({t, at, out, y, n, text, note, tone}) => {
  const k = life(t, at, out, 0.45, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: y, ...rise(k, 16), background: 'rgba(5,5,5,0.82)', borderLeft: `8px solid ${tone}`, padding: '12px 20px 14px', maxWidth: 760}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: tone, letterSpacing: -2}}>{n}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, marginTop: 6, letterSpacing: 1}}>{text}</div>
      {note ? <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, color: LBL, marginTop: 8}}>{note}</div> : null}
    </div>
  );
};

const Seats: React.FC<OverlayProps> = (p) => {
  const {t} = p;
  const thin = 1 - 0.55 * prog(t, METER_AT - 0.3, METER_AT + 0.4) + 0.55 * prog(t, TB_AT - 0.4, TB_AT + 0.3) - 0.55 * prog(t, CHURCH_AT - 0.3, CHURCH_AT + 0.3);
  return (
    <>
      <MalaysiaLand {...p} out={MOVE[0]} />
      <SeatMap
        t={t}
        proj={p.proj}
        cover={p.cover}
        win={[MOVE[1] - 0.4, DUR + 1]}
        reveal={FILL}
        order={[...WALK, ...[]]}
        paint={(c) => (WALK.includes(c) ? {fill: AMBER, alpha: 0.68 * thin} : {fill: INK, alpha: 0.42 * thin * prog(t, REST_AT, REST_AT + 0.6, ARRIVE)})}
        focus={{codes: ['N68'], at: TB_AT + 0.3}}
      />
      <Chip t={t} at={CHIP29} out={METER_AT} y={300} n="29 KERUSI" text="GPS MENANG TANPA BERTANDING" note="Rekod. Sebelum ini 19 kerusi pada 1996, kata SPR." tone={AMBER} />
      <Chip t={t} at={CHIP53} out={METER_AT} y={1010} n="53 KERUSI" text="139 CALON, MENGUNDI 12 DIS" tone={INK} />
    </>
  );
};

// ---------- majority meter: 82 seats on one bar, 29 filled ----------
const Meter: React.FC<{t: number}> = ({t}) => {
  const k = life(t, METER_AT, BALLOT_AT + 0.2);
  if (k <= 0) return null;
  const fill = prog(t, METER_AT + 0.5, METER_AT + 1.6, ARRIVE);
  const gap = prog(t, METER_AT + 2.2, METER_AT + 2.8, ARRIVE);
  const BW = W0;
  const x = (n: number) => (n / 82) * BW;
  const Mark: React.FC<{n: number; top: string; sub: string; on: number}> = ({n, top, sub, on}) => (
    <div style={{position: 'absolute', left: x(n), top: -26, opacity: on}}>
      <div style={{position: 'absolute', left: -2, top: 0, width: 4, height: 150, background: INK}} />
      <div style={{position: 'absolute', left: -60, top: 160, width: 120, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK}}>{top}</div>
      <div style={{position: 'absolute', left: -62, top: 206, width: 124, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 20, lineHeight: 1.2, color: LBL}}>{sub}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>82 KERUSI DUN SARAWAK</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(54)}}>
        GPS perlu <span style={{color: AMBER}}>13 kerusi lagi</span> untuk majoriti mudah.
      </div>
      <div style={{position: 'absolute', left: X0, top: 680, width: BW, height: 96, background: DIM}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 96, width: x(29) * fill, background: AMBER}} />
        <div style={{position: 'absolute', left: x(29), top: 0, height: 96, width: (x(42) - x(29)) * gap, background: 'repeating-linear-gradient(135deg, rgba(255,176,0,0.55) 0 10px, transparent 10px 20px)'}} />
        <div style={{position: 'absolute', left: 16, top: 18, fontFamily: SANS, fontWeight: 800, fontSize: 52, color: '#050505', opacity: fill}}>29</div>
        <Mark n={42} top="42" sub="MAJORITI MUDAH" on={prog(t, METER_AT + 1.4, METER_AT + 1.9, ARRIVE)} />
        <Mark n={55} top="55" sub="DUA PERTIGA" on={prog(t, METER_AT + 1.8, METER_AT + 2.3, ARRIVE)} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 990, width: W0, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: LBL, opacity: gap}}>
        Untuk dua pertiga, 26 kerusi lagi.
      </div>
    </div>
  );
};

// ---------- ballot-paper sizes: 2, 3, 4 names ----------
const BALLOTS = [
  {n: 2, seats: 29, text: 'kerusi, satu lawan satu'},
  {n: 3, seats: 15, text: 'kerusi, tiga penjuru'},
  {n: 4, seats: 9, text: 'kerusi, empat penjuru'},
];
const Ballots: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BALLOT_AT, ROSTER_AT + 0.2);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>53 KERUSI YANG MENGUNDI · KERTAS UNDI ILUSTRASI</div>
      {BALLOTS.map((b, i) => {
        const a = BALLOT_AT + 0.4 + i * 1.6;
        const bk = prog(t, a, a + 0.5, ARRIVE);
        const y = 520 + i * 165;
        return (
          <div key={b.n} style={{position: 'absolute', left: X0, top: y, display: 'flex', gap: 36, alignItems: 'flex-start', ...rise(bk, 24)}}>
            <div style={{width: 190, background: INK, padding: '10px 12px', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'}}>
              {Array.from({length: b.n}).map((_, j) => (
                <div key={j} style={{display: 'flex', alignItems: 'center', gap: 10, height: 30, borderBottom: j < b.n - 1 ? '2px solid #9A988F' : 'none'}}>
                  <div style={{width: 26, height: 22, background: '#C9C6BB'}} />
                  <div style={{flex: 1, height: 8, background: '#C9C6BB'}} />
                  <div style={{width: 26, height: 26, border: '2px solid #050505'}} />
                </div>
              ))}
            </div>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 0.95, color: i === 0 ? AMBER : INK, letterSpacing: -2}}>{b.seats}</div>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, color: INK, marginTop: 6}}>{b.text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- candidate roster ----------
const PARTIES = [
  {name: 'GPS', n: 82},
  {name: 'PBDS', n: 29},
  {name: 'BEBAS', n: 22},
  {name: 'PBK', n: 17},
  {name: 'DAP', n: 14},
  {name: 'PBM', n: 3},
  {name: 'ASPIRASI', n: 1},
];
const Roster: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ROSTER_AT, TB_AT + 0.2);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>CALON IKUT PARTI · SPR VIA FMT</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(50)}}>
        <span style={{color: AMBER}}>168 calon</span> untuk 82 kerusi. GPS bertanding di semua kerusi.
      </div>
      {PARTIES.map((pt, i) => {
        const a = ROSTER_AT + 1.2 + i * 0.45;
        const pk = prog(t, a, a + 0.6, ARRIVE);
        const y = 650 + i * 54;
        return (
          <div key={pt.name} style={{position: 'absolute', left: X0, top: y, display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(1, pk * 1.6)}}>
            <div style={{width: 170, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK, textAlign: 'right'}}>{pt.name}</div>
            <div style={{height: 38, width: (pt.n / 82) * 520 * pk + 4, background: i === 0 ? AMBER : INK, opacity: i === 0 ? 1 : 0.8}} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK}}>{pt.n}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Tanjong Batu: 23 votes in 2021 ----------
const Tanjong: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TB_AT + 1.2, CHURCH_AT + 0.2);
  if (k <= 0) return null;
  const grow = prog(t, TB_AT + 2.6, TB_AT + 3.8, ARRIVE);
  const H0 = 200;
  const Col: React.FC<{who: string; party: string; v: number; hot?: boolean}> = ({who, party, v, hot}) => (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 260}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: hot ? AMBER : INK}}>{(grow > 0.995 ? v : Math.round(v * grow)).toLocaleString('en-US')}</div>
      <div style={{width: 150, height: (v / 4092) * H0 * grow, background: hot ? AMBER : INK, marginTop: 8}} />
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: INK, marginTop: 12}}>{who}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>{party}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 440, width: 1080, ...rise(k, 18)}}>
      <div style={{position: 'absolute', left: 64, top: 0, width: 800, background: 'rgba(5,5,5,0.86)', padding: '22px 30px 26px'}}>
        <div style={kick}>N68 TANJONG BATU, BINTULU · PRN 2021</div>
        <div style={{...said(46), marginTop: 10}}>
          Menang dengan <span style={{color: AMBER}}>23 undi</span> pada 2021. Dua calon sama bertembung lagi.
        </div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 40, marginTop: 20, height: 360}}>
          <Col who="Johnny Pang" party="GPS (SUPP)" v={4092} hot />
          <Col who="Tony Chiew" party="DAP" v={4069} />
        </div>
      </div>
    </div>
  );
};

// ---------- the Anglican advisory ----------
const Church: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CHURCH_AT, SUM_FROM + 0.2);
  if (k <= 0) return null;
  const q = prog(t, CHURCH_AT + 5.2, CHURCH_AT + 5.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim k={1} />
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>NASIHAT PASTORAL · BORNEO POST, 28 NOV</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(48)}}>
        Gereja Anglikan larang bahan kempen di gereja, dewan paroki dan sekolah mubaligh Anglikan.
      </div>
      <div style={{position: 'absolute', left: X0, top: 740, width: W0, fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.2, color: INK, opacity: prog(t, CHURCH_AT + 2.6, CHURCH_AT + 3.2, ARRIVE)}}>
        Calon boleh hadir, tetapi hanya sebagai tetamu biasa.
      </div>
      <div style={{position: 'absolute', left: X0, top: 810, width: W0, borderLeft: `8px solid ${AMBER}`, padding: '14px 24px', background: 'rgba(242,240,232,0.06)', ...rise(q, 16)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: INK}}>
          “...must remain completely neutral and above partisan politics.”
        </div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: LBL, marginTop: 10}}>Gereja mesti kekal neutral, di atas politik kepartian.</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: AMBER, marginTop: 12}}>BISHOP DATUK DANALD JUTE, GEREJA ANGLIKAN</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 690, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: AMBER, opacity: prog(t, CHURCH_AT + 1.6, CHURCH_AT + 2.1, ARRIVE)}}>HANYA PREMIS ANGLIKAN, BUKAN SEMUA GEREJA</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Meter t={t} />
    <Ballots t={t} />
    <Roster t={t} />
    <Tanjong t={t} />
    <Church t={t} />
  </>
);

const SWK_PATCH = {...statePatch('Sarawak'), show: 'swk_show'};
const swkLit = (t: number) => 0.4 * prog(t, MOVE[0] - 0.4, MOVE[0] + 0.4, ARRIVE) * (1 - prog(t, FILL[0], FILL[0] + 0.6, LEAVE));
const TB_POSE = {...SWK, lat: TB.lat - 0.25, lon: TB.lon, alt: SWK.alt * 0.42};

export const prnswk: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'tactical', seed: 246},
  label: {series: 'FOKUS', topic: 'PRN'},
  coverCard: {
    layout: 'A',
    kicker: 'PRN SARAWAK, PENAMAAN 28 NOV',
    big: [{w: '29 KERUSI', s: 'a'}, {w: 'TANPA UNDI'}],
    sub: 'GPS menang tanpa bertanding. 53 kerusi lagi mengundi 12 Dis.',
    hero: {kind: 'map', pose: {...SWK, lat: SWK.lat + 0.6, alt: SWK.alt * 1.05}, hl: {'seasia_sarawak.png': 0.7, 'states/sarawak_mask.png': 0.7}},
  },
  dur: DUR,
  date: '28//NOV//2026',
  tag: 'PRN SARAWAK',
  headSize: 52,
  head: [
    [{w: 'GPS menang 29 kerusi', s: 'a'}],
    [{w: 'tanpa bertanding.', s: 'b'}],
    [{w: '53 kerusi lagi mengundi 12 Dis.', s: 'b'}],
  ],
  brief: 'Penamaan calon Sabtu 28 Nov. 168 calon, tiada pencalonan ditolak, kata SPR.',
  pill: 'SPR',
  sources: ['freemalaysiatoday.com (28 Nov, SPR)', 'theborneopost.com (28 Nov)', 'berita.rtm.gov.my (6 Nov, SPR)'],
  barcode: ['PAKSI\\FOKUS', '28.11.2026', 'SARAWAK'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sarawak.png', maskB: 'seasia_malaysia.png'}, SWK_PATCH],
  hl: {
    'seasia_malaysia.png': (t) => 0.35 * prog(t, 0.1, 0.8, ARRIVE) * (1 - prog(t, MOVE[0], MOVE[1], LEAVE)),
    'seasia_sarawak.png': swkLit,
    'states/sarawak_mask.png': swkLit,
    swk_show: (t) => prog(t, MOVE[1] - 0.5, MOVE[1], ARRIVE),
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE[0], ...MY},
    {t: MOVE[1], ...SWK},
    {t: TB_AT - 0.2, ...SWK, alt: SWK.alt * 0.94},
    {t: TB_AT + 2.4, ...TB_POSE},
    {t: CHURCH_AT, ...TB_POSE, alt: TB_POSE.alt * 0.94},
    {t: CHURCH_AT + 2.6, ...SWK},
    {t: DUR, ...SWK, alt: SWK.alt * 0.92},
  ],
  seals: [{place: 'Sarawak', from: 1.0, to: MOVE[0], style: 'orbit', tag: 'PRN SARAWAK, 12 DIS'}],
  badges: [],
  pins: [],
  overlay: Seats,
  top: Top,
  summary: {
    beats: [{...PANEL, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: SPR VIA FMT DAN RTM; BORNEO POST (28 NOV). SEMPADAN DUN: DOSM OPEN DATA (DIUBAH SUAI OLEH PAKSI). IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: 1.2, sfx: 'ping', vol: 0.32},
    {at: MOVE[0] + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: FILL[0], sfx: 'tally', vol: 0.42},
    {at: REST_AT, sfx: 'ping', vol: 0.3},
    {at: METER_AT + 0.5, sfx: 'whoosh', vol: 0.28},
    {at: METER_AT + 2.2, sfx: 'impact', vol: 0.36},
    ...BALLOTS.map((_, i) => ({at: BALLOT_AT + 0.4 + i * 1.6, sfx: 'tick', vol: 0.3})),
    {at: ROSTER_AT + 1.2, sfx: 'tick', vol: 0.26},
    {at: TB_AT + 0.2, sfx: 'whoosh', vol: 0.32},
    {at: TB_AT + 2.6, sfx: 'tick', vol: 0.3},
    {at: CHURCH_AT + 0.3, sfx: 'whoosh', vol: 0.26},
  ],
};

export const FokusPrnSwk = makeRadar(prnswk);
