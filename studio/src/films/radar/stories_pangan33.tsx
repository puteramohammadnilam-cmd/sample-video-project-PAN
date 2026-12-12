// RADAR, 2 Nov 2026: Newsweek's map of 33 countries advising households to stock food; Zahid: Malaysia has at least 6 months.
// Facts: research/radar_pangan33_facts.md. The catch: 3 to 10 days is what a household keeps, 6 months is a national capacity with
// no breakdown given (rice was 1.237 juta tan on 4 Ogos). Globe with the 33 plotted (Natural Earth, names as Newsweek lists
// them), a board of days to scale with Newsweek's own map, Malaysia with Zahid's number, then a 3D shelf for 3 days plus Nadma's advice.
// No close dive: the story has no site, so no mission layer. Hero device: 3D diorama, a home shelf filling one tier a day
// (none in the last 5). Cover B (the post before was A). Hero SFX: tally.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {emblem} from './emblems';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ShelfCanvas, TIERS, shelfPose, shelfProj} from './pangan33/Shelf3D';

const SINGAPORE: [number, number] = [1.35, 103.82];
const OPEN = {lat: 25, lon: 55, alt: 46000, tilt: 0, head: 0}; // the whole disc in the frame, Europe to Japan
const EUROPE = {lat: 30, lon: 40, alt: 46000, tilt: 0, head: 0};
const MY = {lat: 1.8, lon: 109, alt: 8400, tilt: 0, head: 0}; // Peninsula and Borneo above the card
const BOARD: [number, number] = [4.8, 12.4]; // 29 words
const MY_AT = BOARD[1] + 2.6; // the camera arrives
const NUM: [number, number] = [MY_AT - 0.2, MY_AT + 6.8];
const SHELF: [number, number] = [NUM[1], NUM[1] + 6.2];
const SUM_FROM = SHELF[1];

const ASK = 'Bila patut kerajaan dedah pecahan stok 6 bulan itu?';
// a panel, not the known board: a minister's number is what he said, not a fact ticked DISAHKAN (lesson from Gaji Kilang v2)
const KNOWN: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'Angka negara setakat ini',
  rows: [
    {k: 'ZAHID', v: 'Makanan cukup sekurang-kurangnya 6 bulan', src: '2 NOV'},
    {k: 'BERAS', v: '1.237 juta tan, cukup 6 bulan', src: '4 OGOS'},
    {k: 'BELUM ADA', v: 'Pecahan makanan dalam angka 6 bulan itu'}, // not 'selain beras': LKIM published a fish buffer on 16 Okt
  ],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), 9.8) * 10) / 10;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- 33, on the globe ----------
const Count: React.FC<{t: number}> = ({t}) => {
  const k = life(t, 0.5, BOARD[0]);
  const m = prog(t, 2.6, 3.0, ARRIVE);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: 860, opacity: k, background: 'rgba(5,5,5,0.88)', padding: '8px 20px 12px', borderLeft: `5px solid ${AMBER}`}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER}}>33</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: INK}}>negara dalam peta Newsweek</div>
      </div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: INK, opacity: m, marginTop: 4}}>SINGAPURA ADA. MALAYSIA TIADA.</div>
    </div>
  );
};

