import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {AGAIN, ASK, BELUM, DISCLOSE, DRUG, EXAMPLE, GATES, HOOK, RULER, SRC, STATUS} from '../rekodjenayah/data';

/** seconds per slide: words / 3 per second, rounded up, min 8 */
export const DUR = [14, 17, 17, 27, 15, 21, 23];

// IG carousel, FOKUS "Rekod jenayah pertama boleh luput" (1 Dis 2026). Every string comes from films/rekodjenayah/data.ts.
// It is a bill (RUU), not law: the BELUM chip is on slide 1, and every claim carries its SUMBER line.
const TOTAL = 7;
const P = IG.pad;
const A = 'rekodjenayah/';
const FROM_RUU = 'RUU D.R. 27/2026';

const SeriesTag: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <div style={{position: 'absolute', right: P, top: 360, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
      <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
      <div style={{fontFamily: MONO, fontSize: 26}}>#UNDANGUNDANG</div>
    </div>
  );
};

const Num: React.FC<{n: number}> = ({n}) => (
  <div style={{flex: '0 0 64px', width: 64, height: 64, background: AMBER, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
);

const Chip: React.FC<{children: React.ReactNode; filled?: boolean; dashed?: boolean}> = ({children, filled, dashed}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, fontWeight: 500, letterSpacing: 1, padding: '6px 14px', ...(filled ? {background: AMBER, color: C.bg} : dashed ? {border: `2px dashed ${C.ink}`, color: C.ink} : {border: `2px solid ${AMBER}`, color: AMBER})}}>{children}</span>
);

/** 1, cover: real bill title page drifting; headline static from frame 0 */
export const IgRekodjenayah1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 520, overflow: 'hidden'}}>
        <Img src={staticFile(A + 'bill_p1.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, transform: `translateY(${-430 - 40 * drift}px)`, filter: 'grayscale(1) brightness(.7)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.97) 0%,rgba(5,5,5,.7) 14%,rgba(5,5,5,0) 34%,rgba(5,5,5,0) 80%,#050505 100%)'}} />
      </div>
      <SeriesTag />
      <div style={{position: 'absolute', left: P, right: P, top: 540}}>
        <Kick>RUU PINDAAN 2026 · DEWAN RAKYAT, 1 DIS</Kick>
        <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 800, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 76}}>Rekod jenayah boleh</div>
          <div style={{fontSize: 76}}>luput selepas</div>
          <div style={{fontSize: 150, color: AMBER, letterSpacing: -5}}>2 TAHUN</div>
        </div>
        <div style={{marginTop: 20}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.24, fontWeight: 600}}>{HOOK.line}</p>
          <p style={{margin: '12px 0 0', fontSize: 30, lineHeight: 1.3, color: C.mid}}>Untuk penjara 3 tahun ke bawah. Tempoh lain di slide 4.</p>
        </div>
        <div style={{marginTop: 26}}><Chip>{BELUM}</Chip></div>
      </div>
      <div style={{position: 'absolute', right: P, bottom: 56, fontFamily: MONO, fontSize: 26, color: AMBER, zIndex: 5, opacity: prog(t, 2.6, 3.2)}}>Swipe</div>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const KICK2 = 'REKOD JENAYAH · SIAPA LAYAK';
/** 2, two gates + exclusions */
export const IgRekodjenayah2: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>{KICK2}</Kick>
      <H2 lines={['Dua syarat untuk layak.']} size={70} />
      <div style={{marginTop: 46}}>
        {[GATES.row1, GATES.row2].map((r, i) => (
          <Rise key={i} at={0.3 + i * 0.5} dy={16} style={{marginBottom: 44}}>
            <div style={{display: 'flex', gap: 24, alignItems: 'flex-start'}}>
              <Num n={i + 1} />
              <p style={{margin: 0, fontSize: 44, lineHeight: 1.25, fontWeight: 600}}>{r}</p>
            </div>
          </Rise>
        ))}
      </div>
      <Rise at={1.3} dy={14} style={{marginTop: 26}}>
        <p style={{margin: '0 0 18px', fontSize: 34, lineHeight: 1.3, color: C.mid}}>{GATES.lead}</p>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px 14px'}}>
          {GATES.chips.map((c) => <Chip key={c} dashed>{c}</Chip>)}
        </div>
      </Rise>
      <Rise at={2.0} dy={8} style={{marginTop: 40}}>
        <Src>SUMBER: {FROM_RUU}, S.13A(2), JADUAL KEEMPAT</Src>
      </Rise>
    </div>
    <Chrome n={2} total={TOTAL} swipe={false} />
  </Page>
);

