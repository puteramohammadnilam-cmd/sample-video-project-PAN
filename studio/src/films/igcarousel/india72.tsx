import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 14, 12, 16, 9];

// IG carousel, RADAR 72 rakyat Malaysia diselamatkan di India (post Sabtu 28 Nov 2026). Same rules as the film
// (research/plan_india72*.md): no names, no faces, no invented ad; PTI-only lines attributed to Delhi police; standing advice labelled.
const TOTAL = 5;
const P = IG.pad;
const KICK = '72 rakyat Malaysia di India';
const ASK = 'Bila patut Wisma Putra jelaskan nasib 72 rakyat Malaysia ini?';

/** 1, cover: the film's globe (Noida, KL, 164 chip), headline static from frame 0 */
export const IgIndia721: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.04 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 110, width: IG.w, height: 580, overflow: 'hidden'}}>
        <Img src={staticFile('ig/india72/globe.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%', transform: `scale(${push})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(5,5,5,0.92) 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 700, fontSize: 26}}>LALUAN ILUSTRASI. IMEJ SATELIT: ESRI, MAXAR</Src>
      <div style={{position: 'absolute', right: P, top: 150, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Jenayah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 760}}>
        <Kick>Polis Delhi, Khamis 26 Nov</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: -2}}>
          <div style={{color: AMBER}}>72 rakyat Malaysia</div>
          <div>diselamatkan di India</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Dijanjikan kerja gaji lumayan. Antara 164 warga asing di sebuah call centre di Noida.</p></Rise>
        <Src style={{marginTop: 14}}>SUMBER: BERNAMA, PTI, 27 NOV</Src>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Row: React.FC<{at: number; text: string; src: string; edge?: string}> = ({at, text, src, edge = AMBER}) => (
  <Rise at={at} dy={14} style={{marginTop: 24}}>
    <div style={{background: '#121211', borderLeft: `8px solid ${edge}`, padding: '20px 28px'}}>
      <div style={{fontSize: 38, lineHeight: 1.28, fontWeight: 700}}>{text}</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 8}}>{src}</div>
    </div>
  </Rise>
);

/** 2, promise vs what Delhi police found */
export const IgIndia722: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, yang dijanjikan`}</Kick>
      <div style={{marginTop: 20, background: C.ink, color: C.bg, padding: '24px 30px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.1}}>“gaji yang lumayan serta prospek kerjaya yang cerah”</div>
        <div style={{fontFamily: MONO, fontSize: 26, marginTop: 10}}>BERNAMA. CARA TAWARAN DIBUAT BELUM DIDEDAHKAN.</div>
      </div>
      <div style={{marginTop: 36, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: AMBER}}>KATA POLIS DELHI</div>
      <Row at={0.4} text="Pasport dirampas sebaik tiba." src="PTI, ETV BHARAT" />
      <Row at={0.7} text="Mereka diberi skrip untuk menipu orang di Malaysia dan Indonesia." src="PTI, ETV BHARAT" />
      <Row at={1.0} text="Kira-kira dua orang dipukul kerana enggan bekerja." src="PTI" />
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, how they were found: two different Malaysians */
export const IgIndia723: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 190}}>
      <Kick>{`${KICK}, bagaimana ditemui`}</Kick>
      <H2 lines={['Bermula dengan', 'satu e-mel.']} />
      <Row at={0.3} text="Seorang rakyat Malaysia hantar e-mel kepada polis Delhi. Polis sahkan butiran, kemudian serbu." src="BERNAMA, 27 NOV" />
      <Row at={0.8} edge={IG.mid} text="Seorang lagi rakyat Malaysia, 25 tahun, ditahan sebagai suspek. Dua lagi suspek di India masih diburu." src="POLIS DELHI VIA PTI, 27 NOV" />
      <Rise at={1.3} dy={12} style={{marginTop: 30}}>
        <div style={{fontSize: 34, fontWeight: 600, color: C.mid}}>Kebanyakan yang diselamatkan berumur 19 hingga 22 tahun.</div>
        <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 6}}>BERNAMA</div>
      </Rise>
    </div>
    <Chrome n={3} total={TOTAL} />
  </Page>
);

/** 4, the useful slide to save */
export const IgIndia724: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 160}}>
      <Kick>{`${KICK}, anda perlu tahu`}</Kick>
      <H2 lines={['Sebelum terima kerja', 'di luar negara']} />
      <div style={{display: 'inline-block', marginTop: 10, fontFamily: MONO, fontSize: 26, color: C.mid, border: '2px dashed #8C8C88', padding: '2px 10px'}}>NASIHAT SEDIA ADA, BUKAN TENTANG KES INI</div>
      <Row at={0.3} text="Semak tawaran dengan Wisma Putra atau pejabat perwakilan Malaysia di negara itu." src="WISMA PUTRA, 2022 DAN FEB 2025" />
      <Row at={0.6} edge={C.ink} text="Tawaran melalui WhatsApp atau Telegram dari nombor tak dikenali: berhati-hati." src="PDRM, JAN 2026" />
      <Row at={0.9} text="Terkandas? Talian kecemasan KLN: +603 8000 8000 (waktu pejabat), +603 8887 4570 (pegawai bertugas, selepas waktu pejabat)." src="KLN.GOV.MY, DISEMAK 28 NOV" />
      <Rise at={1.6} dy={16} style={{marginTop: 28}}>
        <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
          <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
          Simpan dan kongsi slide ini.
        </div>
      </Rise>
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

export const IgIndia725: React.FC = () => (
  <CloseSlide
    n={5} total={TOTAL} kick={KICK} size={80}
    lines={['Bila patut Wisma Putra jelaskan', <span key="k" style={{color: AMBER}}>nasib 72 rakyat Malaysia ini?</span>]}
    note="Setakat Sabtu 28 Nov, 1 pagi, belum ada kenyataan Wisma Putra di laman rasmi."
    sources="SUMBER: BERNAMA VIA SINAR HARIAN, KOSMO, FMT (27 NOV); PTI; ETV BHARAT; KLN.GOV.MY."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_INDIA72 = [IgIndia721, IgIndia722, IgIndia723, IgIndia724, IgIndia725];
export const IG_INDIA72_ASK = ASK;
