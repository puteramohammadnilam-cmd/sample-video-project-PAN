// RADAR, 6 Nov 2026: UMNO paid Najib's RM50 juta SRC fine at the KL High Court; the court issued its order; Najib left Kajang
// Prison at about 2.37 pm; Anthony Loke said his resignation takes effect once Najib reaches home; the AGC asked for the house
// arrest to be put on hold, because the pardon can be read two ways; by night a vehicle believed to carry Najib went back to
// Kajang. Facts: research/radar_najibrumah_facts.md (status: radar_najib_status.md).
// Opening: ORBIT reveal (whole Malaysia), Selangor then Kuala Lumpur in their colours, calm dive to Kajang Prison and Langgak
// Duta, 23 km apart. Hero: decision fork, the AGC's two readings. Cover C (layout B mis-places map marks).
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {FPS} from '../../lib/theme';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './najibrumah/dive.json';

type LL = [number, number];
const PRISON: LL = [3.0066, 101.8143]; // Kompleks Penjara Kajang (OSM)
const HOME: LL = [3.16, 101.672]; // Langgak Duta, Taman Duta (OSM street centre; the house itself is not pinned)
const TARGET: LL = [3.083, 101.743];
const SEL = stateView('Selangor');
const LANDED = {lat: 3.075, lon: TARGET[1], alt: 140, tilt: 0, head: 0}; // both pins between the date and the mission title
const ZOOM: [number, number] = [2.8, 5.8];
const SEAL_SEL: [number, number] = [5.9, 8.5];
const SEAL_KL: [number, number] = [8.6, 11.2];
const DIVE_FROM = 11.3;
const LAND = DIVE_FROM + 2.6;

// Scene lengths: words / 3 + 0.6 at least, counted over every line of the scene.
const LOG_AT = LAND + 2.4; // mission rule: y 900 to 1060 stays free until land + 2.3
const LOG_S = 12.6; // 36 words
const FORK_AT = LOG_AT + LOG_S;
const FORK_S = 13.0; // 38 words
const SAID_AT = FORK_AT + FORK_S;
const SAID_S = 17.6; // Loke's 7.65 s on camera with 17 words, then 22 words
const SUM_FROM = SAID_AT + SAID_S;

const ASK = 'Siapa patut dedahkan jumlah kutipan dana Najib?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Denda RM50 juta dibayar UMNO, dana ditutup.', src: 'UMNO, PEGUAM NAJIB, AGC'}],
  unknown: ['Jumlah akhir kutipan dana (terakhir didedah: RM9.25 juta, 27 Sep)', 'Tafsiran AGC mana yang terpakai'],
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
const W0 = 818;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const KICK_Y = 456;
const BODY_Y = 500;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;

