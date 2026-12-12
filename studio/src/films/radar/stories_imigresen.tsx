import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Locator} from './fxLocator';
import KL from './imigresen/kl_ring.json';

// Facts: research/radar_imigresen_facts.md (agent notes: research/radar_imigresen_agentA.md). Sun 1 Nov 2026: Director-General
// of Immigration Datuk Zakaria Shaaban (written statement, Kosmo 1 Nov): 849 officers faced disciplinary action from 2023 to
// October 2026, 73 dismissed; Jan to Oct 2026: 96, 18 dismissed. It answers reports that Pas Khas (special passes) were misused
// at the Kuala Lumpur immigration office: an agent allegedly charged up to RM1,500 a passport (Malaysiakini). Look v2, stage
// tall, locator dive, calm intro, cover B (the RADAR before was A). Hero device: price tag, two receipts (the official fee and
// the alleged syndicate package, both as Malaysiakini reported them), then a wall of 849 squares with 73 lit (new family). Hero
// SFX: stamp as the DAKWAAN receipt lands; the two posts before were airbrake and flyby.

export const FEE = {official: 20, agent: 1500}; // RM, both from Malaysiakini 17 Okt (official fee; agent 'pakej penuh sehingga'); imi.gov.my lists RM100 for some cases

const RECEIPTS: [number, number] = [7.0, 16.2];
const AGENT_AT = 9.0;
const CHIP_AT = 11.6; // the claim chip under the receipts
const WALL: [number, number] = [16.2, 25.4];
const LIT_AT = 19.0;
const YEAR_AT = 22.0;
const PROBE: [number, number] = [25.4, 35.0];
const MP_STEP = 2.6; // one dated row every 2.6 s (about 12 words each)
const CARD = 35.2;
const CARD_END = 43.0;
const ASK: [number, number] = [43.2, 47.4];
const DUR = 47.6;
const BAND_AT = 5.2; // seconds into the card

const CHIP_TOP = 920;
const ASK_TOP = 760;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const PAPER_BG = '#F2F0E8'; // the card paper
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.97)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.74}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;
const BottomChip: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>{children}</div>
  ) : null;
const Big: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.ink, size = 40}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, color}}>{children}</div>
);
const Small: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{children}</div>
);

// ---------- 7 to 16.2 s: two receipts, the official fee and the alleged agent price ----------
const Receipt: React.FC<{x: number; k: number; tilt: number; head: string; amount: string; lines: string[]; amber?: boolean; top?: string}> = ({x, k, tilt, head, amount, lines, amber, top = 'PAS KHAS, SEORANG'}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 440,
      width: 400,
      padding: '22px 24px 26px',
      background: PAPER_BG,
      color: PAPER.ink,
      fontFamily: MONO,
      boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
      opacity: k,
      transform: `translateY(${(1 - k) * 60}px) rotate(${tilt}deg)`,
      clipPath: 'polygon(0 0, 100% 0, 100% 96%, 92% 100%, 84% 96%, 76% 100%, 68% 96%, 60% 100%, 52% 96%, 44% 100%, 36% 96%, 28% 100%, 20% 96%, 12% 100%, 4% 96%, 0 100%)',
    }}
  >
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: amber ? AMBER : PAPER_BG, padding: '3px 10px'}}>{head}</div>
      <div style={{fontSize: 22, letterSpacing: 2, color: PAPER.mid, border: `2px solid ${PAPER.mid}`, padding: '1px 8px'}}>ILUSTRASI</div>
    </div>
    <div style={{borderTop: `2px dashed ${PAPER.ink}`, margin: '16px 0 10px'}} />
    <div style={{fontSize: 24, letterSpacing: 1}}>{top}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -3, lineHeight: 1.05, marginTop: 6}}>{amount}</div>
    <div style={{borderTop: `2px dashed ${PAPER.ink}`, margin: '12px 0 10px'}} />
    {lines.map((l) => (
      <div key={l} style={{fontSize: 22, letterSpacing: 1, lineHeight: 1.35}}>
        {l}
      </div>
    ))}
  </div>
);
const Receipts: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RECEIPTS, 0.4, 0.35);
  if (k <= 0) return null;
  const a = prog(t, RECEIPTS[0] + 0.4, RECEIPTS[0] + 0.9, ARRIVE);
  const b = prog(t, AGENT_AT, AGENT_AT + 0.5, ARRIVE);
  const chip = prog(t, CHIP_AT, CHIP_AT + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <Receipt x={64} k={a} tilt={-2} head="YURAN RASMI" amount={`RM${FEE.official}`} lines={['MENURUT MALAYSIAKINI', 'LAMAN JIM: RM100,', 'BAGI KES TERTENTU']} top="PERMOHONAN PAS KHAS" />
      <Receipt x={556} k={b} tilt={2.5} head="DAKWAAN" amount={`RM${FEE.agent.toLocaleString('en-US')}`} lines={['BAGI SETIAP PASPORT', 'DILAPOR MALAYSIAKINI']} amber top="PAKEJ SEHINGGA" />
      <BottomChip k={chip}>
        <Big>Dakwaan: sindiket dapat Pas Khas warga asing tanpa ikut prosedur</Big>
        <Small>MALAYSIAKINI 17 OKT, VIA THE STAR</Small>
      </BottomChip>
    </div>
  );
};

