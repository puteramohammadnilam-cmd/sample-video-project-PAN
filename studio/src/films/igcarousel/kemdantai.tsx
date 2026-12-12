import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {Backdrop, BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 14, 12, 12, 12];

// IG carousel, RADAR Kem Pantai Dantai (9 Dis 2026). Real death: no picture of the child, no illustration, real map only.
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const SRC = 'KENYATAAN KETUA BBP TUARAN, LAPOR SINAR HARIAN DAN THE BORNEO POST, 8 DIS';

/** 1 · cover: real satellite map pushes slowly into the estimated village spot */
export const IgKemdantai1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, DUR[0], CAMERA);
  const pin = prog(t, 0.5, 1.0, STAMP);
  const tag = prog(t, 0.5, 1.0, STAMP);
  const PX = 541;
  const PY = 310;
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 620, overflow: 'hidden'}}>
        <Img src={staticFile('ig/kemdantai/map1.jpg')} style={{width: 1080, height: 620, objectFit: 'cover', transformOrigin: `${PX}px ${PY}px`, transform: `scale(${1.0 + 0.16 * k})`, filter: 'grayscale(1) brightness(.85)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
        <div style={{position: 'absolute', left: PX - 18, top: PY - 18, width: 36, height: 36, borderRadius: 18, background: AMBER, border: '5px solid #050505', boxShadow: `0 0 0 3px ${AMBER}`, opacity: prog(t, 0.5, 0.6), transform: `scale(${0.4 + 0.6 * pin})`}} />
        <Stamp at={1.0} style={{position: 'absolute', left: PX + 36, top: PY - 16, zIndex: 2}}>
          <div style={{background: 'rgba(5,5,5,.85)', border: `1px solid ${AMBER}`, padding: '8px 16px'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1}}>Kampung Lok Nunuk</div>
            <div style={{fontFamily: MONO, fontSize: 26, color: AMBER}}>LOKASI ANGGARAN</div>
          </div>
        </Stamp>
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#SABAH</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 650}}>
        <Kick>Pantai Dantai, Tuaran, Selasa 8 Dis 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: 1.04, whiteSpace: 'nowrap', letterSpacing: -1.5, wordSpacing: '0.08em'}}>
          <div>MURID <span style={{color: AMBER}}>12</span> TAHUN MENINGGAL</div>
          <div>DUNIA KETIKA BERKHEMAH</div>
          <div>DI PANTAI DANTAI, TUARAN</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Kenyataan Bomba, 8 Dis 2026.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2 · what happened: the number lands whole */
export const IgKemdantai2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <Backdrop img="ig/kemdantai/map2.jpg" dur={DUR[1]} position="center 50%" dim={0.4} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Kem Pantai Dantai, apa yang berlaku</Kick>
        <H2 lines={['Murid Tahun 6 meninggal', 'dunia ketika berkhemah.']} size={68} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        <Body at={0.3}>Selasa 8 Dis 2026. Murid lelaki berusia 12 tahun itu meninggal dunia ketika aktiviti perkhemahan di Pantai Dantai, Kampung Lok Nunuk, Tuaran, Sabah. Dia berkhemah bersama</Body>
        <Rise at={1.2} dy={30}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 14}}>
            <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 220, lineHeight: 0.95, letterSpacing: -6}}>18</div>
            <div style={{fontSize: 52, fontWeight: 800}}>murid lain.</div>
          </div>
        </Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 1.8, 2.3)}}>{SRC}. {CREDIT}</Src>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

type RailRow = {when: string; text: string; filled: boolean};
const RAIL: RailRow[] = [
  {when: '8.05 PAGI', text: 'Bapa murid itu menghubungi Bomba dan melaporkan dia hilang.', filled: true},
  {when: '', text: 'Orang awam menemui murid itu di pantai.', filled: false},
  {when: '', text: 'Pasukan perubatan di lokasi mengesahkan dia meninggal dunia akibat lemas.', filled: false},
  {when: '10.15 PAGI', text: 'Operasi Bomba ditamatkan.', filled: true},
];

