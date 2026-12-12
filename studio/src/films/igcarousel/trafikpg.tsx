import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 12, 12, 12, 12, 10, 11];

// IG carousel, RADAR trafikpg (23 Nov 2026). ALLEGATIONS ONLY: no viral footage, no uploader, no officer faces.
// Every DAKWAAN sits next to a POLIS row. ACP photo only on the KENYATAAN POLIS block, never beside a DAKWAAN row.
const TOTAL = 7;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const PHOTO_CREDIT = 'FOTO: SINAR HARIAN';
const KICK = 'Pulau Pinang';

// exact wording of the film (Beats.tsx S)
const S = {
  c1kick: 'TULAR 6 NOV, TANJUNG TOKONG',
  c1d: 'Perakam video dakwa dua anggota peronda ambil duit daripada sekumpulan individu.',
  c1p: 'Anggota terbabit buat laporan polis, nafikan dakwaan rasuah.',
  c2kick: 'TULAR 22 NOV, RELAU',
  c2d: 'Seorang pengguna media sosial dakwa diperas ugut anggota trafik di sekatan jalan raya.',
  c2p: 'Polis terima laporan dan sedang siasat.',
  twTitle: 'POLIS SIASAT DUA PERKARA',
  tw1: 'Kedua-dua kes disiasat sebagai fitnah.',
  tw1law: 'SEKSYEN 500 KANUN KESEKSAAN DAN SEKSYEN 233 AKTA KOMUNIKASI DAN MULTIMEDIA 1998',
  tw2: 'Pematuhan SOP dan tatatertib anggota juga disiasat.',
  chipName: 'ACP Abdul Rozak Muhammad',
  chipRole: 'Ketua Polis Daerah Timur Laut',
  netKick: 'REAKSI NETIZEN, BUKAN BUKTI',
  netSrc: '159 komen dibaca di Facebook Sinar Harian dan Johan Media, 23 Nov',
  n1: 'Ada yang percaya perkara begini bukan baru.',
  n2: 'Ada yang kata orang takut lapor, sebab pelapor pula disiasat.',
  n3: 'Ada juga yang kata bukan semua anggota begitu.',
  unknown: 'Hasil siasatan dua kes ini belum diumumkan.',
  ask: 'Siapa patut siasat dakwaan rasuah terhadap anggota polis?',
};

// map band: Penang island crop, lon 100.1648..100.4152 across 1080 px, lat 5.4795 at top, 4313 px per degree (x 0.415)
const PX_PER_DEG = 1080 / 0.2504;
const mx = (lon: number) => (lon - 100.1648) * PX_PER_DEG;
const my = (lat: number) => (5.4795 - lat) * PX_PER_DEG;
const BAND = 720;