// ---------- 1. the day on a time rail ----------
const LOG: {at: number; time: string; text: string; live?: boolean}[] = [
  {at: 0.6, time: 'PAGI', text: 'UMNO bayar denda RM50 juta. Kemudian mahkamah keluarkan perintah, kata peguam Najib.'},
  {at: 3.6, time: 'PETANG', text: 'Najib dibawa keluar Kajang ke klinik gigi, kata Loke.'},
  {at: 6.4, time: 'PETANG', text: 'AGC minta tahanan rumah ditangguh sementara.'},
  {at: 8.8, time: 'MALAM', text: 'Kenderaan dipercayai bawa Najib balik ke Kajang, lapor Malay Mail.', live: true},
];
const ROW = 118;
const LogScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LOG_AT, FORK_AT);
  if (k <= 0) return null;
  const s = t - LOG_AT;
  const rail = prog(s, 0.4, LOG[LOG.length - 1].at + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>JUMAAT, 6 NOV</div>
      <div style={{position: 'absolute', left: X0 + 9, top: BODY_Y + 14, width: 4, height: (LOG.length - 1) * ROW * rail, background: AMBER, opacity: 0.6}} />
      {LOG.map((e, i) => {
        const on = prog(s, e.at, e.at + 0.4, ARRIVE);
        const pulse = e.live ? 0.5 + 0.5 * Math.cos((s - e.at) * 5) : 1;
        return (
          <div key={e.time + i} style={{position: 'absolute', left: X0, top: BODY_Y + i * ROW, width: W0, display: 'flex', gap: 26, ...rise(on, 10)}}>
            <div style={{width: 22, height: 22, borderRadius: 11, marginTop: 6, flexShrink: 0, background: e.live ? AMBER : INK, opacity: pulse, boxShadow: e.live ? `0 0 0 6px rgba(255,176,0,${0.25 * pulse})` : 'none'}} />
            <div>
              <div style={{...kick, fontSize: 22, color: AMBER, marginBottom: 2}}>{e.time}</div>
              <div style={{...said(34)}}>{e.text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 2. hero: the AGC's two readings of the pardon, as a fork (AGC statement via Malay Mail, FMT, Sinar, Kosmo) ----------
const READS: {head: string; line: string; end: string}[] = [
  {head: 'TAFSIRAN 1', line: 'Bayaran itu selesaikan bahagian denda saja.', end: 'Hukuman penjara jalan terus sampai 23 Ogos 2028, di rumah.'},
  {head: 'TAFSIRAN 2', line: 'Bayaran itu buat pengampunan berkuat kuasa penuh.', end: 'Seluruh hukuman kes SRC dianggap selesai.'},
];
const BOX_W = 392;
const NODE_Y = BODY_Y + 10;
const SPLIT_Y = NODE_Y + 150;
const ForkScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, FORK_AT, SAID_AT);
  if (k <= 0) return null;
  const s = t - FORK_AT;
  const node = prog(s, 0.4, 0.7, STAMP);
  const branch = prog(s, 1.4, 2.4, ARRIVE);
  const cx = W0 / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>AGC: PENGAMPUNAN BOLEH DITAFSIR 2 CARA</div>
      <div style={{position: 'absolute', left: X0 + cx - 230, top: NODE_Y, width: 460, padding: '14px 0', textAlign: 'center', background: AMBER, color: '#050505', ...said(38, '#050505'), opacity: node, transform: `scale(${1.2 - 0.2 * node})`}}>Denda RM50 juta dibayar</div>
      <svg width={W0} height={SPLIT_Y - NODE_Y} style={{position: 'absolute', left: X0, top: NODE_Y + 70, overflow: 'visible'}}>
        {[BOX_W / 2, W0 - BOX_W / 2].map((x, i) => (
          <path key={i} d={`M${cx} 0 V 34 H ${x} V ${SPLIT_Y - NODE_Y - 70}`} fill="none" stroke={AMBER} strokeWidth={4} pathLength={1} strokeDasharray={`${branch} 1`} />
        ))}
      </svg>
      {READS.map((r, i) => {
        const on = prog(s, 2.4 + i * 2.6, 2.8 + i * 2.6, ARRIVE);
        const end = prog(s, 3.6 + i * 2.6, 4.0 + i * 2.6, ARRIVE);
        return (
          <div key={r.head} style={{position: 'absolute', left: X0 + i * (W0 - BOX_W), top: SPLIT_Y, width: BOX_W, border: `3px solid ${i ? AMBER : INK}`, padding: '16px 18px', boxSizing: 'border-box', background: 'rgba(5,5,5,0.6)', ...rise(on, 12)}}>
            <div style={{...kick, fontSize: 24, color: i ? AMBER : INK, marginBottom: 8}}>{r.head}</div>
            <div style={{...said(30)}}>{r.line}</div>
            <div style={{...said(30, i ? AMBER : INK), marginTop: 14, opacity: end}}>{r.end}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: SPLIT_Y + 330, width: W0, ...said(34), ...rise(prog(s, 9.2, 9.6, ARRIVE), 10)}}>
        AGC kata penangguhan bukan untuk pertikai titah Agong. Status tahanan Najib kekal sementara.
      </div>
    </div>
  );
};

// ---------- 3. what the people involved said: Loke on camera (KiniTV, 6 Nov), then Anwar and UMNO ----------
// Whisper passes disagree ("selepas"/"lepas", "sempurna"/Sinar's "serta-merta"): the line under the clip is a plain attributed
// statement, not a quote.
const CLIP_IN = 0.5;
const CLIP_LEN = 7.65;
const CLIP_H = 460;
const QUOTE_AT = CLIP_IN + CLIP_LEN + 0.6;
const QUOTES: {at: number; who: string; line: string}[] = [
  {at: QUOTE_AT - 0.1, who: 'ANWAR IBRAHIM, TENTANG UMNO BAYAR DENDA', line: '“Pandangan peribadi, saya tidak setuju…”'},
  {at: QUOTE_AT + 2.5, who: 'ASYRAF WAJDI, SETIAUSAHA AGUNG UMNO', line: '“Apa keperluan untuk menangguhkan lagi pelaksanaan tahanan rumah setelah pembayaran denda disempurnakan?”'},
];
const SaidScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SAID_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - SAID_AT;
  const clip = prog(s, CLIP_IN, CLIP_IN + 0.45, ARRIVE) * (1 - prog(s, QUOTE_AT - 0.4, QUOTE_AT, LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.1, 0.4, ARRIVE) * (1 - prog(s, QUOTE_AT - 0.4, QUOTE_AT, LEAVE))}}>LOKE HANTAR SURAT LETAK JAWATAN, 28 SEP</div>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, QUOTE_AT - 0.2, QUOTE_AT + 0.2, ARRIVE)}}>KATA MEREKA, 6 NOV</div>
      {clip > 0 ? (
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, opacity: clip}}>
          <div style={{position: 'relative', width: W0, height: CLIP_H, overflow: 'hidden', background: '#000'}}>
            <Sequence from={Math.round((SAID_AT + CLIP_IN) * FPS)} durationInFrames={Math.round(CLIP_LEN * FPS)} layout="none">
              <OffthreadVideo src={staticFile('radar/najibrumah/loke.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%'}} />
            </Sequence>
            <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'stretch'}}>
              <span style={{width: 8, background: AMBER}} />
              <span style={{...kick, fontSize: 24, color: INK, background: 'rgba(5,5,5,0.88)', padding: '8px 16px'}}>ANTHONY LOKE, MENTERI PENGANGKUTAN</span>
            </div>
          </div>
          <div style={{...said(36), marginTop: 16, ...rise(prog(s, CLIP_IN + 0.6, CLIP_IN + 1.0, ARRIVE), 8)}}>
            Letak jawatannya berkuat kuasa sebaik Najib sampai ke rumah, kata Loke.
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0}}>
        {QUOTES.map((q) => (
          <div key={q.who} style={{borderLeft: `8px solid ${LBL}`, paddingLeft: 24, marginBottom: 40, ...rise(prog(s, q.at, q.at + 0.4, ARRIVE), 12)}}>
            <div style={{...kick, fontSize: 22, color: LBL, marginBottom: 8}}>{q.who}</div>
            <div style={{...said(40)}}>{q.line}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, LOG_AT, SUM_FROM)} />
    <LogScene t={t} />
    <ForkScene t={t} />
    <SaidScene t={t} />
  </>
);
const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={ZOOM[0]} />;

