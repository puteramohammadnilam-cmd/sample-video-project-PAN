import React from 'react';
import {SANS} from '../../../lib/fonts';
import {C} from '../../../lib/theme';
import {ARRIVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {B3, B3_S, INK, LBL, X0, kick, life, rise, said} from './shared';
import {BAR2_Y, BAR_H, BAR_X} from './Filing';

// Beat 3: two bars on one true scale (856 px = 2,346 MW). Top: all data centres in Malaysia, Aug 2026, contracted with the
// part in use inside. Bottom: this park, up to 1,300 MW, amber, which receives the chip from the filing.
// Figures: Star 28 Oct 2026 (Deputy PM Fadillah Yusof, Dewan Rakyat): 2,346 MW contracted, 1,374 MW in use. 1,300 / 2,346 = 55.4 %.
export const CONTRACTED = 2346;
export const IN_USE = 1374;
export const PARK = 1300;
const BAR_W = 856;
const px = (mw: number) => (mw / CONTRACTED) * BAR_W;
const BAR1_Y = 488;
const CHIP_W = 190;
const small: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: LBL};

export const ScaleScene: React.FC<{t: number}> = ({t}) => {
  const u = t - B3;
  if (u < 0 || u > B3_S) return null;
  const k = life(u, 0, B3_S, 0.35, 0.25);
  const outline = prog(u, 0.35, 0.95, ARRIVE);
  const fill = prog(u, 0.75, 1.25, ARRIVE);
  const grow = prog(u, 0.9, 1.5, ARRIVE);
  const w2 = CHIP_W + (px(PARK) - CHIP_W) * grow;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick}}>SEBAGAI PERBANDINGAN</div>
      <div style={{position: 'absolute', left: BAR_X, top: 456, ...small, ...rise(prog(u, 0.3, 0.6, ARRIVE))}}>SEMUA PUSAT DATA DI MALAYSIA, OGOS 2026</div>
      <div style={{position: 'absolute', left: BAR_X, top: BAR1_Y, width: BAR_W * outline, height: BAR_H, boxSizing: 'border-box', border: `3px solid ${INK}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: px(IN_USE) * fill, background: 'rgba(242,240,232,0.34)'}} />
        <div style={{position: 'absolute', left: 14, top: 0, bottom: 0, display: 'flex', alignItems: 'center', ...small, color: INK, whiteSpace: 'nowrap', opacity: prog(u, 1.1, 1.4)}}>{IN_USE.toLocaleString('en-US')} MW DIGUNAKAN</div>
      </div>
      <div style={{position: 'absolute', right: 1080 - BAR_X - BAR_W, top: BAR1_Y + BAR_H + 8, fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: -0.4, color: INK, whiteSpace: 'nowrap', opacity: prog(u, 0.95, 1.25)}}>
        {CONTRACTED.toLocaleString('en-US')} MW DIKONTRAK
      </div>
      <div style={{position: 'absolute', left: BAR_X, top: BAR2_Y - 36, ...small, ...rise(prog(u, 0.5, 0.8, ARRIVE))}}>HAD PERMINTAAN TAMAN INI, GEBENG</div>
      {grow > 0 ? (
        <div style={{position: 'absolute', left: BAR_X, top: BAR2_Y, width: w2, height: BAR_H, background: AMBER, display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.bg, whiteSpace: 'nowrap', overflow: 'hidden'}}>1,300 MW</div>
      ) : null}
      <div style={{position: 'absolute', left: BAR_X, top: BAR2_Y + BAR_H + 8, fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: -0.4, color: AMBER, whiteSpace: 'nowrap', opacity: prog(u, 1.5, 1.8)}}>SEHINGGA 1,300 MW</div>
      <div style={{position: 'absolute', left: X0, top: 806, width: 860, ...said, ...rise(life(u, 0.1, B3_S, 0.3, 0.25))}}>
        Had permintaan taman ini lebih <span style={{color: AMBER}}>separuh</span> daripada 2,346 MW yang dikontrak semua pusat data.
      </div>
      <div style={{position: 'absolute', left: X0, top: 990, width: 860, ...small, fontSize: 22, lineHeight: 1.15, opacity: prog(u, 2.2, 2.5)}}>
        SUMBER: TIMBALAN PERDANA MENTERI FADILLAH YUSOF, DEWAN RAKYAT 28 OKT, VIA THE STAR
      </div>
    </div>
  );
};
