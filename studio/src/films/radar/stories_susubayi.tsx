// RADAR, 6 Nov 2026: Wan Eskandar Wan Julihi, 43, jobless father of five, took RM394 of groceries (12 packets of baby formula,
// 9 of Milo, soft drinks, snacks, a can opener) from a supermarket in Pasir Tumboh, Kota Bharu, on 11 Oct. Pleaded guilty under
// Penal Code s.380 (up to 10 years); Kota Bharu Magistrate R Vinoshen gave 6 months, below the usual 1 to 3 years, because he
// had served time for cheating (s.417) and stole again. FMT 2 Nov (EN + BM), SAYS 6 Nov. Facts: research/radar_susubayi_facts.md.
// Angle: why 6 months, not outrage; then where a family can ask for help before it comes to this.
// Opening: ORBIT reveal (whole Malaysia, Kelantan in its colours), calm dive to Pasir Tumboh and the court complex.
// Hero: scale ruler, the sentence on a 0 to 10 year rule (usual band shaded), after an illustrated till receipt. Cover A.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ITEMS, RECEIPT_H, Receipt} from './susubayi/Receipt';
import DIVE from './susubayi/dive.json';

type LL = [number, number];
const PASIR: LL = [6.0572, 102.2811]; // Pasir Tumboh centre (OSM): FMT names the store's area, not its address
const COURT: LL = [6.0735, 102.2307]; // Kompleks Mahkamah Kota Bharu, Jalan Tunjung (OSM)
const TARGET: LL = [6.065, 102.256];
const KEL = stateView('Kelantan');
const LANDED = {lat: 6.068, lon: TARGET[1], alt: 80, tilt: 0, head: 0}; // both pins and their labels inside the frame
const ZOOM: [number, number] = [2.8, 5.8]; // whole Malaysia to the whole of Kelantan
const SEAL: [number, number] = [5.9, 8.5];
const DIVE_FROM = 8.6;
const LAND = DIVE_FROM + 3.0;

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const BUY_AT = LAND + 2.4; // mission rule: y 900 to 1060 stays free until land + 2.3
const BUY_S = 7.8; // 12 words plus the receipt
const RULE_AT = BUY_AT + BUY_S;
const RULE_S = 13.4; // 38 words
const WHY_AT = RULE_AT + RULE_S;
const WHY_S = 10.4; // 30 words
const HELP_AT = WHY_AT + WHY_S;
const HELP_S = 13.6; // 40 words, phone numbers and portals counted as one each
const SUM_FROM = HELP_AT + HELP_S;

const ASK = 'Bila patut bantuan sampai kepada keluarga yang terdesak?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Bantuan JKM, STR dan zakat boleh dimohon.', src: 'JKM, KEMENTERIAN KEWANGAN, MAIK'}],
  unknown: ['Siapa tanggung 5 anaknya sepanjang dia dipenjara'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);
const [STATE_PATCH, ...DEEP] = PATCHES;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const KICK_Y = 456;
const BODY_Y = 500;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

// ---------- 1. what was taken: the receipt prints row by row ----------
const ROW_AT = 0.9;
const ROW_GAP = 0.45;
const TOTAL_AT = ROW_AT + ITEMS.length * ROW_GAP + 0.3;
const LINE_AT = TOTAL_AT + 0.9;
const BuyScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BUY_AT, RULE_AT);
  if (k <= 0) return null;
  const s = t - BUY_AT;
  const rows = prog(s, ROW_AT, ROW_AT + ITEMS.length * ROW_GAP) * ITEMS.length;
  const tot = prog(s, TOTAL_AT, TOTAL_AT + 0.25, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>APA YANG DIAMBIL, 11 OKT</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, opacity: prog(s, 0.2, 0.5, ARRIVE), clipPath: `inset(0 -60px ${(1 - prog(s, 0.2, TOTAL_AT + 0.3, ARRIVE)) * 100}% -60px)`}}>
        <Receipt rows={rows} hl={prog(s, LINE_AT, LINE_AT + 0.5, ARRIVE)} total={tot} />
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + RECEIPT_H + 30, width: W0, ...said(38), ...rise(prog(s, LINE_AT, LINE_AT + 0.4, ARRIVE), 10)}}>
        Susu bayi ada, tapi <span style={{color: AMBER}}>bukan susu bayi saja.</span>
      </div>
    </div>
  );
};

