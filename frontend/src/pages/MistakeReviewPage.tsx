import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../types/domain';
import { useLearningState, MistakeItem } from '../context/LearningStateContext';
import { apiFetch } from '../api/client';

const LADDER_STEPS = [1, 3, 7, 14, 30, 60];

interface BackendMistakeDto {
  mistakeId: number;
  questionId: number;
  questionText: string;
  topicTag: string;
  options: Record<string, string>;
  correctOption: string;
  explanation: LocalizedText;
  intervalDays: number;
  dueToday: boolean;
}

export const MistakeReviewPage: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { mistakes, reviewMistake, completeStudyActivity, authUser } = useLearningState();

  const [dbMistakes, setDbMistakes] = useState<BackendMistakeDto[] | null>(null);
  const [reviewingItem, setReviewingItem] = useState<MistakeItem | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  const loadDbMistakes = async () => {
    if (!localStorage.getItem('access_token')) {
      setDbMistakes(null);
      return;
    }
    try {
      const res = await apiFetch<{ data?: { items?: BackendMistakeDto[] } }>('/assessments/mistakes/due');
      if (Array.isArray(res.data?.items)) {
        setDbMistakes(res.data.items);
      }
    } catch {
      setDbMistakes(null);
    }
  };

  useEffect(() => {
    loadDbMistakes();
  }, [authUser]);

  const effectiveMistakes: MistakeItem[] = dbMistakes
    ? dbMistakes.map((m) => ({
        id: `db-${m.mistakeId}`,
        questionJp: m.questionText,
        wrongChosen: '—',
        correctAnswer: m.options[m.correctOption] ?? m.correctOption,
        options: Object.values(m.options),
        explanation: m.explanation,
        intervalDays: m.intervalDays,
        topicTag: m.topicTag,
        dueToday: m.dueToday,
      }))
    : mistakes;

  const dueItems = effectiveMistakes.filter((m) => m.dueToday);

  const startReview = () => {
    if (dueItems.length > 0) {
      setReviewingItem(dueItems[0]);
      setSelectedChoice(null);
    }
  };

  const handleAnswerReview = (choice: string) => {
    if (!reviewingItem || selectedChoice) return;
    setSelectedChoice(choice);
  };

  const handleConfirmNext = async () => {
    if (!reviewingItem || !selectedChoice) return;
    const passed = selectedChoice === reviewingItem.correctAnswer;

    if (reviewingItem.id.startsWith('db-') && localStorage.getItem('access_token')) {
      const mistakeId = reviewingItem.id.replace('db-', '');
      await apiFetch(`/assessments/mistakes/${mistakeId}/review`, {
        method: 'POST',
        body: JSON.stringify({ passed }),
      }).catch(() => {});
      await loadDbMistakes();
    } else {
      reviewMistake(reviewingItem.id, passed);
    }
    completeStudyActivity();

    const remaining = dueItems.filter((item) => item.id !== reviewingItem.id);
    if (remaining.length > 0) {
      setReviewingItem(remaining[0]);
      setSelectedChoice(null);
    } else {
      setReviewingItem(null);
      setSelectedChoice(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Shared Practice Hub Switcher */}
      <div className="flex items-center gap-6 border-b border-[#D8D4C9] text-sm">
        <span className="pb-3 -mb-[1px] border-b-2 border-[#1E3A5F] font-bold text-[#1C242B]">
          {locale === 'vi' ? 'Sổ lỗi sai (SRS 60 ngày)' : 'Mistake Notebook (60d SRS)'}
        </span>
        <Link
          to="/games"
          className="pb-3 -mb-[1px] border-b-2 border-transparent text-[#5A6570] hover:text-[#1C242B]"
        >
          {locale === 'vi' ? 'Luyện phản xạ 60 giây' : '60-Second Mini-Games'}
        </Link>
      </div>

      <div className="border-b border-[#D8D4C9] pb-5 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Sổ lỗi sai & Lịch ôn 60 ngày'
              : 'Mistake Notebook & 60-Day Schedule'}
          </h1>
          <p className="mt-2 text-sm text-[#5A6570]">
            {locale === 'vi'
              ? 'Trần ôn tập tối đa 25 câu/ngày. Khi lượng bài tồn đọng vượt 25, thẻ mới tự động tạm dừng để tránh quá tải.'
              : 'Reviews are capped at 25 items/day. If due backlog exceeds 25, new cards pause automatically until caught up.'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-[#1C242B]">
            {locale === 'vi' ? 'Đến hạn hôm nay:' : 'Due today:'} {dueItems.length} / 25
          </span>
          {dueItems.length > 0 && !reviewingItem && (
            <button
              type="button"
              onClick={startReview}
              className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
            >
              {locale === 'vi' ? 'Bắt đầu ôn tập' : 'Start Review Session'}
            </button>
          )}
        </div>
      </div>

      {reviewingItem && (
        <section className="bg-white border border-[#1C242B] p-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#5A6570]">
            <span>
              {locale === 'vi' ? 'Đang ôn tập Spaced Repetition' : 'Spaced Repetition Review'} ·{' '}
              {reviewingItem.topicTag}
            </span>
            <span>
              {locale === 'vi' ? 'Mốc hiện tại:' : 'Current interval:'} {reviewingItem.intervalDays}d
            </span>
          </div>

          <p className="font-serif-jp text-xl font-bold text-[#1C242B]">{reviewingItem.questionJp}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {reviewingItem.options.map((opt) => {
              let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
              if (selectedChoice) {
                if (opt === reviewingItem.correctAnswer) {
                  style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
                } else if (opt === selectedChoice) {
                  style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswerReview(opt)}
                  className={`py-2.5 px-3 border font-jp text-sm cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedChoice && (
            <div className="space-y-3">
              <div
                className={`px-4 py-3 text-sm border-l-2 ${
                  selectedChoice === reviewingItem.correctAnswer
                    ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                    : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
                }`}
              >
                {reviewingItem.explanation[locale]}
              </div>
              <button
                type="button"
                onClick={handleConfirmNext}
                className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi' ? 'Cập nhật lịch ôn & Tiếp tục →' : 'Update Schedule & Next →'}
              </button>
            </div>
          )}
        </section>
      )}

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#5A6570] mr-2">
          {locale === 'vi' ? 'Thang lặp lại dài hạn:' : 'Interval ladder:'}
        </span>
        {LADDER_STEPS.map((days) => (
          <React.Fragment key={days}>
            <span className="px-2.5 py-1 border bg-white text-[#1C242B] border-[#D8D4C9] font-semibold">
              {days}d
            </span>
            <span className="text-[#9AA3AB]">→</span>
          </React.Fragment>
        ))}
        <span className="px-2.5 py-1 border bg-[#EFF5F1] text-[#3D6B52] border-[#3D6B52] font-semibold">
          {locale === 'vi' ? 'Ghi nhớ dài hạn' : 'Mastered'}
        </span>
      </div>

      {effectiveMistakes.length === 0 ? (
        <div className="bg-white border border-[#D8D4C9] p-6 text-sm text-[#5A6570]">
          {locale === 'vi'
            ? 'Tuyệt vời! Hiện chưa có câu sai nào trong Sổ lỗi sai MySQL. Làm sai câu nào ở Checkpoint sẽ tự động xuất hiện tại đây.'
            : 'All clear! No mistakes recorded in MySQL yet. Any missed Checkpoint question will appear here automatically.'}
        </div>
      ) : (
        <div className="overflow-x-auto border-t border-[#1C242B]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                <th className="py-3 pr-4 font-medium">{locale === 'vi' ? 'Câu hỏi' : 'Question'}</th>
                <th className="py-3 pr-4 font-medium">{locale === 'vi' ? 'Đáp án đúng' : 'Correct'}</th>
                <th className="py-3 font-medium text-right">
                  {locale === 'vi' ? 'Lịch ôn' : 'Interval'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E2D9]">
              {effectiveMistakes.map((m) => (
                <tr key={m.id} className={!m.dueToday ? 'opacity-60' : ''}>
                  <td className="py-3.5 pr-4 font-jp font-medium text-[#1C242B]">{m.questionJp}</td>
                  <td className="py-3.5 pr-4 font-jp font-bold text-[#3D6B52]">{m.correctAnswer}</td>
                  <td className="py-3.5 text-right font-mono text-xs text-[#5A6570]">
                    {m.intervalDays}d {m.dueToday ? (locale === 'vi' ? '(đến hạn)' : '(due)') : '✓'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
