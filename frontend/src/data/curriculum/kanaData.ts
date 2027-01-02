import { LocalizedText } from '../../types/domain';

export interface KanaChar {
  hiragana: string;
  katakana: string;
  romaji: string;
  row: string;
  tip?: LocalizedText;
}

export const KANA_ROWS = ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa'] as const;

export const KANA_CHART: KanaChar[] = [
  // a-row
  { hiragana: 'あ', katakana: 'ア', romaji: 'a', row: 'a', tip: { vi: 'Đọc "a" ngắn, mở miệng tự nhiên', en: 'Short "a" as in father' } },
  { hiragana: 'い', katakana: 'イ', romaji: 'i', row: 'a', tip: { vi: 'Đọc "i" như tiếng Việt', en: '"ee" as in see' } },
  { hiragana: 'う', katakana: 'ウ', romaji: 'u', row: 'a', tip: { vi: 'Đọc "ư/u" nhẹ, không chu môi mạnh', en: 'Unrounded "u"' } },
  { hiragana: 'え', katakana: 'エ', romaji: 'e', row: 'a', tip: { vi: 'Đọc "ê/e" gọn', en: '"e" as in met' } },
  { hiragana: 'お', katakana: 'オ', romaji: 'o', row: 'a', tip: { vi: 'Đọc "ô" ngắn', en: 'Short "o" as in more' } },
  // ka-row
  { hiragana: 'か', katakana: 'カ', romaji: 'ka', row: 'ka' },
  { hiragana: 'き', katakana: 'キ', romaji: 'ki', row: 'ka' },
  { hiragana: 'く', katakana: 'ク', romaji: 'ku', row: 'ka' },
  { hiragana: 'け', katakana: 'ケ', romaji: 'ke', row: 'ka' },
  { hiragana: 'こ', katakana: 'コ', romaji: 'ko', row: 'ka' },
  // sa-row
  { hiragana: 'さ', katakana: 'サ', romaji: 'sa', row: 'sa' },
  { hiragana: 'し', katakana: 'シ', romaji: 'shi', row: 'sa', tip: { vi: 'シ (shi) có 2 nét ngang hơn ツ (tsu)', en: 'シ (shi) aligns horizontally vs ツ (tsu) vertically' } },
  { hiragana: 'す', katakana: 'ス', romaji: 'su', row: 'sa' },
  { hiragana: 'せ', katakana: 'セ', romaji: 'se', row: 'sa' },
  { hiragana: 'そ', katakana: 'ソ', romaji: 'so', row: 'sa', tip: { vi: 'ソ (so) nét hướng xuống từ trên, khác ン (n) từ trái', en: 'ソ (so) strokes align vertically from top vs ン (n) from left' } },
  // ta-row
  { hiragana: 'た', katakana: 'タ', romaji: 'ta', row: 'ta' },
  { hiragana: 'ち', katakana: 'チ', romaji: 'chi', row: 'ta' },
  { hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', row: 'ta', tip: { vi: 'ツ (tsu) nét đi từ trên xuống, khác シ (shi)', en: 'ツ (tsu) strokes align vertically from top vs シ (shi)' } },
  { hiragana: 'て', katakana: 'テ', romaji: 'te', row: 'ta' },
  { hiragana: 'と', katakana: 'ト', romaji: 'to', row: 'ta' },
  // na-row
  { hiragana: 'な', katakana: 'ナ', romaji: 'na', row: 'na' },
  { hiragana: 'に', katakana: 'ニ', romaji: 'ni', row: 'na' },
  { hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', row: 'na' },
  { hiragana: 'ね', katakana: 'ネ', romaji: 'ne', row: 'na' },
  { hiragana: 'の', katakana: 'ノ', romaji: 'no', row: 'na' },
  // ha-row
  { hiragana: 'は', katakana: 'ハ', romaji: 'ha', row: 'ha', tip: { vi: 'Khi làm trợ từ chủ đề, は đọc là "wa"', en: 'As the topic particle, は is pronounced "wa"' } },
  { hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', row: 'ha' },
  { hiragana: 'ふ', katakana: 'フ', romaji: 'fu', row: 'ha' },
  { hiragana: 'へ', katakana: 'ヘ', romaji: 'he', row: 'ha', tip: { vi: 'Khi làm trợ từ chỉ hướng, へ đọc là "e"', en: 'As the direction particle, へ is pronounced "e"' } },
  { hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', row: 'ha' },
  // ma-row
  { hiragana: 'ま', katakana: 'マ', romaji: 'ma', row: 'ma' },
  { hiragana: 'み', katakana: 'ミ', romaji: 'mi', row: 'ma' },
  { hiragana: 'む', katakana: 'ム', romaji: 'mu', row: 'ma' },
  { hiragana: 'め', katakana: 'メ', romaji: 'me', row: 'ma' },
  { hiragana: 'も', katakana: 'モ', romaji: 'mo', row: 'ma' },
  // ya-row
  { hiragana: 'や', katakana: 'ヤ', romaji: 'ya', row: 'ya' },
  { hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', row: 'ya' },
  { hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', row: 'ya' },
  // ra-row
  { hiragana: 'ら', katakana: 'ラ', romaji: 'ra', row: 'ra' },
  { hiragana: 'り', katakana: 'リ', romaji: 'ri', row: 'ra' },
  { hiragana: 'る', katakana: 'ル', romaji: 'ru', row: 'ra' },
  { hiragana: 'れ', katakana: 'レ', romaji: 're', row: 'ra' },
  { hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', row: 'ra' },
  // wa-row
  { hiragana: 'わ', katakana: 'ワ', romaji: 'wa', row: 'wa' },
  { hiragana: 'を', katakana: 'ヲ', romaji: 'o', row: 'wa', tip: { vi: 'Trợ từ tân ngữ を đọc là "o" (gõ "wo" trên bàn phím)', en: 'Object particle を is pronounced "o" (type "wo" on IME)' } },
  { hiragana: 'ん', katakana: 'ン', romaji: 'n', row: 'wa', tip: { vi: 'Âm mũi ん tính là 1 phách đầy đủ (ni-ho-n-ji-n = 5 phách)', en: 'Syllabic ん counts as 1 full beat (ni-ho-n-ji-n = 5 beats)' } },
];

export const ORTHOGRAPHIC_RULES: {
  rule: LocalizedText;
  exampleJp: string;
  exampleRomaji: string;
  detail: LocalizedText;
}[] = [
  {
    rule: { vi: '3 trợ từ viết khác cách đọc', en: '3 Particle Spelling Exceptions' },
    exampleJp: 'わたしは パンを たべます',
    exampleRomaji: 'watashi wa pan o tabemasu',
    detail: {
      vi: 'Trợ từ chủ đề は đọc "wa"; hướng へ đọc "e"; tân ngữ を đọc "o".',
      en: 'Topic は is pronounced "wa"; direction へ is "e"; object を is "o".',
    },
  },
  {
    rule: { vi: 'Trường âm (kéo dài 2 phách)', en: 'Long Vowels (2 full beats)' },
    exampleJp: 'せんせい / コーヒー',
    exampleRomaji: 'sensee / kōhī',
    detail: {
      vi: 'Hiragana kéo dài bằng い/う (せんせい, がくせい); Katakana dùng gạch ngang ー.',
      en: 'Hiragana lengthens with い/う (sensei, gakusei); Katakana uses ー.',
    },
  },
  {
    rule: { vi: 'Âm ngắt っ nhỏ (nghỉ 1 phách)', en: 'Small っ (1-beat silent pause)' },
    exampleJp: 'いっさい / はっさい',
    exampleRomaji: 'issai / hassai',
    detail: {
      vi: 'Gấp đôi phụ âm đứng sau (1 tuổi = いっさい, 8 tuổi = はっさい).',
      en: 'Doubles the following consonant (1 yr = issai, 8 yrs = hassai).',
    },
  },
  {
    rule: { vi: 'Âm mũi ん (1 phách riêng)', en: 'Syllabic ん (its own full beat)' },
    exampleJp: 'にほんじん',
    exampleRomaji: 'ni-ho-n-ji-n',
    detail: {
      vi: 'Mỗi chữ Kana là 1 phách đều nhau: に-ほ-ん-じ-ん (5 phách).',
      en: 'Every Kana gets 1 even beat: ni-ho-n-ji-n (5 beats).',
    },
  },
];

export interface KanaCheckItem {
  id: number;
  promptChar: string;
  script: 'Hiragana' | 'Katakana';
  acceptedRomaji: string[];
  options: string[];
  correctRomaji: string;
}

/**
 * 10-question Kana Check (>= 90% = 9/10 required per SRS v1.3 FR-10)
 * Covers core Hiragana, Katakana, and common look-alikes (シ/ツ, ソ/ン).
 */
export const KANA_CHECK_QUESTIONS: KanaCheckItem[] = [
  { id: 1, promptChar: 'あ', script: 'Hiragana', acceptedRomaji: ['a'], options: ['a', 'o', 'e', 'u'], correctRomaji: 'a' },
  { id: 2, promptChar: 'く', script: 'Hiragana', acceptedRomaji: ['ku'], options: ['ke', 'ki', 'ku', 'ko'], correctRomaji: 'ku' },
  { id: 3, promptChar: 'し', script: 'Hiragana', acceptedRomaji: ['shi', 'si'], options: ['chi', 'shi', 'tsu', 'su'], correctRomaji: 'shi' },
  { id: 4, promptChar: 'の', script: 'Hiragana', acceptedRomaji: ['no'], options: ['me', 'nu', 'no', 'wa'], correctRomaji: 'no' },
  { id: 5, promptChar: 'は', script: 'Hiragana', acceptedRomaji: ['ha', 'wa'], options: ['ho', 'ha', 'ma', 'na'], correctRomaji: 'ha' },
  { id: 6, promptChar: 'も', script: 'Hiragana', acceptedRomaji: ['mo'], options: ['ma', 'mo', 'mi', 'mu'], correctRomaji: 'mo' },
  { id: 7, promptChar: 'ア', script: 'Katakana', acceptedRomaji: ['a'], options: ['a', 'ma', 'ya', 'te'], correctRomaji: 'a' },
  { id: 8, promptChar: 'シ', script: 'Katakana', acceptedRomaji: ['shi', 'si'], options: ['tsu', 'shi', 'so', 'n'], correctRomaji: 'shi' },
  { id: 9, promptChar: 'ツ', script: 'Katakana', acceptedRomaji: ['tsu', 'tu'], options: ['shi', 'so', 'tsu', 'n'], correctRomaji: 'tsu' },
  { id: 10, promptChar: 'ン', script: 'Katakana', acceptedRomaji: ['n'], options: ['so', 'n', 'no', 'ri'], correctRomaji: 'n' },
];
