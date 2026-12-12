import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Stamp, useT} from './kit';
import {APPS, ASK, BOARD, COVER, LAW, MENTAL, REG, SRC, VOICES} from '../tahun1/data';

/** seconds per slide: words / 3 w/s. Slide 6 carries three phases (voices, PM, question), so it runs longer. */
export const DUR = [8, 12, 9, 11, 10, 22];

// IG carousel, FOKUS "Tahun 1 pada umur 6" (27 Nov 2026). All wording comes from ../tahun1/data so film and carousel agree.
const TOTAL = 6;
const P = IG.pad;
const W = IG.w - 2 * P;
const KICK = 'TAHUN 1 PADA UMUR 6';

/** SUMBER chip, mono 22 px; dashed = our own sum or check */
const Chip: React.FC<{children: React.ReactNode; at: number; calc?: boolean; style?: React.CSSProperties}> = ({children, at, calc, style}) => {
  const o = prog(useT(), at, at + 0.5, ARRIVE);
  return (
    <div style={{opacity: o, transform: `translateY(${(1 - o) * 8}px)`, ...style}}>
      <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '30px', letterSpacing: 1.2, color: '#d6d3ca', background: calc ? 'transparent' : 'rgba(22,22,21,0.94)', border: calc ? '2px dashed #8C8C88' : `2px solid ${C.dim}`, padding: '3px 12px'}}>{children}</span>
    </div>
  );
};

const Text: React.FC<{at: number; size?: number; weight?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at, size = 42, weight = 600, color = C.ink, children, style}) => (
  <Rise at={at} dy={20}>
    <p style={{margin: 0, fontFamily: SANS, fontSize: size, fontWeight: weight, lineHeight: 1.26, color, ...style}}>{children}</p>
  </Rise>
);

/** 1 · cover */
export const IgTahun11: React.FC = () => {
  const t = useT();
  const plate = prog(t, 0.6, 1.4, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{COVER.kicker}</Kick>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.02, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>TAHUN 1 PADA</div>
          <div>UMUR 6</div>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 290, lineHeight: 0.95, letterSpacing: -8, color: AMBER, marginTop: 6}}>{COVER.big}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.05, letterSpacing: -1, marginTop: 6}}>{COVER.line}</div>
        <Text at={0.5} size={40} weight={500} style={{marginTop: 14}}>2027 dan 2028 masih pilihan.</Text>
        <Chip at={0.9} style={{marginTop: 18}}>{SRC.azam}</Chip>
        <div style={{marginTop: 24, width: 840, height: 840 / (2120 / 620), overflow: 'hidden', border: `2px solid ${C.dim}`, clipPath: `inset(0 ${(1 - plate) * 100}% 0 0)`}}>
          <Img src={staticFile('tahun1/fmt_24nov_head.png')} style={{width: 840, display: 'block'}} />
        </div>
        <Chip at={1.4} style={{marginTop: 12}}>TANGKAPAN SKRIN: FMT, 24 NOV</Chip>
      </div>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const COLS = [170, 375, 375];
const tone = (k: string): string => (k === 'wajib' ? AMBER : k === 'opt' ? C.ink : '#B8B8B2');

