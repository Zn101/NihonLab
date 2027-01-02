import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../../types/domain';
import { speakJapanese } from '../../utils/japaneseAudio';
import { useLearningState } from '../../context/LearningStateContext';

interface MinimalPair {
  id: string;
  ruleType: 'long_vowel' | 'small_tsu';
  shortWord: { kana: string; kanji?: string; morae: string; meaning: LocalizedText };
  longWord: { kana: string; kanji?: string; morae: string; meaning: LocalizedText };
  tip: LocalizedText;
}

const MINIMAL_PAIRS: MinimalPair[] = [
  {
    id: 'obasan',
    ruleType: 'long_vowel',
    shortWord: { kana: 'おばさん', morae: 'お・ば・さ・ん (4)', meaning: { vi: 'Cô / Dì', en: 'Aunt' } },
    longWord: { kana: 'おばあさん', morae: 'お・ば・あ・さ・ん (5)', meaning: { vi: 'Bà nội / Bà ngoại', en: 'Grandmother' } },
    tip: { vi: 'Trường âm あ kéo dài thêm đúng 1 phách ở giữa từ.', en: 'Long vowel あ holds for 1 extra beat.' },
  },
  {
    id: 'ojisan',
    ruleType: 'long_vowel',
    shortWord: { kana: 'おじさん', morae: 'お・じ・さ・ん (4)', meaning: { vi: 'Chú / Bác trai', en: 'Uncle' } },
    longWord: { kana: 'おじいさん', morae: 'お・じ・い・さ・ん (5)', meaning: { vi: 'Ông nội / Ông ngoại', en: 'Grandfather' } },
    tip: { vi: 'Phát âm thiếu 1 nhịp い là gọi nhầm "Ông" thành "Chú"!', en: 'Dropping the extra い turns Grandfather into Uncle!' },
  },
  {
    id: 'biru',
    ruleType: 'long_vowel',
    shortWord: { kana: 'ビル', morae: 'ビ・ル (2)', meaning: { vi: 'Tòa nhà cao tầng', en: 'Building' } },
    longWord: { kana: 'ビール', morae: 'ビ・ー・ル (3)', meaning: { vi: 'Bia', en: 'Beer' } },
    tip: { vi: 'Trong Katakana, dấu gạch ngang ー kéo dài nguyên âm đứng trước 1 phách.', en: 'In Katakana, ー extends the preceding vowel by 1 beat.' },
  },
  {
    id: 'kite',
    ruleType: 'small_tsu',
    shortWord: { kana: 'きて', kanji: '来て', morae: 'き・て (2)', meaning: { vi: 'Hãy đến (thể て)', en: 'Come (て-form)' } },
    longWord: { kana: 'きって', kanji: '切手', morae: 'き・っ・て (3)', meaning: { vi: 'Con tem bưu điện', en: 'Postage stamp' } },
    tip: { vi: 'Âm ngắt っ tạo 1 nhịp ngừng rõ trước phụ âm t (ki-t-te).', en: 'Small っ adds a crisp 1-beat pause before t (ki-t-te).' },
  },
  {
    id: 'oto',
    ruleType: 'small_tsu',
    shortWord: { kana: 'おと', kanji: '音', morae: 'お・と (2)', meaning: { vi: 'Âm thanh', en: 'Sound' } },
    longWord: { kana: 'おっと', kanji: '夫', morae: 'お・っ・と (3)', meaning: { vi: 'Chồng (của tôi)', en: 'Husband' } },
    tip: { vi: 'Nghe kỹ nhịp ngừng っ giữa お và と.', en: 'Listen for the stopped beat っ between お and と.' },
  },
  {
    id: 'saka',
    ruleType: 'small_tsu',
    shortWord: { kana: 'さか', kanji: '坂', morae: 'さ・か (2)', meaning: { vi: 'Con dốc', en: 'Slope / Hill' } },
    longWord: { kana: 'さっか', kanji: '作家', morae: 'さ・っ・か (3)', meaning: { vi: 'Nhà văn / Tác giả', en: 'Author / Writer' } },
    tip: { vi: 'っ nhân đôi phụ âm k: sa-k-ka (3 phách).', en: 'Small っ doubles the k consonant: sa-k-ka (3 beats).' },
  },
  {
    id: 'yuki',
    ruleType: 'long_vowel',
    shortWord: { kana: 'ゆき', kanji: '雪', morae: 'ゆ・き (2)', meaning: { vi: 'Tuyết', en: 'Snow' } },
    longWord: { kana: 'ゆうき', kanji: '勇気', morae: 'ゆ・う・き (3)', meaning: { vi: 'Lòng dũng cảm', en: 'Courage' } },
    tip: { vi: 'ゆ (ngắn) vs ゆう (kéo dài 2 phách).', en: 'ゆ (short) vs ゆう (held 2 beats).' },
  },
  {
    id: 'koko',
    ruleType: 'long_vowel',
    shortWord: { kana: 'ここ', morae: 'こ・こ (2)', meaning: { vi: 'Ở đây', en: 'Here' } },
    longWord: { kana: 'こうこう', kanji: '高校', morae: 'こ・う・こ・う (4)', meaning: { vi: 'Trường cấp 3', en: 'High school' } },
    tip: { vi: 'お + う đọc thành âm "ô" kéo dài (こう = kō).', en: 'お + う is pronounced as a long "ō" (こう = kō).' },
  },
];

