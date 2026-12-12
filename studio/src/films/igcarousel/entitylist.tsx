import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ 1 s), rounded up */
export const DUR = [8, 15, 18, 10, 10, 15, 10];

// IG carousel, RADAR "AS senarai hitam 3 syarikat beralamat di Malaysia" (24 Nov 2026).
// Real material only: Johor satellite still, crops of BIS FR Doc 2026-23999 page 6 (re-cut from the PDF at 7x).
const TOTAL = 7;
const P = IG.pad;
const CREDIT = 'IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS';
const KICK = 'SENARAI ENTITI AS';

/** 1, cover: Johor satellite with the four amber address dots, slow drift that ends by 2.6 s */
export const IgEntityList1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile('ig/entitylist/johor.jpg')} style={{width: 1080, height: 560, objectFit: 'cover', objectPosition: 'center', transform: `scale(${1.0 + 0.05 * drift})`, transformOrigin: '600px 300px'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 22%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 120, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Teknologi</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>{KICK}, 23 NOV</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Amerika senarai hitam</div>
          <div><span style={{color: AMBER}}>3</span> syarikat beralamat</div>
          <div>di Malaysia</div>
        </div>
        <Rise at={0.7} dy={16}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.33, color: C.ink, fontWeight: 600}}>Lima daripada tujuh alamat mereka di Johor.</p>
          <p style={{margin: '14px 0 0', fontSize: 32, lineHeight: 1.33, color: C.mid}}>Apa maksudnya untuk Malaysia, slaid 6.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>{CREDIT}</Src>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const NAMES = ['MSFusion Sdn Bhd', 'PT Megaspeed International', 'Speedmatrix Sdn Bhd'];

/** 2, what happened, by date */
export const IgEntityList2: React.FC = () => {
  const t = useT();
  const rail = prog(t, 0.2, 1.4, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>{KICK}, FAILKAN 23 NOV</Kick>
        <H2 lines={['Apa yang berlaku.']} size={76} />
        <div style={{position: 'relative', marginTop: 40, paddingLeft: 56}}>
          <div style={{position: 'absolute', left: 10, top: 14, width: 3, height: 340, background: '#3A3A37', transform: `scaleY(${rail})`, transformOrigin: 'top'}} />
          <div style={{position: 'relative', marginBottom: 36}}>
            <Stamp at={0.3} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}><div style={{width: 23, height: 23, background: AMBER}} /></Stamp>
            <Slide at={0.4}>
              <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8, letterSpacing: 1}}>23 NOV</div>
              <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 500}}>Jabatan Perdagangan Amerika (BIS) failkan peraturan. Tujuh syarikat disenaraikan: 3 beralamat di Malaysia, 3 di Singapura, 1 di Thailand.</p>
            </Slide>
          </div>
          <div style={{position: 'relative'}}>
            <Stamp at={0.8} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}><div style={{width: 23, height: 23, background: C.bg, border: `3px solid ${AMBER}`, boxSizing: 'border-box'}} /></Stamp>
            <Slide at={0.9}>
              <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8, letterSpacing: 1}}>25 NOV</div>
              <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 500}}>Peraturan terbit dalam Federal Register.</p>
            </Slide>
          </div>
        </div>
        <Src style={{marginTop: 44, opacity: prog(t, 1.3, 1.7)}}>3 DI MALAYSIA</Src>
        <div style={{marginTop: 8}}>
          {NAMES.map((n, i) => (
            <Rise key={n} at={1.4 + i * 0.35} dy={14}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -1, padding: '10px 0', borderTop: `2px solid ${C.line}`}}>{n}</div>
            </Rise>
          ))}
        </div>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgEntityList3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={KICK} title={['Apa yang disahkan,', 'apa yang belum.']} size={38}
    note="SETAKAT 24 NOV 2026"
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: 'Sebabnya: risiko cip dan komputer canggih dilencongkan kepada pengguna atau kegunaan yang tak dibenarkan. Perlu lesen, lazimnya ditolak.', src: 'DOKUMEN BIS'},
      {chip: 'claim', label: 'KENYATAAN SAHAJA', text: 'MITI kata Speedmatrix sekutu Megaspeed. Megaspeed kata perniagaannya sah.', src: 'MITI, 13 NOV; REUTERS'},
      {chip: 'no', label: 'BELUM DIUMUMKAN', text: 'Hasil semakan MITI dan Kastam.'},
    ]}
  />
);

