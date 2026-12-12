import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s) */
export const DUR = [10, 10, 18, 15, 12, 13, 9];

// IG carousel, RADAR "Hadi mendakwa AS pernah cuba menjatuhkan kerajaan BN. Siasatan polis masih berjalan." (8 Dis 2026).
// Official statements only, same facts as the film (research/radar_hadias_facts.md, plan_hadias.md). No verdict words.
const TOTAL = 7;
const P = IG.pad;
const HADI = 'radar/hadias/hadi_star_4251610.jpg';
const S_KDN = 'SUMBER: JAWAPAN BERTULIS KDN, 7 DIS (KOSMO, THE STAR, 8 DIS)';

const Push: React.FC<{src: string; w: number; h: number; pos?: string}> = ({src, w, h, pos = '60% 35%'}) => {
  const k = prog(useT(), 0, 2.6, CAMERA);
  return <Img src={staticFile(src)} style={{width: w, height: h, objectFit: 'cover', objectPosition: pos, transform: `scale(${1.02 + 0.08 * k})`, filter: 'brightness(.9)'}} />;
};

/** 1, cover */
export const IgHadiAs1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Push src={HADI} w={1080} h={560} pos="60% 12%" />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Politik</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>JAWAPAN BERTULIS KDN, 7 DIS</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 70}}>Hadi mendakwa AS pernah</div>
          <div style={{fontSize: 70}}>cuba jatuhkan kerajaan BN</div>
          <div style={{fontSize: 72, color: AMBER, marginTop: 12}}>Siasatan polis masih berjalan</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>KDN: belum ada pengesahan rasmi. Kedutaan AS menafikan. Slaid 6: kenapa polis menyiasat.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>Foto: The Star</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** quote slide: photo + name, verbatim quote, source */
const QuoteSlide: React.FC<{n: number; kick: string; title: string; photo: string; pos: string; name: string; role: string; q: string; src: string; credit: string}> = ({n, kick, title, photo, pos, name, role, q, src, credit}) => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{kick}</Kick>
        <H2 lines={[title]} size={68} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 390, display: 'flex', gap: 36, alignItems: 'center'}}>
        <Rise at={0.2} dy={16}>
          <Img src={staticFile(photo)} style={{width: 270, height: 320, objectFit: 'cover', objectPosition: pos, display: 'block'}} />
        </Rise>
        <Rise at={0.4} dy={16}>
          <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.1}}>{name}</div>
          <div style={{fontSize: 30, lineHeight: 1.25, marginTop: 10, color: C.mid}}>{role}</div>
        </Rise>
      </div>
      <Rise at={0.9} dy={20} style={{position: 'absolute', left: P, right: P, top: 760}}>
        <div style={{border: `2px solid ${C.line}`, borderLeftWidth: 8, borderLeftColor: AMBER, padding: '28px 32px'}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.26, fontWeight: 700}}>{q}</p>
        </div>
      </Rise>
      <Src style={{position: 'absolute', left: P, right: P, top: 1130, opacity: prog(t, 1.8, 2.4)}}>{src}</Src>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>{credit}</Src>
      <Chrome n={n} total={TOTAL} />
    </Page>
  );
};

/** 2, the claim, verbatim */
export const IgHadiAs2: React.FC = () => (
  <QuoteSlide
    n={2} kick="Dakwaan Hadi, belum disahkan" title="Muktamar PAS, 5 Sep"
    photo={HADI} pos="62% 30%" name="Tan Sri Abdul Hadi Awang" role="Presiden PAS, ucapan penggulungan di Kota Bharu"
    q="“Nak ajak bincang, sanggup nak jatuh kerajaan, nak ambil alih kerajaan. Amerika sanggup tolong ini.”"
    src="SUMBER: MALAYSIAKINI, 5 SEP 2026. MENURUT HADI, IA BERLAKU SEMASA SALAH SATU LAWATAN OBAMA, KETIKA BN MEMERINTAH."
    credit="Foto: The Star"
  />
);

