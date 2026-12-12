// RADAR, 17 Nov 2026: more than 95% of SARA credit is spent, and what is left on 31 Dec is not carried into 2027. Source: Deputy
// Finance Minister Liew Chin Tong in the Dewan Rakyat, answering Doris Sophia Brodi (GPS-Sri Aman), via FMT/Bernama 17 Nov 15:37;
// Soalan Lazim SARA untuk Semua, Kementerian Kewangan (dikeluarkan 5 Feb 2026), no. 16; sara.gov.my. Spec: research/build_17nov_batch2.md
// section 1. Never on screen: "hangus", "rugi", a 99.7% comparison, the 2027 amounts (caption only), "worst state".
// Open (v2, user 17 Nov: "why show Malaysia and Sarawak like separate things, why zoom at Sarawak"): the whole of Malaysia as one
// country, outlined and lit amber with one MALAYSIA chip in the South China Sea, camera still 2.9 s then a slow turn over the whole
// country. No state seal, no zoom (Sarawak 93% is caption only: the story is nationwide). Hero (family CALENDAR): a tear-off wall calendar beside a MyKad-shaped card (ILUSTRASI, no name, IC or photo),
// the RM100 credit chip slides off the card on 31 DIS into a box. Then the real MOF FAQ strip, then the real sara.gov.my status page
// in a phone frame (form only, nothing typed). Summary: log + closing question. Cover C. Kit: stealth.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

const MY = MY_VIEW;
const HOLD = 2.9; // still camera while the outline draws and the MALAYSIA chip lands (calm intro)
const LINE1_AT = 3.0; // "SELURUH NEGARA": 12 words incl. kicker, ~4 s
const HERO_FROM = 7.4;
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea, between the Peninsula and Borneo: one chip for the whole country

// Scene lengths: at most 3 words a second over everything on screen in the scene.
const B1_S = 6.0; // calendar: one 12-word line (+ chip words)
const B2_A = 4.4; // FAQ, 13 words
const B2_B = 4.4; // FAQ, 13 words
const B2_S = B2_A + B2_B;
const B3_S = 6.6; // phone: 9-word line + two chips (11 words)
const HERO_S = B1_S + B2_S + B3_S;
const SUM_FROM = HERO_FROM + HERO_S;

const ASK = 'Siapa patut dapat baki SARA yang tak digunakan?'; // draft, user approves before final render
const STATUS: SummaryBeat = {
  kind: 'log',
  from: 0,
  to: 0,
  entries: [
    {time: '31 DIS', text: 'Baki tak dibawa ke 2027.'},
    {time: 'BELUM DINYATAKAN', text: 'Baki pergi ke program mana.'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'log' ? STATUS.entries.flatMap((e) => [e.time, e.text]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const PAPER = '#EDE7D3';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const chipStyle: React.CSSProperties = {position: 'absolute', padding: '4px 10px', background: 'rgba(5,5,5,0.82)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

// ORBIT-style label chip: white name box over a yellow note
const Chip: React.FC<{name: string; note: string; k: number}> = ({name, note, k}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, ...rise(k, 10)}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '3px 10px'}}>{note}</div>
  </div>
);

// ---------- beat 1: tear-off calendar + MyKad-shaped card ----------
const CAL = {x: X0, y: 650, w: 360, h: 424};
const CARD = {x: 520, y: 650, w: 410, h: 258};
const BOX = {x: 520, y: 934, w: 410, h: 206};
const TEAR_AT = 1.5;
const RING_AT = 2.7;
const SLIDE_AT = 3.5;
const CELL = 46;

const days = (offset: number, n: number) => [...Array(offset).fill(0), ...Array.from({length: n}, (_, i) => i + 1)];
const WEEK = ['A', 'I', 'S', 'R', 'K', 'J', 'S']; // Ahad Isnin Selasa Rabu Khamis Jumaat Sabtu

const Page: React.FC<{month: string; offset: number; n: number; ring?: number; today?: number; tint?: number}> = ({month, offset, n, ring, today, tint = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: CAL.w, height: CAL.h, background: PAPER, borderRadius: 10, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
    <div style={{height: 104, background: '#1B1B19', borderBottom: `6px solid ${AMBER}`, color: INK, fontFamily: SANS, fontWeight: 800, fontSize: 50, letterSpacing: 4, textAlign: 'center', paddingTop: 10}}>
      {month}
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: LBL, marginTop: -2}}>2026</div>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: `repeat(7, ${CELL}px)`, justifyContent: 'center', marginTop: 12, rowGap: 4}}>
      {WEEK.map((d, i) => (
        <div key={i} style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#77715F'}}>{d}</div>
      ))}
      {days(offset, n).map((d, i) => {
        const hot = d === ring;
        return (
          <div key={i} style={{position: 'relative', height: 50, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: '50px', color: d === 0 ? 'transparent' : '#26241C'}}>
            {d === 0 ? '.' : d}
            {d === today ? <div style={{position: 'absolute', left: 3, top: 3, right: 3, bottom: 3, borderRadius: 25, border: '3px solid #26241C'}} /> : null}
            {hot ? <div style={{position: 'absolute', left: -2, top: 0, right: -2, bottom: 0, borderRadius: 26, border: `5px solid ${AMBER}`, background: `rgba(255,176,0,${0.25 * tint})`, opacity: tint}} /> : null}
          </div>
        );
      })}
    </div>
  </div>
);

