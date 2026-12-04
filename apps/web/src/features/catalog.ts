export type SpeciesType = '电' | '草' | '毒' | '火' | '水' | '飞行' | '一般' | '妖精' | '虫' | '地面';

export interface Species {
  id: number;
  zh: string;
  en: string;
  types: readonly SpeciesType[];
}

export const catalog: readonly Species[] = [
  { id: 1, zh: '妙蛙种子', en: 'Bulbasaur', types: ['草', '毒'] },
  { id: 2, zh: '妙蛙草', en: 'Ivysaur', types: ['草', '毒'] },
  { id: 3, zh: '妙蛙花', en: 'Venusaur', types: ['草', '毒'] },
  { id: 4, zh: '小火龙', en: 'Charmander', types: ['火'] },
  { id: 5, zh: '火恐龙', en: 'Charmeleon', types: ['火'] },
  { id: 6, zh: '喷火龙', en: 'Charizard', types: ['火', '飞行'] },
  { id: 7, zh: '杰尼龟', en: 'Squirtle', types: ['水'] },
  { id: 8, zh: '卡咪龟', en: 'Wartortle', types: ['水'] },
  { id: 9, zh: '水箭龟', en: 'Blastoise', types: ['水'] },
  { id: 10, zh: '绿毛虫', en: 'Caterpie', types: ['虫'] },
  { id: 11, zh: '铁甲蛹', en: 'Metapod', types: ['虫'] },
  { id: 12, zh: '巴大蝶', en: 'Butterfree', types: ['虫', '飞行'] },
  { id: 13, zh: '独角虫', en: 'Weedle', types: ['虫', '毒'] },
  { id: 14, zh: '铁壳蛹', en: 'Kakuna', types: ['虫', '毒'] },
  { id: 15, zh: '大针蜂', en: 'Beedrill', types: ['虫', '毒'] },
  { id: 16, zh: '波波', en: 'Pidgey', types: ['一般', '飞行'] },
  { id: 17, zh: '比比鸟', en: 'Pidgeotto', types: ['一般', '飞行'] },
  { id: 18, zh: '大比鸟', en: 'Pidgeot', types: ['一般', '飞行'] },
  { id: 19, zh: '小拉达', en: 'Rattata', types: ['一般'] },
  { id: 20, zh: '拉达', en: 'Raticate', types: ['一般'] },
  { id: 21, zh: '烈雀', en: 'Spearow', types: ['一般', '飞行'] },
  { id: 22, zh: '大嘴雀', en: 'Fearow', types: ['一般', '飞行'] },
  { id: 23, zh: '阿柏蛇', en: 'Ekans', types: ['毒'] },
  { id: 24, zh: '阿柏怪', en: 'Arbok', types: ['毒'] },
  { id: 25, zh: '皮卡丘', en: 'Pikachu', types: ['电'] },
  { id: 26, zh: '雷丘', en: 'Raichu', types: ['电'] },
  { id: 27, zh: '穿山鼠', en: 'Sandshrew', types: ['地面'] },
  { id: 28, zh: '穿山王', en: 'Sandslash', types: ['地面'] },
  { id: 29, zh: '尼多兰', en: 'Nidoran♀', types: ['毒'] },
  { id: 30, zh: '尼多娜', en: 'Nidorina', types: ['毒'] },
  { id: 31, zh: '尼多后', en: 'Nidoqueen', types: ['毒', '地面'] },
  { id: 32, zh: '尼多朗', en: 'Nidoran♂', types: ['毒'] },
  { id: 33, zh: '尼多力诺', en: 'Nidorino', types: ['毒'] },
  { id: 34, zh: '尼多王', en: 'Nidoking', types: ['毒', '地面'] },
  { id: 35, zh: '皮皮', en: 'Clefairy', types: ['妖精'] },
  { id: 36, zh: '皮可西', en: 'Clefable', types: ['妖精'] },
  { id: 37, zh: '六尾', en: 'Vulpix', types: ['火'] },
  { id: 38, zh: '九尾', en: 'Ninetales', types: ['火'] },
  { id: 39, zh: '胖丁', en: 'Jigglypuff', types: ['一般', '妖精'] },
  { id: 40, zh: '胖可丁', en: 'Wigglytuff', types: ['一般', '妖精'] },
  { id: 41, zh: '超音蝠', en: 'Zubat', types: ['毒', '飞行'] },
  { id: 42, zh: '大嘴蝠', en: 'Golbat', types: ['毒', '飞行'] },
  { id: 43, zh: '走路草', en: 'Oddish', types: ['草', '毒'] },
  { id: 44, zh: '臭臭花', en: 'Gloom', types: ['草', '毒'] },
  { id: 45, zh: '霸王花', en: 'Vileplume', types: ['草', '毒'] },
  { id: 46, zh: '派拉斯', en: 'Paras', types: ['虫', '草'] },
  { id: 47, zh: '派拉斯特', en: 'Parasect', types: ['虫', '草'] },
  { id: 48, zh: '毛球', en: 'Venonat', types: ['虫', '毒'] },
  { id: 49, zh: '摩鲁蛾', en: 'Venomoth', types: ['虫', '毒'] },
  { id: 50, zh: '地鼠', en: 'Diglett', types: ['地面'] },
];

export const dexNumber = (id: number) => String(id).padStart(3, '0');
