import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';
import {CloseSlide} from './parts';
import {ANWAR, ASK, COVER, HOOK, LEDGER, MONEY, UNSAID} from '../gstzahid/data';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 15, 14, 16, 18, 10, 8];

// IG carousel, FOKUS "Zahid: BN terus kembalikan GST jika menang" (23 Nov 2026). Every string comes from films/gstzahid/data.ts.
// Never "janji", "jawab", "balas", "SST kutip lebih", "syarat RM4,000". One portrait only (Anwar, slide 3). 2027 bar is outline only (projection).
const TOTAL = 7;
const P = IG.pad;
const KICK = 'GST, ZAHID 22 NOV';
const ANWAR_PHOTO = 'FOTO: SEKRETARIAT KABINET RI (CC BY 4.0)';

const hl = (text: string, hot: string[]) =>
  text.split(' ').map((w, i, a) => (
    <span key={i} style={hot.includes(w) ? {color: AMBER} : undefined}>{w}{i < a.length - 1 ? ' ' : ''}</span>
  ));

/** 1, cover: Sinar event photo, headline static from frame 0 */
export const IgGstZahid1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('gstfokus/sinar_photo.jpg')} style={{width: 1080, height: 600, objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${1.04 + 0.08 * drift}) translateX(${-14 * drift}px)`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Pengguna</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Zahid: BN terus</div>
          <div>kembalikan <span style={{color: AMBER}}>{COVER.hotWord}</span></div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>{COVER.sub}</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 1.6, 2.2)}}>{COVER.credit}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, the quote as the headline, then the Sinar Harian plate */
export const IgGstZahid2: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.06, letterSpacing: -1.5, wordSpacing: '0.06em'}}>{hl(HOOK.quote, HOOK.hot)}</div>
        <Src style={{marginTop: 28}}>{HOOK.kicker}</Src>
        <Rise at={0.8} dy={20} style={{marginTop: 40}}>
          <div style={{fontSize: 42, lineHeight: 1.28, fontWeight: 700, color: AMBER}}>{HOOK.under}</div>
        </Rise>
        <Wipe at={1.5} dur={0.9} style={{marginTop: 50}}>
          <div style={{background: '#FFFFFF', padding: '10px 14px', display: 'inline-block'}}>
            <Img src={staticFile('gstfokus/sinar_head2.png')} style={{width: 640, display: 'block', aspectRatio: String(770 / 210)}} />
          </div>
        </Wipe>
        <Src style={{marginTop: 12, opacity: prog(t, 2.0, 2.5)}}>{HOOK.plateCredit}</Src>
      </div>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, Anwar in the Dewan Rakyat: two quotes, no date, Hansard crop */
export const IgGstZahid3: React.FC = () => {
  const t = useT();
  const pk = prog(t, 0.3, 1.0, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>GST, ANWAR 12 NOV</Kick>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
          <H2 lines={['“Saya', <span key="b"><span style={{color: AMBER}}>berkeras</span> tak</span>, 'mahu GST.”']} size={72} />
          <div style={{width: 230, height: 280, overflow: 'hidden', marginTop: 28, opacity: pk, flex: '0 0 230px'}}>
            <Img src={staticFile('shared/assets/anwar_2025-10_asean_ccby.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '46% 30%', filter: 'grayscale(1)'}} />
          </div>
        </div>
        <Src style={{marginTop: 6}}>{ANWAR.kicker}</Src>
        <Rise at={0.9} dy={18} style={{marginTop: 34}}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 500}}>{ANWAR.q2}</p>
        </Rise>
        <Rise at={1.5} dy={14} style={{marginTop: 26}}>
          <div style={{fontSize: 42, fontWeight: 800, color: AMBER, lineHeight: 1.2}}>{ANWAR.under}</div>
        </Rise>
        <Wipe at={1.9} dur={0.7} style={{marginTop: 34}}>
          <div style={{background: '#FFFFFF', width: 740, padding: '6px 10px', boxSizing: 'border-box', borderLeft: `6px solid ${AMBER}`}}>
            <Img src={staticFile('gstfokus/hansard_tight.png')} style={{width: 714, height: 110, objectFit: 'contain', display: 'block'}} />
          </div>
        </Wipe>
        <Src style={{marginTop: 10, opacity: prog(t, 2.2, 2.6)}}>{ANWAR.chip}. {ANWAR_PHOTO}</Src>
      </div>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

/** 4, GST dulu vs SST sekarang: one 0% row for both */
export const IgGstZahid4: React.FC = () => {
  const t = useT();
  const col = (at: number, head: string, sub: string | null, body: React.ReactNode, accent: boolean) => (
    <Rise at={at} dy={22} style={{flex: 1}}>
      <div style={{borderTop: `4px solid ${accent ? AMBER : C.ink}`, paddingTop: 14}}>
        <div style={{fontFamily: MONO, fontSize: 28, color: accent ? AMBER : C.ink, letterSpacing: 1}}>{head}</div>
        {sub ? <Src>{sub}</Src> : <div style={{height: 38}} />}
        <div style={{marginTop: 10}}>{body}</div>
      </div>
    </Rise>
  );
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>GST, KADAR DAN BARANG ASAS</Kick>
        <H2 lines={['GST dulu,', 'SST sekarang.']} />
        <div style={{display: 'flex', gap: 40, marginTop: 36}}>
          {col(0.3, LEDGER.gstHead, LEDGER.gstSub, <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -4, color: C.ink}}>{LEDGER.gstRate}</div>, false)}
          {col(0.8, LEDGER.sstHead, null, <p style={{margin: 0, fontSize: 36, lineHeight: 1.28, fontWeight: 600}}>{LEDGER.sstRate}</p>, false)}
        </div>
        <Rise at={1.3} dy={16} style={{marginTop: 36}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, letterSpacing: 1}}>{LEDGER.basicLabel}</div>
          <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.2, marginTop: 8}}>{LEDGER.basic}</div>
        </Rise>
        <Wipe at={1.8} dur={0.6} style={{marginTop: 26}}>
          <div style={{background: '#FFFFFF', width: 920, height: 84, overflow: 'hidden'}}>
            <Img src={staticFile('gstfokus/mof_0pct.png')} style={{width: 920, display: 'block', marginTop: -6}} />
          </div>
        </Wipe>
        <Src style={{marginTop: 10, opacity: prog(t, 2.2, 2.6)}}>{LEDGER.mofChip}</Src>
        <Rise at={2.3} dy={12} style={{marginTop: 22}}>
          <div style={{fontSize: 40, fontWeight: 800, color: AMBER, lineHeight: 1.2}}>{LEDGER.note}</div>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, kutipan: three bars; the 2027 bar is outline only */
export const IgGstZahid5: React.FC = () => {
  const t = useT();
  const W = 920;
  const max = 73.3;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>GST, KUTIPAN SETIAP CUKAI</Kick>
        <H2 lines={['Kutipan setiap', 'cukai.']} size={70} />
        <Src style={{marginTop: 22}}>{MONEY.axis}</Src>
        <div style={{marginTop: 8}}>
          {MONEY.bars.map((b, i) => {
            const at = 0.4 + i * 0.6;
            const k = prog(t, at, at + 0.7, CAMERA);
            const proj = i === 2;
            const w = (b.m / max) * W;
            return (
              <div key={b.n} style={{marginBottom: 22}}>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
                  <span style={{fontFamily: MONO, fontSize: 28, color: IG.mid}}>{b.n}</span>
                  <span style={{fontSize: 36, fontWeight: 800}}>{b.v}</span>
                </div>
                <div style={{width: w, height: 44, marginTop: 6, boxSizing: 'border-box', transformOrigin: 'left', transform: `scaleX(${k})`, ...(proj ? {border: '3px dashed #E8E2D0'} : {background: '#E8E2D0'})}} />
              </div>
            );
          })}
        </div>
        <Src style={{opacity: prog(t, 2.1, 2.5)}}>{MONEY.plateChip}</Src>
        <Rise at={2.2} dy={14} style={{marginTop: 22}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.28, fontWeight: 600}}>{MONEY.l1}</p>
          <Src>{MONEY.c1}</Src>
        </Rise>
        <Rise at={2.5} dy={14} style={{marginTop: 20}}>
          <p style={{margin: 0, fontSize: 34, lineHeight: 1.28, fontWeight: 600}}>{MONEY.l2}</p>
          <Src>{MONEY.c2}</Src>
        </Rise>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, the save slide */
export const IgGstZahid6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>GST, {UNSAID.kicker}</Kick>
        <H2 lines={['Yang belum', 'diumum.']} size={88} />
        <div style={{marginTop: 54}}>
          {UNSAID.lines.map((l, i) => (
            <Rise key={l} at={0.4 + i * 0.5} dy={20} style={{marginBottom: 34}}>
              <div style={{borderLeft: `8px solid ${i === 0 ? AMBER : C.ink}`, background: '#121211', padding: '24px 34px', fontSize: 42, lineHeight: 1.26, fontWeight: 700}}>
                {i < 2 ? hl(l, [UNSAID.hot]) : l}
              </div>
            </Rise>
          ))}
        </div>
        <Rise at={2.0} dy={14} style={{marginTop: 10}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan slaid ini.
          </div>
        </Rise>
        <Src style={{marginTop: 20, opacity: prog(t, 2.3, 2.6)}}>{ASK.premise}</Src>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgGstZahid7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="GST, SOALAN UNTUK ANDA" size={80}
    lines={[<span key="a"><span style={{color: AMBER}}>Bila</span> patut BN</span>, 'umum kadar GST', 'yang dicadangkan?']}
    sources="SUMBER: SINAR HARIAN, PENYATA RASMI DEWAN RAKYAT, KEMENTERIAN KEWANGAN, IMF."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_GSTZAHID = [IgGstZahid1, IgGstZahid2, IgGstZahid3, IgGstZahid4, IgGstZahid5, IgGstZahid6, IgGstZahid7];
