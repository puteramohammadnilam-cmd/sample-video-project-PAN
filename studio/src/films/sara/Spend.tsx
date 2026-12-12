import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Brackets, GLASS, HudLabel, clamp, ease, pop, smooth} from '../../components/lab/hud';

// ---------- L09: SARA is spent with MyKad at partner shops; STR is paid as cash ----------
export const CARD_IN_AT = 0.3;
export const TAP_AT = 1.6;
export const PREMIS_AT = 2.2;
export const CASH_AT = 4.0;
const P = {y: 772, h: 540, w: (W - 144 - 24) / 2} as const;
const CARD = {w: 360, h: 226};
const COINS = Array.from({length: 7}, (_, i) => ({x: 40 + ((i * 97) % 300), stack: i, delay: i * 0.12}));

/** Generic chip card (deliberately not the real MyKad design): holo sheen sweeps, then it taps the reader. */
const ChipCard: React.FC<{t: number}> = ({t}) => {
  const k = ease(t, CARD_IN_AT, CARD_IN_AT + 0.7);
  const tap = smooth(t, TAP_AT - 0.35, TAP_AT) - smooth(t, TAP_AT + 0.25, TAP_AT + 0.6);
  const sheen = interpolate(t, [0.6, 2.2], [-60, 160], clamp);
  return (
    <div style={{position: 'absolute', left: (P.w - CARD.w) / 2, top: 70, width: CARD.w, height: CARD.h, perspective: 1200}}>
      <div
        style={{
          position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', opacity: k,
          transform: `translateY(${tap * 120}px) rotateX(${12 + 30 * tap}deg) rotateY(${-70 * (1 - k) - 14 + 6 * Math.sin(t * 1.3)}deg)`,
          background: 'linear-gradient(135deg, #2a2418 0%, #0d0c0a 60%, #1c1608 100%)',
          border: '1px solid rgba(255,214,120,0.45)',
          boxShadow: '0 30px 70px rgba(0,0,0,0.7), 0 0 40px rgba(255,176,0,0.18)',
        }}
      >
        <div style={{position: 'absolute', left: 28, top: 70, width: 58, height: 44, borderRadius: 8, background: 'linear-gradient(135deg, #FFD27A, #B37A00)', boxShadow: 'inset 0 0 0 2px rgba(0,0,0,0.25)'}} />
        <div style={{position: 'absolute', left: 28, top: 22, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: ACCENT, letterSpacing: 1}}>SARA</div>
        <div style={{position: 'absolute', left: 28, bottom: 22, fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: C.mid}}>•••• •••• ••••</div>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{position: 'absolute', right: 30 - i * 9, top: 72 - i * 9, width: 24 + i * 18, height: 24 + i * 18, borderRadius: '50%', border: '3px solid rgba(242,241,236,0.5)', borderLeftColor: 'transparent', borderBottomColor: 'transparent', transform: 'rotate(45deg)'}} />
        ))}
        <div style={{position: 'absolute', top: -40, bottom: -40, left: `${sheen}%`, width: '45%', transform: 'skewX(-18deg)', background: 'linear-gradient(90deg, transparent, rgba(255,214,120,0.35), rgba(255,255,255,0.25), transparent)'}} />
      </div>
    </div>
  );
};

