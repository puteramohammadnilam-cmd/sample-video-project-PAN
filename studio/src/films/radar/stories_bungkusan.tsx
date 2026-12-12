import React from 'react';
import {C} from '../../lib/theme';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, decode, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {Stamp} from './fxBold';

// Facts: research/radar_bungkusan_facts.md (claim table, 16 Okt 2026). Black parcels at schools in Nilai and Tampin went
// viral in the afternoon; at night Negeri Sembilan police said 9 reports (5 Nilai, 4 Tampin), the Bomb Disposal Unit found
// no explosives, the boxes held wheat flour and plastic plates. Sender and motive still under investigation, so no closing
// "patut" question: it ends on the police advice. Never "9 sekolah" (Tampin's school count was not given).

const PARCEL: [number, number] = [0, 3.5];
const MAP: [number, number] = [3.8, 8.5];
const OPEN: [number, number] = [8.7, 13.0];
const LID_AT = 9.5;
const RISE_AT = 10.0;
const STAMP_AT = 11.6;
const CARD = 13.2;
const CARD_END = 21.2;
const END: [number, number] = [21.4, 24.6];
const DUR = 25;

/** In with ARRIVE, out with LEAVE (one scene at a time). */
const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));

const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${AMBER}`, padding: '12px 18px', fontFamily: MONO, boxSizing: 'border-box'};

/** The black parcel in a 3/4 view: top face with tape, front face with a shipping label (recipient blacked out).
 * open 0..1 flips the two top flaps out and shows the dark inside; children (the contents) sit inside, behind the front face. */
const TOP_L = 'M40 170 L90 110 L230 110 L230 170 Z';
const TOP_R = 'M230 170 L230 110 L370 110 L420 170 Z';
const Box: React.FC<{open?: number; children?: React.ReactNode}> = ({open = 0, children}) => {
  const fx = 1 - 1.85 * open; // flap scale about its outer hinge: 1 closed, -0.85 flipped open
  const lift = -open * 26;
  const flapFill = fx >= 0 ? '#1A1A18' : '#2C2B28';
  return (
    <svg width={460} height={420} viewBox="0 0 460 420" style={{overflow: 'visible'}}>
      <path d="M40 170 L90 110 L370 110 L420 170 Z" fill="#050505" stroke="#3A3A37" strokeWidth={3} />
      {children}
      <rect x={40} y={170} width={380} height={230} fill="#101010" stroke="#3A3A37" strokeWidth={3} />
      <rect x={215} y={170} width={30} height={230} fill="#1E1E1C" />
      <g transform="translate(70 216) rotate(-2)">
        <rect width={170} height={112} fill="#ECEAE3" />
        <text x={12} y={30} fontFamily={MONO} fontSize={17} fontWeight={800} fill={PAPER.ink}>PENERIMA:</text>
        <rect x={12} y={44} width={140} height={18} fill={PAPER.ink} />
        <rect x={12} y={72} width={104} height={14} fill={PAPER.ink} />
        <rect x={12} y={94} width={124} height={8} fill={PAPER.mid} />
      </g>
      <g transform={`translate(0 ${lift}) translate(65 140) scale(${fx} 1) translate(-65 -140)`}>
        <path d={TOP_L} fill={flapFill} stroke="#3A3A37" strokeWidth={2} />
        <path d="M215 170 L215 110 L230 110 L230 170 Z" fill="#262624" opacity={fx >= 0 ? 1 : 0} />
      </g>
      <g transform={`translate(0 ${lift}) translate(395 140) scale(${fx} 1) translate(-395 -140)`}>
        <path d={TOP_R} fill={flapFill} stroke="#3A3A37" strokeWidth={2} />
        <path d="M230 170 L230 110 L245 110 L245 170 Z" fill="#262624" opacity={fx >= 0 ? 1 : 0} />
      </g>
    </svg>
  );
};

/** Soft dark pool behind a stage object (no hard edges). */
const Pool: React.FC<{x: string; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y - 330, height: 660, background: `radial-gradient(ellipse 55% 50% at ${x} 50%, rgba(5,5,5,0.88), rgba(5,5,5,0) 100%)`}} />
);

// ---------- 0 to 3.5 s: the parcel that went viral ----------
const ParcelOpen: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, PARCEL, 0.35);
  if (k <= 0) return null;
  const k2 = prog(t, 1.4, 1.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Pool x="68%" y={760} />
      <div style={{position: 'absolute', left: 80, top: 560, ...chipBox, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>TULAR PETANG TADI</div>
        <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Bungkusan hitam di sekolah</div>
      </div>
      <div style={{position: 'absolute', left: 520, top: 540 + Math.sin(t * 1.6) * 6, transform: `rotate(${-3 + Math.sin(t * 0.9) * 1.2}deg) translateY(${(1 - k) * 40}px)`}}>
        <Box />
      </div>
      <div style={{position: 'absolute', left: 80, top: 700, width: 400, opacity: k2, transform: `translateY(${(1 - k2) * 14}px)`, fontFamily: MONO}}>
        <div style={{display: 'inline-block', background: AMBER, color: C.bg, fontWeight: 800, fontSize: 27, padding: '6px 12px', lineHeight: 1.25}}>Ada nama penerima. Tiada siapa datang ambil.</div>
      </div>
    </div>
  );
};

// ---------- 3.8 to 8.5 s: where (pins come from the engine) ----------
const TOTAL_AT = 5.9;
const Count: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, [TOTAL_AT, MAP[1]]);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', right: 80, top: 846, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox, display: 'flex', alignItems: 'baseline', gap: 14, padding: '6px 18px'}}>
      <span style={{fontSize: 22, fontWeight: 800, color: '#BDBCB6', letterSpacing: 2}}>JUMLAH</span>
      <span style={{fontSize: 60, fontWeight: 800, color: AMBER, lineHeight: 1.05}}>9</span>
      <span style={{fontSize: 27, fontWeight: 800, color: C.ink}}>{decode('laporan polis', prog(t, TOTAL_AT + 0.2, TOTAL_AT + 0.8), frame, 9)}</span>
    </div>
  );
};

// ---------- 8.7 to 13 s: what was inside ----------
const Plates: React.FC = () => (
  <g>
    {Array.from({length: 6}, (_, i) => (
      <ellipse key={i} cx={0} cy={-i * 9} rx={74} ry={16} fill="#F4F2EC" stroke="#9A988F" strokeWidth={2} />
    ))}
  </g>
);
const Sack: React.FC = () => (
  <g>
    <path d="M-62 60 L-56 -70 Q-40 -96 -18 -84 Q0 -100 20 -84 Q42 -96 56 -70 L62 60 Q0 74 -62 60 Z" fill="#ECE6D6" stroke="#9A988F" strokeWidth={2} />
    <path d="M-50 -66 Q0 -54 50 -66" fill="none" stroke="#B9B2A0" strokeWidth={3} />
    <rect x={-38} y={-24} width={76} height={40} fill="none" stroke="#B9B2A0" strokeWidth={2} />
  </g>
);
const Callout: React.FC<{x: number; y: number; k: number; text: string; frame: number; seed: number}> = ({x, y, k, text, frame, seed}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, opacity: k, transform: `translateY(${(1 - k) * 12}px)`, background: 'rgba(5,5,5,0.92)', border: `2px solid ${AMBER}`, padding: '4px 12px', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>
      {decode(text, k, frame, seed)}
    </div>
  ) : null;
const Inside: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, OPEN);
  if (k <= 0) return null;
  const open = prog(t, LID_AT, LID_AT + 0.5, ARRIVE);
  const rise = prog(t, RISE_AT, RISE_AT + 0.7, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Pool x="60%" y={760} />
      <div style={{position: 'absolute', left: 80, top: 560, ...chipBox, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>DIPERIKSA</div>
        <div style={{fontSize: 28, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>Unit Pemusnah<br />Bom PDRM</div>
      </div>
      <div style={{position: 'absolute', left: 470, top: 530}}>
        <Box open={open}>
          <defs>
            <clipPath id="bkIn">
              <rect x={-200} y={-400} width={860} height={570} />
            </clipPath>
          </defs>
          <g clipPath="url(#bkIn)">
            <g transform={`translate(150 ${330 - rise * 190})`}><Sack /></g>
            <g transform={`translate(318 ${330 - rise * 170})`}><Plates /></g>
          </g>
        </Box>
      </div>
      <Callout x={300} y={700} k={prog(t, RISE_AT + 0.6, RISE_AT + 1.0, ARRIVE)} text="TEPUNG GANDUM" frame={frame} seed={13} />
      <Callout x={700} y={590} k={prog(t, RISE_AT + 0.9, RISE_AT + 1.3, ARRIVE)} text="PINGGAN PLASTIK" frame={frame} seed={17} />
      <div style={{position: 'absolute', left: 560, top: 840}}>
        <Stamp text="TIADA BAHAN LETUPAN" k={prog(t, STAMP_AT, STAMP_AT + 0.3, STAMP)} size={50} rot={-5} />
      </div>
    </div>
  );
};

// ---------- 21.4 to 24.6 s: police's last word ----------
const End: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, END);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, borderWidth: 3}}>
      <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>POLIS NEGERI SEMBILAN</div>
      <div style={{fontSize: 46, fontWeight: 800, color: AMBER, lineHeight: 1.1, marginTop: 6}}>{decode('Jangan buat spekulasi.', prog(t, END[0] + 0.2, END[0] + 0.9), frame, 11)}</div>
      <div style={{fontSize: 24, color: C.ink, marginTop: 8}}>Siapa hantar dan kenapa, masih disiasat.</div>
    </div>
  );
};

const ParcelHUD: React.FC<OverlayProps> = ({t, frame, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    <ParcelOpen t={t} frame={frame} />
    <Count t={t} frame={frame} />
    <Inside t={t} frame={frame} />
    <End t={t} frame={frame} />
  </div>
);

const ParcelCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: React.ReactNode) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 20, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '2px 10px'}}>{who}</div>
        <div style={{fontSize: 34, lineHeight: 1.3, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="APA KITA TAHU" tag="16 OKT" t={t} frame={frame} />
      <Rule />
      {row(206, 0.4, 'POLIS, 16 OKT', <>Semua bungkusan <b>sama bentuk dan isi.</b> Ada nama penerima, tiada siapa datang ambil. Sekolah buat laporan.</>)}
      {row(500, 1.8, 'BELUM DIKETAHUI', <><b>Siapa hantar, dan kenapa.</b> Polis masih siasat.</>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, height: 230, background: PAPER.ink, padding: '30px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - prog(t, 3.4, 3.8, ARRIVE)) * 100}% 0 0)`}}>
        <div style={{fontSize: 44, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1.05}}>JANGAN SENTUH, BUKA ATAU ALIH</div>
        <div style={{fontSize: 26, color: C.ink, marginTop: 14, lineHeight: 1.3}}>Jumpa bungkusan yang tak diketahui pemiliknya? Lapor polis segera.</div>
      </div>
    </div>
  );
};