/** 3, by date */
export const IgHadiAs3: React.FC = () => (
  <TimelineSlide
    n={3} total={TOTAL} kick="Dakwaan Hadi, mengikut tarikh" title={['Apa berlaku', 'sejak September']} size={34} gap={22} railH={700}
    rows={[
      {date: '5 SEP', text: 'Hadi membuat dakwaan itu di Muktamar PAS ke-72.', src: 'MALAYSIAKINI'},
      {date: '6 SEP', text: 'Kedutaan AS di Kuala Lumpur menafikannya.', src: 'THE STAR'},
      {date: '7 SEP', text: 'Bukit Aman: 12 laporan polis diterima.', src: 'THE STAR'},
      {date: '2 DIS', text: 'KDN: masih terlalu awal untuk membuat kesimpulan.', src: 'MALAYSIAKINI'},
      {date: '7 DIS', text: 'KDN: belum ada pengesahan rasmi. Siasatan masih berjalan.', src: 'KOSMO, THE STAR'},
    ]}
  />
);

/** 4, board */
export const IgHadiAs4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick="Dakwaan Hadi, status" title={['Apa yang disahkan', 'dan apa yang belum']} size={34}
    rows={[
      {chip: 'ok', label: 'DISAHKAN KDN', text: 'Polis menerima 12 laporan dan membuka kertas siasatan. Keterangan Abdul Hadi telah dirakam.'},
      {chip: 'claim', label: 'KENYATAAN SAHAJA', text: 'Kedutaan AS menafikan bahawa AS pernah cuba menentukan kepemimpinan politik Malaysia.'},
      {chip: 'no', label: 'BELUM DISAHKAN', text: 'Dakwaan bahawa AS sanggup membantu menjatuhkan kerajaan BN. Hasil siasatan belum ada.'},
    ]}
    note={S_KDN}
  />
);

/** 5, the 7 Dis reply, verbatim */
export const IgHadiAs5: React.FC = () => (
  <QuoteSlide
    n={5} kick="Dakwaan Hadi, jawapan KDN" title="Jawapan bertulis, 7 Dis"
    photo="radar/hadias/saifuddin_face.jpg" pos="50% 35%" name="Datuk Seri Saifuddin Nasution Ismail" role="Menteri Dalam Negeri, menjawab Ramkarpal Singh (PH-Bukit Gelugor)"
    q="“…belum terdapat sebarang pengesahan rasmi bahawa kerajaan Amerika Syarikat pernah berusaha untuk menumbangkan Kerajaan Malaysia…”"
    src="SUMBER: JAWAPAN BERTULIS DI LAMAN SESAWANG PARLIMEN, DIPETIK KOSMO, 8 DIS 2026"
    credit="Foto: The Star, Nov 2026"
  />
);

const Row: React.FC<{at: number; chip: string; children: React.ReactNode}> = ({at, chip, children}) => (
  <div style={{padding: '18px 0 20px', position: 'relative', borderTop: `2px solid ${C.line}`}}>
    <Stamp at={at}><div style={{marginBottom: 10}}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, background: AMBER, color: C.bg}}>{chip}</span></div></Stamp>
    <Rise at={at + 0.15} dy={12}>{children}</Rise>
  </div>
);
const T: React.CSSProperties = {margin: 0, fontSize: 38, lineHeight: 1.24, fontWeight: 600};

/** 6, the slide to save: why police opened a file, and under which laws */
export const IgHadiAs6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Dakwaan Hadi, simpan slaid ini</Kick>
        <H2 lines={['Kenapa polis menyiasat']} size={70} />
        <div style={{marginTop: 36}}>
          <Row at={0.3} chip="SEBAB, MENURUT KDN">
            <p style={T}>Dakwaan ini melibatkan campur tangan asing dan kedaulatan negara.</p>
          </Row>
          <Row at={0.8} chip="SEKSYEN 505(b) KANUN KESEKSAAN">
            <p style={T}>Kenyataan yang boleh menimbulkan ketakutan atau kegemparan awam.</p>
          </Row>
          <Row at={1.3} chip="SEKSYEN 233 AKTA KOMUNIKASI DAN MULTIMEDIA">
            <p style={T}>Penggunaan tidak wajar kemudahan rangkaian.</p>
          </Row>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: KDN, 7 DIS (KOSMO); BUKIT AMAN, 7 SEP (THE STAR)</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, close */
export const IgHadiAs7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="Dakwaan Hadi, soalan" size={74}
    lines={[<span key="a"><span style={{color: AMBER}}>Sejauh manakah</span> hasil</span>, 'siasatan ini patut', 'didedahkan kepada', 'orang ramai?']}
    note="Tulis di ruang komen."
    sources="SUMBER: KOSMO, THE STAR, MALAYSIAKINI."
  />
);

export const IG_HADIAS = [IgHadiAs1, IgHadiAs2, IgHadiAs3, IgHadiAs4, IgHadiAs5, IgHadiAs6, IgHadiAs7];
