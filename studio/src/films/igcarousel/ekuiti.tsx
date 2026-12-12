import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (min ~4 s) */
export const DUR = [8, 13, 11, 9, 9, 11, 8];

// IG carousel, FOKUS Ekuiti Bumiputera (12 Dis 2026). 3R: official figures only; the slide's ratio columns stay out of frame.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'Ekuiti Bumiputera';
const SLIDE = 'radar/ekuiti/keb_p11.png'; // 2667 x 1500, Kementerian Ekonomi KEB 2024 p11
const W = 1080 - 2 * P;

/** a window into the real slide (image px), scaled to w */
const Crop: React.FC<{x: number; y: number; cw: number; ch: number; w: number; zoom?: number}> = ({x, y, cw, ch, w, zoom = 1}) => {
  const sc = w / cw;
  return (
    <div style={{width: w, height: ch * sc, overflow: 'hidden', background: '#fff', borderRadius: 6, boxShadow: '0 24px 40px rgba(0,0,0,.55)'}}>
      <Img src={staticFile(SLIDE)} style={{width: 2667 * sc, transform: `translate(${-x * sc}px, ${-y * sc}px) scale(${zoom})`, transformOrigin: `${(x + cw / 2) * sc}px ${(y + ch / 2) * sc}px`}} />
    </div>
  );
};

/** 1, cover: the real ministry slide, slow push on the equity bubble */
export const IgEkuiti1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 170, opacity: 1}}>
        <Crop x={60} y={300} cw={1100} ch={600} w={W} zoom={1 + 0.06 * k} />
      </div>
      <div style={{position: 'absolute', right: P, top: 130, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#EKONOMI</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 720}}>
        <Kick>{KICK}, jawapan bertulis Menteri Ekonomi</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>EKUITI BUMIPUTERA</div>
          <div style={{color: AMBER}}>18.4%</div>
          <div>SASARAN 30%</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Angka bagi 2020. Slaid 6: tarikh sasaran yang sudah berubah.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened, by date */
const Row: React.FC<{at: number; when: string; text: string; src: string; amber?: boolean}> = ({at, when, text, src, amber}) => (
  <Rise at={at} dy={18} style={{display: 'flex', gap: 28, marginBottom: 30}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: amber ? AMBER : C.mid, width: 190, flex: 'none', paddingTop: 6}}>{when}</div>
    <div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: amber ? AMBER : C.ink}}>{text}</div>
      <Src style={{marginTop: 4}}>{src}</Src>
    </div>
  </Rise>
);
export const IgEkuiti2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, apa berlaku</Kick>
      <H2 lines={['Dari 1971', 'hingga minggu ini.']} size={68} />
      <div style={{marginTop: 40}}>
        <Row at={0.3} when="1971" text="Dasar Ekonomi Baru menyasarkan 30% menjelang 1990." src="RRJP2, PERENGGAN 2.08" />
        <Row at={0.8} when="1990" text="Pemilikan kira-kira 20.3%. Sasaran tidak tercapai." src="RRJP2, PERENGGAN 2.45" />
        <Row at={1.3} when="MAC 2024" text="Rafizi Ramli: sasaran 30% perlu dinilai semula." src="FMT, 2 MAC 2024" />
        <Row at={1.8} when="OGOS 2024" text="PuTERA35 menyasarkan 30% menjelang 2035." src="TERAJU, 19 OGOS 2024" />
        <Row at={2.3} when="DIS 2026" text="Menteri Ekonomi: 18.4% pada 2020." src="JAWAPAN BERTULIS, MELALUI FMT 12 DIS" amber />
      </div>
    </div>
    <Chrome n={2} total={TOTAL} />
  </Page>
);

/** 3, board: confirmed / statement / not known */
const Board: React.FC<{at: number; tag: string; tone: string; lines: string[]}> = ({at, tag, tone, lines}) => (
  <Rise at={at} dy={18} style={{marginBottom: 30, borderLeft: `8px solid ${tone}`, paddingLeft: 26}}>
    <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: tone}}>{tag}</div>
    {lines.map((l) => <div key={l} style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.22, marginTop: 8}}>{l}</div>)}
  </Rise>
);
export const IgEkuiti3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, apa yang kita tahu</Kick>
      <H2 lines={['Jawapan menteri,', 'dalam tiga baris.']} size={68} />
      <div style={{marginTop: 42}}>
        <Board at={0.3} tag="DISAHKAN" tone={C.ink} lines={['Ekuiti korporat Bumiputera 18.4% pada 2020. Sasarannya 30%.']} />
        <Board at={0.9} tag="KATA MENTERI" tone={IG.mid} lines={['Ekuiti korporat bukan satu-satunya ukuran. Kerajaan juga melihat kekayaan, pendapatan dan mobiliti sosioekonomi.']} />
        <Board at={1.5} tag="BELUM DIKETAHUI" tone={AMBER} lines={['Angka selepas 2020 tidak disebut dalam jawapan itu.']} />
      </div>
    </div>
    <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(useT(), 2.0, 2.6)}}>JAWAPAN BERTULIS KEPADA LIM LIP ENG (PH-KEPONG), MELALUI FMT 12 DIS</Src>
    <Chrome n={3} total={TOTAL} swipe={false} />
  </Page>
);

