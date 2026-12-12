// RADAR roundup, for ~1-2 am Thu 12 Nov 2026: Najib's first day of house arrest, five places, one day (user: "dont spare the
// duration", so the 30 s RADAR length gate is waived on purpose for this one).
// 1 Langgak Duta: arrived home Tue 10 Nov 9.28 pm (The Star photo caption; NST via Malay Mail says 9.27), silver Proton X70, Prisons
//   Dept + police convoy (NST). Gazette P.U. (B) 456/2026, 6 Nov: No. 11 Jalan Langgak Duta, 4558.975 m2, "sebagai suatu penjara"
//   (s.3 Akta Penjara 1995, signed Saifuddin). Wed 11 Nov IGP Khalid Ismail: Prisons Dept responsible for security, Sentul police
//   inspect "from time to time", officers assigned until 23 Aug 2028 (FMT 22:35).
// 2 Court: Malaysian Bar judicial review filed Tue 10 Nov (FMT 20:14): quash the FTPB's 18 Sep proceedings; declare the steps to
//   implement it unlawful; bar new pardon applications until all cases disposed of and he publicly accepts responsibility and shows
//   remorse. Leave hearing Thu 12 Nov, Justice S Indra Nehru.
// 3 Dewan Rakyat: Saifuddin will answer the terms Thu 12 Nov (NST via Malay Mail). Conflict on family: Shafee 14 Oct "allowed to stay
//   with his family"; Nurulhidayah (Umno Wanita exco, Threads, via Harian Metro) 11 Nov: family can't live there, Rosmah at Pavilion.
// 4 Putrajaya: Loke at the MOT monthly assembly + Deepavali, Wed; successor not discussed, "di bawah bidang kuasa Perdana Menteri" (Kosmo).
// 5 Melaka (polls Sat 14 Nov): Loke, Ayer Keroh, Tue night: express views through the ballot box (Malay Mail citing FMT); Tok Mat,
//   Durian Tunggal, Wed: "Jangan dijadikan itu sebagai cara untuk berkempen." "Dia bukan dibebaskan. Rumah itu penjara yang telah
//   diwartakan." (FMT BM 18:45). End: split-flap "apa seterusnya" board, then the sign-off (user's pick, no question).
// Facts: research/radar_najibhari_facts.md. Photos: research/najibhari_assets_notes.md. Hero: split-flap. Night arrival, day after.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, WORLD} from './card';
import {Stamp} from './fxBold';
import {DiveSpec, divePatches, diveRelief, maskHl, statePatch, stateView} from './states';
import {FlapT, flapDone} from './flapT';
import DIVE from './najibduta/dive.json';

type LL = [number, number];
const DUTA: LL = [3.15997, 101.67196]; // Jalan Langgak Duta, street centre (OSM); the house itself is not pinned
const COURT: LL = [3.17775, 101.67036]; // Kompleks Mahkamah Kuala Lumpur (OSM)
const PARL: LL = [3.14993, 101.67901]; // Kompleks Bangunan Parlimen (OSM)
const MOT: LL = [2.9075, 101.6835]; // Jalan Tun Hussein, Putrajaya (OSM); MOT's tower is on this road, not pinned to the building
const AYER_KEROH: LL = [2.256, 102.2915]; // Ayer Keroh (OSM)
const DURIAN_TUNGGAL: LL = [2.3118, 102.2821]; // Durian Tunggal (OSM)
const TARGET: LL = [3.1689, 101.6712]; // the dive's target (najibduta/dive.json): court y ~450, Langgak Duta y ~822 at alt 19

const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: TARGET[0], lon: TARGET[1], alt: 19, tilt: 0, head: 0};
const COURT_VIEW = {lat: COURT[0] + 0.004, lon: COURT[1], alt: 13, tilt: 0, head: 0};
const PARL_VIEW = {lat: PARL[0] + 0.006, lon: PARL[1], alt: 13, tilt: 0, head: 0};
const PJ_VIEW = stateView('Putrajaya');
const MLK_VIEW = stateView('Melaka');

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const read = (extra: number, ...s: string[]) => Math.ceil((wordsOf(...s) / 3 + 0.6 + extra) * 10) / 10; // ≤ 3 words/s

