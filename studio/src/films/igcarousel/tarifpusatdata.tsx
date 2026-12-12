import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';

/** seconds per slide: words / 3 per second, rounded up, min 8 */
export const DUR = [12, 20, 17, 25, 19, 19];

// IG carousel, RADAR "Tarif elektrik berperingkat untuk syarikat untung besar, termasuk pusat data" (1 Dis 2026).
// Wording and figures follow films/radar/tarifpusatdata/Beats.tsx (Fable-checked). Every claim carries a SUMBER line.
const TOTAL = 6;
const P = IG.pad;
const CW = IG.w - 2 * P; // 920
const A = 'radar/tarifpusatdata/';
const KICK = 'TARIF ELEKTRIK';
const INK2 = '#26241C';

const Chip: React.FC<{children: React.ReactNode; filled?: boolean; dashed?: boolean}> = ({children, filled, dashed}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, fontWeight: 500, letterSpacing: 1, padding: '6px 14px', whiteSpace: 'nowrap', ...(filled ? {background: AMBER, color: C.bg} : dashed ? {border: `2px dashed ${C.ink}`, color: C.ink} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{children}</span>
);

const SeriesTag: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <div style={{position: 'absolute', right: P, top: 340, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
      <div style={{fontFamily: MONO, fontSize: 26}}>#TENAGA</div>
    </div>
  );
};

/** 1, cover: The Star's event photo, headline static from frame 0 */
export const IgTarifpusatdata1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile(A + 'star_anwar_tnb.jpg')} style={{width: 1080, height: 560, objectFit: 'cover', objectPosition: '45% 28%', transform: `scale(${1.04 + 0.06 * drift})`, filter: 'grayscale(1) brightness(.78)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 28%,rgba(5,5,5,0) 78%,#050505 100%)'}} />
      </div>
      <SeriesTag />
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>ANWAR DI TNB · 1 DIS</Kick>
        <div style={{marginTop: 20, fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 112}}>Tarif ikut untung?</div>
          <div style={{fontSize: 66, color: AMBER, marginTop: 6}}>Termasuk pusat data</div>
        </div>
        <p style={{margin: '24px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mid}}>Kerajaan sedang kaji. Keutamaan: tarif rumah tidak dinaikkan, kata PM.</p>
        <div style={{marginTop: 26}}><Chip filled>DALAM KAJIAN</Chip></div>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56}}>Foto: The Star</Src>
      <div style={{position: 'absolute', right: P, bottom: 56, fontFamily: MONO, fontSize: 26, color: AMBER, zIndex: 5, opacity: prog(t, 2.0, 2.6)}}>Swipe</div>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 2, what the PM said: photo + The Star headline and quote crops */