// ---------- days at home, to scale ----------
const DAY_W = 44; // px a day
const ROWS: {who: string[]; name: string; days: number; say: string}[] = [
  {who: ['United Kingdom', 'Perancis'], name: 'UK, Perancis', days: 3, say: '3 hari'},
  {who: ['Norway', 'Sweden'], name: 'Norway, Sweden', days: 7, say: 'kira-kira 7 hari'},
  {who: ['Jerman'], name: 'Jerman', days: 10, say: 'hingga 10 hari'},
];
const Board: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BOARD[0], BOARD[1]);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: 450, width: 820, opacity: k}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: LBL}}>SENARAI NEWSWEEK, KEMAS KINI 29 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.05, color: INK, marginTop: 8}}>Simpan di rumah, berapa lama?</div>
        <div style={{marginTop: 22}}>
          {ROWS.map((r, i) => {
            const at = BOARD[0] + 0.6 + i * 0.9;
            const on = prog(t, at, at + 0.7, ARRIVE);
            return (
              <div key={r.name} style={{marginBottom: 12, opacity: prog(t, at, at + 0.25, ARRIVE)}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: SANS, fontWeight: 700, fontSize: 36, color: INK}}>
                  {r.who.map((w) => (
                    <Img key={w} src={staticFile(`shared/assets/${emblem(w).file}`)} style={{width: 70, height: 70, objectFit: 'contain'}} />
                  ))}
                  {r.name}
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 2}}>
                  <div style={{height: 24, width: r.days * DAY_W * on, background: AMBER}} />
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: AMBER, whiteSpace: 'nowrap', opacity: prog(on, 0.7, 1)}}>{r.say}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.15, color: INK, marginTop: 14, opacity: prog(t, BOARD[0] + 4.2, BOARD[0] + 4.6, ARRIVE)}}>Gesaan ini bukan bukti bencana sudah diramal, tulis Sinar Harian.</div>
      </div>
    </>
  );
};

// ---------- Malaysia: a national number ----------
const Num: React.FC<{t: number}> = ({t}) => {
  const k = life(t, NUM[0], NUM[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 110, top: 742, display: 'flex', gap: 22, opacity: k, background: 'rgba(5,5,5,0.92)', padding: 18, transform: `translateY(${(1 - k) * 14}px)`}}>
      <div style={{flex: '0 0 240px'}}>
        <Img src={staticFile('radar/pangan33/zahid.jpg')} style={{width: 240, height: 250, objectFit: 'cover', objectPosition: '40% 20%', display: 'block'}} />
        <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 4}}>FOTO: SINAR HARIAN</div>
      </div>
      <div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -2, color: AMBER}}>6 bulan</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.12, color: INK, marginTop: 4}}>Kapasiti makanan negara, kata Zahid. Itu bukan stok di rumah.</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.15, color: INK, marginTop: 12, opacity: prog(t, NUM[0] + 2.6, NUM[0] + 3.0, ARRIVE)}}>Beras: 1.237 juta tan pada 4 Ogos.<br />54.3% keluaran sendiri, 2025.</div>
      </div>
    </div>
  );
};

