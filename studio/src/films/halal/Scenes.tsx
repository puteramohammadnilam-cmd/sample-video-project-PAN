import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {Words} from '../tambang/Panels';
import {AnsLabel, QChip, Say, Src, TEXT_W, env, rise, wordsK} from './Cards';
import {CLOSING, HOOK, Q1, Q2, Q3, Q4, Q5, Q6} from './data';
import {FRAME_W, Paper, Rolling} from './Paper';

type Win = {t: number; a: number; b: number};

const Photo: React.FC<{top: number; w: number; o: number; chip?: string; zoom?: number}> = ({top, w, o, chip, zoom = 0}) => (
  <div style={{position: 'absolute', left: 64, top, width: w, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>
    <div style={{position: 'relative', width: w, height: (w * 758) / 1280, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`}}>
      <Img src={staticFile('fokus/halal/kosmo_rampasan_blur.jpg')} style={{width: w, height: (w * 758) / 1280, transform: `scale(${1 + 0.06 * zoom})`, transformOrigin: '50% 40%'}} />
      {chip ? <div style={{position: 'absolute', left: 0, bottom: 0, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2.5, padding: '10px 16px', background: BRAND.accent, color: C.bg}}>{chip}</div> : null}
    </div>
  </div>
);

const Credit: React.FC<{top: number; o: number; text: string}> = ({top, o, text}) => (
  <div style={{position: 'absolute', left: 64, top, opacity: o, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{text}</div>
);

const Label2: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <div style={{position: 'absolute', left: 64, top, width: TEXT_W, opacity: o, fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 3, color: BRAND.accent}}>{text}</div>
);

const Chip: React.FC<{text: string; top: number; o: number}> = ({text, top, o}) => (
  <div style={{position: 'absolute', left: 64, top, width: 850, opacity: o}}>
    <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: '30px', letterSpacing: 1.2, color: C.bg, background: BRAND.accent, padding: '6px 14px'}}>{text}</span>
  </div>
);

export const HookScene: React.FC<Win> = ({t, a, b}) => {
  const o = 1 - prog(t, b - 0.4, b);
  if (o <= 0) return null;
  const lead = HOOK.headline.replace(HOOK.hot, '').trim();
  const k = wordsK(t, a + 0.35, HOOK.headline, 5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 262, opacity: rise(t, a + 0.1), fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 5, color: BRAND.accent}}>{HOOK.kicker}</div>
      <div style={{position: 'absolute', left: 64, top: 320, width: 900, fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: '102px', letterSpacing: -3, color: C.ink}}>
        <Words text={lead} k={Math.min(1, k * 1.5)} />{' '}
        <span style={{color: BRAND.accent, opacity: Math.max(0, Math.min(1, k * 3 - 1.6))}}>{HOOK.hot}</span>
      </div>
      <Say text={HOOK.sub} top={670} k={wordsK(t, a + 1.8, HOOK.sub, 4.5)} size={36} weight={500} />
      <Photo top={930} w={800} o={rise(t, a + 2.6, 0.7)} chip={HOOK.chip} zoom={prog(t, a + 2.6, b)} />
      <Credit top={930 + 474 + 18} o={rise(t, a + 3.4)} text={HOOK.credit} />
    </div>
  );
};

export const Q1Scene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <QChip q={Q1.q} t={t} s={a + 0.2} o={1} />
      <AnsLabel top={520} o={rise(t, a + 1.0)} />
      <Say text={Q1.a} top={578} k={wordsK(t, a + 1.2, Q1.a, 4.5)} size={46} />
      {Q1.plaques.map((p, i) => {
        const r = rise(t, a + 3.0 + i * 0.8, 0.6);
        return (
          <div key={p} style={{position: 'absolute', left: 64, top: 810 + i * 120, width: 840, height: 96, boxSizing: 'border-box', border: `3px solid ${C.mid}`, background: 'rgba(18,18,17,0.9)', display: 'flex', alignItems: 'center', paddingLeft: 30, opacity: r, transform: `translateX(${(1 - r) * -60}px)`}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: 1, color: C.ink}}>{p}</span>
          </div>
        );
      })}
      <Src text={Q1.src} top={1190} o={rise(t, a + 5.0)} />
    </div>
  );
};

export const Q2Scene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <QChip q={Q2.q} t={t} s={a + 0.2} o={1} />
      <AnsLabel top={470} o={rise(t, a + 0.9)} />
      <Say text={Q2.a} top={528} k={wordsK(t, a + 1.1, Q2.a, 4.5)} size={54} weight={800} />
      <div style={{position: 'absolute', left: 64, top: 860, width: 800, height: 120, borderLeft: `8px solid ${BRAND.accent}`, opacity: rise(t, a + 3.4)}}>
        <Say text={Q2.b} top={0} k={wordsK(t, a + 3.5, Q2.b, 4.5)} size={44} weight={600} width={760} />
      </div>
      <Src text={Q2.src} top={1090} o={rise(t, a + 4.4)} />
    </div>
  );
};

export const Q3Scene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  const hot = rise(t, a + 1.3, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <QChip q={Q3.q} t={t} s={a + 0.2} o={1} />
      <div style={{position: 'absolute', left: 64, top: 500, opacity: hot, transform: `translateY(${(1 - hot) * 20}px)`, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.1, letterSpacing: -2.5, color: BRAND.accent}}>{Q3.a}</div>
      <div style={{position: 'absolute', left: 64, top: 650, width: 840, boxSizing: 'border-box', background: 'rgba(18,18,17,0.92)', borderLeft: `8px solid ${BRAND.accent}`, padding: '28px 30px', opacity: rise(t, a + 2.2, 0.6)}}>
        <Words text={Q3.card} k={wordsK(t, a + 2.3, Q3.card, 5.5)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, lineHeight: '52px', letterSpacing: -0.5, color: C.ink}} />
      </div>
      <Say text={Q3.line} top={1030} k={wordsK(t, a + 6.2, Q3.line, 4.5)} size={40} weight={500} color={C.mid} />
      <Src text={Q3.src} top={1170} o={rise(t, a + 7.0)} />
    </div>
  );
};

const Shot: React.FC<{top: number; k: number; o: number}> = ({top, k, o}) => {
  const s = 1.05 + 0.05 * k;
  return (
    <div style={{position: 'absolute', left: 64, top, width: FRAME_W, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>
      <div style={{position: 'relative', width: FRAME_W, height: 210, overflow: 'hidden', border: `3px solid ${C.mid}`, boxSizing: 'content-box', boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
        <Img src={staticFile('fokus/halal/jakim_portal.png')} style={{position: 'absolute', left: 0, top: 0, width: 1568, height: 200, transformOrigin: '0 0', transform: `translate(${-(930 - FRAME_W / 2 / s) * s}px, ${-5 * s}px) scale(${s})`}} />
      </div>
      <div style={{marginTop: 14, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{Q4.shotLabel}</div>
    </div>
  );
};

export const Q4Scene: React.FC<Win & {split: number}> = ({t, a, b, split}) => {
  const o1 = env(t, a, a + split, 0.55, 0.5);
  const o2 = env(t, a + split, b, 0.6, 0.4);
  return (
    <>
      {o1 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: o1}}>
          <QChip q={Q4.q} t={t} s={a + 0.2} o={1} />
          <AnsLabel top={420} o={rise(t, a + 0.9)} />
          <Say text={Q4.a} top={478} k={wordsK(t, a + 1.0, Q4.a, 4.5)} size={46} />
          <Src text={Q4.src} top={640} o={rise(t, a + 2.2)} />
          <div style={{position: 'absolute', left: 64, top: 730, width: TEXT_W, opacity: rise(t, a + 3.0)}}>
            <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, padding: '6px 14px', background: BRAND.accent, color: C.bg}}>{Q4.tag}:</span>
            <div style={{marginTop: 12, fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: '48px', color: C.ink}}>{Q4.tip}</div>
          </div>
          <Shot top={900} k={prog(t, a + 3.6, a + split, CAMERA)} o={rise(t, a + 3.6, 0.7)} />
        </div>
      ) : null}
      {o2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: o2}}>
          <Say text={Q4.case} top={330} k={wordsK(t, a + split + 0.4, Q4.case, 4)} size={48} weight={700} />
          <Photo top={700} w={640} o={rise(t, a + split + 1.4, 0.7)} zoom={prog(t, a + split + 1.4, b)} />
          <Credit top={700 + 379 + 16} o={rise(t, a + split + 2.0)} text={HOOK.credit} />
          <Src text={Q4.caseSrc} top={1170} o={rise(t, a + split + 5.8)} />
        </div>
      ) : null}
    </>
  );
};

export const Q5Scene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <QChip q={Q5.q} t={t} s={a + 0.2} o={1} />
      <AnsLabel top={480} o={rise(t, a + 0.9)} />
      <Say text={Q5.a} top={538} k={wordsK(t, a + 1.1, Q5.a, 4)} size={52} weight={700} />
      <Src text={Q5.src} top={850} o={rise(t, a + 4.2)} />
    </div>
  );
};

/** Q6: SOALAN, the label and lines swap per sub-beat; the paper and the rolling ceiling persist (one scroll across both). */
export const Q6Scene: React.FC<{t: number; a: number; b: number; c: number; d: number; fps: number}> = ({t, a, b, c, d, fps}) => {
  const oQ = env(t, a, c, 0.55, 0.5);
  const oA = env(t, a, b, 0.5, 0.45);
  const oB = env(t, b, c, 0.5, 0.45);
  const oC = env(t, c, d, 0.6, 0.4);
  const scroll = {s0: a + 6.2, s1: b + 1.4};
  const marks = [a + 1.8, a + 2.7, a + 3.5, b + 2.4, b + 3.2, b + 4.0];
  const frameO = env(t, a + 0.3, c, 0.8, 0.5);
  const A = Q6.a;
  const B = Q6.b;
  return (
    <>
      {oQ > 0 ? <QChip q={Q6.q} t={t} s={a + 0.2} o={oQ} /> : null}
      {oA > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oA}}>
          <Label2 text={A.label} top={440} o={rise(t, a + 0.6)} />
          <Say text={A.corp} top={488} k={wordsK(t, a + 0.9, A.corp, 4)} size={44} weight={800} />
          <Say text={A.person} top={548} k={wordsK(t, a + 1.5, A.person, 4)} size={40} weight={600} />
          <Chip text={A.chip} top={1430} o={rise(t, a + 2.0)} />
        </div>
      ) : null}
      {oB > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oB}}>
          <Label2 text={B.label} top={440} o={rise(t, b + 0.4)} />
          <Say text={B.corp} top={528} k={wordsK(t, b + 0.7, B.corp, 4)} size={44} weight={800} />
          <Say text={B.person} top={588} k={wordsK(t, b + 1.3, B.person, 4)} size={40} weight={600} />
          <Say text={B.foot} top={728} k={wordsK(t, b + 4.6, B.foot, 4)} size={32} weight={500} color={C.mid} />
          <Chip text={B.chip} top={1430} o={rise(t, b + 1.8)} />
        </div>
      ) : null}
      {frameO > 0 ? (
        <>
          <Rolling t={t} top={766} o={frameO * rise(t, a + 1.0)} scroll={scroll} />
          <Paper t={t} top={870} o={frameO} scroll={scroll} marks={marks} fps={fps} />
        </>
      ) : null}
      {oC > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: oC}}>
          <div style={{position: 'absolute', left: 64, top: 420, width: 840, borderLeft: `8px solid ${BRAND.accent}`, paddingLeft: 30}}>
            <Words text={Q6.c.a} k={wordsK(t, c + 0.4, Q6.c.a, 4)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '64px', letterSpacing: -1.2, color: C.ink}} />
          </div>
          <Say text={Q6.c.b} top={860} k={wordsK(t, c + 2.4, Q6.c.b, 4)} size={40} weight={500} color={C.mid} />
        </div>
      ) : null}
    </>
  );
};

export const CloseScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.1, b, 0.4, 0.5);
  if (o <= 0) return null;
  const words = CLOSING.ask.split(' ');
  const k = prog(t, a + 3.2, a + 4.6);
  const wo = (i: number): number => Math.max(0, Math.min(1, k * (words.length + 2) - i));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Say text={CLOSING.premise} top={500} k={wordsK(t, a + 0.4, CLOSING.premise, 4)} size={48} weight={700} />
      <div style={{position: 'absolute', left: 64, top: 790, width: 840, boxSizing: 'border-box', border: `3px dashed ${BRAND.accent}`, padding: '34px 34px 38px', opacity: rise(t, a + 3.0, 0.5)}}>
        <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, padding: '6px 14px', background: BRAND.accent, color: C.bg}}>SOALAN</span>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: 70, lineHeight: '82px', letterSpacing: -2, color: C.ink}}>
          {words.map((w, i) => (
            <span key={i} style={{opacity: wo(i)}}>
              {w}{' '}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