/** 3, drugs: use may qualify, trafficking never; the 2.6 million register */
export const IgRekodjenayah3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>REKOD JENAYAH · KES DADAH</Kick>
      <H2 lines={['Guna dadah boleh layak.', 'Edar dadah tidak.']} size={76} />
      <div style={{marginTop: 40}}>
        <Rise at={0.3} dy={16}>
          <Chip filled>BOLEH LAYAK</Chip>
          <p style={{margin: '12px 0 0', fontSize: 42, lineHeight: 1.25, fontWeight: 600}}>{DRUG.use}</p>
        </Rise>
        <Rise at={0.8} dy={16} style={{marginTop: 28}}>
          <Chip dashed>TIDAK BOLEH LUPUT</Chip>
          <p style={{margin: '12px 0 0', fontSize: 42, lineHeight: 1.25, fontWeight: 600}}>{DRUG.trade}</p>
        </Rise>
        <Rise at={1.1} dy={8} style={{marginTop: 12}}><Src>{SRC.drugUse}</Src></Rise>
      </div>
      <div style={{height: 2, background: C.line, margin: '44px 0 32px'}} />
      <Rise at={1.5} dy={20}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -4, color: AMBER}}>{DRUG.count.toLocaleString('en-US')}</div>
        <p style={{margin: '8px 0 0', fontSize: 36, lineHeight: 1.26, fontWeight: 500}}>{DRUG.countLine}</p>
        <Src style={{marginTop: 10}}>{SRC.kdn}</Src>
      </Rise>
    </div>
    <Chrome n={3} total={TOTAL} swipe={false} />
  </Page>
);

const BAR_MAX = 270;
const Wait: React.FC<{label: string; n: number | string; years?: number; at: number; tail?: string}> = ({label, n, years, at, tail}) => (
  <Rise at={at} dy={14}>
    <div style={{padding: '18px 0', borderTop: `2px solid ${C.line}`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{flex: '0 0 450px', fontSize: 34, lineHeight: 1.15, fontWeight: 600}}>{label}</div>
        <div style={{flex: '0 0 ' + BAR_MAX + 'px', height: 40}}>
          {years ? <div style={{width: (years / 8) * BAR_MAX, height: 40, background: AMBER}} /> : null}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1, color: AMBER, whiteSpace: 'nowrap'}}>{n}</div>
      </div>
      {tail ? <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginTop: 6}}>{tail}</div> : null}
    </div>
  </Rise>
);

/** 4, the slide to save: how long to wait */
export const IgRekodjenayah4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>REKOD JENAYAH · BERAPA LAMA MENUNGGU</Kick>
      <H2 lines={['Simpan: berapa lama menunggu']} size={58} />
      <div style={{marginTop: 22, fontFamily: MONO, fontSize: 26, color: IG.mid, display: 'flex', justifyContent: 'space-between'}}>
        <span>{RULER.head[0]}</span><span>{RULER.head[1]} (TAHUN)</span>
      </div>
      <div style={{marginTop: 8}}>
        <Wait label={RULER.bands[0].who} n={2} years={2} at={0.3} />
        <Wait label={RULER.bands[1].who} n={4} years={4} at={0.6} />
        <Wait label={RULER.bands[2].who} n={8} years={8} at={0.9} />
        <Wait label={RULER.bands[3].who} n="2/4/8" at={1.2} tail="HINGGA RM100 RIBU: 2 · HINGGA RM500 RIBU: 4 · HINGGA RM1 JUTA: 8" />
        <Wait label={RULER.bands[4].who} n={1} years={1} at={1.5} tail={RULER.bands[4].tail} />
        <div style={{height: 2, background: C.line}} />
      </div>
      <Rise at={1.9} dy={14} style={{marginTop: 34}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.26, fontWeight: 700}}>{RULER.start}</p>
      </Rise>
      <Rise at={1.9} dy={10} style={{marginTop: 18}}>
        <p style={{margin: 0, fontSize: 32, lineHeight: 1.26, color: IG.mid}}>{RULER.none}</p>
        <Src style={{marginTop: 8}}>SUMBER: {FROM_RUU}, S.13A(3) DAN (4)</Src>
      </Rise>
    </div>
    <Chrome n={4} total={TOTAL} swipe={false} />
  </Page>
);

