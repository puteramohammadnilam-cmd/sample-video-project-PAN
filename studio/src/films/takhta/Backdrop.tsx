import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {BgGrid} from '../../components/fx';
import {ACTS, CLOSING, HOOK, HOOK_PHOTO, INSTS, InstId, LABELS, STRUCTURE} from './data';
import {Board, RECTS} from './Board';
import {ActCard, PendingCard, TextCard, Words, CARD} from './Card';
import {Rail} from './Rail';

// FOKUS "Takhta Negeri Sembilan": one board of institutions, a date rail and a statement card. Everything keys off line starts.
const ids = INSTS.map((i) => i.id);
const rec = (f: (id: InstId) => number): Record<InstId, number> => Object.fromEntries(ids.map((id) => [id, f(id)])) as Record<InstId, number>;
const NEG = INSTS.filter((i) => i.group === 'negeri').map((i) => i.id);
const PER = INSTS.filter((i) => i.group === 'persekutuan').map((i) => i.id);

/** Connector: plaque bottom, along the gutter to the left margin, down, then along the card top. */
const Connector: React.FC<{id: InstId; k: number}> = ({id, k}) => {
  const r = RECTS[id];
  const cx = r.x + r.w / 2;
  const gy = r.y + r.h + 5;
  const d = `M ${cx} ${r.y + r.h} L ${cx} ${gy} L 46 ${gy} L 46 ${CARD.y} L 150 ${CARD.y}`;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} pathLength={1} stroke={BRAND.accent} strokeWidth={2} fill="none" strokeDasharray={1} strokeDashoffset={1 - k} />
    </svg>
  );
};

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = (id: string): number => {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Takhta backdrop: no line "${id}"`);
    return s.start / fps;
  };
  const tH = at('H');
  const tS = at('S');
  const starts = ACTS.map((a) => at(a.id));
  const [tP, tQ, tCR] = [at('P'), at('Q'), at('CR')];
  const nextOf = [...starts.slice(1), tP];

  // hook
  const hookIn = prog(t, tH + 0.1, tH + 1.0, ARRIVE);
  const hookOut = prog(t, tS - 0.9, tS - 0.1, LEAVE);
  const boardIn = prog(t, tS - 0.9, tS - 0.1);
  const railIn = prog(t, tS + 0.2, tS + 0.9);

  // which act is current
  const inQ = t >= tQ;
  const dimQ = 1 - prog(t, tQ, tQ + 0.6);
  const fadeCR = 1 - prog(t, tCR - 0.1, tCR + 0.5);

  // lit values
  const actLit = (id: InstId): number => {
    let v = 0;
    ACTS.forEach((a, i) => {
      if (a.who !== id) return;
      v = Math.max(v, prog(t, starts[i] + 0.3, starts[i] + 0.7) * (1 - prog(t, nextOf[i] + 0.3, nextOf[i] + 0.7)));
    });
    return v;
  };
  const pLit = (id: InstId): number => (id === 'dun' ? prog(t, tP + 0.3, tP + 0.7) * (1 - prog(t, tQ, tQ + 0.4)) : 0);
  const lit = rec((id) => Math.max(actLit(id), pLit(id)));
  // structure: one group then the other, lightly
  const softNeg = prog(t, tS + 0.5, tS + 1.0) * (1 - prog(t, tS + 3.4, tS + 3.9));
  const softPer = prog(t, tS + 3.4, tS + 3.9) * (1 - prog(t, starts[0] - 0.8, starts[0] - 0.2));
  const soft = rec((id) => (NEG.includes(id) ? softNeg : PER.includes(id) ? softPer : 0));
  const dimActs = 0.55 + 0.45 * (1 - prog(t, starts[0], starts[0] + 0.5));
  const plaqueAlpha = rec((id) => Math.max(dimActs, lit[id], soft[id]));
  const stamps = ACTS.filter((a) => a.stamp).map((a) => ({on: a.stamp!.on, text: a.stamp!.text, t0: starts[ACTS.indexOf(a)] + 1.6}));

  const arrow = prog(t, tS + 1.4, tS + 2.0) * (1 - prog(t, starts[0] - 0.2, starts[0] + 0.4));

  // radial glow + connector at active plaque
  const glow = ACTS.map((a, i) => ({id: a.who, k: prog(t, starts[i] + 0.3, starts[i] + 0.9) * (1 - prog(t, nextOf[i] + 0.2, nextOf[i] + 0.7))}));
  const conn = ACTS.map((a, i) => ({id: a.who, k: prog(t, starts[i] + 1.6, starts[i] + 2.1) * (1 - prog(t, nextOf[i], nextOf[i] + 0.4))}));
  const pconn = prog(t, tP + 1.6, tP + 2.1) * (1 - prog(t, tQ, tQ + 0.4));

  const dx = Math.sin(t * 0.8) * 5;
  const dy = Math.cos(t * 0.6) * 4;
  const q = prog(t, tQ + 0.4, tQ + 1.0, ARRIVE);

  return (
    <AbsoluteFill style={{background: C.bg}}>
      <BgGrid />
      <AbsoluteFill style={{opacity: fadeCR, transform: `translate(${dx}px, ${dy}px)`}}>
        {glow.map((g, i) => {
          const r = g.id ? RECTS[g.id] : undefined;
          return g.k > 0 && r ? <div key={i} style={{position: 'absolute', left: r.x + r.w / 2 - 420, top: r.y + r.h / 2 - 260, width: 840, height: 520, opacity: g.k * dimQ, background: 'radial-gradient(ellipse at center, rgba(255,176,0,0.13), rgba(5,5,5,0) 65%)'}} /> : null;
        })}

        <div style={{position: 'absolute', inset: 0, opacity: hookIn * (1 - hookOut)}}>
          <Img src={staticFile('shared/assets/emblem_negeri_sembilan_pd.png')} style={{position: 'absolute', left: 64, top: 340, height: 170, width: 'auto'}} />
          <div style={{position: 'absolute', left: 64, top: 548, width: 900, fontFamily: SANS, fontWeight: 800, fontSize: 72, lineHeight: '80px', letterSpacing: -1.8, color: C.ink}}>
            {HOOK.line1}
            <br />
            <span style={{color: BRAND.accent}}>{HOOK.line2}</span>
          </div>
          <div style={{position: 'absolute', left: 64, top: 740, width: 840, fontFamily: SANS, fontWeight: 500, fontSize: 32, lineHeight: '42px', color: C.mid}}>{HOOK.sub}</div>
          {HOOK_PHOTO.credit ? (
            <div style={{position: 'absolute', left: 64, top: 850, width: 952, height: 600, overflow: 'hidden', border: `1px solid ${C.line}`, opacity: prog(t, tH + 0.4, tH + 1.2)}}>
              <Img src={staticFile(HOOK_PHOTO.file)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.05 * prog(t, tH, tS)})`, transformOrigin: '50% 60%'}} />
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: 'linear-gradient(rgba(5,5,5,0), rgba(5,5,5,0.85))'}} />
              <div style={{position: 'absolute', left: 24, bottom: 20, width: 820, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, color: C.ink}}>
                {HOOK_PHOTO.label}
                <div style={{color: C.mid, marginTop: 4}}>FOTO: {HOOK_PHOTO.credit}</div>
              </div>
            </div>
          ) : null}
        </div>

        <Rail t={t} starts={starts} pStart={tP} alpha={railIn * dimQ} />
        <div style={{position: 'absolute', inset: 0, opacity: dimQ}}>
          <Board alpha={boardIn} lit={lit} soft={soft} plaqueAlpha={plaqueAlpha} stamps={stamps} t={t} arrow={arrow} />
          {/* connector removed: the amber bracket read as grouping the federal plaques */}
          
          <TextCard t={t} start={tS} next={starts[0]} label={LABELS.structure} text={STRUCTURE.line} />
          {ACTS.map((a, i) => (
            <ActCard key={a.id} t={t} start={starts[i]} next={nextOf[i]} act={a} />
          ))}
          <PendingCard t={t} start={tP} next={tQ} label={LABELS.pending} />
        </div>

        {inQ ? (
          <div style={{position: 'absolute', left: 64, top: 640, width: 860, opacity: q, transform: `translateY(${(1 - q) * 30}px)`}}>
            <Img src={staticFile('shared/assets/emblem_negeri_sembilan_pd.png')} style={{width: 150, height: 'auto', display: 'block', marginBottom: 36}} />
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid, marginBottom: 26}}>{CLOSING.premise}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '100px', letterSpacing: -2, color: C.ink}}>
              {(() => {
                const words = CLOSING.line.split(' ');
                const box = prog(t, tQ + 1.6, tQ + 2.0);
                const wo = (i: number) => prog(t, tQ + 0.5 + i * 0.09, tQ + 0.75 + i * 0.09);
                return (
                  <>
                    <span style={{background: box > 0 ? `rgba(255,176,0,${box})` : 'transparent', color: box > 0.5 ? C.bg : C.ink, padding: '0 12px', marginLeft: -12}}>
                      {words.slice(0, CLOSING.hl).map((w, i) => (
                        <span key={i} style={{opacity: wo(i)}}>{w}{i < CLOSING.hl - 1 ? ' ' : ''}</span>
                      ))}
                    </span>{' '}
                    {words.slice(CLOSING.hl).map((w, i) => (
                      <span key={i} style={{opacity: wo(i + CLOSING.hl)}}>{w} </span>
                    ))}
                  </>
                );
              })()}
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
