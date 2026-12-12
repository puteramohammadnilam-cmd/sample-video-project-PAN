import React from 'react';
import {AMBER, MONO, decode} from '../ui';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {GLASS} from '../../notif/Cards';
import {HERO_S, INK, W0, X0, kick, life, said} from './shared';

// Hero (family LOCK-SCREEN NOTIFICATIONS): a phone lock screen, labelled ILUSTRASI. Four notifications land in the order the
// police statement gives them. Two lines above, kicker "KATA POLIS BATU PAHAT".
export type Notif = {head: string; text: string; at: number};
export const NOTIFS: Notif[] = [
  {head: 'PANGGILAN, AKHIR OGOS', text: 'Pemanggil dakwa ada orang guna nama guru itu untuk tuntutan insurans', at: 1.0},
  {head: 'PANGGILAN DISAMBUNG', text: 'Disambung ke "pegawai Bukit Aman" palsu', at: 4.8},
  {head: 'PERMINTAAN SUSPEK', text: 'Suspek minta kad ATM, kononnya untuk siasatan BNM', at: 7.4},
  {head: '3 SEP', text: 'Kad ATM ditinggalkan di gerai nasi lemak sebelah rumah', at: 10.7},
];
const LINES = [
  {a: 0.2, b: 14.8, text: 'Seorang guru, 54 tahun, ditipu panggilan palsu sejak akhir Ogos.'},
];
export const FRAME_TOP = 556;
const CARD_TOP = 606;
const SLOT = 118;
const CARD_H = 112;

const Handset: React.FC = () => (
  <svg width={26} height={26} viewBox="0 0 24 24" style={{flexShrink: 0}}>
    <rect width={24} height={24} rx={6} fill="#5a5346" />
    <path transform="translate(4.8 4.8) scale(0.6)" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" fill="#F2F0E8" />
  </svg>
);

export const NotifCard: React.FC<{n: Notif; k: number; fresh: number}> = ({n, k, fresh}) => (
  <div style={{height: CARD_H, borderRadius: 30, boxSizing: 'border-box', padding: '10px 22px', overflow: 'hidden', position: 'relative', ...GLASS, opacity: k, transform: `translateY(${(1 - k) * -34}px)`}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: AMBER, opacity: fresh}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 30}}>
      <Handset />
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: AMBER}}>{n.head}</div>
    </div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.14, color: INK, marginTop: 4}}>{n.text}</div>
  </div>
);

export const PhoneShell: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <div style={{position: 'absolute', left: X0 - 16, top: FRAME_TOP, width: W0 + 32, height: 540, borderRadius: '64px 64px 0 0', border: '4px solid rgba(255,255,255,0.28)', borderBottom: 'none', boxSizing: 'border-box', background: 'linear-gradient(180deg, rgba(20,18,15,0.9), rgba(20,18,15,0.55))', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
    <div style={{position: 'absolute', left: 36, top: 10, background: INK, color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, padding: '2px 12px'}}>ILUSTRASI</div>
    <div style={{position: 'absolute', right: 36, top: 14, width: 120, height: 16, borderRadius: 8, background: '#050505'}} />
    {children}
  </div>
);

export const HeroScene: React.FC<{T: number; frame: number}> = ({T, frame}) => {
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {LINES.map((l, i) => {
        const v = life(T, l.a, l.b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>KATA POLIS BATU PAHAT</div>
            <div style={{position: 'absolute', left: X0, top: 450, width: 900, ...said(42), opacity: v}}>{decode(l.text, prog(T, l.a + 0.05, l.a + 0.9), frame, 21 + i)}</div>
          </React.Fragment>
        ) : null;
      })}
      <PhoneShell k={prog(T, 0.2, 0.8, ARRIVE)}>
        {NOTIFS.map((n, i) => {
          const a = prog(T, n.at, n.at + 0.5, ARRIVE);
          if (a <= 0) return null;
          const fresh = 1 - prog(T, n.at + 1.2, n.at + 1.8);
          return (
            <div key={i} style={{position: 'absolute', left: 20, width: W0 - 8, top: CARD_TOP - FRAME_TOP + i * SLOT - 4}}>
              <NotifCard n={n} k={a} fresh={fresh} />
            </div>
          );
        })}
      </PhoneShell>
    </div>
  );
};