// ---------- the words (every on-screen sentence lives here, so the timing counts them) ----------
const T = {
  arrive: ['Najib tiba di rumahnya, Jalan Langgak Duta, dari Penjara Kajang.', 'NAIK PROTON X70, DIIRING KONVOI PENJARA DAN POLIS'],
  warta: ['Rumah ini sudah diwartakan sebagai penjara.', 'Keluasan 4,558.975 meter persegi, kira-kira 1.1 ekar.', 'DIISYTIHAR MENTERI DALAM NEGERI, SEKSYEN 3 AKTA PENJARA 1995'],
  igp: ['Jabatan Penjara yang jaga keselamatan rumah ini.', 'Polis Sentul buat pemeriksaan dari semasa ke semasa.', 'BEBERAPA PEGAWAI POLIS DITUGASKAN BANTU HINGGA 23 OGOS 2028'],
  court: [
    'Badan Peguam fail semakan kehakiman untuk cabar tahanan rumah Najib.',
    'Batalkan prosiding Lembaga Pengampunan pada 18 September.',
    'Isytiharkan langkah melaksanakan tahanan rumah itu tidak sah.',
    'Najib tak boleh mohon pengampunan lagi selagi semua kesnya belum selesai dan dia belum menyesal secara terbuka.',
    'Mahkamah dengar permohonan ini Khamis, 12 November.',
  ],
  parl: [
    'Saifuddin kata dia akan jawab semua soalan tentang syarat tahanan rumah di Dewan Rakyat, Khamis.',
    'Boleh keluarga tinggal bersama Najib?',
    'Boleh, dia tinggal bersama keluarga.',
    'Tak boleh. Rosmah dijangka tinggal di Pavilion.',
    'BELUM ADA JAWAPAN RASMI KERAJAAN',
  ],
  pj: ['Sehari selepas letak jawatan, Loke hadir majlis Deepavali Kementerian Pengangkutan.', 'Siapa pengganti? Belum dibincang.', '"Perkara ini di bawah bidang kuasa Perdana Menteri."'],
  mlk: [
    'Loke ajak pengundi luahkan pandangan tentang tahanan rumah Najib melalui peti undi.',
    '"Jangan dijadikan itu sebagai cara untuk berkempen."',
    '"Dia bukan dibebaskan. Rumah itu penjara yang telah diwartakan."',
  ],
};

// ---------- timeline (story seconds) ----------
const DIVE_FROM = 2.85; // KL orbit seal 0.15 to 2.75 on the still whole-KL view (calm intro)
const LAND = DIVE_FROM + 2.4; // 139 km to 19 km, slow-camera floor 2.4 s
const ARR_AT = LAND + 2.35; // mission title card clears y 900-1060 first
const ARR_S = read(1.2, ...T.arrive); // + the clock flaps settling
const WAR_AT = ARR_AT + ARR_S;
const WAR_S = read(1.0, ...T.warta); // + the highlighter sweeps
const DAY_AT = WAR_AT + WAR_S; // Tuesday night turns to Wednesday
const DAY_S = 2.4;
const IGP_AT = DAY_AT + DAY_S;
const IGP_S = read(0.4, ...T.igp);
const MOVE_S = 2.6;
const CRT_MV = IGP_AT + IGP_S;
const PIN_HOLD = 1.4; // every pin ≥ 1.2 s fully shown on a still map (calm intro rule) before the scene covers it
const CRT_LAND = CRT_MV + MOVE_S;
const CRT_AT = CRT_LAND + PIN_HOLD;
const CRT_S = read(1.0, ...T.court);
const PRL_MV = CRT_AT + CRT_S;
const PRL_LAND = PRL_MV + MOVE_S;
const PRL_AT = PRL_LAND + PIN_HOLD;
const PRL_S = read(1.0, ...T.parl, 'PEGUAM SHAFEE, 14 OKT', 'NURULHIDAYAH, EXCO WANITA UMNO, RABU');
const PJ_MV = PRL_AT + PRL_S;
const PJ_LAND = PJ_MV + 2.8; // up and out to Putrajaya
const PJ_AT = PJ_LAND + 2.6; // Putrajaya seal on the still map first
const PJ_S = read(0.6, ...T.pj);
const MLK_MV = PJ_AT + PJ_S;
const MLK_LAND = MLK_MV + 3.6; // Putrajaya to Melaka, 86 km
const MLK_AT = MLK_LAND + 2.6; // Melaka seal on the still map first
const MLK_S = read(1.0, ...T.mlk, 'ANTHONY LOKE, AYER KEROH, SELASA MALAM', 'MOHAMAD HASAN, TIMBALAN PRESIDEN UMNO, RABU');

