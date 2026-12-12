import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second, plus the motion */
export const DUR = [10, 10, 13, 15, 7, 11, 10];

// IG carousel, RADAR panjat rangka cermin KLIA (post Ahad 29 Nov 2026). Same rules as the film (research/plan_kliapanjat*.md,
// stills_kliapanjat_advisor.md): 4.56 = the incident time, never "panjat pukul"; no "terlepas penerbangan"; the friend's account is
// never a diagnosis; no "Spider-Man"; head blurred on the real still; the 3D picture says ILUSTRASI.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'Panjat rangka cermin KLIA';
const POLIS = 'KETUA POLIS DAERAH KLIA, 29 NOV';

/** 1, cover: the film's 3D set (illustration), headline static from frame 0 */
export const IgKliaPanjat1: React.FC = () => {
  const t = useT();
  const push = 1.0 + 0.02 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  const w = IG.w - 2 * P;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 130, width: w, height: 560, overflow: 'hidden', border: '2px solid #2A2A28'}}>
        <Img src={staticFile('kliapanjat/cover3d.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%', transform: `scale(${push})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(5,5,5,0.92) 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 706}}>ILUSTRASI, BUKAN RAKAMAN SEBENAR</Src>
      <div style={{position: 'absolute', right: P, top: 590, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#KLIA</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 770}}>
        <Kick>KLIA, Sabtu 28 Nov</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.0, letterSpacing: -2}}>
          <div style={{color: AMBER}}>Panjat rangka cermin KLIA,</div>
          <div>kira-kira sejam sebelum jadual penerbangan pulangnya</div>
        </div>
        <Rise at={0.7} dy={16}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Lelaki warga Nepal berusia 50 tahun, kata polis.</p>
        </Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Row: React.FC<{at: number; text: string; src: string; edge?: string; time?: string}> = ({at, text, src, edge = AMBER, time}) => (
  <Rise at={at} dy={14} style={{marginTop: 22}}>
    <div style={{background: '#121211', borderLeft: `8px solid ${edge}`, padding: '18px 26px'}}>
      {time ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: AMBER, marginBottom: 6}}>{time}</div> : null}
      <div style={{fontSize: 37, lineHeight: 1.28, fontWeight: 700}}>{text}</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 8}}>{src}</div>
    </div>
  </Rise>
);

/** 2, the two times police gave */
export const IgKliaPanjat2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, masa`}</Kick>
      <H2 lines={['Sabtu, 28 November']} />
      <Row at={0.3} time="4.56 PTG" text="Kejadian berlaku di bangunan satelit KLIA." src={POLIS} />
      <Row at={0.6} time="6.00 PTG" edge={C.ink} text="Jadual penerbangannya pulang ke Nepal." src={POLIS} />
      <Rise at={1.0} dy={10} style={{marginTop: 22}}>
        <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, color: C.mid, border: '2px dashed #8C8C88', padding: '4px 12px'}}>LEBIH KURANG SEJAM, DIKIRA PAKSI</div>
      </Rise>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, what happened next, per police */
