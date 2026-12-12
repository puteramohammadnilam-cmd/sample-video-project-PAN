// Every word of the KM Subang hero in one place (drawn and checked by Bank3D). Facts: research/kmsubang_facts.md.
// Advisor MUST 5: each status row carries its source and date; "tiada tarikh siap diumumkan", never "belum buat".
// PENDING: kolam source date (RTM), any newer status (late Nov / 1 Dis) from the fact agent.
export type BoardText = {id: string; title: string; where: string; status: string; done: string; chip: string; src: string};

export const BOARDS: BoardText[] = [
  {
    id: 'ban',
    title: 'NAIKKAN BAN',
    where: 'SUNGAI PELEMPAS',
    status: 'PERUNTUKAN AKAN DIMOHON, 4 NOV',
    done: 'SIAP: TIADA TARIKH',
    chip: 'Peruntukan bawah RM1 juta akan dimohon. Tiada tarikh siap diumumkan.',
    src: 'SUMBER: IZHAM HASHIM, EXCO SELANGOR, VIA THE STAR, 4 NOV',
  },
  {
    id: 'dalam',
    title: 'DALAMKAN SUNGAI',
    where: 'SUNGAI PELEMPAS',
    status: 'DIJADUAL MULA 12 NOV',
    done: 'SIAP: TIADA TARIKH',
    chip: 'Kerja dalamkan Sungai Pelempas dijadual mula 12 Nov. Tiada tarikh siap diumumkan.',
    src: 'SUMBER: BERNAMA, 11 NOV',
  },
  {
    id: 'kolam',
    title: 'KOLAM TADAHAN',
    where: 'SEMENTARA. LOKASI BELUM DINYATAKAN',
    status: 'DIRANCANG',
    done: 'SIAP: TIADA TARIKH',
    chip: 'Kolam tadahan sementara dirancang. Tiada tarikh siap diumumkan.',
    src: 'SUMBER: R. RAMANAN, MP SUNGAI BULOH, VIA RTM, 3 NOV',
  },
];

export const LINES = {
  promise: 'Pada 4 Nov, exco Selangor kata ban Sungai Pelempas akan dinaikkan 0.5 hingga 1 meter.',
  close: 'Tiga kerja segera diumumkan November. Tiada satu pun ada tarikh siap.',
};
export const HERO_SRC = {
  promise: 'SUMBER: IZHAM HASHIM, EXCO SELANGOR, VIA THE STAR, 4 NOV',
  close: 'DISEMAK PAKSI, 1 DIS, 11.30 MALAM: TIADA TARIKH SIAP DITEMUI',
};
