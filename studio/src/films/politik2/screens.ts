import type React from 'react';
import {Kind, PHOTOS, Photo} from './kit';
import {BajetSabah, ChongContempt, Kuil, Ugutan} from './screensA';
import {Kelantan, Loke, Myanmar, Warisan} from './screensB';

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
  {id: 'S1', key: 'KES CHONG', kind: 'BERLAKU', hold: 11.6, stampAt: 4.6, photo: PHOTOS.chong, group: 'SARAWAK', Body: ChongContempt},
  {id: 'S2', key: 'UGUT BUNUH', kind: 'BERLAKU', hold: 10.4, stampAt: 4.6, seal: 'emblem_sarawak_pd.png', group: 'SARAWAK', Body: Ugutan},
  {id: 'S3', key: 'KUIL RM173,365', kind: 'CAKAP', hold: 10.8, stampAt: 4.2, photo: PHOTOS.kong, group: 'SARAWAK', Body: Kuil},
  {id: 'S4', key: 'BAJET SABAH', kind: 'BERLAKU', hold: 9.8, stampAt: 3.6, photo: PHOTOS.masidi, group: 'SABAH', Body: BajetSabah},
  {id: 'S5', key: 'HAK 40%', kind: 'CAKAP', hold: 9.6, stampAt: 4.0, photo: PHOTOS.lisa, group: 'SABAH', Body: Warisan},
  {id: 'S6', key: 'MB DITENDANG', kind: 'BERLAKU', hold: 11.2, stampAt: 4.6, photo: PHOTOS.nass, group: 'KELANTAN', Body: Kelantan},
  {id: 'S7', key: 'LOKE CUTI', kind: 'CAKAP', hold: 10.0, stampAt: 4.4, photo: PHOTOS.loke, group: 'PUTRAJAYA', Body: Loke},
  {id: 'S8', key: 'TAHANAN MYANMAR', kind: 'CAKAP', hold: 9.4, stampAt: 4.0, seal: 'emblem_putrajaya_ccbysa.png', group: 'PUTRAJAYA', Body: Myanmar},
];

export const TALLY: Record<Kind, number> = {
  BERLAKU: SCREENS.filter((s) => s.kind === 'BERLAKU').length,
  CAKAP: SCREENS.filter((s) => s.kind === 'CAKAP').length,
};
