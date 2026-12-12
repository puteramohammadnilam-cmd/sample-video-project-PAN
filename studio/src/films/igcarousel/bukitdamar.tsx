import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 14, 14, 9, 10, 9, 8];

// IG carousel, RADAR Bukit Damar (11 Dis 2026, stories_bukitdamar.tsx). Claim vs finding; area only (spot not reported);
// the Threads poster is a private person: never named. Photo: JIM via Sinar Harian, faces blurred by source, top edge cropped.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'Serbuan Bukit Damar';
const KP = 'KENYATAAN KP IMIGRESEN VIA SINAR HARIAN, KOSMO, 11 DIS 2026';

/** 1 · cover: the area, slow push */
export const IgBukitDamar1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 620, overflow: 'hidden'}}>
        <Img src={staticFile('ig/bukitdamar/map1.jpg')} style={{width: 1080, height: 620, objectFit: 'cover', transform: `scale(${1.0 + 0.08 * k})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
        <div style={{position: 'absolute', left: 520, top: 330, transform: 'translate(-50%,-50%)', width: 240, height: 240, border: `4px solid ${AMBER}`, opacity: prog(t, 1.0, 1.6)}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 170, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#SELANGOR</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 650}}>
        <Kick>Serbuan Imigresen, Dengkil, 10 Dis 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: 1.04, letterSpacing: -1.5}}>
          <div>DIKATA 'KOTA BANGLADESH'</div>
          <div style={{color: AMBER}}>JIM MENEMUI ASRAMA</div>
          <div style={{color: AMBER}}>538 PEKERJA</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Surau dan kedai dibina tanpa kelulusan. 68 warga asing ditahan di enam lokasi.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>KOTAK: KAWASAN BUKIT DAMAR, BUKAN TITIK TEPAT. IMEJ SATELIT: ESRI</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2 · what happened, by date */
export const IgBukitDamar2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={`${KICK}, apa yang berlaku`} title={['Dari hantaran tular', 'ke serbuan.']}
    rows={[
      {date: '8 DIS 2026', text: 'Pemandu e-panggilan mendakwa di Threads ada "kota" warga Bangladesh dan Rohingya di Dengkil.', src: 'SINAR HARIAN'},
      {date: '10 DIS 2026', text: 'JIM Selangor: operasi pernah dijalankan di situ, tetapi penempatan aktif semula.', src: 'SINAR HARIAN'},
      {date: '10 DIS 2026', text: 'Imigresen dan Majlis Perbandaran Sepang menyerbu enam lokasi, 11.50 pagi hingga 11 malam.', src: 'KENYATAAN KP IMIGRESEN'},
    ]}
  />
);

/** 3 · board */
export const IgBukitDamar3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, dakwaan dan dapatan`} title={['Apa yang dilaporkan,', 'apa yang belum.']}
    note="SETAKAT MALAM 11 DIS 2026"
    rows={[
      {chip: 'claim', label: 'DAPATAN JIM', text: '538 warga Bangladesh di Bukit Damar. Pas kerja mereka masih sah. Penempatan itu dijadikan asrama pekerja binaan.'},
      {chip: 'claim', label: 'DAPATAN JIM', text: 'Surau dan kedai runcit dibina tanpa kelulusan pihak berkuasa tempatan.'},
      {chip: 'no', label: 'TIDAK DISEBUT', text: 'Rohingya, dalam kenyataan JIM.'},
      {chip: 'no', label: 'BELUM DINAMAKAN', text: 'Majikan dan pemilik tanah.'},
    ]}
  />
);

/** 4 · evidence: JIM photo */
export const IgBukitDamar4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, foto serbuan</Kick>
        <H2 lines={['Di dalam penempatan', 'semasa serbuan.']} size={68} />
        <Rise at={0.4} dy={22} style={{marginTop: 40}}>
          <div style={{width: 1080 - 2 * P, height: 560, overflow: 'hidden', borderRadius: 6, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
            <Img src={staticFile('bukitdamar/jim_bunks.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 100%'}} />
          </div>
        </Rise>
        <Src style={{marginTop: 22, opacity: prog(t, 1.4, 1.9)}}>FOTO SERBUAN: JIM VIA SINAR HARIAN. WAJAH DIKABURKAN OLEH SUMBER</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · the numbers: 616 checked, 68 held, at six sites */
export const IgBukitDamar5: React.FC = () => {
  const t = useT();
  const held = prog(t, 1.0, 1.5, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, enam lokasi</Kick>
        <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1}}>616</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.mid, marginTop: 8}}>ORANG DIPERIKSA DI ENAM LOKASI</div>
        <div style={{marginTop: 50, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: AMBER, opacity: held}}>68</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: AMBER, marginTop: 8, opacity: held}}>WARGA ASING DITAHAN, SEMUA LOKASI</div>
        <Rise at={1.8} dy={14} style={{marginTop: 40}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.35}}>Warga Indonesia, India, Bangladesh, Pakistan, Afghanistan dan Myanmar.</p>
        </Rise>
        <Src style={{marginTop: 30, opacity: prog(t, 2.1, 2.6)}}>{KP}</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · the useful slide: employer duty + how raids start */
export const IgBukitDamar6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 260}}>
        <Kick>Simpan: siapa bertanggungjawab</Kick>
        <H2 lines={['Majikan tidak boleh', 'memandang ringan', 'keselamatan tempat', 'tinggal pekerja.']} size={68} />
        <Rise at={0.6} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Kata Ketua Pengarah Imigresen. JIM akan merujuk perkara ini kepada agensi berkaitan.</p>
        </Rise>
        <Rise at={1.3} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.35}}>Serbuan ini bermula daripada aduan orang ramai dan risikan.</p>
        </Rise>
        <Src style={{marginTop: 30, opacity: prog(t, 2.0, 2.5)}}>{KP}</Src>
      </div>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

/** 7 · closing question */
export const IgBukitDamar7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={76}
    lines={['Bagaimanakah', 'penempatan yang', <span key="t" style={{color: AMBER}}>pernah diserbu</span>, 'boleh aktif semula?']}
    sources="SUMBER: KENYATAAN KP IMIGRESEN (11 DIS 2026) VIA SINAR HARIAN, KOSMO, BULETIN TV3; SINAR HARIAN (8, 10 DIS). FOTO: JIM. IMEJ SATELIT: ESRI"
  />
);

export const IG_BUKITDAMAR = [IgBukitDamar1, IgBukitDamar2, IgBukitDamar3, IgBukitDamar4, IgBukitDamar5, IgBukitDamar6, IgBukitDamar7];
