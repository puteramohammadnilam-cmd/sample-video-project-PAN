import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, clamp, ease} from '../../components/lab/hud';
import {FloatScreen} from '../../components/lab/FloatScreen';
import {Stamp} from '../radar/fxBold';
import {PAPER, decode} from '../radar/ui';

// ---------- L05: Loke's letter, effective only when Najib goes home (BH/RTM wording, 29 Sep) ----------
export const LETTER = {paper: 0.3, head: 0.8, quote: 1.6, sweep: 3.0, stamp: 4.3} as const;

export const Letter: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, LETTER.paper, LETTER.paper + 0.5);
  const hd = ease(t, LETTER.head, LETTER.head + 0.4);
  const q = ease(t, LETTER.quote, LETTER.quote + 0.5);
  const sw = ease(t, LETTER.sweep, LETTER.sweep + 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 84, width: W - 168, top: 720, background: '#F3F1EA', color: PAPER.ink, padding: '30px 36px 120px', boxSizing: 'border-box', transform: `rotate(${1.2 * k}deg) translateY(${(1 - k) * 90}px)`, opacity: k, boxShadow: '0 30px 80px rgba(0,0,0,0.65)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: hd}}>
          <div style={{width: 112, height: 112, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${PAPER.ink}`, flexShrink: 0}}>
            <Img src={staticFile('shared/assets/loke_2024-06_usembassy_pd.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', filter: 'grayscale(1) contrast(1.1)'}} />
          </div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: -1}}>Anthony Loke</div>
            <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: PAPER.mid}}>MENTERI PENGANGKUTAN</div>
          </div>
        </div>
        <div style={{height: 3, background: PAPER.ink, margin: '22px 0 18px'}} />
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: PAPER.mid, opacity: hd}}>SURAT LETAK JAWATAN</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, marginTop: 6, opacity: hd}}>Diserah kepada Perdana Menteri, 28 Sep 2026</div>
        <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 44, lineHeight: 1.3, marginTop: 26, opacity: q, transform: `translateY(${(1 - q) * 20}px)`}}>
          "Pada hari dia{' '}
          <span style={{position: 'relative', display: 'inline-block', zIndex: 0}}>
            <span style={{position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.12em', bottom: '0.02em', background: ACCENT, transform: `scaleX(${sw})`, transformOrigin: '0 50%', zIndex: -1}} />
            pulang ke rumah,
          </span>{' '}
          peletakan jawatan saya akan berkuat kuasa."
        </div>
        <div style={{fontFamily: MONO, fontSize: 17, letterSpacing: 1, color: PAPER.mid, marginTop: 14, opacity: q}}>LOKE, 29 SEP 2026 (BH, RTM)</div>
        <div style={{position: 'absolute', left: 560, bottom: 58}}>
          <Stamp text="BELUM BERKUAT KUASA" k={interpolate(t, [LETTER.stamp, LETTER.stamp + 0.3], [0, 1], clamp)} size={40} rot={-8} color="#B8320F" bg="rgba(243,241,234,0.92)" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L06: Anwar doorstop, KL, 29 Sep 2026 (Astro AWANI czX-cs96nAM, 31.85 to 38.85 + 42.45 to 44.40, 0.8 s hold) ----------
// Segment A: Whisper (full and tight passes) and Malaysiakini's print agree. Segment B: Whisper is unclear on "nak suruh",
// so no karaoke; the card uses the wording Malaysiakini and AWANI's own title print. Crop hides AWANI's sign-language inset.
const CLIP = 'najib/anwar_2026-09-29_awani.mp4';
export const ANWAR_CUT = 7.0;
export const ANWAR_LEN = 9.85;
const ZOOM = {s: 1.45, ox: '34%', oy: '25%'};

export const Anwar: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const top = ease(t, 0.15, 0.55);
  const a = ease(t, 0.6, 1.0) * (1 - ease(t, ANWAR_CUT - 0.2, ANWAR_CUT));
  const b = ease(t, ANWAR_CUT, ANWAR_CUT + 0.3);
  const note = ease(t, 3.0, 3.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 330, display: 'flex', alignItems: 'center', gap: 16, opacity: top, transform: `translateY(${(1 - top) * -20}px)`}}>
        <div style={{width: 84, height: 84, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${ACCENT}`, flexShrink: 0}}>
          <Img src={staticFile('shared/assets/anwar_2025-10_asean_ccby.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%', filter: 'grayscale(1) contrast(1.1)'}} />
        </div>
        <div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 22, padding: '3px 12px'}}>14 OKT</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, letterSpacing: -1}}>{decode('Anwar mahu Loke kekal', top, frame, 21)}</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, letterSpacing: 1.5, marginTop: 8}}>THE STAR, MALAY MAIL. SEBELUM ITU, 29 SEP:</div>
        </div>
      </div>
      <FloatScreen
        id={id}
        segs={[
          {file: CLIP, src: 0, dur: ANWAR_CUT, tc: 31.85, zoom: ZOOM},
          {file: CLIP, src: ANWAR_CUT, dur: 10.0 - ANWAR_CUT, tc: 42.45, zoom: ZOOM},
        ]}
        chunks={[]}
        label="Rakaman Kuala Lumpur, 29 Sep 2026"
        credit="Video: Astro AWANI"
        tag="PM ANWAR IBRAHIM"
      />
      <div style={{position: 'absolute', left: 72, right: 72, top: 1300, height: 140, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: C.ink, letterSpacing: -0.5}}>
        <div style={{position: 'absolute', inset: 0, opacity: a}}>
          "Apa masalah Anthony Loke? Masalahnya rasuah. Masalahnya <span style={{background: ACCENT, color: C.bg, padding: '0 8px'}}>rompakan dan sakau.</span>"
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: b}}>
          "Yang tak sakau, <span style={{background: ACCENT, color: C.bg, padding: '0 8px'}}>nak suruh letak jawatan.</span>"
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1462, fontFamily: MONO, fontSize: 20, letterSpacing: 1.5, color: ACCENT, opacity: note}}>ANWAR TIDAK MENAMAKAN SESIAPA</div>
    </AbsoluteFill>
  );
};
