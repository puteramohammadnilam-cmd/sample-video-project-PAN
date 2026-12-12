// On-screen layers for RADAR trafikpg (Mon 23 Nov 2026): case cards (DAKWAAN vs POLIS, real Sinar headline crops), the
// "dua perkara disiasat" card with the police chief's photo, the netizen-reaction card and the SPRM card.
// ALLEGATIONS ONLY: every DAKWAAN row sits next to the police row; no viral footage, no officer faces, no uploader identity.
// Never "pemuat naik disiasat": sources say the CASE is probed as fitnah (Fable plan fix). Netizen lines are reactions, labelled.
// Every string traces to research/radar_trafikpg_facts.md; Fable fixes in research/plan_trafikpg_advisor.md are binding.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {FPS} from '../../../lib/theme';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const ASK = 'Siapa patut siasat dakwaan rasuah terhadap anggota polis?'; // user OK pending

export const S = {
  c1kick: 'TULAR 6 NOV, TANJUNG TOKONG',
  c1d: 'Perakam video dakwa dua anggota peronda ambil duit daripada sekumpulan individu.', // Bernama via Malay Mail 7 Nov; Sinar 803597
  c1p: 'Anggota terbabit buat laporan polis, nafikan dakwaan rasuah.', // Sinar 803597; Malay Mail
  c2kick: 'TULAR 22 NOV, RELAU',
  c2d: 'Seorang pengguna media sosial dakwa diperas ugut anggota trafik di sekatan jalan raya.', // Sinar 805731 (Bernama); FMT
  c2p: 'Polis terima laporan dan sedang siasat.', // Sinar 805731
  twTitle: 'DUA PERKARA DISIASAT',
  tw1: 'Kedua-dua kes disiasat sebagai fitnah.', // Sinar 805731, 803597; FMT
  tw1law: 'SEKSYEN 500 KANUN KESEKSAAN DAN SEKSYEN 233 AKTA KOMUNIKASI DAN MULTIMEDIA 1998',
  tw2: 'Pematuhan SOP dan tatatertib anggota juga disiasat.', // Sinar 805731; Malay Mail 7 Nov
  chipName: 'ACP Abdul Rozak Muhammad',
  chipRole: 'Ketua Polis Daerah Timur Laut',
  netKick: 'REAKSI NETIZEN, BUKAN BUKTI',
  netSrc: '159 komen dibaca di Facebook Sinar Harian dan Johan Media, 23 Nov',
  n1: 'Ada yang percaya perkara begini bukan baru.',
  n2: 'Ada yang kata orang takut lapor, sebab pelapor pula disiasat.',
  n3: 'Ada juga yang kata bukan semua anggota begitu.',
  sprmQ: 'Diminta wang di sekatan jalan raya?',
  sprmA: 'Lapor kepada SPRM,',
  sprmNo: '1-800-88-6000',
  unknown: 'Hasil siasatan dua kes ini belum diumumkan.', // absence check 23 Nov
};

export const CARD_SFX = 'kupas/sfxn/paper_slide.mp3'; // hero sound outside the sound kit: one soft paper slide per case card

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.13, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- case cards (one at a time) ----------
const caseLen = (d: string, p: string) => ({d: readS(wordsOf(d)), p: readS(wordsOf(p))});
const C1 = caseLen(S.c1d, S.c1p);
const C2 = caseLen(S.c2d, S.c2p);
const HEAD_IN = 0.6; // headline crop lands, then the claim
const P_EARLY = 0.8; // the POLIS row lands 0.8 s before the claim's full reading time
const caseS = (c: {d: number; p: number}) => Math.round((HEAD_IN + c.d + c.p - P_EARLY + 0.9) * 20) / 20;
export const CASE1_S = caseS(C1);
export const CASE2_S = caseS(C2);
export const BOARD_S = CASE1_S + CASE2_S;

const CaseCard: React.FC<{T: number; len: number; kickTxt: string; img: string; dTxt: string; pTxt: string; c: {d: number; p: number}}> = ({T, len, kickTxt, img, dTxt, pTxt, c}) => {
  const k = life(T, 0, len, 0.45, 0.35);
  if (k <= 0) return null;
  const vImg = life(T, 0.05, 999, 0.45, 0.01);
  const vD = life(T, HEAD_IN, 999, 0.4, 0.01);
  const vP = life(T, HEAD_IN + c.d - P_EARLY, 999, 0.4, 0.01);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, ...kick, color: AMBER, ...rise(vImg, 8)}}>{kickTxt}</div>
      <div style={{position: 'absolute', left: X0, top: 466, width: 820, ...rise(vImg, 10)}}>
        <div style={{background: '#FFFFFF', borderRadius: 6, padding: '10px 12px 6px', boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
          <Img src={staticFile(`radar/trafikpg/${img}`)} style={{width: '100%', display: 'block'}} />
        </div>
        <div style={{...small, marginTop: 8}}>TANGKAPAN SKRIN SINAR HARIAN</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 690, width: 800}}>
        <div style={{...rise(vD)}}>
          <div style={{...kick, fontSize: 24, color: LBL}}>DAKWAAN</div>
          <div style={{...said, color: '#D8D6CC', marginTop: 6}}>{dTxt}</div>
        </div>
        <div style={{marginTop: 26, ...rise(vP)}}>
          <div style={{...kick, fontSize: 24, color: AMBER}}>POLIS</div>
          <div style={{...said, marginTop: 6}}>{pTxt}</div>
        </div>
      </div>
      <Sequence from={0} durationInFrames={Math.round(1.2 * FPS)} layout="none">
        <Audio src={staticFile(CARD_SFX)} volume={0.22} />
      </Sequence>
    </div>
  );
};

