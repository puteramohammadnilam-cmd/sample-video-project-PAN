import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {CAMERA, prog} from '../../../lib/motion';
import {SeriesLabel} from '../../../components/SeriesLabel';
import {amber, asset, blue, bold, label, Note, reveal} from '../airperakv2/Layout';
import geo from '../airperakv2/geography.json';

const patch = (geo.width * (geo.mudaBox[2] - geo.mudaBox[0])) / (geo.box[2] - geo.box[0]);
const left = (geo.width * (geo.mudaBox[0] - geo.box[0])) / (geo.box[2] - geo.box[0]);
const top = (geo.height * (geo.box[3] - geo.mudaBox[3])) / (geo.box[3] - geo.box[1]);
const credit = 'Esri, Maxar, Earthstar Geographics, © penyumbang OpenStreetMap';
const sources = {
  open: 'PBA Holdings, 12 Nov 2026, halaman 3',
  muda: 'PBA Holdings, 12 Nov 2026',
  perak: 'Penyata Rasmi Dewan Rakyat, 17 Nov 2026',
  districts: 'PBAPP, 24 Nov 2026',
  end: 'PBA Holdings, 12 Nov 2026. Berita RTM, 12 Dis 2026.',
};
type View = keyof typeof sources;
export const Source: React.FC<React.PropsWithChildren> = ({children}) => (
  <div
    style={{
      position: 'absolute',
      left: 88,
      width: 830,
      top: 1520,
      opacity: 'var(--copy,1)',
      ...label,
      fontSize: 23,
      letterSpacing: 0,
      color: '#d0cfca',
      lineHeight: 1.4,
    }}
  >
    {children}
  </div>
);

