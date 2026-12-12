import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {AMBER, Chrome, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 16, 14, 8, 6];

// IG carousel, RADAR "Seorang warga Myanmar diburu, suspek utama kes bunuh di Kampung Baru Subang" (6 Dis 2026). Strings match
// films/radar/stories_myrsubang.tsx and Fable's rules: one man, police nouns, victim's nationality not on the slides, "disyaki" on
// the allegation, IPD line only (IO mobile in the caption only). Real artifact: the PDRM notice as published by Kosmo.
const TOTAL = 5;
const P = IG.pad;
const KICK = 'Kes bunuh Kampung Baru Subang';
const SRC = 'SUMBER: KENYATAAN KETUA POLIS DAERAH SUNGAI BULOH, 6 DIS, MELALUI KOSMO';
const PW = 400;
const PH = Math.round((PW * 654) / 716);

const Poster: React.FC<{w: number; h: number; at: number}> = ({w, h, at}) => (
  <Rise at={at} dy={16}>
    <div style={{width: w, height: h, outline: `3px solid ${C.ink}`, overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,.6)'}}>
      <Img src={staticFile('ig/myrsubang/wanted_crop.jpg')} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />
    </div>
  </Rise>
);

/** 1, cover: headline static from frame 0; the notice rises under it; promises the tip-line slide */
export const IgMyr1: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Jenayah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 300}}>
        <Kick>Sungai Buloh, Jumaat 4 Dis</Kick>
        <div style={{margin: '26px 0 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -3}}>
          <div>Suspek kes bunuh</div>
          <div style={{color: AMBER}}>masih diburu</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: P, top: 600, display: 'flex', gap: 36, alignItems: 'flex-start'}}>
        <Poster w={320} h={Math.round((320 * 654) / 716)} at={0.3} />
        <Rise at={0.6} dy={12} style={{width: 520}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.25, fontWeight: 700}}>Polis menamakan suspek utama, Maung San Shwe, warga Myanmar.</p>
          <p style={{margin: '22px 0 0', fontSize: 32, lineHeight: 1.3, color: IG.mid}}>Talian polis di slaid 4.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 720, opacity: prog(t, 2.0, 2.6)}}>FOTO NOTIS: PDRM MELALUI KOSMO</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgMyr2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa yang berlaku']} size={38} gap={44} railH={640}
    rows={[
      {date: 'JUMAAT 4 DIS, 11.45 MALAM', text: 'Polis menerima laporan: seorang lelaki dipercayai dibunuh di asrama pekerja kilang di Kampung Baru Subang.'},
      {date: 'SIASATAN AWAL', text: 'Suspek disyaki menikam mangsa, kemudian melarikan diri. Mangsa disahkan meninggal dunia di tempat kejadian.'},
      {date: 'AHAD 6 DIS', text: 'Polis menamakan suspek utama: Maung San Shwe, warga Myanmar. Dia belum ditahan.', src: SRC},
    ]}
  />
);

export const IgMyr3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={KICK} title={['Status siasatan']} size={34}
    note={SRC}
    rows={[
      {chip: 'ok', label: 'KATA POLIS', text: '5 lelaki ditahan untuk membantu siasatan: seorang warga tempatan, empat warga asing, umur 29 hingga 52 tahun.'},
      {chip: 'no', label: 'BELUM DITAHAN', text: 'Suspek utama, Maung San Shwe.'},
      {chip: 'ok', label: 'KATA POLIS', text: 'Dipercayai berpunca daripada perselisihan faham. Disiasat mengikut Seksyen 302 Kanun Keseksaan.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Identiti mangsa dan motif sebenar.'},
    ]}
  />
);

/** 4, the slide to save: who to call */
export const IgMyr4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 24, fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.02, letterSpacing: -2}}>Anda kenal lelaki ini?</div>
      </div>
      <div style={{position: 'absolute', left: P, top: 430, display: 'flex', gap: 40, alignItems: 'flex-start'}}>
        <Poster w={PW * 0.8} h={Math.round(PH * 0.8)} at={0.2} />
        <div style={{width: 500}}>
          <Rise at={0.4} dy={10}><p style={{margin: 0, fontSize: 40, lineHeight: 1.22, fontWeight: 800}}>Jangan bertindak sendiri. Hubungi polis.</p></Rise>
          <Stamp at={0.8} style={{marginTop: 34, transformOrigin: 'left center'}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: IG.mid}}>IPD SUNGAI BULOH</div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 62, color: AMBER, whiteSpace: 'nowrap'}}>03-6156 1222</div>
          </Stamp>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 720, opacity: prog(t, 2.0, 2.6)}}>{SRC}</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

export const IgMyr5: React.FC = () => (
  <CloseSlide
    n={5} total={TOTAL} kick={KICK} size={92}
    lines={['Bila polis dapat', <span key="a" style={{color: AMBER}}>menahan suspek</span>, 'utama ini?']}
    note="Tulis di ruang komen."
    sources="SUMBER: KENYATAAN POLIS SUNGAI BULOH MELALUI KOSMO, 6 DIS."
  />
);

export const IG_MYR = [IgMyr1, IgMyr2, IgMyr3, IgMyr4, IgMyr5];
