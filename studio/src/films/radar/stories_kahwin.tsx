// RADAR v2, 3 Nov 2026 (after double check): KPKM-6 puts the average minimum wedding spend needed at RM27,332, up from RM20,047 a
// decade earlier (Nancy Shukri at PERKKS26). Facts: research/radar_kahwin_facts.md. The catch, PAKSI's own math on the SAME decade
// (v1 mixed in the 2025 wage): 22 months of minimum pay before, 18 in the survey, 16 at today's wage, yet money is still among the
// main reasons people give. No site, so no dive or mission layer; the map only opens with the seal and sits behind the scrims.
// Hero device: 3D diorama, pay slips stacking in time order in front of a real pelamin photo, from 2.9 s (one diorama in the last 5).
// Cover B (the post before was A). Hero SFX: tally. Full sentences, casual Malay with natural English (user, 3 Nov 2026).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {SLIPS, SLIP_GAP, SlipsCanvas, StackKey, slipsOn, slipsPose, slipsProj, stackTop} from './kahwin/Slips3D';

const MY = {lat: 1.8, lon: 109, alt: 8400, tilt: 0, head: 0}; // Peninsula and Borneo above the text block
const PENINSULA = {lat: 3.2, lon: 104.8, alt: 7400, tilt: 0, head: 0};
const BORNEO = {lat: 2.6, lon: 112.4, alt: 7400, tilt: 0, head: 0};

const PEL_AT = 2.9; // the seal has had its still map
const RISE: [number, number] = [PEL_AT + 0.3, 6.5];
const SAY: {at: number; to: number; text: string}[] = [
  {at: 6.6, to: 11.8, text: 'Sepuluh tahun sebelum kajian ni, gaji minimum di Semenanjung RM900, jadi kena kumpul 22 bulan.'},
  {at: 11.9, to: 15.8, text: 'Masa kajian ni, gaji minimum RM1,500, jadi kena kumpul 18 bulan.'},
  {at: 15.9, to: 20.4, text: 'Dalam sepuluh tahun tu, kos kahwin naik 36%, tapi gaji minimum naik\u00A067%.'},
  {at: 20.5, to: 24.8, text: 'Sekarang gaji minimum RM1,700, jadi kena kumpul lebih 16 bulan gaji\u00A0penuh.'},
];
const STACK_AT: Record<StackKey, number> = {then: SAY[0].at + 0.3, study: SAY[1].at + 0.3, now: SAY[3].at + 0.3};
const HERO_TO = SAY[3].to;
const WHY: [number, number] = [HERO_TO, HERO_TO + 7.4]; // 21 words
const QUOTE: [number, number] = [WHY[1], WHY[1] + 4.5]; // 12 words
const SUM_FROM = QUOTE[1];

const ASK = 'Siapa patut tanggung kos kahwin ni?';
// a panel, not the known board: what the ministry says is next, and what no report has shown
const NEXT: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'Apa jadi lepas ni?',
  rows: [
    {k: 'KABINET', v: 'Kertas Kabinet pasal kajian ni akan dibentang.'},
    {k: 'BELUM TAHU', v: 'Breakdown RM27,332 tak keluar lagi dalam berita.'},
  ],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(NEXT, ASK), 7.6) * 10) / 10;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- a real pelamin, then months of minimum pay, slip by slip ----------