export const CaseBoard: React.FC<{t: number; from: number}> = ({t, from}) => {
  const T = t - from;
  if (T < -0.1 || T > BOARD_S + 0.2) return null;
  return (
    <>
      <Sequence from={Math.round(from * FPS)} layout="none">
        <CaseCard T={T} len={CASE1_S} kickTxt={S.c1kick} img="s06_head.png" dTxt={S.c1d} pTxt={S.c1p} c={C1} />
      </Sequence>
      <Sequence from={Math.round((from + CASE1_S) * FPS)} layout="none">
        <CaseCard T={T - CASE1_S} len={CASE2_S} kickTxt={S.c2kick} img="s22_head.png" dTxt={S.c2d} pTxt={S.c2p} c={C2} />
      </Sequence>
    </>
  );
};

// ---------- dua perkara disiasat ----------
const TW1 = readS(wordsOf(S.tw1)) + 1.8; // + 1 s for the law label under it, + 0.8 s for the chip (Fable stills note 3)
const TW2_AT = 0.5 + TW1 - 0.3;
export const TWIST_S = Math.round((TW2_AT + readS(wordsOf(S.tw2)) + 1.0) * 20) / 20;
const PH_W = 250;
const PH_H = 226;

export const TwistCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v0 = life(T, 0, 999, 0.45, 0.01);
  const push = 1.02 + 0.04 * prog(T, 0, to - from, (x) => x);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, ...kick, color: AMBER, ...rise(v0, 8)}}>KENYATAAN POLIS</div>
      <div style={{position: 'absolute', left: X0, top: 466, width: PH_W, height: PH_H, overflow: 'hidden', borderRadius: 6, boxShadow: '0 16px 36px rgba(0,0,0,0.5)', ...rise(v0, 10)}}>
        {/* shoulders crop of the Sinar portrait; the blurred person behind him stays out of frame */}
        <Img src={staticFile('radar/trafikpg/ocpd.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '30% 18%', transform: `scale(${push * 1.18})`, transformOrigin: '38% 30%'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 466 + PH_H + 8, ...small, ...rise(v0, 6)}}>FOTO: SINAR HARIAN</div>
      <div style={{position: 'absolute', left: X0 + PH_W + 32, top: 482, width: 940 - (X0 + PH_W + 32), ...rise(life(T, 0.25, 999, 0.45, 0.01), 8)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: INK}}>{S.chipName}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.2, color: '#D8D6CC', marginTop: 6}}>{S.chipRole}</div>
      </div>
      {/* the heading sits right above the two rows, never on the photo: "disiasat" must not read as the spokesman (Fable stills note 1) */}
      <div style={{position: 'absolute', left: X0, top: 742, ...kick, color: AMBER, ...rise(life(T, 0.4, 999, 0.4, 0.01), 8)}}>{S.twTitle}</div>
      <div style={{position: 'absolute', left: X0, top: 784, width: 820, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{...rise(life(T, 0.5, 999, 0.4, 0.01))}}>
          <div style={{...said, fontSize: 40}}>{S.tw1}</div>
          <div style={{...small, fontSize: 22, color: '#D8D6CC', marginTop: 8, lineHeight: 1.35}}>{S.tw1law}</div>
        </div>
        <div style={{...said, fontSize: 40, ...rise(life(T, TW2_AT, 999, 0.4, 0.01))}}>{S.tw2}</div>
      </div>
    </div>
  );
};

// ---------- reaksi netizen ----------
const NET = [S.n1, S.n2, S.n3];
const NL = NET.map((s) => readS(wordsOf(s)));
const NSTART = [0.6, 0.6 + NL[0] - 1.3, 0.6 + NL[0] + NL[1] - 2.6];
export const NET_S = Math.round((NSTART[2] + NL[2] + 0.9) * 20) / 20;

export const NetCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v0 = life(T, 0, 999, 0.45, 0.01);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, ...kick, color: AMBER, ...rise(v0, 8)}}>{S.netKick}</div>
      <div style={{position: 'absolute', left: X0, top: 462, width: 800, ...small, fontSize: 24, color: '#D8D6CC', ...rise(v0, 6)}}>{S.netSrc}</div>
      <div style={{position: 'absolute', left: X0, top: 560, width: 800, display: 'flex', flexDirection: 'column', gap: 24}}>
        {NET.map((s, i) => (
          // equal size and weight for every bubble, the "bukan semua" side included; no names, avatars or like counts
          <div key={i} style={{background: 'rgba(242,240,232,0.08)', border: '2px solid #3A3934', borderRadius: 22, padding: '20px 26px', ...rise(life(T, NSTART[i], 999, 0.4, 0.01))}}>
            <div style={{...said, fontSize: 38}}>{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- SPRM ----------
export const SPRM_S = Math.max(3.8, Math.round((readS(wordsOf(S.sprmQ, S.sprmA, S.sprmNo)) + 0.6) * 20) / 20);

export const SprmCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 520, width: 800, ...said, fontSize: 52, ...rise(life(T, 0, 999, 0.45, 0.01))}}>{S.sprmQ}</div>
      <div style={{position: 'absolute', left: X0, top: 700, width: 800, ...said, fontSize: 48, color: '#D8D6CC', ...rise(life(T, 0.6, 999, 0.45, 0.01))}}>{S.sprmA}</div>
      <div style={{position: 'absolute', left: X0, top: 770, fontFamily: MONO, fontWeight: 700, fontSize: 92, letterSpacing: 1, color: AMBER, ...rise(life(T, 0.9, 999, 0.45, 0.01))}}>{S.sprmNo}</div>
      <div style={{position: 'absolute', left: X0, top: 900, ...small, ...rise(life(T, 1.1, 999, 0.45, 0.01), 6)}}>PORTALADUAN.SPRM.GOV.MY</div>
    </div>
  );
};
