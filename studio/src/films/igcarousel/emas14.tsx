import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide, CoverSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 14, 14, 10, 10, 12, 8];

// IG carousel, RADAR Emas RM14 juta (22 Nov 2026). Hedge everywhere: 17.6 kg disahkan emas, 8.2 kg disyaki.
const TOTAL = 7;
const P = IG.pad;

export const IgEmas141: React.FC = () => (
  <CoverSlide
    img="ig/emas14/sea.jpg" dur={DUR[0]} total={TOTAL} topic="EMAS"
    kick="Bea Cukai Indonesia, 5 dan 12 Nov 2026"
    head={[<><span key="a" style={{color: AMBER}}>3</span> kes, <span key="b" style={{color: AMBER}}>25.8</span> kg,</>, 'semua ke Malaysia.']} headSize={104}
    sub="17.6 kg disahkan emas, 8.2 kg lagi disyaki. Kira-kira RM14 juta, kata FMT. Tiga kes: slide 6."
    band="Banjarmasin dan Padang" objectPosition="center 55%" bandAt={{left: 70, top: 360}}
    credit="PETA: NASA SRTM"
  />
);

export const IgEmas142: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick="Emas ke Malaysia" title={['Apa yang berlaku, ikut', 'tarikh.']} size={34} gap={30} railH={760}
    rows={[
      {date: 'KHAMIS 5 NOV', text: 'Banjarmasin: 4.2 kg disyaki emas ditahan.', src: 'BEA CUKAI INDONESIA'},
      {date: 'KHAMIS 12 NOV', text: 'Banjarmasin: 17.6 kg. Padang: kira-kira 4 kg, disyaki emas.', src: 'BEA CUKAI INDONESIA, LAPOR REPUBLIKA'},
      {date: 'ISNIN 16 NOV', text: 'Sidang media: dua kes Banjarmasin, 21.8 kg.', src: 'INFOPUBLIK'},
      {date: 'RABU 18 NOV', text: 'Sidang media kes Padang.', src: 'LAPOR REPUBLIKA'},
      {date: 'SABTU 21 NOV', text: 'FMT jumlahkan tiga kes: 25.8 kg.', src: 'FMT'},
    ]}
  />
);

export const IgEmas143: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="Emas ke Malaysia, Siapa kata apa" title={['Apa yang disahkan, apa', 'yang belum.']} size={32}
    note="SETAKAT 22 NOV 2026"
    rows={[
      {chip: 'ok', label: 'DISAHKAN BEA CUKAI INDONESIA', text: '17 batang, 17.6 kg emas, kes Banjarmasin 12 Nov.', src: 'DIUJI XRF'},
      {chip: 'claim', label: 'DISYAKI EMAS', text: '4.2 kg (5 Nov) dan kira-kira 4 kg di Padang (12 Nov).'},
      {chip: 'claim', label: 'ANGGARAN, KATA FMT', text: 'Kira-kira RM14 juta. Anggaran Indonesia: Rp62.5 bilion.'},
      {chip: 'no', label: 'BELUM ADA', text: 'Kenyataan pihak Malaysia.'},
    ]}
  />
);

