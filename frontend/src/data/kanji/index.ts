import { JlptLevel, KanjiItem } from '../../types/domain';
import { KANJI_CATEGORIES, N5_KANJI_100 } from './n5Kanji100';
import { N4_KANJI_60 } from './n4Kanji60';
import { N3_KANJI_40 } from './n3Kanji40';

export const KANJI_BY_LEVEL: Record<JlptLevel, KanjiItem[]> = {
  n5: N5_KANJI_100,
  n4: N4_KANJI_60,
  n3: N3_KANJI_40,
};

export const ALL_KANJI: KanjiItem[] = [...N5_KANJI_100, ...N4_KANJI_60, ...N3_KANJI_40];

export { KANJI_CATEGORIES, N5_KANJI_100, N4_KANJI_60, N3_KANJI_40 };
