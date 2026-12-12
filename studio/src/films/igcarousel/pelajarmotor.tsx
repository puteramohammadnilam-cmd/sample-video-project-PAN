import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';
import {CloseSlide} from './parts';
import {AGE, ASK, MYB2S, SRC} from '../pelajarmotor/data';

/** seconds per slide: words / 3 per second + about 1.5 s */
export const DUR = [11, 23, 26, 10, 15, 20, 14];

// IG carousel, FOKUS "304 pelajar sekolah maut dalam kemalangan motosikal" (24 Nov 2026).
// Every string comes from films/pelajarmotor/data.ts and post.txt. Each claim carries its own SUMBER line.
// Minors: data only, no photos. Figures appear whole. Never "atas motosikal".
const TOTAL = 7;
const P = IG.pad;
const KICK = 'PELAJAR DAN MOTOSIKAL, 24 NOV';
const A = 'ig/pelajarmotor/';

/** 1, cover: big 304, headline static from frame 0 */
export const IgPelajarmotor1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#JalanRaya</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 290}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 400, lineHeight: 1, letterSpacing: -14, color: AMBER}}>304</div>
        <Wipe at={0.4} dur={0.9}><div style={{height: 8, width: 920, background: AMBER, marginTop: 6}} /></Wipe>
        <div style={{marginTop: 34, fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: 1.06, letterSpacing: -1.5, wordSpacing: '0.06em'}}>
          304 pelajar sekolah maut dalam kemalangan motosikal, Januari 2024 hingga Ogos 2026.
        </div>
        <Rise at={0.8} dy={16} style={{marginTop: 30}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, color: C.mid}}>Apa kata undang-undang untuk ibu bapa: slaid 3.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 1.4, 2.0)}}>{SRC.nst}</Src>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const BAR_MAX = 600;
const Bar: React.FC<{label: string; n: number; max: number; at: number; part?: boolean}> = ({label, n, max, at, part}) => (
  <Rise at={at} dy={14}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 62}}>
      <div style={{flex: '0 0 190px', fontFamily: MONO, fontSize: 26, color: IG.mid}}>{label}</div>
      <div style={{width: (n / max) * BAR_MAX, height: 44, background: part ? 'transparent' : AMBER, border: `3px ${part ? 'dashed' : 'solid'} ${AMBER}`, boxSizing: 'border-box'}} />
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: part ? AMBER : C.ink}}>{n}</div>
    </div>
  </Rise>
);

/** 2, trend, honest: national deaths down; KL detentions up (not convictions) */
export const IgPelajarmotor2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Maut turun,', 'tangkapan naik.']} size={72} />
        <Rise at={0.2} dy={14} style={{marginTop: 16}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.26, fontWeight: 600}}>Angka maut menurun: 142 (2024), 115 (2025), 47 (Jan hingga Ogos 2026).</p>
        </Rise>
        <div style={{marginTop: 18}}>
          <Bar label="2024" n={142} max={142} at={0.4} />
          <Bar label="2025" n={115} max={142} at={0.7} />
          <Bar label="JAN-OGOS 2026" n={47} max={142} at={1.0} part />
        </div>
        <Src style={{marginTop: 10}}>{SRC.nst}. Garis putus: tahun belum lengkap.</Src>
        <div style={{height: 2, background: C.line, margin: '30px 0', transform: `scaleX(${prog(t, 1.2, 1.7, CAMERA)})`, transformOrigin: 'left'}} />
        <Rise at={1.5} dy={16}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.26, fontWeight: 600}}>Kuala Lumpur sahaja: 114 pelajar bawah 17 tahun ditahan bawah Seksyen 42, Jan hingga Okt 2026 (69 pada 2025, 52 pada 2024). Ditahan, belum disabitkan.</p>
          <Src style={{marginTop: 10}}>{SRC.kl}</Src>
        </Rise>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

const LAW = [
  {t: 'Bawah 16 tahun tidak boleh bawa motosikal di jalan raya.', s: SRC.s39},
  {t: 'Sesiapa yang benarkan: denda sehingga RM2,000 atau penjara sehingga 6 bulan, jika disabitkan.', s: SRC.s39_5},
  {t: 'Tanpa lesen: penunggang dan sesiapa yang benarkan, denda RM300 hingga RM2,000 atau penjara sehingga 3 bulan.', s: SRC.s26},
  {t: 'Jika disabitkan memandu melulu atau berbahaya: hilang kelayakan lesen sekurang-kurangnya 5 tahun.', s: SRC.s42},
];