const Calendar: React.FC<{T: number}> = ({T}) => {
  const tear = prog(T, TEAR_AT, TEAR_AT + 1.0, LEAVE);
  const lift = prog(T, TEAR_AT - 0.25, TEAR_AT + 0.25, ARRIVE);
  const ring = prog(T, RING_AT, RING_AT + 0.5, ARRIVE);
  const drift = 1 + 0.025 * prog(T, 0, B1_S);
  return (
    <div style={{position: 'absolute', left: CAL.x, top: CAL.y, width: CAL.w, height: CAL.h, transform: `scale(${drift})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', left: 0, top: -14, width: CAL.w, height: 14, background: '#3A3A37', borderRadius: 7}} />
      <Page month="DISEMBER" offset={2} n={31} ring={31} tint={ring} />
      {tear < 1 ? (
        <div style={{position: 'absolute', inset: 0, transformOrigin: '90% 0%', transform: `translate(${tear * 70}px, ${tear * 260}px) rotate(${-6 * lift - 26 * tear}deg)`, opacity: 1 - tear, filter: `drop-shadow(${3 + 8 * lift}px ${6 + 12 * lift}px ${6 + 8 * lift}px rgba(0,0,0,0.5))`}}>
          <Page month="NOVEMBER" offset={0} n={30} today={17} />
        </div>
      ) : null}
    </div>
  );
};

const MyKad: React.FC<{T: number}> = ({T}) => {
  const k = prog(T, 0.3, 0.9, ARRIVE);
  const slide = prog(T, SLIDE_AT, SLIDE_AT + 1.0, ARRIVE);
  const boxK = prog(T, SLIDE_AT - 0.8, SLIDE_AT - 0.3, ARRIVE);
  const yChip = 100; // chip rests on the lower part of the card
  const dy = slide * (BOX.y + 80 - (CARD.y + yChip));
  return (
    <>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 22, background: 'linear-gradient(135deg, #D9E4EE 0%, #B7C8D8 100%)', boxShadow: '0 14px 34px rgba(0,0,0,0.55)', opacity: k, transform: `rotate(${-2 + 2 * k}deg) translateY(${(1 - k) * 20}px)`}}>
        <div style={{position: 'absolute', left: 22, top: 22, width: 64, height: 50, borderRadius: 8, background: 'linear-gradient(135deg, #E9C766, #B98E24)'}} />
        <div style={{position: 'absolute', left: 102, top: 28, fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: '#1D3550'}}>MyKad</div>
        <div style={{position: 'absolute', right: 22, top: 26, width: 78, height: 94, borderRadius: 8, background: 'rgba(29,53,80,0.18)'}} />
        <div style={{position: 'absolute', left: 22, top: 74, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: '#1D3550'}}>ILUSTRASI</div>
      </div>
      <div style={{position: 'absolute', left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h, border: `3px dashed ${LBL}`, borderRadius: 14, opacity: boxK, background: 'rgba(5,5,5,0.5)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 8, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, lineHeight: 1.2, letterSpacing: 0, color: LBL}}>PROGRAM PERLINDUNGAN<br />SOSIAL LAIN</div>
      </div>
      <div style={{position: 'absolute', left: CARD.x + 25, top: CARD.y + yChip, width: CARD.w - 50, padding: '10px 14px', background: '#050505', border: `3px solid ${AMBER}`, borderRadius: 10, opacity: k, transform: `translateY(${dy}px)`, boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: AMBER, lineHeight: 1}}>KREDIT RM100</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 0, color: INK, marginTop: 4, lineHeight: 1.2}}>SARA UNTUK SEMUA<br />MASUK 9 FEB</div>
      </div>
    </>
  );
};

const CalBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, B1_S, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Calendar T={T} />
      <MyKad T={T} />
    </div>
  );
};

// ---------- beat 2: the real MOF FAQ sentence + the month-to-month path ----------
const FAQ_W = 836;
const FAQ_X = X0;
const FAQ_Y = 640;
const FAQ_S = FAQ_W / 1320; // crop x 170 to 1490, y 14 to 336 of the 1506 x 336 image
const FAQ_H = (336 - 14) * FAQ_S;
// Highlight rects over the J: paragraph, as fractions of the 1506 x 336 crop: [x0, x1, y0, y1]
const HL_A: [number, number, number, number][] = [
  [195, 1455, 158, 198],
  [195, 372, 200, 240],
];
const HL_B: [number, number, number, number][] = [
  [388, 1455, 200, 240],
  [195, 1455, 242, 282],
  [195, 1010, 284, 326],
];
const Highlight: React.FC<{rects: [number, number, number, number][]; k: number}> = ({rects, k}) => (
  <>
    {rects.map(([x0, x1, y0, y1], i) => (
      <div key={i} style={{position: 'absolute', left: `${(x0 / 1506) * 100}%`, width: `${((x1 - x0) / 1506) * 100 * k}%`, top: `${(y0 / 336) * 100}%`, height: `${((y1 - y0) / 336) * 100}%`, background: 'rgba(255,176,0,0.32)', borderBottom: `4px solid ${AMBER}`}} />
    ))}
  </>
);

const TILES = [
  {name: 'NOV', x: X0},
  {name: 'DIS', x: X0 + 300},
];
const TILE_Y = 920;
const TILE_W = 220;
const TILE_H = 164;
const OUT = {x: X0 + 600, w: 218}; // 2027 / the other programme

const FaqBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, B2_S, 0.4, 0.3);
  if (k <= 0) return null;
  const a = prog(T, 0.9, 1.7, ARRIVE) * (1 - prog(T, B2_A, B2_A + 0.3, LEAVE) * 0.0);
  const b = prog(T, B2_A + 0.5, B2_A + 1.4, ARRIVE);
  const hop1 = prog(T, 1.2, 2.4, ARRIVE); // chip carried NOV to DIS
  const hop2 = prog(T, B2_A + 0.9, B2_A + 2.1, ARRIVE); // DIS to the other programme
  const zoom = 1 + 0.02 * prog(T, 0, B2_S);
  const chipX = TILES[0].x + 12 + hop1 * (TILES[1].x - TILES[0].x) + hop2 * (OUT.x - TILES[1].x);
  const arrow = (x0: number, x1: number, on: number, col: string) => (
    <div style={{position: 'absolute', left: x0, top: TILE_Y + 34, width: (x1 - x0) * on, height: 4, background: col}} />
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: FAQ_X, top: FAQ_Y, width: FAQ_W, height: FAQ_H, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 12px 30px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: -170 * FAQ_S, top: -14 * FAQ_S, width: 1506 * FAQ_S, height: 336 * FAQ_S, transform: `scale(${zoom})`, transformOrigin: '50% 40%'}}>
          <Img src={staticFile('radar/sarakredit/sara_faq_baki.png')} style={{width: '100%', height: '100%', display: 'block'}} />
          <Highlight rects={HL_A} k={a} />
          <Highlight rects={HL_B} k={b} />
        </div>
      </div>
      {TILES.map((t) => (
        <div key={t.name} style={{position: 'absolute', left: t.x, top: TILE_Y, width: TILE_W, height: TILE_H, borderRadius: 14, border: `3px solid ${LBL}`, background: 'rgba(5,5,5,0.6)', fontFamily: SANS, fontWeight: 800, fontSize: 50, color: INK, textAlign: 'center', lineHeight: '70px'}}>{t.name}</div>
      ))}
      {arrow(TILES[0].x + TILE_W + 6, TILES[1].x - 6, hop1, AMBER)}
      {arrow(TILES[1].x + TILE_W + 6, OUT.x - 6, hop2, LBL)}
      <div style={{position: 'absolute', left: OUT.x, top: TILE_Y, width: OUT.w, height: TILE_H, borderRadius: 14, border: `3px dashed ${LBL}`, background: 'rgba(5,5,5,0.6)', opacity: prog(T, B2_A + 0.3, B2_A + 0.8, ARRIVE), textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 0, color: LBL, padding: '8px 6px 0', boxSizing: 'border-box', lineHeight: 1.2}}>
        PROGRAM LAIN<br />2027
      </div>
      <div style={{position: 'absolute', left: chipX, top: TILE_Y + 98, width: 196, padding: '4px 0', whiteSpace: 'nowrap', background: '#050505', border: `3px solid ${AMBER}`, borderRadius: 10, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: AMBER, textAlign: 'center', lineHeight: 1.1, opacity: prog(T, 0.9, 1.2, ARRIVE)}}>
        BAKI
      </div>
    </div>
  );
};

// ---------- beat 3: the real sara.gov.my status page, form only ----------
const PH = {x: X0, y: 640, w: 470, h: 310};
const BZ = 14;
const WIN = {w: PH.w - BZ * 2, h: PH.h - BZ * 2};
const SHOT = {w: 1040, h: 455, top: 118}; // sara_portal.png; the banner above y 118 is cropped out (it shows a sample card)
const FIT = WIN.w / SHOT.w;
const Phone: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.1, B3_S, 0.4, 0.3);
  if (k <= 0) return null;
  const push = 1;
  const float = -8 * prog(T, 0.5, B3_S - 0.4, ARRIVE); // a slow 8 px drift so the frame is never still
  const tags = prog(T, 2.2, 2.9, ARRIVE);
  const tags2 = prog(T, 3.8, 4.5, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, borderRadius: 46, background: '#0C0C0C', border: '3px solid #3A3A38', boxShadow: '0 24px 60px rgba(0,0,0,0.65)', transform: `translateY(${float}px)`}}>
        <div style={{position: 'absolute', left: BZ, top: BZ, width: WIN.w, height: WIN.h, borderRadius: 32, overflow: 'hidden', background: PAPER}}>
          <div style={{position: 'absolute', left: 14, right: 14, top: 14, height: 44, borderRadius: 22, background: '#fff', fontFamily: SANS, fontWeight: 600, fontSize: 26, color: '#26241C', lineHeight: '44px', textAlign: 'center'}}>Semakan Status SARA</div>
          <div style={{position: 'absolute', left: 0, top: 78, width: WIN.w, height: (SHOT.h - SHOT.top) * FIT * push, overflow: 'hidden'}}>
            <Img src={staticFile('radar/sarakredit/sara_portal.png')} style={{position: 'absolute', left: 0, top: -SHOT.top * FIT * push, width: WIN.w * push, display: 'block'}} />
          </div>
                  </div>
      </div>
      <div style={{position: 'absolute', left: 620, top: 660, width: 310, ...rise(tags)}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: AMBER}}>BOLEH BELI</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.1, color: INK, marginTop: 6}}>Termasuk barang sekolah, ubat di kaunter dan makanan sejuk beku.</div>
      </div>
      <div style={{position: 'absolute', left: 620, top: 840, width: 310, ...rise(tags2)}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: AMBER}}>MYKAD SENDIRI</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.1, color: INK, marginTop: 6}}>Wakil tak boleh guna bagi pihak awak.</div>
      </div>
      <div style={{...chipStyle, left: PH.x, top: PH.y + PH.h + 16, background: 'none', paddingLeft: 0, width: 780, lineHeight: 1.3}}>TANGKAP LAYAR: HALAMAN SEMAKAN STATUS, PAUTAN DARI SARA.GOV.MY. TIADA NOMBOR MYKAD DITAIP</div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
const Lines: React.FC<{T: number}> = ({T}) => {
  const C2 = B1_S;
  const C3 = B1_S + B2_A;
  const C4 = B1_S + B2_S;
  const items: [number, number, string, React.ReactNode][] = [
    [0.1, B1_S, 'GUNA SEBELUM 31 DIS', <>Baki SARA bulanan dan SARA untuk Semua {amber('tak dibawa')} ke tahun depan.</>],
    [C2 + 0.1, C3, 'SOALAN LAZIM KEMENTERIAN KEWANGAN, FEB 2026', <>Sebelum 31 Disember, baki SARA untuk Semua {amber('masih dibawa')} dari bulan ke bulan.</>],
    [C3 + 0.1, C4, 'SOALAN LAZIM KEMENTERIAN KEWANGAN, FEB 2026', <>Baki kredit RM100 yang tak digunakan akan pergi ke {amber('program perlindungan sosial lain.')}</>],
    [C4 + 0.1, HERO_S, 'APA AWAK BOLEH BUAT', <>Semak baki di {amber('sara.gov.my,')} aplikasi MyKasih atau resit kedai.</>],
  ];
  return (
    <>
      {items.map(([a, b, k, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  // line 1 rides the whole-Malaysia view, before the hero scrim
  const open = life(t, LINE1_AT, HERO_FROM, 0.4, 0.3);
  return (
    <>
      {open > 0 ? (
        <>
          <div style={{position: 'absolute', left: X0, top: 412, width: W0, ...rise(open, 10), opacity: open}}>
            <div style={{...kick, textShadow: '0 2px 8px #050505'}}>SELURUH NEGARA</div>
            <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>
              Lebih {amber('95%')} kredit SARA dah dibelanjakan. Kurang 5% belum digunakan.
            </div>
          </div>
        </>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
          <CalBeat T={T} />
          <FaqBeat T={T - B1_S} />
          <Phone T={T - B1_S - B2_S} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={MY_CHIP} />;

// the whole country lit amber as one (Peninsula, Sabah, Sarawak in one mask), dimmer under the hero scrim
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
// one slow straight push-in over the whole country (no turn: Malaysia stays upright, no zoom onto any one state)
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const sarakredit: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 167},
  label: {series: 'RADAR', topic: 'Bantuan'},
  coverCard: {
    layout: 'C',
    kicker: 'KATA TIMBALAN MENTERI KEWANGAN, 17 NOV',
    big: [{w: 'BAKI SARA'}, {w: 'TAMAT 31 DIS', s: 'a'}],
    bigSize: 150,
    sub: 'Lebih 95% kredit dah digunakan. Baki tak dibawa ke 2027.',
    hero: {kind: 'image', src: 'radar/sarakredit/cover_hero.jpg', w: 940, top: 1340},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'Kredit SARA awak', s: 'a'}],
    [{w: 'tamat 31 Disember.', s: 'b'}],
    [{w: 'Baki tak dibawa ke 2027.', s: 'b'}],
  ],
  brief: 'Kata Timbalan Menteri Kewangan, Dewan Rakyat.',
  pill: 'FMT',
  sources: ['freemalaysiatoday.com (17 Nov, Bernama)', 'Soalan Lazim SARA untuk Semua, Kementerian Kewangan (Feb 2026)', 'sara.gov.my'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'SARA'],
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
    credit: 'SUMBER: TIMBALAN MENTERI KEWANGAN DI DEWAN RAKYAT, VIA FMT (17 NOV). SOALAN LAZIM SARA UNTUK SEMUA, MOF (FEB 2026). TANGKAP LAYAR: HALAMAN SEMAKAN STATUS (MYKASIH), PAUTAN DARI SARA.GOV.MY. KALENDAR DAN MYKAD: ILUSTRASI PAKSI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.26}, // MALAYSIA chip lands
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + TEAR_AT, sfx: 'whoosh', vol: 0.26},
    {at: HERO_FROM + RING_AT, sfx: 'impact', vol: 0.24},
    {at: HERO_FROM + SLIDE_AT, sfx: 'blip', vol: 0.24},
    {at: HERO_FROM + B1_S, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + B1_S + 1.2, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM + B1_S + B2_A + 0.9, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM + B1_S + B2_S, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + B1_S + B2_S + 2.2, sfx: 'ping', vol: 0.2},
  ],
};

export const RadarSaraKredit = makeRadar(sarakredit);
