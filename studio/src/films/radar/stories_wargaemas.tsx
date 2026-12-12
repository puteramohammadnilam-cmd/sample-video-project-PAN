// RADAR, 5 Nov 2026: a man in his 60s in Seremban, believed beaten to death; three relatives held, Section 302, no charge. Police learnt of it from a TikTok video. No frame of that video, no
// family names, no neighbourhood. Then the older-persons act: promised "dalam waktu terdekat" in 2018, still not tabled. Facts: research/radar_wargaemas_facts.md.
// Whole-Negeri Sembilan opening, calm dive to Seremban town at 25 km, nothing pointed at. Hero: calendar rail 2018 to 2026 to scale. Empty ink wheelchair, labelled. Summary: known. Cover A. Kit: stealth.
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {FPS} from '../../lib/theme';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ChairCanvas, chairPose} from './wargaemas/Wheelchair';
import DIVE from './wargaemas/dive.json';

type LL = [number, number];
const SEREMBAN: LL = [2.7245, 101.9397]; // town centre, not the family's home
const OPEN = stateView('Negeri Sembilan');
const LANDED = {lat: SEREMBAN[0], lon: SEREMBAN[1], alt: 25, tilt: 30, head: 0};
const DIVE_FROM = 3.2;
const LAND = DIVE_FROM + 3.0; // diveRule: 593 km to 25 km is 24x, needs 2.4 s; the slow-camera rule wants more

// Scene lengths: at most 3 words a second, counted over every line of the scene.
const FACT_AT = LAND + 1.6; // the head plus brief (19 words) get 7.8 s
const FACT_S = 10.8; // 32 words
const RAIL_AT = FACT_AT + FACT_S;
const RAIL_S = 12.2; // 36 words
const CLIP_AT = RAIL_AT + RAIL_S;
const CLIP_S = 12.4; // the minister's 8.7 s, then 8 words
const HELP_AT = CLIP_AT + CLIP_S;
const HELP_S = 6.8; // 20 words
const SUM_FROM = HELP_AT + HELP_S;

const ASK = 'Bila patut RUU Warga Emas dibentang?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Tiga ahli keluarga ditahan bantu siasatan.', src: 'POLIS NEGERI SEMBILAN, 5 NOV'}],
  unknown: ['Punca sebenar kematian', 'Tarikh RUU Warga Emas dibentang'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color});
const KICK_Y = 456;
const BODY_Y = 494;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.88), rgba(5,5,5,0))', opacity: prog(t, LAND, LAND + 0.6, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- 1. what police say, beside an empty chair ----------
const CHAIR_H = 200;
const FACTS: [string, number][] = [
  ['Ada laporan video TikTok tunjuk warga emas itu didera.', 0.7],
  ['Seorang lelaki dan 2 wanita, umur 28 hingga 34, ditahan bantu siasatan.', 4.0],
  ['Getah paip dan kerusi roda, dipercayai berkaitan, dirampas.', 7.3],
];
const FactScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FACT_AT, RAIL_AT);
  if (k <= 0) return null;
  const s = t - FACT_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KATA POLIS NEGERI SEMBILAN, 5 NOV</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: CHAIR_H, overflow: 'hidden', opacity: prog(s, 0.1, 0.5, ARRIVE)}}>
        <ChairCanvas pose={chairPose(prog(s, 0, FACT_S, CAMERA))} width={W0} height={CHAIR_H} />
        <span style={{position: 'absolute', right: 0, top: 0, ...kick, fontSize: 22}}>ILUSTRASI</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + CHAIR_H + 12, width: W0}}>
        {FACTS.map(([line, at]) => (
          <div key={line} style={{...said(35), fontWeight: 700, lineHeight: 1.08, marginBottom: 7, textWrap: 'balance', ...rise(prog(s, at, at + 0.4, ARRIVE), 10)}}>{line}</div>
        ))}
      </div>
    </div>
  );
};

