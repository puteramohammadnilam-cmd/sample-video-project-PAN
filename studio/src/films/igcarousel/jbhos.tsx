import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 14, 14, 12, 8, 10];

// IG carousel, RADAR hos getah Johor Bahru (10 Dis 2026). Minor + allegation, single source (FMT): no person, no hose,
// no injury picture, no names, no hospital, no pin (district-height map only). Every claim attributed.
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const SRC_FMT = 'FMT, 10 DIS 2026 (DAKWAAN REMAJA DAN KELUARGANYA)';
const KICK = 'Hos getah, Johor Bahru';

/** 1 · cover: district-height satellite map, slow push, no pin */
export const IgJbhos1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 620, overflow: 'hidden'}}>
        <Img src={staticFile('ig/jbhos/map1.jpg')} style={{width: 1080, height: 620, objectFit: 'cover', transform: `scale(${1.0 + 0.12 * k})`, filter: 'grayscale(1) brightness(.8)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#JOHOR</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 650}}>
        <Kick>Johor Bahru, laporan FMT 10 Dis 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: 1.04, whiteSpace: 'nowrap', letterSpacing: -1.5, wordSpacing: '0.08em'}}>
          <div>REMAJA 13 TAHUN DAKWA</div>
          <div>DIPUKUL BAPA DENGAN</div>
          <div style={{color: AMBER}}>HOS GETAH</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Kerana bercakap dengan jiran lelaki, menurut dakwaannya.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2 · the allegation: the number lands whole */
export const IgJbhos2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/jbhos/map2.jpg" dur={DUR[1]} position="center 50%" dim={0.4} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, apa yang didakwa</Kick>
        <H2 lines={['Dia sendiri membuat', 'laporan polis.']} size={68} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        <Body at={0.3}>Menurut FMT, remaja perempuan berusia 13 tahun itu mendakwa bapanya memukulnya dengan hos getah selama hampir</Body>
        <Rise at={1.2} dy={30}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 14}}>
            <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 220, lineHeight: 0.95, letterSpacing: -6}}>10</div>
            <div style={{fontSize: 52, fontWeight: 800}}>minit,</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16}><p style={{margin: '10px 0 0', fontSize: 40, lineHeight: 1.3, fontWeight: 600}}>kerana dia bercakap dengan seorang jiran lelaki.</p></Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 1.8, 2.3)}}>{SRC_FMT}</Src>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3 · board */
export const IgJbhos3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, siapa kata apa`} title={['Apa yang disahkan, apa', 'yang belum.']}
    note="SETAKAT PETANG 10 DIS 2026"
    rows={[
      {chip: 'ok', label: 'KATA POLIS', text: 'Ketua Polis Daerah Johor Bahru Selatan mengesahkan laporan itu. Polis sedang menyiasat.'},
      {chip: 'claim', label: 'MENURUT KELUARGA', text: 'Dia dirawat di hospital kerana lebam pada lengan, badan dan paha.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Tarikh kejadian.'},
      {chip: 'no', label: 'BELUM DINYATAKAN', text: 'Status siasatan dan seksyen yang digunakan.'},
    ]}
  />
);

const PENALTY = ['Denda sehingga RM50,000', 'Penjara sehingga 20 tahun', 'Atau kedua-duanya'];

/** 4 · the law, framed as general law: no charge is implied */
export const IgJbhos4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, undang-undang</Kick>
        <H2 lines={['Menganiaya kanak-kanak', 'boleh dihukum:']} size={68} />
        <div style={{marginTop: 44}}>
          {PENALTY.map((a, i) => (
            <Rise key={a} at={0.3 + i * 0.4} dy={22} style={{marginBottom: 22}}>
              <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '24px 34px', fontSize: 46, fontWeight: 800, lineHeight: 1.15}}>{a}</div>
            </Rise>
          ))}
        </div>
        <Rise at={1.8} dy={16} style={{marginTop: 22}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Polis belum menyatakan seksyen siasatan kes ini.</p>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.2, 2.6)}}>AKTA KANAK-KANAK 2001, S.31(1), PINDAAN 2016, LAPOR NST DAN SINAR HARIAN</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · useful slide: the help line */
export const IgJbhos5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 300}}>
        <Kick>Simpan nombor ini</Kick>
        <H2 lines={['Jika anda tahu ada', 'kanak-kanak didera,', 'hubungi Talian Kasih.']} size={68} />
        <Rise at={0.6} dy={30}>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 900, fontSize: 250, lineHeight: 1, letterSpacing: -6, marginTop: 30}}>15999</div>
        </Rise>
        <Rise at={1.4} dy={16} style={{marginTop: 20}}>
          <div style={{fontSize: 34, fontWeight: 600}}>Simpan dan kongsi kepada keluarga anda.</div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>SUMBER: KPWKM</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · closing question */
export const IgJbhos6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={70}
    lines={['Siapakah yang patut', 'mengajar kanak-kanak', 'cara mendapatkan', <span key="k" style={{color: AMBER}}>bantuan apabila</span>, <span key="r" style={{color: AMBER}}>dipukul di rumah?</span>]}
    sources={`SUMBER: FMT, AKTA KANAK-KANAK 2001, KPWKM. ${CREDIT}`}
  />
);

export const IG_JBHOS = [IgJbhos1, IgJbhos2, IgJbhos3, IgJbhos4, IgJbhos5, IgJbhos6];
