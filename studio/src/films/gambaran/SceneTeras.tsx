import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {TERAS} from './data';
import {Head} from './parts';
import {Say, Src, env, rise, wordsK} from './ui';

// 284 tiles, one per tekad, fly in and settle into six groups; the two biggest (social, youth) light amber.
const COLS = 20;
const PITCH = 18;
const TILE = 14;
const GROUP_W = 425;
const ROW_TOP = [585, 790, 995];
const T_FLY = 0.6;
const T_FIND = 3.4;
const LIT = [2, 5];
const hash = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Tile = {g: number; x: number; y: number; i: number};
const buildTiles = (): Tile[] => {
  const out: Tile[] = [];
  let i = 0;
  TERAS.list.forEach((grp, g) => {
    const gx = 64 + (g % 2) * (GROUP_W + 0);
    const gy = ROW_TOP[Math.floor(g / 2)] + 104;
    for (let n = 0; n < grp.n; n++) {
      out.push({g, x: gx + (n % COLS) * PITCH, y: gy + Math.floor(n / COLS) * PITCH, i: i++});
    }
  });
  return out;
};
const TILES = buildTiles();

const TileEl: React.FC<{tile: Tile; lt: number; lit: number}> = ({tile, lt, lit}) => {
  const s = T_FLY + hash(tile.i) * 2.0;
  const k = ARRIVE(prog(lt, s, s + 0.8));
  const fx = (hash(tile.i + 7) - 0.3) * 900;
  const fy = -300 - hash(tile.i + 13) * 500;
  const amber = LIT.includes(tile.g);
  return (
    <div style={{position: 'absolute', left: tile.x + fx * (1 - k), top: tile.y + fy * (1 - k), width: TILE, height: TILE, background: amber && lit > 0 ? BRAND.accent : '#d8d2c3', opacity: amber ? 0.45 + 0.55 * lit + (1 - lit) * 0.4 : 0.85, boxShadow: amber && lit > 0 ? '0 0 8px rgba(255,176,0,0.5)' : undefined, transform: `rotate(${(1 - k) * 200 * (hash(tile.i + 3) - 0.5)}deg)`, ...(k <= 0.001 ? {display: 'none'} : {})}} />
  );
};

const Label: React.FC<{g: number; lt: number; lit: number}> = ({g, lt, lit}) => {
  const grp = TERAS.list[g];
  const amber = LIT.includes(g) && lit > 0;
  const s = T_FLY + 1.6 + g * 0.12;
  return (
    <div style={{position: 'absolute', left: 64 + (g % 2) * GROUP_W, top: ROW_TOP[Math.floor(g / 2)], width: GROUP_W - 20, display: 'flex', gap: 14, alignItems: 'flex-start', opacity: rise(lt, s, 0.4)}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '56px', color: amber ? BRAND.accent : C.ink, minWidth: 72}}>{grp.n}</div>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, lineHeight: '32px', letterSpacing: 0.5, color: amber ? BRAND.accent : C.mid, paddingTop: 2}}>{grp.name}</div>
    </div>
  );
};

export const TerasScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const lit = ARRIVE(prog(lt, T_FIND + 0.1, T_FIND + 0.8));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, transform: drift(t)}}>
        <Head t={t} a={a} kicker={TERAS.kicker} text={TERAS.line} hot={TERAS.hot} wps={3.8} />
        {TILES.map((tile) => (
          <TileEl key={tile.i} tile={tile} lt={lt} lit={lit} />
        ))}
        {TERAS.list.map((_, g) => (
          <Label key={g} g={g} lt={lt} lit={lit} />
        ))}
        <Say text={TERAS.finding} top={1215} k={wordsK(lt, T_FIND, TERAS.finding, 3.5)} size={48} weight={800} color={BRAND.accent} />
        <Say text={TERAS.note} top={1290} k={wordsK(lt, 3.8, TERAS.note, 4.5)} size={40} weight={600} color={C.mid} />
        <Src text={TERAS.src} top={1420} o={rise(t, a + 1.0)} />
      </div>
    </div>
  );
};
