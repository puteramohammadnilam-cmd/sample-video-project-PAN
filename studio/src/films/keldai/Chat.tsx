import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, ease, pop} from '../../components/lab/hud';

// ---------- L07: how the recruiting goes — a RECONSTRUCTED chat, not real messages ----------
// Every bubble is a reported claim or police account, tagged with case + source on screen:
//  1 ANN 12 Okt: suspect told via a secretive app "there's a job carrying illegal drugs overseas"
//  2 FMT 13 Okt: offered RM8,000 via Telegram · 3 TBS: shoes were provided
//  4 FNN 12 Okt: "airport staff have been paid, so you won't be checked" / "I was relieved when told that"
//  5 NST 28 Sep (Polri): go to the hotel, put the shoes in a red bag, hand over in the lobby ("Madam", Jakarta)
type Msg = {at: number; text: string; tag: string; hot?: boolean; note?: string};
export const CHAT: Msg[] = [
  {at: 1.1, text: 'Ada kerja bawa dadah ke luar negara.', tag: 'Tokyo · dakwaan suspek · ANN'},
  {at: 3.4, text: 'Upah RM8,000.', tag: 'Tokyo · dakwaan suspek · FMT'},
  {at: 4.7, text: 'Kasut disediakan.', tag: 'Tokyo · dakwaan suspek · TBS'},
  {at: 6.0, text: 'Orang airport dah dibayar. Takkan diperiksa.', tag: 'Tokyo · dakwaan suspek · FNN', hot: true, note: 'Suspek, 24, kepada polis: “Saya rasa lega bila diberitahu begitu.”'},
  {at: 9.7, text: 'Sampai hotel, masukkan kasut dalam beg merah. Serah di lobi.', tag: 'Jakarta · arahan "Madam" · polis Indonesia'},
];
export const NOTE_AT = 7.7;
export const REALITY_AT = 13.0;
const TYPING_S = 0.5;
const PHONE = {x: 150, y: 400, w: 780, h: 1110} as const;

const Typing: React.FC<{t: number}> = ({t}) => (
  <div style={{display: 'inline-flex', gap: 8, background: '#1c1b18', borderRadius: 22, padding: '16px 20px'}}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: C.mid, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((t * 6 - i * 0.9) % (Math.PI * 2)))}} />
    ))}
  </div>
);

export const Chat: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const phoneK = ease(t, 0.05, 0.5);
  const typingFor = CHAT.find((m) => t >= m.at - TYPING_S && t < m.at);
  const real = pop(t, REALITY_AT, REALITY_AT + 0.25);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 318, display: 'flex', alignItems: 'center', gap: 12, opacity: ease(t, 0, 0.3)}}>
        <div style={{border: `3px solid ${ACCENT}`, color: ACCENT, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, padding: '3px 12px'}}>LAKONAN SEMULA</div>
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.35}}>Gabungan dakwaan suspek<br />& kenyataan polis · bukan mesej sebenar</div>
      </div>
      <div style={{position: 'absolute', left: PHONE.x, top: PHONE.y, width: PHONE.w, height: PHONE.h, borderRadius: 64, border: '3px solid #34322c', background: '#0b0b0a', boxShadow: '0 40px 100px rgba(0,0,0,0.8), inset 0 0 0 10px #151412', overflow: 'hidden', opacity: phoneK, transform: `translateY(${(1 - phoneK) * 60}px) rotate(${-1.5 * (1 - phoneK)}deg)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150, background: '#141311', borderBottom: '1px solid #2a2824', display: 'flex', alignItems: 'center', gap: 20, padding: '40px 40px 0', boxSizing: 'border-box'}}>
          <div style={{width: 76, height: 76, borderRadius: 38, background: '#2a2824', overflow: 'hidden', position: 'relative', flexShrink: 0}}>
            <div style={{position: 'absolute', left: 25, top: 14, width: 26, height: 26, borderRadius: 13, background: '#55524a'}} />
            <div style={{position: 'absolute', left: 13, top: 44, width: 50, height: 44, borderRadius: '25px 25px 0 0', background: '#55524a'}} />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink}}>Perekrut</div>
            <div style={{fontFamily: SANS, fontSize: 24, color: typingFor ? ACCENT : C.mid}}>{typingFor ? 'sedang menaip…' : 'dalam talian'}</div>
          </div>
          <Img src={staticFile('shared/assets/logo_telegram_mono.svg')} style={{width: 56, height: 56}} />
        </div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 178, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', opacity: 1 - 0.7 * Math.min(1, real)}}>
          {CHAT.filter((m) => t >= m.at).map((m) => {
            const k = pop(t, m.at, m.at + 0.25);
            return (
              <div key={m.at} style={{maxWidth: 600, transformOrigin: '0 100%', transform: `scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2)}}>
                <div style={{background: m.hot ? ACCENT : '#1c1b18', color: m.hot ? C.bg : C.ink, fontFamily: SANS, fontWeight: m.hot ? 800 : 600, fontSize: 36, lineHeight: 1.2, padding: '16px 22px', borderRadius: '8px 28px 28px 28px'}}>{m.text}</div>
                <div style={{fontFamily: MONO, fontSize: 16, letterSpacing: 1, color: ACCENT, textTransform: 'uppercase', marginTop: 6, marginLeft: 6}}>{m.tag}</div>
                {m.note && t >= NOTE_AT ? (
                  <div style={{fontFamily: SANS, fontStyle: 'italic', fontWeight: 500, fontSize: 27, color: C.mid, lineHeight: 1.25, marginTop: 10, marginLeft: 6, maxWidth: 620, opacity: ease(t, NOTE_AT, NOTE_AT + 0.4)}}>↳ {m.note}</div>
                ) : null}
              </div>
            );
          })}
          {typingFor ? <Typing t={t} /> : null}
        </div>
      </div>
      {real > 0 ? (
        <div style={{position: 'absolute', left: PHONE.x + 40, top: PHONE.y + 500, width: PHONE.w - 80, textAlign: 'center', padding: '44px 30px 36px', boxSizing: 'border-box', background: 'rgba(5,5,5,0.86)', borderRadius: 18, boxShadow: '0 30px 80px rgba(0,0,0,0.8)', opacity: Math.min(1, real * 2)}}>
          <div style={{display: 'inline-block', transform: `rotate(-6deg) scale(${1.8 - 0.8 * real})`, border: `6px solid ${ACCENT}`, color: ACCENT, fontFamily: MONO, fontWeight: 500, fontSize: 84, letterSpacing: 6, padding: '0 18px', background: 'rgba(5,5,5,0.85)'}}>DITAHAN</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: C.ink, marginTop: 34, lineHeight: 1.2, textShadow: '0 2px 16px rgba(0,0,0,0.95)', opacity: ease(t, REALITY_AT + 0.4, REALITY_AT + 0.8)}}>Realiti: kastam Haneda curiga tapak kasut terlalu tebal.</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