/** 5, what "luput" means: card marked LUPUT, but the record stays */
export const IgRekodjenayah5: React.FC = () => {
  const t = useT();
  const k = prog(t, 1.0, 1.45, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>REKOD JENAYAH · MAKSUD LUPUT</Kick>
        <H2 lines={['Luput bukan', 'dipadam.']} size={76} />
        <Rise at={0.3} dy={20} style={{marginTop: 34}}>
          <div style={{position: 'relative', background: '#121211', border: `2px solid ${C.line}`, borderLeft: `8px solid ${AMBER}`, padding: '26px 34px 30px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 26, color: IG.mid}}>
              <span>{EXAMPLE.drawer} PENJENAYAH · KAD</span><span style={{color: AMBER}}>{EXAMPLE.tag}</span>
            </div>
            <div style={{marginTop: 22}}>
              {EXAMPLE.rows.map(([a, b]) => (
                <div key={a} style={{display: 'flex', gap: 24, alignItems: 'baseline', marginBottom: 12}}>
                  <span style={{flex: '0 0 190px', fontFamily: MONO, fontSize: 26, color: IG.mid}}>{a}</span>
                  <span style={{fontSize: 40, fontWeight: 700}}>{b}</span>
                </div>
              ))}
            </div>
            <div style={{marginTop: 48, height: 120}}>
              <div style={{display: 'inline-block', opacity: prog(t, 1.0, 1.1), transform: `rotate(-6deg) scale(${1.4 - 0.4 * k})`, transformOrigin: 'left center', border: `6px solid ${AMBER}`, color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 80, letterSpacing: 4, padding: '0 22px', lineHeight: 1.2}}>LUPUT</div>
            </div>
          </div>
        </Rise>
        <Rise at={1.7} dy={16} style={{marginTop: 38}}>
          <p style={{margin: 0, fontSize: 44, lineHeight: 1.22, fontWeight: 700}}>{EXAMPLE.line1}</p>
          <p style={{margin: '22px 0 0', fontSize: 44, lineHeight: 1.22, fontWeight: 700, color: AMBER}}>{EXAMPLE.line2}</p>
          <Src style={{marginTop: 12}}>SUMBER: {FROM_RUU}, S.13B(1), (2) DAN (4)</Src>
        </Rise>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 6, who must you tell, and when the record comes back */
export const IgRekodjenayah6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>REKOD JENAYAH · PERLU BERITAHU?</Kick>
      <H2 lines={['Perlu beritahu majikan?']} size={66} />
      <Rise at={0.2} dy={14} style={{marginTop: 20}}>
        <p style={{margin: 0, fontSize: 34, lineHeight: 1.28, color: C.mid}}>{DISCLOSE.lead}</p>
      </Rise>
      <div style={{marginTop: 18}}>
        {DISCLOSE.items.map((it, i) => (
          <Rise key={i} at={0.5 + i * 0.4} dy={14} style={{marginBottom: 24}}>
            <div style={{display: 'flex', gap: 22, alignItems: 'flex-start'}}>
              <Num n={i + 1} />
              <p style={{margin: 0, fontSize: 38, lineHeight: 1.24, fontWeight: 600}}>{it}</p>
            </div>
          </Rise>
        ))}
        <Rise at={1.7} dy={8}><Src>SUMBER: {FROM_RUU}, S.13B(3)</Src></Rise>
      </div>
      <div style={{height: 2, background: C.line, margin: '40px 0 30px'}} />
      <Rise at={2.0} dy={14}>
        <div style={{marginBottom: 12}}><Chip filled>{AGAIN.stamp}</Chip></div>
        <p style={{margin: 0, fontSize: 40, lineHeight: 1.26, fontWeight: 600}}>{AGAIN.line1}</p>
        <p style={{margin: '10px 0 0', fontSize: 34, lineHeight: 1.26, color: C.mid}}>{AGAIN.line2}</p>
        <Src style={{marginTop: 8}}>{SRC.s13c}</Src>
      </Rise>
    </div>
    <Chrome n={6} total={TOTAL} swipe={false} />
  </Page>
);

/** 7, close: the minister's words, then the question */
export const IgRekodjenayah7: React.FC = () => {
  const t = useT();
  const [nm, post] = STATUS.who.split('\n');
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 180}}>
        <Kick>REKOD JENAYAH · SOALAN UNTUK ANDA</Kick>
        <Rise at={0.2} dy={14} style={{marginTop: 20}}>
          <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
            <div style={{flex: '0 0 170px', width: 170, height: 200, overflow: 'hidden', border: `2px solid ${C.line}`}}>
              <Img src={staticFile(STATUS.photo)} style={{width: 170, height: 200, objectFit: 'cover', objectPosition: 'center 20%', filter: 'grayscale(1)'}} />
            </div>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1}}>{nm}</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginTop: 6}}>{post}</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 6}}>Foto: The Star</div>
            </div>
          </div>
        </Rise>
        <Rise at={0.6} dy={14} style={{marginTop: 22}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: AMBER}}>{STATUS.quoteLabel}</div>
          <p style={{margin: '6px 0 0', fontSize: 34, lineHeight: 1.26, fontWeight: 600, fontStyle: 'italic'}}>{STATUS.quote}</p>
          <Src style={{marginTop: 6}}>{SRC.rtm}</Src>
        </Rise>
        <Rise at={1.1} dy={12} style={{marginTop: 18}}>
          <p style={{margin: 0, fontSize: 32, lineHeight: 1.26}}>{STATUS.line1}</p>
          <Src style={{marginTop: 4}}>SUMBER: RUU D.R. 27/2026, FASAL 1(2) DAN FASAL 4</Src>
          <p style={{margin: '10px 0 0', fontSize: 32, lineHeight: 1.26, color: C.mid}}>{ASK.premise}</p>
        </Rise>
        <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: 1.02, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>Siapa patut</span> tentukan</div>
          <div>kesalahan yang tak</div>
          <div>boleh luput?</div>
        </div>
        <Stamp at={1.6} style={{marginTop: 28, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 40, padding: '16px 34px'}}>Follow @paksinews</div>
        </Stamp>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 48, opacity: prog(t, 1.8, 2.3)}}>PAUTAN PENUH DALAM KOMEN PERTAMA</Src>
      <Chrome n={7} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IG_REKODJENAYAH = [IgRekodjenayah1, IgRekodjenayah2, IgRekodjenayah3, IgRekodjenayah4, IgRekodjenayah5, IgRekodjenayah6, IgRekodjenayah7];
