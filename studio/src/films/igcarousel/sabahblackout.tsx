import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 13, 12, 11, 8];

// IG carousel, RADAR Elektrik dicatu, pantai timur Sabah (27 Nov 2026). Same facts and Fable fixes as the film
// (research/plan_sabahblackout_advisor.md, stills_sabahblackout_advisor.md): "pelanggan", litar "terjejas", every figure
// "setakat malam Khamis 26 Nov", Southern Link 17% = first section only, Sep 2025 = another tower.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Elektrik dicatu, Sabah';
const ASOF = 'SETAKAT MALAM KHAMIS, 26 NOV';

/** 1, cover: the real 275 kV line (film frame), headline static from frame 0 */
export const IgSabahblackout1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.04 * prog(t, 0, DUR[0], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 355, overflow: 'hidden'}}>
        <Img src={staticFile('ig/sabahblackout/map.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 520, fontSize: 26}}>TALIAN 275 kV: © PENYUMBANG OPENSTREETMAP. LOKASI MENARA ANGGARAN</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 620}}>
        <Kick>Pantai timur Sabah, Khamis 26 Nov</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Elektrik dicatu</div>
          <div style={{color: AMBER}}>di pantai timur.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>153,599 pelanggan di tujuh daerah terjejas selepas menara talian 275 kV tumbang di Ranau.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, the useful slide to save */
const Box: React.FC<{at: number; tone: string; children: React.ReactNode}> = ({at, tone, children}) => (
  <Rise at={at} dy={20} style={{marginTop: 22}}>
    <div style={{background: '#121211', borderLeft: `8px solid ${tone}`, padding: '22px 30px', fontSize: 36, lineHeight: 1.3, fontWeight: 700}}>{children}</div>
  </Rise>
);
export const IgSabahblackout2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 160}}>
      <Kick>{`${KICK}, untuk penduduk pantai timur`}</Kick>
      <H2 lines={['Catuan 1 hingga 2 jam.', 'Semak jadual di sini.']} size={64} />
      <Box at={0.3} tone={AMBER}>SESB kata kesan catuan dihadkan antara 1 hingga 2 jam.</Box>
      <Box at={0.7} tone={AMBER}>Jadual catuan ada di Facebook <span style={{color: AMBER}}>Sabah Electricity Careline</span>.</Box>
      <Box at={1.1} tone={C.ink}>Telefon <span style={{color: AMBER}}>15444</span> atau 088-515000. WhatsApp <span style={{color: AMBER}}>019-8525427</span>.</Box>
      <Box at={1.5} tone={C.ink}>Mesej tular kata bekalan putus dua minggu. SESB kata itu palsu.</Box>
      <Src style={{marginTop: 22}}>SUMBER: SABAH ELECTRICITY (SESB), BERNAMA, 26 NOV</Src>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

export const IgSabahblackout3: React.FC = () => (
  <TimelineSlide
    n={3} total={TOTAL} kick={KICK} title={['Bila pulih?', 'Ikut SESB.']} size={34} gap={26} railH={720}
    rows={[
      {date: '26 NOV, KIRA-KIRA 6 PAGI', text: 'Gangguan dikesan. Menara T313 di Ranau tumbang, kedua-dua litar terjejas.'},
      {date: '26 NOV, SEKITAR 6 PETANG', text: 'Catuan bermula di pantai timur.'},
      {date: '1 DIS', text: 'SESB sasar sambung litar pertama.'},
      {date: '2 DIS', text: 'SESB sasar bekalan pulih penuh.'},
      {date: '3 DIS', text: 'Paling lewat, ikut keadaan tapak, kata CEO SESB.', src: 'SUMBER: SESB (BERNAMA, THE STAR, SABAH MEDIA, 26 NOV)'},
    ]}
  />
);

export const IgSabahblackout4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick={KICK} title={['Apa yang diketahui,', 'apa yang belum.']}
    note={`${ASOF}, IKUT LAPORAN.`}
    rows={[
      {chip: 'claim', label: '153,599 PELANGGAN', text: 'Tujuh daerah: Sandakan, Tawau, Lahad Datu, Semporna, Kinabatangan, Kunak, Beluran. MCMC sebut lapan, termasuk Telupid.', src: 'SESB, MCMC'},
      {chip: 'claim', label: 'PUNCA', text: 'Hakisan sungai selepas hujan lebat, kata SESB.'},
      {chip: 'claim', label: 'SPM', text: 'Kesemua 42,808 calon di seluruh Sabah tidak terjejas, kata JPN Sabah.'},
      {chip: 'no', label: 'BELUM DIUMUM', text: 'Berapa pelanggan sudah pulih sepenuhnya.'},
    ]}
  />
);

/** 5, context: the same line, another tower, and the second route still being built */
export const IgSabahblackout5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, bukan kali pertama`}</Kick>
      <H2 lines={['Satu talian,', 'dua kali tumbang.']} size={72} />
      <Box at={0.3} tone={C.ink}>Pada 13 Sep 2025, menara lain di talian yang sama tumbang di Penampang, akibat tanah runtuh.</Box>
      <Box at={0.9} tone={AMBER}>Laluan kedua ke pantai timur, Southern Link, masih dibina.</Box>
      <Rise at={1.4} dy={16} style={{marginTop: 22}}>
        <p style={{margin: 0, fontFamily: MONO, fontSize: 28, lineHeight: 1.4, color: IG.mid}}>BAHAGIAN PERTAMA 17% SIAP SETAKAT 26 MEI 2026. BAHAGIAN INI SAHAJA TIDAK SAMBUNG DUA PANTAI.</p>
      </Rise>
      <Src style={{marginTop: 22}}>SUMBER: BERNAMA (26 NOV 2026), THE STAR (12 JUN 2026)</Src>
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgSabahblackout6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={76}
    lines={['Bila patut laluan elektrik kedua', <span key="k" style={{color: AMBER}}>ke pantai timur Sabah siap?</span>]}
    note="Komen pendapat anda."
    sources="SUMBER: SABAH ELECTRICITY (BERNAMA, THE STAR, SABAH MEDIA, 26 NOV 2026), JPN SABAH, THE STAR (12 JUN 2026)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_SABAHBLACKOUT = [IgSabahblackout1, IgSabahblackout2, IgSabahblackout3, IgSabahblackout4, IgSabahblackout5, IgSabahblackout6];
