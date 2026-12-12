import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {ASK} from '../radar/lahaddatu/Beats';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s), min 8 */
export const DUR = [10, 16, 20, 9, 14, 14, 10];

// IG carousel, RADAR "7 warga Filipina bersenjata ditahan di Lahad Datu" (8 Dis 2026). Facts: research/lahaddatu_facts.md.
// All claims SECONDARY (FMT, The Star, Sinar Harian, Kosmo, 9 Dis). Both sides attributed; no Sulu 2013 link.
const TOTAL = 7;
const P = IG.pad;
const KICK = '7 WARGA FILIPINA, LAHAD DATU';
const SRC_ALL = 'SUMBER: FMT, THE STAR, SINAR HARIAN, KOSMO (9 DIS)';

// wide.jpg box 118.15,4.40 to 120.05,5.50, 2767x1602; drawn at 1080x625, cropped to 560 (offset -32)
const MAP_H = 560;
const px = (lon: number, lat: number) => ({x: (lon - 118.15) * 1456.3 * 0.39, y: (5.5 - lat) * 1456 * 0.39 - 32});
const LD = px(118.3276, 5.0216);
const SIT = px(119.3939, 4.6625);
const BONG = px(119.7713, 5.029);

const Dot: React.FC<{p: {x: number; y: number}; at: number; hot?: boolean}> = ({p, at, hot}) => (
  <Stamp at={at} style={{position: 'absolute', left: p.x - 13, top: p.y - 13, transformOrigin: 'center'}}>
    <div style={{width: 26, height: 26, borderRadius: hot ? 0 : 13, background: hot ? AMBER : C.ink, border: `4px solid ${C.bg}`, boxSizing: 'border-box'}} />
  </Stamp>
);
const Name: React.FC<{left: number; top: number; at: number; hot?: boolean; children: string}> = ({left, top, at, hot, children}) => (
  <Stamp at={at} style={{position: 'absolute', left, top}}>
    <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.85)', color: hot ? AMBER : C.ink, padding: '4px 12px', border: `1px solid ${hot ? AMBER : C.line}`}}>{children}</div>
  </Stamp>
);

/** 1, cover: slow push-in on the film's satellite patch, the stated route and where the boat was found */
export const IgLahadDatu1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  const draw = prog(t, 1.2, 2.4, CAMERA);
  const len = Math.hypot(BONG.x - SIT.x, BONG.y - SIT.y);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: MAP_H, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${1.04 + 0.06 * k})`, transformOrigin: '50% 60%'}}>
          <Img src={staticFile('ig/lahaddatu/wide.jpg')} style={{width: 1080, height: MAP_H, objectFit: 'cover', filter: 'brightness(.8)'}} />
          <svg width={1080} height={MAP_H} style={{position: 'absolute', inset: 0}}>
            <line x1={SIT.x} y1={SIT.y} x2={BONG.x} y2={BONG.y} stroke={C.ink} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={0} style={{clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`}} pathLength={len} />
          </svg>
          <Dot p={LD} at={0.6} hot />
          <Dot p={SIT} at={1.0} />
          <Dot p={BONG} at={1.1} />
          <Name left={LD.x + 24} top={LD.y + 22} at={0.8} hot>Lahad Datu</Name>
          <Name left={SIT.x - 190} top={SIT.y + 18} at={1.2}>Sitangkai</Name>
          <Name left={BONG.x - 150} top={BONG.y + 22} at={1.3}>Bongao</Name>
        </div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 80%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', left: P, top: 350, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Keselamatan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>SABAH, DIREMAN 10 HINGGA 13 DIS</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 1, letterSpacing: -2, wordSpacing: '0.08em', fontSize: 66}}>
          <div>7 warga Filipina bersenjata</div>
          <div>ditahan di <span style={{color: AMBER}}>Lahad Datu</span></div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 28}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Slaid 3: versi Malaysia dan versi polis Filipina. Slaid 6: talian kecemasan.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>GARIS PUTUS: LALUAN YANG DINYATAKAN POLIS FILIPINA, GARIS LURUS. LOKASI ANGGARAN. IMEJ SATELIT: ESRI, MAXAR</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const When: React.FC<{at: number; when: string; text: string}> = ({at, when, text}) => (
  <Slide at={at} style={{borderTop: `2px solid ${C.line}`, padding: '16px 0 20px'}}>
    <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8}}>{when}</div>
    <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>{text}</p>
  </Slide>
);

/** 2, what happened by date */
export const IgLahadDatu2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Apa yang berlaku,', 'ikut tarikh']} size={64} />
        <div style={{marginTop: 34}}>
          <When at={0.3} when="SELASA 8 DIS, KIRA-KIRA 8.40 MALAM" text="Tentera mengesan sebuah bot pancung berhampiran pos keselamatan di pantai Tanjung Batu, Lahad Datu. Tujuh warga Filipina ditahan." />
          <When at={0.8} when="RABU 9 DIS" text="Polis Filipina mengesahkan dua orang daripadanya ialah anggota polis mereka di Tawi-Tawi." />
          <When at={1.3} when="10 HINGGA 13 DIS" text="Ketujuh-tujuh direman di bawah Akta Senjata Api 1960." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.0, 2.5), lineHeight: 1.3}}>{SRC_ALL}</Src>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