// ---------- 3 days, one person, and what Nadma says ----------
const Shelf: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SHELF[0], SHELF[1]);
  if (k <= 0) return null;
  const pose = shelfPose(t, SHELF[0], SHELF[1]);
  const proj = shelfProj(pose);
  const nadma = prog(t, SHELF[0] + 2.8, SHELF[0] + 3.2, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <ShelfCanvas pose={pose} t={t} t0={SHELF[0] + 0.3} span={[SHELF[0], SHELF[1]]} />
        {TIERS.map((y, i) => {
          const p = proj([-1.02, y + 0.24, 0.25]);
          return (
            <div key={y} style={{position: 'absolute', left: p.x - 118, top: p.y - 14, width: 110, textAlign: 'right', fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: 1.2, color: INK, opacity: prog(t, SHELF[0] + 0.3 + i * 0.95, SHELF[0] + 0.6 + i * 0.95, ARRIVE)}}>HARI {i + 1}</div>
          );
        })}
        <div style={{position: 'absolute', left: 592, top: 480, width: 340}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL}}>ILUSTRASI, CONTOH UK</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.04, color: AMBER, marginTop: 6}}>Hingga 9 liter air seorang</div>
          <div style={{marginTop: 30, opacity: nadma, transform: `translateY(${(1 - nadma) * 12}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LBL}}>MALAYSIA, NADMA</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.12, color: INK, marginTop: 6}}>Terutama kawasan banjir: sedia beg kecemasan.</div>
          </div>
        </div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Count t={t} />
    <Board t={t} />
    <Num t={t} />
    <Shelf t={t} />
  </>
);

export const pangan33: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'PENGGUNA'},
  coverCard: {
    layout: 'B',
    kicker: 'KUALA LUMPUR, 2 NOV',
    big: [{w: '33', s: 'a'}, {w: 'NEGARA NASIHAT SIMPAN MAKANAN'}],
    bigSize: 104,
    sub: 'Zahid: Malaysia cukup 6 bulan',
    hero: {kind: 'image', src: 'radar/pangan33/uk_tins.jpg', w: 1840, top: 740},
  },
  dur: DUR,
  date: '02//NOV//2026',
  tag: 'TERKINI',
  headSize: 58,
  head: [
    [{w: '33 negara nasihat rakyat', s: 'b'}],
    [{w: 'simpan makanan,', s: 'a'}],
    [{w: 'Zahid: Malaysia cukup 6 bulan', s: 'b'}],
  ],
  brief: 'Nadma: beli ikut keperluan, tidak perlu simpan berlebihan.',
  pill: 'Bernama',
  sources: ['bernama.com (2 Nov)', 'newsweek.com (29 Okt)', 'thestar.com.my (31 Okt)'],
  barcode: ['PAKSI\\RADAR', '02.11.2026', 'KUALA LUMPUR'],
  patches: [{...WORLD, maskA: 'pangan33/world_33.png'}, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png', show: 'seasia_show'}],
  hl: {
    'pangan33/world_33.png': (t) => 0.9 * prog(t, 0.2, 1.0, ARRIVE) * (1 - prog(t, BOARD[1], BOARD[1] + 0.8, LEAVE)),
    'seasia_malaysia.png': (t) => 0.8 * prog(t, BOARD[1] + 1.4, MY_AT, ARRIVE),
    seasia_show: (t) => prog(t, BOARD[1] + 0.4, BOARD[1] + 1.2, ARRIVE),
  },
  cam: [
    {t: 0, ...OPEN},
    {t: BOARD[0], ...OPEN},
    {t: BOARD[1], ...EUROPE},
    {t: MY_AT, ...MY},
    {t: SUM_FROM, ...MY, alt: MY.alt * 0.86},
    {t: DUR, ...MY, alt: MY.alt * 0.8},
  ],
  seals: [{place: 'Malaysia', from: 0.15, to: 2.75, style: 'fill', lat: 3.9, lon: 102.3, size: 150}],
  badges: [],
  pins: [
    {lat: SINGAPORE[0], lon: SINGAPORE[1], from: 2.8, to: BOARD[0] + 0.2, label: 'Singapura', side: 'left', tone: 'ink', icon: emblem('Singapura').file},
    {lat: 3.9, lon: 102.3, from: BOARD[1] + 0.2, to: MY_AT + 1.9, label: 'Malaysia', side: 'right', icon: emblem('Malaysia').file},
  ],
  locator: {
    ladder: [
      {name: 'ASIA TENGGARA', at: BOARD[1] + 0.5},
      {name: 'MALAYSIA', at: BOARD[1] + 1.6},
    ],
    anchors: [],
    until: NUM[0] + 1.5,
  },
  top: Top,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, SINAR HARIAN (2 NOV); NEWSWEEK (29 OKT); THE STAR (31 OKT); NST (4 OGOS); KPKM VIA BERNAMA (2 OKT). SEMPADAN: NATURAL EARTH. FOTO: SINAR HARIAN, REUTERS',
  },
  cues: [
    {at: 0.5, sfx: 'ping', vol: 0.3},
    {at: BOARD[0] + 0.6, sfx: 'chart', vol: 0.3},
    {at: BOARD[1] + 0.1, sfx: 'whoosh', vol: 0.3},
    {at: NUM[0] + 0.3, sfx: 'stamp', vol: 0.32},
    {at: SHELF[0] + 0.5, sfx: 'tally', vol: 0.42},
    {at: SHELF[0] + 1.45, sfx: 'tally', vol: 0.42},
    {at: SHELF[0] + 2.4, sfx: 'tally', vol: 0.42},
    {at: SHELF[0] + 2.8, sfx: 'ping', vol: 0.26},
  ],
};

export const RadarPangan33 = makeRadar(pangan33);
