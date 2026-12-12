import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';
import {Molecule} from '../radar/stories_vapeanalog';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 10, 14, 13, 10, 10];

// IG carousel, RADAR analog nikotin (10 Dis 2026). Flag-safe: no device, smoke, liquid, brand, price or how-to.
// Every claim attributed to Pusat Racun Negara (FMT, NST). Molecule drawing is PAKSI's schematic.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Analog nikotin dalam vape';
const SRC_PRN = 'PUSAT RACUN NEGARA (USM) VIA FMT DAN NST, 10 DIS 2026';

/** 1 · cover: the two molecules draw in, the extra CH3 lands in amber */
export const IgVape1: React.FC = () => {
  const t = useT();
  const d = prog(t, 0, 0.8);
  const ch3 = prog(t, 1.0, 1.35, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#KESIHATAN</div>
      </div>
      <div style={{position: 'absolute', left: P - 20, top: 330, display: 'flex', gap: 40}}>
        <Molecule draw={d} ch3={0} label="NIKOTIN" sub="MOLEKUL ASAL" />
        <Molecule draw={d} ch3={ch3} label="6-METILNIKOTIN" sub="CONTOH ANALOG (NST)" hot />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 690}}>
        <Kick>Pusat Racun Negara, 10 Dis 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: 1.04, letterSpacing: -1.5}}>
          <div>ANALOG NIKOTIN</div>
          <div style={{color: AMBER}}>5–6 KALI LEBIH KUAT</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Kebanyakannya dipasarkan sebagai "tanpa nikotin", kata pusat itu.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>RAJAH STRUKTUR: PAKSI</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2 · what it is: the multiple lands whole */
export const IgVape2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, apa itu</Kick>
        <H2 lines={['Molekul nikotin yang', 'strukturnya diubah.']} size={68} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        <Body at={0.3}>Ia dibuat di makmal untuk bertindak seperti nikotin biasa. Menurut Pusat Racun Negara, ia</Body>
        <Rise at={1.2} dy={30}>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: 0.95, letterSpacing: -6, marginTop: 14}}>5–6 kali</div>
        </Rise>
        <Rise at={1.6} dy={16}><p style={{margin: '10px 0 0', fontSize: 44, lineHeight: 1.3, fontWeight: 700}}>lebih kuat daripada nikotin biasa.</p></Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 1.8, 2.3)}}>{SRC_PRN}</Src>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3 · board */
export const IgVape3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, siapa kata apa`} title={['Apa yang dikatakan, apa', 'yang belum diketahui.']}
    note="SETAKAT 10 DIS 2026"
    rows={[
      {chip: 'claim', label: 'KATA PUSAT RACUN NEGARA', text: 'Kebanyakan vape yang mengandunginya dipasarkan sebagai "tanpa nikotin" atau "lebih selamat". Pusat itu menyebutnya taktik mengelirukan.'},
      {chip: 'claim', label: 'KAJIAN AWAL', text: 'Kajian makmal dan haiwan menunjukkan 6-MN lebih toksik daripada nikotin biasa, menurut NST.'},
      {chip: 'no', label: 'BELUM MUKTAMAD', text: 'Kesan kesihatannya, kata pusat itu.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Respons KKM.'},
    ]}
  />
);

/** 4 · the law gap */
export const IgVape4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, undang-undang</Kick>
        <H2 lines={['Strukturnya direka', 'untuk mengelak', 'definisi nikotin dalam:']} size={64} />
        <div style={{marginTop: 40}}>
          {['Akta Racun 1952', 'Akta 852 (2024)'].map((a, i) => (
            <Rise key={a} at={0.3 + i * 0.4} dy={22} style={{marginBottom: 22}}>
              <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '24px 34px', fontSize: 46, fontWeight: 800, lineHeight: 1.15}}>{a}</div>
            </Rise>
          ))}
        </div>
        <Rise at={1.4} dy={16} style={{marginTop: 22}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.35}}>Pusat itu mahu kawalan berdasarkan <span style={{color: AMBER}}>kesan bahan, bukan nama kimianya</span>, selaras dengan cadangan WHO.</p>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>PUSAT RACUN NEGARA VIA NST, 10 DIS 2026</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · useful slide: the poison centre line */
export const IgVape5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 300}}>
        <Kick>Simpan nombor ini</Kick>
        <H2 lines={['Syak keracunan?', 'Hubungi Pusat', 'Racun Negara.']} size={68} />
        <Rise at={0.6} dy={30}>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: -4, marginTop: 30, whiteSpace: 'nowrap'}}>04-653 6999</div>
        </Rise>
        <Rise at={1.2} dy={16} style={{marginTop: 24}}>
          <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.4}}>Isnin hingga Jumaat: 8 pagi hingga 10 malam.<br />Sabtu, Ahad, cuti umum: 8 pagi hingga 5 petang.</div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>SUMBER: PRN.USM.MY</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · closing question */
export const IgVape6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={74}
    lines={['Bilakah undang-undang', 'patut mengawal', <span key="a" style={{color: AMBER}}>analog nikotin</span>, <span key="b" style={{color: AMBER}}>seperti nikotin biasa?</span>]}
    sources="SUMBER: PUSAT RACUN NEGARA (USM) VIA FMT DAN NST, PRN.USM.MY. RAJAH STRUKTUR: PAKSI"
  />
);

export const IG_VAPE = [IgVape1, IgVape2, IgVape3, IgVape4, IgVape5, IgVape6];
