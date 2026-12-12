import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s) */
export const DUR = [10, 12, 16, 8, 16, 9];

// IG carousel, RADAR "Pemandu tidak membayar tol MLFF boleh ditahan. Itu masih cadangan." (7 Dis 2026).
// Only the facts in the brief. No generated pictures; the gantry idea is text only.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'MLFF, tol tanpa palang';
const HERO = 'radar/mlff/cover_hero.jpg';
const S_BERNAMA = 'SUMBER: BERNAMA MELALUI SINAR HARIAN, 7 DIS';
const PHOTO_CREDIT = 'Foto: Sharon Hahn Darlin, CC BY 2.0';

const Chip: React.FC<{text: string; solid?: boolean}> = ({text, solid}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, padding: '6px 14px', letterSpacing: 1, ...(solid ? {background: AMBER, color: C.bg} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{text}</span>
);

/** slow push on the photo; scale ends by 2.6 s */
const PushPhoto: React.FC<{w: number; h: number; pos?: string; gray?: boolean}> = ({w, h, pos = '50% 55%', gray = true}) => {
  const k = prog(useT(), 0, 2.6, CAMERA);
  return <Img src={staticFile(HERO)} style={{width: w, height: h, objectFit: 'cover', objectPosition: pos, transform: `scale(${1.02 + 0.1 * k})`, filter: gray ? 'grayscale(1) brightness(.85)' : 'brightness(.9)'}} />;
};

/** 1, cover */
export const IgMlffTol1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <PushPhoto w={1080} h={560} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#LebuhRaya</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'right', paddingRight: P, zIndex: 2}}>
        <span style={{fontFamily: MONO, fontSize: 26, color: C.ink, background: 'rgba(5,5,5,.75)', padding: '2px 10px'}}>GAMBAR HIASAN</span>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>DEWAN NEGARA, 7 DIS</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 74}}>Pemandu tidak membayar</div>
          <div style={{fontSize: 74}}>tol MLFF boleh ditahan</div>
          <div style={{fontSize: 76, color: AMBER, marginTop: 12}}>Itu masih cadangan</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>MLFF ialah sistem tol tanpa palang. Tarikhnya belum diumumkan.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>{PHOTO_CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what was said */
export const IgMlffTol2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>MLFF, apa yang dikatakan</Kick>
        <H2 lines={['Kata timbalan menteri']} size={72} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 400, display: 'flex', gap: 36, alignItems: 'center'}}>
        <Rise at={0.2} dy={16}>
          <Img src={staticFile('radar/mlff/maslan_crop.jpg')} style={{width: 270, height: 320, objectFit: 'cover', objectPosition: '50% 20%', display: 'block'}} />
        </Rise>
        <Rise at={0.4} dy={16}>
          <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.1}}>Datuk Seri Ahmad Maslan</div>
          <div style={{fontSize: 32, lineHeight: 1.25, marginTop: 10, color: C.mid}}>Timbalan Menteri Kerja Raya</div>
        </Rise>
      </div>
      <Rise at={0.9} dy={20} style={{position: 'absolute', left: P, right: P, top: 780}}>
        <div style={{borderLeft: `8px solid ${AMBER}`, border: `2px solid ${C.line}`, borderLeftWidth: 8, borderLeftColor: AMBER, padding: '28px 32px'}}>
          <p style={{margin: 0, fontSize: 44, lineHeight: 1.26, fontWeight: 700}}>"menahan dan mengambil tindakan kepada mereka yang tidak membayar tol sebab sudah tidak ada lagi palang tol"</p>
        </div>
      </Rise>
      <Src style={{position: 'absolute', left: P, right: P, top: 1130, opacity: prog(t, 1.8, 2.4)}}>{S_BERNAMA}</Src>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>Foto: DelawareMatt, CC BY-SA 4.0</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

