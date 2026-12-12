import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 16, 9, 13, 16, 9];

// IG carousel, FOKUS kes disyaki guna aset TUDM (post Sabtu 28 Nov 2026). Same rules as the film (research/plan_fokustudm*.md,
// stills_fokustudm_advisor.md): "dadah" never on the slides, no weights, RM, drug names, section numbers, suspects' names or photos;
// "didakwa, belum dibuktikan bersalah"; 8 charged is the police figure, 6 seen in court reports.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Kes aset TUDM';
const ASK = 'Bila jawatankuasa khas MINDEF perlu mula bekerja?';

/** 1, cover: the film's Sabah route map (real satellite), headline static from frame 0 */
export const IgFokusTudm1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.05 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 120, width: IG.w, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile('ig/fokustudm/route.png')} style={{width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% 100%', transform: `scale(${push})`, transformOrigin: '50% 100%'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(5,5,5,0.92) 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 690, fontSize: 26}}>LALUAN DIPERCAYAI, KATA POLIS. IMEJ SATELIT: ESRI, MAXAR</Src>
      <div style={{position: 'absolute', right: P, top: 150, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Jenayah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 750}}>
        <Kick>Kata polis, Jumaat 27 Nov</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -2}}>
          <div style={{color: AMBER}}>18 ditahan,</div>
          <div>8 didakwa</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Kes disyaki guna aset TUDM. Mereka didakwa, belum dibuktikan bersalah.</p></Rise>
        <Src style={{marginTop: 14}}>SUMBER: POLIS VIA BERNAMA, 27 NOV</Src>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgFokusTudm2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Tangkapan,', 'ikut tarikh.']} size={36} gap={30} railH={700}
    rows={[
      {date: '17 NOV', text: '11 orang ditahan selepas bagasi dikesan di Pangkalan Udara Subang.', src: 'POLIS (JSJN), 19 NOV'},
      {date: '20 NOV', text: '2 lagi anggota TUDM ditahan di Tawau.', src: 'SINAR HARIAN 20 NOV, MENTERI DALAM NEGERI 24 NOV'},
      {date: '26 NOV', text: '5 lagi ditahan di Subang dan Lembah Klang, termasuk seorang pegawai TUDM.', src: 'POLIS VIA BERNAMA, 27 NOV'},
      {date: '27 NOV', text: 'Kata polis, 8 didakwa di mahkamah di KL dan Selangor. 5 lagi masih direman.', src: 'POLIS VIA BERNAMA, 27 NOV'},
    ]}
  />
);

/** 3, the hero figure: 21 transaksi, split Labuan 14 / Tawau 7 */
export const IgFokusTudm3: React.FC = () => {
  const t = useT();
  const W = IG.w - 2 * P;
  const fill = prog(t, 0.4, 1.8, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 200}}>
        <Kick>{`${KICK}, kata menteri`}</Kick>
        <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: 0.9, letterSpacing: -6, color: AMBER}}>21</div>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.08}}>transaksi dikenal pasti sejak Ogos 2024.</div>
        <div style={{position: 'relative', height: 150, marginTop: 60}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: (W * 14) / 21 * fill, height: 70, background: AMBER}} />
          <div style={{position: 'absolute', left: (W * 14) / 21 + 6, top: 0, width: ((W * 7) / 21 - 6) * fill, height: 70, background: C.ink}} />
          <div style={{position: 'absolute', left: 0, top: 86, fontFamily: SANS, fontWeight: 800, fontSize: 38}}>Labuan: 14</div>
          <div style={{position: 'absolute', left: (W * 14) / 21 + 6, top: 86, fontFamily: SANS, fontWeight: 800, fontSize: 38}}>Tawau: 7</div>
        </div>
        <Rise at={1.4} dy={14} style={{marginTop: 30}}>
          <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.3}}>Ketua sindiket sudah dikenal pasti, masih bebas.</div>
        </Rise>
        <Src style={{marginTop: 14}}>MENTERI DALAM NEGERI, DEWAN RAKYAT, 26 NOV (BERNAMA)</Src>
      </div>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

