import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s), minimum about 5 s */
export const DUR = [8, 15, 10, 9, 8, 15, 9];

// IG carousel, FOKUS "Caj hospital swasta" (8 Dis 2026). Facts only from radar/hospswasta (Beats, stories, post.txt).
// The bill picture is an ILUSTRASI; no real hospital is named or shown.
const TOTAL = 7;
const P = IG.pad;
const BILL = 'radar/hospswasta/cover_hero.jpg'; // cropped: hides the illustrative total
const ANWAR = 'radar/hospswasta/anwar_start.jpg';
const KICK = 'Caj hospital swasta';
const S_CODEBLUE = 'SUMBER: TIMBALAN MENTERI KESIHATAN, DEWAN NEGARA, 8 DIS 2025 (CODEBLUE)';

const Chip: React.FC<{text: string; solid?: boolean}> = ({text, solid}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, ...(solid ? {background: AMBER, color: C.bg} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{text}</span>
);

/** 1, cover: bill illustration, slow push that ends by 2.6 s */
export const IgHospswasta1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 580, overflow: 'hidden'}}>
        <Img src={staticFile(BILL)} style={{width: 1080, height: 580, objectFit: 'cover', objectPosition: '50% 22%', transform: `scale(${1.02 + 0.1 * k})`, filter: 'grayscale(1) brightness(.8)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Kesihatan</div>
      </div>
      <div style={{position: 'absolute', left: P, top: 520, zIndex: 2}}>
        <span style={{fontFamily: MONO, fontSize: 26, color: C.ink, background: 'rgba(5,5,5,.8)', border: `1px solid ${AMBER}`, padding: '2px 12px'}}>ILUSTRASI</span>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 610}}>
        <Kick>CAJ HOSPITAL SWASTA</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 74}}>Anwar minta KKM pantau</div>
          <div style={{fontSize: 74}}>caj hospital swasta.</div>
          <div style={{fontSize: 52, color: AMBER, marginTop: 14, letterSpacing: -1}}>Yang dikawal hanya yuran doktor.</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Slaid 6: tiga langkah sebelum rawatan.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>Bil: ilustrasi PAKSI. Bukan bil sebenar.</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened, by date */
export const IgHospswasta2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick="Caj hospital swasta, mengikut tarikh" title={['Apa yang berlaku']} size={38} gap={34} railH={760}
    rows={[
      {date: '8 DIS 2025, DEWAN NEGARA', text: 'Timbalan Menteri Kesihatan: Akta 586 hanya mengawal yuran doktor.'},
      {date: '25 JUN 2026, LAPORAN PAC', text: 'Harga ubat dan bekalan ditokok sehingga 300% dalam sesetengah kes. PAC mengesyorkan Akta 586 dipinda.'},
      {date: '2 DIS 2026, DEWAN RAKYAT', text: 'Menteri Kewangan II: pesakit mesti diberi anggaran kos.'},
      {date: '7 DIS 2026, BERNAMA', text: 'Anwar meminta KKM memantau caj.'},
    ]}
  />
);

/** 3, board: what the Act controls and what it does not */
export const IgHospswasta3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="Caj hospital swasta, menurut KKM" title={['Apa yang dikawal', 'dan apa yang tidak']} size={40}
    rows={[
      {chip: 'ok', label: 'DIKAWAL', text: 'Yuran konsultasi dan prosedur doktor.'},
      {chip: 'no', label: 'TIADA HAD HARGA DALAM AKTA 586', text: 'Ubat, wad, peralatan dan ujian makmal.'},
    ]}
    note={S_CODEBLUE}
  />
);

/** 4, evidence: the real frame and the quote, word for word */
export const IgHospswasta4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Caj hospital swasta, 7 Dis</Kick>
        <H2 lines={['Kata Anwar']} size={72} />
      </div>
      <Rise at={0.2} dy={16} style={{position: 'absolute', left: P, top: 330}}>
        <Img src={staticFile(ANWAR)} style={{width: 920, height: 460, objectFit: 'cover', objectPosition: '50% 10%', display: 'block'}} />
      </Rise>
      <Rise at={0.8} dy={20} style={{position: 'absolute', left: P, right: P, top: 830}}>
        <div style={{border: `2px solid ${C.line}`, borderLeft: `8px solid ${AMBER}`, padding: '26px 32px'}}>
          <p style={{margin: 0, fontSize: 44, lineHeight: 1.26, fontWeight: 700}}>"Tetapi keuntungan berlebihan, sehingga kos itu meningkat terlalu tinggi, itu harus diawasi."</p>
        </div>
      </Rise>
      <Src style={{position: 'absolute', left: P, right: P, top: 1130, opacity: prog(t, 1.6, 2.2)}}>VIDEO: KKM (FB) MELALUI KINITV</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, the hero figure, whole from frame 0 */