/** 3, the slide to save */
export const IgPelajarmotor3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Simpan: apa kata', 'undang-undang']} size={64} />
        <div style={{marginTop: 22}}>
          {LAW.map((r, i) => {
            const at = 0.3 + i * 0.5;
            return (
              <div key={r.s} style={{position: 'relative', padding: '16px 0 14px'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.2, at + 0.3, CAMERA)})`, transformOrigin: 'left'}} />
                <Rise at={at} dy={14}>
                  <div style={{borderLeft: `8px solid ${AMBER}`, paddingLeft: 24}}>
                    <p style={{margin: 0, fontSize: 36, lineHeight: 1.2, fontWeight: 600}}>{r.t}</p>
                    <Src style={{marginTop: 4}}>{r.s}</Src>
                  </div>
                </Rise>
              </div>
            );
          })}
          <div style={{height: 2, background: C.line}} />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, color: AMBER, opacity: prog(t, 2.4, 2.8)}}>Simpan slaid ini.</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, evidence: the real Act crops */
export const IgPelajarmotor4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Anak bawah 16 tahun tidak', 'boleh bawa motosikal di', 'jalan raya.']} size={60} />
      <Rise at={0.3} dy={20} style={{marginTop: 34}}>
        <div style={{background: '#fff', width: 920, overflow: 'hidden'}}>
          <Img src={staticFile(A + 's39_age.png')} style={{width: 920, display: 'block'}} />
        </div>
      </Rise>
      <Rise at={0.9} dy={20} style={{marginTop: 22}}>
        <div style={{background: '#fff', width: 920, overflow: 'hidden'}}>
          <Img src={staticFile(A + 's39_5.png')} style={{width: 920, display: 'block'}} />
        </div>
      </Rise>
      <Rise at={1.5} dy={10} style={{marginTop: 16}}>
        <Src>SUMBER: AKTA 333, S.39 (TEKS AGC 2023)</Src>
      </Rise>
    </div>
    <Chrome n={4} total={TOTAL} swipe={false} />
  </Page>
);

/** 5, ages: bars over an age axis, white line at 16 */
export const IgPelajarmotor5: React.FC = () => {
  const t = useT();
  const unit = 920 / 11; // ages 7..17 inclusive = 11 years
  const top = 330;
  const lineX = (AGE.licenceAt - 7) * unit;
  const maxN = 235;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Umur mereka yang maut.']} size={72} />
        <div style={{position: 'relative', height: top + 90, marginTop: 96, width: 920}}>
          {AGE.bands.map((b, i) => {
            const h = (b.n / maxN) * top;
            const x = (b.from - 7) * unit + 4;
            const w = (b.to - b.from + 1) * unit - 8;
            return (
              <Rise key={b.from} at={0.4 + i * 0.4} dy={12} style={{position: 'absolute', left: x, top: 0, width: w, height: top + 90}}>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, height: h, background: i === 2 ? AMBER : '#5A5A55'}} />
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 90 + h + 6, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: i === 2 ? AMBER : C.ink}}>{b.n}</div>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, fontFamily: MONO, fontSize: 26, lineHeight: 1.2, color: IG.mid}}>{b.label.replace(' HINGGA ', ' HINGGA\n').split('\n').map((l, k) => <div key={k}>{l}</div>)}</div>
              </Rise>
            );
          })}
          <div style={{position: 'absolute', left: lineX, top: 0, bottom: 90, width: 4, background: '#fff', transform: `scaleY(${prog(t, 1.4, 2.0, CAMERA)})`, transformOrigin: 'bottom'}} />
          <div style={{position: 'absolute', right: 920 - (15 - 7) * unit + 14, top: 0, fontFamily: MONO, fontSize: 26, color: '#fff', whiteSpace: 'nowrap', opacity: prog(t, 1.8, 2.2)}}>{AGE.licenceLabel}</div>
          <div style={{position: 'absolute', left: (15 - 7) * unit - 8, width: lineX - (15 - 7) * unit + 8, top: 14, height: 3, background: '#fff', opacity: prog(t, 1.8, 2.2)}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 88, height: 2, background: C.line}} />
        </div>
        <Rise at={1.6} dy={14}>
          <p style={{margin: 0, fontSize: 44, lineHeight: 1.22, fontWeight: 700}}>{AGE.line1}</p>
          <Src style={{marginTop: 4}}>{SRC.nstCalc}</Src>
          <p style={{margin: '22px 0 0', fontSize: 44, lineHeight: 1.22, fontWeight: 700, color: AMBER}}>{AGE.line2}</p>
          <Src style={{marginTop: 4}}>{SRC.nst}</Src>
        </Rise>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, MyB2S: RTM headline crop */
export const IgPelajarmotor6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Lesen B2 percuma', 'melalui sekolah.']} size={72} />
      <Rise at={0.3} dy={20} style={{marginTop: 32}}>
        <div style={{background: '#fff', width: 920, overflow: 'hidden'}}>
          <Img src={staticFile(A + 'rtm_head.png')} style={{width: 920, display: 'block'}} />
        </div>
        <Src style={{marginTop: 8}}>{MYB2S.plateSrc}</Src>
      </Rise>
      <Rise at={1.0} dy={16} style={{marginTop: 34}}>
        <p style={{margin: 0, fontSize: 42, lineHeight: 1.26, fontWeight: 700}}>{MYB2S.line1}</p>
        <p style={{margin: '18px 0 0', fontSize: 38, lineHeight: 1.26, fontWeight: 500}}>{MYB2S.line2}</p>
        <Src style={{marginTop: 14}}>{SRC.myb2s}</Src>
      </Rise>
    </div>
    <Chrome n={6} total={TOTAL} swipe={false} />
  </Page>
);

export const IgPelajarmotor7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={84}
    lines={[<span key="a"><span style={{color: AMBER}}>Bila</span> patut MyB2S</span>, <span key="b"><span style={{color: AMBER}}>disambung</span> untuk</span>, '2027?']}
    note={ASK.premise}
    sources={`${ASK.premiseSrc}. SUMBER LAIN: NST, KOSMO, UTUSANMELAYUPLUS, AKTA 333 (TEKS AGC).`}
  />
);

export const IG_PELAJARMOTOR = [IgPelajarmotor1, IgPelajarmotor2, IgPelajarmotor3, IgPelajarmotor4, IgPelajarmotor5, IgPelajarmotor6, IgPelajarmotor7];
