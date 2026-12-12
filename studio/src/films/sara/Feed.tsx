import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';
import {ACCENT, GLASS, HudLabel, ease, pop} from '../../components/lab/hud';

// Public YouTube comments, verbatim (research/sara_facts.md). Names and avatars are never shown.
const COMMENTS = [
  {text: 'Kmi mahu tunai...', h: 104},
  {text: 'Syukur Alhamdulillah terima kasih kerajaan Malaysia 👍', h: 104},
  {text: 'Tahun depan Bujang masih x dpat STR..😌😔😭👎', h: 104},
  {text: 'Naikkan sara dan str, harga brg runcit brg dapur pun naik mendadak.. Kerajaan Tarik balik melalui kenaikkan harga brg.', h: 178},
];
export const FMT_AT = 0.4;
export const COMMENT_AT = [2.0, 3.2, 4.4, 5.6];
const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read
const FMT = {file: 'fmt_pilihanraya_2026-10-09.jpg', ratio: 215 / 670, w: 700} as const;
const FEED = {x: 72, y: 884, w: W - 144, h: 480, head: 52, gap: 12} as const;

/** A comment with the commenter blurred out: grey avatar + redaction bar, then the words. */
const Comment: React.FC<{text: string; h: number; k: number}> = ({text, h, k}) => (
  <div style={{height: h, display: 'flex', gap: 16, padding: '14px 18px', background: 'rgba(20,20,18,0.92)', border: `1px solid ${C.line}`, opacity: Math.min(1, k * 1.6), transform: `translateX(${(1 - k) * 60}px)`}}>
    <div style={{width: 44, height: 44, flex: 'none', borderRadius: 22, background: 'radial-gradient(circle at 40% 35%, #8C8C88, #3A3A37)', filter: 'blur(5px)'}} />
    <div style={{flex: 1}}>
      <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
        <div style={{width: 150, height: 14, borderRadius: 7, background: '#5a5a56', filter: 'blur(4px)'}} />
        <div style={{fontFamily: MONO, fontSize: 14, color: C.dim, textTransform: 'uppercase'}}>· nama dikaburkan</div>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.25, color: C.ink, marginTop: 8}}>{text}</div>
    </div>
  </div>
);

/** L10: the economists' headline, then a live feed of public comments — newest at the bottom, older ones scroll up. */
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const fmt = ease(t, FMT_AT, FMT_AT + 0.5);
  const feed = ease(t, COMMENT_AT[0] - 0.4, COMMENT_AT[0]);
  const ks = COMMENT_AT.map((a) => ease(t, a, a + 0.4));
  const filled = COMMENTS.reduce((sum, c, i) => sum + (c.h + FEED.gap) * ks[i], 0);
  const scroll = Math.max(0, filled - (FEED.h - FEED.head - 12));
  return (
    <AbsoluteFill>
      <ScreenshotCard src={`shared/assets/${FMT.file}`} credit={lic[FMT.file].credit} k={fmt} x={72} y={566} w={FMT.w} ratio={FMT.ratio} rotate={-1.2} />
      {fmt > 0 ? <div style={{position: 'absolute', left: 72 + FMT.w - 200, top: 524, transform: `rotate(-1.2deg) scale(${pop(t, FMT_AT + 0.2, FMT_AT + 0.5)})`, background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, padding: '5px 14px', textTransform: 'uppercase'}}>Pakar ekonomi</div> : null}
      {feed > 0 ? (
        <div style={{position: 'absolute', left: FEED.x, top: FEED.y, width: FEED.w, height: FEED.h, ...GLASS, opacity: feed, transform: `translateY(${(1 - feed) * 40}px)`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 18, top: 16}}><HudLabel text="Komen awam · YouTube · 9 Okt 2026" blink={Math.floor(t * 2) % 2 === 1} /></div>
          <div style={{position: 'absolute', left: 12, right: 12, top: FEED.head, bottom: 0, overflow: 'hidden', maskImage: 'linear-gradient(to bottom, transparent, black 14%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 14%)'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 12 - scroll, display: 'flex', flexDirection: 'column', gap: FEED.gap}}>
              {COMMENTS.map((c, i) => (ks[i] > 0 ? <Comment key={i} text={c.text} h={c.h} k={ks[i]} /> : null))}
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
