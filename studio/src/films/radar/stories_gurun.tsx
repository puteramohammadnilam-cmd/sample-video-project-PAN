import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, clamp01, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_gurun_facts.md (claim table, checked 15 Okt 2026 ~15:30). Somber court story, now sub judice:
// no victim name or photo, no accused named or shown (two are 16 and 17, Child Act 2001 s.15), the house is not pinned,
// police account and charge worded as allegations. No phonk.
// New devices: a timeline rail across the top whose active day drops a leader line onto the map, a 58.5 h bracket for the
// charge window, a "complaint vs police reports: 0" split, and a card that stacks the 14 accused by age as redacted tiles.

const GURUN: LL = [5.8202, 100.4772];
const HARVARD: LL = [5.77, 100.5151]; // Harvard Golf & Country Club (OSM); body found near Jalan Harvard Golf Club, approximate
const JERAI: LL = [5.7871, 100.4347];
const DUR = 28;
const RAIL: [number, number] = [4.0, 10.3];
const PANEL: [number, number] = [10.5, 13.7];
const ZERO = 11.3;
const CARD: [number, number] = [13.8, 24.2];
const BADGE_AT = 24.4;

const easeOut = (x: number) => 1 - (1 - x) ** 3;

// ---------- timeline rail ----------
type Ev = {at: number; date: string; day: string; lines: [string, string]; to: LL};
const EVENTS: Ev[] = [
  {at: 4.4, date: '5 OKT', day: 'ISNIN', lines: ['DIBAWA SUSPEK,', 'DIKURUNG, DIPUKUL'], to: GURUN},
  {at: 5.9, date: '7 OKT', day: 'RABU', lines: ['MENINGGAL DI', 'TEMPAT DIKURUNG'], to: GURUN},
  {at: 7.4, date: '8 OKT', day: 'KHAMIS', lines: ['MAYAT DITEMUI', 'ORANG AWAM'], to: HARVARD},
  {at: 8.9, date: '15 OKT', day: 'KHAMIS', lines: ['14 DITUDUH', 'DI MAHKAMAH'], to: GURUN},
];
const LINE_Y = 362;
const nodeX = (i: number) => 219 + i * 214;
const BRACKET_AT = 7.9;
const LEAD_Y = 470; // under the two-line node labels
const ELBOW_Y = 530; // below the 58.5 h bracket label

