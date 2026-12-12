import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s) */
export const DUR = [10, 10, 15, 13, 12, 13, 10];

// IG carousel, RADAR "Ops Angsa" (9 Dis 2026). Facts: Bernama BM and Kosmo, 8 Dis 2026, sidang media Datuk M. Kumar, Menara 2 Bukit Aman.
const TOTAL = 7;
const P = IG.pad;
const KUMAR = 'ig/opangsa/kumar_kosmo.jpg';
const KICK = 'OPS ANGSA';

const Push: React.FC<{src: string; w: number; h: number; pos: string}> = ({src, w, h, pos}) => {
  const k = prog(useT(), 0, 2.6, CAMERA);
  return <Img src={staticFile(src)} style={{width: w, height: h, objectFit: 'cover', objectPosition: pos, transform: `scale(${1.02 + 0.08 * k})`, transformOrigin: '34% 30%', filter: 'brightness(.9)'}} />;
};

/** 1, cover */
export const IgOpangsa1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Push src={KUMAR} w={1080} h={560} pos="34% 30%" />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Jenayah</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 66}}>Syarikat 8 pagi hingga</div>
          <div style={{fontSize: 66}}>5 petang dipercayai</div>
          <div style={{fontSize: 66}}>membangunkan aplikasi judi</div>
          <div style={{fontSize: 72, color: AMBER, marginTop: 12}}>Kira-kira 383 ditahan</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Slaid 3: bagaimana pekerja tidak tahu keseluruhan operasi.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>FOTO: KOSMO</Src>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 2, what happened, status board */
export const IgOpangsa2: React.FC = () => (
  <BoardSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa yang diumumkan', 'pada 8 Disember']} size={36}
    rows={[
      {chip: 'ok', label: 'DISAHKAN POLIS', text: 'Serbuan serentak di Kuala Lumpur, Selangor dan Pulau Pinang.'},
      {chip: 'ok', label: 'DISAHKAN POLIS', text: 'Kira-kira 383 individu ditahan.'},
      {chip: 'claim', label: 'DIPERCAYAI', text: 'Syarikat tempatan itu membangunkan aplikasi judi dalam talian.'},
    ]}
    note="SUMBER: DATUK M. KUMAR, PENGARAH JSJ BUKIT AMAN (BERNAMA, KOSMO, 8 DIS)"
  />
);

/** 3, how it ran: office hours bar + department split, labelled ILUSTRASI */
export const IgOpangsa3: React.FC = () => {
  const t = useT();
  const bar = prog(t, 0.3, 1.3, CAMERA);
  const depts = ['JABATAN 1', 'JABATAN 2', 'JABATAN 3', 'JABATAN 4'];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Beroperasi seperti', 'syarikat biasa']} size={72} />
        <Rise at={0.2} dy={16} style={{marginTop: 34}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 700}}>8 pagi hingga 5 petang, dengan ratusan pekerja.</p>
        </Rise>
        <div style={{marginTop: 22, height: 26, background: '#262624'}}>
          <div style={{height: 26, width: '100%', background: AMBER, transform: `scaleX(${bar})`, transformOrigin: 'left'}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 8}}>
          <span>8 PAGI</span><span>5 PETANG</span>
        </div>
        <Rise at={1.0} dy={16} style={{marginTop: 40}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 700}}>Tugasan dipecahkan mengikut jabatan, supaya pekerja tidak mengetahui keseluruhan operasi.</p>
        </Rise>
        <div style={{marginTop: 34, display: 'flex', gap: 16}}>
          {depts.map((d, i) => (
            <Stamp key={d} at={1.5 + i * 0.25} style={{flex: 1, transformOrigin: 'center'}}>
              <div style={{border: `2px solid ${C.line}`, padding: '18px 8px', textAlign: 'center'}}>
                <div style={{fontFamily: MONO, fontSize: 26, color: AMBER}}>{d}</div>
                <div style={{height: 10, background: '#3A3A37', margin: '14px auto 0', width: 70 - i * 8}} />
              </div>
            </Stamp>
          ))}
        </div>
        <Rise at={2.2} dy={0} style={{marginTop: 16}}>
          <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, color: C.bg, background: IG.mid, padding: '4px 14px'}}>ILUSTRASI</div>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.4, 2.8), lineHeight: 1.3}}>SUMBER: DATUK M. KUMAR (BERNAMA, KOSMO, 8 DIS). LAKARAN INI BUKAN PAPARAN SEBENAR.</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, evidence: real photo + quote */