/** 2 · birth-year lookup board */
export const IgTahun12: React.FC = () => {
  const t = useT();
  const focus = prog(t, 5.0, 5.8, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{KICK}</Kick>
        <H2 lines={[BOARD.title]} size={62} />
        <div style={{marginTop: 30}}>
          <div style={{display: 'flex', fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: IG.mid, paddingBottom: 10}}>
            {BOARD.heads.map((h, i) => <div key={h} style={{width: COLS[i]}}>{h}</div>)}
          </div>
          {BOARD.rows.map((r, ri) => {
            const isFocus = ri === BOARD.focus;
            const dim = ri === 1 ? 1 : 1 - 0.7 * focus;
            return (
              <div key={r.born} style={{display: 'flex', alignItems: 'center', height: 178, borderTop: `2px solid ${isFocus && focus > 0.5 ? AMBER : C.line}`, opacity: dim, background: isFocus ? `rgba(255,176,0,${0.1 * focus})` : 'none'}}>
                <div style={{width: COLS[0], opacity: prog(t, 0.3, 0.8), fontFamily: SANS, fontWeight: 800, fontSize: 56, color: isFocus && focus > 0.5 ? AMBER : C.ink}}>{r.born}</div>
                {[r.six, r.seven].map((c, ci) => {
                  const at = 0.9 + ri * 1.1 + ci * 0.45;
                  const o = prog(t, at, at + 0.5, ARRIVE);
                  const wajib = c.tone === 'wajib';
                  return (
                    <div key={ci} style={{width: COLS[ci + 1], opacity: o, transform: `translateY(${(1 - o) * 14}px)`, paddingRight: 14}}>
                      {c.tone === 'none' ? <div style={{fontFamily: MONO, fontSize: 34, color: IG.mid}}>–</div> : (
                        <>
                          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1, color: wajib ? AMBER : C.ink}}>{c.year}</div>
                          {wajib ? (
                            <div style={{display: 'inline-block', marginTop: 8, border: `2px solid ${AMBER}`, padding: '2px 10px', fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: AMBER}}>{c.note}</div>
                          ) : <div style={{marginTop: 8, fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: tone(c.tone)}}>{c.note}</div>}
                          {c.sub ? <div style={{marginTop: 4, fontFamily: MONO, fontSize: 22, lineHeight: 1.2, color: IG.mid}}>{c.sub}</div> : null}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div style={{borderTop: `2px solid ${C.line}`}} />
        </div>
        <Text at={5.8} size={34} weight={500} color="#d6d3ca" style={{marginTop: 22}}>{BOARD.rule}</Text>
        <Text at={6.8} size={38} weight={700} color={AMBER} style={{marginTop: 12}}>{BOARD.hold}</Text>
        <Chip at={2.4} style={{marginTop: 22}}>{SRC.azamAges}</Chip>
        <Chip at={2.8} calc style={{marginTop: 8}}>{SRC.born}</Chip>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3 · pendaftaran */
export const IgTahun13: React.FC = () => {
  const rows: {at: number; text: string; src: string; calc?: boolean}[] = [
    {at: 0.4, text: REG.line1, src: SRC.check, calc: true},
    {at: 2.2, text: REG.line2, src: SRC.reg},
    {at: 4.0, text: REG.line3, src: SRC.test},
  ];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{REG.kicker}</Kick>
        <H2 lines={['Sesi 2027 dan 2028.']} size={72} />
        <div style={{marginTop: 50}}>
          {rows.map((r, i) => (
            <div key={i} style={{marginBottom: 46, paddingLeft: 26, borderLeft: `4px solid ${AMBER}`}}>
              <Slide at={r.at}><p style={{margin: 0, fontFamily: SANS, fontSize: 44, fontWeight: 700, lineHeight: 1.24}}>{r.text}</p></Slide>
              <Chip at={r.at + 0.5} calc={r.calc} style={{marginTop: 14}}>{r.src}</Chip>
            </div>
          ))}
        </div>
      </div>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4 · belum diputuskan */
export const IgTahun14: React.FC = () => {
  const t = useT();
  const plate = prog(t, 2.0, 2.8, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{LAW.kicker}</Kick>
        <H2 lines={['Tapi ini belum', 'jadi undang-undang.']} size={70} />
        <Text at={0.5} size={38} weight={500} style={{marginTop: 20}}>{LAW.line2}</Text>
        <Chip at={0.9} style={{marginTop: 14}}>{SRC.azamAct}</Chip>
        <div style={{marginTop: 26, width: W, height: W / LAW.ratio, overflow: 'hidden', border: `2px solid ${C.dim}`, clipPath: `inset(0 ${(1 - plate) * 100}% 0 0)`}}>
          <Img src={staticFile(LAW.plate)} style={{width: W, display: 'block'}} />
        </div>
        <Chip at={2.6} style={{marginTop: 10}}>{LAW.plateSrc}</Chip>
        <Rise at={3.6} dy={18} style={{marginTop: 28}}>
          <div style={{display: 'flex', gap: 28, alignItems: 'flex-start'}}>
            <div style={{flex: '0 0 170px'}}>
              <Img src={staticFile(LAW.photo)} style={{width: 170, height: 170, objectFit: 'cover', objectPosition: 'center top', display: 'block', border: `2px solid ${C.dim}`}} />
              <div style={{fontFamily: MONO, fontSize: 22, color: IG.mid, marginTop: 6}}>{LAW.photoSrc.replace('FOTO: ', 'FOTO ')}</div>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: AMBER, marginBottom: 8}}>{LAW.who}</div>
              <p style={{margin: 0, fontFamily: SANS, fontSize: 34, fontWeight: 600, lineHeight: 1.25}}>{LAW.line3}</p>
            </div>
          </div>
        </Rise>
        <Chip at={4.4} style={{marginTop: 14}}>{SRC.wong}</Chip>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5 · numbers: outline bar 400,000, amber fill to 73,498 */
export const IgTahun15: React.FC = () => {
  const t = useT();
  const fill = prog(t, 1.4, 2.6, CAMERA);
  const share = APPS.n / APPS.of;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{APPS.kicker}</Kick>
        <Text at={0.2} size={46} weight={700} style={{marginTop: 24}}>{APPS.line1}</Text>
        <Chip at={0.6} style={{marginTop: 16}}>{SRC.azamApps}</Chip>
        <div style={{marginTop: 90, position: 'relative', height: 160, border: `3px solid ${C.ink}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${share * 100 * fill}%`, background: AMBER}} />
          <div style={{position: 'absolute', left: `calc(${share * 100}% + 20px)`, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 56, color: AMBER, opacity: prog(t, 2.4, 3.0)}}>18%</div>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, fontFamily: MONO, fontSize: 28, opacity: prog(t, 2.2, 2.8)}}>
          <span style={{color: AMBER}}>73,498</span>
          <span style={{color: '#d6d3ca'}}>400,000</span>
        </div>
        <Text at={3.4} size={42} weight={600} style={{marginTop: 70}}>{APPS.line2}</Text>
        <Chip at={3.8} style={{marginTop: 10}}>{SRC.fmtJun}</Chip>
        <Text at={4.6} size={44} weight={800} color={AMBER} style={{marginTop: 28}}>{APPS.line3}</Text>
        <Chip at={5.4} calc style={{marginTop: 10}}>{SRC.calc}</Chip>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** crossfade helper: visible between a and b seconds */
const Phase: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const t = useT();
  const o = prog(t, a, a + 0.5, ARRIVE) * (1 - prog(t, b - 0.5, b, ARRIVE));
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, top: 0, opacity: o}}>{children}</div>;
};

/** 6 · voices, PM, question */
export const IgTahun16: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Phase a={0} b={10}>
        <Kick>{VOICES.kicker}</Kick>
        <div style={{marginTop: 40}}>
          {VOICES.cards.map((c, i) => (
            <Rise key={c.who} at={0.3 + i * 3.2} dy={20} style={{marginBottom: 40}}>
              <div style={{display: 'flex', gap: 28, alignItems: 'flex-start'}}>
                <Img src={staticFile(c.photo)} style={{width: 160, height: 160, objectFit: 'cover', objectPosition: 'center top', flex: '0 0 160px', border: `2px solid ${C.dim}`}} />
                <div style={{flex: 1}}>
                  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: AMBER, marginBottom: 8}}>{c.who}</div>
                  <p style={{margin: 0, fontFamily: SANS, fontSize: 36, fontWeight: 600, lineHeight: 1.25}}>{c.text}</p>
                </div>
              </div>
              <Chip at={0.8 + i * 3.2} style={{marginTop: 12}}>{c.src}</Chip>
            </Rise>
          ))}
        </div>
      </Phase>
      <Phase a={10} b={18}>
        <Kick>{MENTAL.kicker}</Kick>
        <Text at={10.4} size={46} weight={700} style={{marginTop: 40}}>{MENTAL.line1}</Text>
        <Chip at={10.9} style={{marginTop: 16}}>{SRC.pm}</Chip>
        <Text at={14} size={44} weight={800} color={AMBER} style={{marginTop: 50}}>{MENTAL.line2}</Text>
      </Phase>
      <Phase a={18} b={22.1}>
        <Kick>Soalan untuk anda</Kick>
        <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.02, letterSpacing: -2, wordSpacing: '0.08em'}}>{ASK.line}</div>
        <Stamp at={19.4} style={{marginTop: 44, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 44, padding: '22px 40px'}}>Follow @paksinews</div>
        </Stamp>
      </Phase>
    </div>
    <Chrome n={6} total={TOTAL} swipe={false} />
  </Page>
);

export const IG_TAHUN1 = [IgTahun11, IgTahun12, IgTahun13, IgTahun14, IgTahun15, IgTahun16];
