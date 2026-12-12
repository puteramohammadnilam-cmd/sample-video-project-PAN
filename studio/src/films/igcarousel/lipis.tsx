import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 10, 12, 10, 12, 8];

// IG carousel, RADAR Kuala Lipis (post Sabtu 28 Nov 2026). Same rules as the film (research/plan_lipis*.md): two separate
// incidents, crash time only as "kira-kira 9.56 malam Jumaat" (no date), no victim details, no cause, no Benta link,
// Kechau 6 location approximate. Real Bomba photos only (death story: no illustration).
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Dua kejadian di Kuala Lipis';
const SRC = 'SUMBER: BOMBA PAHANG, LAPORAN SINAR HARIAN (28 NOV)';

/** 1, cover: the film's map (three pins), headline static from frame 0 */
export const IgLipis1: React.FC = () => {
  const t = useT();
  const push = 1.0 + 0.02 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 130, width: IG.w - 2 * P, height: Math.round(((IG.w - 2 * P) * 600) / 1080), overflow: 'hidden', border: '2px solid #2A2A28'}}>
        <Img src={staticFile('ig/lipis/map.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(5,5,5,0.92) 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 716, fontSize: 26}}>IMEJ SATELIT: ESRI, MAXAR. LOKASI ANGGARAN</Src>
      <div style={{position: 'absolute', right: P, top: 600, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Bomba</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 770}}>
        <Kick>Kenyataan Bomba Pahang</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: 1.04, letterSpacing: -2}}>
          <div><span style={{color: AMBER}}>Rumah terbakar:</span> 11 selamat.</div>
          <div>Kereta masuk gaung: seorang maut.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Dua kejadian berasingan di Kuala Lipis, Pahang.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Photo: React.FC<{src: string; pos?: string}> = ({src, pos = '50% 50%'}) => {
  const t = useT();
  const push = 1.0 + 0.03 * prog(t, 0, 2.6, CAMERA);
  return (
    <div style={{marginTop: 24, height: 330, overflow: 'hidden', border: '2px solid #2A2A28'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${push})`}} />
    </div>
  );
};

const LogRow: React.FC<{at: number; time: string; text: string}> = ({at, time, text}) => (
  <Rise at={at} dy={12} style={{marginTop: 18, display: 'flex', gap: 22}}>
    <div style={{width: 170, flex: '0 0 170px', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: AMBER, borderLeft: `4px solid ${AMBER}`, paddingLeft: 14, lineHeight: 1.4}}>{time}</div>
    <div style={{fontSize: 36, lineHeight: 1.28, fontWeight: 700}}>{text}</div>
  </Rise>
);

/** 2, kejadian 1: fire log */
export const IgLipis2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Kick>{`${KICK}, kejadian 1`}</Kick>
      <H2 size={64} lines={['Kechau 6, Jumaat 27 Nov']} />
      <Photo src="ig/lipis/fire.jpg" pos="50% 60%" />
      <Src style={{marginTop: 6}}>FOTO: BOMBA PAHANG</Src>
      <LogRow at={0.3} time="3.20 PTG" text="Bomba terima panggilan kecemasan." />
      <LogRow at={0.6} time="4.00 PTG" text="Api berjaya dikawal." />
      <LogRow at={0.9} time="4.26 PTG" text="Bantuan Balai Sungai Koyan tiba untuk padam saki-baki api." />
      <LogRow at={1.2} time="5.36 PTG" text="Operasi tamat." />
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, one hero figure: 11 residents safe */
export const IgLipis3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 230}}>
      <Kick>{`${KICK}, Kechau 6`}</Kick>
      <Rise at={0.2} dy={18}>
        <div style={{marginTop: 40, fontSize: 48, fontWeight: 700, color: C.mid}}>Semua</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 220, lineHeight: 1, letterSpacing: -9, color: AMBER}}>11</div>
        <div style={{fontSize: 48, fontWeight: 700, marginTop: 10}}>penghuni selamat.</div>
      </Rise>
      <Rise at={0.6} dy={12} style={{marginTop: 36}}>
        <div style={{fontSize: 36, lineHeight: 1.3, fontWeight: 600, color: C.mid}}>Empat rumah separuh kekal dalam satu deretan. Dua musnah sepenuhnya, dua lagi 90% dan 80%. Lima kenderaan turut musnah.</div>
        <Src style={{marginTop: 10}}>{SRC}</Src>
      </Rise>
    </div>
    <Chrome n={3} total={TOTAL} />
  </Page>
);

/** 4, kejadian 2: crash log (no date digits, no victim details) */
export const IgLipis4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Kick>{`${KICK}, kejadian 2`}</Kick>
      <H2 size={60} lines={['Kira-kira 9.56 malam Jumaat']} />
      <Photo src="ig/lipis/crash.jpg" pos="40% 45%" />
      <Src style={{marginTop: 6}}>FOTO: BOMBA PAHANG</Src>
      <LogRow at={0.3} time="KERETA" text="Terbabas, terbalik masuk gaung di Jalan Utama Kampung Berchang." />
      <LogRow at={0.6} time="TERSEPIT" text="Seorang dikeluarkan bomba. KKM sahkan dia meninggal dunia." />
      <LogRow at={0.9} time="CEDERA" text="Dua lagi dibawa ke hospital." />
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

const Board: React.FC<{at: number; head: string; edge: string; items: string[]}> = ({at, head, edge, items}) => (
  <Rise at={at} dy={14} style={{marginTop: 26}}>
    <div style={{background: '#121211', borderLeft: `8px solid ${edge}`, padding: '18px 26px'}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: edge, marginBottom: 8}}>{head}</div>
      {items.map((s) => (
        <div key={s} style={{fontSize: 35, lineHeight: 1.32, fontWeight: 700}}>{`• ${s}`}</div>
      ))}
    </div>
  </Rise>
);

/** 5, disahkan vs belum dinyatakan */
export const IgLipis5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, apa yang kita tahu`}</Kick>
      <H2 lines={['Setakat Sabtu pagi']} />
      <Board at={0.3} head="KATA BOMBA PAHANG" edge={AMBER} items={['Dua kejadian berasingan.', 'Kedua-duanya dijawab Balai Bomba Kuala Lipis.', 'Bomba bergerak 26 km ke lokasi kereta masuk gaung.']} />
      <Board at={0.7} head="BELUM DINYATAKAN" edge={C.ink} items={['Punca kebakaran.', 'Punca kereta terbabas.', 'Lokasi tepat perumahan Kechau 6.', 'Kenyataan polis.']} />
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgLipis6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={72}
    lines={['Takziah kepada keluarga mangsa', <span key="k" style={{color: AMBER}}>di Kampung Berchang.</span>]}
    note="Bomba belum nyatakan punca. Kami kemas kini bila ada."
    sources={SRC}
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_LIPIS = [IgLipis1, IgLipis2, IgLipis3, IgLipis4, IgLipis5, IgLipis6];
