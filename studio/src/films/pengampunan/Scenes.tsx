import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {decode} from '../radar/ui';
import {BOARD, CLOSING, CREDITS_PHOTO, HANSARD, HOOK, LAW, NAMES, OUTLETS, RAIL, REACT, WHO} from './data';
import {Credit, Kicker, Loupe, PageStack, PaperPush, Portrait, Reveal, Say, Src, TEXT_W, rise, wordsK} from './ui';

type Win = {t: number; a: number; b: number};

/** Scene window: fully out in the last 0.25 s, fully in over the first 0.25 s of the next; never two scenes at once (the photo plate carries the gap). */
const win = (t: number, a: number, b: number, first = false): number => (first ? 1 : ARRIVE(prog(t, a, a + 0.25))) * (1 - LEAVE(prog(t, b - 0.25, b)));

const Plate: React.FC<{name: string; role?: string; sub?: string; top: number; left: number; w: number; o: number; size?: number}> = ({name, role, sub, top, left, w, o, size = 30}) => (
  <div style={{position: 'absolute', left, top, width: w, opacity: o, fontFamily: MONO, fontWeight: 500, letterSpacing: 2.5, color: C.ink}}>
    <div style={{fontSize: size, lineHeight: `${size + 10}px`, fontWeight: 800}}>{name}</div>
    {role ? <div style={{fontSize: 24, lineHeight: '34px', color: C.mid, marginTop: 4}}>{role}</div> : null}
    {sub ? <div style={{fontSize: 22, lineHeight: '30px', color: C.mid, marginTop: 12, letterSpacing: 1.2}}>{sub}</div> : null}
  </div>
);

