import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Face} from '../politik/kit';
import {CLOSING, NotifStory, RECAP, Stamp, tally} from './data';

// Notification parts for the lock screen: glass banner, expanded card, compact read row, summary sheet, question card.
// Generic PAKSI look: no phone-brand logos or trade dress.

const AMB = BRAND.accent;
const INK = C.ink;

export const LIST_X = 64;
export const LIST_W = 856; // right edge x 920: clear of the TikTok rail below y 900
export const LIST_Y = 500;
export const GAP = 12;
export const BANNER_H = 176;
export const COMPACT_H = 88;
export const CARD_H = 1050; // ends at y 1550

// Timing inside one story slot (seconds from the slot start)
export const ROLL_S = 0.9;
export const ARR_AT = 0.7;
export const ARR_S = 0.5;
export const EXPAND_AT = 1.9;
export const EXPAND_S = 0.6;
export const COLLAPSE_S = 0.6;
export const STAMP_AT = EXPAND_AT + 2.4;
export const SHAKE_AT = ARR_AT + 0.45;

export const GLASS: React.CSSProperties = {
  background: 'linear-gradient(180deg, rgba(62,53,42,0.62), rgba(24,20,16,0.7))',
  backdropFilter: 'blur(26px) saturate(1.3)',
  WebkitBackdropFilter: 'blur(26px) saturate(1.3)',
  border: '1px solid rgba(255,255,255,0.16)',
  boxShadow: '0 22px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
};

export const STAMP_STYLE: Record<Stamp, React.CSSProperties> = {
  BERLAKU: {background: AMB, color: C.bg, border: `5px solid ${AMB}`},
  CAKAP: {background: 'rgba(5,5,5,0.5)', color: INK, border: `5px solid ${INK}`},
};

/** PAKSI app icon: amber rounded square with the P mark drawn as a stem and two arms. */
export const AppIcon: React.FC<{size: number; muted?: boolean}> = ({size, muted}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.27, background: muted ? '#5a5346' : AMB, flexShrink: 0, position: 'relative', boxShadow: 'inset 0 -3px 6px rgba(0,0,0,0.18)'}}>
    <div style={{position: 'absolute', left: size * 0.3, top: size * 0.2, width: size * 0.14, height: size * 0.6, background: C.bg, borderRadius: size * 0.03}} />
    <div style={{position: 'absolute', left: size * 0.3, top: size * 0.2, width: size * 0.4, height: size * 0.34, boxSizing: 'border-box', border: `${size * 0.14}px solid ${C.bg}`, borderRadius: `${size * 0.04}px ${size * 0.17}px ${size * 0.17}px ${size * 0.04}px`}} />
  </div>
);

const timeLabel = (s: NotifStory): string => `${s.day} ${s.time}`;
const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
const clamp01 = (k: number): number => Math.max(0, Math.min(1, k));
const ellipsis: React.CSSProperties = {whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'};

export const Stamped: React.FC<{kind: Stamp; size?: number}> = ({kind, size = 48}) => (
  <div style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: 3, lineHeight: 1, padding: `${size * 0.12}px ${size * 0.4}px`, ...STAMP_STYLE[kind]}}>{kind}</div>
);

/** Phases of one notification from u seconds after its slot starts. */
export const phases = (u: number, hold: number) => {
  const arrive = prog(u, ARR_AT, ARR_AT + ARR_S, ARRIVE);
  const expand = prog(u, EXPAND_AT, EXPAND_AT + EXPAND_S, CAMERA);
  const collapse = prog(u, hold - 0.8, hold - 0.8 + COLLAPSE_S, CAMERA);
  const h = lerp(lerp(BANNER_H, CARD_H, expand), COMPACT_H, collapse);
  return {arrive, expand, collapse, h};
};

// ---------- the three faces of one notification ----------
const BannerFace: React.FC<{s: NotifStory}> = ({s}) => (
  <div style={{position: 'absolute', inset: 0, padding: '20px 30px', boxSizing: 'border-box'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <AppIcon size={40} />
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.mid}}>PAKSI</div>
      <div style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 24, color: C.mid}}>{timeLabel(s)}</div>
    </div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.15, color: INK, marginTop: 12, ...ellipsis}}>{s.title}</div>
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: 1.2, color: C.mid, marginTop: 4, ...ellipsis}}>{s.preview}</div>
  </div>
);

