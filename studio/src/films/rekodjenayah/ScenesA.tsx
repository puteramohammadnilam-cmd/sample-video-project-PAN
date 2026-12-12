import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {DRUG, GATES, HOOK, RULER, SRC} from './data';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Reveal, Say, env, rise, wordsK} from '../pa/ui';

// Hook, gates, drugs, the wait ruler. Text stays left of x 914, content between y 240 and 1500.
type SceneProps = {t: number; a: number; b: number};
const live = (t: number, a: number, b: number): boolean => t >= a - 0.4 && t <= b + 0.3;
const withCommas = (n: number): string => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** A real bill crop on white paper, pushing in slowly. */
export const Plate: React.FC<{file: string; ratio: number; top: number; k: number; lt: number; w?: number}> = ({file, ratio, top, k, lt, w = 850}) => {
  const h = Math.round(w / ratio);
  return (
    <div style={{position: 'absolute', left: 64, top, width: w, height: h, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: k * 0.96, transform: `translateY(${(1 - k) * 18}px)`, boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
      <Img src={staticFile(file)} style={{width: w, height: h, transformOrigin: '20% 40%', transform: `scale(${1 + 0.0045 * lt})`}} />
    </div>
  );
};

export const HookScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 56, top: 318, fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: '220px', letterSpacing: -8, color: BRAND.accent}}>{HOOK.big}</div>
      <Say text={HOOK.line} top={556} k={wordsK(lt, 0.3, HOOK.line, 3.4)} size={54} weight={800} hot={['luput']} />
      <Cite text={SRC.s13a3a} top={784} o={rise(t, a + 1.4)} />
      <div style={{position: 'absolute', left: 64, top: 856, width: 850, paddingLeft: 18, borderLeft: `4px solid ${C.dim}`}}>
        <Reveal text={HOOK.small} k={wordsK(lt, 4.0, HOOK.small, 3.2)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '50px', letterSpacing: -0.6, color: C.ink}} />
      </div>
      <Plate file="rekodjenayah/title.png" ratio={1220 / 824} top={1010} k={rise(t, a + 2.2, 0.6)} lt={lt} w={520} />
      <div style={{position: 'absolute', left: 64, top: 1390, opacity: rise(t, a + 2.6), fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>MUKA DEPAN RUU, PARLIMEN.GOV.MY</div>
    </div>
  );
};

export const GatesScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={GATES.kicker} t={t} s={a} />
      <Say text={GATES.row1} top={330} k={wordsK(lt, 0.2, GATES.row1, 3.4)} size={46} weight={800} hot={['satu']} />
      <Cite text={SRC.s13a2} top={460} o={rise(t, a + 1.2)} />
      <Say text={GATES.row2} top={530} k={wordsK(lt, 3.5, GATES.row2, 3.4)} size={46} weight={800} hot={['tiada']} />
      <Plate file={GATES.plate} ratio={GATES.ratio} top={690} k={rise(t, a + 1.6, 0.6)} lt={lt} />
      <Say text={GATES.lead} top={1010} k={wordsK(lt, 7.2, GATES.lead, 3.6)} size={34} weight={600} />
      <div style={{position: 'absolute', left: 64, top: 1116, width: 850, display: 'flex', flexWrap: 'wrap', gap: 12}}>
        {GATES.chips.map((c, i) => {
          const k = rise(t, a + 8.0 + i * 0.22, 0.35);
          return (
            <span key={c} style={{opacity: k, transform: `translateY(${(1 - k) * 12}px)`, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: C.ink, border: `2px solid ${C.mid}`, padding: '6px 14px', background: 'rgba(18,18,17,0.9)'}}>{c}</span>
          );
        })}
      </div>
      <Cite text={SRC.sch4} top={1376} o={rise(t, a + 8.4)} />
    </div>
  );
};

export const DrugScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  const n = DRUG.count * prog(lt, 4.6, 6.2, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={DRUG.kicker} t={t} s={a} />
      <Say text={DRUG.use} top={330} k={wordsK(lt, 0.2, DRUG.use, 3.4)} size={52} weight={800} hot={['layak,']} />
      <Say text={DRUG.trade} top={540} k={wordsK(lt, 2.6, DRUG.trade, 3.4)} size={52} weight={800} hot={['tidak']} />
      <Cite text={SRC.drugUse} top={690} o={rise(t, a + 3.0)} />
      <div style={{position: 'absolute', left: 64, top: 820, width: 850, height: 2, background: C.dim, opacity: rise(t, a + 4.2)}} />
      <div style={{position: 'absolute', left: 58, top: 860, opacity: rise(t, a + 4.4), fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: '130px', letterSpacing: -4, color: BRAND.accent, fontVariantNumeric: 'tabular-nums'}}>{withCommas(n)}</div>
      <Say text={DRUG.countLine} top={1000} k={wordsK(lt, 5.0, DRUG.countLine, 3.4)} size={42} weight={700} />
      <Cite text={SRC.kdn} top={1180} o={rise(t, a + 5.6)} />
    </div>
  );
};

const BAR_X = 560;
const BAR_W = 40;
export const RulerScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={RULER.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, display: 'flex', opacity: rise(t, a + 0.2), fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid}}>
        <span style={{width: BAR_X - 64}}>{RULER.head[0]}</span>
        <span>{RULER.head[1]}</span>
      </div>
      {RULER.bands.map((r, i) => {
        const s = 0.6 + i * 1.4;
        const k = rise(t, a + s, 0.45);
        const grow = prog(lt, s + 0.2, s + 1.0, CAMERA);
        const y = 384 + i * 128;
        return (
          <React.Fragment key={r.who}>
            <div style={{position: 'absolute', left: 64, top: y, width: BAR_X - 90, opacity: k, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: '44px', letterSpacing: -0.6, color: C.ink}}>{r.who}</div>
            {r.tail ? (
              <div style={{position: 'absolute', left: BAR_X, top: y + 2, width: 350, opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 26, lineHeight: '34px', letterSpacing: 1, color: BRAND.accent}}>{r.tail}</div>
            ) : (
              <>
                <div style={{position: 'absolute', left: BAR_X, top: y - 4, opacity: k, fontFamily: SANS, fontWeight: 800, fontSize: 42, letterSpacing: -1, color: BRAND.accent, fontVariantNumeric: 'tabular-nums'}}>{`${Math.max(1, Math.round(r.wait * grow))} TAHUN`}</div>
                <div style={{position: 'absolute', left: BAR_X, top: y + 52, width: r.wait * BAR_W * grow, height: 22, background: BRAND.accent}} />
              </>
            )}
            <div style={{position: 'absolute', left: 64, top: y + 104, width: 850, height: 1, background: C.line, opacity: k}} />
          </React.Fragment>
        );
      })}
      <Say text={RULER.start} top={1050} k={wordsK(lt, 8.0, RULER.start, 3.4)} size={40} weight={700} hot={['keluar', 'dibayar']} />
      <Say text={RULER.none} top={1180} k={wordsK(lt, 10.8, RULER.none, 3.6)} size={32} weight={600} color={C.mid} />
      <Cite text={SRC.s13a3} top={1300} o={rise(t, a + 2.0)} />
    </div>
  );
};