// ---------- 2. why 6 months: the real s.380 text, then 10 years as 120 squares, one square a month (a row is a year) ----------
// Akta 574 crop: AGC PDF (research/assets/akta574), the punishment words marked in amber.
// Official text is English only: AGC publishes no Malay Akta 574 (checked 6 Nov). Crop 1621 x 510 at 300 dpi, PDF page 200.
const AK = W0 / 1621;
const AKTA = {src: 'radar/susubayi/akta380.png', w: W0, h: Math.round(510 * AK), marks: [[1137, 250, 304], [29, 302, 880]].map(([x, y, w]) => ({x: x * AK, y: y * AK, w: w * AK, h: 28}))};
const CELL = 40;
const GAP = 6;
const COLS = 12;
const GRID_W = COLS * CELL + (COLS - 1) * GAP;
const GRID_Y = BODY_Y + 104;
const PAGE_OUT = 3.8;
const GRID_AT = 4.1;
const USUAL_AT = 6.2;
const FILL_AT = 7.8;
const SAID_AT = 9.9;
const RuleScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RULE_AT, WHY_AT);
  if (k <= 0) return null;
  const s = t - RULE_AT;
  const page = prog(s, 0.3, 0.8, ARRIVE) * (1 - prog(s, PAGE_OUT - 0.3, PAGE_OUT, LEAVE));
  const mark = prog(s, 1.2, 2.2);
  const usual = prog(s, USUAL_AT, USUAL_AT + 0.6, ARRIVE);
  const head = prog(s, GRID_AT, GRID_AT + 0.4, ARRIVE) * (1 - prog(s, SAID_AT - 0.3, SAID_AT, LEAVE));
  const filled = Math.round(6 * prog(s, FILL_AT, FILL_AT + 1.2));
  const lab = (at: number) => rise(prog(s, at, at + 0.4, ARRIVE), 8);
  const rowY = (r: number) => GRID_Y + r * (CELL + GAP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KENAPA 6 BULAN?</div>
      {page > 0 ? (
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, opacity: page}}>
          <div style={{position: 'relative', width: AKTA.w, height: AKTA.h, boxShadow: '0 20px 40px rgba(0,0,0,0.6)', transform: `scale(${1.04 - 0.04 * page})`, transformOrigin: 'left top'}}>
            <Img src={staticFile(AKTA.src)} style={{width: AKTA.w, height: AKTA.h, display: 'block'}} />
            {AKTA.marks.map((r, i) => (
              <div key={i} style={{position: 'absolute', left: r.x - 4, top: r.y, width: (r.w + 8) * prog(mark, i * 0.5, i * 0.5 + 0.5), height: r.h, background: AMBER, opacity: 0.45, mixBlendMode: 'multiply'}} />
            ))}
          </div>
          <div style={{...kick, fontSize: 22, marginTop: 12}}>PENAL CODE (AKTA 574), CETAKAN SEMULA 2023</div>
          <div style={{...said(40), marginTop: 18, ...rise(prog(s, 1.6, 2.0, ARRIVE), 10)}}>
            Curi dalam bangunan: <span style={{color: AMBER}}>penjara sampai 10 tahun.</span>
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(38), opacity: head}}>Satu petak, satu bulan. 10 tahun ialah 120 petak.</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(38), ...rise(prog(s, SAID_AT, SAID_AT + 0.4, ARRIVE), 10)}}>
        Majistret kata 6 bulan <span style={{color: AMBER}}>lebih ringan daripada biasa.</span>
      </div>
      <svg width={GRID_W} height={10 * (CELL + GAP)} style={{position: 'absolute', left: X0, top: GRID_Y, overflow: 'visible'}}>
        {Array.from({length: 120}, (_, m) => {
          const r = Math.floor(m / COLS);
          const c = m % COLS;
          const on = prog(s, GRID_AT + r * 0.12 + c * 0.015, GRID_AT + r * 0.12 + c * 0.015 + 0.25, ARRIVE);
          const fill = m < filled ? AMBER : m >= 12 && m < 36 ? `rgba(255,176,0,${0.3 * usual})` : 'none';
          return <rect key={m} x={c * (CELL + GAP) + 1} y={r * (CELL + GAP) + 1} width={CELL - 2} height={CELL - 2} fill={fill} stroke={m < filled ? AMBER : 'rgba(242,240,232,0.55)'} strokeWidth={2} opacity={on} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: X0 + GRID_W + 26, top: rowY(0) - 4, ...said(36, AMBER), whiteSpace: 'nowrap', ...lab(FILL_AT + 1.2)}}>6 BULAN</div>
      <div style={{position: 'absolute', left: X0 + GRID_W + 26, top: rowY(1) + 6, width: W0 - GRID_W - 26, ...kick, fontSize: 22, color: AMBER, lineHeight: 1.3, ...lab(USUAL_AT + 0.3)}}>LAZIMNYA 1 HINGGA 3 TAHUN, KES LALU</div>
      <div style={{position: 'absolute', left: X0 + GRID_W + 26, top: rowY(9) - 6, width: W0 - GRID_W - 26, ...kick, fontSize: 22, color: INK, lineHeight: 1.3, ...lab(GRID_AT + 1.4)}}>MAKSIMUM 10 TAHUN</div>
    </div>
  );
};