const NILAI = {lat: 2.817, lon: 101.8};
const TAMPIN = {lat: 2.47, lon: 102.23};
const N9_WIDE = {lat: 2.75, lon: 102.0, alt: 900, tilt: 12, head: 0};
const N9_NEAR = {lat: 2.68, lon: 102.02, alt: 600, tilt: 30, head: 0};
export const bungkusan: Story = {
  motion: 'grammar',
  label: {series: 'RADAR', topic: 'Sekolah'},
  dur: DUR,
  date: '16//OKT//2026',
  tag: 'TERKINI',
  headSize: 58,
  head: [
    [{w: 'BUNGKUSAN MISTERI', s: 'b'}],
    [{w: 'SEKOLAH NILAI, TAMPIN:', s: 'b'}],
    [{w: 'ISINYA', s: 'b'}, {w: 'TEPUNG', s: 'a'}],
  ],
  brief: 'Polis terima 9 laporan bungkusan di sekolah Nilai dan Tampin. Unit Pemusnah Bom periksa, tiada bahan letupan. Isinya tepung gandum dan pinggan plastik.',
  pill: 'Polis N9, Bernama',
  sources: [
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2621465',
    'thestar.com.my/news/nation/2026/10/16/nine-reports-received-over-suspicious-packages-at-negri-sembilan-schools-say-cops',
    'kosmo.com.my/2026/10/16/kecoh-polis-periksa-bungkusan-hitam-di-sekolah/',
  ],
  barcode: ['PAKSI\\RADAR', '16.10.2026', 'NILAI/TAMPIN'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA},
    {tex: 'n9.jpg', box: [100.6, 1.3, 103.4, 4.2], height: 'n9_h.png', reliefKm: 8, maskA: 'n9_n9.png', maskB: 'n9_2daerah.png'},
  ],
  cam: [
    {t: 0, ...N9_WIDE},
    {t: 3.4, ...N9_WIDE, lat: 2.72, alt: 840},
    {t: 6.2, ...N9_NEAR},
    {t: 8.6, ...N9_NEAR, alt: 585, tilt: 31}, // near still while the pins land
    {t: 13.0, ...N9_NEAR, lat: 2.6, alt: 420, tilt: 36, head: 4},
    {t: CARD_END, lat: 2.65, lon: 102.0, alt: 620, tilt: 22, head: 0},
    {t: DUR, ...N9_WIDE},
  ],
  fillAlt: [80, 500],
  hl: {
    'n9_n9.png': (t) => 0.35 * span(t, 0.2, 22.5, 0.6),
    'n9_2daerah.png': light(4.2, 8.4),
  },
  badges: [],
  pins: [
    {...NILAI, from: 4.6, to: 8.4, label: 'NILAI', sub: '5 LAPORAN POLIS', side: 'left'},
    {...TAMPIN, from: 5.1, to: 8.4, label: 'TAMPIN', sub: '4 LAPORAN POLIS', side: 'left'},
  ],
  overlay: ParcelHUD,
  hits: [STAMP_AT],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS N9, JPN N9, BERNAMA, THE STAR', Body: ParcelCard},
  cues: [
    {at: 0.2, sfx: 'type', vol: 0.28},
    {at: 1.4, sfx: 'ping', vol: 0.4},
    {at: MAP[0], sfx: 'whoosh', vol: 0.35},
    {at: 4.6, sfx: 'ping', vol: 0.4},
    {at: 5.1, sfx: 'ping', vol: 0.35},
    {at: TOTAL_AT, sfx: 'impact', vol: 0.45},
    {at: OPEN[0], sfx: 'whoosh', vol: 0.3},
    {at: LID_AT, sfx: 'tear', vol: 0.35},
    {at: RISE_AT + 0.6, sfx: 'blip', vol: 0.3},
    {at: RISE_AT + 0.9, sfx: 'blip', vol: 0.3},
    {at: STAMP_AT, sfx: 'impact', vol: 0.65},
    ...cardCues(CARD, CARD_END),
    {at: END[0] + 0.2, sfx: 'type', vol: 0.3},
    {at: 24.6, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarBungkusan = makeRadar(bungkusan);
