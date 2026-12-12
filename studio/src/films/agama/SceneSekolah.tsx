import React from 'react';
import {SEKOLAH} from './data';
import {Band, CARD_H, CardStack, Page, SlideWindow, cardTimes} from './Cards';
import {Kicker, Src, rise} from './ui';

// SA: slide 224 (RM191 juta, wording verbatim), highlighter through the bullet, then the RM14 juta card with last year's figure.
const WIN = {top: 330, h: 460, x0: 0.08, x1: 0.92, y0: 0.435};
const TIMES = cardTimes(1, 5.6, 1);
const BANDS: Band[] = [
  {x0: 0.115, x1: 0.63, cy: 0.49, hh: 0.085, from: 0.9, to: 1.6},
  {x0: 0.13, x1: 0.88, cy: 0.696, hh: 0.037, from: 1.8, to: 2.8},
  {x0: 0.13, x1: 0.84, cy: 0.734, hh: 0.037, from: 2.8, to: 3.8},
  {x0: 0.13, x1: 0.75, cy: 0.771, hh: 0.037, from: 3.8, to: 4.7},
  {x0: 0.13, x1: 0.37, cy: 0.809, hh: 0.037, from: 4.7, to: 5.3},
];

export const SekolahScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const cardsTop = WIN.top + WIN.h + 40;
  return (
    <Page t={t} a={a} b={b} tab={0}>
      <Kicker text={SEKOLAH.kicker} t={t} s={a} />
      <SlideWindow file={SEKOLAH.slide} top={WIN.top} h={WIN.h} x0={WIN.x0} x1={WIN.x1} y0={WIN.y0} lt={lt} o={rise(t, a + 0.2, 0.6)} bands={BANDS} />
      <CardStack items={SEKOLAH.items} times={TIMES} top={cardsTop} t={t} a={a} />
      <Src text={SEKOLAH.src} top={cardsTop + CARD_H + 30} o={rise(t, a + 1.0)} />
    </Page>
  );
};
