export type SpeciesType = '电' | '草' | '毒' | '火' | '水' | '飞行' | '一般' | '妖精' | '超能力';

export interface Species {
  id: number;
  zh: string;
  en: string;
  hasArtwork?: boolean;
  types: readonly SpeciesType[];
}

export const catalog: readonly Species[] = [
  { id: 25, hasArtwork: true, zh: '皮卡丘', en: 'Pikachu', types: ['电'] },
  { id: 1, hasArtwork: true, zh: '妙蛙种子', en: 'Bulbasaur', types: ['草', '毒'] },
  { id: 4, hasArtwork: true, zh: '小火龙', en: 'Charmander', types: ['火'] },
  { id: 7, hasArtwork: true, zh: '杰尼龟', en: 'Squirtle', types: ['水'] },
  { id: 6, hasArtwork: true, zh: '喷火龙', en: 'Charizard', types: ['火', '飞行'] },
  { id: 133, zh: '伊布', en: 'Eevee', types: ['一般'] },
  { id: 39, hasArtwork: true, zh: '胖丁', en: 'Jigglypuff', types: ['一般', '妖精'] },
  { id: 143, zh: '卡比兽', en: 'Snorlax', types: ['一般'] },
  { id: 54, zh: '可达鸭', en: 'Psyduck', types: ['水'] },
  { id: 150, zh: '超梦', en: 'Mewtwo', types: ['超能力'] },
];

export const dexNumber = (id: number) => String(id).padStart(3, '0');