export const IgTarifpusatdata2: React.FC = () => {
  const t = useT();
  const hl = prog(t, 1.6, 2.4);
  const th = (CW / 1040) * 360;
  const qh = (CW / 1040) * 114;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · APA KATA PM</Kick>
        <H2 lines={['Kata PM, di TNB.']} size={70} />
        <Rise at={0.2} dy={16} style={{marginTop: 26}}>
          <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
            <div style={{flex: '0 0 330px', width: 330, height: 200, overflow: 'hidden', borderRadius: 6, boxShadow: '0 12px 28px rgba(0,0,0,.6)'}}>
              <Img src={staticFile(A + 'star_anwar_tnb.jpg')} style={{width: 330, height: 200, objectFit: 'cover', objectPosition: '45% 28%'}} />
            </div>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.05}}>Anwar Ibrahim</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginTop: 8, lineHeight: 1.3}}>PERDANA MENTERI<br />TEMU ANWAR, 1 DIS</div>
            </div>
          </div>
        </Rise>
        <Rise at={0.6} dy={16} style={{marginTop: 24}}>
          <div style={{width: CW, height: th * 0.66, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,.6)'}}>
            <Img src={staticFile(A + 'star_title.png')} style={{width: CW, height: th, display: 'block'}} />
          </div>
        </Rise>
        <Rise at={1.1} dy={16} style={{marginTop: 12}}>
          <div style={{position: 'relative', width: CW, height: qh, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,.6)'}}>
            <Img src={staticFile(A + 'star_quote.png')} style={{width: CW, height: qh, display: 'block'}} />
            <div style={{position: 'absolute', left: '2%', top: '8%', width: `${94 * hl}%`, height: '84%', background: 'rgba(255,176,0,0.22)', borderBottom: `4px solid ${AMBER}`}} />
          </div>
        </Rise>
        <Src style={{marginTop: 10}}>SUMBER: THE STAR, 1 DIS. FOTO: THE STAR</Src>
        <Rise at={1.8} dy={14} style={{marginTop: 24}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.26, fontWeight: 600}}>PM kata kerajaan sedang kaji tarif berperingkat untuk <span style={{color: AMBER}}>syarikat untung besar.</span></p>
        </Rise>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

const LOAD = [
  {m: "JUN '25", v: 603},
  {m: "SEP '25", v: 710},
  {m: "DIS '25", v: 850},
  {m: "MAC '26", v: 1054},
  {m: "JUN '26", v: 1256},
];
const CH = {x: 70, y: 96, w: 780, h: 250, max: 1300, W: CW, H: 440};

/** 3, TNB data-centre load, five real points */
export const IgTarifpusatdata3: React.FC = () => {
  const pts = LOAD.map((p, i) => ({...p, x: CH.x + (i / (LOAD.length - 1)) * CH.w, y: CH.y + CH.h - (p.v / CH.max) * CH.h}));
  const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · BEBAN PUSAT DATA</Kick>
        <H2 lines={['Beban pusat data', 'lebih dua kali ganda', 'dalam setahun.']} size={66} />
        <Wipe at={0.3} dur={1.6} style={{marginTop: 24}}>
          <svg width={CH.W} height={CH.H} style={{display: 'block'}}>
            <line x1={CH.x - 30} y1={CH.y + CH.h} x2={CH.x + CH.w + 30} y2={CH.y + CH.h} stroke="#4A4A47" strokeWidth={3} />
            <polyline points={poly} fill="none" stroke={AMBER} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
            {pts.map((p, i) => (
              <g key={p.m}>
                <circle cx={p.x} cy={p.y} r={11} fill={AMBER} stroke="#050505" strokeWidth={4} />
                <text x={p.x} y={p.y - 24} textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'} dx={i === 0 ? -20 : i === 4 ? 20 : 0} fontFamily={SANS} fontWeight={800} fontSize={i === 0 || i === 4 ? 52 : 34} fill={i === 4 ? AMBER : C.ink}>{p.v.toLocaleString('en-US')}</text>
                <text x={p.x} y={CH.y + CH.h + 40} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.ink}>{p.m}</text>
              </g>
            ))}
          </svg>
        </Wipe>
        <Rise at={1.0} dy={14} style={{marginTop: 10}}>
          <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 600}}>Beban sebenar pusat data di grid TNB naik dari 603 MW ke <span style={{color: AMBER}}>1,256 MW.</span></p>
        </Rise>
        <Rise at={1.6} dy={8} style={{marginTop: 14}}>
          <Src>BEBAN SEBENAR (MW), SEMENANJUNG.<br />SUMBER: TNB, TAKLIMAT PENGANALIS 2QFY2026</Src>
        </Rise>
      </div>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

const STEP_W = 290;
const GAP = 25;
const BASE = 860;
type Step = {name: string; peak: string; off: string; top: number};
const STEPS: Step[] = [
  {name: 'VOLTAN TINGGI\nToU', peak: '44.52', off: '40.43', top: 590},
  {name: 'VOLTAN TINGGI\nULTRA', peak: '55.18', off: '51.09', top: 470},
];
const StepBox: React.FC<{s: Step; i: number; at: number}> = ({s, i, at}) => {
  const k = prog(useT(), at, at + 0.6, CAMERA);
  return (
    <div style={{position: 'absolute', left: i * (STEP_W + GAP), top: s.top - 0 + (1 - k) * 40, width: STEP_W, height: BASE - s.top - (1 - k) * 40, opacity: Math.min(1, k * 1.5), overflow: 'hidden', background: i ? AMBER : '#EDE7D3', borderRadius: '4px 4px 0 0', boxSizing: 'border-box', padding: '12px 16px', color: INK2}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, lineHeight: 1.15, whiteSpace: 'pre-line'}}>{s.name}</div>
      <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1}}>{s.peak}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26}}>PUNCAK</div>
      <div style={{marginTop: 4, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1}}>{s.off}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26}}>LUAR PUNCAK</div>
    </div>
  );
};