/** 3 · Bomba statement as a vertical rail */
export const IgKemdantai3: React.FC = () => {
  const t = useT();
  const rail = prog(t, 0.2, 1.7, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Kem Pantai Dantai, kata Bomba</Kick>
        <H2 lines={['Kenyataan Bomba, ikut', 'urutan.']} />
        <div style={{position: 'relative', marginTop: 50, paddingLeft: 56}}>
          <div style={{position: 'absolute', left: 10, top: 14, width: 3, height: 700, background: '#3A3A37', transform: `scaleY(${rail})`, transformOrigin: 'top'}} />
          {RAIL.map((r, i) => {
            const at = 0.3 + i * 0.5;
            return (
              <div key={i} style={{position: 'relative', marginBottom: 44}}>
                <Stamp at={at} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}>
                  <div style={{width: 23, height: 23, background: r.filled ? AMBER : C.bg, border: `3px solid ${AMBER}`, boxSizing: 'border-box'}} />
                </Stamp>
                <Slide at={at + 0.1}>
                  {r.when ? <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8, letterSpacing: 1}}>{r.when}</div> : null}
                  <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 500}}>{r.text}</p>
                </Slide>
              </div>
            );
          })}
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 110, opacity: prog(t, 2.2, 2.6)}}>{SRC}</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4 · board */
export const IgKemdantai4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick="Kem Pantai Dantai, siapa kata apa" title={['Apa yang disahkan, apa', 'yang belum.']}
    note="SETAKAT PAGI 9 DIS 2026"
    rows={[
      {chip: 'ok', label: 'KATA BOMBA', text: 'Pasukan perubatan di lokasi mengesahkan murid itu meninggal dunia akibat lemas.'},
      {chip: 'ok', label: 'KATA BOMBA', text: 'Dia berkhemah bersama 18 murid lain. Operasi Bomba ditamatkan 10.15 pagi.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Bilakah murid itu mula hilang.'},
      {chip: 'no', label: 'BELUM ADA', text: 'Kenyataan polis. Tiada ditemui setakat pagi 9 Dis.'},
    ]}
  />
);

const ASKS = ['Siapa guru pengiring di lokasi?', 'Adakah aktiviti air dibenarkan?', 'Apakah nombor kecemasan di lokasi?'];

/** 5 · useful slide: neutral questions parents can ask, no claims about rules */
export const IgKemdantai5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Senarai semak PAKSI</Kick>
        <H2 lines={['Jika anak anda menyertai', 'perkhemahan, tanya pihak', 'sekolah.']} size={68} />
        <div style={{marginTop: 50}}>
          {ASKS.map((a, i) => (
            <Rise key={a} at={0.3 + i * 0.5} dy={26} style={{marginBottom: 28}}>
              <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '28px 36px', display: 'flex', gap: 28, alignItems: 'center'}}>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, color: AMBER, lineHeight: 1}}>{i + 1}</div>
                <div style={{fontSize: 44, fontWeight: 700, lineHeight: 1.2}}>{a}</div>
              </div>
            </Rise>
          ))}
        </div>
        <Rise at={2.0} dy={16} style={{marginTop: 20}}>
          <div style={{fontSize: 32, fontWeight: 600}}>Simpan dan kongsi kepada ibu bapa lain.</div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.2, 2.6)}}>SENARAI SEMAK PAKSI, BUKAN PERATURAN RASMI</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · closing question */
export const IgKemdantai6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick="Kem Pantai Dantai" size={74}
    lines={['Apakah yang patut', 'disemak sebelum murid', <span key="k" style={{color: AMBER}}>berkhemah di pantai?</span>]}
    note="PAKSI mengucapkan takziah kepada keluarga murid itu."
    sources="SUMBER: SINAR HARIAN, THE BORNEO POST. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS"
  />
);

export const IG_KEMDANTAI = [IgKemdantai1, IgKemdantai2, IgKemdantai3, IgKemdantai4, IgKemdantai5, IgKemdantai6];