// ---------- 3. two sides in court ----------
const SIDES: {at: number; who: string; line: string}[] = [
  {at: 0.4, who: 'PEGUAMNYA MINTA HUKUMAN RINGAN', line: 'Dia tak bekerja, baru keluar penjara dan sakit jantung.'},
  {at: 4.2, who: 'KATA MAJISTRET', line: 'Dia pernah dipenjara kerana menipu. Susah hidup tak automatik beri hukuman lebih ringan.'},
];
const WhyScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHY_AT, HELP_AT);
  if (k <= 0) return null;
  const s = t - WHY_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>DIA MENGAKU SALAH</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 10, width: W0}}>
        {SIDES.map((x, i) => (
          <div key={x.who} style={{borderLeft: `8px solid ${i ? AMBER : LBL}`, paddingLeft: 26, marginBottom: 54, ...rise(prog(s, x.at, x.at + 0.4, ARRIVE), 12)}}>
            <div style={{...kick, fontSize: 24, color: i ? AMBER : LBL, marginBottom: 12}}>{x.who}</div>
            <div style={{...said(46)}}>{x.line}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- 4. where to ask for help before it comes to this (routes checked in research/radar_susubayi_help.md) ----------
// First the real STR table (MOF press release, 15 Aug 2026, page 4) with the 5-children row marked, then JKM and zakat.
const STR_W = W0;
const STR_H = Math.round((W0 * 560) / 1282);
const STR_ROW = {y: (515 / 560) * STR_H, h: (38 / 560) * STR_H};
const STR_CELL = {x: (1124 / 1282) * STR_W, w: (156 / 1282) * STR_W};
const TABLE_OUT = 6.0;
const HELP: {at: number; name: string; line: string; how: string}[] = [
  {at: TABLE_OUT + 0.4, name: 'BANTUAN KANAK-KANAK JKM', line: 'RM200 hingga RM250 seorang anak sebulan.', how: 'JKM KELANTAN 09-741 6900'},
  {at: TABLE_OUT + 3.6, name: 'ZAKAT MAIK', line: 'Untuk asnaf yang memerlukan.', how: 'EAGIHAN.E-MAIK.MY, 09-748 1512'},
];
const HelpScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HELP_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - HELP_AT;
  const table = prog(s, 0.3, 0.8, ARRIVE) * (1 - prog(s, TABLE_OUT - 0.3, TABLE_OUT, LEAVE));
  const row = prog(s, 1.8, 2.3, ARRIVE);
  const cell = prog(s, 2.6, 2.9, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>SEBELUM TERDESAK</div>
      {table > 0 ? (
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, opacity: table}}>
          <div style={{...said(38), marginBottom: 20}}>
            5 anak atau lebih, pendapatan RM2,500 sebulan ke bawah: <span style={{color: AMBER}}>RM3,400 setahun.</span>
          </div>
          <div style={{position: 'relative', width: STR_W, height: STR_H, boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
            <Img src={staticFile('radar/susubayi/str_table.png')} style={{width: STR_W, height: STR_H, display: 'block'}} />
            <div style={{position: 'absolute', left: 0, top: STR_ROW.y, width: STR_W * row, height: STR_ROW.h, background: AMBER, opacity: 0.35, mixBlendMode: 'multiply'}} />
            <div style={{position: 'absolute', left: STR_CELL.x - 4, top: STR_ROW.y - 4, width: STR_CELL.w + 8, height: STR_ROW.h + 8, border: `4px solid ${AMBER}`, opacity: cell, transform: `scale(${1.3 - 0.3 * cell})`}} />
          </div>
          <div style={{...kick, fontSize: 22, marginTop: 12}}>STR DAN SARA, KEMENTERIAN KEWANGAN, 15 OGOS 2026</div>
          <div style={{...kick, fontSize: 22, color: INK, marginTop: 6}}>MOHON DI BANTUANTUNAI.HASIL.GOV.MY</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0}}>
        {HELP.map((h) => (
          <div key={h.name} style={{borderLeft: `8px solid ${AMBER}`, paddingLeft: 26, marginBottom: 44, ...rise(prog(s, h.at, h.at + 0.4, ARRIVE), 10)}}>
            <div style={{...kick, fontSize: 24, color: AMBER, marginBottom: 8}}>{h.name}</div>
            <div style={{...said(44)}}>{h.line}</div>
            <div style={{...kick, fontSize: 24, color: INK, marginTop: 8}}>{h.how}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, BUY_AT, SUM_FROM)} />
    <BuyScene t={t} />
    <RuleScene t={t} />
    <WhyScene t={t} />
    <HelpScene t={t} />
  </>
);
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={ZOOM[0]} />;

const kelLit = (t: number) => 0.4 * prog(t, SEAL[1] - 0.4, SEAL[1] + 0.4, ARRIVE) * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));

export const susubayi: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 120},
  label: {series: 'RADAR', topic: 'Mahkamah'},
  coverCard: {
    layout: 'A',
    kicker: 'MAHKAMAH MAJISTRET KOTA BHARU',
    big: [{w: 'RM394,', s: 'a'}, {w: 'PENJARA\u00a06\u00a0BULAN', s: 'b'}],
    bigSize: 100,
    sub: 'Bapa 5 anak curi barang dapur, termasuk susu bayi. Dia bukan pesalah kali pertama.',
    hero: {kind: 'image', src: 'radar/susubayi/cover_receipt.png', w: 1080, top: 330},
  },
  dur: DUR,
  date: '06//NOV//2026',
  tag: 'MAHKAMAH',
  headSize: 52,
  head: [
    [{w: 'Bapa 5 anak dipenjara 6 bulan', s: 'b'}],
    [{w: 'sebab curi RM394 barang dapur,', s: 'a'}],
    [{w: 'termasuk susu bayi.', s: 'b'}],
  ],
  brief: 'Dia mengaku salah di Mahkamah Majistret Kota Bharu.',
  pill: 'FMT',
  sources: ['freemalaysiatoday.com (2 Nov), Mahkamah Majistret Kota Bharu', 'jkm.gov.my, bantuantunai.hasil.gov.my, eagihan.e-maik.my'],
  barcode: ['PAKSI\\RADAR', '06.11.2026', 'KELANTAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105.0, 7.2], show: 'pen_show'}, {...STATE_PATCH, show: 'kel_show'}, ...DEEP],
  relief: diveRelief(DIVE as DiveSpec),
  hl: {
    ...maskHl(PATCHES, kelLit),
    pen_show: (t) => prog(t, 4.6, 4.8, ARRIVE),
    kel_show: (t) => prog(t, SEAL[0], SEAL[0] + 0.5, ARRIVE),
  },
  mission: {tone: 'calm', target: TARGET, land: LAND, area: 'PASIR TUMBOH DAN KOTA BHARU', place: 'PASIR TUMBOH, KOTA BHARU', region: 'KELANTAN', time: 'CURI 11 OKT, MENGAKU SALAH'},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: ZOOM[0], ...MY_VIEW},
    {t: ZOOM[1], ...KEL},
    {t: DIVE_FROM, ...KEL},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: BUY_AT, ...LANDED},
    {t: DUR, ...LANDED, alt: LANDED.alt * 0.85},
  ],
  seals: [{place: 'Kelantan', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'CURI RM394, PENJARA 6 BULAN'}],
  badges: [],
  pins: [
    {lat: PASIR[0], lon: PASIR[1], from: LAND - 0.2, to: BUY_AT + 0.2, label: 'Pasir Tumboh', sub: 'PASAR RAYA, 11 OKT', side: 'right'},
    {lat: COURT[0], lon: COURT[1], from: LAND, to: BUY_AT + 0.2, label: 'Mahkamah', sub: 'DIPENJARA 6 BULAN', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'MALAYSIA', at: 0.3},
      {name: 'KELANTAN', at: ZOOM[0] + 1.2},
      {name: 'KOTA BHARU', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    box: {at: TARGET, km: 12, from: ZOOM[0] + 0.2, to: LAND + 0.4},
    until: BUY_AT,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT 2 NOV (MAHKAMAH MAJISTRET KOTA BHARU), SAYS 6 NOV. AKTA 574: JABATAN PEGUAM NEGARA. JADUAL STR: KEMENTERIAN KEWANGAN 15 OGOS 2026. BANTUAN: JKM, MAIK. RESIT: ILUSTRASI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: ZOOM[0] + 0.1, sfx: 'whoosh', vol: 0.35},
    {at: SEAL[0] + 0.2, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...ITEMS.map((_, i) => ({at: BUY_AT + ROW_AT + i * ROW_GAP, sfx: 'type', vol: 0.26})),
    {at: BUY_AT + TOTAL_AT, sfx: 'hit', vol: 0.4},
    {at: RULE_AT + 1.3, sfx: 'tick', vol: 0.3},
    {at: RULE_AT + GRID_AT, sfx: 'type', vol: 0.26},
    {at: RULE_AT + USUAL_AT, sfx: 'tick', vol: 0.3},
    ...Array.from({length: 6}, (_, i) => ({at: RULE_AT + FILL_AT + i * 0.2, sfx: 'tick', vol: 0.26})),
    {at: RULE_AT + FILL_AT + 1.2, sfx: 'impact', vol: 0.42},
    ...SIDES.map((x) => ({at: WHY_AT + x.at, sfx: 'tick', vol: 0.3})),
    {at: HELP_AT + 2.6, sfx: 'hit', vol: 0.36},
    ...HELP.map((h) => ({at: HELP_AT + h.at, sfx: 'tick', vol: 0.3})),
  ],
};

export const RadarSusuBayi = makeRadar(susubayi);