export const CashCard: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const left = ease(t, 0.1, 0.5);
  const right = ease(t, CASH_AT - 0.4, CASH_AT);
  const ok = pop(t, TAP_AT, TAP_AT + 0.3);
  const premis = Math.round(15000 * smooth(t, PREMIS_AT, PREMIS_AT + 0.9));
  return (
    <AbsoluteFill>
      {/* SARA */}
      <div style={{position: 'absolute', left: 72, top: P.y, width: P.w, height: P.h, ...GLASS, opacity: left, transform: `translateY(${(1 - left) * 50}px)`}}>
        <div style={{position: 'absolute', left: 20, top: 18}}><HudLabel text="SARA · kredit MyKad" /></div>
        <ChipCard t={t} />
        <div style={{position: 'absolute', left: 50, right: 50, top: 340, height: 64, background: '#121210', border: `2px solid ${ok > 0 ? ACCENT : C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: ok > 0 ? '0 0 40px rgba(255,176,0,0.4)' : 'none'}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1, color: ok > 0 ? ACCENT : C.dim, transform: `scale(${ok > 0 ? 0.9 + 0.1 * ok : 1})`}}>{ok > 0 ? '✓ BARANGAN KEPERLUAN' : 'SEDIA'}</div>
        </div>
        <div style={{position: 'absolute', left: 20, right: 20, top: 432, opacity: ease(t, PREMIS_AT, PREMIS_AT + 0.3)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: C.ink, letterSpacing: -1}}>{premis.toLocaleString('en-US')}</div>
          <div style={{fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>premis rakan niaga</div>
        </div>
      </div>
      {/* STR */}
      <div style={{position: 'absolute', left: 72 + P.w + 24, top: P.y, width: P.w, height: P.h, ...GLASS, opacity: right, transform: `translateY(${(1 - right) * 50}px)`}}>
        <div style={{position: 'absolute', left: 20, top: 18}}><HudLabel text="STR · tunai" /></div>
        {COINS.map((c, i) => {
          const d = ease(t, CASH_AT + c.delay, CASH_AT + c.delay + 0.35);
          if (d <= 0) return null;
          return (
            <div key={i} style={{position: 'absolute', left: P.w / 2 - 55 + (i % 2 ? 10 : -10), top: 330 - i * 26 - (1 - d) * 300, width: 110, height: 34, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 35%, #FFE3A3, #FFB000 45%, #8A5A00)', border: '2px solid #7a5000', boxShadow: '0 6px 0 #6b4600', opacity: Math.min(1, d * 2)}} />
          );
        })}
        <div style={{position: 'absolute', left: 20, right: 20, top: 432, opacity: ease(t, CASH_AT + 0.6, CASH_AT + 0.9)}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: ACCENT, letterSpacing: -1}}>Tunai</div>
          <div style={{fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>dibayar terus kepada penerima</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L11: STR portal — online applications from 15 Oct ----------
const IMG = {w: 800, h: 448};
const B = {x: 72, y: 730, w: W - 144, bar: 46} as const;
const SCALE = B.w / IMG.w;
const MARK = {x: 84, y: 348, w: 134, h: 22}; // "15 Oktober 2026." in the screenshot (image px)
export const PORTAL_SCAN_AT = 0.6;
export const PORTAL_MARK_AT = 1.8;
export const DATE_AT = 2.6;

export const Portal: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, 0, 0.6);
  const scan = interpolate(t, [PORTAL_SCAN_AT, PORTAL_SCAN_AT + 1], [0, 1], clamp);
  const mark = interpolate(t, [PORTAL_MARK_AT, PORTAL_MARK_AT + 0.35], [0, 1], clamp);
  const date = pop(t, DATE_AT, DATE_AT + 0.35);
  const h = IMG.h * SCALE;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: B.x, top: B.y, width: B.w, height: B.bar + h, perspective: 2200}}>
        <div style={{position: 'absolute', inset: 0, opacity: k, transform: `rotateX(${4 + 12 * (1 - k)}deg) rotateY(${6 - 4 * smooth(t, 0, 6) + 26 * (1 - k)}deg)`, boxShadow: '0 40px 100px rgba(0,0,0,0.75), 0 0 60px rgba(255,176,0,0.2)', border: `2px solid ${C.dim}`, background: '#0f0f0e'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: B.bar, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
            {[0, 1, 2].map((i) => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: i === 0 ? ACCENT : C.dim}} />)}
            <div style={{marginLeft: 12, flex: 1, height: 28, borderRadius: 14, background: '#1c1c1a', display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: 17, color: C.ink}}>🔒 bantuantunai.hasil.gov.my</div>
          </div>
          <div style={{position: 'absolute', left: 0, top: B.bar, width: B.w, height: h, overflow: 'hidden'}}>
            <Img src={staticFile('shared/assets/portal_str_2026-10-10.jpg')} style={{width: B.w, height: h, display: 'block'}} />
            {mark > 0 ? <div style={{position: 'absolute', left: (MARK.x - 6) * SCALE, top: (MARK.y - 4) * SCALE, width: (MARK.w + 12) * SCALE * mark, height: (MARK.h + 8) * SCALE, background: ACCENT, mixBlendMode: 'multiply', opacity: 0.9}} /> : null}
            {mark > 0 ? <Brackets x={(MARK.x - 14) * SCALE} y={(MARK.y - 10) * SCALE} w={(MARK.w + 28) * SCALE} h={(MARK.h + 20) * SCALE} size={16} o={mark} /> : null}
            {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: scan * h - 2, height: 4, background: ACCENT, boxShadow: '0 0 26px 8px rgba(255,176,0,0.6)'}} /> : null}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: B.x, top: B.y + B.bar + h + 14, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase', opacity: k}}>Tangkap layar: bantuantunai.hasil.gov.my · 10 Okt 2026</div>
      {date > 0 ? (
        <div style={{position: 'absolute', right: 96, top: B.y + B.bar + h - 150, width: 230, transform: `scale(${1.5 - 0.5 * date}) rotate(${3 * date}deg)`, opacity: Math.min(1, date * 1.5), background: ACCENT, color: C.bg, textAlign: 'center', padding: '10px 0 14px', boxShadow: '0 30px 70px rgba(0,0,0,0.7), 0 0 60px rgba(255,176,0,0.5)'}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 2}}>DALAM TALIAN</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 1, letterSpacing: -4}}>15</div>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3}}>OKT 2026</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