const Rail: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = (1 - cover) * span(t, RAIL[0], RAIL[1], 0.4);
  if (vis <= 0.01) return null;
  const active = EVENTS.reduce((a, e, i) => (t >= e.at ? i : a), -1);
  const target = active >= 0 ? proj(...EVENTS[active].to) : null;
  const lead = active >= 0 ? ramp(t, EVENTS[active].at, EVENTS[active].at + 0.45) : 0;
  const br = ramp(t, BRACKET_AT, BRACKET_AT + 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 318, height: 222, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.86) 16%, rgba(5,5,5,0.86) 82%, rgba(5,5,5,0) 100%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <line x1={112} y1={LINE_Y} x2={968} y2={LINE_Y} stroke="#3A3A37" strokeWidth={4} />
        {EVENTS.slice(0, -1).map((e, i) => {
          const fill = ramp(t, e.at, EVENTS[i + 1].at);
          const x0 = nodeX(i);
          const x1 = nodeX(i + 1);
          return <line key={i} x1={x0} y1={LINE_Y} x2={x0 + (x1 - x0) * fill} y2={LINE_Y} stroke={AMBER} strokeWidth={4} strokeDasharray={i === 2 ? '10 10' : undefined} />;
        })}
        {target && target.visible ? (() => {
          // elbow: straight down past the bracket label, then across to the map dot
          const nx = nodeX(active);
          const len = ELBOW_Y - LEAD_Y + Math.hypot(target.x - nx, target.y - ELBOW_Y);
          return (
            <>
              <path d={`M${nx} ${LEAD_Y} L${nx} ${ELBOW_Y} L${target.x} ${target.y}`} stroke={AMBER} strokeWidth={3} fill="none" opacity={0.9} strokeDasharray={`${easeOut(lead) * len} ${len}`} />
              <circle cx={nx} cy={LEAD_Y} r={5} fill={AMBER} />
            </>
          );
        })() : null}
        {br > 0 ? (
          <g opacity={br}>
            <path d={`M${nodeX(0)} 470 L${nodeX(0)} 482 L${nodeX(0) + (nodeX(2) - nodeX(0)) * easeOut(br)} 482 L${nodeX(0) + (nodeX(2) - nodeX(0)) * easeOut(br)} 470`} stroke={AMBER} strokeWidth={3} fill="none" />
          </g>
        ) : null}
      </svg>
      <div style={{position: 'absolute', left: (nodeX(2) + nodeX(3)) / 2 - 60, width: 120, top: 330, textAlign: 'center', fontSize: 16, fontWeight: 700, letterSpacing: 2, color: '#9C9B95', opacity: ramp(t, EVENTS[2].at + 0.3, EVENTS[2].at + 0.7)}}>7 HARI</div>
      {EVENTS.map((e, i) => {
        const k = ramp(t, e.at, e.at + 0.35);
        const on = k > 0;
        return (
          <React.Fragment key={e.date}>
            <div style={{position: 'absolute', left: nodeX(i) - 13, top: LINE_Y - 13, width: 26, height: 26, borderRadius: '50%', background: on ? AMBER : '#050505', border: `4px solid ${on ? AMBER : '#5E5D58'}`, boxSizing: 'border-box', boxShadow: i === active ? `0 0 26px ${AMBER}` : 'none'}} />
            <div style={{position: 'absolute', left: nodeX(i) - 104, width: 208, top: LINE_Y + 22, textAlign: 'center', opacity: 0.35 + 0.65 * k}}>
              <div style={{fontSize: 27, fontWeight: 800, color: on ? AMBER : '#8C8C88', lineHeight: 1}}>
                {e.date} <span style={{fontSize: 16, color: '#BDBCB6', letterSpacing: 1}}>{e.day}</span>
              </div>
              <div style={{fontSize: 18, fontWeight: 700, color: C.ink, marginTop: 7, lineHeight: 1.2, opacity: k}}>
                {decode(e.lines[0], k, frame, 31 + i)}
                <br />
                {decode(e.lines[1], k, frame, 37 + i)}
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: nodeX(0), width: nodeX(2) - nodeX(0), top: 490, textAlign: 'center', opacity: br}}>
        <span style={{fontSize: 19, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 10px', whiteSpace: 'nowrap'}}>{decode('TEMPOH PERTUDUHAN: 58.5 JAM', br, frame, 71)}</span>
      </div>
    </div>
  );
};

// ---------- map marks (compact, so the rail's leader lines stay readable) ----------
const Mark: React.FC<{at: {x: number; y: number; visible: boolean}; k: number; t: number; frame: number; label: string; sub?: string; side: 'left' | 'right' | 'below'; tone?: 'amber' | 'ink'; seed: number}> = ({at, k, t, frame, label, sub, side, tone = 'amber', seed}) => {
  if (k <= 0 || !at.visible) return null;
  const col = tone === 'ink' ? '#BDBCB6' : AMBER;
  const ring = (t * 0.8) % 1;
  const right = side === 'right';
  return (
    <div style={{position: 'absolute', left: at.x, top: at.y, opacity: k, fontFamily: MONO}}>
      {tone === 'amber' ? <div style={{position: 'absolute', left: -48 * ring, top: -48 * ring, width: 96 * ring, height: 96 * ring, borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 1 - ring}} /> : null}
      <div style={{position: 'absolute', left: tone === 'ink' ? -6 : -10, top: tone === 'ink' ? -6 : -10, width: tone === 'ink' ? 12 : 20, height: tone === 'ink' ? 12 : 20, borderRadius: tone === 'ink' ? 0 : '50%', transform: tone === 'ink' ? 'rotate(45deg)' : undefined, background: col, boxShadow: tone === 'amber' ? `0 0 22px ${AMBER}` : 'none'}} />
      <div style={side === 'below' ? {position: 'absolute', top: 16, left: 0, transform: 'translateX(-50%)', whiteSpace: 'nowrap', textAlign: 'center'} : {position: 'absolute', top: -18, [right ? 'left' : 'right']: 22, whiteSpace: 'nowrap', textAlign: right ? 'left' : 'right'}}>
        <div style={{display: 'inline-block', fontSize: tone === 'ink' ? 20 : 26, fontWeight: 800, color: tone === 'ink' ? '#BDBCB6' : C.ink, background: 'rgba(5,5,5,0.74)', padding: '1px 8px', letterSpacing: tone === 'ink' ? 2 : 0}}>{decode(label, k, frame, seed)}</div>
        {sub ? (
          <div>
            <span style={{fontSize: 16, fontWeight: 700, color: col, background: 'rgba(5,5,5,0.66)', padding: '2px 8px', letterSpacing: 1}}>{decode(sub, k, frame, seed + 3)}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const MapMarks: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = (1 - cover) * (1 - ramp(t, PANEL[0] - 0.2, PANEL[0] + 0.3));
  if (vis <= 0.01) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <Mark at={proj(...JERAI, 3)} k={ramp(t, 3.6, 4.2)} t={t} frame={frame} label="GUNUNG JERAI" side="below" tone="ink" seed={81} />
      <Mark at={proj(...GURUN)} k={ramp(t, EVENTS[0].at, EVENTS[0].at + 0.4)} t={t} frame={frame} label="GURUN" side="left" seed={83} />
      <Mark at={proj(...HARVARD)} k={ramp(t, EVENTS[2].at, EVENTS[2].at + 0.4)} t={t} frame={frame} label="JALAN HARVARD" sub="LOKASI ANGGARAN" side="right" seed={87} />
    </div>
  );
};

// ---------- complaint vs police reports ----------
const Panel: React.FC<OverlayProps> = ({t, frame, cover}) => {
  const vis = (1 - cover) * span(t, PANEL[0], PANEL[1] + 0.1, 0.35);
  if (vis <= 0.01) return null;
  const l = ramp(t, PANEL[0] + 0.15, PANEL[0] + 0.55);
  const r = ramp(t, PANEL[0] + 0.35, PANEL[0] + 0.75);
  const z = ramp(t, ZERO, ZERO + 0.22);
  const zs = 1 + 0.9 * (1 - easeOut(clamp01(z * 1.4)));
  const box: React.CSSProperties = {position: 'absolute', top: 440, width: 410, height: 300, boxSizing: 'border-box', background: 'rgba(8,8,8,0.88)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 112, top: 384, fontSize: 26, fontWeight: 800, color: AMBER, letterSpacing: 2}}>{decode('PUNCA KEJADIAN, MENURUT POLIS', ramp(t, PANEL[0], PANEL[0] + 0.6), frame, 91)}</div>
      <div style={{...box, left: 112, border: '3px solid #5E5D58', opacity: l, transform: `translateX(${(1 - easeOut(l)) * -40}px)`}}>
        <div style={{position: 'absolute', left: 26, top: 24, fontSize: 20, letterSpacing: 2, color: '#BDBCB6', fontWeight: 700}}>ADUAN PENDUDUK</div>
        <div style={{position: 'absolute', left: 26, top: 92, fontSize: 58, fontWeight: 800, color: C.ink, lineHeight: 1.05, opacity: 1 - 0.35 * z}}>
          CURI
          <br />
          MOTOSIKAL
        </div>
        <div style={{position: 'absolute', left: 26, bottom: 24, fontSize: 18, color: '#9C9B95'}}>suspek marah, kata polis</div>
      </div>
      <div style={{...box, left: 558, border: `4px solid ${AMBER}`, opacity: r, transform: `translateX(${(1 - easeOut(r)) * 40}px)`}}>
        <div style={{position: 'absolute', left: 26, top: 24, fontSize: 20, letterSpacing: 2, color: '#BDBCB6', fontWeight: 700}}>LAPORAN POLIS</div>
        <div style={{position: 'absolute', left: 26, top: 50, fontSize: 18, color: '#9C9B95'}}>tentang kecurian itu</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontSize: 168, fontWeight: 800, lineHeight: 1, color: AMBER, opacity: z, transform: `scale(${zs})`, textShadow: `0 0 40px rgba(255,176,0,0.45)`}}>0</div>
        <div style={{position: 'absolute', left: 26, bottom: 22}}>
          <span style={{fontSize: 18, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 8px', opacity: ramp(t, ZERO + 0.3, ZERO + 0.6)}}>KETUA POLIS KEDAH, 12 OKT</span>
        </div>
      </div>
    </div>
  );
};

const Layers: React.FC<OverlayProps> = (o) => (
  <>
    <MapMarks {...o} />
    <Rail {...o} />
    <Panel {...o} />
  </>
);

// ---------- the card: the 14 accused stacked by age, names redacted ----------
const AGES = [16, 17, 18, 19, 20, 21, 22, 23, 24];
const COUNT: Record<number, number> = {16: 1, 17: 1, 18: 1, 19: 2, 20: 1, 21: 6, 22: 0, 23: 1, 24: 1}; // Kosmo 15 Okt list
const TOTAL = AGES.reduce((a, g) => a + COUNT[g], 0);
if (TOTAL !== 14) throw new Error(`Gurun ages add up to ${TOTAL}, expected 14`);
const COL_X = (i: number) => 74 + i * 90;
const BASE = 620;
const TILE = {w: 70, h: 52, step: 60};
const TILE_AT = 0.8;
const TILE_STEP = 0.085;
const CALLOUT = 2.3;
const MINORS = 2.7;
const STAMP = 3.2;
const NOTE = 3.7;
const BAND = 4.3;
// drop order: column by column, bottom up
const ORDER = AGES.flatMap((g, i) => Array.from({length: COUNT[g]}, (_, j) => ({g, i, j})));

const Person: React.FC<{minor: boolean}> = ({minor}) => (
  <svg width={TILE.w} height={TILE.h} viewBox="0 0 70 52" style={{position: 'absolute', inset: 0}}>
    <circle cx={35} cy={17} r={10} fill={minor ? PAPER.ink : '#5E5D58'} />
    <path d="M14 52 C14 36 24 30 35 30 C46 30 56 36 56 52 Z" fill={minor ? PAPER.ink : '#5E5D58'} />
    <rect x={18} y={13} width={34} height={8} fill={minor ? AMBER : '#ECEAE3'} />
  </svg>
);

const AgeCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const callout = ramp(t, CALLOUT, CALLOUT + 0.35);
  const minors = ramp(t, MINORS, MINORS + 0.35);
  const band = ramp(t, BAND, BAND + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="14 TERTUDUH" tag="IKUT UMUR" t={t} frame={frame} />
      <Rule />
      {ORDER.map(({g, i, j}, n) => {
        const k = ramp(t, TILE_AT + n * TILE_STEP, TILE_AT + n * TILE_STEP + 0.22);
        if (k <= 0) return null;
        const minor = g < 18;
        const top = BASE - (j + 1) * TILE.step + 8;
        return (
          <div key={`${g}-${j}`} style={{position: 'absolute', left: COL_X(i), top, width: TILE.w, height: TILE.h, background: minor ? 'repeating-linear-gradient(-45deg, rgba(255,176,0,0.95) 0 7px, rgba(255,176,0,0.55) 7px 14px)' : PAPER.ink, border: minor ? `3px solid ${PAPER.ink}` : 'none', boxSizing: 'border-box', overflow: 'hidden', opacity: clamp01(k * 2), transform: `translateY(${(1 - easeOut(k)) * -90}px)`}}>
            <Person minor={minor} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, right: 64, top: BASE + 2, height: 4, background: PAPER.ink}} />
      {AGES.map((g, i) => (
        <div key={g} style={{position: 'absolute', left: COL_X(i) - 10, width: TILE.w + 20, top: BASE + 14, textAlign: 'center', fontSize: 30, fontWeight: 800, color: COUNT[g] ? PAPER.ink : PAPER.line, opacity: ramp(t, 0.5, 0.9)}}>
          {g}
        </div>
      ))}
      <div style={{position: 'absolute', left: 64, top: BASE + 56, fontSize: 18, letterSpacing: 2, color: PAPER.mid, opacity: ramp(t, 0.5, 0.9)}}>UMUR, TAHUN. NAMA TIDAK DIPAPARKAN.</div>
      {callout > 0 ? (
        <div style={{position: 'absolute', left: COL_X(5) + TILE.w / 2, top: BASE - 6 * TILE.step - 52, transform: `translateX(-50%) translateY(${(1 - easeOut(callout)) * 14}px)`, opacity: callout, whiteSpace: 'nowrap', fontSize: 24, fontWeight: 800, background: AMBER, padding: '2px 10px'}}>
          {decode('21 TAHUN: 6 ORANG', callout, frame, 101)}
        </div>
      ) : null}
      {minors > 0 ? (
        <>
          <svg width={940} height={1040} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: minors}}>
            <path d={`M${COL_X(0)} ${BASE - TILE.step - 4} L${COL_X(0)} ${BASE - TILE.step - 18} L${COL_X(1) + TILE.w} ${BASE - TILE.step - 18} L${COL_X(1) + TILE.w} ${BASE - TILE.step - 4}`} stroke={PAPER.ink} strokeWidth={3} fill="none" />
          </svg>
          <div style={{position: 'absolute', left: COL_X(0), width: COL_X(1) + TILE.w - COL_X(0), top: BASE - TILE.step - 52, textAlign: 'center', opacity: minors, fontSize: 22, fontWeight: 800}}>{decode('BAWAH 18', minors, frame, 103)}</div>
        </>
      ) : null}
      <div style={{position: 'absolute', left: 790, top: 470}}>
        <Stamp text="SEKSYEN 302" k={ramp(t, STAMP, STAMP + 0.25)} size={34} rot={-8} color="#B8320F" bg="rgba(236,234,227,0.94)" />
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: BASE + 96, fontSize: 22, lineHeight: 1.3, opacity: ramp(t, NOTE, NOTE + 0.3)}}>
        Bawah 18 <b style={{background: AMBER, padding: '0 6px'}}>tak boleh dihukum mati</b> di bawah Akta Kanak-Kanak 2001.
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '38px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`}}>
        <div style={{fontSize: 44, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>MATI ATAU 30 HINGGA 40 TAHUN</div>
        <div style={{fontSize: 24, color: C.ink, marginTop: 18}}>Jika sabit kesalahan. Kes disebut semula 23 Dis.</div>
      </div>
    </div>
  );
};

const gurun: Story = {
  dur: DUR,
  date: '15//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: '14 DITUDUH', s: 'a'}, {w: 'BUNUH', s: 'b'}],
    [{w: 'REMAJA 19 TAHUN', s: 'b'}],
    [{w: 'DI GURUN, KEDAH', s: 'a'}],
  ],
  brief: '14 lelaki berumur 16 hingga 24 tahun dituduh membunuh seorang remaja 19 tahun di Gurun. Menurut polis, mangsa dikurung dan dipukul selepas penduduk mendakwa dia curi motosikal. Tiada laporan polis dibuat tentang kecurian itu.',
  pill: 'Bernama, Utusan, FMT',
  sources: [
    'bernama.com/en/crime_courts/news.php?id=2620709',
    'utusan.com.my/nasional/2026/10/dituduh-curi-motosikal-punca-remaja-lelaki-dibelasah-hingga-mati',
    'freemalaysiatoday.com/category/bahasa/tempatan/2026/10/12/dituduh-curi-motosikal-remaja-disyaki-maut-dipukul',
  ],
  barcode: ['PAKSI\\RADAR', '15.10.2026', 'KUALA MUDA'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_kedah.png'},
    {tex: 'kedah.jpg', box: [100.0, 5.4, 101.0, 6.2], height: 'kedah_h.png', reliefKm: 5, maskA: 'kedah_kedah.png', maskB: 'kedah_kmuda.png'},
  ],
  cam: [
    {t: 0, lat: 5.0, lon: 106, alt: 26000},
    {t: 2.2, lat: 5.95, lon: 100.6, alt: 900, tilt: 24, head: -6},
    {t: 4.6, lat: 5.8, lon: 100.49, alt: 95, tilt: 40, head: -10},
    {t: RAIL[1], lat: 5.8, lon: 100.49, alt: 90, tilt: 44, head: 6},
    {t: CARD[0], lat: 5.8, lon: 100.49, alt: 92, tilt: 42, head: 12},
    {t: CARD[1], lat: 5.805, lon: 100.485, alt: 100, tilt: 40, head: 14},
    {t: 26.3, lat: 5.81, lon: 100.48, alt: 130, tilt: 36, head: 10},
    {t: DUR, lat: 5.0, lon: 106, alt: 26000},
  ],
  hl: {
    'seasia_kedah.png': light(1.0, DUR - 1.4),
    'kedah_kedah.png': (t) => Math.max(light(2.2, 4.4)(t), ramp(t, 26.3, 26.9)),
    'kedah_kmuda.png': (t) => light(3.6, DUR - 1.4)(t) * (1 - 0.55 * ramp(t, 4.6, 5.6)),
  },
  badges: [{lat: GURUN[0], lon: GURUN[1], on: [[BADGE_AT, DUR - 1.2]], label: 'DITUDUH BUNUH', big: '14', unit: 'ORANG', sub: 'MAHKAMAH GURUN', dx: 150, dy: -40, slam: true}],
  pins: [],
  hits: [ZERO, CARD[0] + STAMP, BADGE_AT],
  overlay: Layers,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: PERTUDUHAN, VIA BERNAMA DAN KOSMO', Body: AgeCard},
  cues: [
    {at: 2.2, sfx: 'whoosh', vol: 0.4},
    {at: 4.0, sfx: 'decode', vol: 0.25},
    ...EVENTS.map((e) => ({at: e.at, sfx: 'ping', vol: 0.4})),
    {at: BRACKET_AT, sfx: 'blip', vol: 0.35},
    {at: PANEL[0], sfx: 'whoosh', vol: 0.3},
    {at: PANEL[0] + 0.1, sfx: 'decode', vol: 0.25},
    {at: ZERO, sfx: 'impact', vol: 0.8},
    {at: CARD[0] - 0.05, sfx: 'tear', vol: 0.55},
    {at: CARD[0] + TILE_AT, sfx: 'type', vol: 0.35},
    {at: CARD[0] + CALLOUT, sfx: 'blip', vol: 0.3},
    {at: CARD[0] + STAMP, sfx: 'impact', vol: 0.6},
    {at: CARD[0] + BAND, sfx: 'impact', vol: 0.45},
    {at: CARD[1] - 0.15, sfx: 'tear', vol: 0.4},
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 26.3, sfx: 'whoosh', vol: 0.35},
  ],
};

// No-music version only (somber story, user adds a sound in-app if wanted).
export const RadarGurun = makeRadar(gurun);
