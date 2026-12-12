import React from 'react';
import {C, W} from '../../lib/theme';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// FOKUS MAS / Amadeus, chapter 3: what the law asks (Act A1727 s.12B; PDP Commissioner, Data Breach Notification guideline
// v1.0, 25 Feb 2025: 6.1 72 hours, 6.2(v) clock starts when the processor tells the controller, 9.1 seven days, 10.1 direct
// and individual notice, s.12B(3) penalty). The duty applies when the breach causes or is likely to cause significant harm.

/** The notification clock across two lines: a = the 72-hour line, b = the 7-day line. */
export const makeClock = (a: string, b: string): React.FC<{id: string}> => () => {
  const ta = useT(a);
  const tb = useT(b);
  const step = (y: number, k: number, when: string, who: string, sub: string, hot: boolean) => (
    <div style={{position: 'absolute', left: 72, top: y, width: W - 144, ...card, borderColor: hot ? AMBER : '#3A3A37', padding: '18px 26px', display: 'flex', alignItems: 'center', gap: 28, ...rise(k)}}>
      <div style={{...big(64, hot ? AMBER : C.ink), letterSpacing: -2, minWidth: 210}}>{when}</div>
      <div>
        <div style={{...big(34)}}>{who}</div>
        <div style={{...kick, fontSize: 19, marginTop: 6}}>{sub}</div>
      </div>
    </div>
  );
  const line = (y: number, k: number) => <div style={{position: 'absolute', left: 72 + 105, top: y, width: 4, height: 50 * k, background: '#4A4945'}} />;
  return (
    <>
      {step(640, prog(ta, 0.2, 0.6, ARRIVE), 'Hari 0', 'Syarikat dimaklumkan Amadeus', 'ATAU ADA BUKTI JELAS. TARIKH UNTUK MAS TIDAK DIUMUM', false)}
      {line(770, prog(ta, 0.8, 1.2, CAMERA))}
      {step(830, prog(ta, 1.2, 1.6, ARRIVE), '72 jam', 'Lapor kepada Pesuruhjaya', 'KEMUDARATAN KETARA ATAU LEBIH 1,000 ORANG', true)}
      <div style={{position: 'absolute', left: 72, top: 975, width: W - 144, ...big(28, GREY), lineHeight: 1.3, ...rise(prog(ta, 3.0, 3.4, ARRIVE))}}>
        Gagal lapor: denda hingga RM250,000, penjara hingga 2 tahun, atau kedua-duanya.
      </div>
      {line(1062, prog(tb, 0.2, 0.6, CAMERA))}
      {step(1112, prog(tb, 0.5, 0.9, ARRIVE), '7 hari', 'Maklum terus setiap pelanggan', 'JIKA BOLEH MENDATANGKAN KEMUDARATAN KETARA', true)}
      <Src text="AKTA A1727 SEKSYEN 12B; GARIS PANDUAN PESURUHJAYA, 25 FEB 2025" y={1262} k={prog(ta, 0.6, 1.0)} />
    </>
  );
};
