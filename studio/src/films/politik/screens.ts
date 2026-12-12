import type React from 'react';
import {Kind, PHOTOS, Photo} from './kit';
import {Anwar, KianMing, Melaka, Najib} from './screensA';
import {AbangJo, Chong, Hisham, Zahidi} from './screensB';

// The eight screens of the room, in the order the camera turns. hold = seconds on the screen after the camera lands;
// stampAt = when its BERLAKU / CAKAP stamp lands (soft: no slam and no hit sound, for the death notice).
export type Screen = {
  id: string;
  key: string; // poster words, one per line
  kind: Kind;
  hold: number;
  stampAt: number;
  soft?: true;
  photo?: Photo;
  seal?: string;
  group?: string; // floor arc the screen stands on
  Body: React.FC<{u: number}>;
};

export const SCREENS: Screen[] = [
  {id: 'S1', key: 'MELAKA MENGUNDI', kind: 'BERLAKU', hold: 10.4, stampAt: 2.4, seal: 'emblem_melaka_pd.png', group: 'MELAKA', Body: Melaka},
  {id: 'S2', key: 'ANWAR', kind: 'CAKAP', hold: 7.0, stampAt: 3.4, photo: PHOTOS.anwar, group: 'MELAKA', Body: Anwar},
  {id: 'S3', key: 'NAJIB', kind: 'BERLAKU', hold: 10.2, stampAt: 3.3, photo: PHOTOS.najib, group: 'NAJIB', Body: Najib},
  {id: 'S4', key: 'KIAN MING', kind: 'CAKAP', hold: 7.6, stampAt: 4.2, photo: PHOTOS.ong, group: 'NAJIB', Body: KianMing},
  {id: 'S5', key: 'HISHAMMUDDIN', kind: 'CAKAP', hold: 7.2, stampAt: 3.6, photo: PHOTOS.hisham, group: 'NAJIB', Body: Hisham},
  {id: 'S6', key: 'ABANG JO', kind: 'CAKAP', hold: 7.2, stampAt: 4.0, photo: PHOTOS.abangjo, group: 'SARAWAK', Body: AbangJo},
  {id: 'S7', key: 'DAP SARAWAK', kind: 'CAKAP', hold: 7.0, stampAt: 4.4, photo: PHOTOS.chong, group: 'SARAWAK', Body: Chong},
  {id: 'S8', key: 'ZAHIDI', kind: 'BERLAKU', hold: 7.0, stampAt: 3.6, soft: true, photo: PHOTOS.zahidi, Body: Zahidi},
];

export const TALLY: Record<Kind, number> = {
  BERLAKU: SCREENS.filter((s) => s.kind === 'BERLAKU').length,
  CAKAP: SCREENS.filter((s) => s.kind === 'CAKAP').length,
};