// ---------- 16.2 to 25.4 s: the DG's answer, 849 squares, 73 lit ----------
const TOTAL = 849;
const FIRED = 73;
const COLS = 49; // 49 x 18 = 882 cells, the last row short; fits the band above the chip
const CELL = 17;
const GAP = 3;
const GRID_X = (1080 - COLS * (CELL + GAP) + GAP) / 2;
const GRID_Y = 476;
// the last 96 squares are 2026 (Jan to Oct), 18 of them lit; the other 55 dismissals sit in the 2023 to 2025 squares.
const YEAR_N = 96;
const YEAR_FIRED = 18;
// dismissed squares lit as solid runs in reading order: 55 at the start of 2023 to 2025, 18 at the start of the 2026 block
const firedOrder = [...Array.from({length: FIRED - YEAR_FIRED}, (_, i) => i), ...Array.from({length: YEAR_FIRED}, (_, i) => TOTAL - YEAR_N + i)];
const Wall: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WALL, 0.4, 0.35);
  if (k <= 0) return null;
  const fill = prog(t, WALL[0] + 0.4, WALL[0] + 2.2, CAMERA);
  const lit = prog(t, LIT_AT, LIT_AT + 1.2, CAMERA);
  const year = prog(t, YEAR_AT, YEAR_AT + 0.4, ARRIVE);
  const shown = Math.round(TOTAL * fill);
  const litCount = Math.round(FIRED * lit);
  const litSet = new Set(firedOrder.slice(0, litCount));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.8} />
      <div style={{position: 'absolute', left: 64, top: 420, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>KENYATAAN KETUA PENGARAH IMIGRESEN, 1 NOV</div>
      <div style={{position: 'absolute', left: 64, top: GRID_Y + 18 * (CELL + GAP) + 12, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, opacity: prog(t, WALL[0] + 1.0, WALL[0] + 1.4)}}>SETIAP PETAK SEORANG PEGAWAI</div>
      <svg width={1080} height={800} style={{position: 'absolute', left: 0, top: GRID_Y}}>
        {Array.from({length: shown}, (_, i) => {
          const x = GRID_X + (i % COLS) * (CELL + GAP);
          const y = Math.floor(i / COLS) * (CELL + GAP);
          const on = litSet.has(i);
          const dim = i < TOTAL - YEAR_N ? 1 - 0.8 * year : 1; // the 2026 block stays bright
          return <rect key={i} x={x} y={y} width={CELL} height={CELL} fill={on ? AMBER : '#4A4945'} opacity={(on ? 1 : 0.85) * dim} />;
        })}
      </svg>
      <BottomChip k={prog(t, WALL[0] + 1.0, WALL[0] + 1.4, ARRIVE) * (1 - year)}>
        <Big>849 pegawai ditindak tatatertib.</Big>
        <Big color={AMBER}>{litCount > 0 ? `${FIRED} dibuang kerja.` : '\u00a0'}</Big>
        <Small>2023 HINGGA OKTOBER 2026, SELURUH JABATAN</Small>
      </BottomChip>
      <BottomChip k={year}>
        <Big>
          Tahun ini: 96 ditindak, <span style={{color: AMBER}}>18 dibuang kerja</span>
        </Big>
        <Small>JANUARI HINGGA OKTOBER 2026</Small>
      </BottomChip>
    </div>
  );
};