export const IgHospswasta5: React.FC = () => {
  const t = useT();
  const hatch = 'repeating-linear-gradient(45deg, rgba(255,176,0,0) 0 9px, rgba(255,176,0,.6) 9px 13px)';
  const barW = 920;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Caj hospital swasta, anggaran pakar</Kick>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, letterSpacing: -4, lineHeight: 0.95}}>
          <div style={{fontSize: 250, color: AMBER}}>60%</div>
          <div style={{fontSize: 120, color: C.ink, letterSpacing: -3}}>hingga 70%</div>
        </div>
      </div>
      <Rise at={0.4} dy={16} style={{position: 'absolute', left: P, right: P, top: 700}}>
        <p style={{margin: 0, fontSize: 48, lineHeight: 1.2, fontWeight: 700}}>kos hospital swasta ialah caj bukan profesional.</p>
      </Rise>
      <Wipe at={0.9} dur={0.8} style={{position: 'absolute', left: P, top: 920, width: barW}}>
        <div style={{position: 'relative', height: 90, border: `2px solid ${C.line}`, background: '#121211'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: barW * 0.6, background: AMBER}} />
          <div style={{position: 'absolute', left: barW * 0.6, top: 0, bottom: 0, width: barW * 0.1, background: hatch}} />
        </div>
        <div style={{position: 'relative', height: 40, fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 10}}>
          <span style={{position: 'absolute', left: 0}}>0%</span>
          <span style={{position: 'absolute', left: barW * 0.6 - 30, color: AMBER}}>60%</span>
          <span style={{position: 'absolute', left: barW * 0.7 - 6, color: AMBER}}>70%</span>
          <span style={{position: 'absolute', right: 0}}>100%</span>
        </div>
      </Wipe>
      <Src style={{position: 'absolute', left: P, right: P, top: 1090, opacity: prog(t, 1.8, 2.4)}}>ANGGARAN PAKAR: DR ZAINAL ARIFFIN OMAR, PAKAR KESIHATAN AWAM, KEPADA FMT, 7 DIS 2026</Src>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

type Tip = {t: string; s: string};
const TIPS: Tip[] = [
  {t: 'Minta anggaran kos rawatan.', s: 'PESAKIT MESTI DIBERI ANGGARAN KOS: MENTERI KEWANGAN II, DEWAN RAKYAT, 2 DIS 2026'},
  {t: 'Semak panduan harga 26 prosedur. Itu harga median, bukan harga tetap.', s: 'PANDUAN INDUSTRI INSURANS DAN TAKAFUL (THE STAR, 10 FEB 2026)'},
  {t: 'Aduan caj: CKAPS, KKM.', s: 'CAWANGAN KAWALAN AMALAN PERUBATAN SWASTA'},
];

/** 6, the slide to save */
export const IgHospswasta6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>Caj hospital swasta, simpan slaid ini</Kick>
      <H2 lines={['Sebelum rawatan']} size={72} />
      <div style={{marginTop: 40}}>
        {TIPS.map((x, i) => (
          <Rise key={x.t} at={0.3 + i * 0.6} dy={14} style={{marginBottom: 26}}>
            <div style={{display: 'flex', gap: 24, borderTop: `2px solid ${C.line}`, padding: '22px 0 4px'}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 0.9, color: AMBER, width: 44}}>{i + 1}</div>
              <div>
                <p style={{margin: 0, fontSize: 42, lineHeight: 1.22, fontWeight: 700}}>{x.t}</p>
                <Src style={{marginTop: 8}}>{x.s}</Src>
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </div>
    <Chrome n={6} total={TOTAL} swipe={false} />
  </Page>
);

/** 7, close */
export const IgHospswasta7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="Caj hospital swasta" size={70}
    lines={['Caj manakah yang patut', 'dikawal dahulu: ubat,', <span key="a">wad atau <span style={{color: AMBER}}>peralatan?</span></span>]}
    note="Pindaan Akta 586 belum dibentangkan."
    sources="SUMBER: UTUSAN SARAWAK, FMT, CODEBLUE, NST, THE STAR. VIDEO: KKM (FB) MELALUI KINITV."
  />
);

export const IG_HOSPSWASTA = [IgHospswasta1, IgHospswasta2, IgHospswasta3, IgHospswasta4, IgHospswasta5, IgHospswasta6, IgHospswasta7];