const selLit = (t: number) => 0.4 * prog(t, SEAL_SEL[1] - 0.4, SEAL_SEL[1] + 0.4, ARRIVE) * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));

export const najibrumah: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 121},
  label: {series: 'RADAR', topic: 'Najib'},
  coverCard: {
    layout: 'C',
    kicker: 'DENDA NAJIB, JUMAAT 6 NOV',
    big: [{w: 'RM50 JUTA', s: 'a'}, {w: 'DIBAYAR', s: 'b'}],
    sub: 'AGC minta tahanan rumah Najib ditangguh sementara.',
    hero: {kind: 'map', pose: SEL, hl: {'states/selangor_mask.png': 0.6, pen_show: 1, sel_show: 1}, marks: [{lat: PRISON[0], lon: PRISON[1], label: 'Penjara Kajang', side: 'left'}, {lat: HOME[0], lon: HOME[1], label: 'Langgak Duta', side: 'right'}]},
  },
  dur: DUR,
  date: '06//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'UMNO bayar denda RM50 juta,', s: 'b'}],
    [{w: 'AGC minta tahanan rumah', s: 'a'}],
    [{w: 'Najib ditangguh dulu.', s: 'b'}],
  ],
  brief: 'Najib dipercayai dibawa balik ke Penjara Kajang pada malamnya, lapor Malay Mail.',
  pill: 'MALAY MAIL',
  sources: ['malaymail.com (6 Nov)', 'sinarharian.com.my (6 Nov), kenyataan AGC', 'freemalaysiatoday.com (6 Nov)'],
  barcode: ['PAKSI\\RADAR', '06.11.2026', 'KAJANG'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA}, {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105.0, 7.2], show: 'pen_show'}, {...STATE_PATCH, show: 'sel_show'}, ...DEEP],
  relief: diveRelief(DIVE as DiveSpec),
  hl: {
    ...maskHl(PATCHES, selLit),
    pen_show: (t) => prog(t, 4.6, 4.8, ARRIVE),
    sel_show: (t) => prog(t, SEAL_SEL[0], SEAL_SEL[0] + 0.5, ARRIVE),
  },
  mission: {tone: 'full', target: TARGET, land: LAND, area: 'PENJARA KAJANG DAN LANGGAK DUTA', place: 'KAJANG, LANGGAK DUTA', region: 'SELANGOR, KL', time: 'JUMAAT, 6 NOV'},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: ZOOM[0], ...MY_VIEW},
    {t: ZOOM[1], ...SEL},
    {t: DIVE_FROM, ...SEL},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: LOG_AT, ...LANDED},
    {t: DUR, ...LANDED, alt: LANDED.alt * 0.85},
  ],
  seals: [
    {place: 'Selangor', from: SEAL_SEL[0], to: SEAL_SEL[1], style: 'orbit', tag: 'PENJARA KAJANG'},
    {place: 'Kuala Lumpur', from: SEAL_KL[0], to: SEAL_KL[1], style: 'orbit', tag: 'RUMAH NAJIB, LANGGAK DUTA'},
  ],
  badges: [],
  pins: [
    {lat: PRISON[0], lon: PRISON[1], from: LAND - 0.2, to: LOG_AT + 0.2, label: 'Penjara Kajang', sub: 'DIBAWA KELUAR PETANG', side: 'left'},
    {lat: HOME[0], lon: HOME[1], from: LAND, to: LOG_AT + 0.2, label: 'Langgak Duta', sub: 'RUMAH NAJIB', side: 'right'},
  ],
  locator: {
    ladder: [
      {name: 'MALAYSIA', at: 0.3},
      {name: 'SELANGOR', at: ZOOM[0] + 1.2},
      {name: 'KUALA LUMPUR', at: SEAL_KL[0] + 0.4},
    ],
    anchors: [],
    box: {at: TARGET, km: 30, from: ZOOM[0] + 0.2, to: LAND + 0.4},
    until: LOG_AT,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: MALAY MAIL, SINAR HARIAN, KOSMO (KENYATAAN AGC), FMT, BERNAMA, 6 NOV; THE STAR, 27 SEP. VIDEO LOKE: KINITV (MALAYSIAKINI). LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: ZOOM[0] + 0.1, sfx: 'whoosh', vol: 0.35},
    {at: SEAL_SEL[0] + 0.2, sfx: 'ping', vol: 0.36},
    {at: SEAL_KL[0] + 0.2, sfx: 'ping', vol: 0.34},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...LOG.map((e) => ({at: LOG_AT + e.at, sfx: 'tick', vol: 0.3})),
    {at: FORK_AT + 0.4, sfx: 'impact', vol: 0.42},
    {at: FORK_AT + 1.4, sfx: 'type', vol: 0.26},
    ...READS.map((_, i) => ({at: FORK_AT + 2.4 + i * 2.6, sfx: 'tick', vol: 0.3})),
    ...QUOTES.map((q) => ({at: SAID_AT + q.at, sfx: 'tick', vol: 0.3})),
  ],
};

export const RadarNajibRumah = makeRadar(najibrumah);