const CompactFace: React.FC<{s: NotifStory}> = ({s}) => (
  <div style={{position: 'absolute', inset: 0, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 18}}>
    <AppIcon size={46} muted />
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: '#b9b6ac', flex: 1, minWidth: 0, ...ellipsis}}>{s.title}</div>
    <div style={{fontFamily: MONO, fontSize: 22, color: C.mid, flexShrink: 0}}>{s.time}</div>
  </div>
);

const reveal = (uu: number, a: number, d = 0.45): React.CSSProperties => {
  const k = prog(uu, a, a + d, ARRIVE);
  return {opacity: k, transform: `translateY(${((1 - k) * 18).toFixed(1)}px)`};
};

const CardFace: React.FC<{s: NotifStory; uu: number}> = ({s, uu}) => {
  const stamp = prog(uu, STAMP_AT - EXPAND_AT, STAMP_AT - EXPAND_AT + 0.3, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, padding: '34px 40px 36px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, ...reveal(uu, 0.05)}}>
        <AppIcon size={44} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.mid}}>PAKSI</div>
        <div style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 26, color: C.mid}}>{timeLabel(s)}</div>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1.08, letterSpacing: -1.5, color: INK, marginTop: 30, textWrap: 'balance', ...reveal(uu, 0.2)}}>{s.title}</div>
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 34, lineHeight: 1.25, color: C.mid, marginTop: 12, ...reveal(uu, 0.35)}}>{s.preview}</div>
      {/* middle block: who, then the quote or the number, centred in the space the card has left */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, ...reveal(uu, 0.55)}}>
          {s.photo ? <Face p={s.photo} size={190} /> : <div style={{width: 10, alignSelf: 'stretch', background: AMB}} />}
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: s.photo ? 44 : 38, lineHeight: 1.12, color: INK, minWidth: 0}}>{s.who}</div>
        </div>
        {s.quote ? (
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: s.big ? 44 : 54, lineHeight: 1.16, letterSpacing: -0.5, color: INK, textWrap: 'pretty', ...reveal(uu, 0.85)}}>
            {'“'}
            {s.quote}
            {'”'}
          </div>
        ) : null}
        {s.big ? (
          <div style={{...reveal(uu, 1.1)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: 0.92, letterSpacing: -8, color: AMB, whiteSpace: 'nowrap'}}>{s.big}</div>
            {s.bigLabel ? <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: 1.2, color: INK, marginTop: 12}}>{s.bigLabel}</div> : null}
          </div>
        ) : null}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <div style={{opacity: stamp > 0 ? 1 : 0, transform: `scale(${(1.7 - 0.7 * stamp).toFixed(3)}) rotate(${(-4 * stamp).toFixed(2)}deg)`, transformOrigin: '0 50%'}}>
          <Stamped kind={s.stamp} />
        </div>
        <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.3, color: C.mid, ...reveal(uu, 1.7)}}>{s.source}</div>
      </div>
    </div>
  );
};

/** One story's notification at slot time u: banner, then card, then compact read row. Height and layers follow the phases. */
export const StoryItem: React.FC<{s: NotifStory; u: number; shake: number}> = ({s, u, shake}) => {
  const {expand, collapse, h} = phases(u, s.hold);
  const bannerO = (1 - prog(u, EXPAND_AT, EXPAND_AT + 0.25)) * (u < s.hold - 0.5 ? 1 : 0);
  const cardO = prog(u, EXPAND_AT + 0.25, EXPAND_AT + 0.55) * (1 - prog(u, s.hold - 0.8, s.hold - 0.5));
  const compactO = prog(u, s.hold - 0.45, s.hold - 0.15);
  const radius = lerp(lerp(34, 44, expand), 30, collapse);
  return (
    <div style={{position: 'relative', width: LIST_W, height: h, borderRadius: radius, overflow: 'hidden', transform: `translateX(${shake.toFixed(2)}px)`, ...GLASS}}>
      {bannerO > 0 ? <div style={{opacity: bannerO}}><BannerFace s={s} /></div> : null}
      {cardO > 0 ? <div style={{opacity: cardO}}><CardFace s={s} uu={u - EXPAND_AT} /></div> : null}
      {compactO > 0 ? <div style={{opacity: compactO}}><CompactFace s={s} /></div> : null}
    </div>
  );
};

