import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, ease} from '../../components/lab/hud';
import {PaksiLockup} from '../../components/PaksiLogo';
import {FloatScreen} from '../../components/lab/FloatScreen';
import {HOPE_CHUNKS, HOPE_S} from './clips';

// Line-level graphics that sit on top of the table.

/** S01: the fact is already on screen at the film's first frame. */
export const Hook: React.FC<{id: string}> = () => (
  <div style={{position: 'absolute', left: 72, top: 300, width: W - 144}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 1.02, letterSpacing: -3, color: C.ink}}>
      <span style={{color: C.bg, background: ACCENT, padding: '0 14px'}}>4 pilihan raya</span>
      <br />
      dalam 10 hari.
    </div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, lineHeight: 1.1, letterSpacing: -1, color: C.ink, marginTop: 22}}>Kalau di Malaysia, siapa menang?</div>
  </div>
);

/** S03: his own words, table dimmed behind. */
export const ClipHope: React.FC<{id: string}> = ({id}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'rgba(5,5,5,0.93)'}} />
    <div style={{position: 'absolute', left: 72, top: 520, width: W - 144, fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.12, color: C.ink}}>El-Sayed kepada lawannya, Mike Rogers:</div>
    <FloatScreen id={id} segs={[{file: 'pilihanraya/clips/elsayed_hope.mp4', src: 0, dur: HOPE_S, tc: 9 * 60 + 14}]} chunks={HOPE_CHUNKS} label="Ucapan kemenangan · Michigan" credit="Video: AFP" tag="KLIP" />
    <div style={{position: 'absolute', left: 72, top: 1425, width: W - 144, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.15, color: ACCENT}}>Awak pilih benci, Michigan pilih harapan.</div>
  </AbsoluteFill>
);

const YEAR0 = 1998;
const YEAR1 = 2027;

const Rail: React.FC<{name: string; jail: [number, number][]; mark: number; markText: string; k: number}> = ({name, jail, mark, markText, k}) => {
  const w = W - 144 - 40;
  const x = (y: number) => ((y - YEAR0) / (YEAR1 - YEAR0)) * w;
  return (
    <div style={{position: 'relative', height: 86}}>
      <div style={{position: 'absolute', left: 0, top: 0, fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.ink}}>{name}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 50, height: 6, background: C.dim}} />
      {jail.map(([a, b]) => (
        <div key={a} style={{position: 'absolute', left: x(a), top: 40, width: (x(b) - x(a)) * k, height: 26, background: '#E5484D'}} />
      ))}
      <div style={{position: 'absolute', left: x(mark) - 9, top: 44, width: 18, height: 18, borderRadius: 9, background: ACCENT, opacity: k}} />
      <div style={{position: 'absolute', right: 0, top: 4, fontFamily: MONO, fontSize: 22, color: ACCENT, opacity: k}}>{markText}</div>
    </div>
  );
};

/** S14: both lives on one true-scale rail. Red = in jail. */
export const TwinRail: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const k = ease(frame, at(id, 0.5), at(id, 0.5) + 1.4 * fps);
  return (
    <div style={{position: 'absolute', left: 72, top: 582, width: W - 144, boxSizing: 'border-box', padding: '10px 20px', background: 'rgba(12,12,13,0.96)', border: `2px solid ${ACCENT}`}}>
      <Rail name="LULA" jail={[[2018.26, 2019.85]]} mark={2022.83} markText="Okt 2022: menang presiden" k={k} />
      <Rail name="ANWAR" jail={[[1998.72, 2004.67], [2015.11, 2018.37]]} mark={2022.9} markText="Nov 2022: jadi PM" k={k} />
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 21, color: C.mid, marginTop: 4}}>
        <span>{YEAR0}</span>
        <span style={{color: '#FF8A8E'}}>Merah: dalam penjara</span>
        <span>2026</span>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, color: C.ink, marginTop: 6}}>26 Okt: Anwar ucap tahniah kepada ‘dear friend’ Lula. <span style={{fontFamily: MONO, fontSize: 19, color: C.mid}}>Malay Mail</span></div>
    </div>
  );
};

