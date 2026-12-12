import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 19, 12, 11, 14, 8];

// IG carousel, RADAR Dua Pemergian (posted 27 Nov 2026): Abdul Gani Patail + Akhmal Asyraf, both on Thursday night 26 Nov.
// Same wording rules as the film (research/radar_pemergian_facts.md, Fable plan + stills): "Khamis 26 Nov" never "malam Khamis",
// "kira-kira 9 malam", the 2015 reason is the government's, Anwar did not name 1MDB, no cause of death for Akhmal, no titles.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Dua pemergian, 26 Nov';
const mono = 'grayscale(1) contrast(1.05)';

/** 1, cover: both faces, headline static from frame 0 */
export const IgPemergian1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.04 * prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 120, width: IG.w, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile('radar/pemergian/cover_split.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%', transform: `scale(${push})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 60%, rgba(5,5,5,0.9) 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 690, fontSize: 26}}>GAMBAR: BERNAMA, KOSMO</Src>
      <div style={{position: 'absolute', right: P, top: 150, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Takziah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 750}}>
        <Kick>Khamis, 26 Nov</Kick>
        <div style={{margin: '18px 0', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -2}}>
          <div>Dua pemergian,</div>
          <div style={{color: AMBER}}>malam yang sama</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>Bekas Peguam Negara Abdul Gani Patail dan pengacara RareTV Akhmal Asyraf.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgPemergian2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Dua berita berasingan,', 'ikut masa.']} size={36} gap={36} railH={720}
    rows={[
      {date: 'KHAMIS, KIRA-KIRA 9 MALAM', text: 'Abdul Gani meninggal dunia di Prince Court Medical Centre selepas jangkitan, menurut anaknya. Usia beliau 71 tahun.', src: 'BERNAMA VIA FMT'},
      {date: 'KHAMIS, 10.58 MALAM', text: 'Akhmal Asyraf meninggal dunia di hospital di Muscat, Oman. Waktu Oman 6.58 petang.', src: 'KOSMO, SINAR PLUS. WAKTU MALAYSIA DIKIRA PAKSI'},
      {date: 'JUMAAT PAGI', text: 'Abdul Gani dikebumikan di Presint 20, Putrajaya.', src: 'BERNAMA VIA MALAYSIAKINI, BERITA HARIAN'},
      {date: 'JUMAAT PETANG', text: 'Pengebumian Akhmal belum diumumkan.', src: 'SETAKAT JUMAAT PETANG'},
    ]}
  />
);

/** 3, Abdul Gani: photo + service + 2015 lines (government's reason, attributed) */
export const IgPemergian3: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.04 * prog(t, 0, 2.6, CAMERA);
  const fill = prog(t, 0.4, 1.6, CAMERA);
  const lines = ['Perkhidmatannya ditamatkan pada 27 Julai 2015.', 'Kerajaan ketika itu memberi alasan kesihatan.', 'Waktu itu beliau mengetuai pasukan khas yang menyiasat 1MDB.'];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 150, width: 300, height: 300, overflow: 'hidden', border: `4px solid ${C.ink}`}}>
        <Img src={staticFile('radar/pemergian/gani_sq.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, filter: mono}} />
      </div>
      <div style={{position: 'absolute', left: P + 330, right: P, top: 160}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Abdul Gani', 'Patail, 71.']} size={64} />
        <Src style={{marginTop: 8}}>GAMBAR: BERNAMA</Src>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 500}}>
        <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid}}>PEGUAM NEGARA, 2002 HINGGA 2015</div>
        <div style={{position: 'relative', height: 14, marginTop: 16, background: '#2C2B28'}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 14, width: `${fill * 100}%`, background: C.ink}} />
          <div style={{position: 'absolute', right: 0, top: -12, width: 22, height: 38, background: AMBER, opacity: prog(t, 1.5, 1.9)}} />
        </div>
        <Rise at={0.3} dy={12} style={{marginTop: 30}}>
          <div style={{fontSize: 36, fontWeight: 700, lineHeight: 1.3}}>Orang Sabah pertama yang menjadi Peguam Negara.</div>
        </Rise>
        {lines.map((l, i) => (
          <Rise key={i} at={1.0 + i * 0.25} dy={12} style={{marginTop: 22}}>
            <div style={{fontSize: 36, fontWeight: i === 2 ? 800 : 600, lineHeight: 1.3, color: i === 2 ? C.ink : '#D6D4CB'}}>{l}</div>
          </Rise>
        ))}
        <Src style={{marginTop: 26, opacity: prog(t, 1.8, 2.3)}}>SUMBER: BERNAMA VIA FMT, FMT (26, 27 NOV), BERITA HARIAN (27 NOV)</Src>
      </div>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

/** 4, Anwar's verbatim line + the note that he did not name 1MDB */
export const IgPemergian4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 190}}>
      <Kick>{`${KICK}, takziah Perdana Menteri`}</Kick>
      <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.08, letterSpacing: -1}}>
        “Beliau teguh dengan pendirian dalam tempoh getir itu, sehingga akhirnya disingkirkan daripada jawatan.”
      </div>
      <Rise at={0.4} dy={14} style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${C.ink}`}}>
          <Img src={staticFile('radar/samad/anwar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', filter: mono}} />
        </div>
        <div>
          <div style={{fontSize: 44, fontWeight: 800}}>Anwar Ibrahim</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid}}>PERDANA MENTERI, KENYATAAN TAKZIAH</div>
        </div>
      </Rise>
      <Rise at={1.0} dy={14} style={{marginTop: 40}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${IG.mid}`, padding: '22px 30px', fontSize: 36, fontWeight: 600, lineHeight: 1.3}}>Anwar tidak menyebut 1MDB dalam kenyataan ini.</div>
      </Rise>
      <Src style={{marginTop: 22}}>SUMBER: FMT, 27 NOV. GAMBAR: WIKIMEDIA COMMONS</Src>
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

/** 5, Akhmal: photo, role, why in Oman, Nizwa -> Muscat, brother's words */
export const IgPemergian5: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.04 * prog(t, 0, 2.6, CAMERA);
  const arrow = prog(t, 0.8, 1.8, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 150, width: 300, height: 400, overflow: 'hidden', border: `4px solid ${C.ink}`}}>
        <Img src={staticFile('radar/pemergian/akhmal_head.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${push})`, filter: mono}} />
      </div>
      <div style={{position: 'absolute', left: P + 330, right: P, top: 160}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Akhmal', 'Asyraf']} size={64} />
        <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 6, lineHeight: 1.35}}>PENGACARA RARETV, SALURAN TRAVEL DI YOUTUBE</div>
        <Src style={{marginTop: 10}}>GAMBAR: KOSMO</Src>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Rise at={0.2} dy={12}>
          <div style={{fontSize: 36, fontWeight: 700, lineHeight: 1.3}}>Beliau berada di Oman untuk penggambaran program Kembara Wahyu.</div>
        </Rise>
        <div style={{marginTop: 26, fontFamily: MONO, fontSize: 26, color: IG.mid}}>DIPINDAHKAN KE HOSPITAL DI MUSCAT</div>
        <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontSize: 28}}>
          <span style={{color: '#D6D4CB'}}>HOSPITAL NIZWA</span>
          <svg width={150} height={24} viewBox="0 0 150 24">
            <line x1={4} y1={12} x2={4 + 126 * arrow} y2={12} stroke={AMBER} strokeWidth={5} strokeDasharray="12 8" />
            <polygon points="146,12 128,3 128,21" fill={AMBER} opacity={prog(t, 1.6, 1.9)} />
          </svg>
          <span style={{color: AMBER}}>MUSCAT</span>
        </div>
        <Rise at={1.2} dy={12} style={{marginTop: 26}}>
          <div style={{fontSize: 36, fontWeight: 600, lineHeight: 1.3, color: '#D6D4CB'}}>Beliau meninggal dunia di hospital di Muscat selepas dirawat kerana demam dan jangkitan paru-paru.</div>
        </Rise>
        <Rise at={1.8} dy={12} style={{marginTop: 28}}>
          <div style={{fontSize: 44, fontWeight: 800, color: AMBER}}>“Kami semua reda, Along.”</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 6}}>AMAL MOHD, ADIKNYA, DI THREADS</div>
        </Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 2.2, 2.6)}}>SUMBER: KOSMO, SINAR PLUS (26, 27 NOV)</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgPemergian6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={['Al-Fatihah buat', <span key="k" style={{color: AMBER}}>Abdul Gani Patail dan Akhmal Asyraf.</span>]}
    sources="SUMBER: BERNAMA VIA FMT DAN MALAYSIAKINI, FMT, BERITA HARIAN, KOSMO, SINAR PLUS (26, 27 NOV)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_PEMERGIAN = [IgPemergian1, IgPemergian2, IgPemergian3, IgPemergian4, IgPemergian5, IgPemergian6];