type Row = {when: string; what: string};
const BOARD: Row[] = [
  {when: 'KHAMIS 12 NOV', what: 'MAHKAMAH DENGAR BADAN PEGUAM'},
  {when: 'KHAMIS 12 NOV', what: 'SAIFUDDIN JAWAB DI DEWAN'},
  {when: 'SABTU 14 NOV', what: 'PENGUNDI MELAKA MENGUNDI'},
  {when: '23 OGOS 2028', what: 'TAHANAN RUMAH TAMAT'},
];
const BOARD_AT = MLK_AT + MLK_S;
const ROW_GAP = 0.9;
const BOARD_S = Math.max(read(0.4, 'NAJIB APA SETERUSNYA', ...BOARD.flatMap((r) => [r.when, r.what]), '652 HARI DARI 10 NOV 2026'), flapDone(BOARD[BOARD.length - 1].what, ROW_GAP * BOARD.length + 0.6) + 2.0);
const CARD_AT = BOARD_AT + BOARD_S;
const CARD_S = 4.2;
const DUR = Math.round((CARD_AT + CARD_S + 0.3) * 20) / 20;

// ---------- look ----------
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const chip: React.CSSProperties = {display: 'inline-block', padding: '4px 10px', background: 'rgba(5,5,5,0.82)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: '#DAD8D0'};
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />;
const Hl: React.FC<{k: number; x: number; y: number; w: number; h: number}> = ({k, x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w * k, height: h, background: 'rgba(255,176,0,0.42)', mixBlendMode: 'multiply'}} />
);

// Stop header: a split-flap row that flips in at each stop's start (the hero device, with the clock and the closing board).
type Stop = {text: string; from: number; to: number};
const STOPS: Stop[] = [
  {text: '1/5 LANGGAK DUTA', from: ARR_AT - 0.2, to: CRT_MV + 0.2},
  {text: '2/5 MAHKAMAH', from: CRT_MV, to: PRL_MV + 0.2},
  {text: '3/5 DEWAN RAKYAT', from: PRL_MV, to: PJ_MV + 0.2},
  {text: '4/5 PUTRAJAYA', from: PJ_MV, to: MLK_MV + 0.2},
  {text: '5/5 MELAKA', from: MLK_MV, to: BOARD_AT},
];
const StopFlap: React.FC<{t: number; s: Stop}> = ({t, s}) => {
  const k = life(t, s.from, s.to, 0.2, 0.25);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, top: 384, opacity: k}}>
      <FlapT text={s.text} t={t} at={s.from} w={26} h={40} color={AMBER} />
    </div>
  );
};

// ---------- 1a: arrival, Tuesday night ----------
const PH_W = W0;
const ArriveScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ARR_AT, WAR_AT);
  if (k <= 0) return null;
  const s = t - ARR_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 444, ...kick}}>SELASA 10 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 480}}>
        <FlapT text="9.28 MLM" t={t} at={ARR_AT + 0.1} w={70} h={108} stagger={0.07} color={INK} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 606, width: PH_W, height: 252, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', ...rise(prog(s, 0.8, 1.2, ARRIVE), 14)}}>
        <Img src={staticFile('radar/najibhari/arrive_1110.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% 45%', transform: `scale(${1.02 + 0.08 * prog(s, 0.8, ARR_S)})`, transformOrigin: '60% 45%'}} />
        <div style={{position: 'absolute', left: 10, top: 8, ...chip, fontSize: 20, color: LBL}}>GAMBAR: THE STAR</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 874, width: W0, ...said(42), ...rise(prog(s, 1.2, 1.6, ARRIVE), 10)}}>{T.arrive[0]}</div>
      <div style={{position: 'absolute', left: X0 - 10, top: 1000, ...chip, ...rise(prog(s, 3.4, 3.8, ARRIVE), 6)}}>{T.arrive[1]}</div>
    </div>
  );
};

