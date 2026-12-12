import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';
import {CloseSlide} from './parts';
import {A_LINE, B_LINE, CREDIT_VIDEO, C_KICK, C_ROWS, D_CHIP, D_KICK, D_LINES, D_SRC, SIGN} from '../radar/apecsalam/timeline';

/** seconds per slide: words / 3 per second + 1.5 s (min clip length + 2 s on the clip slides) */
export const DUR = [8, 7, 6, 10, 18, 11, 7];

// IG carousel, RADAR DUNIA "Anwar Salam, Takaichi Jelir Lidah" (23 Nov 2026). Strings from films/radar/apecsalam/timeline.ts.
// Never "ejek", "usik", "nakal", "comel", "disambut dingin"; "jelir lidah" always beside "senyum". No AI imagery.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'ANWAR, TAKAICHI, APEC 19 NOV';
const A = (f: string) => staticFile(`ig/apecsalam/${f}`);
const WIN_H = 518; // 920 x 518 = 16:9 window
const CLIP_START = 6; // frames: 0.2 s

/** framed 16:9 window: clip plays once, then the still holds */
const ClipWindow: React.FC<{video: string; still: string; clipFrames: number; rate?: number}> = ({video, still, clipFrames, rate = 1}) => {
  const t = useT();
  const k = prog(t, 0, 0.5, CAMERA);
  const holdAt = (CLIP_START + clipFrames) / IG.fps;
  return (
    <div style={{width: 920, height: WIN_H, background: '#000', overflow: 'hidden', position: 'relative', opacity: k, borderTop: `4px solid ${AMBER}`, boxSizing: 'content-box'}}>
      <Sequence from={CLIP_START} durationInFrames={clipFrames}>
        <OffthreadVideo src={A(video)} muted playbackRate={rate} style={{width: 920, height: WIN_H, objectFit: 'cover'}} />
      </Sequence>
      {t >= holdAt ? <Img src={A(still)} style={{position: 'absolute', inset: 0, width: 920, height: WIN_H, objectFit: 'cover'}} /> : null}
    </div>
  );
};

