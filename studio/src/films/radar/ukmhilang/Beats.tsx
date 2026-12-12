// On-screen layers for RADAR ukmhilang (Fri 27 Nov 2026): timeline rail (hero), viral photo beat, 24-hour card, sign-off.
// Every fact is the sister's account in ONE Bernama interview (Sinar 26 Nov 09:28, Kosmo 10:40); no police or UKM statement.
// Facts: research/plan_ukmhilang.md. Fable fixes in research/plan_ukmhilang_advisor.md are binding: no route line, no day
// counter, "kira-kira 23 Nov", every status line attributed to the sister, viral five weeks never placed on the date scale,
// no kampung, no faculty, no housemate claim, phone numbers cropped off the poster, photo background blurred.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

// One constant for the status, so a re-check before posting swaps it everywhere.
export const STATUS = {
  day: 'Jumaat 27 Nov',
  src: 'SUMBER: KAKAK, MELALUI BERNAMA, 26 NOV',
};

export const S = {
  b1: 'Kakak hantar dia naik bas ke Kajang. Dia masih balas mesej.', // Bernama: "ketika menghantarnya menaiki bas untuk ke Kajang ... masih membalas mesej seperti biasa"
  b2: 'Selepas itu, panggilan kakak tidak dijawab.', // "selepas itu, apabila saya cuba menghubunginya, ia sudah tidak dijawab"
  b3: 'Sebelum itu, kakak sangka dia belajar seperti biasa.', // "kira-kira tiga hari lepas" + "menyangka ... sedang mengikuti pengajian seperti biasa"
  b4: 'Mesej tular kata dia tidak hadir hampir lima minggu. Tarikh mula tidak dinyatakan.', // wire: "tidak hadir ke universiti selama kurang lima minggu"; no start date given
  name: 'Muhammad Shafik Hidayat, 22 tahun',
  nameNote: 'EJAAN BERNAMA. EJAAN DALAM POSTER BERBEZA.',
  quote: '“Saya hanya ada dia sahaja kerana kami dua beradik.”', // Bernama verbatim
  quoteBy: 'KAKAKNYA, NUR FATIHAH MAT DAUD, KEPADA BERNAMA',
  parents: 'Ibu bapa mereka sudah meninggal dunia, kata kakak.', // Bernama: "kedua-dua ibu bapa kami meninggal dunia kira-kira empat, lima tahun lepas"
  tip1: 'Laporan orang hilang boleh dibuat terus.',
  tip2: 'Tak perlu tunggu 24 jam.',
  tipSrc: 'SUMBER: KETUA POLIS NEGARA KETIKA ITU, 18 JULAI 2024 (KOSMO, SINAR HARIAN)',
  known: 'Kakak dan UKM sudah buat laporan polis, kata kakak.', // Bernama: "pihak universiti memaklumkan mereka juga telah membuat laporan polis"
  unknown1: 'Di mana dan bila dia kali terakhir dilihat.',
  unknown2: 'Polis belum keluarkan kenyataan setakat Jumaat pagi, ikut laporan.',
  appeal: 'Ada maklumat atau ternampak dia? Hubungi balai polis berhampiran.', // the sister's own ask
  hope: 'Semoga dia ditemui selamat.',
  sources: 'SUMBER: KAKAK, NUR FATIHAH MAT DAUD, KEPADA BERNAMA (SINAR HARIAN, KOSMO, 26 NOV). FOTO: TULAR DI MEDIA SOSIAL.',
};

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.35, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- campus chip after the dive lands ----------
export const CampusChip: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.45, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(k, 8)}}>
      <div style={{...kick, color: INK, textShadow: '0 2px 8px #050505, 0 0 18px #050505'}}>KAMPUS UKM, BANGI</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: INK, background: '#050505', border: `3px solid ${AMBER}`, padding: '8px 16px', marginTop: 10}}>LOKASI TERAKHIR DILIHAT: TIDAK DINYATAKAN</div>
    </div>
  );
};

