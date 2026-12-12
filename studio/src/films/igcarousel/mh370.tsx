import React from 'react';
import {Freeze, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s) */
export const DUR = [8, 22, 20, 10, 14, 11, 9];

// IG carousel, RADAR "Pencarian MH370 disambung semula" (7 Dis 2026). Facts per research/radar_mh370_facts.md.
// Real assets only: moving map clips cut from the RADAR draft (zone is labelled ILUSTRASI), the 9M-MRO photo (CC BY-SA 2.0).
const TOTAL = 7;
const P = IG.pad;
const KICK = 'MH370, pencarian disambung';
const SRC_MOT = 'SUMBER: KENYATAAN KEMENTERIAN PENGANGKUTAN, 7 DIS, MELALUI THE STAR';
const CLIP_FRAMES = 78; // 2.6 s clips

/** muted map clip: plays once (motion ends by 2.6 s), then holds its last frame */
const Clip: React.FC<{src: string; w: number; h: number}> = ({src, w, h}) => {
  const f = useCurrentFrame();
  return (
    <Freeze frame={Math.min(f, CLIP_FRAMES - 2)}>
      <OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />
    </Freeze>
  );
};

/** 1, cover: plane leaves KL and vanishes (map clip), headline static, promises slide 6 */
export const IgMh1: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 700, overflow: 'hidden'}}>
        <Clip src="ig/mh370/leave.mp4" w={1080} h={700} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 22%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Penerbangan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 730}}>
        <Kick>MH370, Ahad 6 Dis</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, fontSize: 100, lineHeight: 0.98, letterSpacing: -3}}>
          <div>Pencarian MH370</div>
          <div style={{color: AMBER}}>disambung semula</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Kerajaan hanya membayar US$70 juta jika bangkai pesawat ditemui.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 640, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>KEDUDUKAN PIN: ANGGARAN. SUMBER: LAPORAN SIASATAN KESELAMATAN MH370 (2018)</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgMh2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick="MH370, apa berlaku" title={['Dari 2014 hingga kini']} size={38} gap={44} railH={820}
    rows={[
      {date: '8 MAC 2014', text: 'Pesawat hilang dalam penerbangan dari Kuala Lumpur ke Beijing. 239 orang di dalam pesawat.'},
      {date: '2014 HINGGA 2018', text: 'Carian 2014 hingga 2017 dan carian 2018 tidak menemui bangkai utama.'},
      {date: 'MAC 2025, DIS 2025 HINGGA JAN 2026', text: 'Ocean Infinity mencari 7,571 km². Tiada penemuan.', src: 'SUMBER: AAIB MELALUI THE STAR, 8 MAC 2026'},
      {date: 'AHAD 6 DIS 2026', text: 'Carian laut dalam disambung semula, lebih 12 tahun selepas pesawat hilang.', src: SRC_MOT},
    ]}
  />
);

export const IgMh3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick="MH370, status carian" title={['Apa yang kita tahu']} size={34}
    note={SRC_MOT}
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: 'Carian disambung semula pada Ahad, 6 Dis, menggunakan kapal Armada 86-05.'},
      {chip: 'claim', label: 'KATA KEMENTERIAN', text: 'Kawasan sasaran di Lautan Hindi selatan, kawasan berkemungkinan paling tinggi. Carian berselang-seli selama 60 hari secara terkumpul.'},
      {chip: 'no', label: 'BELUM DINYATAKAN', text: 'Lokasi tepat zon dan tarikh tamat carian.'},
      {chip: 'no', label: 'BELUM DITEMUI', text: 'Bangkai pesawat. Carian 2014 hingga Jan 2026 tidak menemuinya.'},
    ]}
  />
);

