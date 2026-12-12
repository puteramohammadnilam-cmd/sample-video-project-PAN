import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 10, 10, 9, 7];

// IG carousel, RADAR Dua beradik maut, Pasir Mas (27 Nov 2026). SENSITIVE: minors, deaths. Same rules as the film
// (research/plan_lubangpasirmas_advisor.md): police sequence with "dipercayai", cause under investigation, ages only,
// no names, no school, no route, no blame cue on the 18-year-old, no generated scene picture.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Dua beradik maut, Pasir Mas';
const POLICE = 'KETUA POLIS DAERAH PASIR MAS, ACP MAZLAN HASSAN (SINAR HARIAN, 26 NOV)';

/** 1, cover: satellite of Kampung Bechah, Tendong (no exact spot), headline static from frame 0 */
export const IgBeradikpasirmas1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.05 * prog(t, 0, DUR[0], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150, height: 470, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,.6)'}}>
        <Img src={staticFile('ig/beradikpasirmas/sat.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, filter: 'brightness(0.8)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: C.ink, background: 'rgba(5,5,5,0.85)', border: `3px solid ${AMBER}`, padding: '8px 16px'}}>KAMPUNG BECHAH, TENDONG</div>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, top: 632, fontSize: 26}}>IMEJ SATELIT: ESRI, MAXAR. TITIK TEPAT TIDAK DINYATAKAN</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 700}}>
        <Kick>Pasir Mas, Khamis 26 Nov</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Dua beradik</div>
          <div style={{color: AMBER}}>maut di Pasir Mas.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>10 dan 6 tahun. Motosikal yang mereka naiki bersama abang sulung terbabas ketika pulang dari sekolah.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgBeradikpasirmas2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Siasatan awal polis,', 'ikut urutan.']} size={38} gap={36} railH={640}
    rows={[
      {date: '1', text: 'Motosikal dipercayai hilang kawalan.'},
      {date: '2', text: 'Bergesel dengan tiang lampu di kiri jalan.'},
      {date: '3', text: 'Kemudian melanggar lubang. Ketiga-tiga beradik itu tercampak.'},
      {date: 'PUNCA', text: 'Punca sebenar masih disiasat polis.', src: POLICE},
    ]}
  />
);

/** 3, board: what police said / what is not known (the PDRM photo was cut: Fable stills MUST 1) */
export const IgBeradikpasirmas3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={KICK} title={['Apa yang diketahui,', 'apa yang belum.']}
    note="SETAKAT JUMAAT PAGI 27 NOV, IKUT LAPORAN."
    rows={[
      {chip: 'claim', label: 'KENYATAAN POLIS', text: 'Motosikal dipercayai hilang kawalan, bergesel dengan tiang lampu, kemudian melanggar lubang.', src: POLICE},
      {chip: 'no', label: 'PUNCA SEBENAR', text: 'Masih disiasat polis.'},
      {chip: 'no', label: 'TITIK TEPAT', text: 'Lokasi tepat di jalan tidak dinyatakan.'},
    ]}
  />
);

/** 4, who: ages only */
const ROWS = [
  {age: '10', text: 'Meninggal dunia di tempat kejadian.'},
  {age: '6', text: 'Meninggal dunia ketika dirawat di hospital, kata polis.'},
  {age: '18', text: 'Abang sulung mereka, yang menunggang. Cedera.'},
];
export const IgBeradikpasirmas4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{`${KICK}, tiga beradik`}</Kick>
      <H2 lines={['Dua meninggal dunia,', 'abang sulung cedera.']} size={68} />
      <div style={{marginTop: 46}}>
        {ROWS.map((r, i) => (
          <Rise key={r.age} at={0.3 + i * 0.4} dy={20} style={{display: 'flex', gap: 30, alignItems: 'center', marginBottom: 40}}>
            <div style={{width: 230, flex: '0 0 230px', textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1, color: i < 2 ? AMBER : IG.mid}}>
              {r.age}
              <span style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginLeft: 6}}>TAHUN</span>
            </div>
            <p style={{margin: 0, fontSize: 40, lineHeight: 1.25, fontWeight: 600, color: i < 2 ? C.ink : IG.mid}}>{r.text}</p>
          </Rise>
        ))}
      </div>
      <Src style={{marginTop: 6}}>SUMBER: POLIS (UTUSAN MELAYU PLUS, SINAR HARIAN, 26 NOV)</Src>
    </div>
    <Chrome n={4} total={TOTAL} />
  </Page>
);

/** 5, the father's detail + the ask not to speculate */
export const IgBeradikpasirmas5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 190}}>
      <Kick>{`${KICK}, kata bapa mereka`}</Kick>
      <Rise at={0.2} dy={24} style={{marginTop: 30}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '30px 36px'}}>
          <div style={{fontSize: 42, lineHeight: 1.3, fontWeight: 700}}>Pemilik kedai yang jual kuih buatan ibu bapa mereka cam motosikal itu, lalu telefon si bapa.</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 14}}>SUMBER: BAPA MANGSA (SINAR HARIAN, 26 NOV)</div>
        </div>
      </Rise>
      <Rise at={1.0} dy={20} style={{marginTop: 40}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
          <div style={{fontSize: 42, lineHeight: 1.3, fontWeight: 700}}>Punca sebenar belum dipastikan. <span style={{color: AMBER}}>Tolong jangan buat andaian atau salahkan sesiapa.</span></div>
        </div>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} />
  </Page>
);

export const IgBeradikpasirmas6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={['Takziah buat', <span key="k" style={{color: AMBER}}>keluarga mereka.</span>]}
    note="Punca sebenar masih disiasat polis."
    sources="SUMBER: POLIS DAERAH PASIR MAS (SINAR HARIAN, UTUSAN MELAYU PLUS, 26 NOV), BAPA MANGSA (SINAR HARIAN, 26 NOV)."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_BERADIKPASIRMAS = [IgBeradikpasirmas1, IgBeradikpasirmas2, IgBeradikpasirmas3, IgBeradikpasirmas4, IgBeradikpasirmas5, IgBeradikpasirmas6];