// ---------- 1b: the gazette, P.U. (B) 456/2026 ----------
type StripSpec = {src: string; w: number; h: number; sc: number; hl: [number, number][]};
const S1: StripSpec = {src: 'radar/najibhari/warta_s1.jpg', w: 510, h: 55, sc: 1.4, hl: [[149, 500]]}; // "keluasan 4558.975 meter persegi"
const S2: StripSpec = {src: 'radar/najibhari/warta_s2.jpg', w: 420, h: 55, sc: 1.4, hl: []}; // "No. 11, Jalan Langgak Duta,"
const S3: StripSpec = {src: 'radar/najibhari/warta_s3.jpg', w: 350, h: 55, sc: 1.6, hl: [[11, 340]]}; // "sebagai suatu penjara"
const Strip: React.FC<{strip: StripSpec; k: number; top: number; show: number}> = ({strip, k, top, show}) => (
  <div style={{position: 'absolute', left: 22, top, width: strip.w * strip.sc, height: strip.h * strip.sc, ...rise(show, 8)}}>
    <Img src={staticFile(strip.src)} style={{width: '100%', height: '100%'}} />
    {strip.hl.map(([a, b]) => <Hl key={a} k={k} x={a * strip.sc} y={3} w={(b - a) * strip.sc} h={strip.h * strip.sc - 6} />)}
  </div>
);
const WartaScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WAR_AT, DAY_AT);
  if (k <= 0) return null;
  const s = t - WAR_AT;
  const zoom = 1 + 0.04 * prog(s, 0, WAR_S, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 444, ...kick}}>WARTA KERAJAAN, JUMAAT 6 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: W0, height: 340, background: PAPER.bg, boxShadow: '0 16px 34px rgba(0,0,0,0.55)', transform: `rotate(-0.6deg) scale(${zoom})`, ...rise(prog(s, 0.1, 0.5, ARRIVE), 16)}}>
        <div style={{position: 'absolute', left: 22, top: 14, fontFamily: MONO, fontWeight: 800, fontSize: 20, color: PAPER.ink, letterSpacing: 1}}>P.U. (B) 456/2026 · BERTARIKH 6 NOVEMBER 2026</div>
        <Strip strip={S1} k={prog(s, 0.7, 1.4, CAMERA)} top={52} show={prog(s, 0.3, 0.6, ARRIVE)} />
        <Strip strip={S2} k={0} top={136} show={prog(s, 0.5, 0.8, ARRIVE)} />
        <Strip strip={S3} k={prog(s, 1.7, 2.4, CAMERA)} top={220} show={prog(s, 1.3, 1.6, ARRIVE)} />
        <div style={{position: 'absolute', left: 22, right: 22, bottom: 10, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: PAPER.ink, opacity: 0.75 * prog(s, 2.6, 3.0)}}>{T.warta[2]}</div>
      </div>
      <div style={{position: 'absolute', left: X0 - 8, top: 834, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: LBL, opacity: prog(s, 0.5, 0.8)}}>SUMBER: JABATAN PEGUAM NEGARA (LOM.AGC.GOV.MY)</div>
      <div style={{position: 'absolute', left: X0, top: 868, width: W0, ...said(44), ...rise(prog(s, 1.0, 1.4, ARRIVE), 10)}}>{T.warta[0]}</div>
      <div style={{position: 'absolute', left: X0, top: 990, width: W0, ...said(36), ...rise(prog(s, 2.6, 3.0, ARRIVE), 10)}}>
        Keluasan <span style={{color: AMBER}}>4,558.975 meter persegi</span>, kira-kira 1.1 ekar.
      </div>
    </div>
  );
};

// ---------- night turns to Wednesday ----------
const DayScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DAY_AT, IGP_AT, 0.25, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, top: 600, opacity: k}}>
      <div style={{...kick, marginBottom: 14}}>KEESOKAN HARINYA</div>
      <FlapT text="RABU 11 NOV" t={t} at={DAY_AT + 0.15} w={62} h={96} stagger={0.06} color={AMBER} />
    </div>
  );
};

// ---------- 1c: the IGP on security, Wednesday ----------
const IgpScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, IGP_AT, CRT_MV);
  if (k <= 0) return null;
  const s = t - IGP_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 460, width: W0, ...kick, ...rise(prog(s, 0.05, 0.35, ARRIVE), 6)}}>KETUA POLIS NEGARA KHALID ISMAIL, RABU</div>
      <div style={{position: 'absolute', left: X0, top: 500, width: W0, ...said(54), ...rise(prog(s, 0.3, 0.7, ARRIVE), 12)}}>
        <span style={{color: AMBER}}>Jabatan Penjara</span> yang jaga keselamatan rumah ini.
      </div>
      <div style={{position: 'absolute', left: X0, top: 700, width: W0, ...said(42), ...rise(prog(s, 2.2, 2.6, ARRIVE), 10)}}>{T.igp[1]}</div>
      <div style={{position: 'absolute', left: X0 - 10, top: 860, ...chip, ...rise(prog(s, 4.4, 4.8, ARRIVE), 6)}}>{T.igp[2]}</div>
    </div>
  );
};