/** 4, evidence: the real press-conference photo pushes in slowly, the DG's line lands */
export const IgEmas144: React.FC = () => {
  const t = useT();
  const push = 1 + 0.06 * prog(t, 0.2, DUR[3], CAMERA);
  const reveal = prog(t, 0.2, 0.9, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Sidang media, 16 Nov</Kick>
        <H2 lines={['Apa kata Bea Cukai', 'Indonesia.']} />
        <div style={{marginTop: 44, position: 'relative', height: 480, overflow: 'hidden', border: `2px solid ${C.line}`, clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`}}>
          <Img src={staticFile('ig/emas14/press.jpg')} style={{width: '100%', height: 480, objectFit: 'cover', objectPosition: 'center 30%', transform: `scale(${push})`}} />
          <Rise at={0.9} dy={10} style={{position: 'absolute', left: 0, bottom: 6}}>
            <span style={{background: C.bg, fontFamily: MONO, fontSize: 26, padding: '8px 14px'}}>KETUA PENGARAH BEA CUKAI</span>
          </Rise>
        </div>
        <Body at={1.2} style={{marginTop: 30, fontSize: 36, fontWeight: 700}}>Tidak tahu atau sengaja langgar prosedur, tetap boleh berakhir dengan kesalahan undang-undang.</Body>
        <Src style={{marginTop: 18, opacity: prog(t, 2.0, 2.5)}}>FOTO: HUMAS BEA CUKAI, MELALUI INFOPUBLIK</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, why: the duty figure appears whole over the map */
export const IgEmas145: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/emas14/sea.jpg" dur={DUR[4]} position="center 60%" dim={0.5} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Bea keluar emas</Kick>
        <H2 lines={['Bea keluar yang', 'sepatutnya dibayar.']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        <Rise at={0.3} dy={30}>
          <div style={{fontFamily: MONO, fontSize: 30, color: AMBER, letterSpacing: 2}}>DUA KES BANJARMASIN</div>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -4, whiteSpace: 'nowrap'}}>Rp5.2 bilion</div>
        </Rise>
        <Body at={0.9} style={{marginTop: 24}}>Kata Bea Cukai. Indonesia kenakan bea keluar ke atas emas tertentu sejak 23 Dis 2025.</Body>
        <Src style={{marginTop: 20, opacity: prog(t, 1.6, 2.1)}}>BEA CUKAI INDONESIA, MELALUI INFOPUBLIK, 16 NOV.</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

const CASES = [
  {at: 0.3, date: 'KHAMIS 5 NOV', place: 'Banjarmasin', kg: '4.2 kg', status: 'disyaki emas', who: '4 wanita warga Indonesia, ke Kuala Lumpur', ok: false},
  {at: 0.7, date: 'KHAMIS 12 NOV', place: 'Banjarmasin', kg: '17.6 kg', status: 'disahkan emas', who: '3 orang, ke Kuala Lumpur', ok: true},
  {at: 1.1, date: 'KHAMIS 12 NOV', place: 'Padang', kg: '~4 kg', status: 'disyaki emas', who: 'lelaki Malaysia, 34, ke Malaysia', ok: false},
];

/** 6, useful: the three cases side by side, each column stamps in whole */
export const IgEmas146: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Emas ke Malaysia, Disimpan untuk rujukan</Kick>
        <H2 lines={['Tiga kes, sebelah', 'menyebelah.']} />
        <div style={{display: 'flex', gap: 14, marginTop: 44}}>
          {CASES.map((c) => (
            <Stamp key={c.date + c.place} at={c.at} style={{flex: 1, transformOrigin: 'center'}}>
              <div style={{borderTop: `6px solid ${c.ok ? AMBER : C.ink}`, background: '#121211', padding: '22px 16px', minHeight: 440}}>
                <div style={{fontFamily: MONO, fontSize: 26, color: AMBER}}>{c.date}</div>
                <div style={{fontSize: 36, fontWeight: 800, margin: '14px 0 6px'}}>{c.place}</div>
                <div style={{fontSize: 56, fontWeight: 800, letterSpacing: -2, color: c.ok ? AMBER : C.ink}}>{c.kg}</div>
                <div style={{fontFamily: MONO, fontSize: 26, margin: '8px 0 18px', color: c.ok ? AMBER : C.ink}}>{c.status}</div>
                <div style={{fontSize: 30, lineHeight: 1.25, fontWeight: 500}}>{c.who}</div>
              </div>
            </Stamp>
          ))}
        </div>
        <Rise at={1.8} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.3, fontWeight: 700}}>Jumlah tiga kes 25.8 kg, kata FMT. Sidang media 16 Nov: Banjarmasin sahaja, 21.8 kg.</p>
        </Rise>
        <Src style={{marginTop: 14, opacity: prog(t, 2.4, 2.9)}}>BEA CUKAI INDONESIA, INFOPUBLIK, REPUBLIKA, FMT</Src>
      </div>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

export const IgEmas147: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="Soalan untuk anda" size={96}
    lines={['Bila patut JKDM', 'jelaskan kes', <span key="k" style={{color: AMBER}}>emas ini?</span>]}
    note="Belum ada kenyataan pihak Malaysia."
    sources="SUMBER: INFOPUBLIK, OKEZONE, REPUBLIKA, BISNIS, FMT"
  />
);

export const IG_EMAS14 = [IgEmas141, IgEmas142, IgEmas143, IgEmas144, IgEmas145, IgEmas146, IgEmas147];