/** 4, the stairs (the save slide) */
export const IgTarifpusatdata4: React.FC = () => {
  const t = useT();
  const crops = prog(t, 1.8, 2.4);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · TANGGA TARIF</Kick>
        <H2 lines={['Tarif syarikat sekarang,', 'dan yang sedang dikaji.']} size={62} />
      </div>
      <div style={{position: 'absolute', left: P, top: 0, width: CW, height: 1350}}>
        <StepBox s={STEPS[0]} i={0} at={0.3} />
        <StepBox s={STEPS[1]} i={1} at={0.7} />
        <Stamp at={1.0} style={{position: 'absolute', left: STEP_W + GAP, top: 398, zIndex: 2}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, lineHeight: '32px', letterSpacing: 1, background: C.ink, color: C.bg, padding: '6px 14px', whiteSpace: 'pre-line'}}>{'PUSAT DATA\nDI SINI'}</div>
        </Stamp>
        <Stamp at={1.3} style={{position: 'absolute', left: 0, top: 520, zIndex: 2}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, background: C.bg, color: AMBER, border: `2px solid ${AMBER}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>+10.66 SEN</div>
        </Stamp>
        <Rise at={1.6} dy={20} style={{position: 'absolute', left: 2 * (STEP_W + GAP), top: 380, width: STEP_W, height: BASE - 380}}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `4px dashed ${C.ink}`, borderBottom: 'none', borderRadius: '4px 4px 0 0', padding: '16px 14px'}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, lineHeight: 1.25}}>IKUT UNTUNG?</div>
            <div style={{marginTop: 12, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1}}>Kadar belum ada.</div>
          </div>
        </Rise>
        <div style={{position: 'absolute', left: 0, top: BASE, width: CW, height: 3, background: '#4A4A47'}} />
        <Rise at={1.8} dy={8} style={{position: 'absolute', left: 0, top: BASE + 14, width: CW}}>
          <Src style={{color: C.ink}}>SEN SETIAP KWJ, CAJ TENAGA. CAJ LAIN SAMA.<br />+10.66 DIKIRA PAKSI.<br />ULTRA UNTUK PUSAT DATA: FADILLAH, THE STAR 21 OKT.<br />JADUAL TARIF SURUHANJAYA TENAGA.</Src>
        </Rise>
        <div style={{position: 'absolute', left: 0, top: 1050, width: 800, opacity: crops}}>
          {['st_hvtou_t.png', 'st_ultra_t.png'].map((f, i) => (
            <div key={f} style={{width: 800, height: 96, overflow: 'hidden', background: '#fff', borderRadius: 4, marginTop: i ? 10 : 0, boxShadow: '0 10px 24px rgba(0,0,0,.55)'}}>
              <Img src={staticFile(A + f)} style={{width: 800, height: 96, display: 'block'}} />
            </div>
          ))}
        </div>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

const CARDS: {k: string; v: React.ReactNode; s: string}[] = [
  {k: 'TARIF ASAS RUMAH', v: <>Kekal hingga <span style={{color: AMBER}}>31 Dis 2027.</span></>, s: 'SUMBER: JADUAL TARIF SURUHANJAYA TENAGA'},
  {k: 'CAJ AFA', v: <>Dikira semula <span style={{color: AMBER}}>setiap bulan.</span></>, s: 'SUMBER: TNB'},
  {k: 'PERLINDUNGAN BIL RUMAH', v: <>Had dinaikkan ke 800 kWj hingga <span style={{color: AMBER}}>31 Dis 2026.</span> Lanjut atau tidak, belum diputuskan.</>, s: 'SUMBER: FADILLAH YUSOF MELALUI FMT, 12 NOV'},
];

/** 5, household bills: three official status cards */
export const IgTarifpusatdata5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK} · BIL RUMAH</Kick>
      <H2 lines={['Bil rumah: apa', 'status sekarang?']} size={70} />
      <div style={{marginTop: 40}}>
        {CARDS.map((c, i) => (
          <Rise key={c.k} at={0.3 + i * 0.6} dy={16} style={{marginBottom: 24}}>
            <div style={{boxSizing: 'border-box', padding: '16px 24px', background: 'rgba(22,22,21,.94)', borderLeft: `6px solid ${i === 2 ? AMBER : '#8C8C88'}`}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: C.ink}}>{c.k}</div>
              <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.14}}>{c.v}</div>
              <Src style={{marginTop: 8}}>{c.s}</Src>
            </div>
          </Rise>
        ))}
      </div>
    </div>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

/** 6, close: what PM said, what is unknown, the question */
export const IgTarifpusatdata6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>{KICK} · SOALAN UNTUK ANDA</Kick>
        <Rise at={0.2} dy={14} style={{marginTop: 24}}>
          <Chip filled>KATA PM</Chip>
          <p style={{margin: '10px 0 0', fontSize: 34, lineHeight: 1.28, fontWeight: 600}}>Kerajaan sedang kaji tarif berperingkat untuk syarikat untung besar. Keutamaan: tarif rumah tidak dinaikkan.</p>
          <Src style={{marginTop: 6}}>SUMBER: THE STAR, 1 DIS</Src>
        </Rise>
        <Rise at={0.7} dy={14} style={{marginTop: 24}}>
          <Chip dashed>BELUM DIKETAHUI</Chip>
          <p style={{margin: '10px 0 0', fontSize: 34, lineHeight: 1.28, color: C.mid}}>Kadar baharu, tarikh mula, syarikat mana.</p>
        </Rise>
        <div style={{marginTop: 36, fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.02, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>Siapa patut</span> bayar tarif</div>
          <div>lebih: syarikat untung</div>
          <div>besar atau pengguna</div>
          <div>elektrik besar?</div>
        </div>
        <Stamp at={1.4} style={{marginTop: 34, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 42, padding: '18px 36px'}}>Follow @paksinews</div>
        </Stamp>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 48, opacity: prog(t, 1.8, 2.3)}}>PAUTAN PENUH DALAM KOMEN PERTAMA</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IG_TARIFPUSATDATA = [IgTarifpusatdata1, IgTarifpusatdata2, IgTarifpusatdata3, IgTarifpusatdata4, IgTarifpusatdata5, IgTarifpusatdata6];
