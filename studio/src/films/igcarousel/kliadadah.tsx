import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 16, 10, 8, 12, 8];

// IG carousel, RADAR 16 kes seludup dadah ditumpaskan di KLIA (26 Nov 2026). Only facts from the Home Minister's
// written replies of 25 Nov 2026 (The Star, DagangNews, 26 Nov). No flags or seals for the 10 destinations.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'KLIA, DADAH';
const MAP = 'ig/kliadadah/klia.jpg';

/** static swipe cue (kit Chrome version bobs; this one fades in once) */
const SwipeCue: React.FC = () => {
  const t = useT();
  return <div style={{position: 'absolute', right: P, bottom: 56, fontFamily: MONO, fontSize: 26, color: AMBER, zIndex: 5, opacity: prog(t, 2.6, 3.2)}}>Swipe</div>;
};

/** 1 · cover: KLIA satellite band drifting slowly, hook static from frame 0 */
export const IgKliadadah1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile(MAP)} style={{width: 1080, height: 1555, objectFit: 'cover', marginTop: -330, transform: `scale(${1.04 + 0.08 * drift}) translateY(${-40 * drift}px)`, filter: 'brightness(.85)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#KLIA</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{KICK} · Jawapan KDN, 25 Nov 2026</Kick>
        <div style={{margin: '22px 0 26px', fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>16 kes seludup dadah</div>
          <div style={{color: AMBER}}>ditumpaskan di KLIA.</div>
        </div>
        <Rise at={0.5} dy={16}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, color: C.mid}}>Apa disahkan dan apa belum: slide 3. Terbang dari KLIA? <span style={{color: C.ink, fontWeight: 700}}>Slide 6</span>.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 1.0, 1.6)}}>IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS</Src>
      <SwipeCue />
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const AGENCIES = ['AKPS', 'AVSEC', 'Polis', 'Kastam', 'Perhilitan'];

