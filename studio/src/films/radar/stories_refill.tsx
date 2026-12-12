// RADAR, Jumaat 11 Dis 2026 (user pick #13 of the 11 Dis recent-news list, corrected premise): three doctors' groups (MMA,
// MPCAM, Perdim) want a private TPA's new long-term medication refill arrangement halted. NOT a KKM scheme: a third-party
// administrator's letter (3 Dis) to its panel GP clinics; from 1 Jan 2027 refills for some corporate clients' staff go through an
// appointed telemedicine partner. Facts: research/refill_facts.md (+ verbatim re-check), research/refill_official.md.
// Fable (plan 7/10): 5 beats, "aturan" not "skim", "diuruskan melalui" not "dihantar", The Star + FMT anchor every main line,
// CodeBlue (opinion-labelled) named only on the patient-choice row, no KKM line, cover A, ask "Apakah ... TPA jawab".
// Nationwide: Malaysia lit as one, one chip (feedback-national-map-one-country). Hero: NEW FAMILY refill route (before/after flow).
// Real artifact: The Star page crop (3 phrases highlighted). Kit stealth 288; hero SFX pin + scan.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

const MY = MY_VIEW;
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country
const HOLD = 2.9;
const LINE1_AT = 3.0;
const LINE1 = 'Tiga persatuan doktor mahu aturan baharu isi semula ubat pekerja syarikat ditangguhkan.';

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (...s: string[]) => Math.round((wordsOf(...s) / 3 + 0.6) * 10) / 10;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const inK = (t: number, a: number, d = 0.4) => (t >= a ? prog(t, a, a + d, ARRIVE) : 0);

// ---------- the lines (one at a time, y 412) ----------
type Beat = {kick: string; line: React.ReactNode; words: string; hold?: number};
const am = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const BEATS: Beat[] = [
  {kick: 'SURAT TPA KEPADA KLINIK PANEL, 3 DIS', words: 'Mulai 1 Januari 2027, ubat jangka panjang sesetengah pekerja diuruskan melalui syarikat teleperubatan.', line: <>Mulai {am('1 Januari 2027,')} ubat jangka panjang sesetengah pekerja diuruskan melalui {am('syarikat teleperubatan.')}</>, hold: 6.6},
  {kick: 'MENURUT TIGA PERSATUAN', words: 'Doktor panel masih menilai pesakit dan menulis preskripsi, dengan bayaran RM20 setiap konsultasi.', line: <>Doktor panel masih menilai pesakit dan menulis preskripsi, dengan bayaran {am('RM20 setiap konsultasi.')}</>, hold: 5.6},
  {kick: 'KATA MMA, MPCAM, PERDIM', words: 'Mereka bimbang rawatan pesakit diabetes, darah tinggi dan jantung terganggu.', line: <>Mereka bimbang rawatan pesakit {am('diabetes, darah tinggi dan jantung')} terganggu.</>, hold: 5.4},
  {kick: 'APA YANG MEREKA MINTA', words: 'Mereka mahu aturan ini ditangguhkan dan kerajaan mengawal selia TPA.', line: <>Mereka mahu aturan ini {am('ditangguhkan')} dan kerajaan {am('mengawal selia TPA.')}</>, hold: 7.6},
  {kick: 'SARANAN PAKSI UNTUK PESAKIT KLINIK PANEL', words: 'Tanya bahagian sumber manusia dua soalan ini sebelum 1 Januari.', line: <>Tanya bahagian {am('sumber manusia')} dua soalan ini sebelum {am('1 Januari.')}</>, hold: 5.4},
];
const HERO_FROM = Math.max(LINE1_AT + readS(LINE1), 6.6);
const AT = BEATS.reduce<number[]>((acc, b, i) => [...acc, i === 0 ? 0 : acc[i - 1] + Math.max(readS(BEATS[i - 1].words), BEATS[i - 1].hold ?? 0)], []);
const HERO_S = AT[AT.length - 1] + Math.max(readS(BEATS[BEATS.length - 1].words), BEATS[BEATS.length - 1].hold ?? 0);
const SUM_FROM = HERO_FROM + HERO_S + 0.2;
// scene windows (T = t - HERO_FROM)
const ROUTE: [number, number] = [AT[0], AT[3]]; // one diagram across beats 1-3
const ASKS: [number, number] = [AT[3], AT[4]];
const CROP_END = AT[3] + 3.4; // Star crop first, then the three asks
const HR: [number, number] = [AT[4], HERO_S];
const DOT_AT = 2.4; // the refill dot starts its new route