export const MinimalPairEarTrainer: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity } = useLearningState();

  const [round, setRound] = useState(0);
  const [targetSide, setTargetSide] = useState<'short' | 'long'>('long');
  const [picked, setPicked] = useState<'short' | 'long' | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const pair = MINIMAL_PAIRS[round % MINIMAL_PAIRS.length];
  const targetWord = targetSide === 'short' ? pair.shortWord : pair.longWord;

  const playTarget = () => {
    speakJapanese(targetWord.kana);
  };

  const handlePick = (side: 'short' | 'long') => {
    if (picked) return;
    setPicked(side);
    const nextTotal = total + 1;
    setTotal(nextTotal);
    if (side === targetSide) {
      const nextScore = score + 1;
      setScore(nextScore);
      if (nextScore % 5 === 0) {
        completeStudyActivity();
      }
    }
  };

  const handleNext = () => {
    const nextRound = round + 1;
    const nextSide: 'short' | 'long' = (nextRound * 3 + score) % 2 === 0 ? 'short' : 'long';
    setRound(nextRound);
    setTargetSide(nextSide);
    setPicked(null);
    const nextPair = MINIMAL_PAIRS[nextRound % MINIMAL_PAIRS.length];
    speakJapanese(nextSide === 'short' ? nextPair.shortWord.kana : nextPair.longWord.kana);
  };

  return (
    <div className="bg-white border border-[#1C242B] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4">
        <div>
          <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Luyện tai phân biệt Trường âm (ー) & Âm ngắt (っ)'
              : 'Long-Vowel (ー) & Small-Tsu (っ) Ear Trainer'}
          </h2>
          <p className="text-xs text-[#5A6570] mt-1">
            {locale === 'vi'
              ? 'Bẫy nghe số 1 của đề thi N5/N4: nghe 1 từ và phân biệt xem có kéo dài hay có âm ngắt っ không.'
              : 'Top N5/N4 listening trap: hear a word and identify whether it has a long vowel or small っ pause.'}
          </p>
        </div>
        <span className="text-xs font-mono font-semibold text-[#1E3A5F]">
          {locale === 'vi' ? 'Đúng:' : 'Score:'} {score} / {total}
        </span>
      </div>

      <div className="bg-[#F7F6F2] border border-[#D8D4C9] p-5 text-center space-y-3">
        <span className="inline-block text-xs font-semibold text-[#C83E2B]">
          {pair.ruleType === 'long_vowel'
            ? locale === 'vi'
              ? 'Cặp đối lập: Nguyên âm ngắn vs Trường âm'
              : 'Contrast: Short vs Long Vowel'
            : locale === 'vi'
            ? 'Cặp đối lập: Thường vs Âm ngắt (っ)'
            : 'Contrast: Single vs Geminate (っ)'}
        </span>
        <div>
          <button
            type="button"
            onClick={playTarget}
            className="px-6 py-3 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
          >
            {locale === 'vi' ? 'Nghe từ mục tiêu' : 'Play Target Word'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(['short', 'long'] as const).map((side) => {
          const item = side === 'short' ? pair.shortWord : pair.longWord;
          let style = 'border-[#1C242B] bg-white hover:bg-[#F7F6F2]';
          if (picked) {
            if (side === targetSide) {
              style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]';
            } else if (side === picked) {
              style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
            } else {
              style = 'border-[#E5E2D9] bg-[#F7F6F2] opacity-70';
            }
          }
          return (
            <button
              key={side}
              type="button"
              disabled={!!picked}
              onClick={() => handlePick(side)}
              className={`p-4 border text-left space-y-1 cursor-pointer ${style}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif-jp text-2xl font-bold">{item.kana}</span>
                {item.kanji && (
                  <span className="font-serif-jp text-sm text-[#5A6570]">{item.kanji}</span>
                )}
              </div>
              <div className="text-xs font-medium text-[#34404A]">{item.meaning[locale]}</div>
              {picked && (
                <div className="text-[11px] font-mono text-[#1E3A5F] pt-1">{item.morae}</div>
              )}
            </button>
          );
        })}
      </div>

      {picked && (
        <div
          className={`px-4 py-3 text-sm border-l-2 space-y-2 ${
            picked === targetSide
              ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
              : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
          }`}
        >
          <div className="font-semibold">
            {picked === targetSide
              ? locale === 'vi'
                ? `Chính xác! Đáp án là ${targetWord.kana} (${targetWord.meaning.vi}).`
                : `Correct! That was ${targetWord.kana} (${targetWord.meaning.en}).`
              : locale === 'vi'
              ? `Chưa đúng — audio đọc ${targetWord.kana} (${targetWord.meaning.vi}).`
              : `Not quite — audio played ${targetWord.kana} (${targetWord.meaning.en}).`}
          </div>
          <p className="text-xs">{pair.tip[locale]}</p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
            <button
              type="button"
              onClick={() => speakJapanese(pair.shortWord.kana)}
              className="font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
            >
              {locale === 'vi' ? `Nghe so sánh: ${pair.shortWord.kana}` : `Compare: ${pair.shortWord.kana}`}
            </button>
            <button
              type="button"
              onClick={() => speakJapanese(pair.longWord.kana)}
              className="font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
            >
              {locale === 'vi' ? `Nghe so sánh: ${pair.longWord.kana}` : `Compare: ${pair.longWord.kana}`}
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-end pt-2 border-t border-[#E5E2D9]">
        <button
          type="button"
          onClick={handleNext}
          className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
        >
          {locale === 'vi' ? 'Cặp tiếp theo →' : 'Next pair →'}
        </button>
      </div>
    </div>
  );
};
