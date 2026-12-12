// On-screen layers for RADAR kebakaransik (21 Nov 2026): the claims board (DISAHKAN / BELUM DISAHKAN) and the sign-off card.
// Sensitive (two young children died): text only, no names, no photo of the scene, no flames, no family details, no exact pin.
// Every string traces to research/radar_kebakaransik_facts.md (Sinar Harian 805565, 805536; Kosmo 21 Nov).
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, readS, wordsOf} from '../sbpkk/Beats';

export const ASK = ''; // unused: this film ends on the sign-off, no question

export const S = {
  a1: 'Dua beradik, 16 bulan dan 3 tahun, meninggal di Kampung Teloi Tua, Sik.', // Sinar 805565, Kosmo 21 Nov (Bomba, polis)
  a2: 'Tiada tong gas ditemui dalam bangunan yang terbakar. Stor gas di sebelah tidak terlibat.', // Sinar 805565 (Bomba, siasatan awal)
  a2src: 'SIASATAN AWAL BOMBA',
  b1: 'Punca masih disiasat. Bomba akan semak CCTV berdekatan.', // Sinar 805565 (polis: disiasat; Bomba: CCTV bangunan berdekatan)
  b2: 'Jiran dakwa dengar bunyi letupan. Bomba belum sahkan.', // Kosmo 21 Nov: neighbour; Bomba gives no such finding
  known: 'Dua beradik meninggal. Punca kebakaran masih disiasat.',
  signOff: 'Takziah kepada keluarga.',
  sources: 'SUMBER: BOMBA JBPM KEDAH DAN POLIS DAERAH SIK VIA SINAR HARIAN. JIRAN VIA KOSMO.',
};

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// each item is read at 3 words a second; the board fills in one item at a time
const ITEMS = [S.a1, S.a2, S.b1, S.b2];
const LEN = ITEMS.map((s) => readS(wordsOf(s)));
const EARLY = 2; // the gas row arrives 2 s before the first row's full reading time (Fable review)
const STARTS = LEN.map((_, i) => Math.max(0, LEN.slice(0, i).reduce((a, b) => a + b, 0) - (i >= 1 ? EARLY : 0)));
export const BOARD_S = Math.round((STARTS[3] + LEN[3]) * 20) / 20;
/** seconds from the board's start at which item i arrives */
export const itemAt = (i: number) => STARTS[i];

export const ClaimsBoard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.4, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const v = (i: number) => life(T, STARTS[i] + 0.05, 999, 0.4, 0.01);
  const item = (i: number, node: React.ReactNode, color = INK) => (
    <div style={{...said, color, ...rise(v(i))}}>{node}</div>
  );
  return (
    <div style={{position: 'absolute', left: X0, top: 430, width: 800, opacity: k}}>
      <div style={{...kick, color: AMBER, ...rise(v(0), 8)}}>DISAHKAN. BOMBA, POLIS</div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 16}}>
        {item(0, S.a1)}
        <div>
          {item(1, S.a2)}
          <div style={{...kick, fontWeight: 500, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 8, ...rise(v(1), 6)}}>{S.a2src}</div>
        </div>
      </div>
      <div style={{height: 3, background: '#4A4944', marginTop: 26, width: 770 * prog(T, STARTS[2] - 0.2, STARTS[2] + 0.5, ARRIVE)}} />
      <div style={{...kick, color: LBL, marginTop: 22, ...rise(v(2), 8)}}>BELUM DISAHKAN</div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 16}}>
        {item(2, S.b1, '#D8D6CC')}
        {item(3, S.b2, '#D8D6CC')}
      </div>
    </div>
  );
};

export const SignOffCard: React.FC<{t: number; from: number; to: number; followAt: number}> = ({t, from, to, followAt}) => {
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 640, width: 770, ...said, fontSize: 52, ...rise(life(T, 0.25, 99, 0.5, 0.01))}}>
          {S.known}
        </div>
        <div style={{position: 'absolute', left: X0, top: 900, width: 770, ...said, fontSize: 58, color: AMBER, ...rise(life(T, 1.3, 99, 0.5, 0.01))}}>{S.signOff}</div>
        <div style={{position: 'absolute', left: X0, top: 1120, width: 800, ...kick, fontWeight: 500, fontSize: 28, letterSpacing: 0.5, lineHeight: 1.35, color: '#D8D6CC', ...rise(life(T, 0.6, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