export const HookScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b, true);
  if (o <= 0) return null;
  const k = prog(t, a, b, CAMERA);
  const pk = rise(t, a + 2.4, 0.8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 950}}>
        <Reveal text={HOOK.headline} k={wordsK(t, a + 0.2, HOOK.headline, 4)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: '104px', letterSpacing: -3.2, color: C.ink}} />
      </div>
      <Say text={HOOK.sub} top={690} k={wordsK(t, a + 1.8, HOOK.sub, 4)} size={46} weight={500} />
      <div style={{position: 'absolute', left: 64, top: 930, width: 850, height: 460, opacity: pk, transform: `translateY(${(1 - pk) * 30}px)`, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`, boxSizing: 'content-box'}}>
        <Img src={staticFile('pengampunan/najib.jpg')} style={{width: 850, height: 460, objectFit: 'cover', objectPosition: '50% 30%', filter: 'brightness(0.85)', transformOrigin: '55% 40%', transform: `translate(${-k * 18}px, 0) scale(${1.05 + 0.1 * k})`}} />
      </div>
      <div style={{position: 'absolute', left: 440, top: 1040, opacity: pk, transform: `translate(${(1 - pk) * 40}px, ${-k * 14}px)`}}>
        <PageStack k={k} w={330} labelSize={22} />
      </div>
      <Credit top={1450} o={pk} text={HOOK.credit} />
    </div>
  );
};

export const WhoScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  const k = prog(t, a, b, CAMERA);
  const pr = rise(t, a + 0.1, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={WHO.kicker} t={t} s={a - 0.05} />
      <Say text={WHO.line} top={330} k={wordsK(t, a, WHO.line, 3.6)} size={60} weight={700} width={920} />
      <Portrait file="pengampunan/pua.jpg" iw={200} ih={266} w={380} h={470} fx={0.55} fy={0.34} z={1.0} o={pr} left={64} top={640} drift={k} />
      <Plate name={NAMES.pua[0]} role={NAMES.pua[1]} top={680} left={480} w={440} o={pr} size={44} />
      <div style={{position: 'absolute', left: 480, top: 900, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2.5, padding: '8px 16px', border: `3px solid ${C.mid}`, color: C.ink, opacity: rise(t, a + 3.4)}}>{WHO.label}</div>
      <Src text={WHO.pagesLabel} top={1188} o={rise(t, a + 3.7)} />
      <Credit top={1140} o={pr} text={CREDITS_PHOTO.pua} />
      <div style={{position: 'absolute', left: 64, top: 1260, display: 'flex', gap: 14}}>
        {WHO.pages.map((p, i) => {
          const r = rise(t, a + 2.2 + i * 0.25, 0.5);
          return (
            <div key={p} style={{width: 158, opacity: r, transform: `translateY(${(1 - r) * 30 - k * 8}px) rotate(${[-3, 2, -1, 3, -2][i]}deg)`}}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink, marginBottom: 10}}>{p}</div>
              <div style={{position: 'relative', width: 158, height: 210, overflow: 'hidden'}}>
                <div style={{position: 'absolute', inset: 0, background: '#d9d3c4', filter: 'blur(5px)', padding: '22px 16px'}}>
                  <div style={{height: 9, width: '40%', background: '#7b756a', marginBottom: 14}} />
                  {Array.from({length: 8}).map((__, j) => (
                    <div key={j} style={{height: 7, width: `${95 - ((j * 31 + i * 13) % 28)}%`, background: '#9a9486', marginBottom: 11}} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const OutletCard: React.FC<{name: string; text: string; top: number; o: number; dim: number; k: number}> = ({name, text, top, o, dim, k}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, boxSizing: 'border-box', background: 'rgba(18,18,17,0.9)', borderLeft: `10px solid ${C.mid}`, padding: '24px 30px 30px', opacity: o * dim, transform: `translateY(${(1 - o) * 24}px)`}}>
    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid, marginBottom: 16}}>{name}</div>
    <Reveal text={text} k={k} style={{fontFamily: SANS, fontWeight: 600, fontSize: 48, lineHeight: '60px', letterSpacing: -0.8, color: C.ink}} />
  </div>
);

export const OutletsScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  const s2 = a + 6.0;
  const s3 = a + 10.8;
  const gapK = rise(t, s3, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={OUTLETS.kicker} t={t} s={a - 0.05} />
      <OutletCard name={OUTLETS.star.name} text={OUTLETS.star.text} top={340} o={rise(t, a, 0.5)} dim={t >= s2 ? 0.45 : 1} k={wordsK(t, a + 0.2, OUTLETS.star.text, 4.2)} />
      <OutletCard name={OUTLETS.kini.name} text={OUTLETS.kini.text} top={830} o={rise(t, s2, 0.6)} dim={1} k={wordsK(t, s2 + 0.2, OUTLETS.kini.text, 4.2)} />
      <div style={{position: 'absolute', left: 64, top: 1290, width: TEXT_W, boxSizing: 'border-box', border: `4px dashed ${BRAND.accent}`, padding: '28px 30px', opacity: gapK, transform: `translateY(${(1 - gapK) * 24}px)`}}>
        <Reveal text={OUTLETS.gap} k={wordsK(t, s3 + 0.2, OUTLETS.gap, 4)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.3, color: BRAND.accent}} />
      </div>
    </div>
  );
};

export const HansardScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  const lk = rise(t, a + 5.6, 0.7);
  const pr = rise(t, a + 0.5, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HANSARD.kicker} t={t} s={a - 0.05} />
      <PaperPush file="pengampunan/hansard_crop.png" ratio={2365 / 1166} top={330} left={40} w={1000} t={t} a={a} o={rise(t, a, 0.5)}
        path={[{s: 0, cx: 0.5, cy: 0.5, z: 1}, {s: 9, cx: 0.5, cy: 0.5, z: 1.025}]}
        marks={[{x0: 0.067, y0: 0.514, x1: 0.328, y1: 0.567, at: 5.4}]} />
      <Loupe file="pengampunan/hansard_crop.png" ratio={2365 / 1166} top={860} w={850} x0={0.05} x1={0.335} y0={0.497} y1={0.585} o={lk} k={prog(t, a + 6.0, a + 6.8)} mark={{x0: 0.067, x1: 0.328, y1: 0.567}} />
      <Portrait file="pengampunan/saifuddin.jpg" iw={1240} ih={826} w={190} h={190} fx={0.31} fy={0.4} z={1.9} o={pr} left={64} top={1050} />
      <Plate name={NAMES.saifuddin[0]} role={NAMES.saifuddin[1]} sub="HANSARD DR 12.11.2026, MUKA 26" top={1050} left={290} w={620} o={pr} />
      <Say text={HANSARD.line} top={1290} k={wordsK(t, a + 1.8, HANSARD.line, 3.2)} size={44} weight={700} />
      <Credit top={1500} o={pr} text={`${CREDITS_PHOTO.saifuddin}. ${CREDITS_PHOTO.parlimen}`} />
    </div>
  );
};

export const RailScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  const S = RAIL.stops;
  const at = [a + 0.2, a + 2.4, a + 4.2, a + 5.8];
  const RX = 90;
  const ys = [370, 660, 1000, 1270];
  const my = (i: number) => ys[i] + 28;
  const seg = at.map((s) => prog(t, s - 0.8, s, CAMERA));
  const lead = my(0) + (my(3) - my(0)) * ((seg[1] + seg[2] + seg[3]) / 3);
  const gapK = rise(t, at[2] + 0.2, 0.6);
  const fk = rise(t, at[1], 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={RAIL.kicker} t={t} s={a - 0.05} />
      <div style={{position: 'absolute', left: RX - 3, top: my(0), width: 6, height: my(3) - my(0), background: C.dim}} />
      <div style={{position: 'absolute', left: RX - 3, top: my(0), width: 6, height: lead - my(0), background: C.ink}} />
      <div style={{position: 'absolute', left: RX - 3, top: my(1), width: 6, height: (my(2) - my(1)) * seg[2], background: BRAND.accent}} />
      {S.map((s, i) => {
        const reached = rise(t, at[i], 0.4);
        const on = reached > 0.3;
        const tw = i === 1 ? 470 : 770;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: RX - 16, top: my(i) - 16, width: 32, height: 32, borderRadius: 16, background: on ? BRAND.accent : '#050505', border: `5px solid ${on ? BRAND.accent : C.mid}`, boxSizing: 'border-box', transform: `scale(${1 + 0.25 * Math.sin(reached * Math.PI)})`}} />
            <div style={{position: 'absolute', left: 140, top: ys[i], width: tw + 150, display: 'flex', gap: 24, alignItems: 'flex-start', opacity: reached}}>
              <div style={{width: 190, flexShrink: 0, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '60px', color: BRAND.accent}}>{s.d}</div>
              <div style={{width: tw - 94, fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '56px', letterSpacing: -0.6, color: C.ink}}>{decode(s.t, prog(t, at[i] + 0.1, at[i] + 0.1 + s.t.length / 38))}</div>
            </div>
          </React.Fragment>
        );
      })}
      <Portrait file="pengampunan/fahmi.jpg" iw={663} ih={885} w={150} h={170} fx={0.45} fy={0.22} z={1.5} o={fk} left={764} top={ys[1] + 4} />
      <div style={{position: 'absolute', left: 764, top: ys[1] + 190, width: 150, opacity: fk, fontFamily: MONO, fontSize: 22, lineHeight: '28px', letterSpacing: 1.2, color: C.mid}}>FOTO: U.S. EMBASSY KL, 2023</div>
      <div style={{position: 'absolute', left: 125, top: my(1) + 190, opacity: gapK, fontFamily: MONO, fontWeight: 800, fontSize: 38, letterSpacing: 3, padding: '8px 18px', border: `4px solid ${BRAND.accent}`, color: BRAND.accent, boxSizing: 'border-box', background: 'rgba(5,5,5,0.8)'}}>{RAIL.gap}</div>
      <Src text={RAIL.src} top={1460} o={rise(t, a + 6.5)} />
    </div>
  );
};

export const LawScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={LAW.kicker} t={t} s={a - 0.05} />
      <PaperPush file="pengampunan/osa_2c.png" ratio={1886 / 965} top={330} left={40} w={1000} t={t} a={a} o={rise(t, a, 0.5)}
        path={[{s: 0, cx: 0.5, cy: 0.5, z: 1}, {s: 7, cx: 0.5, cy: 0.5, z: 1.03}]}
        marks={[{x0: 0.093, y0: 0.247, x1: 0.641, y1: 0.337, at: 1.4}, {x0: 0.014, y0: 0.598, x1: 0.31, y1: 0.688, at: 3.0}, {x0: 0.475, y0: 0.809, x1: 0.98, y1: 0.899, at: 4.6}]} />
      <Src text={LAW.chip} top={880} o={rise(t, a + 0.6)} />
      <Say text={LAW.line} top={990} k={wordsK(t, a + 1.0, LAW.line, 3.4)} size={56} weight={700} />
    </div>
  );
};

const PersonBlock: React.FC<{top: number; o: number; photo: string; iw: number; ih: number; fx: number; fy: number; z: number; name: string; text: string; k: number; dim: number}> = ({top, o, photo, iw, ih, fx, fy, z, name, text, k, dim}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 0, opacity: o * dim}}>
    <div style={{position: 'absolute', left: 64, top, width: TEXT_W, height: 450, boxSizing: 'border-box', background: 'rgba(18,18,17,0.9)', borderLeft: `10px solid ${C.mid}`}} />
    <Portrait file={photo} iw={iw} ih={ih} w={230} h={300} fx={fx} fy={fy} z={z} left={96} top={top + 30} />
    <div style={{position: 'absolute', left: 366, top: top + 26, width: 520, fontFamily: MONO, fontWeight: 500, fontSize: 25, lineHeight: '33px', letterSpacing: 2, color: C.mid}}>{name}</div>
    <div style={{position: 'absolute', left: 366, top: top + 108, width: 530}}>
      <Reveal text={text} k={k} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '54px', letterSpacing: -0.8, color: C.ink}} />
    </div>
  </div>
);

export const ReactScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  const s2 = a + 4.9;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={REACT.kicker} t={t} s={a - 0.05} />
      <PersonBlock top={340} o={rise(t, a, 0.5)} dim={t >= s2 ? 0.45 : 1} photo="pengampunan/asyraf.jpg" iw={1386} ih={2108} fx={0.56} fy={0.27} z={1.7} name={REACT.a.name} text={REACT.a.text} k={wordsK(t, a + 0.3, REACT.a.text, 4.4)} />
      {t >= s2 - 0.1 ? <PersonBlock top={820} o={rise(t, s2, 0.5)} dim={1} photo="pengampunan/azalina.png" iw={502} ih={393} fx={0.43} fy={0.25} z={1.9} name={REACT.b.name} text={REACT.b.text} k={wordsK(t, s2 + 0.3, REACT.b.text, 4.4)} /> : null}
      <Credit top={1310} o={rise(t, a + 0.6)} text={`${CREDITS_PHOTO.asyraf}. ${CREDITS_PHOTO.azalina}`} />
    </div>
  );
};

const Tick: React.FC = () => (
  <div style={{width: 44, height: 44, flexShrink: 0, position: 'relative'}}>
    <div style={{position: 'absolute', left: 10, top: 0, width: 18, height: 34, borderRight: `8px solid ${C.ink}`, borderBottom: `8px solid ${C.ink}`, transform: 'rotate(40deg)'}} />
  </div>
);
const Q: React.FC = () => <div style={{width: 40, height: 40, flexShrink: 0, border: `6px dashed ${BRAND.accent}`, boxSizing: 'border-box', borderRadius: 20, marginTop: 4}} />;

export const BoardScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b);
  if (o <= 0) return null;
  const COL = 420;
  const yesAt = [a + 0.4, a + 2.6, a + 4.8];
  const noAt = [a + 1.4, a + 3.6, a + 5.8];
  const rowTop = (i: number) => 480 + i * 330;
  const row = (r: string, i: number, at: number, left: number, yes: boolean) => {
    const k = rise(t, at, 0.5);
    return (
      <div key={r} style={{position: 'absolute', left, top: rowTop(i), width: COL, display: 'flex', gap: 14, alignItems: 'flex-start', opacity: k, transform: `translateX(${(1 - k) * (yes ? -30 : 30)}px)`}}>
        {yes ? <Tick /> : <Q />}
        <div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '54px', letterSpacing: -0.6, color: C.ink}}>{r}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={BOARD.kicker} t={t} s={a - 0.05} />
      <div style={{position: 'absolute', left: 64, top: 350, width: COL, borderBottom: `7px solid ${C.ink}`, paddingBottom: 16, opacity: rise(t, a, 0.4), fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -1, color: C.ink}}>{BOARD.yes}</div>
      <div style={{position: 'absolute', left: 504, top: 350, width: COL, borderBottom: `7px solid ${BRAND.accent}`, paddingBottom: 16, opacity: rise(t, a, 0.4), fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: -1, color: BRAND.accent}}>{BOARD.no}</div>
      <div style={{position: 'absolute', left: 485, top: 350, width: 3, height: 1100 * rise(t, a + 0.1, 1.2), background: C.dim}} />
      {BOARD.yesRows.map((r, i) => row(r, i, yesAt[i], 64, true))}
      {BOARD.noRows.map((r, i) => row(r, i, noAt[i], 504, false))}
      <div style={{position: 'absolute', left: 64, top: 1440, width: 850, opacity: rise(t, a + 8.0, 0.5), fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: '48px', letterSpacing: -0.5, color: C.ink, borderTop: `3px solid ${C.dim}`, paddingTop: 20}}>{BOARD.note}</div>
    </div>
  );
};

export const CloseScene: React.FC<Win> = ({t, a, b}) => {
  const o = win(t, a, b + 0.3);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Say text={CLOSING.premise} top={440} k={wordsK(t, a + 0.1, CLOSING.premise, 4)} size={62} weight={700} />
      <div style={{position: 'absolute', left: 64, top: 860, width: 850, boxSizing: 'border-box', border: `4px dashed ${BRAND.accent}`, padding: '36px 36px 42px', opacity: rise(t, a + 2.0, 0.5)}}>
        <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, padding: '6px 14px', background: BRAND.accent, color: C.bg}}>SOALAN</span>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: 78, lineHeight: '90px', letterSpacing: -2.4, color: C.ink}}>
          <Reveal text={CLOSING.ask} k={prog(t, a + 2.4, a + 3.8)} hot={[CLOSING.hot]} />
        </div>
      </div>
    </div>
  );
};