// ---------- 2. the older-persons act: every promise on one rail, drawn to scale ----------
const RAIL_T0 = Date.parse('2018-12-15');
const RAIL_T1 = Date.parse('2026-11-05');
const xOf = (d: string) => ((Date.parse(d) - RAIL_T0) / (RAIL_T1 - RAIL_T0)) * W0;
const PROMISES: {d: string; when: string; text: string; at: number; hot?: boolean}[] = [
  {d: '2018-12-15', when: 'DIS 2018', text: 'TPM: akan digubal “dalam waktu yang terdekat”.', at: 0.8},
  {d: '2023-03-15', when: 'MAC 2023', text: 'Timbalan menteri: dijangka dibentang 2024.', at: 3.4},
  {d: '2025-06-30', when: 'JUN 2025', text: 'Menteri: draf awal siap, dijangka dibentang 2026.', at: 5.4},
  {d: '2026-06-06', when: 'JUN 2026', text: 'Menteri harap dibentang sidang September hingga Disember.', at: 8.0},
  {d: '2026-10-07', when: 'OKT 2026', text: 'Di Dewan Rakyat, menteri kata:', at: 10.4, hot: true},
];
const RAIL_Y = BODY_Y + 40;
const RailScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RAIL_AT, CLIP_AT);
  if (k <= 0) return null;
  const s = t - RAIL_AT;
  const fill = prog(s, 0.5, 10.6, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>TERPISAH DARIPADA KES INI: RUU WARGA EMAS</div>
      <div style={{position: 'absolute', left: X0, top: RAIL_Y, width: W0, height: 8, background: '#3A3936'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: AMBER}} />
        {PROMISES.map((p) => (
          <div key={p.d} style={{position: 'absolute', left: xOf(p.d) - 7, top: -8, width: 14, height: 24, background: p.hot ? AMBER : INK, opacity: prog(s, p.at - 0.1, p.at + 0.15, ARRIVE)}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: RAIL_Y + 28, width: W0, display: 'flex', justifyContent: 'space-between', ...kick, fontSize: 22}}>
        <span>2018</span>
        <span>HARI INI</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: RAIL_Y + 72, width: W0}}>
        {PROMISES.map((p) => (
          <div key={p.d} style={{display: 'flex', gap: 16, alignItems: 'baseline', marginBottom: 10, ...rise(prog(s, p.at, p.at + 0.4, ARRIVE), 10)}}>
            <span style={{...kick, fontSize: 24, color: p.hot ? AMBER : INK, width: 132, flexShrink: 0}}>{p.when}</span>
            <span style={{...said(36, p.hot ? AMBER : INK), fontWeight: 700, lineHeight: 1.08, textWrap: 'balance'}}>{p.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- 3. the minister's own answer, 7 Oct: Parlimen feed via KiniTV i_RwKLd0FLk 3:01 to 3:09, wording checked against Hansard DR 7.10.2026 p.1 and 2 ----------
const PHOTO_H = 392;
const CLIP_IN = 0.3;
const CLIP_SPEECH = 8.68;
const CLIP_LEN = 12.1; // clip.mp4: 8.68 s of speech, then its last frame held
type Said = [string, number];
const SAID: Said[] = [['“KPWKM', 0.05], ['kini', 1.02], ['berada', 1.3], ['dalam', 1.72], ['fasa', 2.02], ['akhir', 2.28], ['untuk', 2.72], ['memuktamadkan', 3.18], ['penggubalan', 4.1], ['rang', 4.78], ['undang-undang', 5.5], ['berkaitan', 6.74], ['perlindungan', 7.42], ['warga', 8.02], ['emas...”', 8.32]];
const HOT = new Set(['fasa', 'akhir']);
const ClipScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLIP_AT, HELP_AT);
  if (k <= 0) return null;
  const s = t - CLIP_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE)}}>TERPISAH DARIPADA KES INI: DEWAN RAKYAT, 7 OKT</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: PHOTO_H, overflow: 'hidden', clipPath: `inset(0 ${(1 - prog(s, CLIP_IN, CLIP_IN + 0.45, ARRIVE)) * 100}% 0 0)`, background: '#000'}}>
        <Sequence from={Math.round((CLIP_AT + CLIP_IN) * FPS)} durationInFrames={Math.round(CLIP_LEN * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/wargaemas/clip.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'stretch', ...rise(prog(s, 0.5, 0.9, ARRIVE), 8)}}>
          <span style={{width: 8, background: AMBER}} />
          <span style={{...kick, fontSize: 24, color: INK, background: 'rgba(5,5,5,0.88)', padding: '8px 16px'}}>NANCY SHUKRI, MENTERI PEMBANGUNAN WANITA</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + PHOTO_H + 10, width: W0, ...said(38), fontWeight: 700, lineHeight: 1.08}}>
        {SAID.map(([w, at], i) => (
          <span key={w} style={{opacity: prog(s, CLIP_IN + at - 0.04, CLIP_IN + at + 0.12, ARRIVE), color: HOT.has(w) ? AMBER : INK}}>{w}{i === SAID.length - 1 ? '' : ' '}</span>
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + PHOTO_H + 146, width: W0, ...said(38, AMBER), lineHeight: 1.08, textWrap: 'balance', ...rise(prog(s, CLIP_IN + CLIP_SPEECH, CLIP_IN + CLIP_SPEECH + 0.4, ARRIVE), 10)}}>Menteri tak beri tarikh. Sidang ini dijadual tamat 8 Disember.</div>
    </div>
  );
};