/** 4, court: Shah Alam, typographic (no court photo) */
export const IgFokusTudm4: React.FC = () => {
  const t = useT();
  const st = prog(t, 1.4, 1.8, STAMP);
  const row = (at: number, text: string, dim?: boolean) => (
    <Rise at={at} dy={14} style={{marginTop: 26}}>
      <div style={{fontSize: 42, fontWeight: 800, lineHeight: 1.22, color: dim ? IG.mid : C.ink}}>{text}</div>
    </Rise>
  );
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 190}}>
        <Kick>{`${KICK}, mahkamah`}</Kick>
        <H2 lines={['Mahkamah Majistret', 'Shah Alam, 27 Nov']} />
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '10px 32px 30px', marginTop: 30}}>
          {row(0.2, '6 didakwa bersama: 2 leftenan, 1 kapten, 3 orang awam.')}
          {row(0.5, 'Pertuduhan mengedar. Hukuman jika sabit: mati atau penjara seumur hidup.')}
          {row(0.8, 'Tiada jamin. Sebutan semula 23 Feb 2027.')}
          {row(1.1, '2 lagi: butiran mahkamah belum dilaporkan.', true)}
        </div>
        <div style={{display: 'inline-block', marginTop: 30, padding: '8px 16px', border: `4px solid ${AMBER}`, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: AMBER, opacity: st, transform: `scale(${1.2 - 0.2 * st})`, transformOrigin: '0% 50%'}}>DIDAKWA, BELUM DIBUKTIKAN BERSALAH</div>
        <Src style={{marginTop: 16}}>SUMBER: BERNAMA; PANGKAT: UTUSAN, KOSMO; 27 NOV</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, who said what: two photo rows + two text rows */
const Said: React.FC<{at: number; img?: string; tile?: string; name: string; line: string; src: string}> = ({at, img, tile, name, line, src}) => (
  <Rise at={at} dy={16} style={{display: 'flex', gap: 24, marginTop: 30, alignItems: 'flex-start'}}>
    {img ? <Img src={staticFile(img)} style={{width: 130, height: 130, objectFit: 'cover', objectPosition: '50% 30%', flex: '0 0 130px', borderRadius: 8}} /> : <div style={{width: 130, height: 130, flex: '0 0 130px', borderRadius: 8, background: '#121211', border: '3px solid #3A3935', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.ink}}>{tile}</div>}
    <div>
      <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid}}>{name}</div>
      <div style={{fontSize: 36, fontWeight: 800, lineHeight: 1.22, marginTop: 6}}>{line}</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 6}}>{src}</div>
    </div>
  </Rise>
);
export const IgFokusTudm5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, reaksi`}</Kick>
      <Said at={0.2} img="ig/fokustudm/3725358_anwar_madani.webp" name="PERDANA MENTERI, 27 NOV" line="“Ini khianat kepada negara dan bahayanya besar.”" src="BERNAMA" />
      <Said at={0.5} tile="BERSATU" name="R SRI SANJEEVAN, BERSATU, 27 NOV" line="Gesa Menteri Pertahanan letak jawatan atas tanggungjawab politik." src="FMT" />
      <Said at={0.8} img="ig/fokustudm/khaled_bernama_140626.webp" name="KHALED NORDIN, MENTERI PERTAHANAN, 22 NOV" line="Jawatankuasa khas akan ditubuhkan selepas siasatan polis." src="SINAR HARIAN" />
      <Said at={1.1} img="ig/fokustudm/star_4234738_cabinet_1127.jpg" name="KABINET, 27 NOV" line="17 langkah keselamatan lapangan terbang diperluas ke pangkalan udara MINDEF. Tarikh belum ditetapkan." src="THE STAR, FMT" />
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgFokusTudm6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={80}
    lines={['Bila jawatankuasa khas', <span key="k" style={{color: AMBER}}>MINDEF perlu mula bekerja?</span>]}
    note="Setakat Jumaat malam, tarikh jawatankuasa khas belum diumumkan."
    sources="SUMBER: BERNAMA (26, 27 NOV), FMT, THE STAR, UTUSAN, KOSMO (27 NOV), SINAR HARIAN (20, 22, 24 NOV)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_FOKUSTUDM = [IgFokusTudm1, IgFokusTudm2, IgFokusTudm3, IgFokusTudm4, IgFokusTudm5, IgFokusTudm6];
export const IG_FOKUSTUDM_ASK = ASK;
