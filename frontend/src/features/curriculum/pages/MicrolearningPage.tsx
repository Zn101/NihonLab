import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { UNIT_DECKS } from '../data';
import { Locale } from '@/types/domain';
import { useLearningState } from '@/app/LearningStateContext';
import { speakJapanese } from '@/lib/japaneseAudio';

export const MicrolearningPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { savedCardIds, toggleSavedCard, completeStudyActivity, recordMistake } =
    useLearningState();

  const unitParam = Number(searchParams.get('unit') || '1');
  const activeDeck = UNIT_DECKS[unitParam] ?? UNIT_DECKS[1];
  const cards = activeDeck.cards;

  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [orderedTiles, setOrderedTiles] = useState<string[]>([]);
  const [roleplayTurnIndex, setRoleplayTurnIndex] = useState(0);
  const [roleplayAllCorrect, setRoleplayAllCorrect] = useState(true);
  const [submittedResult, setSubmittedResult] = useState<'correct' | 'wrong' | null>(null);

  const [tooHardIds, setTooHardIds] = useState<number[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showRomajiBridge, setShowRomajiBridge] = useState(true);

  useEffect(() => {
    setIndex(0);
    setSelectedOption(null);
    setTypedInput('');
    setOrderedTiles([]);
    setRoleplayTurnIndex(0);
    setRoleplayAllCorrect(true);
    setSubmittedResult(null);
    setTooHardIds([]);
    setCorrectCount(0);
    setCompleted(false);
  }, [activeDeck.unitNumber]);

  const TILE_ROMAJI: Record<string, string> = {
    '私は': 'watashi wa',
    'さくら大学の': 'sakura-daigaku no',
    '学生です': 'gakusei desu',
  };

  const card = cards[index] ?? cards[0];
  const total = cards.length;
  const isRoleplay = card.tryTaskType === 'GUIDED_ROLEPLAY' && !!card.tryPayload.roleplayTurns;
  const activeRoleplayTurn = isRoleplay
    ? card.tryPayload.roleplayTurns![roleplayTurnIndex]
    : null;
  const isLastRoleplayTurn = isRoleplay
    ? roleplayTurnIndex >= card.tryPayload.roleplayTurns!.length - 1
    : true;

  const isAnswered = submittedResult !== null;

  // Keyboard shortcuts for snappy single-screen study: 1/2/3 pick MCQ, Enter advances, R replays audio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (completed) return;
      const target = e.target as HTMLElement | null;
      const isTypingInInput =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

      if (!isTypingInInput && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        speakJapanese(card.audioSampleJp);
        return;
      }

      if (isAnswered && e.key === 'Enter' && !isTypingInInput) {
        e.preventDefault();
        handleAdvanceCard();
        return;
      }

      if (!isAnswered && !isTypingInInput && ['1', '2', '3'].includes(e.key)) {
        const optIdx = Number(e.key) - 1;
        if (card.tryTaskType === 'MCQ' && card.tryPayload.options?.[optIdx]) {
          e.preventDefault();
          handleSelectOption(optIdx);
        } else if (isRoleplay && activeRoleplayTurn?.options?.[optIdx]) {
          e.preventDefault();
          handleSelectOption(optIdx);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const resetCardInputs = () => {
    setSelectedOption(null);
    setTypedInput('');
    setOrderedTiles([]);
    setRoleplayTurnIndex(0);
    setRoleplayAllCorrect(true);
    setSubmittedResult(null);
  };

  const pushCardMistake = (wrongChosen: string, correctAnswer: string) => {
    recordMistake({
      id: `card-${card.id}`,
      questionJp: card.tryPayload.prompt.vi,
      wrongChosen,
      correctAnswer,
      options: card.tryPayload.options ?? [correctAnswer, wrongChosen],
      explanation: card.tryPayload.wrongFeedback,
      topicTag: card.topicTag,
    });
  };

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optIdx);

    if (isRoleplay && activeRoleplayTurn) {
      const ok = optIdx === activeRoleplayTurn.correctIndex;
      setSubmittedResult(ok ? 'correct' : 'wrong');
      if (!ok) {
        setRoleplayAllCorrect(false);
        pushCardMistake(
          activeRoleplayTurn.options[optIdx],
          activeRoleplayTurn.options[activeRoleplayTurn.correctIndex]
        );
      }
      if (isLastRoleplayTurn && ok && roleplayAllCorrect) {
        setCorrectCount((c) => c + 1);
      }
      return;
    }

    const ok = optIdx === card.tryPayload.correctIndex;
    setSubmittedResult(ok ? 'correct' : 'wrong');
    if (ok) {
      setCorrectCount((c) => c + 1);
    } else if (card.tryPayload.options && card.tryPayload.correctIndex !== undefined) {
      pushCardMistake(
        card.tryPayload.options[optIdx],
        card.tryPayload.options[card.tryPayload.correctIndex]
      );
    }
  };

  const handleCheckTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAnswered || !typedInput.trim()) return;
    const normalized = typedInput.trim().toLowerCase();
    const ok = (card.tryPayload.acceptedAnswers ?? []).some(
      (ans) => ans.toLowerCase() === normalized
    );
    setSubmittedResult(ok ? 'correct' : 'wrong');
    if (ok) {
      setCorrectCount((c) => c + 1);
    } else {
      pushCardMistake(typedInput.trim(), card.tryPayload.acceptedAnswers?.[0] ?? '');
    }
  };

  const handleTapTile = (tile: string) => {
    if (isAnswered || orderedTiles.includes(tile)) return;
    setOrderedTiles((prev) => [...prev, tile]);
  };

  const handleRemovePlacedTile = (tile: string) => {
    if (isAnswered) return;
    setOrderedTiles((prev) => prev.filter((tItem) => tItem !== tile));
  };

  const handleCheckSentenceOrder = () => {
    if (isAnswered) return;
    const expected = card.tryPayload.expectedOrder ?? [];
    const ok =
      orderedTiles.length === expected.length &&
      orderedTiles.every((tile, i) => tile === expected[i]);
    setSubmittedResult(ok ? 'correct' : 'wrong');
    if (ok) {
      setCorrectCount((c) => c + 1);
    } else {
      pushCardMistake(orderedTiles.join(' '), expected.join(' '));
    }
  };

  const markTooHard = () => {
    if (!tooHardIds.includes(card.id)) {
      setTooHardIds((prev) => [...prev, card.id]);
    }
    handleAdvanceCard();
  };

  const handleAdvanceCard = () => {
    if (isRoleplay && !isLastRoleplayTurn) {
      setRoleplayTurnIndex((tIdx) => tIdx + 1);
      setSelectedOption(null);
      setSubmittedResult(null);
      return;
    }

    if (index + 1 >= total) {
      completeStudyActivity(activeDeck.unitNumber);
      setCompleted(true);
    } else {
      setIndex((i) => i + 1);
      resetCardInputs();
    }
  };

  const restart = () => {
    setIndex(0);
    resetCardInputs();
    setCorrectCount(0);
    setTooHardIds([]);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-[#1C242B] p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E2D9] pb-5">
          <div>
            <h1 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
              {t('micro.summaryTitle')}
            </h1>
            <p className="mt-1.5 text-sm text-[#5A6570]">{t('micro.summaryDesc')}</p>
          </div>
          <div className="border-2 border-[#C83E2B] text-[#C83E2B] px-2.5 py-1 font-serif-jp font-bold text-sm shrink-0">
            済
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-[#E5E2D9] text-sm">
          <div className="pr-4">
            <dt className="text-[#5A6570]">
              {locale === 'vi' ? 'Ghi nhớ chủ động' : 'Active Recall'}
            </dt>
            <dd className="mt-1 font-serif-jp text-2xl font-bold text-[#3D6B52]">
              {correctCount} / {total}
            </dd>
          </div>
          <div className="px-4">
            <dt className="text-[#5A6570]">
              {locale === 'vi' ? 'Ôn lại sau 1 ngày' : 'Review in 1d'}
            </dt>
            <dd className="mt-1 font-serif-jp text-2xl font-bold text-[#1C242B]">
              {tooHardIds.length}
            </dd>
          </div>
          <div className="pl-4">
            <dt className="text-[#5A6570]">
              {locale === 'vi' ? 'Thẻ đã lưu' : 'Saved'}
            </dt>
            <dd className="mt-1 font-serif-jp text-2xl font-bold text-[#1E3A5F]">
              {savedCardIds.length}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          {UNIT_DECKS[activeDeck.unitNumber + 1] && (
            <button
              type="button"
              onClick={() => setSearchParams({ unit: String(activeDeck.unitNumber + 1) })}
              className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
            >
              {locale === 'vi'
                ? `Học tiếp Unit ${activeDeck.unitNumber + 1} →`
                : `Continue to Unit ${activeDeck.unitNumber + 1} →`}
            </button>
          )}
          <button
            onClick={restart}
            className="px-5 py-2.5 border border-[#1C242B] bg-white text-[#1C242B] text-sm font-semibold hover:bg-[#F7F6F2] cursor-pointer"
          >
            {t('micro.restart')}
          </button>
          <Link
            to="/mistakes"
            className="text-sm font-semibold text-[#C83E2B] underline underline-offset-4"
          >
            {locale === 'vi' ? 'Xem sổ lỗi sai' : 'Review mistakes'}
          </Link>
          <Link
            to="/units"
            className="text-sm font-medium text-[#1C242B] underline underline-offset-4"
          >
            {locale === 'vi' ? 'Quay lại lộ trình N5' : 'Back to N5 syllabus'}
          </Link>
        </div>
      </div>
    );
  }

  const feedbackText = isRoleplay && activeRoleplayTurn
    ? submittedResult === 'correct'
      ? activeRoleplayTurn.correctFeedback[locale]
      : activeRoleplayTurn.wrongFeedback[locale]
    : submittedResult === 'correct'
    ? card.tryPayload.correctFeedback[locale]
    : card.tryPayload.wrongFeedback[locale];

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              to="/units"
              className="text-[#5A6570] hover:text-[#1C242B] underline underline-offset-4"
            >
              ← {locale === 'vi' ? 'Lộ trình' : 'Path'}
            </Link>
            <span className="text-[#CFCAC0]">|</span>
            <button
              type="button"
              disabled={!UNIT_DECKS[activeDeck.unitNumber - 1]}
              onClick={() => setSearchParams({ unit: String(activeDeck.unitNumber - 1) })}
              aria-label={locale === 'vi' ? 'Bài trước' : 'Previous unit'}
              className="px-2 py-1 border border-[#D8D4C9] bg-white text-[#1C242B] disabled:opacity-40 cursor-pointer"
            >
              ‹
            </button>
            <select
              aria-label={locale === 'vi' ? 'Chọn bài học' : 'Select unit'}
              value={activeDeck.unitNumber}
              onChange={(e) => setSearchParams({ unit: e.target.value })}
              className="px-2.5 py-1 border border-[#1C242B] bg-white font-semibold text-[#1C242B] cursor-pointer"
            >
              <optgroup label="JLPT N5 (Units 1–10)">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((u) => (
                  <option key={u} value={u}>
                    {UNIT_DECKS[u].title[locale]}
                  </option>
                ))}
              </optgroup>
              <optgroup label="JLPT N4 Core (Units 11–16)">
                {[11, 12, 13, 14, 15, 16].map((u) => (
                  <option key={u} value={u}>
                    {UNIT_DECKS[u].title[locale]}
                  </option>
                ))}
              </optgroup>
              <optgroup label="JLPT N3 Bridge (Units 17–19)">
                {[17, 18, 19].map((u) => (
                  <option key={u} value={u}>
                    {UNIT_DECKS[u].title[locale]}
                  </option>
                ))}
              </optgroup>
            </select>
            <button
              type="button"
              disabled={!UNIT_DECKS[activeDeck.unitNumber + 1]}
              onClick={() => setSearchParams({ unit: String(activeDeck.unitNumber + 1) })}
              aria-label={locale === 'vi' ? 'Bài tiếp theo' : 'Next unit'}
              className="px-2 py-1 border border-[#D8D4C9] bg-white text-[#1C242B] disabled:opacity-40 cursor-pointer"
            >
              ›
            </button>
          </div>
          <span className="text-sm font-semibold text-[#1C242B]">
            {index + 1} / {total}
          </span>
        </div>
        <h1 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
          {activeDeck.title[locale]}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6570]">
          <span>{activeDeck.canDo[locale]}</span>
          <div className="flex items-center gap-3">
            {activeDeck.allowRomajiBridge ? (
              <button
                type="button"
                onClick={() => setShowRomajiBridge((v) => !v)}
                className="font-medium text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
              >
                {showRomajiBridge
                  ? locale === 'vi'
                    ? 'Ẩn Romaji (cầu nối Bài 1)'
                    : 'Hide Romaji (Unit 1 bridge)'
                  : locale === 'vi'
                  ? 'Hiện Romaji (cầu nối Bài 1)'
                  : 'Show Romaji (Unit 1 bridge)'}
              </button>
            ) : (
              <span className="text-[#3D6B52] font-medium">
                {locale === 'vi' ? 'Chế độ Kana thuần (từ Bài 2)' : 'Pure Kana mode (Unit 2+)'}
              </span>
            )}
            <span>{t('micro.backlogSafe')}</span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1.5 pt-1">
          {cards.map((c, i) => (
            <div
              key={c.id}
              className={`h-1.5 ${
                i < index ? 'bg-[#3D6B52]' : i === index ? 'bg-[#1E3A5F]' : 'bg-[#DDD9CE]'
              }`}
            />
          ))}
        </div>
      </div>

      <article className="bg-white border border-[#1C242B]">
        {/* Hook */}
        <div className="bg-[#F7F6F2] border-b border-[#D8D4C9] px-5 py-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#5A6570]">
            <span>{t('micro.hookLabel')}</span>
            <span className="font-medium text-[#1E3A5F]">{card.tryTaskType}</span>
          </div>
          <p className="font-serif-jp text-base md:text-lg font-bold text-[#1C242B]">
            {card.hook[locale]}
          </p>
        </div>

        {/* Learn + Working Audio Button */}
        <div className="px-5 py-4 border-b border-[#E5E2D9] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#5A6570]">{t('micro.learnLabel')}</span>
            <div className="flex items-center gap-3">
              {card.audioQaStatus === 'VERIFIED' && (
                <span className="text-[#3D6B52] font-medium">{t('micro.audioVerified')}</span>
              )}
              <button
                type="button"
                onClick={() => speakJapanese(card.audioSampleJp)}
                className="px-2.5 py-1 border border-[#1E3A5F] text-[#1E3A5F] font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
              >
                {locale === 'vi' ? 'Nghe mẫu [R]' : 'Listen [R]'}
              </button>
            </div>
          </div>
          <div className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {card.japaneseFocus}
          </div>
          <p className="text-xs md:text-sm font-medium text-[#1E3A5F] border-l-2 border-[#1E3A5F] pl-3">
            {card.hanVietOrMnemonic[locale]}
          </p>
          <p className="text-sm text-[#34404A] leading-relaxed font-jp">{card.learn[locale]}</p>
        </div>

        {/* Try */}
        <div className="px-5 py-4 space-y-3.5">
          <div className="flex items-center justify-between text-xs text-[#5A6570]">
            <span>{t('micro.tryLabel')}</span>
            {isRoleplay && card.tryPayload.roleplayTurns && (
              <span className="font-semibold text-[#1C242B]">
                {locale === 'vi' ? 'Lượt' : 'Turn'} {roleplayTurnIndex + 1} /{' '}
                {card.tryPayload.roleplayTurns.length}
              </span>
            )}
          </div>

          {isRoleplay && activeRoleplayTurn && (
            <>
              <div className="border-l-2 border-[#C83E2B] bg-[#F7F6F2] px-4 py-3 text-sm flex items-start justify-between gap-3">
                <div>
                  <p className="font-jp font-semibold text-[#1C242B]">
                    {activeRoleplayTurn.partnerLineJp}
                  </p>
                  <p className="text-xs text-[#5A6570] mt-1">
                    {activeRoleplayTurn.partnerLineTranslation[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(activeRoleplayTurn.partnerLineJp)}
                  className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 shrink-0 cursor-pointer"
                >
                  {locale === 'vi' ? 'Nghe' : 'Play'}
                </button>
              </div>
              <p className="font-medium text-[#1C242B] font-jp">
                {activeRoleplayTurn.prompt[locale]}
              </p>
              <div className="flex flex-col gap-2">
                {activeRoleplayTurn.options.map((opt, optIdx) => {
                  let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
                  if (isAnswered) {
                    if (optIdx === activeRoleplayTurn.correctIndex) {
                      style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
                    } else if (optIdx === selectedOption) {
                      style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
                    } else {
                      style = 'border-[#E5E2D9] bg-[#F7F6F2] text-[#8C969E]';
                    }
                  }
                  return (
                    <div key={opt} className="flex items-stretch gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectOption(optIdx)}
                        className={`flex-1 px-3.5 py-3 border font-jp text-sm md:text-base text-left transition-colors cursor-pointer ${style}`}
                      >
                        {opt}
                      </button>
                      <button
                        type="button"
                        onClick={() => speakJapanese(opt)}
                        className="px-3 border border-[#D8D4C9] bg-[#F7F6F2] text-xs font-semibold text-[#1E3A5F] hover:border-[#1E3A5F] cursor-pointer shrink-0"
                      >
                        {locale === 'vi' ? 'Nghe' : 'Play'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {!isRoleplay && (
            <p className="font-medium text-[#1C242B] font-jp">{card.tryPayload.prompt[locale]}</p>
          )}

          {card.tryTaskType === 'MCQ' && card.tryPayload.options && (
            <div className="grid grid-cols-3 gap-2.5">
              {card.tryPayload.options.map((opt, optIdx) => {
                let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
                if (isAnswered) {
                  if (optIdx === card.tryPayload.correctIndex) {
                    style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
                  } else if (optIdx === selectedOption) {
                    style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
                  } else {
                    style = 'border-[#E5E2D9] bg-[#F7F6F2] text-[#8C969E]';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(optIdx)}
                    className={`px-3.5 py-3 border font-jp text-sm md:text-base text-center transition-colors cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {card.tryTaskType === 'TYPED_KANA' && (
            <form onSubmit={handleCheckTyped} className="flex gap-2">
              <input
                type="text"
                disabled={isAnswered}
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder={
                  card.tryPayload.placeholder?.[locale] ??
                  (locale === 'vi' ? 'Nhập đáp án...' : 'Type your answer...')
                }
                className="flex-1 px-3.5 py-2.5 border border-[#1C242B] bg-white font-jp text-base focus:outline-none focus:border-[#1E3A5F] disabled:bg-[#F7F6F2]"
              />
              <button
                type="submit"
                disabled={isAnswered || !typedInput.trim()}
                className="px-4 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] disabled:opacity-40 cursor-pointer"
              >
                {t('micro.checkAnswer')}
              </button>
            </form>
          )}

          {card.tryTaskType === 'SENTENCE_ORDER' && card.tryPayload.tiles && (
            <div className="space-y-3">
              <div className="min-h-12 p-3 border border-dashed border-[#9AA3AB] bg-[#F7F6F2] flex flex-wrap gap-2 items-center">
                {orderedTiles.length === 0 ? (
                  <span className="text-xs text-[#8C969E]">—</span>
                ) : (
                  orderedTiles.map((tile) => (
                    <button
                      key={tile}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleRemovePlacedTile(tile)}
                      title={locale === 'vi' ? 'Bấm để gỡ mảnh này' : 'Click to remove tile'}
                      className="px-3 py-1.5 bg-[#1E3A5F] text-white font-jp text-sm font-medium hover:bg-[#C83E2B] disabled:hover:bg-[#1E3A5F] cursor-pointer"
                    >
                      {tile} {!isAnswered && '×'}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {card.tryPayload.tiles.map((tile) => {
                  const used = orderedTiles.includes(tile);
                  return (
                    <button
                      key={tile}
                      type="button"
                      disabled={isAnswered || used}
                      onClick={() => {
                        handleTapTile(tile);
                        speakJapanese(tile);
                      }}
                      className={`px-3.5 py-2 border font-jp text-sm font-medium cursor-pointer text-left ${
                        used
                          ? 'bg-[#F7F6F2] text-[#A9B1B8] border-[#E5E2D9]'
                          : 'bg-white text-[#1C242B] border-[#1C242B] hover:bg-[#F7F6F2]'
                      }`}
                    >
                      <div>{tile}</div>
                      {activeDeck.allowRomajiBridge && showRomajiBridge && TILE_ROMAJI[tile] && (
                        <div className="text-[11px] font-mono text-[#5A6570] font-normal">
                          {TILE_ROMAJI[tile]}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {!isAnswered && (
                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleCheckSentenceOrder}
                    disabled={orderedTiles.length !== card.tryPayload.tiles.length}
                    className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] disabled:opacity-40 cursor-pointer"
                  >
                    {t('micro.checkAnswer')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderedTiles([])}
                    className="text-xs font-medium text-[#5A6570] underline underline-offset-4 cursor-pointer"
                  >
                    {t('micro.clearTiles')}
                  </button>
                </div>
              )}
            </div>
          )}

          {isAnswered && (
            <div
              role="status"
              aria-live="polite"
              className={`px-4 py-3 text-sm border-l-2 ${
                submittedResult === 'correct'
                  ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                  : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
              }`}
            >
              {feedbackText}
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="bg-[#F7F6F2] border-t border-[#D8D4C9] px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => toggleSavedCard(card.id)}
              className={`font-medium cursor-pointer ${
                savedCardIds.includes(card.id)
                  ? 'text-[#1E3A5F] underline underline-offset-4'
                  : 'text-[#5A6570] hover:text-[#1C242B]'
              }`}
            >
              {savedCardIds.includes(card.id) ? t('micro.saved') : t('micro.save')}
            </button>
            <button
              type="button"
              onClick={markTooHard}
              className="font-medium text-[#C83E2B] hover:underline underline-offset-4 cursor-pointer"
            >
              {t('micro.tooHard')}
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdvanceCard}
            disabled={!isAnswered}
            className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] disabled:opacity-40 cursor-pointer"
          >
            {isRoleplay && !isLastRoleplayTurn
              ? locale === 'vi'
                ? 'Lượt tiếp theo →'
                : 'Next turn →'
              : index + 1 >= total
              ? t('micro.finish')
              : t('micro.next')}
          </button>
        </div>
      </article>
    </div>
  );
};
