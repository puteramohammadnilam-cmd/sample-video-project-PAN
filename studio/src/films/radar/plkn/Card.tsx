// RADAR PLKN: Zahid's name card (photo from the event, Bernama via The Sun, 16 Nov 2026) and the two lines he said.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL} from '../hpg/Targets';

const mono = (size: number, color: string): React.CSSProperties => ({fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const life = (t: number, a: number, b: number, i = 0.3, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 16): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

export const CARD_AT = {line1: 0.9, line2: 3.3};

export const ZahidCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1130, background: 'rgba(5,5,5,0.9)'}} />
      <div style={{position: 'absolute', left: 64, top: 372, ...mono(24, LBL)}}>PERBARISAN TAMAT, BAGAN DATUK, 16 NOV</div>
      <div style={{position: 'absolute', left: 64, top: 430, width: 220, height: 220, overflow: 'hidden', outline: `3px solid ${INK}`, ...rise(prog(s, 0.1, 0.5, ARRIVE))}}>
        <Img src={staticFile('radar/plkn/zahid.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + 0.05 * prog(s, 0, 5, ARRIVE)})`}} />
      </div>
      <div style={{position: 'absolute', left: 314, top: 440, width: 630, ...rise(prog(s, 0.25, 0.65, ARRIVE))}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.02, letterSpacing: -1, color: INK}}>Ahmad Zahid Hamidi</div>
        <div style={{marginTop: 14, ...mono(24, AMBER)}}>TIMBALAN PERDANA MENTERI</div>
        <div style={{marginTop: 10, ...mono(22, LBL)}}>BERNAMA, 16 NOV</div>
      </div>
    </div>
  );
};

/** The two lines Zahid said, in the front layer (the text block's dark floor dimmed the lower one). */
export const ZahidLines: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.35, 0.3);
  if (k <= 0) return null;
  const s = t - from;
  const k1 = prog(s, CARD_AT.line1, CARD_AT.line1 + 0.4, ARRIVE) * k;
  const k2 = prog(s, CARD_AT.line2, CARD_AT.line2 + 0.4, ARRIVE) * k;
  return (
    <>
      <div style={{position: 'absolute', left: 64, top: 700, width: 880, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1, letterSpacing: -0.9, color: INK, ...rise(k1)}}>
        45 hari cukup buat masa ini. Tapi patut sekurang-kurangnya <span style={{color: AMBER}}>90{'\u00a0'}hari</span>, atau <span style={{color: AMBER}}>180{'\u00a0'}hari.</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 930, width: 880, fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.08, letterSpacing: -0.8, color: INK, ...rise(k2)}}>
        Bergantung kepada kewangan kerajaan.
      </div>
    </>
  );
};
