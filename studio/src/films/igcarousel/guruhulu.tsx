import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [9, 17, 16, 10, 10, 8];

// IG carousel, RADAR Guru direman 7 hari, Hulu Terengganu (23 Nov 2026). SENSITIVE: minor + sexual-offence allegation.
// Allegation language only (disyaki, dipercayai, kata polis). No picture of people, no school, no place inside the district,
// no pupil gender, no penalty, no section number. Real map and a cropped TV3 screenshot only.
const TOTAL = 6;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const KICK = 'GURU DIREMAN, HULU TERENGGANU';
const POLIS = 'KETUA POLIS DAERAH HULU TERENGGANU';

/** 1, cover: Terengganu satellite, Hulu Terengganu district lit (no pin), headline static from frame 0 */
export const IgGuruHulu1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('ig/guruhulu/map1.jpg')} style={{width: 1080, height: 600, objectFit: 'cover', transform: `scale(${1.02 + 0.06 * drift}) translateX(${-14 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <Stamp at={2.0} style={{position: 'absolute', left: 70, top: 470, zIndex: 2}}>
        <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.8)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>DAERAH HULU TERENGGANU</div>
      </Stamp>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Keselamatan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>HULU TERENGGANU, DILAPOR 23 NOV</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 112, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Guru direman</div>
          <div style={{color: AMBER}}>7 hari</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Polis siasat kes melibatkan pelajarnya, 17 tahun. Belum ada pertuduhan.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const DAYS = [19, 20, 21, 22, 23, 24, 25, 26, 27, 28];
const CELL = 92;
const LIT_FROM = 2; // 21 Nov
const LIT_TO = 9; // 28 Nov

/** 2, date strip 19 to 28 Nov: 19 and 21 lit, one bar from 21 to 28, 28 lit */
export const IgGuruHulu2: React.FC = () => {
  const t = useT();
  const bar = prog(t, 0.9, 1.7, CAMERA);
  const end = prog(t, 1.6, 1.8);
  const x0 = LIT_FROM * CELL + CELL / 2;
  const x1 = LIT_TO * CELL + CELL / 2;
  const row = (at: number, label: string, text: string) => (
    <Rise at={at} dy={18} style={{marginBottom: 26}}>
      <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, letterSpacing: 1, marginBottom: 6}}>{label}</div>
      <p style={{margin: 0, fontSize: 38, lineHeight: 1.26, fontWeight: 600}}>{text}</p>
    </Rise>
  );
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Apa yang berlaku,', 'ikut masa.']} />
        <Src style={{marginTop: 34}}>NOV 2026</Src>
        <div style={{position: 'relative', width: CELL * 10, marginTop: 6}}>
          <div style={{display: 'flex'}}>
            {DAYS.map((d, i) => {
              const lit = i === 0 || i === LIT_FROM;
              const isEnd = i === LIT_TO;
              return (
                <div key={d} style={{width: CELL, height: 84, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: -1, position: 'relative', border: `2px solid ${IG.mid}`, marginLeft: i ? -2 : 0, ...(lit ? {background: AMBER, color: C.bg, border: `2px solid ${AMBER}`} : {})}}>
                  {isEnd ? <div style={{position: 'absolute', inset: -2, background: AMBER, opacity: end}} /> : null}
                  <span style={{position: 'relative', color: isEnd && end > 0.5 ? C.bg : lit ? C.bg : C.ink}}>{d}</span>
                </div>
              );
            })}
          </div>
          <div style={{position: 'absolute', left: x0, top: 100, height: 14, width: (x1 - x0) * bar, background: AMBER}} />
        </div>
        <div style={{marginTop: 50}}>
          {row(1.0, '19 NOV, 11.30 PAGI', 'Polis terima laporan.')}
          {row(1.5, '21 NOV, 3 PETANG', 'Guru itu ditahan.')}
          {row(2.0, '21 HINGGA 28 NOV', 'Dia direman 7 hari, hingga 28 Nov, untuk bantu siasatan.')}
        </div>
        <Rise at={2.4} dy={14}><div style={{fontSize: 40, fontWeight: 800, color: AMBER, lineHeight: 1.2}}>Reman bukan hukuman. Setakat 23 Nov, belum ada pertuduhan.</div></Rise>
        <Src style={{marginTop: 18, opacity: prog(t, 2.5, 2.9)}}>SUMBER: {POLIS}</Src>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3, police statement text plus a cropped TV3 screenshot */
export const IgGuruHulu3: React.FC = () => {
  const t = useT();
  const k = prog(t, 1.9, 2.5);
  const line = (at: number, text: string, bold = false) => (
    <Rise at={at} dy={16} style={{marginBottom: 26}}>
      <p style={{margin: 0, fontSize: bold ? 42 : 38, lineHeight: 1.28, fontWeight: bold ? 700 : 500}}>{text}</p>
    </Rise>
  );
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>KENYATAAN POLIS, 23 NOV</Kick>
        <H2 lines={['Apa kata polis.']} />
        <div style={{marginTop: 44}}>
          {line(0.3, 'Guru 48 tahun itu disyaki melakukan amang seksual fizikal terhadap pelajarnya, 17 tahun, kata polis.', true)}
          {line(0.9, 'Ia dipercayai berlaku semasa program anjuran Jabatan Pendidikan Negeri (JPN) Terengganu.')}
          {line(1.5, 'Kes disiasat bawah Akta Kesalahan Seksual Terhadap Kanak-Kanak 2017.')}
        </div>
        <div style={{marginTop: 30, opacity: k}}>
          <div style={{background: '#FFFFFF', padding: '8px 10px', width: 920, boxSizing: 'border-box'}}>
            <Img src={staticFile('ig/guruhulu/tv3_crop.png')} style={{width: '100%', display: 'block', aspectRatio: String(1016 / 102)}} />
          </div>
          <Src style={{marginTop: 8}}>TANGKAPAN SKRIN BULETIN TV3, 23 NOV</Src>
        </div>
      </div>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgGuruHulu4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick={KICK} title={['Apa polis minta, apa', 'yang belum diketahui.']} size={38}
    note="SETAKAT MALAM 23 NOV 2026"
    rows={[
      {chip: 'ok', label: 'POLIS MINTA', text: 'Polis minta orang ramai jangan buat spekulasi atau sebar maklumat tidak sahih.', src: `KATA ${POLIS}`},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Belum ada kenyataan Jabatan Pendidikan Negeri (JPN) Terengganu setakat malam 23 Nov.'},
    ]}
  />
);

/** 5, the useful slide to save */
export const IgGuruHulu5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Tahu ada kanak-kanak', 'didera?']} />
        <Rise at={0.3} dy={26} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 38, lineHeight: 1.3}}>Hubungi Talian Kasih</div>
            <div style={{fontWeight: 800, fontSize: 200, color: AMBER, letterSpacing: -4, lineHeight: 1.0}}>15999</div>
          </div>
        </Rise>
        <Rise at={1.0} dy={20} style={{marginTop: 30}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '26px 36px'}}>
            <div style={{fontSize: 38, lineHeight: 1.3, fontWeight: 600}}>WhatsApp 019-261 5999 (JKM)</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slaid ini.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>SUMBER: JABATAN KEBAJIKAN MASYARAKAT (JKM)</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgGuruHulu6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={['Ikuti perkembangan', <span key="k" style={{color: AMBER}}>kes ini.</span>]}
    sources={`SUMBER: ${POLIS} MELALUI BULETIN TV3 DAN KOSMO. TALIAN KASIH: JKM.`}
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_GURUHULU = [IgGuruHulu1, IgGuruHulu2, IgGuruHulu3, IgGuruHulu4, IgGuruHulu5, IgGuruHulu6];