// ---------- 4. what protects older people today, and who to call ----------
const HelpScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HELP_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - HELP_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KATA MENTERI, 7 OKT</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(42), fontWeight: 700, lineHeight: 1.1, textWrap: 'balance', ...rise(prog(s, 0.3, 0.7, ARRIVE), 10)}}>Warga emas kekal dilindungi undang-undang sedia ada.</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 132, ...kick, ...rise(prog(s, 2.7, 3.1, ARRIVE), 10)}}>NAMPAK WARGA EMAS DIDERA?</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 176, width: W0, display: 'flex', gap: 52, ...rise(prog(s, 2.7, 3.1, ARRIVE), 10)}}>
        <div>
          <div style={{...kick, fontSize: 24}}>TALIAN KASIH</div>
          <div style={{...said(92, AMBER), letterSpacing: 0}}>15999</div>
        </div>
        <div>
          <div style={{...kick, fontSize: 24}}>POLIS</div>
          <div style={{...said(92), letterSpacing: 0}}>999</div>
        </div>
      </div>
    </div>
  );
};

// One scrim across all three scenes, so the map doesn't flash bright in the gap between them.
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, FACT_AT, SUM_FROM)} />
    <FactScene t={t} />
    <RailScene t={t} />
    <ClipScene t={t} />
    <HelpScene t={t} />
  </>
);

export const wargaemas: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 117},
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'A',
    kicker: 'SEREMBAN, VIDEO DI TIKTOK',
    big: [{w: 'WARGA EMAS', s: 'b'}, {w: 'DIPERCAYAI DIDERA', s: 'a'}],
    bigSize: 104,
    sub: '3 ahli keluarga ditahan bantu siasatan. Kes disiasat di bawah Seksyen 302, kesalahan bunuh.',
    hero: {kind: 'image', src: 'radar/wargaemas/cover_chair.png', w: 1080, top: 290},
  },
  dur: DUR,
  date: '05//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Warga emas 60-an di Seremban', s: 'b'}],
    [{w: 'dipercayai dipukul sampai mati.', s: 'a'}],
    [{w: 'Tiga ahli keluarga ditahan bantu siasatan.', s: 'b'}],
  ],
  brief: 'Kes disiasat di bawah Seksyen 302, kesalahan bunuh. Polis minta jangan spekulasi.',
  pill: 'BERNAMA',
  sources: ['thestar.com.my, Bernama (5 Nov)', 'freemalaysiatoday.com, Bernama (5 Nov)', 'parlimen.gov.my, Hansard (7 Okt) dan takwim', 'youtube.com, KiniTV, suapan Parlimen (7 Okt)', 'sinarharian.com.my, Bernama (15 Dis 2018, 15 Mac 2023)', 'berita.rtm.gov.my (30 Jun 2025)', 'sarawaktribune.com (6 Jun 2026)'],
  barcode: ['PAKSI\\RADAR', '05.11.2026', 'NEGERI SEMBILAN'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: SEREMBAN, land: LAND, area: 'BANDAR SEREMBAN', place: 'SEREMBAN', region: 'NEGERI SEMBILAN', time: 'POLIS SEDANG SIASAT'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: FACT_AT, ...LANDED},
    ...orbit(LANDED, FACT_AT, DUR, 60),
  ],
  seals: [{place: 'Negeri Sembilan', from: 0.15, to: 2.75, style: 'seal', lat: 3.4, lon: 102.2, size: 170}],
  badges: [],
  pins: [{lat: SEREMBAN[0], lon: SEREMBAN[1], from: 1.0, to: DIVE_FROM, label: 'Seremban', sub: 'LOKASI TEPAT TAK DITUNJUK', side: 'right'}],
  locator: {
    ladder: [
      {name: 'NEGERI SEMBILAN', at: DIVE_FROM + 0.4},
      {name: 'SEREMBAN', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    until: FACT_AT,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, THE STAR, HANSARD, SINAR HARIAN, RTM, SARAWAK TRIBUNE. KLIP: PARLIMEN MALAYSIA, KINITV. KERUSI RODA: ILUSTRASI. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 1.0, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...FACTS.map(([, at]) => ({at: FACT_AT + at, sfx: 'tick', vol: 0.3})),
    {at: RAIL_AT + 0.5, sfx: 'whoosh', vol: 0.3},
    ...PROMISES.map((p) => ({at: RAIL_AT + p.at, sfx: 'tick', vol: 0.3})),
    {at: CLIP_AT + CLIP_IN + CLIP_SPEECH, sfx: 'impact', vol: 0.45},
    {at: HELP_AT + 0.4, sfx: 'paper_slide', vol: 0.3},
    {at: HELP_AT + 2.7, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarWargaEmas = makeRadar(wargaemas);