/** 4, evidence: the real aircraft, 239 people */
export const IgMh4: React.FC = () => {
  const t = useT();
  const PW = 920;
  const PH = Math.round((PW * 1080) / 1620);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>MH370, pesawat itu</Kick>
        <H2 lines={['239 orang di dalam', 'pesawat itu']} size={80} />
      </div>
      <Rise at={0.3} dy={20} style={{position: 'absolute', left: P, top: 500}}>
        <div style={{width: PW, height: PH, outline: `3px solid ${C.ink}`, overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,.6)'}}>
          <Img src={staticFile('radar/mh370/9m-mro.jpg')} style={{width: PW, height: PH, objectFit: 'cover', display: 'block'}} />
        </div>
      </Rise>
      <Rise at={0.9} dy={12} style={{position: 'absolute', left: P, right: P, top: 500 + PH + 30}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.28, fontWeight: 600}}>9M-MRO, Boeing 777-200ER, pesawat penerbangan MH370. Hilang 8 Mac 2014.</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 640, opacity: prog(t, 2.0, 2.6)}}>Foto: Laurent Errera, 2011, CC BY-SA 2.0</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, the zone: half is still unsearched; the bar appears whole */
export const IgMh5: React.FC = () => {
  const t = useT();
  const BW = 920;
  const searched = Math.round((BW * 7571) / 15000);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>MH370, zon carian</Kick>
        <H2 lines={['Separuh zon carian', 'belum dicari']} size={76} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 410, width: 1080, height: 380, overflow: 'hidden'}}>
        <Clip src="ig/mh370/zone.mp4" w={1080} h={380} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 14%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <Rise at={1.2} dy={16} style={{position: 'absolute', left: P, top: 815}}>
        <div style={{fontFamily: MONO, fontSize: 28, color: IG.mid, marginBottom: 12}}>ZON CARIAN: 15,000 km²</div>
        <div style={{display: 'flex', width: BW, height: 64}}>
          <div style={{width: searched, background: '#6E6D68'}} />
          <div style={{width: BW - searched, background: `repeating-linear-gradient(135deg, ${AMBER} 0 10px, #B37A00 10px 20px)`, border: `3px solid ${AMBER}`, boxSizing: 'border-box'}} />
        </div>
        <div style={{display: 'flex', width: BW, marginTop: 14}}>
          <div style={{width: searched, fontFamily: MONO, fontSize: 26, color: C.ink, lineHeight: 1.3}}>SUDAH DICARI<br />7,571 km²</div>
          <div style={{flex: 1, fontFamily: MONO, fontSize: 26, color: AMBER, lineHeight: 1.3}}>BELUM DICARI<br />7,429 km²</div>
        </div>
      </Rise>
      <Rise at={1.8} dy={12} style={{position: 'absolute', left: P, right: P, top: 1045}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.26, fontWeight: 600}}>Tiada penemuan setakat ini. Baki zon kira-kira 9 kali keluasan Perlis.</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 640, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>BAKI DAN PERLIS: DIKIRA PAKSI. PETA: ILUSTRASI. SUMBER: AAIB MELALUI THE STAR, 8 MAC 2026</Src>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

/** 6, the slide to save: no find, no fee */
export const IgMh6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>MH370, wang dan tempoh</Kick>
        <H2 lines={['Tiada penemuan,', 'tiada bayaran']} size={88} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 520}}>
        <Stamp at={0.4}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -4, color: AMBER}}>US$70 juta</div>
        </Stamp>
        <Rise at={0.9} dy={14} style={{marginTop: 18}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 600}}>Kerajaan hanya membayar Ocean Infinity jika bangkai pesawat ditemui.</p>
        </Rise>
        <div style={{height: 2, background: C.line, margin: '44px 0', opacity: prog(t, 1.4, 1.8)}} />
        <Rise at={1.5} dy={14}>
          <div style={{fontFamily: MONO, fontSize: 28, color: IG.mid}}>PERJANJIAN DILANJUTKAN HINGGA</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -2}}>30 Jun 2027</div>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 640, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: AL JAZEERA (AFP, REUTERS); THE STAR</Src>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

export const IgMh7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="MH370, pencarian disambung" size={80}
    lines={['Apakah yang patut', 'dilakukan kerajaan', 'jika MH370 masih', <span key="a" style={{color: AMBER}}>belum ditemui</span>, 'selepas Jun 2027?']}
    note="Tulis di ruang komen."
    sources="SUMBER: KEMENTERIAN PENGANGKUTAN DAN AAIB, MELALUI THE STAR DAN AL JAZEERA. ZON CARIAN DI PETA ILUSTRASI."
  />
);

export const IG_MH = [IgMh1, IgMh2, IgMh3, IgMh4, IgMh5, IgMh6, IgMh7];