type BRow = {chip: string; solid?: boolean; text: string};
const Board: React.FC<{rows: BRow[]}> = ({rows}) => {
  const t = useT();
  return (
    <div style={{marginTop: 40}}>
      {rows.map((r, i) => {
        const at = 0.3 + i * 0.5;
        return (
          <div key={r.chip} style={{padding: '20px 0', position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
            <Stamp at={at}><div style={{marginBottom: 12}}><Chip text={r.chip} solid={r.solid} /></div></Stamp>
            <Rise at={at + 0.15} dy={14}><p style={{margin: 0, fontSize: 36, lineHeight: 1.26, fontWeight: 600}}>{r.text}</p></Rise>
          </div>
        );
      })}
      <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 1.7, 2.1, CAMERA)})`, transformOrigin: 'left'}} />
    </div>
  );
};

/** 3, board */
export const IgMlffTol3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>MLFF, status</Kick>
        <H2 lines={['Apa yang disahkan', 'dan apa yang belum']} size={72} />
        <Board rows={[
          {chip: 'DISAHKAN', solid: true, text: 'Draf rang undang-undang untuk MLFF sedang disediakan.'},
          {chip: 'CADANGAN', text: 'Kuasa untuk menahan pemandu yang tidak membayar tol, kerana palang tiada lagi.'},
          {chip: 'BELUM DIKETAHUI', text: 'Bilakah rang undang-undang dibentangkan, apakah hukuman di bawah MLFF, dan bilakah MLFF bermula.'},
        ]} />
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6)}}>{S_BERNAMA}</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, today vs MLFF */
export const IgMlffTol4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>MLFF, apa bezanya</Kick>
        <H2 lines={['Hari ini dan MLFF']} size={76} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 380, width: 1080, height: 440, overflow: 'hidden'}}>
        <PushPhoto w={1080} h={440} gray={false} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 12%,rgba(5,5,5,0) 70%,rgba(5,5,5,.9) 100%)'}} />
        <div style={{position: 'absolute', left: P, bottom: 22}}>
          <Chip text="HARI INI: PALANG MENAHAN KENDERAAN" solid />
        </div>
      </div>
      <Rise at={0.9} dy={16} style={{position: 'absolute', left: P, right: P, top: 880}}>
        <div style={{border: `3px dashed ${C.ink}`, padding: '30px 34px', height: 230, boxSizing: 'border-box'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: AMBER, letterSpacing: 1}}>MLFF: TIADA PALANG</div>
          <p style={{margin: '16px 0 0', fontSize: 50, lineHeight: 1.2, fontWeight: 800}}>Kenderaan tidak perlu berhenti.</p>
        </div>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>GAMBAR HIASAN. FOTO: SHARON HAHN DARLIN, CC BY 2.0</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

const Row: React.FC<{at: number; chip: string; solid?: boolean; children: React.ReactNode}> = ({at, chip, solid, children}) => (
  <div style={{padding: '18px 0 20px', position: 'relative', borderTop: `2px solid ${C.line}`}}>
    <Stamp at={at}><div style={{marginBottom: 10}}><Chip text={chip} solid={solid} /></div></Stamp>
    <Rise at={at + 0.15} dy={12}>{children}</Rise>
  </div>
);
const T: React.CSSProperties = {margin: 0, fontSize: 40, lineHeight: 1.24, fontWeight: 600};

/** 5, the slide to save */
export const IgMlffTol5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>MLFF, simpan slaid ini</Kick>
        <H2 lines={['Undang-undang hari ini']} size={72} />
        <div style={{marginTop: 36}}>
          <Row at={0.3} chip="JIKA DISABITKAN KESALAHAN" solid>
            <p style={T}>Denda RM2,000 hingga RM5,000 (Seksyen 8, Akta 306).</p>
          </Row>
          <Row at={0.8} chip="CARA BAYAR TOL">
            <p style={T}>Tidak berubah. MLFF belum bermula.</p>
          </Row>
          <Row at={1.3} chip="JUSTGO">
            <p style={T}>Membaca nombor plat, tetapi bukan MLFF kerana palang masih ada.</p>
          </Row>
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: BERNAMA, 23 OKT 2026; SINAR HARIAN, 7 DIS</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, close */
export const IgMlffTol6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick="MLFF, tol tanpa palang" size={70}
    lines={['Berapakah denda yang', 'patut dikenakan kepada', 'pemandu yang tidak', <span key="a">membayar tol <span style={{color: AMBER}}>MLFF?</span></span>]}
    note="Tulis di ruang komen."
    sources="SUMBER: SINAR HARIAN, THE STAR, BERNAMA."
  />
);

export const IG_MLFFTOL = [IgMlffTol1, IgMlffTol2, IgMlffTol3, IgMlffTol4, IgMlffTol5, IgMlffTol6];