const LABELS: Record<StackKey, {when: string; pay: string}> = {
  then: {when: '10 TAHUN SEBELUM', pay: 'Gaji RM900'},
  study: {when: 'MASA KAJIAN', pay: 'Gaji RM1,500'},
  now: {when: 'SEKARANG', pay: 'Gaji RM1,700'},
};
const StackLabel: React.FC<{x: number; y: number; n: number; which: StackKey}> = ({x, y, n, which}) => (
  <div style={{position: 'absolute', left: x - 135, top: y - 148, width: 270, textAlign: 'center', background: 'rgba(5,5,5,0.82)', padding: '4px 0 8px'}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>{LABELS[which].when}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.05, letterSpacing: -1, color: which === 'now' ? AMBER : INK}}>{n} bulan</div>
    <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.1, color: INK}}>{LABELS[which].pay}</div>
  </div>
);
const PHOTO_FADE = 'linear-gradient(to bottom, transparent 0%, black 9%, black 84%, transparent 100%)';
const Hero: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PEL_AT, HERO_TO, 0.6);
  if (k <= 0) return null;
  const pose = slipsPose(t, PEL_AT, HERO_TO);
  const proj = slipsProj(pose);
  const rise = life(t, RISE[0], RISE[1]);
  const dim = 1 - 0.55 * prog(t, SAY[0].at - 0.4, SAY[0].at + 0.4);
  const shown = (['then', 'study', 'now'] as StackKey[]).map((w) => ({w, n: slipsOn(t, STACK_AT[w], SLIP_GAP, SLIPS[w])}));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.9)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, height: 700, overflow: 'hidden', opacity: dim, maskImage: PHOTO_FADE, WebkitMaskImage: PHOTO_FADE}}>
          <Img src={staticFile('radar/kahwin/pelamin.jpg')} style={{position: 'absolute', left: -110, top: -190, width: 1300, transform: `scale(${1.02 + 0.08 * prog(t, PEL_AT, HERO_TO)})`}} />
        </div>
        <SlipsCanvas pose={pose} t={t} at={STACK_AT} span={[PEL_AT, HERO_TO]} />
        {shown.map(({w, n}) => {
          const p = proj(stackTop(w, Math.max(1, n)));
          return n > 0 ? <StackLabel key={w} x={p.x} y={p.y} n={n} which={w} /> : null;
        })}
        {rise > 0 ? (
          <div style={{position: 'absolute', left: 64, top: 398, width: 776, padding: '10px 18px 14px 48px', background: 'rgba(5,5,5,0.74)', fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.06, letterSpacing: -1, color: INK, opacity: rise, transform: `translateY(${(1 - rise) * 8}px)`}}>
            Dalam sepuluh tahun, naik <span style={{color: AMBER}}>RM7,285</span>.
          </div>
        ) : null}
        {SAY.map((s) => {
          const a = life(t, s.at, s.to, 0.3, 0.25);
          return a > 0 ? (
            <div key={s.at} style={{position: 'absolute', left: 64, top: 392, width: 776, padding: '8px 18px 12px 48px', background: 'rgba(5,5,5,0.74)', fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.14, color: INK, opacity: a, transform: `translateY(${(1 - a) * 8}px)`}}>
              {s.text}
            </div>
          ) : null;
        })}
        <div style={{position: 'absolute', left: 112, top: 1014, fontFamily: SANS, fontWeight: 600, fontSize: 28, color: INK, opacity: prog(t, SAY[0].at, SAY[0].at + 0.4, ARRIVE)}}>Setiap keping ialah sebulan gaji minimum, ikut kiraan PAKSI.</div>
        <div style={{position: 'absolute', left: 112, top: 1016, padding: '2px 10px', background: 'rgba(5,5,5,0.74)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK, opacity: 1 - prog(t, SAY[0].at - 0.3, SAY[0].at)}}>FOTO HIASAN</div>
      </div>
    </>
  );
};

// ---------- why single, bars to scale ----------
const PCT_W = 14; // px per percentage point
const ROWS: {pct: number; text: string; hot?: boolean}[] = [
  {pct: 50.6, text: 'kata belum jumpa calon yang sesuai.'},
  {pct: 47.2, text: 'kata sebab duit.', hot: true},
];
const Why: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHY[0], WHY[1]);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: 480, width: 818, opacity: k}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.07, color: INK}}>Tapi duit masih antara sebab utama orang bujang belum kahwin.</div>
        <div style={{marginTop: 22}}>
          {ROWS.map((r, i) => {
            const at = WHY[0] + 3.2 + i * 2.3;
            const on = prog(t, at, at + 0.8, ARRIVE);
            const col = r.hot ? AMBER : INK;
            return (
              <div key={r.pct} style={{marginBottom: 14, opacity: prog(t, at, at + 0.25, ARRIVE)}}>
                <div style={{height: 22, width: r.pct * PCT_W * on, background: col}} />
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1, letterSpacing: -2, color: col, marginTop: 6}}>{r.pct}%</div>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.12, color: INK, marginTop: 2}}>{r.text}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