const ROWS: {label: string; my: string; ph: string}[] = [
  {label: 'SENJATA API', my: '6 pucuk: 3 senapang, 3 pistol.', ph: '4 pucuk: 3 senapang, 1 pistol.'},
  {label: 'SIAPA MEREKA', my: 'Tiada dokumen pengenalan diri yang sah.', ph: '2 anggota polis Tawi-Tawi, 5 orang awam.'},
  {label: 'SEBAB BERADA DI SINI', my: 'Dakwaan enjin rosak masih disiasat polis.', ph: 'Enjin rosak, bot hanyut ke perairan Malaysia.'},
];
const Col: React.FC<{head: string; sub: string}> = ({head, sub}) => (
  <div style={{flex: 1, borderTop: `4px solid ${C.ink}`, paddingTop: 10}}>
    <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700}}>{head}</div>
    <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, lineHeight: 1.25, marginTop: 4}}>{sub}</div>
  </div>
);

/** 3, hero: the two accounts side by side */
export const IgLahadDatu3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Dua versi, setakat 9 Dis']} size={64} />
        <div style={{display: 'flex', gap: 24, marginTop: 30}}>
          <Col head="PIHAK MALAYSIA" sub="MENTERI PERTAHANAN, PANGLIMA ATM, POLIS SABAH" />
          <Col head="POLIS FILIPINA" sub="POLIS WILAYAH BANGSAMORO, KENYATAAN 9 DIS" />
        </div>
        {ROWS.map((r, i) => (
          <Rise key={r.label} at={0.4 + i * 0.6} dy={14} style={{marginTop: 22}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginBottom: 8}}>{r.label}</div>
            <div style={{display: 'flex', gap: 24}}>
              {[r.my, r.ph].map((s) => (
                <div key={s} style={{flex: 1, border: `2px solid ${AMBER}`, padding: '12px 16px', fontSize: 32, lineHeight: 1.22, fontWeight: 600}}>{s}</div>
              ))}
            </div>
          </Rise>
        ))}
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.0, 2.5), lineHeight: 1.3}}>{SRC_ALL}</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, evidence: the police photo (faces blurred by the source) */
export const IgLahadDatu4: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Gambar polis: tujuh', 'lelaki dan barang rampasan']} size={58} />
      </div>
      <div style={{position: 'absolute', left: P, top: 400, width: 920, height: 824, overflow: 'hidden', border: `2px solid ${C.line}`}}>
        <Img src={staticFile('shared/assets/lahaddatu_pdrm_fmt.jpg')} style={{width: 920, height: 824, objectFit: 'cover', transform: `scale(${1.02 + 0.05 * k})`, transformOrigin: '50% 50%'}} />
      </div>
      <Src style={{position: 'absolute', left: P, right: P, top: 1240, lineHeight: 1.35, opacity: prog(t, 0.6, 1.1)}}>GAMBAR: PDRM, MELALUI FMT. WAJAH DIKABURKAN OLEH SUMBER.</Src>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

const ITEMS: {label: string; dim?: boolean}[] = [
  {label: 'Senapang M16'},
  {label: 'Senapang Galil ACE'},
  {label: 'Senapang M4 dengan pelancar grenad'},
  {label: '3 pistol'},
  {label: '3 jaket kalis peluru', dim: true},
  {label: 'Sebilah parang', dim: true},
];

/** 5, what was seized, with the gun count each side gives */
export const IgLahadDatu5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Yang dirampas, menurut', 'Menteri Pertahanan']} size={58} />
        <div style={{marginTop: 26}}>
          {ITEMS.map((r, i) => (
            <Rise key={r.label} at={0.3 + i * 0.2} dy={12} style={{borderTop: `2px solid ${C.line}`, padding: '14px 0'}}>
              <span style={{fontSize: 36, fontWeight: 600, color: r.dim ? IG.mid : C.ink}}>{r.label}</span>
            </Rise>
          ))}
        </div>
        <Stamp at={1.9} style={{marginTop: 18, borderTop: `4px solid ${AMBER}`, paddingTop: 18}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1, letterSpacing: -2, color: AMBER}}>6 senjata api</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, marginTop: 12}}>Polis Filipina pula menyebut 4 senjata api.</div>
        </Stamp>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: MENTERI PERTAHANAN VIA FMT; POLIS FILIPINA VIA THE STAR, KOSMO (9 DIS)</Src>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, the useful slide: what residents are told and the number to call */
export const IgLahadDatu6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Untuk penduduk', 'pantai timur Sabah']} size={64} />
        <div style={{marginTop: 30}}>
          <Slide at={0.3} style={{borderTop: `2px solid ${C.line}`, padding: '16px 0 20px'}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginBottom: 8}}>ESSCOM</div>
            <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>Penduduk tidak perlu bimbang.</p>
          </Slide>
          <Slide at={0.8} style={{borderTop: `2px solid ${C.line}`, padding: '16px 0 20px'}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginBottom: 8}}>MARITIM MALAYSIA</div>
            <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 600}}>Rondaan laut dan pemantauan udara ditambah.</p>
          </Slide>
        </div>
        <Stamp at={1.4} style={{marginTop: 20, borderTop: `4px solid ${AMBER}`, paddingTop: 20}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: AMBER}}>PUSAT OPERASI ZON MARITIM LAHAD DATU</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 1, letterSpacing: -3, color: AMBER, marginTop: 8}}>016-9305727</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, marginTop: 14}}>Kecemasan: hubungi 999.</div>
        </Stamp>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6), lineHeight: 1.3}}>SUMBER: ESSCOM VIA BERNAMA, FMT; MARITIM MALAYSIA VIA THE STAR (9 DIS)</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, close */
export const IgLahadDatu7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={60}
    lines={[ASK]}
    note="Tulis jawapan anda di ruangan komen."
    sources="SUMBER: FMT, THE STAR, SINAR HARIAN, KOSMO (9 DIS). GAMBAR: PDRM MELALUI FMT."
  />
);

export const IG_LAHADDATU = [IgLahadDatu1, IgLahadDatu2, IgLahadDatu3, IgLahadDatu4, IgLahadDatu5, IgLahadDatu6, IgLahadDatu7];