/** 1, cover: Penang island, pin at Tanjung Tokong, ring (area) at Relau */
export const IgTrafikpg1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  const pulse = (t * 0.6) % 1;
  const tt = {x: mx(100.3048), y: my(5.4515)};
  const re = {x: mx(100.2751), y: my(5.3388)};
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: BAND, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * drift})`, transformOrigin: '50% 50%'}}>
          <Img src={staticFile('ig/trafikpg/map1.jpg')} style={{width: 1080, height: BAND}} />
          {/* Tanjung Tokong: pin */}
          <Stamp at={1.2} style={{position: 'absolute', left: tt.x - 14, top: tt.y - 14, transformOrigin: 'center'}}>
            <div style={{width: 28, height: 28, background: AMBER, border: '4px solid #050505', borderRadius: 14, boxSizing: 'border-box'}} />
          </Stamp>
          {/* Relau: area ring, not a point */}
          <Stamp at={1.8} style={{position: 'absolute', left: re.x - 70, top: re.y - 70, transformOrigin: 'center'}}>
            <div style={{width: 140, height: 140, borderRadius: 70, border: `4px solid ${AMBER}`, boxSizing: 'border-box', background: 'rgba(255,176,0,.12)', transform: `scale(${1 + 0.06 * Math.sin(pulse * 6.28)})`}} />
          </Stamp>
        </div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 18%,rgba(5,5,5,0) 88%,#050505 100%)'}} />
      </div>
      <Stamp at={1.2} style={{position: 'absolute', left: tt.x - 330, top: tt.y + 24, zIndex: 2, transformOrigin: 'right center'}}>
        <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.85)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>TANJUNG TOKONG, TULAR 6 NOV</div>
      </Stamp>
      <Stamp at={1.8} style={{position: 'absolute', left: re.x + 84, top: re.y - 20, zIndex: 2}}>
        <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.85)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>RELAU, TULAR 22 NOV</div>
      </Stamp>
      <div style={{position: 'absolute', right: P, top: 196, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Integriti</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 740}}>
        <Kick>PULAU PINANG, TULAR 6 DAN 22 NOV</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>2 dakwaan rasuah</div>
          <div style={{color: AMBER}}>terhadap polis</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Kes disiasat sebagai fitnah. SOP anggota juga disiasat.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const Row: React.FC<{at: number; label: string; text: string; solid?: boolean}> = ({at, label, text, solid}) => (
  <div style={{padding: '22px 0', position: 'relative'}}>
    <Stamp at={at}>
      <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, fontWeight: 500, padding: '6px 14px', marginBottom: 12, letterSpacing: 1, ...(solid ? {background: AMBER, color: C.bg} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{label}</span>
    </Stamp>
    <Rise at={at + 0.15} dy={14}><p style={{margin: 0, fontSize: 42, lineHeight: 1.26, fontWeight: 600}}>{text}</p></Rise>
  </div>
);

/** case slide: Sinar headline crop, then DAKWAAN row next to POLIS row */
const CaseSlide: React.FC<{n: number; kick: string; img: string; ratio: number; d: string; p: string; title: string[]}> = ({n, kick, img, ratio, d, p, title}) => {
  const k = prog(useT(), 0.2, 0.8);
  const W = 920;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{kick}</Kick>
        <H2 lines={title} size={70} />
        <div style={{marginTop: 36, opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
          <div style={{background: '#FFFFFF', padding: '10px 12px 6px', width: W - 24, boxShadow: '0 16px 36px rgba(0,0,0,.5)'}}>
            <Img src={staticFile(img)} style={{width: '100%', display: 'block', aspectRatio: String(ratio)}} />
          </div>
          <Src style={{marginTop: 8, fontSize: 26}}>TANGKAPAN SKRIN SINAR HARIAN</Src>
        </div>
        <div style={{marginTop: 22}}>
          <div style={{height: 2, background: C.line}} />
          <Row at={1.0} label="DAKWAAN" text={d} />
          <div style={{height: 2, background: C.line}} />
          <Row at={2.6} label="POLIS" text={p} solid />
          <div style={{height: 2, background: C.line}} />
        </div>
      </div>
      <Chrome n={n} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgTrafikpg2: React.FC = () => (
  <CaseSlide n={2} kick={S.c1kick} img="ig/trafikpg/s06_head.png" ratio={980 / 155} d={S.c1d} p={S.c1p} title={['Dakwaan pertama,', 'dan jawapan polis.']} />
);
export const IgTrafikpg3: React.FC = () => (
  <CaseSlide n={3} kick={S.c2kick} img="ig/trafikpg/s22_head.png" ratio={980 / 165} d={S.c2d} p={S.c2p} title={['Dakwaan kedua,', 'dan jawapan polis.']} />
);

/** 4, KENYATAAN POLIS (photo here only), then a separate block for what is investigated */
export const IgTrafikpg4: React.FC = () => {
  const t = useT();
  const k = prog(t, 0.2, 0.9);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>KENYATAAN POLIS</Kick>
        <div style={{display: 'flex', gap: 40, marginTop: 30, alignItems: 'flex-end'}}>
          <div style={{position: 'relative', width: 300, height: 400, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,.55)', flex: '0 0 300px'}}>
            <Img src={staticFile('ig/trafikpg/ocpd.jpg')} style={{position: 'absolute', left: 0, top: -30, width: 452, height: 624}} />
          </div>
          {/* name, role and credit static from frame 0, so the photo never reads alone under a "siasat" line (Fable IG note 1) */}
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.05, letterSpacing: -1}}>{S.chipName}</div>
            <div style={{fontSize: 34, color: C.mid, marginTop: 10, lineHeight: 1.25}}>{S.chipRole}</div>
            <Src style={{marginTop: 14, fontSize: 26}}>{PHOTO_CREDIT}</Src>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 760}}>
        <div style={{height: 2, background: C.line}} />
        <Slide at={1.2}>
          <div style={{marginTop: 26, fontFamily: MONO, fontSize: 28, letterSpacing: 2, color: AMBER}}>{S.twTitle}</div>
          <p style={{margin: '16px 0 0', fontSize: 42, lineHeight: 1.26, fontWeight: 700}}>{S.tw1}</p>
          <Src style={{marginTop: 8, fontSize: 26}}>{S.tw1law}</Src>
        </Slide>
        <Slide at={2.0}><p style={{margin: '30px 0 0', fontSize: 42, lineHeight: 1.26, fontWeight: 700}}>{S.tw2}</p></Slide>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, netizen reactions: three equal bubbles, labelled not evidence */
export const IgTrafikpg5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{S.netKick}</Kick>
        <H2 lines={['Antara reaksi di Facebook.']} />
        <div style={{marginTop: 50}}>
          {[S.n1, S.n2, S.n3].map((x, i) => (
            <Slide key={i} at={0.4 + i * 0.5} style={{marginBottom: 30}}>
              <div style={{background: '#121211', borderLeft: `8px solid ${IG.mid}`, padding: '28px 34px', borderRadius: 6}}>
                <p style={{margin: 0, fontSize: 40, lineHeight: 1.28, fontWeight: 600}}>{x}</p>
              </div>
            </Slide>
          ))}
        </div>
        <Src style={{marginTop: 10, opacity: prog(t, 2.0, 2.5)}}>{S.netSrc}</Src>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, the useful slide to save */
export const IgTrafikpg6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Anda boleh lapor</Kick>
        <H2 lines={['Diminta wang di', 'sekatan jalan raya?']} size={72} />
        <Rise at={0.3} dy={26} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 38, lineHeight: 1.3}}>Lapor kepada SPRM,</div>
            <div style={{fontWeight: 800, fontSize: 96, color: AMBER, letterSpacing: -2, lineHeight: 1.1, marginTop: 6}}>1-800-88-6000</div>
          </div>
        </Rise>
        <Rise at={1.0} dy={20} style={{marginTop: 30}}>
          <div style={{fontSize: 34, lineHeight: 1.3, fontWeight: 600}}>Atau di portaladuan.sprm.gov.my</div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 40}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slide ini.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>PORTAL ADUAN SPRM</Src>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgTrafikpg7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={`${KICK}, belum selesai`} size={70}
    lines={['Siapa patut siasat', 'dakwaan rasuah terhadap', <span key="k" style={{color: AMBER}}>anggota polis?</span>]}
    note={S.unknown}
    sources="SUMBER: SINAR HARIAN 6 DAN 22 NOV, FMT 22 NOV, BERNAMA VIA MALAY MAIL 7 NOV. FOTO: SINAR HARIAN."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_TRAFIKPG = [IgTrafikpg1, IgTrafikpg2, IgTrafikpg3, IgTrafikpg4, IgTrafikpg5, IgTrafikpg6, IgTrafikpg7];