// ---------- the minister's own words ----------
const Quote: React.FC<{t: number}> = ({t}) => {
  const k = life(t, QUOTE[0], QUOTE[1]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 110, top: 600, display: 'flex', gap: 24, opacity: k, background: 'rgba(5,5,5,0.92)', padding: 20, transform: `translateY(${(1 - k) * 14}px)`}}>
      <div style={{flex: '0 0 270px'}}>
        <div style={{width: 270, height: 320, overflow: 'hidden'}}>
          {/* zoomed in far enough to crop the agency watermark off the photo; the credit stays below it */}
          <Img src={staticFile('radar/kahwin/nancy.jpg')} style={{width: 270, height: 320, objectFit: 'cover', objectPosition: '48% 30%', display: 'block', transformOrigin: '50% 35%', transform: `scale(${1.32 + 0.04 * prog(t, QUOTE[0], QUOTE[1])})`}} />
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 4}}>FOTO: BERNAMA</div>
      </div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.14, color: INK}}>Menteri Nancy Shukri kata hari ini:</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: -0.5, color: INK, marginTop: 16}}>
          {'"Oleh itu, '}
          <span style={{color: AMBER}}>kemahiran pengurusan kewangan</span>
          {' perlu diperkukuhkan."'}
        </div>
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Hero t={t} />
    <Why t={t} />
    <Quote t={t} />
  </>
);

export const kahwin: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  label: {series: 'RADAR', topic: 'KELUARGA'},
  coverCard: {
    layout: 'B',
    kicker: 'KAJIAN KELUARGA, 3 NOV',
    big: [{w: 'RM27,332', s: 'a'}],
    bigSize: 186,
    sub: 'Kos kahwin minimum sekarang, naik RM7,285 dalam 10 tahun',
    hero: {kind: 'image', src: 'radar/kahwin/pelamin.jpg', w: 1240, top: 690},
  },
  dur: DUR,
  date: '03//NOV//2026',
  tag: 'TERKINI',
  headSize: 66,
  head: [
    [{w: 'Nak kahwin sekarang,', s: 'b'}],
    [{w: 'budget minimum', s: 'b'}, {w: 'RM27,332', s: 'a'}],
  ],
  brief: 'Itu purata belanja minimum yang diperlukan ikut kajian LPPKN, naik dari RM20,047 sepuluh tahun lepas.',
  pill: 'BH',
  sources: ['bharian.com.my (3 Nov)', 'bernama.com (3 Nov)', 'thestar.com.my (3 Nov)'],
  barcode: ['PAKSI\\RADAR', '03.11.2026', 'KUALA LUMPUR'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {
    'seasia_malaysia.png': (t) => 0.8 * prog(t, 0.2, 1.0, ARRIVE),
  },
  // long sine moves under every beat, so the map behind the scrims never sits still
  cam: [
    {t: 0, ...MY},
    {t: PEL_AT, ...MY},
    {t: 9, ...PENINSULA},
    {t: 17, ...BORNEO},
    {t: WHY[0], ...PENINSULA},
    {t: SUM_FROM, ...BORNEO},
    {t: DUR, ...MY, alt: 7400},
  ],
  seals: [{place: 'Malaysia', from: 0.15, to: 2.75, style: 'fill', lat: 3.9, lon: 102.3, size: 150}],
  badges: [],
  pins: [],
  top: Top,
  summary: {
    beats: [{...NEXT, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERITA HARIAN, BERNAMA, THE STAR (3 NOV). BULAN GAJI: KIRAAN PAKSI, GAJI KASAR. FOTO: BERNAMA. FOTO HIASAN PELAMIN: SHAHNAZSHAHIZAN, CC BY-SA 3.0',
  },
  cues: [
    {at: RISE[0] + 0.2, sfx: 'counter_roll', vol: 0.3},
    {at: STACK_AT.then, sfx: 'tally', vol: 0.36},
    {at: STACK_AT.then + 1.9, sfx: 'tally', vol: 0.36},
    {at: STACK_AT.study, sfx: 'tally', vol: 0.36},
    {at: STACK_AT.study + 1.5, sfx: 'tally', vol: 0.36},
    {at: SAY[2].at + 0.1, sfx: 'ping', vol: 0.26},
    {at: STACK_AT.now, sfx: 'tally', vol: 0.38},
    {at: STACK_AT.now + 1.3, sfx: 'tally', vol: 0.38},
    {at: WHY[0] + 3.2, sfx: 'blip', vol: 0.3},
    {at: WHY[0] + 5.5, sfx: 'blip', vol: 0.3},
    {at: QUOTE[0] + 0.1, sfx: 'ping', vol: 0.24},
  ],
};

export const RadarKahwin = makeRadar(kahwin);