// ---------- 2: the Bar's judicial review ----------
const ASKS = [T.court[1], T.court[2], T.court[3]];
const CourtScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CRT_AT, PRL_MV);
  if (k <= 0) return null;
  const s = t - CRT_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 444, width: W0, ...kick}}>BADAN PEGUAM MALAYSIA, FAIL SELASA 10 NOV</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: W0, ...said(44), ...rise(prog(s, 0.2, 0.6, ARRIVE), 10)}}>
        Badan Peguam fail <span style={{color: AMBER}}>semakan kehakiman</span> untuk cabar tahanan rumah Najib.
      </div>
      <div style={{position: 'absolute', left: X0, top: 606, ...kick, color: INK, opacity: prog(s, 3.4, 3.7)}}>MEREKA MINTA MAHKAMAH:</div>
      {ASKS.map((a, i) => {
        const at = 3.6 + i * 2.6;
        return (
          <div key={a} style={{position: 'absolute', left: X0, top: 646 + i * 96, width: W0, display: 'flex', gap: 16, ...rise(prog(s, at, at + 0.4, ARRIVE), 10)}}>
            <div style={{flex: '0 0 44px', height: 44, background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{...said(i === 2 ? 30 : 34), lineHeight: 1.15}}>{a}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0 - 10, top: 960, ...rise(prog(s, 11.0, 11.4, ARRIVE), 6)}}>
        <div style={{...chip, background: AMBER, color: '#050505', fontSize: 26, fontWeight: 800}}>KHAMIS 12 NOV: MAHKAMAH DENGAR PERMOHONAN INI</div>
      </div>
    </div>
  );
};

// ---------- 3: the terms, and two answers to one question ----------
const Claim: React.FC<{who: string; text: string; k: number; x: number; hot?: boolean}> = ({who, text, k, x, hot}) => (
  <div style={{position: 'absolute', left: x, top: 720, width: 380, padding: '14px 16px', background: 'rgba(5,5,5,0.86)', border: `2px solid ${hot ? AMBER : LBL}`, ...rise(k, 12)}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: hot ? AMBER : LBL, letterSpacing: 1}}>{who}</div>
    <div style={{...said(34), marginTop: 8}}>{text}</div>
  </div>
);
const ParlScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PRL_AT, PJ_MV);
  if (k <= 0) return null;
  const s = t - PRL_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 444, width: W0, ...kick}}>MENTERI DALAM NEGERI SAIFUDDIN NASUTION, RABU</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: W0, ...said(40), ...rise(prog(s, 0.2, 0.6, ARRIVE), 10)}}>
        Saifuddin kata dia akan jawab semua soalan tentang syarat tahanan rumah di <span style={{color: AMBER}}>Dewan Rakyat, Khamis.</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: 652, width: W0, ...said(38, AMBER), ...rise(prog(s, 5.0, 5.4, ARRIVE), 8)}}>{T.parl[1]}</div>
      <Claim who="PEGUAM SHAFEE, 14 OKT" text={T.parl[2]} k={prog(s, 6.4, 6.8, ARRIVE)} x={X0} />
      <Claim who="NURULHIDAYAH, EXCO WANITA UMNO, RABU" text={T.parl[3]} k={prog(s, 8.4, 8.8, ARRIVE)} x={X0 + 410} hot />
      <div style={{position: 'absolute', left: X0 - 10, top: 1000, ...rise(prog(s, 11.2, 11.6, ARRIVE), 6)}}>
        <div style={{...chip, fontSize: 24, color: INK, border: `2px dashed ${LBL}`}}>{T.parl[4]}</div>
      </div>
    </div>
  );
};