// Satellite images and vectors share a north-up coordinate system. No line here
// represents an intake, a proposed pipeline alignment or the site of a plant.
export const Atlas: React.FC<{t: number; view: View}> = ({t, view}) => {
  const open = view === 'open',
    muda = view === 'muda',
    perak = view === 'perak',
    end = view === 'end';
  const k = prog(t, open ? 2.7 : 0, open ? 5.4 : muda ? 3.9 : perak ? 3 : 3.6, CAMERA);
  const [cx, cy, z] = muda
    ? [...geo.pins.muda, 0.95 * Math.pow(3.44, k)]
    : perak
      ? [2500, 2375, 0.76 - 0.13 * k]
      : open || end
        ? [2010, 1740, 0.418 + 0.027 * k]
        : [1450, 1620, 1.2 - 0.5 * k];
  const x = 540 - cx * z,
    y = (open || end ? 710 : 748) - cy * z;
  const pinpoint = (p: number[], name: string, at: number, color: string, below = false, seal?: string) => {
    const px = x + p[0] * z,
      py = y + p[1] * z;
    const w = (name.length > 16 ? 395 : name.length > 10 ? 275 : 210) + (seal ? 80 : 0);
    const l = Math.min(918 - w, Math.max(80, px - w / 2));
    return (
      <div style={{position: 'absolute', inset: 0, opacity: prog(t, at, at + 0.3)}}>
        <svg width="1080" height="1920" style={{position: 'absolute'}}>
          <path
            d={`M${px} ${py} v${below ? 42 : -42} L${l + w / 2} ${py + (below ? 75 : -75)}`}
            fill="none"
            stroke={color}
            strokeWidth={3}
          />
          <circle cx={px} cy={py} r={19} fill="#050505" stroke={color} strokeWidth={3} />
          <circle cx={px} cy={py} r={9} fill={color} />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: l,
            top: py + (below ? 75 : seal ? -165 : -139),
            width: w,
            height: seal ? 90 : 64,
            background: '#070808ee',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            boxShadow: '0 5px 24px #0007',
            ...bold,
            fontSize: 36,
            letterSpacing: -0.5,
            borderLeft: '6px solid ' + color,
          }}
        >
          {seal && (
            <Img
              src={staticFile('shared/assets/emblem_' + seal + '_pd.png')}
              style={{width: 72, height: 72, objectFit: 'contain'}}
            />
          )}
          {name}
        </div>
      </div>
    );
  };
  return (
    <>
      <AbsoluteFill
        style={{
          overflow: 'hidden',
          maskImage: 'linear-gradient(transparent 15px,black 370px,black 985px,transparent 1390px)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: geo.width,
            height: geo.height,
            transformOrigin: '0 0',
            transform: `translate(${x}px,${y}px) scale(${z})`,
          }}
        >
          <Img
            src={asset('north.jpg')}
            style={{
              position: 'absolute',
              width: '100%',
              filter: open || end ? 'grayscale(1) brightness(.78)' : 'saturate(.6) brightness(.82)',
            }}
          />
          {muda && (
            <Img
              src={asset('muda.jpg')}
              style={{
                position: 'absolute',
                left,
                top,
                width: patch,
                opacity: prog(t, 0.45, 1.55),
                filter: 'saturate(.7) brightness(.86)',
              }}
            />
          )}
          <svg width={geo.width} height={geo.height} style={{position: 'absolute'}}>
            {muda ? (
              <>
                <path
                  d={geo.river}
                  fill="none"
                  stroke={blue}
                  strokeWidth={7 / z}
                  opacity={1 - prog(t, 2.6, 3)}
                />
                <path
                  transform={`translate(${left} ${top}) scale(${patch / geo.mudaWidth})`}
                  d={geo.mudaRiver}
                  fill="none"
                  stroke={blue}
                  strokeWidth={(8 * geo.mudaWidth) / patch / z}
                  opacity={prog(t, 1, 1.8)}
                />
              </>
            ) : (
              <>
                <path d={geo.perakRiver} fill="none" stroke={blue} strokeWidth={8 / z} />
                {perak ? (
                  <path d={geo.reservoir} fill={amber} opacity={prog(t, 0.7, 1.4)} />
                ) : (
                  (['Tengah', 'Selatan'] as const).map((key, i) => (
                    <path
                      key={key}
                      d={geo.districts[key]}
                      fill={amber}
                      stroke={amber}
                      fillOpacity={0.43}
                      strokeWidth={3 / z}
                      opacity={open || end ? 1 : prog(t, i * 0.85, i * 0.85 + 0.5)}
                    />
                  ))
                )}
              </>
            )}
          </svg>
        </div>
      </AbsoluteFill>
      {open && (
        <>
          <div style={{position: 'absolute', top: 280, right: 78}}>
            <SeriesLabel tag={{series: 'FOKUS', topic: 'Bekalan air'}} />
          </div>
          {pinpoint(geo.districtCenters.Tengah, 'Pulau Pinang', -0.5, amber, false, 'pulau_pinang')}
          {pinpoint(geo.pins.perak, 'Sungai Perak', -0.5, blue, false, 'perak')}
          <div style={{position: 'absolute', top: 1020, left: 84, ...bold}}>
            <div style={{...label, fontSize: 32}}>AIR SUNGAI PERAK</div>
            <div style={{fontSize: 126, letterSpacing: -4, color: amber, margin: '12px 0 22px'}}>
              31 MAC 2032
            </div>
            <div style={{fontSize: 64, lineHeight: 1.08, width: 827}}>
              Sasaran mula pembelian air terawat oleh Pulau Pinang.
            </div>
          </div>
        </>
      )}
      {muda && (
        <>
          {pinpoint(geo.pins.muda, 'Sungai Muda', 0, blue)}
          <Note t={t} top={1140} size={63}>
            {t < 3.4 ? (
              'Sungai Muda ialah sumber utama air mentah Pulau Pinang.'
            ) : (
              <span style={{display: 'block', ...reveal(t - 3.4)}}>
                Bekalan dari Perak dijangka mengurangkan kebergantungan itu.
              </span>
            )}
          </Note>
        </>
      )}
      {perak && (
        <>
          {pinpoint(geo.pins.perak, 'Sungai Perak', 0, blue)}
          {pinpoint(geo.pins.merah, 'Empangan Bukit Merah', 0.8, amber, true)}
          <Note t={t} top={1145} size={58}>
            Air mentah akan disalurkan ke Empangan Bukit Merah untuk bekalan di utara Perak.
          </Note>
        </>
      )}
      {view === 'districts' && (
        <>
          {pinpoint(geo.districtCenters.Tengah, 'Seberang Perai Tengah', 0, amber)}
          {pinpoint(geo.districtCenters.Selatan, 'Seberang Perai Selatan', 0.85, amber, true)}
          <Note t={t} top={1175} size={62}>
            PBAPP merancang untuk menambah bekalan air di dua daerah ini.
          </Note>
        </>
      )}
      <Source>
        {sources[view]}
        <br />
        {credit}
        {!perak && !muda ? ', geoBoundaries' : ''}
      </Source>
    </>
  );
};