/** 4, the evidence: the real rows of the BIS table, the two Eko Galleria units in amber */
export const IgEntityList4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>{KICK}, ALAMAT DI JOHOR</Kick>
        <H2 lines={['Alamatnya tertulis', 'dalam dokumen.']} size={68} />
        <Rise at={0.3} dy={26} style={{marginTop: 34}}>
          <Img src={staticFile('ig/entitylist/cards.png')} style={{width: 800, display: 'block', aspectRatio: String(868 / 628)}} />
        </Rise>
        <Src style={{marginTop: 12, opacity: prog(t, 1.0, 1.4)}}>PETIKAN DOKUMEN BIS, FR DOC 2026-23999</Src>
        <Rise at={1.2} dy={16} style={{marginTop: 22}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 700}}>Dua unit di Blok B Eko Galleria, Iskandar Puteri, disenaraikan untuk ketiga-tiga syarikat.</p>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, one hero figure, static: 7 */
export const IgEntityList5: React.FC = () => {
  const t = useT();
  const tiles = [{n: '5', l: 'Johor', hot: true}, {n: '1', l: 'Kuala Lumpur'}, {n: '1', l: 'Klang'}];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>{KICK}, SIAPA TERKESAN</Kick>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 28, marginTop: 10}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 380, lineHeight: 0.9, letterSpacing: -12, color: AMBER}}>7</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.02, letterSpacing: -2, paddingBottom: 18}}>
            <div>alamat</div>
            <div>di Malaysia</div>
          </div>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 44}}>
          {tiles.map((x, i) => (
            <Slide key={x.l} at={0.3 + i * 0.35} dx={0} style={{flex: 1}}>
              <div style={{height: 170, boxSizing: 'border-box', padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', ...(x.hot ? {background: AMBER, color: C.bg} : {border: `2px solid ${IG.mid}`})}}>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1, letterSpacing: -2}}>{x.n}</div>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.05}}>{x.l}</div>
              </div>
            </Slide>
          ))}
        </div>
        <Rise at={1.6} dy={16} style={{marginTop: 44}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.28, fontWeight: 600}}>MSFusion pula beli 52.5 ekar tanah di Kota Tinggi untuk pusat data, lapor EdgeProp.</p>
        </Rise>
        <Src style={{marginTop: 18, opacity: prog(t, 2.2, 2.6)}}>ALAMAT SEPERTI TERTULIS DALAM SENARAI BIS</Src>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

const MEAN = [
  'Yang disenarai syarikat, bukan negara Malaysia.',
  'Sesiapa yang hantar barang kawalan eksport Amerika kepada mereka perlu lesen AS dulu.',
  'Ini penilaian risiko, bukan pertuduhan.',
];

/** 6, the slide to save */
export const IgEntityList6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>{KICK}, UNTUK MALAYSIA</Kick>
        <H2 lines={['Apa maksudnya?']} size={84} />
        <div style={{marginTop: 40}}>
          {MEAN.map((m, i) => (
            <Rise key={m} at={0.3 + i * 0.5} dy={22} style={{marginBottom: 26}}>
              <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '26px 34px', fontSize: 42, lineHeight: 1.26, fontWeight: 700}}>{m}</div>
            </Rise>
          ))}
        </div>
        <Rise at={1.9} dy={14} style={{marginTop: 14}}>
          <p style={{margin: 0, fontSize: 32, lineHeight: 1.3, color: C.mid}}>Barang yang sudah dalam perjalanan diberi 30 hari.</p>
        </Rise>
        <Rise at={2.2} dy={14} style={{marginTop: 30}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan slaid ini.
          </div>
        </Rise>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgEntityList7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={78}
    lines={['Bila patut MITI', 'jelaskan status', 'semakan cip dengan', <span key="k" style={{color: AMBER}}>Kastam?</span>]}
    sources="SUMBER: BIS (FR DOC 2026-23999); FMT; THE STAR DAN REUTERS; EDGEPROP."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_ENTITYLIST = [IgEntityList1, IgEntityList2, IgEntityList3, IgEntityList4, IgEntityList5, IgEntityList6, IgEntityList7];
