import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {GLASS} from '../notif/Cards';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Say, Src, env, rise, wordsK} from '../pa/ui';
import {EVID, E_AT, SRC, Tab} from './data';

// E: safety first (W12), then the lawyer's evidence kit on a generic phone (ILUSTRASI: grey placeholders only,
// no injury picture, no person, no red). One tab at a time; its line sits under the phone.
const AMB = BRAND.accent;
const PH_TOP = 690;
const PH_H = 430;
const INNER_X = 64 + 34;
const INNER_W = 850 - 68;

const Bar: React.FC<{w: number; h?: number; o?: number; amber?: boolean}> = ({w, h = 18, o = 1, amber}) => (
  <div style={{width: w, height: h, borderRadius: h / 2, background: amber ? AMB : '#4a4740', opacity: o}} />
);

const Gambar: React.FC<{k: number}> = ({k}) => (
  <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12}}>
    {Array.from({length: 8}, (_, i) => (
      <div key={i} style={{height: 118, borderRadius: 10, background: i < 2 ? '#3d3a34' : '#2a2824', opacity: Math.min(1, Math.max(0, k * 9 - i)), display: 'flex', alignItems: 'center', justifyContent: 'center', border: i < 2 ? `3px solid ${AMB}` : 'none'}}>
        {i === 0 ? (
          <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={1.8}><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="12" cy="12.5" r="3.5" /><path d="M8 6l1.5-2h5L16 6" /></svg>
        ) : i === 1 ? (
          <svg width={48} height={48} viewBox="0 0 24 24" fill={C.ink}><path d="M8 5v14l11-7z" /></svg>
        ) : null}
      </div>
    ))}
  </div>
);

const Mesej: React.FC<{k: number}> = ({k}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 54, height: 54, borderRadius: 27, background: '#4a4740'}} />
      <div style={{fontFamily: MONO, fontSize: 30, letterSpacing: 2, color: C.ink, padding: '4px 12px', border: `3px solid ${AMB}`, opacity: rise(k * 4, 0.6, 0.6)}}>+60 1X-XXX XXXX</div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: AMB, opacity: rise(k * 4, 1.2, 0.5)}}>NOMBOR PENGIRIM</div>
    </div>
    {[520, 380].map((w, i) => (
      <div key={i} style={{alignSelf: 'flex-start', background: '#2f2d29', borderRadius: 18, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10, opacity: Math.min(1, Math.max(0, k * 6 - i))}}>
        <Bar w={w} />
        <Bar w={w * 0.6} o={0.7} />
      </div>
    ))}
  </div>
);

const Catatan: React.FC<{k: number}> = ({k}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 10, opacity: Math.min(1, Math.max(0, k * 6 - i * 1.2))}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: AMB}}>TARIKH, MASA, JENIS</div>
        <Bar w={640 - i * 90} />
      </div>
    ))}
  </div>
);

const PANES: Record<Tab['id'], React.FC<{k: number}>> = {GAMBAR: Gambar, MESEJ: Mesej, CATATAN: Catatan};

export const EvidenceScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const s1 = 1 - LEAVE(prog(lt, E_AT.swap - 0.4, E_AT.swap));
  const s2 = ARRIVE(prog(lt, E_AT.swap, E_AT.swap + 0.5));
  const hk = rise(t, a + E_AT.head, 0.5);
  const pk = rise(t, a + E_AT.phone, 0.6);
  const hh = Math.round(700 / EVID.headRatio);
  const ends = [...E_AT.tabs.slice(1), b - a + 1];
  const active = E_AT.tabs.findIndex((s, i) => lt >= s - 0.2 && lt < ends[i] - 0.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {s1 > 0.001 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s1}}>
          <Kicker text={EVID.safetyKicker} t={t} s={a} hot={EVID.safetyKicker} />
          <div style={{position: 'absolute', left: 64, top: 430, width: 10, height: 320, background: AMB}} />
          <div style={{position: 'absolute', left: 40, top: 430}}>
            <Say text={EVID.safety} top={0} k={wordsK(lt, E_AT.safety, EVID.safety, 3)} size={64} weight={800} width={810} />
          </div>
          <Cite text={SRC.star} top={820} o={rise(t, a + E_AT.safety + 1.4)} />
        </div>
      ) : null}
      {s2 > 0.001 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s2}}>
          <div style={{position: 'absolute', left: 64, top: 262, width: 850, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3.5, color: C.mid}}>{EVID.kicker}</div>
          <div style={{position: 'absolute', left: 64, top: 340, width: 700, height: hh, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}`, opacity: hk, transformOrigin: '0% 0%', transform: `translateY(${(1 - hk) * 16}px) scale(${1 + 0.04 * prog(lt, E_AT.head, b - a, CAMERA)})`, boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
            <Img src={staticFile(EVID.head)} style={{width: 700, height: hh}} />
          </div>
          <Src text={EVID.headSrc} top={340 + hh + 10} o={hk} />
          <div style={{position: 'absolute', left: 64, top: PH_TOP, width: 850, height: PH_H, borderRadius: 40, ...GLASS, opacity: pk, transform: `translateY(${(1 - pk) * 30}px)`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', right: 26, top: 22, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.mid}}>{EVID.ill}</div>
            <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', gap: 12}}>
              {EVID.tabs.map((tab, i) => (
                <div key={tab.id} style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '8px 18px', borderRadius: 24, background: i === active ? AMB : 'rgba(255,255,255,0.08)', color: i === active ? C.bg : C.ink}}>{tab.id}</div>
              ))}
            </div>
          </div>
          {EVID.tabs.map((tab, i) => {
            const from = E_AT.tabs[i];
            const to = ends[i];
            if (lt < from - 0.3 || lt > to + 0.1) return null;
            const ok = ARRIVE(prog(lt, from, from + 0.4)) * (1 - LEAVE(prog(lt, to - 0.4, to - 0.05)));
            const Pane = PANES[tab.id];
            return (
              <React.Fragment key={tab.id}>
                <div style={{position: 'absolute', left: INNER_X, top: PH_TOP + 104, width: INNER_W, opacity: ok * pk}}>
                  <Pane k={prog(lt, from, from + 1.4)} />
                </div>
                <Say text={tab.line} top={PH_TOP + PH_H + 34} o={ok} k={wordsK(lt, from + 0.1, tab.line, 3)} size={48} weight={800} />
              </React.Fragment>
            );
          })}
          <Cite text={SRC.star} top={1300} o={rise(t, a + E_AT.tabs[0] + 1.0)} />
        </div>
      ) : null}
    </div>
  );
};