export const IgOpangsa4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Kata Pengarah JSJ']} size={70} />
      </div>
      <Rise at={0.2} dy={16} style={{position: 'absolute', left: P, right: P, top: 340}}>
        <div style={{width: 920, height: 470, overflow: 'hidden', position: 'relative'}}>
          <Push src={KUMAR} w={920} h={470} pos="34% 30%" />
        </div>
        <Src style={{marginTop: 10}}>FOTO: KOSMO</Src>
      </Rise>
      <Rise at={0.9} dy={20} style={{position: 'absolute', left: P, right: P, top: 880}}>
        <div style={{border: `2px solid ${C.line}`, borderLeftWidth: 8, borderLeftColor: AMBER, padding: '24px 30px'}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.26, fontWeight: 700}}>“…tugasan dipecahkan mengikut jabatan supaya pekerja tidak mengetahui keseluruhan operasi aplikasi judi.”</p>
          <Src style={{marginTop: 10}}>DATUK M. KUMAR, PENGARAH JSJ BUKIT AMAN</Src>
        </div>
      </Rise>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>SUMBER: SIDANG MEDIA, MENARA 2 BUKIT AMAN, 8 DIS (BERNAMA, KOSMO)</Src>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

const YEARS: {y: string; v: number; label: string}[] = [
  {y: '2024', v: 8000, label: '8,000'},
  {y: '2025', v: 7304, label: '7,304'},
  {y: '2026 hingga 7 Dis', v: 18991, label: '18,991'},
];
const BAR_MAX = 920;

/** 5, arrests by year */
export const IgOpangsa5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Tangkapan Ops Angsa', 'seluruh negara']} size={68} />
        <div style={{marginTop: 54}}>
          {YEARS.map((r, i) => {
            const at = 0.3 + i * 0.5;
            const k = prog(t, at, at + 0.9, CAMERA);
            const last = i === YEARS.length - 1;
            return (
              <div key={r.y} style={{marginBottom: 46}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                  <span style={{fontFamily: MONO, fontSize: 28, color: IG.mid}}>{r.y}</span>
                  <Rise at={at + 0.2} dy={10}><span style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, color: last ? AMBER : C.ink}}>{r.label}</span></Rise>
                </div>
                <div style={{height: 44, marginTop: 10, background: '#1A1A18'}}>
                  <div style={{height: 44, width: (r.v / 18991) * BAR_MAX, background: last ? AMBER : '#6B6B66', transform: `scaleX(${k})`, transformOrigin: 'left'}} />
                </div>
              </div>
            );
          })}
        </div>
        <Rise at={2.0} dy={12}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.26, fontWeight: 600}}>Tahun ini lebih dua kali ganda berbanding tahun lalu.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6)}}>SUMBER: DATUK M. KUMAR (BERNAMA, KOSMO, 8 DIS)</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

const Row: React.FC<{at: number; chip: string; amount: string; note: string}> = ({at, chip, amount, note}) => (
  <div style={{padding: '18px 0 20px', borderTop: `2px solid ${C.line}`}}>
    <Stamp at={at}><div style={{marginBottom: 10}}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, background: AMBER, color: C.bg}}>{chip}</span></div></Stamp>
    <Rise at={at + 0.15} dy={12}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1}}>{amount}</div>
      <p style={{margin: '8px 0 0', fontSize: 34, lineHeight: 1.25, fontWeight: 500}}>{note}</p>
    </Rise>
  </div>
);

/** 6, money */
export const IgOpangsa6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={[<span key="a"><span style={{color: AMBER}}>RM82.05 juta</span> aset</span>, 'dibekukan dan disita']} size={64} />
        <div style={{marginTop: 30}}>
          <Row at={0.3} chip="DISITA" amount="RM35.65 juta" note="Disita dan dilucuthakkan." />
          <Row at={0.8} chip="DIBEKUKAN" amount="RM46.39 juta" note="Masih disiasat." />
          <Row at={1.3} chip="TUNAI" amount="RM197,700" note="Wang tunai dirampas." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: DATUK M. KUMAR (BERNAMA, KOSMO, 8 DIS)</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, close */
export const IgOpangsa7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={62}
    lines={[<span key="a"><span style={{color: AMBER}}>Bilakah</span> pindaan Akta</span>, 'Rumah Judi Terbuka 1953', 'patut dibentangkan', 'di Parlimen?']}
    note="PDRM mencadangkan pindaan itu. KDN sedang mengkajinya. Tulis di ruang komen."
    sources="SUMBER: BERNAMA, KOSMO, 8 DIS 2026."
  />
);

export const IG_OPANGSA = [IgOpangsa1, IgOpangsa2, IgOpangsa3, IgOpangsa4, IgOpangsa5, IgOpangsa6, IgOpangsa7];