/** 1, cover: two-shot, headline static from frame 0 */
export const IgApecsalam1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 112, width: 1080, height: 520, overflow: 'hidden'}}>
        <Img src={A('salam.jpg')} style={{width: 1080, height: 607, objectFit: 'cover', transform: `scale(${1.02 + 0.05 * drift})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.7) 0%,rgba(5,5,5,0) 22%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 835, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#APEC</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>RADAR DUNIA, SIDANG APEC, SHENZHEN, 19 NOV</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>ANWAR SALAM,</div>
          <div>TAKAICHI</div>
          <div style={{color: AMBER}}>JELIR LIDAH</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Beliau balas sambil senyum. Video saat santai ini kini tular.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 1.6, 2.2)}}>{CREDIT_VIDEO}</Src>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const ClipSlide: React.FC<{n: number; heads: React.ReactNode[]; video: string; still: string; clipFrames: number; rate?: number; line: string}> = ({n, heads, video, still, clipFrames, rate, line}) => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={heads} />
        <div style={{marginTop: 40}}>
          <ClipWindow video={video} still={still} clipFrames={clipFrames} rate={rate} />
        </div>
        <Src style={{marginTop: 12, opacity: prog(t, 0.5, 0.9)}}>{CREDIT_VIDEO}</Src>
        <Rise at={0.5} dy={18} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.28, fontWeight: 500}}>{line}</p>
        </Rise>
      </div>
      <Chrome n={n} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 2, wide clip once, then palms still */
export const IgApecsalam2: React.FC = () => (
  <ClipSlide n={2} heads={['Anwar menyapa', 'Takaichi.']} video="wide.mp4" still="salam.jpg" clipFrames={120} line={A_LINE} />
);

/** 3, close clip at half speed once, then the tongue still */
export const IgApecsalam3: React.FC = () => (
  <ClipSlide
    n={3}
    heads={['Takaichi senyum', <span key="j">dan <span style={{color: AMBER}}>jelir lidah.</span></span>]}
    video="close.mp4" still="tongue.jpg" clipFrames={52} rate={0.5} line={B_LINE}
  />
);

/** 4, reactions as The Star reported them: two equal rows */
export const IgApecsalam4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{C_KICK}</Kick>
        <H2 lines={['Dua reaksi', 'netizen.']} />
        <Wipe at={0.4} dur={0.8} style={{marginTop: 40}}>
          <div style={{background: '#FFFFFF', padding: '10px 14px', display: 'inline-block'}}>
            <Img src={A('star_head.png')} style={{width: 892, display: 'block', aspectRatio: String(1040 / 362)}} />
          </div>
        </Wipe>
        <Src style={{marginTop: 12, opacity: prog(t, 1.0, 1.4)}}>THE STAR, 23 NOV</Src>
        <div style={{marginTop: 40}}>
          {C_ROWS.map((r, i) => (
            <Rise key={r} at={1.2 + i * 0.5} dy={20} style={{marginBottom: 28}}>
              <div style={{borderLeft: `8px solid ${C.ink}`, background: '#121211', padding: '24px 34px', fontSize: 40, lineHeight: 1.26, fontWeight: 600}}>{r}</div>
            </Rise>
          ))}
        </div>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, Reuters context */
export const IgApecsalam5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{D_KICK}</Kick>
        <H2 lines={['Konteks di Shenzhen.']} size={64} />
        <Wipe at={0.3} dur={0.8} style={{marginTop: 34}}>
          <div style={{position: 'relative', width: 920, height: 330, overflow: 'hidden'}}>
            <Img src={A('reuters.jpg')} style={{width: 920, height: 330, objectFit: 'cover', objectPosition: '50% 15%'}} />
            <div style={{position: 'absolute', left: 0, bottom: 0, fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.85)', color: AMBER, padding: '6px 16px'}}>{D_CHIP}</div>
          </div>
        </Wipe>
        <div style={{marginTop: 34}}>
          {D_LINES.map((l, i) => (
            <Rise key={l} at={0.8 + i * 0.5} dy={16} style={{marginBottom: 22}}>
              <div style={{borderLeft: `6px solid ${i === 2 ? AMBER : C.ink}`, paddingLeft: 26, fontSize: 36, lineHeight: 1.26, fontWeight: 600}}>{l}</div>
            </Rise>
          ))}
        </div>
        <Src style={{marginTop: 8, opacity: prog(t, 2.3, 2.6)}}>{D_SRC}</Src>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, Anwar at APEC: plain type with a dated strip */
export const IgApecsalam6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>ANWAR DI APEC, SHENZHEN</Kick>
        <H2 lines={['Anwar di', 'APEC.']} size={96} />
        <Rise at={0.4} dy={20} style={{marginTop: 54}}>
          <p style={{margin: 0, fontSize: 44, lineHeight: 1.28, fontWeight: 600}}>Anwar ketuai delegasi Malaysia ke Minggu Pemimpin Ekonomi APEC di Shenzhen, 18 hingga 20 November.</p>
        </Rise>
        <Rise at={1.0} dy={16} style={{marginTop: 34}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontSize: 30, color: AMBER}}>
            <span>18 NOV</span>
            <div style={{flex: 1, height: 4, background: AMBER}} />
            <span>20 NOV</span>
          </div>
        </Rise>
        <Rise at={1.6} dy={20} style={{marginTop: 50}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 500}}>Beliau turut bertemu Xi Jinping, Donald Trump dan Vladimir Putin, lapor The Star.</p>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.2, 2.6)}}>THE STAR, 23 NOV</Src>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgApecsalam7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="ANWAR, TAKAICHI, APEC" size={80}
    lines={['Itulah saat santai', 'dari Sidang APEC', 'di Shenzhen.']}
    sources="SUMBER: THE STAR (23 NOV), REUTERS (19 NOV). VIDEO: CNBC-TV18."
  />
);

export const IG_APECSALAM = [IgApecsalam1, IgApecsalam2, IgApecsalam3, IgApecsalam4, IgApecsalam5, IgApecsalam6, IgApecsalam7];
void SIGN;