// ---------- closing summary ----------
export const ASK = 'Apakah yang patut TPA jawab kepada pesakit sebelum 1 Januari?'; // Fable pick
const SRC = 'TIGA PERSATUAN VIA THE STAR, FMT, 11 DIS';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Aturan ini bermula 1 Januari 2027, menurut surat TPA kepada klinik panel.', src: SRC}],
  unknown: ['Nama TPA dan syarikat teleperubatan tidak dinyatakan.', 'Belum ada respons TPA atau KKM dilaporkan.'],
  head: 'DILAPORKAN',
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.3) * 20) / 20;
export const TIMES = {HERO_FROM, AT, HERO_S, SUM_FROM, DUR};

// ---------- shared ----------
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const srcS: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- HERO 1-3: the refill route, before and after ----------
type NodeBox = {x: number; w: number; label: string};
const NODE_H = 92;
const ROW_A = 690;
const ROW_B = 836;
const A_NODES: NodeBox[] = [{x: X0, w: 300, label: 'KLINIK PANEL'}, {x: X0 + W0 - 300, w: 300, label: 'PESAKIT'}];
const B_NODES: NodeBox[] = [{x: X0, w: 240, label: 'KLINIK PANEL'}, {x: X0 + 289, w: 270, label: 'TELEPERUBATAN'}, {x: X0 + 608, w: 210, label: 'PESAKIT'}];

const Node: React.FC<{n: NodeBox; y: number; k: number; hot?: boolean; dim?: number}> = ({n, y, k, hot, dim = 1}) => (
  <div style={{position: 'absolute', left: n.x, top: y, width: n.w, height: NODE_H, border: `4px solid ${hot ? AMBER : INK}`, borderRadius: 12, background: 'rgba(5,5,5,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 28, letterSpacing: 0.3, color: hot ? AMBER : INK, opacity: k * dim, transform: `scale(${0.94 + 0.06 * k})`}}>
    {n.label}
  </div>
);
const Arrow: React.FC<{x1: number; x2: number; y: number; draw: number; dashed?: boolean; c?: string; dim?: number}> = ({x1, x2, y, draw, dashed, c = INK, dim = 1}) => {
  const xe = x1 + (x2 - x1) * draw;
  if (draw <= 0.02) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: dim}}>
      <line x1={x1} y1={y} x2={xe - 6} y2={y} stroke={c} strokeWidth={5} strokeDasharray={dashed ? '10 9' : undefined} />
      {draw > 0.85 ? <polygon points={`${x2},${y} ${x2 - 16},${y - 11} ${x2 - 16},${y + 11}`} fill={c} /> : null}
    </svg>
  );
};

const RouteBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, ROUTE[0], ROUTE[1], 0.4, 0.3);
  if (k <= 0) return null;
  const a = prog(T, 0.2, 0.7, ARRIVE);
  const aArr = prog(T, 0.5, 1.0, ARRIVE);
  const aDim = 1 - 0.65 * prog(T, 1.6, 2.1, ARRIVE);
  const b = [0, 1, 2].map((i) => prog(T, 1.3 + i * 0.35, 1.7 + i * 0.35, ARRIVE));
  const bArr = [prog(T, 1.6, 2.0, ARRIVE), prog(T, 1.95, 2.35, ARRIVE)];
  const yB = ROW_B + NODE_H / 2;
  // refill dot: clinic -> telemedicine -> patient, once
  const d = prog(T, DOT_AT, DOT_AT + 1.8, ARRIVE);
  const cx = B_NODES.map((n) => n.x + n.w / 2);
  const dx = d < 0.5 ? cx[0] + (cx[1] - cx[0]) * (d / 0.5) : cx[1] + (cx[2] - cx[1]) * ((d - 0.5) / 0.5);
  const dotOn = T >= DOT_AT && T < DOT_AT + 2.0 ? 1 : 0;
  // beat windows inside the diagram
  const gloss = life(T, 2.2, AT[1], 0.4, 0.3);
  const fee = life(T, AT[1] + 0.3, AT[2], 0.35, 0.3);
  const gaps = T >= AT[2];
  const gapK = (i: number) => prog(T, AT[2] + 0.5 + i * 0.45, AT[2] + 0.85 + i * 0.45, STAMP);
  const leg = gaps ? prog(T, AT[2] + 0.2, AT[2] + 0.6, ARRIVE) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: A_NODES[0].x + A_NODES[0].w, width: A_NODES[1].x - A_NODES[0].x - A_NODES[0].w, top: ROW_A + 4, textAlign: 'center', ...srcS, color: LBL, opacity: a * aDim}}>SEBELUM</div>
      <Node n={A_NODES[0]} y={ROW_A} k={a} dim={aDim} />
      <Node n={A_NODES[1]} y={ROW_A} k={a} dim={aDim} />
      <Arrow x1={A_NODES[0].x + A_NODES[0].w + 14} x2={A_NODES[1].x - 14} y={ROW_A + NODE_H / 2} draw={aArr} dim={aDim} />
      <div style={{position: 'absolute', left: X0, top: ROW_B - 40, ...srcS, color: AMBER, opacity: b[0]}}>MULAI 1 JAN 2027</div>
      {dotOn ? <div style={{position: 'absolute', left: dx - 13, top: yB - 13, width: 26, height: 26, borderRadius: 13, background: AMBER, boxShadow: `0 0 18px ${AMBER}`}} /> : null}
      {B_NODES.map((n, i) => <Node key={i} n={n} y={ROW_B} k={b[i]} hot={i === 1} />)}
      <Arrow x1={B_NODES[0].x + B_NODES[0].w + 8} x2={B_NODES[1].x - 8} y={yB} draw={bArr[0]} />
      <Arrow x1={B_NODES[1].x + B_NODES[1].w + 8} x2={B_NODES[2].x - 8} y={yB} draw={bArr[1]} dashed={gaps} c={gaps ? AMBER : INK} />
      {/* beat 1: what a TPA is (PAKSI's gloss) */}
      <div style={{position: 'absolute', left: X0, top: 956, width: W0, ...rise(gloss, 10)}}>
        <div style={{...srcS}}>SUMBER: THE STAR, FMT, 11 DIS</div>
        <div style={{...srcS, color: INK, marginTop: 10}}>TPA: PENTADBIR PIHAK KETIGA BAGI MAJIKAN</div>
      </div>
      {/* beat 2: the clinic keeps the clinical work, RM20 */}
      {fee > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 952, opacity: fee}}>
          <div style={{display: 'inline-block', transform: `rotate(-3deg) scale(${1.3 - 0.3 * prog(T, AT[1] + 0.3, AT[1] + 0.65, STAMP)})`, transformOrigin: 'left center', border: `5px solid ${AMBER}`, borderRadius: 8, padding: '4px 16px 0', fontFamily: SANS, fontWeight: 900, fontSize: 54, color: AMBER, background: 'rgba(5,5,5,0.8)'}}>RM20</div>
          <div style={{...srcS, color: INK, marginTop: 14, opacity: inK(T, AT[1] + 1.0)}}>BAYARAN KEPADA DOKTOR. PERSATUAN: TIDAK ADIL.</div>
          <div style={{...srcS, marginTop: 8, opacity: inK(T, AT[1] + 1.0)}}>SUMBER: THE STAR, FMT, 11 DIS</div>
        </div>
      ) : null}
      {/* beat 3: the gaps on the new leg */}
      {gaps ? (
        <div style={{position: 'absolute', left: B_NODES[1].x, top: 952, opacity: leg}}>
          {['UBAT LEWAT?', 'DOS BERTUKAR?', 'SIAPA BERTANGGUNGJAWAB?'].map((s, i) => (
            <div key={s} style={{marginBottom: 6, opacity: Math.min(1, gapK(i) * 1.6), transform: `scale(${1.25 - 0.25 * gapK(i)})`, transformOrigin: 'left center'}}>
              <span style={{display: 'inline-block', border: `3px dashed ${AMBER}`, borderRadius: 6, padding: '4px 12px 2px', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: AMBER, background: 'rgba(5,5,5,0.85)', whiteSpace: 'nowrap'}}>{s}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

// ---------- HERO 4: the real page, then the three asks ----------
const AsksBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, ASKS[0], ASKS[1]);
  if (k <= 0) return null;
  const crop = life(T, ASKS[0], CROP_END, 0.4, 0.4);
  const rows = [
    {s: 'TANGGUHKAN DAN BERUNDING', src: 'THE STAR, FMT, CODEBLUE'},
    {s: 'PESAKIT BOLEH PILIH KLINIK', src: 'VIA CODEBLUE'},
    {s: 'KERAJAAN KAWAL SELIA TPA', src: 'THE STAR, FMT'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {crop > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 640, width: 760, ...rise(crop, 18)}}>
          <div style={{background: '#FFFFFF', borderRadius: 8, padding: 10, boxShadow: '0 24px 44px rgba(0,0,0,0.6)', transform: `scale(${1 + 0.03 * prog(T, ASKS[0], CROP_END)})`, transformOrigin: 'center top'}}>
            <Img src={staticFile('refill/star_hl.png')} style={{width: '100%', display: 'block'}} />
          </div>
          <div style={{...srcS, marginTop: 14}}>THESTAR.COM.MY, 11 DIS, 4.12 PTG</div>
        </div>
      ) : null}
      {T >= CROP_END - 0.2 ? (
        <div style={{position: 'absolute', left: X0, top: 700, width: W0}}>
          {rows.map((r, i) => {
            const v = prog(T, CROP_END + i * 0.4, CROP_END + 0.4 + i * 0.4, ARRIVE);
            return (
              <div key={r.s} style={{...rise(v, 16), marginBottom: 26, borderLeft: `8px solid ${AMBER}`, background: '#121211', padding: '18px 24px 14px'}}>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: INK}}>{r.s}</div>
                <div style={{...srcS, marginTop: 6}}>{r.src}</div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

// ---------- HERO 5: two questions to ask HR ----------
const HrBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, HR[0], HR[1]);
  if (k <= 0) return null;
  const qs = ['ADAKAH SAYA TERLIBAT?', 'SIAPA PERLU DIHUBUNGI JIKA UBAT LEWAT?'];
  return (
    <div style={{position: 'absolute', left: X0, top: 700, width: W0, opacity: k}}>
      {qs.map((q, i) => {
        const v = prog(T, HR[0] + 0.5 + i * 0.5, HR[0] + 0.9 + i * 0.5, ARRIVE);
        return (
          <div key={q} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 26, ...rise(v, 14)}}>
            <div style={{width: 54, height: 54, flex: '0 0 54px', border: `5px solid ${AMBER}`, borderRadius: 8}} />
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 44, lineHeight: 1.1, color: INK}}>{q}</div>
          </div>
        );
      })}
      <div style={{...srcS, marginTop: 30, opacity: inK(T, HR[0] + 1.6)}}>SARANAN PAKSI, BUKAN DARIPADA KENYATAAN</div>
    </div>
  );
};

const Lines: React.FC<{T: number}> = ({T}) => (
  <>
    {BEATS.map((b, i) => {
      const end = i + 1 < AT.length ? AT[i + 1] : HERO_S;
      const v = life(T, AT[i] + 0.05, end, 0.35, 0.28);
      return v > 0 ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{b.kick}</div>
          <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v)}}>{b.line}</div>
        </React.Fragment>
      ) : null;
    })}
  </>
);

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  const open = life(t, LINE1_AT, HERO_FROM, 0.4, 0.3);
  return (
    <>
      {open > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: W0, ...rise(open, 10), opacity: open}}>
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>KLINIK PANEL SWASTA</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>{LINE1}</div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />
          <RouteBeat T={T} />
          <AsksBeat T={T} />
          <HrBeat T={T} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 1.2} chipAt={MY_CHIP} />;
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const refill: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 288},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'A',
    kicker: 'KENYATAAN BERSAMA, 11 DIS',
    big: [{w: 'ISI SEMULA UBAT'}, {w: '\nMELALUI TELEPERUBATAN', s: 'a'}, {w: '\nMULAI 1 JAN', s: 'a'}],
    bigSize: 72,
    sub: 'Untuk pekerja syarikat terpilih. Tiga persatuan doktor mahu aturan ini ditangguhkan.',
    hero: {kind: 'map', pose: MY, hl: {'seasia_malaysia.png': 0.3}, marks: []},
  },
  dur: DUR,
  date: '11//DIS//2026',
  tag: 'JUMAAT 11 DIS',
  headSize: 52,
  head: [
    [{w: 'Tiga persatuan doktor:', s: 'b'}],
    [{w: 'tangguhkan aturan baharu', s: 'a'}],
    [{w: 'isi semula ubat TPA.', s: 'b'}],
  ],
  brief: 'Kenyataan bersama MMA, MPCAM dan Perdim, 11 Dis.',
  pill: 'THE STAR, FMT',
  sources: ['thestar.com.my (11 Dis, 4.12 ptg)', 'freemalaysiatoday.com (11 Dis, 4.20 ptg)', 'codeblue.galencentre.org (11 Dis)'],
  barcode: ['PAKSI\\RADAR', '11.12.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    lift: 60,
    credit: 'SUMBER: KENYATAAN BERSAMA MMA, MPCAM, PERDIM VIA THE STAR DAN FMT (11 DIS), CODEBLUE (11 DIS). RAJAH LALUAN UBAT: PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.26},
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + 1.3, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + DOT_AT, sfx: 'scan', vol: 0.24},
    {at: HERO_FROM + DOT_AT + 1.8, sfx: 'pin', vol: 0.28},
    {at: HERO_FROM + AT[1] + 0.3, sfx: 'pin', vol: 0.26},
    {at: HERO_FROM + AT[2] + 0.5, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + AT[2] + 0.95, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + AT[2] + 1.4, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + ASKS[0], sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + CROP_END, sfx: 'scan', vol: 0.2},
    {at: HERO_FROM + HR[0] + 0.5, sfx: 'tick', vol: 0.2},
  ],
};

export const RadarRefill = makeRadar(refill);
