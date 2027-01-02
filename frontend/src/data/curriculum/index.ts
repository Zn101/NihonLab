import { UnitDeck } from '../../types/domain';
import { DEMO_UNIT_1_CARDS } from './n5Unit1';
import { UNIT_2_CARDS, UNIT_3_CARDS } from './n5Units2To3';
import { UNITS_4_TO_10_DECKS } from './n5Units4To10';
import { N4_BRIDGE_UNITS_11_TO_13 } from './n4Units11To13';
import { N4_UNITS_14_TO_16 } from './n4Units14To16';
import { N3_BRIDGE_UNITS_17_TO_19 } from './n3Units17To19';

export const UNIT_DECKS: Record<number, UnitDeck> = {
  1: {
    unitNumber: 1,
    level: 'n5',
    title: { vi: 'Unit 1 · Giới thiệu bản thân', en: 'Unit 1 · Introductions' },
    jpTitle: 'はじめまして',
    canDo: {
      vi: 'Tôi có thể tự giới thiệu tên, quốc tịch, trường học/công ty và đáp lại lời chào lịch sự.',
      en: 'I can introduce my name, nationality, and school/company and reply politely.',
    },
    allowRomajiBridge: true,
    cards: DEMO_UNIT_1_CARDS,
  },
  2: {
    unitNumber: 2,
    level: 'n5',
    title: { vi: 'Unit 2 · Gọi đồ uống & món ăn', en: 'Unit 2 · Ordering at a Café' },
    jpTitle: 'カフェで ちゅうもん',
    canDo: {
      vi: 'Tôi có thể gọi đồ uống, hỏi giá bằng いくら và dùng trợ từ を khi ăn/uống.',
      en: 'I can order a drink/meal, ask prices with いくら, and use を for eating/drinking.',
    },
    allowRomajiBridge: false,
    cards: UNIT_2_CARDS,
  },
  3: {
    unitNumber: 3,
    level: 'n5',
    title: { vi: 'Unit 3 · Lịch trình & Giờ giấc', en: 'Unit 3 · Daily Routine & Time' },
    jpTitle: 'まいにちの せいかつ',
    canDo: {
      vi: 'Tôi có thể nói giờ giấc, khung giờ mở cửa (～から～まで) và thói quen hàng ngày.',
      en: 'I can tell time, express opening hours (～から～まで), and describe daily routines.',
    },
    allowRomajiBridge: false,
    cards: UNIT_3_CARDS,
  },
  ...UNITS_4_TO_10_DECKS,
  ...N4_BRIDGE_UNITS_11_TO_13,
  ...N4_UNITS_14_TO_16,
  ...N3_BRIDGE_UNITS_17_TO_19,
};

export const UNIT_NUMBERS = Object.keys(UNIT_DECKS)
  .map(Number)
  .sort((a, b) => a - b);

export { DEMO_UNIT_1_CARDS, UNIT_2_CARDS, UNIT_3_CARDS };
export * from './kanaData';