// ---------- 25.4 to 35 s: what happened since the exposé, three dated rows ----------
const STEPS: [string, string, string][] = [
  ['17 OKT', 'Malaysiakini dedah dakwaan. Imigresen KL: Bahagian Integriti akan siasat.', 'MALAYSIAKINI, THE STAR'],
  ['18 OKT', 'Ahli Parlimen Kepong: ibu pejabat patut ambil alih, rujuk SPRM dan polis.', 'LIM LIP ENG, VIA MALAYSIAKINI'],
  ['1 NOV', 'Ketua Pengarah: salurkan bukti kepada JIM atau SPRM sebelum didedah secara terbuka.', 'DATUK ZAKARIA SHAABAN, VIA KOSMO'],
];
const Probe: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PROBE, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.76} />
      <div style={{position: 'absolute', left: 64, top: 420, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>SEJAK DAKWAAN TULAR</div>
      <div style={{position: 'absolute', left: 92, top: 492, width: 3, height: 3 * 160 - 40, background: DIM}} />
      {STEPS.map(([date, body, who], i) => {
        const r = prog(t, PROBE[0] + 0.5 + i * MP_STEP, PROBE[0] + 0.9 + i * MP_STEP, ARRIVE);
        const last = i === STEPS.length - 1;
        return (
          <div key={date} style={{position: 'absolute', left: 64, right: 64, top: 480 + i * 160, opacity: r, transform: `translateX(${(1 - r) * -20}px)`}}>
            <div style={{position: 'absolute', left: 18, top: 10, width: 22, height: 22, borderRadius: 11, background: last ? AMBER : C.ink}} />
            <div style={{marginLeft: 64}}>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: last ? AMBER : LBL}}>{date}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: C.ink, marginTop: 4}}>{body}</div>
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>{who}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- the ask (draft, user to OK in paksi-audit) ----------
export const ASK_TEXT = {premise: '17 OKT: IMIGRESEN KL KATA AKAN SIASAT', lines: ['Siapa patut siasat', 'dakwaan Pas Khas ini?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: ASK_TOP, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Receipts t={p.t} />
    <Wall t={p.t} />
    <Probe t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: how to report, in the DG's words ----------
export const CARD_ROWS: [string, string][] = [
  ['ADA BUKTI?', 'Lapor kepada SPRM atau Jabatan Imigresen.'],
  ['KATA KETUA PENGARAH', 'Jika didedah secara terbuka sebelum lapor, bukti boleh dihapuskan.'],
];
const ImigresenCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="CARA LAPOR" tag="IMIGRESEN, SPRM" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(205 + i * 205, 0.4 + i * 1.0, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="1-800-88-6000" small="Talian bebas tol SPRM." />
    </div>
  );
};

// ---------- map: locator dive to Jalan Duta ----------
const DUTA: [number, number] = [3.1677425, 101.668049]; // OSM 'Pejabat Imigresen Jalan Duta', Kompleks KDN, Jalan Sri Hartamas 1
const KLCC: [number, number] = [3.1579, 101.7123]; // 5.0 km great circle from the office
const OPEN = {lat: 3.22, lon: 101.69, alt: 70, tilt: 6, head: 0};
const VIEW = {lat: 3.1713, lon: 101.6683, alt: 22, tilt: 24, head: 0};
const WIDE_BOX: [number, number, number, number] = [101.17, 2.4, 102.07, 3.75];
const SAT_BOX: [number, number, number, number] = [101.42, 2.72, 101.82, 3.25];
const STAGE_RECT: [number, number, number, number] = [64, 490, 1016, 1100];

const LOC: Locator = {
  ladder: [
    {name: 'MALAYSIA', at: 0.2},
    {name: 'KUALA LUMPUR', at: 0.6},
    {name: 'JALAN DUTA', at: 4.3},
  ],
  ring: {pts: KL as [number, number][], from: 2.7, to: 4.8},
  box: {at: DUTA, km: 1.2, from: 4.2, to: 7.0, into: {at: 6.0, rect: STAGE_RECT}},
  anchors: [{name: 'KLCC', at: KLCC, from: 3.2, to: 5.6, dist: '5 KM DARI\nIMIGRESEN KL', origin: {at: DUTA, from: 4.3}}],
  until: 7.0,
};

export const imigresen: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Integriti'},
  coverCard: {
    layout: 'B',
    kicker: 'KETUA PENGARAH IMIGRESEN, 1 NOV',
    big: [{w: '849', s: 'a'}, {w: 'PEGAWAI'}],
    sub: 'ditindak tatatertib sejak 2023, ketika dakwaan Pas Khas tular',
    hero: {
      kind: 'map',
      pose: {lat: 3.2093, lon: 101.668, alt: 30, tilt: 22, head: 0},
      hl: {puchong_sat: 1},
      marks: [{lat: DUTA[0], lon: DUTA[1], label: 'Imigresen KL', sub: 'KOMPLEKS KDN, JALAN DUTA', side: 'right'}],
    },
  },
  dur: DUR,
  date: '01//NOV//2026',
  tag: 'TERKINI',
  headSize: 56,
  head: [
    [{w: '849 pegawai Imigresen', s: 'a'}],
    [{w: 'ditindak tatatertib sejak 2023,', s: 'b'}],
    [{w: 'ketika dakwaan Pas Khas tular', s: 'b'}],
  ],
  brief: 'Dakwaan: pakej sindiket sehingga RM1,500 setiap pasport, lapor Malaysiakini.',
  pill: 'Kosmo',
  sources: ['kosmo.com.my (1 Nov)', 'malaysiakini.com (17, 18 Okt)', 'thestar.com.my (17 Okt)'],
  barcode: ['PAKSI\\RADAR', '01.11.2026', 'JALAN DUTA'],
  // Sentinel-2 cloudless 2016, EOX, CC BY 4.0; KL masks rasterised from geoBoundaries ADM1 full detail (mys_adm1_full)
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_kl.png'},
    {tex: 'puchong_wide.jpg', box: WIDE_BOX, maskA: 'puchong_wide_kl.png'},
    {tex: 'puchong_sat.jpg', box: SAT_BOX, maskA: 'puchong_kl.png', show: 'puchong_sat'},
  ],
  cam: [
    {t: 0, ...OPEN},
    {t: 2.8, ...OPEN},
    {t: 5.3, ...VIEW},
    {t: RECEIPTS[1], lat: 3.166, lon: 101.674, alt: 26, tilt: 28, head: -8},
    {t: WALL[1], lat: 3.169, lon: 101.664, alt: 24, tilt: 28, head: 8},
    {t: PROBE[1], lat: 3.168, lon: 101.67, alt: 30, tilt: 22, head: 0},
    {t: CARD_END, lat: 3.164, lon: 101.674, alt: 40, tilt: 10, head: -4},
    {t: DUR, lat: 3.162, lon: 101.676, alt: 44, tilt: 8, head: 0},
  ],
  fillAlt: [20, 3000],
  hl: (() => {
    const kl = (t: number) => 0.45 * span(t, 0.2, RECEIPTS[0] + 0.4, 0.4) + 0.2 * span(t, CARD_END, DUR, 0.4);
    return {'sel15_kl.png': kl, 'puchong_wide_kl.png': kl, 'puchong_kl.png': kl, puchong_sat: (t: number) => prog(t, 3.7, 4.5)};
  })(),
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [
    {lat: DUTA[0], lon: DUTA[1], from: 4.6, to: 6.8, label: 'Imigresen KL', sub: 'KOMPLEKS KDN, JALAN DUTA', tone: 'amber', side: 'right'},
  ],
  locator: LOC,
  overlay: Overlay,
  hits: [AGENT_AT],
  card: {
    from: CARD,
    to: CARD_END,
    credit: 'SUMBER: KETUA PENGARAH IMIGRESEN VIA KOSMO (1 NOV); MALAYSIAKINI (17, 18 OKT); THE STAR (17 OKT); IMI.GOV.MY; SPRM (TALIAN). RESIT: ILUSTRASI',
    Body: ImigresenCard,
  },
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.0, sfx: 'whoosh', vol: 0.3},
    {at: 4.6, sfx: 'ping', vol: 0.32},
    {at: RECEIPTS[0], sfx: 'whoosh', vol: 0.32},
    {at: RECEIPTS[0] + 0.4, sfx: 'type', vol: 0.26},
    {at: AGENT_AT, sfx: 'type', vol: 0.3},
    {at: AGENT_AT + 0.1, sfx: 'stamp', vol: 0.46},
    {at: WALL[0], sfx: 'whoosh', vol: 0.32},
    {at: WALL[0] + 0.4, sfx: 'counter_roll', vol: 0.28},
    {at: LIT_AT, sfx: 'blip', vol: 0.3},
    {at: YEAR_AT, sfx: 'type', vol: 0.26},
    {at: PROBE[0], sfx: 'whoosh', vol: 0.3},
    {at: PROBE[0] + 0.5 + MP_STEP, sfx: 'type', vol: 0.24},
    {at: PROBE[0] + 0.5 + 2 * MP_STEP, sfx: 'type', vol: 0.26},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarImigresen = makeRadar(imigresen);