// ---------- 4: Loke the day after ----------
const PjScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PJ_AT, MLK_MV);
  if (k <= 0) return null;
  const s = t - PJ_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 444, width: W0, ...kick}}>ANTHONY LOKE, PUTRAJAYA, RABU</div>
      <div style={{position: 'absolute', left: X0, top: 480, width: W0, height: 300, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`, ...rise(prog(s, 0.1, 0.5, ARRIVE), 14)}}>
        <Img src={staticFile('radar/najibhari/loke_1111_event.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 35%', transform: `scale(${1.05 + 0.1 * prog(s, 0.1, PJ_S)})`, transformOrigin: '28% 40%'}} />
        <div style={{position: 'absolute', left: 10, top: 8, ...chip, fontSize: 20, color: LBL}}>GAMBAR: MALAY MAIL</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 800, width: W0, ...said(38), ...rise(prog(s, 0.6, 1.0, ARRIVE), 10)}}>{T.pj[0]}</div>
      <div style={{position: 'absolute', left: X0, top: 930, width: W0, ...said(34, AMBER), ...rise(prog(s, 4.6, 5.0, ARRIVE), 8)}}>{T.pj[1]}</div>
      <div style={{position: 'absolute', left: X0, top: 978, width: W0, ...said(30), ...rise(prog(s, 5.8, 6.2, ARRIVE), 8)}}>{T.pj[2]}</div>
    </div>
  );
};

// ---------- 5: Melaka votes Saturday ----------
const Quote: React.FC<{who: string; lines: string[]; k: number; top: number; photo?: string; credit?: string}> = ({who, lines, k, top, photo, credit}) => (
  <div style={{position: 'absolute', left: X0, top, width: W0, display: 'flex', gap: 18, padding: '14px 16px', background: 'rgba(5,5,5,0.86)', borderLeft: `6px solid ${AMBER}`, ...rise(k, 12)}}>
    {photo ? (
      <div style={{flex: '0 0 120px', height: 150, overflow: 'hidden', position: 'relative'}}>
        <Img src={staticFile(photo)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%', filter: 'grayscale(1)'}} />
      </div>
    ) : null}
    <div style={{flex: 1}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: LBL, letterSpacing: 1}}>{who}</div>
      {lines.map((l) => <div key={l} style={{...said(32), marginTop: 8}}>{l}</div>)}
      {credit ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: LBL, marginTop: 8}}>{credit}</div> : null}
    </div>
  </div>
);
const MlkScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MLK_AT, BOARD_AT);
  if (k <= 0) return null;
  const s = t - MLK_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 444, width: W0, ...kick, color: INK}}>PRN MELAKA. PENGUNDI MENGUNDI SABTU, 14 NOV</div>
      <Quote who="ANTHONY LOKE, AYER KEROH, SELASA MALAM" lines={[T.mlk[0]]} k={prog(s, 0.3, 0.7, ARRIVE)} top={490} />
      <Quote who="MOHAMAD HASAN, TIMBALAN PRESIDEN UMNO, RABU" lines={[T.mlk[1], T.mlk[2]]} k={prog(s, 4.4, 4.8, ARRIVE)} top={680} photo="radar/najibhari/tokmat_1111.jpg" credit="GAMBAR FAIL: BERNAMA" />
    </div>
  );
};

// ---------- close: the split-flap board of what comes next ----------
const BoardScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BOARD_AT, CARD_AT + 0.2, 0.3, 0.35);
  if (k <= 0) return null;
  const s = t - BOARD_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, right: 64, top: 466, height: 620, background: 'rgba(10,10,9,0.94)', border: '2px solid #2a2925', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', left: 96, top: 494}}>
        <FlapT text="NAJIB: APA SETERUSNYA" t={t} at={BOARD_AT + 0.1} w={32} h={50} color={AMBER} />
      </div>
      {BOARD.map((r, i) => {
        const at = BOARD_AT + 0.6 + i * ROW_GAP;
        return (
          <div key={r.what} style={{position: 'absolute', left: 96, top: 586 + i * 108}}>
            <FlapT text={r.when} t={t} at={at} w={22} h={34} color={LBL} />
            <div style={{height: 6}} />
            <FlapT text={r.what} t={t} at={at + 0.15} w={26} h={42} color={INK} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 96, top: 1028, ...chip, background: AMBER, color: '#050505', fontWeight: 800, fontSize: 24, opacity: prog(s, 5.6, 6.0)}}>652 HARI DARI 10 NOV 2026, KIRAAN PAKSI</div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const scenes: [number, number][] = [[ARR_AT, DAY_AT], [IGP_AT, CRT_MV], [CRT_AT, PRL_MV], [PRL_AT, PJ_MV], [PJ_AT, MLK_MV], [MLK_AT, BOARD_AT]];
  const scrim = Math.max(...scenes.map(([a, b]) => life(t, a, b)), 0.45 * life(t, DAY_AT, IGP_AT));
  return (
    <>
      <Scrim k={scrim} />
      {STOPS.map((s) => <StopFlap key={s.text} t={t} s={s} />)}
      <ArriveScene t={t} />
      <WartaScene t={t} />
      <DayScene t={t} />
      <IgpScene t={t} />
      <CourtScene t={t} />
      <ParlScene t={t} />
      <PjScene t={t} />
      <MlkScene t={t} />
      <BoardScene t={t} />
    </>
  );
};

// ---------- sign-off card (user, 12 Nov: no question, like the RADAR DUNIA roundup) ----------
const SignCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="BERITA NAJIB" tag="11 NOV" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, right: 64, top: 220, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.08, opacity: prog(t, 0.2, 0.6, ARRIVE)}}>
      Lima tempat, satu hari.
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, top: 300, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.15, opacity: prog(t, 0.6, 1.0, ARRIVE)}}>
      Langgak Duta, mahkamah, Dewan Rakyat, Putrajaya dan Melaka.
    </div>
    <Stamp text="SELESAI" k={prog(t, 1.4, 1.85, STAMP)} size={72} rot={-6} style={{left: 200, top: 560}} />
  </div>
);

// ---------- map ----------
const DIVE_P = divePatches(DIVE as DiveSpec);
const PATCHES = [{...DIVE_P[0], lights: 'states/kuala_lumpur_lights.jpg'}, ...DIVE_P.slice(1)];
const PEN = {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105, 7.2] as [number, number, number, number]};
const SEL = statePatch('Selangor');
const NS = statePatch('Negeri Sembilan');
const MLK = statePatch('Melaka');
const PJY = statePatch('Putrajaya');
const night = (t: number) => 1 - prog(t, DAY_AT + 0.1, DAY_AT + 1.9, CAMERA);
const klLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const lit = 0.75;

export const najibhari: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 138},
  label: {series: 'RADAR', topic: 'Najib'},
  coverCard: {
    layout: 'A',
    kicker: 'SELASA 10 NOV, 9.28 MALAM',
    big: [{w: 'NAJIB:', s: 'a'}, {w: 'HARI PERTAMA DI RUMAH', s: 'b'}],
    sub: 'Lima tempat, satu hari: Langgak Duta, mahkamah, Dewan Rakyat, Putrajaya, Melaka.',
    hero: {kind: 'image', src: 'radar/najibhari/cover_top.jpg', w: 1080, top: 470},
  },
  dur: DUR,
  date: '11//NOV//2026',
  tag: 'NAJIB HARI INI',
  headSize: 50,
  head: [
    [{w: 'Hari pertama Najib di rumah:', s: 'a'}],
    [{w: 'mahkamah, Dewan Rakyat,', s: 'b'}],
    [{w: 'Putrajaya dan Melaka.', s: 'b'}],
  ],
  brief: 'Badan Peguam cabar, Saifuddin jawab Khamis, Melaka mengundi Sabtu.',
  pill: 'LIMA TEMPAT, SATU HARI',
  sources: [
    'thestar.com.my (10 Nov, 9.53 mlm)',
    'lom.agc.gov.my (P.U. (B) 456/2026)',
    'freemalaysiatoday.com (11 Nov)',
    'malaymail.com (11 Nov)',
    'kosmo.com.my (11 Nov)',
  ],
  barcode: ['PAKSI\\RADAR', '11.11.2026', 'KUALA LUMPUR, PUTRAJAYA, MELAKA'],
  patches: [WORLD, PEN, SEL, NS, MLK, ...PATCHES, PJY],
  relief: diveRelief(DIVE as DiveSpec),
  night,
  hl: {
    ...maskHl(PATCHES, klLit),
    [PJY.maskA as string]: (t) => lit * life(t, PJ_LAND - 0.6, MLK_MV + 1.0, 0.8, 0.8),
    [MLK.maskA as string]: (t) => lit * prog(t, MLK_LAND - 0.8, MLK_LAND + 0.4, ARRIVE),
  },
  mission: {tone: 'full', target: DUTA, land: LAND, place: 'JALAN LANGGAK DUTA', region: 'KUALA LUMPUR', time: 'SELASA 10 NOV, 9.28 MALAM'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ARR_AT, ...LANDED},
    {t: DAY_AT, ...LANDED, lat: LANDED.lat - 0.002, alt: 18},
    {t: CRT_MV, ...LANDED, lat: LANDED.lat - 0.003, alt: 17},
    {t: CRT_LAND, ...COURT_VIEW},
    {t: CRT_AT, ...COURT_VIEW}, // still under the pin
    {t: PRL_MV, ...COURT_VIEW, lat: COURT_VIEW.lat - 0.002, alt: 12},
    {t: PRL_LAND, ...PARL_VIEW},
    {t: PRL_AT, ...PARL_VIEW}, // still under the pin
    {t: PJ_MV, ...PARL_VIEW, lat: PARL_VIEW.lat - 0.002, alt: 12},
    {t: PJ_LAND, ...PJ_VIEW},
    {t: PJ_AT, ...PJ_VIEW}, // still under the seal and pin
    {t: MLK_MV, ...PJ_VIEW, lat: PJ_VIEW.lat - 0.01, alt: PJ_VIEW.alt * 0.94},
    {t: MLK_LAND, ...MLK_VIEW},
    {t: MLK_AT, ...MLK_VIEW}, // still under the seal and pins
    {t: BOARD_AT, ...MLK_VIEW, lat: MLK_VIEW.lat - 0.02, alt: MLK_VIEW.alt * 0.95},
    {t: DUR, ...MLK_VIEW, lat: MLK_VIEW.lat - 0.04, alt: MLK_VIEW.alt * 0.88},
  ],
  seals: [
    {place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'orbit', tag: 'HARI PERTAMA TAHANAN RUMAH'},
    {place: 'Putrajaya', from: PJ_LAND, to: PJ_AT + 0.1},
    {place: 'Melaka', from: MLK_LAND, to: MLK_AT + 0.1, lat: 2.3, lon: 102.45, size: 220}, // Jasin side, clear of the two pins
  ],
  badges: [],
  pins: [
    {lat: DUTA[0], lon: DUTA[1], from: LAND - 0.2, to: ARR_AT + 0.2, label: 'Jalan Langgak Duta', sub: 'TIBA 9.28 MALAM', side: 'left'},
    {lat: COURT[0], lon: COURT[1], from: CRT_MV, to: CRT_AT + 0.3, label: 'Kompleks Mahkamah KL', sub: 'BADAN PEGUAM', side: 'left'},
    {lat: PARL[0], lon: PARL[1], from: PRL_MV, to: PRL_AT + 0.3, label: 'Parlimen', sub: 'JAWAPAN KHAMIS', side: 'left'},
    {lat: MOT[0], lon: MOT[1], from: PJ_MV, to: PJ_AT + 0.2, label: 'Putrajaya', sub: 'KEMENTERIAN PENGANGKUTAN', side: 'left'},
    {lat: AYER_KEROH[0], lon: AYER_KEROH[1], from: MLK_MV - 0.1, to: MLK_AT + 0.2, label: 'Ayer Keroh', sub: 'LOKE', side: 'left'},
    {lat: DURIAN_TUNGGAL[0], lon: DURIAN_TUNGGAL[1], from: MLK_MV + 0.2, to: MLK_AT + 0.2, label: 'Durian Tunggal', sub: 'TOK MAT', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: 0.3},
      {name: 'TAMAN DUTA', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: DUTA, km: 3, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  top: Top,
  card: {
    from: CARD_AT,
    to: CARD_AT + CARD_S,
    credit: 'SUMBER: THE STAR (10 NOV), NST, FMT, MALAY MAIL, KOSMO, HARIAN METRO (11 NOV), WARTA P.U. (B) 456/2026. GAMBAR: THE STAR, MALAY MAIL, BERNAMA (FAIL). LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR. LAMPU MALAM: NASA (VIIRS BLACK MARBLE)',
    Body: SignCard,
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.5, sfx: 'ping', vol: 0.26},
    {at: ARR_AT + 0.1, sfx: 'type', vol: 0.24},
    {at: ARR_AT + 0.8, sfx: 'cut', vol: 0.26},
    {at: WAR_AT + 0.1, sfx: 'cut', vol: 0.26},
    {at: WAR_AT + 0.7, sfx: 'scan', vol: 0.22},
    {at: WAR_AT + 1.6, sfx: 'scan', vol: 0.22},
    {at: DAY_AT + 0.15, sfx: 'type', vol: 0.26},
    {at: DAY_AT + 0.9, sfx: 'hit', vol: 0.28},
    {at: IGP_AT + 0.1, sfx: 'cut', vol: 0.24},
    ...STOPS.slice(1).map((s) => ({at: s.from + 0.05, sfx: 'type', vol: 0.22})),
    {at: CRT_MV + 0.1, sfx: 'whoosh', vol: 0.28},
    ...[0, 1, 2].map((i) => ({at: CRT_AT + 3.6 + i * 2.6, sfx: 'tick', vol: 0.24})),
    {at: CRT_AT + 11.0, sfx: 'hit', vol: 0.3},
    {at: PRL_MV + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: PRL_AT + 6.4, sfx: 'tick', vol: 0.24},
    {at: PRL_AT + 8.4, sfx: 'tick', vol: 0.24},
    {at: PJ_MV + 0.1, sfx: 'dive', vol: 0.3},
    {at: PJ_LAND, sfx: 'ping', vol: 0.26},
    {at: PJ_AT + 0.1, sfx: 'cut', vol: 0.24},
    {at: MLK_MV + 0.1, sfx: 'dive', vol: 0.32},
    {at: MLK_LAND, sfx: 'ping', vol: 0.26},
    {at: MLK_AT + 0.3, sfx: 'cut', vol: 0.24},
    {at: MLK_AT + 4.4, sfx: 'tick', vol: 0.24},
    {at: BOARD_AT + 0.1, sfx: 'type', vol: 0.28},
    ...BOARD.map((_, i) => ({at: BOARD_AT + 0.6 + i * ROW_GAP, sfx: 'type', vol: 0.2})),
    ...cardCues(CARD_AT, CARD_AT + CARD_S),
    {at: CARD_AT + 1.45, sfx: 'impact', vol: 0.45},
  ],
};

export const RadarNajibHari = makeRadar(najibhari);
