import React from 'react';
import {MASJID} from './data';
import {Band, CARD_H, CardStack, Page, SlideWindow, cardTimes} from './Cards';
import {Kicker, Src, rise} from './ui';

// MJ: slide 227 (RM12 juta masjid kerajaan) then the RM5 juta card, same card as every other page.
const WIN = {top: 330, h: 334, x0: 0.08, x1: 0.92, y0: 0.52};
const TIMES = cardTimes(1, 4.2, 1);
const BANDS: Band[] = [
  {x0: 0.115, x1: 0.6, cy: 0.595, hh: 0.095, from: 0.9, to: 1.6},
  {x0: 0.115, x1: 0.745, cy: 0.68, hh: 0.05, from: 1.8, to: 2.8},
];

export const MasjidScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const cardsTop = WIN.top + WIN.h + 40;
  return (
    <Page t={t} a={a} b={b} tab={1}>
      <Kicker text={MASJID.kicker} t={t} s={a} />
      <SlideWindow file={MASJID.slide} top={WIN.top} h={WIN.h} x0={WIN.x0} x1={WIN.x1} y0={WIN.y0} lt={lt} o={rise(t, a + 0.2, 0.6)} bands={BANDS} />
      <CardStack items={MASJID.items} times={TIMES} top={cardsTop} t={t} a={a} />
      <Src text={MASJID.src} top={cardsTop + CARD_H + 30} o={rise(t, a + 1.0)} />
    </Page>
  );
};