export const IgKliaPanjat3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, kata polis`}</Kick>
      <H2 lines={['Selepas itu']} />
      <Row at={0.3} text="Pengawal keselamatan terminal datang dan tenangkan dia, kemudian bawa dia ke balai polis Terminal 1." src={POLIS} />
      <Row at={0.6} edge={C.ink} text="Dia dibawa ke Hospital Kajang dan ditempatkan di wad psikiatrik untuk rawatan lanjut." src={POLIS} />
      <Row at={0.9} text="Kedutaan Nepal sudah dimaklumkan." src={POLIS} />
    </div>
    <Chrome n={3} total={TOTAL} />
  </Page>
);

const Col: React.FC<{at: number; head: string; color: string; dashed?: boolean; rows: string[]; note?: string}> = ({at, head, color, dashed, rows, note}) => (
  <Rise at={at} dy={14} style={{marginTop: 26}}>
    <div style={{border: `3px ${dashed ? 'dashed' : 'solid'} ${color}`, padding: '18px 24px'}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color}}>{head}</div>
      {rows.map((r) => (
        <div key={r} style={{fontSize: 36, lineHeight: 1.28, fontWeight: 700, marginTop: 10}}>{r}</div>
      ))}
      {note ? <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 10}}>{note}</div> : null}
    </div>
  </Rise>
);

/** 4, what a friend said vs what nobody has said */
export const IgKliaPanjat4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, yang diketahui`}</Kick>
      <H2 lines={['Cerita rakan, dan', 'yang belum dinyatakan']} size={66} />
      <Col at={0.3} head="KATA RAKANNYA, MENURUT POLIS" color={C.ink} rows={['Dia ada masalah mental sejak beberapa bulan lepas dan enggan terima rawatan.']} note="BUKAN PENGESAHAN DOKTOR" />
      <Col at={0.7} head="TIDAK DINYATAKAN POLIS" color="#8C8C88" dashed rows={['Berapa tinggi dia memanjat.', 'Bagaimana dia turun.', 'Sama ada penerbangan terjejas.']} />
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

/** 5, the real artifact: a still from the viral video, head blurred */
export const IgKliaPanjat5: React.FC = () => {
  const t = useT();
  const push = 1.0 + 0.02 * prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{`${KICK}, video tular`}</Kick>
        <H2 lines={['Rakaman orang ramai']} />
      </div>
      <div style={{position: 'absolute', left: P, top: 440, width: IG.w - 2 * P, height: 613, overflow: 'hidden', border: '2px solid #2A2A28'}}>
        <Img src={staticFile('kliapanjat/video_still.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
      </div>
      <Src style={{position: 'absolute', left: P, right: P, top: 1076}}>VIDEO: THREADS (SYAMDUT). TANGKAPAN LAYAR: FMT. WAJAH DIKABURKAN OLEH PAKSI.</Src>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6, the useful slide to save */
export const IgKliaPanjat6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 230}}>
      <Kick>{`${KICK}, sokongan emosi`}</Kick>
      <Rise at={0.2} dy={18}>
        <div style={{marginTop: 40, fontSize: 48, fontWeight: 700, color: C.mid}}>Talian HEAL</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 220, lineHeight: 1, letterSpacing: -8, color: AMBER}}>15555</div>
        <div style={{fontSize: 48, fontWeight: 700, marginTop: 10}}>Setiap hari, 8 pagi hingga 12 malam.</div>
      </Rise>
      <Rise at={0.6} dy={12} style={{marginTop: 36}}>
        <div style={{fontSize: 36, lineHeight: 1.3, fontWeight: 600, color: C.mid}}>Untuk sokongan emosi, anda boleh telefon talian Kementerian Kesihatan ini.</div>
        <Src style={{marginTop: 10}}>SUMBER: KEMENTERIAN KESIHATAN MELALUI THE STAR (22 OKT 2026)</Src>
      </Rise>
      <Rise at={1.6} dy={16} style={{marginTop: 28}}>
        <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
          <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
          Simpan dan kongsi slide ini.
        </div>
      </Rise>
    </div>
    <Chrome n={6} total={TOTAL} />
  </Page>
);

export const IgKliaPanjat7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={68}
    lines={['Polis minta orang ramai', <span key="k" style={{color: AMBER}}>jangan buat spekulasi tentang kejadian ini.</span>]}
    note="Kami akan kemas kini kalau ada maklumat baharu."
    sources="SUMBER: KETUA POLIS DAERAH KLIA (29 NOV) VIA KOSMO, FMT DAN THE STAR."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_KLIAPANJAT = [IgKliaPanjat1, IgKliaPanjat2, IgKliaPanjat3, IgKliaPanjat4, IgKliaPanjat5, IgKliaPanjat6, IgKliaPanjat7];