const BOARD = [
  {place: 'AMERIKA', seal: 'emblem_amerika_syarikat_pd.png', who: 'El-Sayed, Demokrat', match: 'dasar dekat PH, tapi sokong hak LGBT'},
  {place: 'SERBIA', seal: 'emblem_serbia_pd.png', who: 'Senarai Pelajar', match: 'rupa BERSIH, hasil macam PH 2018'},
  {place: 'BRAZIL', seal: 'emblem_brazil_pd.png', who: 'Lula, Parti Pekerja', match: 'cerita Anwar, parti lebih kiri'},
  {place: 'ISRA*EL', seal: null, who: 'Belum ada kerajaan', match: 'tiada padanan parti Malaysia'},
];

/** S22: the user's own closing question over the four rows. */
export const Board: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.86)'}} />
      <div style={{position: 'absolute', left: 72, top: 318, width: W - 144, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.04, letterSpacing: -2.5, color: C.ink}}>
        Anda berminat tentang berita <span style={{color: C.bg, background: ACCENT, padding: '0 12px'}}>mana satu?</span>
      </div>
      <div style={{position: 'absolute', left: 72, top: 640, width: W - 144 - 60, display: 'flex', flexDirection: 'column', gap: 16}}>
        {BOARD.map((b, i) => {
          const k = ease(frame, at(id, 0.3 + i * 0.3), at(id, 0.3 + i * 0.3) + 0.4 * fps);
          return (
            <div key={b.place} style={{opacity: k, transform: `translateX(${(1 - k) * 40}px)`, display: 'flex', alignItems: 'center', gap: 20, padding: '14px 18px', background: 'rgba(22,22,21,0.95)', borderLeft: `6px solid ${ACCENT}`}}>
              <div style={{width: 88, height: 88, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {b.seal ? <Img src={staticFile(`shared/assets/${b.seal}`)} style={{maxWidth: 84, maxHeight: 84, objectFit: 'contain'}} /> : <div style={{width: 72, height: 72, borderRadius: 36, border: `3px solid ${C.mid}`, color: ACCENT, fontFamily: MONO, fontWeight: 600, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>}
              </div>
              <div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 24, letterSpacing: 1, color: ACCENT}}>{b.place}</div>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, lineHeight: 1.1}}>{b.who}</div>
                <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.ink, opacity: 0.8, lineHeight: 1.15}}>{b.match}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const NOVOTE = [
  {who: 'Gaza', can: false},
  {who: 'Tebing Barat', can: false},
  {who: 'Peneroka Yahudi di Tebing Barat', can: true},
];

/** S16b: who gets a vote. */
export const NoVote: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  return (
    <div style={{position: 'absolute', left: 72, top: 590, width: W - 144, display: 'flex', flexDirection: 'column', gap: 12}}>
      {NOVOTE.map((r, i) => {
        const k = ease(frame, at(id, 0.3 + i * 0.9), at(id, 0.3 + i * 0.9) + 0.4 * fps);
        return (
          <div key={r.who} style={{opacity: k, transform: `translateX(${(1 - k) * 40}px)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 18px', background: 'rgba(22,22,21,0.95)', borderLeft: `6px solid ${r.can ? C.mid : ACCENT}`}}>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink}}>{r.who}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: r.can ? C.ink : C.bg, background: r.can ? 'transparent' : ACCENT, padding: '2px 12px', whiteSpace: 'nowrap', border: r.can ? `2px solid ${C.mid}` : 'none'}}>{r.can ? 'BOLEH UNDI' : 'TAK BOLEH UNDI'}</div>
          </div>
        );
      })}
    </div>
  );
};

/** S23: the follow card needs a clean frame, so the table goes dark behind it. */
export const CreditsDark: React.FC<{id: string}> = () => <AbsoluteFill style={{background: 'rgba(5,5,5,0.95)'}} />;

/** Cover layout B: full-bleed table, the claim low on the frame. */
export const PilihanCover: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
    <Img src={staticFile('pilihanraya/cover_table.png')} style={{position: 'absolute', left: 0, top: -400, width: W, height: 1920}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 400, background: `linear-gradient(to bottom, ${C.bg} 84%, rgba(5,5,5,0) 100%)`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 930, bottom: 0, background: `linear-gradient(to bottom, rgba(5,5,5,0) 0%, ${C.bg} 14%)`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1120, width: W - 144}}>
      <div style={{display: 'inline-block', background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 2, padding: '5px 16px'}}>4 PILIHAN RAYA DUNIA</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.02, letterSpacing: -3, color: C.ink, marginTop: 22}}>Kalau di Malaysia,</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 128, lineHeight: 1.02, letterSpacing: -5, color: ACCENT, whiteSpace: 'nowrap'}}>siapa menang?</div>
    </div>
  </div>
);