/** Hook / cover pile: every story title as a faded one-liner, newest on top. */
export const Pile: React.FC<{stories: NotifStory[]; top: number; row?: number; pitch?: number; drift?: string}> = ({stories, top, row = 64, pitch = 72, drift}) => (
  <div style={{position: 'absolute', left: LIST_X, top, width: LIST_W, transform: drift}}>
    {[...stories].reverse().map((s, idx) => (
      <div key={s.id} style={{position: 'absolute', left: 0, top: idx * pitch, width: LIST_W, height: row, borderRadius: 26, opacity: Math.max(0.42, 1 - idx * 0.075), display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box', ...GLASS}}>
        <AppIcon size={38} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: INK, flex: 1, minWidth: 0, ...ellipsis}}>{s.title}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: C.mid, flexShrink: 0}}>{s.time}</div>
      </div>
    ))}
  </div>
);

/** "Ringkasan 24 jam": all rows with their stamp, then the tally counted from data. t = seconds since the sheet starts. */
export const SummarySheet: React.FC<{stories: NotifStory[]; t: number}> = ({stories, t}) => {
  const n = tally(stories);
  const rowAt = (i: number): number => 0.6 + i * 0.22;
  const tallyAt = rowAt(stories.length) + 0.2;
  const tk = prog(t, tallyAt, tallyAt + 0.35, STAMP);
  return (
    <div style={{width: LIST_W, height: CARD_H, borderRadius: 44, position: 'relative', overflow: 'hidden', ...GLASS}}>
      <div style={{padding: '34px 36px 0', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <AppIcon size={44} />
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.mid}}>PAKSI</div>
          <div style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 26, color: C.mid}}>{RECAP.sub}</div>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, letterSpacing: -1.5, color: INK, marginTop: 16}}>{RECAP.title}</div>
      </div>
      <div style={{position: 'absolute', left: 36, right: 36, top: 172}}>
        {stories.map((s, i) => {
          const k = prog(t, rowAt(i), rowAt(i) + 0.35, ARRIVE);
          const sk = prog(t, rowAt(i) + 0.15, rowAt(i) + 0.4, STAMP);
          return (
            <div key={s.id} style={{height: 96, display: 'flex', alignItems: 'center', gap: 20, borderBottom: '1px solid rgba(255,255,255,0.12)', opacity: k, transform: `translateY(${((1 - k) * 16).toFixed(1)}px)`}}>
              <div style={{width: 196, flexShrink: 0, transform: `scale(${(1.5 - 0.5 * sk).toFixed(3)})`, transformOrigin: '0 50%', opacity: sk > 0 ? 1 : 0}}>
                <Stamped kind={s.stamp} size={26} />
              </div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.12, color: INK, minWidth: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{s.title}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 36, bottom: 30, fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -0.5, color: INK, opacity: tk > 0 ? 1 : 0, transform: `scale(${(1.25 - 0.25 * tk).toFixed(3)})`, transformOrigin: '0 50%'}}>
        <span style={{color: AMB}}>{n.BERLAKU} BERLAKU</span>, {n.CAKAP} CAKAP
      </div>
    </div>
  );
};

/** Closing question as one last notification, with an amber reply bar. t = seconds since the card arrives. */
export const QuestionCard: React.FC<{t: number}> = ({t}) => {
  const bar = prog(t, 1.1, 1.6, ARRIVE);
  const caret = Math.floor(t * 2) % 2 === 0 ? 1 : 0.2;
  return (
    <div style={{width: LIST_W, borderRadius: 44, padding: '34px 40px 40px', boxSizing: 'border-box', ...GLASS}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <AppIcon size={44} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.mid}}>PAKSI</div>
        <div style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 26, color: C.mid}}>sekarang</div>
      </div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, color: AMB, marginTop: 28, textTransform: 'uppercase'}}>{CLOSING.kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1.06, letterSpacing: -1.5, color: INK, marginTop: 16}}>{CLOSING.q}</div>
      <div style={{marginTop: 40, height: 104, borderRadius: 52, border: `3px solid ${AMB}`, background: 'rgba(255,176,0,0.14)', display: 'flex', alignItems: 'center', padding: '0 12px 0 34px', boxSizing: 'border-box', opacity: bar, transform: `translateY(${((1 - bar) * 20).toFixed(1)}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: INK, flex: 1}}>
          {CLOSING.reply}
          <span style={{display: 'inline-block', width: 3, height: 34, background: AMB, marginLeft: 6, verticalAlign: 'middle', opacity: caret}} />
        </div>
        <div style={{width: 80, height: 80, borderRadius: 40, background: AMB, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={38} height={38} viewBox="0 0 38 38">
            <path d="M19 31 V8 M9 17 L19 7 L29 17" stroke={C.bg} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export {clamp01};
