import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 14, 10, 12, 10, 8];

// IG carousel, RADAR refill (11 Dis 2026, stories_refill.tsx). Private TPA arrangement, NOT a KKM scheme. Every claim attributed to
// the three groups via The Star + FMT; CodeBlue (opinion-labelled) only on the patient-choice ask. Real artifact: The Star crop.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'Isi semula ubat TPA';
const SRC = 'TIGA PERSATUAN VIA THE STAR, FMT, 11 DIS 2026';

/** 1 · cover: Malaysia lit as one, slow push */
export const IgRefill1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 620, overflow: 'hidden'}}>
        <Img src={staticFile('ig/refill/map1.jpg')} style={{width: 1080, height: 620, objectFit: 'cover', transform: `scale(${1.0 + 0.08 * k})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 170, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#KESIHATAN</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 650}}>
        <Kick>Kenyataan bersama doktor, 11 Dis 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.04, whiteSpace: 'nowrap', letterSpacing: -1.5}}>
          <div>ISI SEMULA UBAT</div>
          <div style={{color: AMBER}}>MELALUI TELEPERUBATAN</div>
          <div style={{color: AMBER}}>MULAI 1 JAN 2027</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Untuk pekerja syarikat terpilih. Tiga persatuan doktor mahu aturan ini ditangguhkan.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>IMEJ SATELIT: ESRI</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2 · what happened, by date */
export const IgRefill2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={`${KICK}, apa yang berlaku`} title={['Surat kepada klinik', 'panel, 3 Disember.']}
    rows={[
      {date: '3 DIS 2026', text: 'Sebuah TPA menghantar surat kepada klinik panelnya tentang aturan baharu.', src: 'THE STAR, FMT'},
      {date: '11 DIS 2026', text: 'MMA, MPCAM dan Perdim mahu aturan itu ditangguhkan.', src: 'THE STAR, FMT'},
      {date: '1 JAN 2027', text: 'Ubat jangka panjang sesetengah pekerja diuruskan melalui syarikat teleperubatan.', src: 'MENURUT SURAT TPA'},
    ]}
  />
);

/** 3 · board */
export const IgRefill3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={`${KICK}, siapa kata apa`} title={['Apa yang dilaporkan,', 'apa yang belum.']}
    note="SETAKAT MALAM 11 DIS 2026"
    rows={[
      {chip: 'claim', label: 'KATA TIGA PERSATUAN', text: 'Doktor panel masih menilai pesakit dan menulis preskripsi. Bayaran kepada doktor kekal RM20 setiap konsultasi.'},
      {chip: 'claim', label: 'KATA TIGA PERSATUAN', text: 'Rawatan pesakit diabetes, darah tinggi dan jantung boleh terganggu.'},
      {chip: 'no', label: 'TIDAK DINYATAKAN', text: 'Nama TPA, syarikat teleperubatan dan pelanggan korporat.'},
      {chip: 'no', label: 'BELUM DILAPORKAN', text: 'Respons TPA atau KKM.'},
    ]}
  />
);

/** 4 · evidence: The Star page */
export const IgRefill4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, laporan</Kick>
        <H2 lines={['Doktor minta aturan', 'ini dihentikan.']} size={68} />
        <Rise at={0.4} dy={22} style={{marginTop: 40, marginLeft: 24 - P, marginRight: 24 - P}}>
          <div style={{background: '#FFFFFF', borderRadius: 6, padding: 12, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
            <Img src={staticFile('refill/star_hl.png')} style={{width: '100%', display: 'block'}} />
          </div>
        </Rise>
        <Src style={{marginTop: 22, opacity: prog(t, 1.4, 1.9)}}>TANGKAPAN SKRIN THESTAR.COM.MY, 11 DIS 2026, 4.12 PTG</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · who is affected: the route, before and after, with the gaps */
const NodeB: React.FC<{label: string; w: number; hot?: boolean; dim?: boolean}> = ({label, w, hot, dim}) => (
  <div style={{width: w, height: 96, border: `4px solid ${hot ? AMBER : C.ink}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 30, color: hot ? AMBER : C.ink, opacity: dim ? 0.4 : 1}}>{label}</div>
);
const Arr: React.FC<{dashed?: boolean; dim?: boolean}> = ({dashed, dim}) => (
  <div style={{flex: 1, height: 0, borderTop: `5px ${dashed ? 'dashed' : 'solid'} ${dashed ? AMBER : C.ink}`, margin: '0 10px', opacity: dim ? 0.4 : 1}} />
);
export const IgRefill5: React.FC = () => {
  const t = useT();
  const gap = (i: number) => prog(t, 1.2 + i * 0.4, 1.5 + i * 0.4, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, siapa terlibat</Kick>
        <H2 lines={['Pekerja dan tanggungan', 'pelanggan korporat terpilih.']} size={62} />
        <div style={{marginTop: 60, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.mid}}>SEBELUM</div>
        <div style={{display: 'flex', alignItems: 'center', marginTop: 12}}><NodeB label="KLINIK PANEL" w={300} dim /><Arr dim /><NodeB label="PESAKIT" w={260} dim /></div>
        <Rise at={0.3} dy={16}>
          <div style={{marginTop: 46, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: AMBER}}>MULAI 1 JAN 2027</div>
          <div style={{display: 'flex', alignItems: 'center', marginTop: 12}}><NodeB label="KLINIK PANEL" w={250} /><Arr /><NodeB label="TELEPERUBATAN" w={300} hot /><Arr dashed /><NodeB label="PESAKIT" w={200} /></div>
        </Rise>
        <div style={{marginTop: 34, display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          {['UBAT LEWAT?', 'DOS BERTUKAR?', 'SIAPA BERTANGGUNGJAWAB?'].map((s, i) => (
            <span key={s} style={{opacity: gap(i), border: `3px dashed ${AMBER}`, borderRadius: 6, padding: '6px 14px 4px', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: AMBER}}>{s}</span>
          ))}
        </div>
        <Src style={{marginTop: 30, opacity: prog(t, 2.1, 2.6)}}>{`SOALAN DIBANGKITKAN ${SRC}. RAJAH: PAKSI`}</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6 · the useful slide: ask HR */
export const IgRefill6: React.FC = () => {
  const t = useT();
  const qs = ['Adakah saya terlibat?', 'Siapa perlu dihubungi jika ubat lewat?'];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 260}}>
        <Kick>Simpan: tanya HR sebelum 1 Januari</Kick>
        <H2 lines={['Jika anda dapat ubat', 'melalui klinik panel', 'syarikat, tanya HR:']} size={68} />
        {qs.map((q, i) => (
          <Rise key={q} at={0.5 + i * 0.5} dy={18} style={{marginTop: i === 0 ? 50 : 26}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{width: 60, height: 60, flex: '0 0 60px', border: `6px solid ${AMBER}`, borderRadius: 8}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1}}>{q}</div>
            </div>
          </Rise>
        ))}
        <Src style={{marginTop: 40, opacity: prog(t, 1.8, 2.3)}}>SARANAN PAKSI, BUKAN DARIPADA KENYATAAN</Src>
      </div>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

/** 7 · closing question */
export const IgRefill7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={76}
    lines={['Apakah yang patut', <span key="t" style={{color: AMBER}}>TPA jawab</span>, 'kepada pesakit', 'sebelum 1 Januari?']}
    sources="SUMBER: THE STAR, FMT, CODEBLUE (11 DIS 2026). RAJAH: PAKSI. IMEJ SATELIT: ESRI"
  />
);

export const IG_REFILL = [IgRefill1, IgRefill2, IgRefill3, IgRefill4, IgRefill5, IgRefill6, IgRefill7];