// ---------- hero: one date rail, 1 Okt to 30 Nov ----------
// b4 gets +0.4 s: the 26 NOV marker label lands with it
const BLOCKS = [S.b1, S.b2, S.b3, S.b4].map((s, i) => Math.max(readS(wordsOf(s)), 2.6) + (i === 3 ? 0.4 : 0));
const B0 = 0.4;
const BSTART = BLOCKS.reduce<number[]>((acc, _b, i) => [...acc, i === 0 ? B0 : acc[i - 1] + BLOCKS[i - 1]], []);
export const RAIL_S = Math.round((BSTART[3] + BLOCKS[3] + 0.3) * 20) / 20;
export const RAIL_CUES = {gap: BSTART[1], know: BSTART[2], tag: BSTART[3]};

const RX0 = X0 + 10;
const RX1 = 968;
const RY = 640;
const dayX = (d: number) => RX0 + ((RX1 - RX0) * d) / 60; // d = days after 1 Okt (1 Nov = 31)
const D3OKT = 2;
const D23NOV = 53;
const D26NOV = 56;

const Bus: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x - 26} ${y - 40})`}>
    <rect x={0} y={0} width={52} height={30} rx={6} fill={INK} />
    <rect x={5} y={5} width={11} height={10} rx={2} fill="#050505" />
    <rect x={20} y={5} width={11} height={10} rx={2} fill="#050505" />
    <rect x={35} y={5} width={11} height={10} rx={2} fill="#050505" />
    <circle cx={13} cy={31} r={5} fill="#050505" stroke={INK} strokeWidth={2} />
    <circle cx={39} cy={31} r={5} fill="#050505" stroke={INK} strokeWidth={2} />
  </g>
);

export const RailBeat: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v = (i: number) => life(T, BSTART[i], i < 3 ? BSTART[i + 1] : 999, 0.4, 0.3);
  const face = prog(T, 0, 0.6, ARRIVE);
  const dot3 = prog(T, BSTART[0], BSTART[0] + 0.4, ARRIVE);
  const gap = prog(T, BSTART[1] + 0.1, BSTART[1] + 1.6, (x) => 0.5 - 0.5 * Math.cos(Math.PI * x));
  const x3 = dayX(D3OKT);
  const xGap = x3 + (dayX(D23NOV) - x3) * gap;
  const know = prog(T, BSTART[2], BSTART[2] + 0.4, ARRIVE);
  const tag = prog(T, BSTART[3], BSTART[3] + 0.5, ARRIVE);
  const pulse = T > BSTART[3] + 0.3 ? ((T - BSTART[3] - 0.3) % 1.6) / 1.6 : 0;
  const blocks = [S.b1, S.b2, S.b3, S.b4];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, color: AMBER, ...rise(face, 8)}}>KATA KAKAKNYA</div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={face}>
          <line x1={RX0} y1={RY} x2={RX1} y2={RY} stroke="#4A4944" strokeWidth={4} strokeLinecap="round" />
          {[0, 31].map((d) => (
            <line key={d} x1={dayX(d)} y1={RY - 12} x2={dayX(d)} y2={RY + 12} stroke="#8A8984" strokeWidth={3} />
          ))}
        </g>
        {gap > 0 ? <line x1={x3} y1={RY} x2={xGap} y2={RY} stroke={INK} strokeWidth={5} strokeDasharray="12 10" opacity={0.9} /> : null}
        <g opacity={dot3}>
          <circle cx={x3} cy={RY} r={13} fill={INK} stroke="#050505" strokeWidth={4} />
          <Bus x={x3 + 30} y={RY - 22} />
        </g>
        <g opacity={know}>
          <circle cx={dayX(D23NOV)} cy={RY} r={13} fill={AMBER} stroke="#050505" strokeWidth={4} />
        </g>
        <g opacity={tag}>
          {pulse > 0 ? <circle cx={dayX(D26NOV)} cy={RY} r={14 + 16 * pulse} fill="none" stroke={AMBER} strokeWidth={3} opacity={1 - pulse} /> : null}
          <circle cx={dayX(D26NOV)} cy={RY} r={10} fill="#050505" stroke={AMBER} strokeWidth={4} />
        </g>
      </svg>
      {/* month labels under the rail */}
      <div style={{position: 'absolute', left: dayX(0) - 4, top: RY + 22, ...small, opacity: face}}>OKT</div>
      <div style={{position: 'absolute', left: dayX(31) - 4, top: RY + 22, ...small, opacity: face}}>NOV</div>
      {/* marker labels */}
      <div style={{position: 'absolute', left: x3 - 18, top: RY - 112, ...kick, fontSize: 30, color: INK, opacity: dot3}}>3 OKT</div>
      <div style={{position: 'absolute', left: (x3 + dayX(D23NOV)) / 2 - 220, width: 440, top: RY - 58, textAlign: 'center', ...small, color: '#D8D6CC', opacity: prog(T, BSTART[1] + 0.8, BSTART[1] + 1.3, ARRIVE)}}>
        PANGGILAN TIDAK DIJAWAB
      </div>
      <div style={{position: 'absolute', right: 1080 - dayX(D23NOV) - 16, top: RY + 58, textAlign: 'right', ...kick, fontSize: 30, color: AMBER, opacity: know}}>KIRA-KIRA 23 NOV</div>
      <div style={{position: 'absolute', right: 1080 - dayX(D23NOV) - 16, top: RY + 96, textAlign: 'right', ...small, opacity: know}}>KAKAK DAPAT TAHU</div>
      <div style={{position: 'absolute', right: 1080 - RX1 - 4, top: RY - 112, textAlign: 'right', ...small, fontSize: 26, fontWeight: 700, color: INK, opacity: tag}}>26 NOV: BELUM DITEMUI</div>
      {/* the viral five weeks stays in the sentence only, never on the date scale (Fable Q5, stills A1) */}
      {blocks.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: X0, top: 830, width: 856, ...said, ...rise(v(i))}}>
          {b}
        </div>
      ))}
    </div>
  );
};

// ---------- the viral photos, name, the sister's words ----------
const P = [readS(wordsOf(S.name)) + 0.6, Math.max(4.5, readS(wordsOf(S.quote, S.parents)) - 0.6)];
const PSTART = [0.5, 0.5 + P[0]];
export const PHOTO_S = Math.round((PSTART[1] + P[1] + 0.4) * 20) / 20;
export const PHOTO_CUES = {quote: PSTART[1]};
const POSTER_W = 380;
const POSTER_H = Math.round((POSTER_W * 874) / 1026); // poster cropped under the logos and just under the name bar (Fable stills A2)
const KOS_W = 250;
const KOS_H = Math.round((KOS_W * 660) / 460);

export const PhotoBeat: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v = (i: number) => life(T, PSTART[i], i < 1 ? PSTART[i + 1] : 999, 0.4, 0.3);
  const ph = prog(T, 0, 0.6, ARRIVE);
  const ph2 = prog(T, 0.25, 0.85, ARRIVE);
  const push = 1.02 + 0.04 * prog(T, 0, to - from, (x) => x);
  const frame: React.CSSProperties = {position: 'absolute', overflow: 'hidden', borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,0.55)'};
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, color: AMBER, ...rise(ph, 8)}}>GAMBAR YANG TULAR</div>
      <div style={{...frame, left: X0, top: 456, width: POSTER_W, height: POSTER_H, opacity: ph}}>
        <Img src={staticFile('radar/ukmhilang/poster.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '50% 92%'}} /* keeps the name bar whole */ />
      </div>
      <div style={{position: 'absolute', left: X0, top: 456 + POSTER_H + 10, width: POSTER_W, ...small, fontSize: 22, opacity: ph}}>POSTER TULAR DI MEDIA SOSIAL, VIA SINAR HARIAN</div>
      <div style={{...frame, left: X0 + POSTER_W + 36, top: 456, width: KOS_W, height: KOS_H, opacity: ph2}}>
        <Img src={staticFile('radar/ukmhilang/kosmo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '50% 25%'}} />
      </div>
      <div style={{position: 'absolute', left: X0 + POSTER_W + 36, top: 456 + KOS_H + 10, width: 420, ...small, fontSize: 22, opacity: ph2}}>
        GAMBAR TULAR, VIA KOSMO
        <br />
        TARIKH GAMBAR TIDAK DINYATAKAN
      </div>
      <div style={{position: 'absolute', left: X0, top: 890, width: 856, ...rise(v(0))}}>
        <div style={{...said, fontSize: 48}}>{S.name}</div>
        <div style={{...small, marginTop: 8}}>{S.nameNote}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 890, width: 856, ...rise(v(1))}}>
        <div style={{...said, fontSize: 46, color: AMBER}}>{S.quote}</div>
        <div style={{...small, marginTop: 8}}>{S.quoteBy}</div>
        <div style={{...said, fontWeight: 600, fontSize: 30, marginTop: 14, color: '#D8D6CC'}}>{S.parents}</div>
      </div>
    </div>
  );
};

// ---------- 24-hour card ----------
export const TIP_S = Math.round((readS(wordsOf(S.tip1, S.tip2)) + 0.55) * 20) / 20;
export const TipCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 560, ...kick, color: AMBER, ...rise(prog(T, 0, 0.5, ARRIVE), 8)}}>UNTUK SEMUA</div>
      <div style={{position: 'absolute', left: X0, top: 612, width: 856, ...said, fontSize: 58, ...rise(prog(T, 0.15, 0.65, ARRIVE))}}>{S.tip1}</div>
      <div style={{position: 'absolute', left: X0, top: 770, width: 856, ...said, fontSize: 72, color: AMBER, ...rise(prog(T, 1.0, 1.5, ARRIVE))}}>{S.tip2}</div>
      <div style={{position: 'absolute', left: X0, top: 890, width: 856, ...small, opacity: prog(T, 0.4, 0.9, ARRIVE)}}>{S.tipSrc}</div>
    </div>
  );
};

// ---------- sign-off: what is known, then the appeal with his face ----------
const KN_S = readS(wordsOf('DIKETAHUI', S.known, 'BELUM DIKETAHUI', S.unknown1, S.unknown2));
const AP_AT = KN_S + 0.3;
const HOPE_AT = AP_AT + readS(wordsOf(S.appeal)) - 0.4;
const FOLLOW_AT = HOPE_AT + 0.3; // pill 0.3 s after the hope line, held 2.6 s (Fable stills B)
const PILL_S = 2.6;
export const SIGN_S = Math.round((FOLLOW_AT + PILL_S + 0.2) * 20) / 20;
export const SIGN_CUES = {appeal: AP_AT};

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const p1 = life(T, 0.2, AP_AT, 0.5, 0.35);
  const p2 = life(T, AP_AT, 99, 0.5, 0.01);
  const head: React.CSSProperties = {...kick, fontSize: 24, color: LBL};
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k * p1}}>
        <div style={{position: 'absolute', left: X0, top: 520, width: 820, ...rise(p1)}}>
          <div style={head}>DIKETAHUI</div>
          <div style={{...said, fontSize: 44, marginTop: 10}}>{S.known}</div>
          <div style={{...head, marginTop: 56, color: AMBER}}>BELUM DIKETAHUI</div>
          <div style={{...said, fontSize: 40, marginTop: 10, color: '#D8D6CC'}}>{S.unknown1}</div>
          <div style={{...said, fontSize: 40, marginTop: 14, color: '#D8D6CC'}}>{S.unknown2}</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: k * p2}}>
        <div style={{position: 'absolute', left: X0, top: 470, width: 300, height: 294, overflow: 'hidden', borderRadius: 6, border: `4px solid ${INK}`, ...rise(p2, 10)}}>
          <Img src={staticFile('radar/ukmhilang/portrait.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div style={{position: 'absolute', left: X0, top: 778, ...small, fontSize: 22, opacity: p2}}>FOTO TULAR, VIA SINAR HARIAN</div>
        <div style={{position: 'absolute', left: X0, top: 840, width: 820, ...said, fontSize: 56, color: AMBER, ...rise(p2)}}>{S.appeal}</div>
        <div style={{position: 'absolute', left: X0, top: 1060, width: 820, ...said, fontSize: 48, ...rise(life(T, HOPE_AT, 99, 0.5, 0.01))}}>{S.hope}</div>
        <div style={{position: 'absolute', left: X0, top: 1190, width: 820, ...small, fontSize: 22, opacity: p2}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < PILL_S ? <FollowPill t={t - followAt} dur={PILL_S} floor /> : null}</div>
    </div>
  );
};
