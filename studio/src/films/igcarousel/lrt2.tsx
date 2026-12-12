import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 14, 9, 11, 10];

// IG carousel, RADAR dua insiden landasan LRT (post Sabtu 28 Nov 2026). Same rules as the film (research/plan_lrt2*.md):
// "warga China" once as a police line only; both Pandan Jaya times; PIES steps as one unnumbered group; "pitam" = press reports.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Dua insiden landasan LRT';

/** 1, cover: the film's map (two pins), headline static from frame 0 */
export const IgLrt21: React.FC = () => {
  const t = useT();
  const push = 1.0 + 0.02 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 130, width: IG.w - 2 * P, height: Math.round(((IG.w - 2 * P) * 600) / 1080), overflow: 'hidden', border: '2px solid #2A2A28'}}>
        <Img src={staticFile('ig/lrt2/map.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(5,5,5,0.92) 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 716, fontSize: 26}}>IMEJ SATELIT: ESRI, MAXAR</Src>
      <div style={{position: 'absolute', right: P, top: 600, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Pengangkutan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 770}}>
        <Kick>Rapid KL, Jumaat 27 Nov</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: -2}}>
          <div style={{color: AMBER}}>2 kali sehari,</div>
          <div>kuasa landasan LRT diputuskan</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Ada orang di atas landasan. Pandan Jaya pagi, Kerinchi petang. Nasihat Rapid KL di slide 5.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Row: React.FC<{at: number; text: string; src: string; edge?: string}> = ({at, text, src, edge = AMBER}) => (
  <Rise at={at} dy={14} style={{marginTop: 22}}>
    <div style={{background: '#121211', borderLeft: `8px solid ${edge}`, padding: '18px 26px'}}>
      <div style={{fontSize: 37, lineHeight: 1.28, fontWeight: 700}}>{text}</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 8}}>{src}</div>
    </div>
  </Rise>
);

/** 2, Pandan Jaya, Friday morning */
export const IgLrt22: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, Pandan Jaya`}</Kick>
      <H2 lines={['Jumaat pagi,', 'Laluan Ampang']} />
      <Row at={0.3} text="Polis: seorang lelaki warga China masuk ke landasan dari luar, dari arah Maluri." src="POLIS AMPANG JAYA (THE STAR, 27 NOV)" />
      <Row at={0.6} edge={C.ink} text="Kes disiasat bawah Seksyen 62 Akta Keretapi 1991. Denda sehingga RM500 jika sabit kesalahan." src="POLIS AMPANG JAYA (THE STAR, 27 NOV)" />
      <Row at={0.9} text="Rapid KL putuskan kuasa sekejap untuk tahan dia dengan selamat. Laluan Ampang lewat sedikit." src="RAPID KL (KOSMO, 27 NOV)" />
      <Rise at={1.2} dy={10} style={{marginTop: 22}}>
        <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, color: C.mid, border: '2px dashed #8C8C88', padding: '4px 12px'}}>MASA: RAPID KL KATA 9.30 PAGI, POLIS KATA 11.34 PAGI</div>
      </Rise>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, Kerinchi, 4.40 pm: the statement lines, safety steps as one group */
export const IgLrt23: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, Kerinchi`}</Kick>
      <H2 lines={['4.40 petang,', 'Laluan Kelana Jaya']} />
      <Row at={0.3} text="Seorang penumpang dilaporkan pitam, lalu jatuh ke landasan." src="KOSMO, THE STAR, 27 NOV" />
      <Rise at={0.6} dy={14} style={{marginTop: 22}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '18px 26px'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: AMBER, marginBottom: 8}}>LANGKAH KESELAMATAN, KATA RAPID KL</div>
          {['Sistem henti kecemasan platform (PIES) diaktifkan.', 'Kuasa ke landasan diputuskan sementara.', 'Brek kecemasan ketika tren menghampiri stesen.'].map((s) => (
            <div key={s} style={{fontSize: 35, lineHeight: 1.3, fontWeight: 700}}>{`• ${s}`}</div>
          ))}
        </div>
      </Rise>
      <Row at={0.9} text="Pegawai stesen bantu dia keluar, dan bawa ke bilik kecemasan untuk rawatan awal." src="RAPID KL (KOSMO, THE STAR, 27 NOV)" />
    </div>
    <Chrome n={3} total={TOTAL} />
  </Page>
);

/** 4, one hero figure: the fine for entering the track area */
export const IgLrt24: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 230}}>
      <Kick>{`${KICK}, masuk kawasan landasan`}</Kick>
      <Rise at={0.2} dy={18}>
        <div style={{marginTop: 40, fontSize: 48, fontWeight: 700, color: C.mid}}>Denda sehingga</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 220, lineHeight: 1, letterSpacing: -9, color: AMBER}}>RM500</div>
        <div style={{fontSize: 48, fontWeight: 700, marginTop: 10}}>jika sabit kesalahan.</div>
      </Rise>
      <Rise at={0.6} dy={12} style={{marginTop: 36}}>
        <div style={{fontSize: 36, lineHeight: 1.3, fontWeight: 600, color: C.mid}}>Kes Pandan Jaya disiasat bawah Seksyen 62 Akta Keretapi 1991, kata polis.</div>
        <Src style={{marginTop: 10}}>SUMBER: POLIS AMPANG JAYA (THE STAR, 27 NOV)</Src>
      </Rise>
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

/** 5, the useful slide to save */
export const IgLrt25: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, nasihat Rapid KL`}</Kick>
      <H2 lines={['Di platform LRT']} />
      <Row at={0.3} text="Rasa kurang sihat? Minta bantuan polis bantuan atau petugas stesen." src="RAPID KL, 27 NOV" />
      <Row at={0.6} edge={C.ink} text="Sentiasa berdiri di belakang garisan kuning semasa menunggu tren." src="RAPID KL, 27 NOV" />
      <Row at={0.9} text="Jangan melintas atau masuk kawasan landasan. Kata Rapid KL, ia sangat berbahaya." src="RAPID KL, 27 NOV" />
      <Rise at={1.6} dy={16} style={{marginTop: 28}}>
        <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
          <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
          Simpan dan kongsi slide ini.
        </div>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgLrt26: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={64}
    lines={['Stesen mana yang patut dapat penghadang platform', <span key="k" style={{color: AMBER}}>dulu selepas Putra Heights?</span>]}
    note="Rapid KL mula pasang penghadang platform di Putra Heights pada 1 Ogos; 85% siap setakat 26 Sep. Jadual stesen lain tidak dinyatakan."
    sources="SUMBER: RAPID KL VIA KOSMO DAN THE STAR (27 NOV); POLIS AMPANG JAYA VIA THE STAR (27 NOV); THE STAR (26 SEP)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_LRT2 = [IgLrt21, IgLrt22, IgLrt23, IgLrt24, IgLrt25, IgLrt26];
