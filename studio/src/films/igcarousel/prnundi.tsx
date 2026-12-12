import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (min ~4 s) */
export const DUR = [9, 9, 14, 11, 12, 12];

// IG carousel, RADAR PRN Sarawak (12 Dis 2026). Photo: FOTO: BERNAMA (11 Dis 2026). No maps: photo + typographic slides.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'PRN Sarawak, 12 Dis';
const PHOTO = 'prnundi/baleh.jpg';
const W = 1080 - 2 * P;

/** 1, cover: the Baleh photo, slow push */
export const IgPrnUndi1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 640, overflow: 'hidden'}}>
        <Img src={staticFile(PHOTO)} style={{width: 1080, height: 640, objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${1.0 + 0.08 * k})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 170, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#SARAWAK</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 660}}>
        <Kick>{KICK}, mengundi hari ini</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>PEDALAMAN TUTUP</div>
          <div style={{color: AMBER}}>SEAWAL 11 PAGI</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Slaid 3 ada waktu tutup mengikut kawasan. Simpan sebelum anda keluar mengundi.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>FOTO: BERNAMA, 11 DIS 2026</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what is happening today */
const Fig: React.FC<{at: number; big: string; label: string; src: string; amber?: boolean}> = ({at, big, label, src, amber}) => (
  <Rise at={at} dy={20} style={{marginBottom: 46}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 1, letterSpacing: -3, color: amber ? AMBER : C.ink}}>{big}</div>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: amber ? AMBER : C.mid, marginTop: 6}}>{label}</div>
    <Src style={{marginTop: 4}}>{src}</Src>
  </Rise>
);
export const IgPrnUndi2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, hari ini</Kick>
      <H2 lines={['Sarawak mengundi', 'hari ini.']} size={72} />
      <div style={{marginTop: 50}}>
        <Fig at={0.3} big="53" label="KERUSI DIBERTANDINGKAN" src="PRN SARAWAK KE-13" />
        <Fig at={0.8} big="1,426,632" label="PENGUNDI BERDAFTAR" src="MALAY MAIL, 8 DIS 2026" />
        <Fig at={1.3} big="29" label="KERUSI GPS MENANG TANPA BERTANDING" src="PENAMAAN CALON 28 NOV, SPR VIA FMT" amber />
      </div>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, hours bars: 7.30 pagi to 5.30 petang */
const T0 = 7.5;
const T1 = 17.5;
const pos = (h: number) => ((h - T0) / (T1 - T0)) * W;
type Bar = {label: string; from: number; to: number; toMax?: number; text: string};
const BARS: Bar[] = [
  {label: 'Baleh', from: 7.5, to: 11, toMax: 12, text: '11 pagi atau 12 tengah hari'},
  {label: 'Belaga dan Murum', from: 7.5, to: 12, text: '12 tengah hari'},
  {label: 'Telang Usan dan Mulu', from: 7.5, to: 11, toMax: 14, text: '11 pagi hingga 2 petang'},
  {label: 'Pusat luar bandar lain', from: 7.5, to: 11, toMax: 17, text: '11 pagi hingga 5 petang'},
  {label: 'Bandar dan separa bandar', from: 7.5, to: 17.5, text: '5.30 petang'},
];
export const IgPrnUndi3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, waktu tutup</Kick>
        <H2 lines={['Semua buka 7.30 pagi.', 'Tutup tidak sama.']} size={64} />
        <div style={{marginTop: 46}}>
          {BARS.map((b, i) => {
            const k = prog(t, 0.3 + i * 0.35, 1.2 + i * 0.35, CAMERA);
            const urban = i === BARS.length - 1;
            return (
              <div key={b.label} style={{marginBottom: 38}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                  <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36}}>{b.label}</div>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: urban ? C.mid : AMBER}}>{b.text}</div>
                </div>
                <div style={{position: 'relative', height: 30, marginTop: 10, background: '#1C1C1A'}}>
                  <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: pos(b.toMax ?? b.to), background: urban ? '#55554F' : 'rgba(255,176,0,.3)', transform: `scaleX(${k})`, transformOrigin: 'left', display: b.toMax ? 'block' : 'none'}} />
                  <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: pos(b.to), background: urban ? '#55554F' : AMBER, transform: `scaleX(${k})`, transformOrigin: 'left'}} />
                </div>
              </div>
            );
          })}
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 6}}>
            <span>7.30 pagi</span><span>12 tengah hari</span><span>5.30 petang</span>
          </div>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>WARTA KERAJAAN PERSEKUTUAN 3 DIS VIA THE STAR, 4 DIS 2026</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, evidence: Bernama photo */
export const IgPrnUndi4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, peti undi Baleh</Kick>
        <H2 lines={['Hampir 4 jam untuk', 'satu peti undi.']} size={64} />
        <Rise at={0.4} dy={22} style={{marginTop: 36}}>
          <div style={{width: W, height: 500, overflow: 'hidden', borderRadius: 6, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
            <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%'}} />
          </div>
        </Rise>
        <Rise at={1.0} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>Hampir 4 jam dari IPD Kapit ke Rumah Nisson, Sungai Paku (DUN Baleh). Jalan balak berlumpur dan perahu panjang. Satu peti undi untuk 180 pengundi berdaftar.</p>
        </Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 2.0, 2.5)}}>FOTO: BERNAMA, 11 DIS 2026. VIA SINAR HARIAN</Src>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, the useful slide to save */
const Item: React.FC<{at: number; n: string; head: string; text: string}> = ({at, n, head, text}) => (
  <Rise at={at} dy={18} style={{display: 'flex', gap: 26, marginBottom: 36}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER, width: 44}}>{n}</div>
    <div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1}}>{head}</div>
      <p style={{margin: '8px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mid}}>{text}</p>
    </div>
  </Rise>
);
export const IgPrnUndi5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, simpan</Kick>
        <H2 lines={['Sebelum anda', 'keluar mengundi.']} size={72} />
        <div style={{marginTop: 46}}>
          <Item at={0.3} n="1" head="Pusat buka 7.30 pagi" text="Semua pusat mengundi, tanpa kecuali." />
          <Item at={0.8} n="2" head="Semak pusat anda" text="Guna MySPR Semak (SPR)." />
          <Item at={1.3} n="3" head="Pedalaman, pergi awal" text="Ada pusat tutup 11 pagi." />
          <Item at={1.8} n="4" head="Keputusan pertama" text="Dijangka kira-kira 10 malam." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.2, 2.6)}}>SUMBER: THE STAR, 4 DAN 9 DIS 2026</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, closing question */
export const IgPrnUndi6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={80}
    lines={['Apakah yang patut', 'diubah untuk', <span key="t" style={{color: AMBER}}>pengundi pedalaman?</span>]}
    sources="SUMBER: THE STAR (4, 9 DIS), MALAY MAIL (8 DIS), BERNAMA VIA SINAR HARIAN (11 DIS), FMT. FOTO: BERNAMA"
  />
);

export const IG_PRNUNDI = [IgPrnUndi1, IgPrnUndi2, IgPrnUndi3, IgPrnUndi4, IgPrnUndi5, IgPrnUndi6];
