import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Wipe, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 8, 9, 8, 13, 6];

// IG carousel, RADAR "PPS Kerian: 51 jadi 133 orang dalam tiga hari" (6 Dis 2026). Strings match films/radar/banjir6/Beats.tsx
// and the Fable rules: only the shelter count rose (no cause, no "makin teruk"); Manjung "dibuka sejak", never "tinggal selama";
// no Manjung figures 18 Nov to 2 Dis; 261 DIKIRA PAKSI. Real artifact: the JKM InfoBencana rows (screenshot, 12.31 tgh).
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Banjir Perak, 6 Dis';
const SRC_JKM = 'SUMBER: JKM INFOBENCANA (BANJIR), 6 DIS 2026, 12.31 TGH';

/** 1, cover: typographic, headline static from frame 0; promises the useful slide */
export const IgBanjir61: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Banjir</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 330}}>
        <Kick>JKM InfoBencana, 6 Dis</Kick>
        <div style={{margin: '30px 0', fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 0.98, letterSpacing: -3, wordSpacing: '0.08em'}}>
          <div>PPS Kerian</div>
          <div style={{color: AMBER}}>51 jadi 133</div>
        </div>
        <p style={{margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 700}}>Dalam tiga hari, di PPS SK Alor Pongsu. PPS di Manjung pula dibuka sejak 16 Nov.</p>
        <Rise at={0.7} dy={16} style={{marginTop: 34}}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: IG.mid}}>Cara semak paras sungai anda sendiri di slaid 5.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 720, opacity: prog(t, 2.0, 2.6)}}>SUMBER: JPBN PERAK MELALUI BERNAMA (3 DIS). JKM INFOBENCANA, 6 DIS, 12.31 TGH</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

type Bar = {date: string; n?: number; note?: string; hot?: boolean};
const NMAX = 140;
const BAR_W = 560;
/** dated counts as bars; each bar wipes in whole with its number (no counting up), all done by about 2.6 s */
const Bars: React.FC<{rows: Bar[]; color: string; top: number}> = ({rows, color, top}) => (
  <div style={{position: 'absolute', left: P, right: P, top}}>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, height: 96}}>
        <div style={{width: 170, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: IG.mid}}>{r.date}</div>
        {r.n !== undefined ? (
          <Wipe at={0.3 + i * 0.45} dur={0.5} style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: Math.round((r.n / NMAX) * BAR_W), height: 54, background: r.hot ? color : 'rgba(242,240,232,0.55)'}} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: r.hot ? color : C.ink}}>{r.n}</div>
          </Wipe>
        ) : (
          <Rise at={0.3 + i * 0.45} dy={10}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: IG.mid, borderBottom: `3px dashed ${IG.mid}`, paddingBottom: 6}}>{r.note}</div></Rise>
        )}
      </div>
    ))}
  </div>
);

/** 2, Kerian: the count by date */
export const IgBanjir62: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 size={62} lines={['PPS Alor Pongsu, Kerian:', 'dibuka 29 Nov. Kiraan ikut tarikh.']} />
      </div>
      <Bars top={520} color={AMBER} rows={[{date: '3 DIS', n: 51}, {date: '4 DIS', n: 75}, {date: '5 DIS', n: 126}, {date: '6 DIS', n: 133, hot: true}]} />
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 900, opacity: prog(t, 2.0, 2.6)}}>SUMBER: JPBN PERAK MELALUI BERNAMA (THE STAR, KOSMO, RTM), 3 HINGGA 5 DIS. JKM, 6 DIS, 12.31 TGH</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, Manjung: open since 16 Nov, with the gap in the record shown as a gap */
export const IgBanjir63: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}</Kick>
        <H2 size={62} lines={['PPS Padang Serai, Manjung:', 'dibuka sejak 16 Nov.']} />
      </div>
      <Bars
        top={500}
        color={C.ink}
        rows={[{date: '16 NOV', n: 50}, {date: '17 NOV', n: 117}, {date: '', note: 'TIADA ANGKA DITEMUI, 18 NOV HINGGA 2 DIS'}, {date: '3 DIS', n: 129}, {date: '6 DIS', n: 128, hot: true}]}
      />
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 900, opacity: prog(t, 2.0, 2.6)}}>SUMBER: JPBN PERAK MELALUI BERNAMA (16, 17 NOV), THE STAR (3 DIS). JKM, 6 DIS, 12.31 TGH</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

/** 4, evidence: the two JKM rows */
export const IgBanjir64: React.FC = () => {
  const t = useT();
  const w = 1000;
  const h = Math.round((477 / 1330) * w);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Banjir Perak, 6 Dis: tangkapan skrin JKM</Kick>
        <H2 size={58} lines={['261 daripada 296 mangsa', 'banjir Perak di dua PPS ini.']} />
      </div>
      <Rise at={0.3} dy={20} style={{position: 'absolute', left: (1080 - w) / 2, top: 520, width: w}}>
        <Img src={staticFile('ig/banjir6/jkm_rows.png')} style={{width: w, height: h, display: 'block', boxShadow: '0 16px 40px rgba(0,0,0,.6)'}} />
      </Rise>
      <p style={{position: 'absolute', left: P, right: P, top: 520 + h + 40, margin: 0, fontSize: 34, lineHeight: 1.3, fontWeight: 600, color: IG.mid}}>133 di Kerian + 128 di Manjung = 261 (dikira PAKSI). Perak ada 7 PPS dibuka.</p>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 720, opacity: prog(t, 2.0, 2.6)}}>{SRC_JKM}</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, the slide to save: the other places today, and where to check a river */
export const IgBanjir65: React.FC = () => (
  <BoardSlide
    n={5} total={TOTAL} kick={KICK} title={['Di tempat lain', 'hari ini']}
    note="SUMBER: JKM 12.31 TGH, JPS 12.45 TGH, KOSMO 6 DIS, SINAR HARIAN 5 DIS."
    size={32}
    rows={[
      {chip: 'ok', label: 'KATA JKM', text: 'Raub, Pahang: 17 mangsa banjir kilat malam 5 Dis, di Balairaya Kampung Sega Lama.'},
      {chip: 'ok', label: 'KATA JKM DAN JPS', text: 'Kelantan: tiada PPS. Sungai Golok di Rantau Panjang 7.73 m, melepasi paras waspada 7 m. Paras amaran 8 m.'},
      {chip: 'claim', label: 'RAMALAN PRABN', text: 'Banjir dijangka di lima jajahan Kelantan, 5 hingga 7 Dis. Penduduk diminta berwaspada.'},
      {chip: 'ok', label: 'SEMAK SENDIRI', text: 'Paras sungai berhampiran anda: publicinfobanjir.water.gov.my, pilih negeri.'},
    ]}
  />
);

export const IgBanjir66: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={88}
    lines={['Bila penduduk', <span key="a" style={{color: AMBER}}>Manjung dan Kerian</span>, 'boleh pulang', 'ke rumah?']}
    note="Tulis di ruang komen."
    sources="SUMBER: JKM INFOBENCANA, JPS PUBLIC INFOBANJIR, JPBN PERAK MELALUI BERNAMA."
  />
);

export const IG_BANJIR6 = [IgBanjir61, IgBanjir62, IgBanjir63, IgBanjir64, IgBanjir65, IgBanjir66];