/** 2 · what happened: operation, dates, the five agencies */
export const IgKliadadah2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Apa yang berlaku</Kick>
        <H2 size={66} lines={['Saringan penuh di KLIA,', '10 Ogos hingga', '13 November.']} />
        <Body at={0.3} style={{marginTop: 44, fontSize: 40}}>Operasi Task Force Saringan 100 Peratus: bagasi daftar masuk dan badan penumpang diperiksa penuh, bagi penerbangan terpilih.</Body>
        <div style={{marginTop: 44, fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 2, opacity: prog(t, 0.9, 1.2)}}>LIMA AGENSI</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 16}}>
          {AGENCIES.map((a, i) => (
            <Stamp key={a} at={1.0 + i * 0.25} style={{transformOrigin: 'center'}}>
              <div style={{border: `2px solid ${AMBER}`, color: C.ink, fontFamily: MONO, fontSize: 32, padding: '10px 22px'}}>{a}</div>
            </Stamp>
          ))}
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.2, 2.8)}}>SUMBER: JAWAPAN BERTULIS KDN, 25 NOV, MELALUI THE STAR</Src>
      <SwipeCue />
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3 · board: what KDN said vs what the reply does not say */
export const IgKliadadah3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK} · Disahkan, belum diketahui`} title={['Apa kata KDN,', 'apa belum diketahui.']} size={32}
    note="BERDASARKAN JAWAPAN BERTULIS 25 NOV"
    rows={[
      {chip: 'ok', label: 'DISAHKAN · KATA KDN', text: '16 kes seludup dadah ditumpaskan: 436.66 kg, RM34.89 juta.'},
      {chip: 'ok', label: 'DISAHKAN · KATA KDN', text: 'Diliputi 4,569 penerbangan, 711,160 bagasi daftar masuk dan 483,119 pemeriksaan badan penumpang.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Jenis dadah, ditemui dalam apa, dan berapa orang ditahan.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Sama ada operasi diteruskan selepas 13 November.'},
    ]}
  />
);

const DEST = ['Indonesia', 'London', 'Paris', 'Singapura', 'Kolkata', 'Tiruchirapalli', 'Delhi', 'Hong Kong', 'Doha', 'Auckland'];
const ROW_H = 64;
const LIST_Y = 150; // inside the list block

/** 4 · the 10 destinations: plain list, white lines from KLIA, no flags */
export const IgKliadadah4: React.FC = () => {
  const t = useT();
  const H = DEST.length * ROW_H;
  const nodeX = 150;
  const nameX = 400;
  const cy = H / 2;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Penerbangan disaring</Kick>
        <H2 size={62} lines={['10 destinasi yang', 'penerbangannya disaring.']} />
        <div style={{position: 'relative', marginTop: 44, height: H}}>
          <svg width={920} height={H} style={{position: 'absolute', left: 0, top: 0}}>
            {DEST.map((d, i) => {
              const y = i * ROW_H + ROW_H / 2;
              const k = prog(t, 0.3 + i * 0.15, 0.8 + i * 0.15, ARRIVE);
              return <line key={d} x1={nodeX} y1={cy} x2={nameX - 24} y2={y} stroke="#FFFFFF" strokeWidth={2} opacity={k * 0.9} />;
            })}
          </svg>
          <div style={{position: 'absolute', left: 0, top: cy - 36, width: nodeX, height: 72, boxSizing: 'border-box', border: `3px solid ${AMBER}`, background: C.bg, fontFamily: MONO, fontSize: 34, color: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>KLIA</div>
          {DEST.map((d, i) => (
            <Rise key={d} at={0.4 + i * 0.15} dy={10} dur={0.5} style={{position: 'absolute', left: nameX, top: i * ROW_H, height: ROW_H, display: 'flex', alignItems: 'center'}}>
              <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 40}}>{d}</span>
            </Rise>
          ))}
        </div>
        <Rise at={2.0} dy={12} style={{marginTop: 34}}>
          <p style={{margin: 0, fontFamily: MONO, fontSize: 28, lineHeight: 1.4, color: AMBER, letterSpacing: 1}}>PENERBANGAN YANG DISARING, BUKAN LALUAN DADAH</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.2, 2.8)}}>SUMBER: JAWAPAN BERTULIS KDN, 25 NOV</Src>
      <SwipeCue />
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5 · hero figure: 16 kes, shown whole, with weight, value and bags checked */
export const IgKliadadah5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img={MAP} dur={DUR[4]} position="center 40%" dim={0.4} gray={false} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Hasil saringan</Kick>
        <H2 size={62} lines={['Hasil, 10 Ogos hingga', '13 November.']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 520}}>
        <Stamp at={0.3} style={{display: 'flex', alignItems: 'baseline', gap: 28}}>
          <span style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 330, lineHeight: 0.9, letterSpacing: -10}}>16</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.05}}>kes seludup<br />dadah</span>
        </Stamp>
        <Rise at={0.9} dy={24} style={{marginTop: 40}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.05, letterSpacing: -2}}>436.66 kg</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.05, letterSpacing: -2, color: AMBER}}>RM34.89 juta</div>
        </Rise>
        <Body at={1.5} style={{marginTop: 34, fontSize: 40, fontWeight: 600}}>Dalam operasi yang memeriksa 4,569 penerbangan.</Body>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.2, 2.8)}}>SUMBER: KDN, THE STAR, 26 NOV</Src>
      <SwipeCue />
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6 · useful slide to save */
export const IgKliadadah6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Simpan slide ini</Kick>
        <H2 lines={['Terbang dari KLIA?']} />
        <Body at={0.3} style={{marginTop: 40, fontSize: 46, fontWeight: 700}}>Sepanjang operasi, beg dan badan penumpang diperiksa.</Body>
        <Rise at={1.0} dy={14} style={{marginTop: 34}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, color: C.mid}}>Operasi 10 Ogos hingga 13 November, bagi penerbangan terpilih ke 10 destinasi. Jawapan KDN tidak menyatakan sama ada ia diteruskan.</p>
        </Rise>
        <Stamp at={1.7} style={{marginTop: 54, transformOrigin: 'left center'}}>
          <div style={{background: AMBER, color: C.bg, padding: '28px 36px'}}>
            <div style={{fontFamily: MONO, fontSize: 28, letterSpacing: 2}}>PERINGATAN PAKSI</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.05, marginTop: 10}}>Jangan bawa beg atau barang orang lain.</div>
          </div>
        </Stamp>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 700, opacity: prog(t, 2.2, 2.8)}}>SUMBER: JAWAPAN BERTULIS KDN, 25 NOV</Src>
      <SwipeCue />
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgKliadadah7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={`${KICK} · Soalan untuk anda`} size={84}
    lines={['Berapa lama saringan', 'penuh di KLIA', <span key="k" style={{color: AMBER}}>patut diteruskan?</span>]}
    note="Tulis di ruang komen."
    sources="SUMBER: THE STAR, 26 NOV 2026. DAGANGNEWS, 26 NOV 2026. JAWAPAN BERTULIS KDN, 25 NOV 2026."
    more="PAUTAN PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_KLIADADAH = [IgKliadadah1, IgKliadadah2, IgKliadadah3, IgKliadadah4, IgKliadadah5, IgKliadadah6, IgKliadadah7];