/** 4, evidence: the ministry's own slide, columns 1 to 3 */
export const IgEkuiti4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, slaid kementerian</Kick>
        <H2 lines={['Ekuiti paling jauh', 'daripada sasarannya.']} size={64} />
        <Rise at={0.3} dy={22} style={{marginTop: 36}}>
          <Crop x={60} y={120} cw={1600} ch={830} w={W} zoom={1 + 0.04 * prog(t, 0.3, 3.0, CAMERA)} />
        </Rise>
        <Src style={{marginTop: 22, opacity: prog(t, 1.6, 2.1)}}>KEMENTERIAN EKONOMI, KONGRES EKONOMI BUMIPUTERA 2024, MUKA 11. ANGKA HITAM: SASARAN 2025. PERBANDINGAN DIKIRA PAKSI</Src>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, hero figures: three official numbers */
const Fig: React.FC<{at: number; year: string; v: string; src: string; hot?: boolean}> = ({at, year, v, src, hot}) => (
  <Rise at={at} dy={20} style={{flex: 1}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: hot ? AMBER : C.mid}}>{year}</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 94, lineHeight: 1, letterSpacing: -3, color: hot ? AMBER : C.ink}}>{v}</div>
    <Src>{src}</Src>
  </Rise>
);
export const IgEkuiti5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}, tiga angka rasmi</Kick>
      <H2 lines={['Sasaran 30%,', 'sejak 1971.']} size={68} />
      <div style={{marginTop: 56, display: 'flex', gap: 30}}>
        <Fig at={0.3} year="1970" v="2.4%" src="RRJP2" />
        <Fig at={0.8} year="1990" v="20.3%" src="RRJP2" />
        <Fig at={1.3} year="2020" v="18.4%" src="MENTERI EKONOMI" hot />
      </div>
      <Rise at={1.9} dy={16} style={{marginTop: 56}}>
        <p style={{margin: 0, fontSize: 34, lineHeight: 1.3, fontWeight: 600, width: W, color: C.mid}}>Kaedah kiraan berbeza mengikut sumber, jadi angka ini tidak boleh dibandingkan secara terus.</p>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

/** 6, the useful slide to save: the deadline so far */
const Item: React.FC<{at: number; n: string; head: string; text: string}> = ({at, n, head, text}) => (
  <Rise at={at} dy={18} style={{display: 'flex', gap: 26, marginBottom: 36}}>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: AMBER, width: 44}}>{n}</div>
    <div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1}}>{head}</div>
      <p style={{margin: '8px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mid}}>{text}</p>
    </div>
  </Rise>
);
export const IgEkuiti6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}, simpan</Kick>
        <H2 lines={['Tarikh sasaran 30%,', 'setakat ini.']} size={68} />
        <div style={{marginTop: 46}}>
          <Item at={0.3} n="1" head="1990" text="Dasar Ekonomi Baru 1971." />
          <Item at={0.8} n="2" head="2025" text="Kajian Separuh Penggal RMKe-12." />
          <Item at={1.3} n="3" head="2035" text="PuTERA35, dilancarkan Ogos 2024." />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.0, 2.4)}}>SUMBER: RRJP2, KEMENTERIAN EKONOMI (KEB 2024), TERAJU</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 7, closing question */
export const IgEkuiti7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={84}
    lines={[<span key="b" style={{color: AMBER}}>Siapakah</span>, 'patut menerbitkan', 'angka ekuiti', 'selepas 2020?']}
    sources="SUMBER: FMT (12 DIS 2026, 2 MAC 2024), RRJP2, KEMENTERIAN EKONOMI (KEB 2024), TERAJU. SLAID: KEMENTERIAN EKONOMI"
  />
);

export const IG_EKUITI = [IgEkuiti1, IgEkuiti2, IgEkuiti3, IgEkuiti4, IgEkuiti5, IgEkuiti6, IgEkuiti7];
