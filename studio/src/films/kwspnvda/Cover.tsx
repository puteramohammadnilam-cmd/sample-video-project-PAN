import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {BgGrid, Grain} from '../../components/fx';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

// Cover card (0.5 s): the question, the real 13F row and the two values, inside the central 3:4 crop (y 420 to 1500).
export const KwspNvdaCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <BgGrid step={120} color="#10100f" />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 40% at 40% 60%, rgba(255,176,0,0.13), rgba(5,5,5,0) 70%)'}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 520, width: 940, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '92px', letterSpacing: -2.5, color: C.ink}}>
      Duit KWSP dalam saham Nvidia.
    </div>
    <div style={{position: 'absolute', left: 58, top: 728, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '100px', letterSpacing: -2.5, whiteSpace: 'nowrap'}}>
      <span style={{background: BRAND.accent, color: C.bg, padding: '0 14px'}}>Berapa sekarang?</span>
    </div>
    <div style={{position: 'absolute', left: 72, top: 890, width: 836, height: 836 * 68 / 1250 + 16, overflow: 'hidden', background: '#fff', transform: 'rotate(-0.6deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
      <Img src={staticFile('kwspnvda/epf13f_q2_rows.png')} style={{position: 'absolute', left: 0, top: -(836 / 1250) * 384, width: 836}} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1010, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>BORANG 13F KWSP, SEC.GOV</div>
    <div style={{position: 'absolute', left: 72, top: 1080, width: 900}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>30 JUN 2026, LAPORAN 13F</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -2.5, color: C.ink}}>US$1.37 bilion</div>
      <div style={{marginTop: 26, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>13 NOV 2026, KIRAAN PAKSI</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 110, lineHeight: 1.05, letterSpacing: -3, color: BRAND.accent}}>US$1.12 bilion</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
