import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {HOOK} from './data';
import {Barcode, INK, INNER_W, Notch, PAD_L, PAD_R, PASS_W, Paper, Perf} from './Pass';

// Cover card (0.5 s): the pass with RM209 JUTA and the question, inside the central 3:4 crop (y 420 to 1500).
const H = 980;
export const AirBorneoCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 40% at 50% 46%, rgba(255,176,0,0.12), rgba(5,5,5,0) 70%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: (1080 - PASS_W) / 2, top: 500, transform: 'rotate(-2deg)'}}>
      <Paper h={H} sheen={0.55}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 88, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${PAD_R}px 0 ${PAD_L}px`}}>
          <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.ink}}>PAKSI AIR · BOARDING PASS</span>
          <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, background: BRAND.accent, color: C.bg, padding: '4px 14px'}}>{HOOK.kicker}</span>
        </div>
        <div style={{position: 'absolute', left: PAD_L, top: 112, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: '#4f4f4a'}}>{HOOK.label}</div>
        <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: 142, height: 176, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, letterSpacing: -4, color: BRAND.accent, whiteSpace: 'nowrap'}}>{HOOK.amount}</span>
        </div>
        <div style={{position: 'absolute', left: PAD_L, width: INNER_W, top: 352, fontFamily: SANS, fontWeight: 800, fontSize: 82, lineHeight: '88px', letterSpacing: -2.5, color: INK}}>
          AirBorneo milik Sarawak.
          <div style={{marginTop: 22}}>
            <span style={{background: BRAND.accent, padding: '0 14px', marginLeft: -14}}>Kenapa Putrajaya</span>
            <br />
            <span style={{background: BRAND.accent, padding: '0 14px', marginLeft: -14}}>masih bayar?</span>
          </div>
        </div>
        <Notch y={840} />
        <Perf y={840} />
        <div style={{position: 'absolute', left: PAD_L, top: 880}}>
          <Barcode w={520} h={80} />
        </div>
      </Paper>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
