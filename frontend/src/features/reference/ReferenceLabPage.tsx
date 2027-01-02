import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { KanjiCategory, KanjiItem, Locale } from '@/types/domain';
import {
  KANJI_CATEGORIES,
  N5_KANJI_100,
  N4_KANJI_60,
  N3_KANJI_40,
} from './data/kanji';
import { N5_GRAMMAR_PATTERNS, N5_PARTICLES } from './data/n5GrammarSheet';
import { KanjiWritingPad } from './components/KanjiWritingPad';
import { speakJapanese } from '@/lib/japaneseAudio';
import { useLearningState } from '@/app/LearningStateContext';

type LabTab = 'kanji' | 'quiz' | 'grammar';
type KanjiLevel = 'n5' | 'n4' | 'n3';

export const ReferenceLabPage: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity, recordMistake } = useLearningState();

  const [tab, setTab] = useState<LabTab>('kanji');
  const [kanjiLevel, setKanjiLevel] = useState<KanjiLevel>('n5');
  const [grammarLevel, setGrammarLevel] = useState<'all' | 'n5' | 'n4' | 'n3'>('all');
  const [category, setCategory] = useState<'all' | KanjiCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem>(N5_KANJI_100[0]);

  const activeKanjiSet =
    kanjiLevel === 'n3' ? N3_KANJI_40 : kanjiLevel === 'n4' ? N4_KANJI_60 : N5_KANJI_100;

  const switchKanjiLevel = (lvl: KanjiLevel) => {
    setKanjiLevel(lvl);
    setCategory('all');
    setQuery('');
    setSelectedKanji(
      lvl === 'n3' ? N3_KANJI_40[0] : lvl === 'n4' ? N4_KANJI_60[0] : N5_KANJI_100[0]
    );
  };

  // --- 10-Question Kanji Quiz State ---
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizPool, setQuizPool] = useState<KanjiItem[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizChosen, setQuizChosen] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredKanji = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeKanjiSet.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.char.includes(q) ||
        item.hanViet.toLowerCase().includes(q) ||
        item.meaning.vi.toLowerCase().includes(q) ||
        item.meaning.en.toLowerCase().includes(q) ||
        item.onyomi.toLowerCase().includes(q) ||
        item.kunyomi.toLowerCase().includes(q) ||
        item.examples.some((ex) => ex.word.includes(q) || ex.reading.includes(q))
      );
    });
  }, [activeKanjiSet, category, query]);

  const startKanjiQuiz = () => {
    const base = filteredKanji.length >= 10 ? filteredKanji : activeKanjiSet;
    const shuffled = [...base].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuizPool(shuffled);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizChosen(null);
    setQuizFinished(false);
    setQuizStarted(true);
  };

  const currentQuizItem = quizPool[quizIndex];
  const quizOptions = useMemo(() => {
    if (!currentQuizItem) return [];
    const distractors = activeKanjiSet.filter((k) => k.char !== currentQuizItem.char)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [currentQuizItem, ...distractors].sort(() => Math.random() - 0.5);
  }, [activeKanjiSet, currentQuizItem, quizIndex]);

  const handleQuizAnswer = (picked: KanjiItem) => {
    if (!currentQuizItem || quizChosen) return;
    setQuizChosen(picked.char);
    const ok = picked.char === currentQuizItem.char;
    if (ok) {
      setQuizScore((s) => s + 1);
      speakJapanese(currentQuizItem.examples[0].reading);
    } else {
      recordMistake({
        id: `kanji-${currentQuizItem.char}`,
        questionJp: `Kanji 「${currentQuizItem.char}」 (${currentQuizItem.hanViet})`,
        wrongChosen: `${picked.hanViet} — ${picked.meaning.vi}`,
        correctAnswer: `${currentQuizItem.hanViet} — ${currentQuizItem.meaning.vi}`,
        options: quizOptions.map((o) => `${o.hanViet} — ${o.meaning.vi}`),
        explanation: {
          vi: `${currentQuizItem.char} (${currentQuizItem.hanViet}): ${currentQuizItem.meaning.vi}. Ví dụ: ${currentQuizItem.examples[0].word} (${currentQuizItem.examples[0].reading}).`,
          en: `${currentQuizItem.char}: ${currentQuizItem.meaning.en} (${currentQuizItem.mnemonicEn}). Ex: ${currentQuizItem.examples[0].word} (${currentQuizItem.examples[0].reading}).`,
        },
        topicTag: 'kanji_n5',
      });
    }
  };

  const handleQuizNext = () => {
    if (quizIndex + 1 >= quizPool.length) {
      setQuizFinished(true);
      completeStudyActivity();
    } else {
      setQuizIndex((i) => i + 1);
      setQuizChosen(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D8D4C9] pb-5 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Kho Tra Cứu JLPT N5–N3 · 200 Kanji & Ngữ Pháp'
              : 'JLPT N5–N3 Reference Lab · 200 Kanji & Grammar'}
          </h1>
          <p className="mt-2 text-sm text-[#5A6570] max-w-2xl">
            {locale === 'vi'
              ? 'Tra cứu nhanh 100 Kanji N5 + 60 Kanji N4 + 40 Kanji N3 kèm âm Hán Việt, ví dụ phát âm, ô tập viết trực tiếp và bảng tóm tắt 10 trợ từ + 18 mẫu câu cốt lõi.'
              : 'Browse 100 N5 + 60 N4 + 40 N3 Kanji with mnemonics, audio compounds, an interactive writing pad, plus a full particle & grammar cheat sheet.'}
          </p>
        </div>
        <Link
          to="/units"
          className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B]"
        >
          ← {locale === 'vi' ? 'Quay lại Lộ trình N5' : 'Back to N5 Path'}
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[#D8D4C9] text-sm">
        <button
          type="button"
          onClick={() => setTab('kanji')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'kanji'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? '200 Kanji (N5–N3) & Tập viết' : '200 Kanji (N5–N3) & Writing Pad'}
        </button>
        <button
          type="button"
          onClick={() => setTab('quiz')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'quiz'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Kiểm tra nhanh 10 câu Kanji' : '10-Question Kanji Quiz'}
        </button>
        <button
          type="button"
          onClick={() => setTab('grammar')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'grammar'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Bảng Trợ Từ & Ngữ Pháp N5–N3' : 'N5–N3 Particles & Grammar Sheet'}
        </button>
      </div>

      {/* TAB 1: 100 KANJI & WRITING PAD */}
      {tab === 'kanji' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Search, Categories & Kanji Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => switchKanjiLevel('n5')}
                className={`px-3 py-1.5 border text-xs font-bold cursor-pointer ${
                  kanjiLevel === 'n5'
                    ? 'bg-[#1C242B] text-white border-[#1C242B]'
                    : 'bg-white text-[#5A6570] border-[#D8D4C9]'
                }`}
              >
                JLPT N5 (100)
              </button>
              <button
                type="button"
                onClick={() => switchKanjiLevel('n4')}
                className={`px-3 py-1.5 border text-xs font-bold cursor-pointer ${
                  kanjiLevel === 'n4'
                    ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                    : 'bg-white text-[#C83E2B] border-[#E7C6C0]'
                }`}
              >
                JLPT N4 (60)
              </button>
              <button
                type="button"
                onClick={() => switchKanjiLevel('n3')}
                className={`px-3 py-1.5 border text-xs font-bold cursor-pointer ${
                  kanjiLevel === 'n3'
                    ? 'bg-[#3D6B52] text-white border-[#3D6B52]'
                    : 'bg-white text-[#3D6B52] border-[#B8D2C2]'
                }`}
              >
                JLPT N3 (40)
              </button>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === 'vi'
                    ? 'Tìm Kanji, âm Hán Việt (vd: NHẬT, ga, ăn)...'
                    : 'Search Kanji, meaning, reading...'
                }
                className="flex-1 min-w-[200px] px-3.5 py-1.5 border border-[#1C242B] bg-white text-sm focus:outline-none focus:border-[#1E3A5F]"
              />
              <span className="self-center text-xs font-mono text-[#5A6570]">
                {filteredKanji.length} / {activeKanjiSet.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs">
              {KANJI_CATEGORIES.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? activeKanjiSet.length
                    : activeKanjiSet.filter((k) => k.category === cat.id).length;
                if (cat.id !== 'all' && count === 0) return null;
                const baseLabel = cat.label[locale].replace(/\s*\(\d+.*?\)/, '');
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-2.5 py-1 border font-medium cursor-pointer ${
                      category === cat.id
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                        : 'bg-white text-[#5A6570] border-[#D8D4C9] hover:text-[#1C242B]'
                    }`}
                  >
                    {baseLabel} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-1.5">
              {filteredKanji.map((item) => {
                const active = selectedKanji.char === item.char;
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => {
                      setSelectedKanji(item);
                      speakJapanese(item.examples[0].reading);
                    }}
                    className={`p-2 border text-center cursor-pointer transition-colors ${
                      active
                        ? 'border-[#C83E2B] bg-[#FDF1EF] text-[#1C242B]'
                        : 'border-[#D8D4C9] bg-white hover:border-[#1E3A5F]'
                    }`}
                  >
                    <div className="font-serif-jp text-2xl font-bold leading-tight">
                      {item.char}
                    </div>
                    <div className="text-[10px] font-semibold text-[#5A6570] truncate mt-0.5">
                      {locale === 'vi' ? item.hanViet : item.meaning.en}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Inspector + Writing Pad */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 bg-white border border-[#1C242B] p-5 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E2D9] pb-4">
              <div className="flex items-baseline gap-4">
                <span className="font-serif-jp text-6xl font-bold text-[#1C242B] leading-none">
                  {selectedKanji.char}
                </span>
                <div>
                  <div className="text-sm font-bold text-[#C83E2B]">
                    {locale === 'vi'
                      ? `Hán Việt: ${selectedKanji.hanViet}`
                      : selectedKanji.meaning.en}
                  </div>
                  <div className="text-base font-semibold text-[#1C242B] mt-0.5">
                    {selectedKanji.meaning[locale]}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(selectedKanji.examples[0].reading)}
                className="px-2.5 py-1 border border-[#1E3A5F] text-[#1E3A5F] text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer shrink-0"
              >
                {locale === 'vi' ? 'Nghe' : 'Play'}
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-[#1E3A5F] border-l-2 border-[#1E3A5F] pl-2.5">
                {locale === 'vi'
                  ? `Mẹo nhớ: ${selectedKanji.mnemonicEn}`
                  : `Mnemonic: ${selectedKanji.mnemonicEn}`}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="bg-[#F7F6F2] px-3 py-2 border border-[#E5E2D9]">
                  <span className="text-[#5A6570] block">On’yomi (Âm On)</span>
                  <strong className="font-jp text-sm text-[#1C242B]">{selectedKanji.onyomi}</strong>
                </div>
                <div className="bg-[#F7F6F2] px-3 py-2 border border-[#E5E2D9]">
                  <span className="text-[#5A6570] block">Kun’yomi (Âm Kun)</span>
                  <strong className="font-jp text-sm text-[#1C242B]">{selectedKanji.kunyomi}</strong>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[#E5E2D9] pt-3">
              <div className="text-xs font-semibold text-[#5A6570]">
                {locale === 'vi' ? 'Từ ghép N5 hay gặp:' : 'Common N5 compounds:'}
              </div>
              {selectedKanji.examples.map((ex) => (
                <div
                  key={ex.word}
                  className="flex items-center justify-between gap-2 text-sm py-1 border-b border-[#F0EDE6] last:border-b-0"
                >
                  <div>
                    <span className="font-serif-jp font-bold text-[#1C242B]">{ex.word}</span>{' '}
                    <span className="font-jp text-xs text-[#5A6570]">({ex.reading})</span>
                    <span className="text-xs text-[#34404A] ml-2">— {ex.meaning[locale]}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(ex.reading)}
                    className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer shrink-0"
                  >
                    {locale === 'vi' ? 'Nghe' : 'Play'}
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E5E2D9] pt-4">
              <KanjiWritingPad kanji={selectedKanji.char} locale={locale} />
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: 10-QUESTION KANJI QUIZ */}
      {tab === 'quiz' && (
        <div className="max-w-xl mx-auto bg-white border border-[#1C242B] p-6 md:p-8 space-y-6">
          {!quizStarted ? (
            <div className="space-y-4 text-center py-4">
              <h2 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
                {locale === 'vi' ? 'Kiểm tra nhận diện 10 chữ Kanji N5' : '10-Question N5 Kanji Check'}
              </h2>
              <p className="text-sm text-[#5A6570]">
                {locale === 'vi'
                  ? 'Rút ngẫu nhiên 10 chữ từ bộ 100 Kanji N5. Câu sai sẽ tự động chuyển vào Sổ lỗi sai (SRS 60 ngày).'
                  : 'Draws 10 random Kanji from the 100 N5 set. Missed Kanji are added to your 60-day Mistake Notebook.'}
              </p>
              <button
                type="button"
                onClick={startKanjiQuiz}
                className="px-6 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi' ? 'Bắt đầu 10 câu Kanji' : 'Start 10-Kanji Quiz'}
              </button>
            </div>
          ) : quizFinished ? (
            <div className="space-y-4 text-center py-4">
              <div className="font-serif-jp text-3xl font-bold text-[#3D6B52]">
                {quizScore} / {quizPool.length}
              </div>
              <p className="text-sm text-[#5A6570]">
                {locale === 'vi'
                  ? 'Đã ghi nhận phiên ôn tập hôm nay vào chuỗi ngày học!'
                  : 'Logged toward your Daily Streak!'}
              </p>
              <button
                type="button"
                onClick={startKanjiQuiz}
                className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi' ? 'Làm bộ 10 chữ mới' : 'Try 10 New Kanji'}
              </button>
            </div>
          ) : (
            currentQuizItem && (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs text-[#5A6570] border-b border-[#E5E2D9] pb-2.5">
                  <span>
                    {locale === 'vi' ? 'Câu' : 'Question'} {quizIndex + 1} / {quizPool.length}
                  </span>
                  <span className="font-mono font-semibold text-[#1E3A5F]">
                    {locale === 'vi' ? 'Đúng:' : 'Score:'} {quizScore}
                  </span>
                </div>

                <div className="text-center py-3">
                  <div className="font-serif-jp text-7xl font-bold text-[#1C242B]">
                    {currentQuizItem.char}
                  </div>
                  <p className="text-xs text-[#5A6570] mt-2">
                    {locale === 'vi'
                      ? 'Chọn âm Hán Việt & nghĩa đúng:'
                      : 'Choose the correct meaning:'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {quizOptions.map((opt) => {
                    let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
                    if (quizChosen) {
                      if (opt.char === currentQuizItem.char) {
                        style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
                      } else if (opt.char === quizChosen) {
                        style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
                      } else {
                        style = 'border-[#E5E2D9] bg-[#F7F6F2] text-[#8C969E]';
                      }
                    }
                    return (
                      <button
                        key={opt.char}
                        type="button"
                        disabled={!!quizChosen}
                        onClick={() => handleQuizAnswer(opt)}
                        className={`px-4 py-3 border text-left text-sm cursor-pointer ${style}`}
                      >
                        <div className="font-semibold">
                          {locale === 'vi'
                            ? `${opt.hanViet} — ${opt.meaning.vi}`
                            : opt.meaning.en}
                        </div>
                        <div className="text-xs text-[#5A6570] font-jp mt-0.5">
                          {opt.examples[0].word} ({opt.examples[0].reading})
                        </div>
                      </button>
                    );
                  })}
                </div>

                {quizChosen && (
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleQuizNext}
                      className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
                    >
                      {quizIndex + 1 >= quizPool.length
                        ? locale === 'vi'
                          ? 'Xem kết quả'
                          : 'View Results'
                        : locale === 'vi'
                        ? 'Câu tiếp theo →'
                        : 'Next →'}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* TAB 3: N5 PARTICLES & GRAMMAR CHEAT SHEET */}
      {tab === 'grammar' && (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
              {locale === 'vi' ? '10 Trợ từ cốt lõi JLPT N5' : '10 Core JLPT N5 Particles'}
            </h2>
            <div className="overflow-x-auto border-t border-[#1C242B]">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                    <th className="py-3 pr-4 font-medium w-24">
                      {locale === 'vi' ? 'Trợ từ' : 'Particle'}
                    </th>
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Chức năng & Lưu ý bẫy' : 'Role & Pitfall'}
                    </th>
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Câu mẫu' : 'Example'}
                    </th>
                    <th className="py-3 font-medium text-right w-20">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2D9]">
                  {N5_PARTICLES.map((p) => (
                    <tr key={p.particle} className="hover:bg-white/70">
                      <td className="py-3.5 pr-4 align-top">
                        <span className="font-serif-jp text-xl font-bold text-[#C83E2B]">
                          {p.particle}
                        </span>
                        <span className="block font-mono text-xs text-[#5A6570]">{p.reading}</span>
                      </td>
                      <td className="py-3.5 pr-4 align-top space-y-1">
                        <div className="font-semibold text-[#1C242B]">{p.role[locale]}</div>
                        <div className="text-xs text-[#1E3A5F]">{p.pitfall[locale]}</div>
                      </td>
                      <td className="py-3.5 pr-4 align-top">
                        <div className="font-jp text-[#1C242B]">{p.exampleJp}</div>
                        <div className="text-xs text-[#5A6570] mt-0.5">
                          {p.exampleMeaning[locale]}
                        </div>
                      </td>
                      <td className="py-3.5 align-top text-right">
                        <button
                          type="button"
                          onClick={() => speakJapanese(p.exampleJp)}
                          className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
                        >
                          {locale === 'vi' ? 'Nghe' : 'Play'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
                {locale === 'vi'
                  ? '30 Mẫu ngữ pháp trọng tâm (Units 1–19 · N5 → N3)'
                  : '30 Core Grammar Patterns (Units 1–19 · N5 → N3)'}
              </h2>
              <div className="flex items-center gap-1.5 text-xs">
                {(['all', 'n5', 'n4', 'n3'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setGrammarLevel(lvl)}
                    className={`px-2.5 py-1 border font-bold uppercase cursor-pointer ${
                      grammarLevel === lvl
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                        : 'bg-white text-[#5A6570] border-[#D8D4C9]'
                    }`}
                  >
                    {lvl === 'all' ? (locale === 'vi' ? 'Tất cả' : 'All') : lvl}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto border-t border-[#1C242B]">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                    <th className="py-3 pr-4 font-medium w-20">Unit</th>
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Cấu trúc & Ý nghĩa' : 'Pattern & Meaning'}
                    </th>
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Ví dụ' : 'Example'}
                    </th>
                    <th className="py-3 font-medium text-right w-28">
                      {locale === 'vi' ? 'Luyện tập' : 'Practice'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2D9]">
                  {N5_GRAMMAR_PATTERNS.filter((g) => {
                    const rowLvl = g.level ?? 'n5';
                    return grammarLevel === 'all' || rowLvl === grammarLevel;
                  }).map((g) => (
                    <tr key={g.pattern} className="hover:bg-white/70">
                      <td className="py-3.5 pr-4 align-top font-semibold text-[#1E3A5F]">
                        U{g.unit}
                      </td>
                      <td className="py-3.5 pr-4 align-top space-y-0.5">
                        <div className="font-jp font-bold text-[#1C242B]">{g.pattern}</div>
                        <div className="text-xs text-[#5A6570]">{g.meaning[locale]}</div>
                      </td>
                      <td className="py-3.5 pr-4 align-top">
                        <div className="font-jp text-[#1C242B]">{g.exampleJp}</div>
                        <div className="text-xs text-[#5A6570]">{g.exampleMeaning[locale]}</div>
                      </td>
                      <td className="py-3.5 align-top text-right space-x-3">
                        <button
                          type="button"
                          onClick={() => speakJapanese(g.exampleJp)}
                          className="text-xs font-semibold text-[#5A6570] hover:text-[#1C242B] underline underline-offset-4 cursor-pointer"
                        >
                          {locale === 'vi' ? 'Nghe' : 'Play'}
                        </button>
                        <Link
                          to={`/microlearning?unit=${g.unit}`}
                          className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B]"
                        >
                          {locale === 'vi' ? 'Học' : 'Study'}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default ReferenceLabPage;
