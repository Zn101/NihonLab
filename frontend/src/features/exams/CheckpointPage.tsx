import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '@/types/domain';
import { speakJapanese } from '@/lib/japaneseAudio';
import { useLearningState } from '@/app/LearningStateContext';
import { apiFetch } from '@/lib/apiClient';
import {
  N5_MOCK_EXAM_20,
  N5_MOCK_EXAM_SET_B,
  N4_MOCK_EXAM_20,
  N3_MOCK_EXAM_20,
} from './data';

type ExamMode = 'checkpoint1' | 'mock20' | 'mock20b' | 'n4mock' | 'n3mock';

interface CheckpointQuestion {
  id: number;
  section: string;
  topicTag: string;
  isStarOrder?: boolean;
  readingPassage?: string;
  questionText: string;
  mediaAudioUrl?: string | null;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
}

interface GradedDetail {
  questionId: number;
  section: string;
  chosenOption: string | null;
  correctOption: string;
  isCorrect: boolean;
  optionExplanations: Record<string, LocalizedText>;
}

interface SubmitResult {
  attemptId?: number;
  overallPercent: number;
  minSectionAchievedPercent: number;
  passed: boolean;
  passOverallPercent: number;
  minSectionPercent: number;
  sectionScores: Record<string, number>;
  weakTopicTags: string[];
  details: GradedDetail[];
}

interface AttemptHistoryRow {
  id: number;
  examLabel?: string;
  overallPercent: number;
  minSectionAchievedPercent: number;
  passed: boolean;
  submittedAt: string;
}

const LOCAL_HISTORY_KEY = 'ng_mock_history';

function readLocalHistory(): AttemptHistoryRow[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    return raw ? (JSON.parse(raw) as AttemptHistoryRow[]) : [];
  } catch {
    return [];
  }
}

const SECTION_LABELS: Record<string, LocalizedText> = {
  VOCAB_KANJI: { vi: 'Từ vựng & Kanji', en: 'Vocab & Kanji' },
  GRAMMAR: { vi: 'Ngữ pháp', en: 'Grammar' },
  READING: { vi: 'Đọc hiểu', en: 'Reading' },
  LISTENING: { vi: 'Nghe hiểu', en: 'Listening' },
};

const FALLBACK_QUESTIONS: CheckpointQuestion[] = [
  {
    id: 1,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_gakusei',
    questionText: '私は さくら大学の「学生」です。 Cách đọc đúng của 学生 là:',
    options: { A: 'せんせい', B: 'がくせい', C: 'きょうし', D: 'しゃいん' },
  },
  {
    id: 2,
    section: 'GRAMMAR',
    topicTag: 'particle_wo',
    questionText: 'わたしは まいあさ パン（ ＿＿ ）たべます。',
    options: { A: 'を', B: 'に', C: 'で', D: 'へ' },
  },
  {
    id: 3,
    section: 'READING',
    topicTag: 'reading_hours',
    questionText: '「カフェは 9時から 5時までです。コーヒーは 400円です。」— Câu nào ĐÚNG?',
    options: {
      A: 'Quán mở cửa từ 9h đến 5h, cà phê 400 yên',
      B: 'Quán mở cửa từ 5h đến 9h',
      C: 'Cà phê giá 500 yên',
      D: 'Quán đóng cửa cả ngày',
    },
  },
  {
    id: 4,
    section: 'LISTENING',
    topicTag: 'listening_occupation',
    questionText: 'Nghe câu mẫu và chọn nghề nghiệp của anh Sato:',
    mediaAudioUrl: 'さとうさんは ABCの しゃいんです。エンジニアです。',
    options: { A: 'Giáo viên', B: 'Bác sĩ', C: 'Kỹ sư (Engineer)', D: 'Sinh viên' },
  },
];

export const CheckpointPage: React.FC = () => {
  const { i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity, markCheckpoint1Passed, recordMistake, authUser } =
    useLearningState();

  const rawMode = searchParams.get('mode');
  const initialMode: ExamMode =
    rawMode === 'n3mock'
      ? 'n3mock'
      : rawMode === 'n4mock'
      ? 'n4mock'
      : rawMode === 'mock20b'
      ? 'mock20b'
      : rawMode === 'mock20'
      ? 'mock20'
      : 'checkpoint1';
  const [examMode, setExamMode] = useState<ExamMode>(initialMode);
  const [questionSetId, setQuestionSetId] = useState<number>(1);
  const [questions, setQuestions] = useState<CheckpointQuestion[]>(FALLBACK_QUESTIONS);
  const [dbBacked, setDbBacked] = useState(false);
  const [history, setHistory] = useState<AttemptHistoryRow[]>(() => readLocalHistory());

  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(
    initialMode === 'checkpoint1' ? 900 : 1800
  );
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (nextMode: ExamMode) => {
    setExamMode(nextMode);
    setStarted(false);
    setResult(null);
    setAnswers({});
    setSecondsLeft(nextMode === 'checkpoint1' ? 900 : 1800);
    setSearchParams(nextMode === 'checkpoint1' ? {} : { mode: nextMode });
  };

  const isMockMode =
    examMode === 'mock20' ||
    examMode === 'mock20b' ||
    examMode === 'n4mock' ||
    examMode === 'n3mock';
  const activeMockBank =
    examMode === 'n3mock'
      ? N3_MOCK_EXAM_20
      : examMode === 'n4mock'
      ? N4_MOCK_EXAM_20
      : examMode === 'mock20b'
      ? N5_MOCK_EXAM_SET_B
      : N5_MOCK_EXAM_20;

  const loadHistory = async () => {
    if (!localStorage.getItem('access_token')) return;
    try {
      const res = await apiFetch<{ data?: AttemptHistoryRow[] }>('/assessments/history');
      if (Array.isArray(res.data)) {
        setHistory(res.data);
      }
    } catch {
      // ignore offline
    }
  };

  useEffect(() => {
    loadHistory();
  }, [authUser]);

  const saveLocalHistoryEntry = (
    overallPercent: number,
    minSectionAchievedPercent: number,
    passed: boolean
  ) => {
    const labelMap: Record<ExamMode, string> = {
      checkpoint1: 'Checkpoint 1',
      mock20: 'N5 Mock A',
      mock20b: 'N5 Mock B',
      n4mock: 'N4 Mock',
      n3mock: 'N3 Mock',
    };
    const nextRow: AttemptHistoryRow = {
      id: Date.now(),
      examLabel: labelMap[examMode],
      overallPercent,
      minSectionAchievedPercent,
      passed,
      submittedAt: new Date().toISOString(),
    };
    const updated = [nextRow, ...readLocalHistory()].slice(0, 15);
    localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(updated));
    setHistory(updated);
  };

  useEffect(() => {
    if (!started || result) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, result]);

  useEffect(() => {
    if (started && !result && !submitting && secondsLeft === 0) {
      handleSubmit();
    }
  }, [secondsLeft, started, result, submitting]);

  const handleStart = async () => {
    setResult(null);
    setAnswers({});

    if (isMockMode) {
      setDbBacked(false);
      setQuestions(
        activeMockBank.map((q) => ({
          id: q.id,
          section: q.section,
          topicTag: q.topicTag,
          isStarOrder: q.isStarOrder,
          readingPassage: q.readingPassage,
          questionText: q.questionText[locale],
          mediaAudioUrl: q.mediaAudioUrl ?? null,
          options: q.options,
        }))
      );
      setSecondsLeft(1800);
      setStarted(true);
      return;
    }

    setSecondsLeft(900);
    setQuestions(FALLBACK_QUESTIONS);

    if (localStorage.getItem('access_token')) {
      try {
        const setsRes = await apiFetch<{ data?: { id: number }[] }>('/assessments/question-sets');
        const firstId = setsRes.data?.[0]?.id ?? 1;
        setQuestionSetId(firstId);
        const setDetail = await apiFetch<{
          data?: { timeLimitMinutes?: number; questions?: CheckpointQuestion[] };
        }>(`/assessments/question-sets/${firstId}`);
        if (setDetail.data?.questions && setDetail.data.questions.length > 0) {
          setQuestions(setDetail.data.questions);
          setSecondsLeft((setDetail.data.timeLimitMinutes ?? 15) * 60);
          setDbBacked(true);
        }
      } catch {
        setDbBacked(false);
      }
    }
    setStarted(true);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      if (isMockMode) {
        const sectionTotals: Record<string, { ok: number; total: number }> = {};
        let correctCount = 0;

        const details: GradedDetail[] = activeMockBank.map((q) => {
          const chosen = answers[q.id] ?? null;
          const ok = chosen === q.correctOption;
          if (ok) correctCount++;
          if (!sectionTotals[q.section]) {
            sectionTotals[q.section] = { ok: 0, total: 0 };
          }
          sectionTotals[q.section].total += 1;
          if (ok) sectionTotals[q.section].ok += 1;

          if (!ok) {
            recordMistake({
              id: `${examMode}-${q.id}`,
              questionJp: q.questionText.vi,
              wrongChosen: chosen ? `${chosen}. ${q.options[chosen]}` : '(Bỏ trống)',
              correctAnswer: `${q.correctOption}. ${q.options[q.correctOption]}`,
              options: Object.values(q.options),
              explanation: q.explanations[q.correctOption],
              topicTag: q.topicTag,
            });
          }

          return {
            questionId: q.id,
            section: q.section,
            chosenOption: chosen,
            correctOption: q.correctOption,
            isCorrect: ok,
            optionExplanations: q.explanations,
          };
        });

        const sectionScores: Record<string, number> = {};
        Object.entries(sectionTotals).forEach(([sec, stat]) => {
          sectionScores[sec] = Math.round((stat.ok * 100) / Math.max(stat.total, 1));
        });
        const overallPercent = Math.round((correctCount * 100) / activeMockBank.length);
        const minSection = Math.min(...Object.values(sectionScores));
        const passed = overallPercent >= 80 && minSection >= 60;

        setResult({
          overallPercent,
          minSectionAchievedPercent: minSection,
          passed,
          passOverallPercent: 80,
          minSectionPercent: 60,
          sectionScores,
          weakTopicTags: details.filter((d) => !d.isCorrect).map((d) => d.section),
          details,
        });
        saveLocalHistoryEntry(overallPercent, minSection, passed);
        completeStudyActivity();
        if (passed) markCheckpoint1Passed();
        return;
      }

      if (dbBacked && localStorage.getItem('access_token')) {
        const res = await apiFetch<{ data?: SubmitResult }>(
          `/assessments/question-sets/${questionSetId}/submit`,
          {
            method: 'POST',
            body: JSON.stringify(answers),
          }
        );
        if (res.data) {
          setResult(res.data);
          completeStudyActivity();
          if (res.data.passed) markCheckpoint1Passed();
          loadHistory();
          return;
        }
      }
      // Offline fallback grading
      const fallbackCorrect: Record<number, 'A' | 'B' | 'C' | 'D'> = { 1: 'B', 2: 'A', 3: 'A', 4: 'C' };
      const sectionScores: Record<string, number> = {};
      let correctCount = 0;
      const details: GradedDetail[] = questions.map((q) => {
        const correct = fallbackCorrect[q.id] ?? 'A';
        const chosen = answers[q.id] ?? null;
        const ok = chosen === correct;
        if (ok) correctCount++;
        sectionScores[q.section] = ok ? 100 : 0;
        return {
          questionId: q.id,
          section: q.section,
          chosenOption: chosen,
          correctOption: correct,
          isCorrect: ok,
          optionExplanations: {
            [chosen ?? correct]: {
              vi: ok ? 'Chính xác!' : `Đáp án đúng là ${correct}. Đăng nhập để xem giải thích chi tiết lưu trong MySQL.`,
              en: ok ? 'Correct!' : `Correct answer is ${correct}. Sign in for full MySQL-stored explanations.`,
            },
          },
        };
      });
      const overallPercent = Math.round((correctCount * 100) / questions.length);
      const minSection = Math.min(...Object.values(sectionScores));
      setResult({
        overallPercent,
        minSectionAchievedPercent: minSection,
        passed: overallPercent >= 80 && minSection >= 60,
        passOverallPercent: 80,
        minSectionPercent: 60,
        sectionScores,
        weakTopicTags: details.filter((d) => !d.isCorrect).map((d) => d.section),
        details,
      });
      saveLocalHistoryEntry(overallPercent, minSection, overallPercent >= 80 && minSection >= 60);
      completeStudyActivity();
    } finally {
      setSubmitting(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-[#D8D4C9] pb-5 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">
            {examMode === 'n3mock'
              ? locale === 'vi'
                ? 'Đề Thi Thử JLPT N3 Thực Chiến (20 câu · có dạng ★)'
                : 'Full JLPT N3-Style Practice Mock Exam (20 Qs · with ★)'
              : examMode === 'n4mock'
              ? locale === 'vi'
                ? 'Đề Thi Thử JLPT N4 Thực Chiến (20 câu · có dạng ★)'
                : 'Full JLPT N4-Style Practice Mock Exam (20 Qs · with ★)'
              : examMode === 'mock20b'
              ? locale === 'vi'
                ? 'Đề Thi Thử N5 Thực Chiến — Đề B (20 câu · có dạng ★)'
                : 'Full N5-Style Practice Mock Exam — Set B (20 Qs · with ★)'
              : examMode === 'mock20'
              ? locale === 'vi'
                ? 'Đề Thi Thử N5 Thực Chiến — Đề A (20 câu · có dạng ★)'
                : 'Full N5-Style Practice Mock Exam — Set A (20 Qs · with ★)'
              : locale === 'vi'
              ? 'Bài kiểm tra N5-Style Practice Checkpoint 1'
              : 'N5-Style Practice Checkpoint 1'}
          </h1>
          <p className="mt-2 text-sm text-[#5A6570] max-w-2xl">
            {locale === 'vi'
              ? 'Bài luyện nội bộ theo định dạng N5 — không phải điểm quy đổi IRT của kỳ thi JLPT chính thức. Cần đạt >= 80% tổng điểm VÀ >= 60% tối thiểu ở từng phần kỹ năng.'
              : 'Internal N5-Style Practice only—not an official IRT-scaled JLPT score. Passing requires >= 80% overall AND >= 60% minimum in every section.'}
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-[#1C242B] border border-[#1C242B] px-3 py-1 bg-white">
          {formatTimer(secondsLeft)}
        </span>
      </div>

      {/* Exam Mode Switcher */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[#D8D4C9] text-sm">
        <button
          type="button"
          onClick={() => switchMode('checkpoint1')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            examMode === 'checkpoint1'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi'
            ? 'Checkpoint 1 (Units 1–3 · 4 câu · MySQL)'
            : 'Checkpoint 1 (Units 1–3 · 4 Qs · MySQL)'}
        </button>
        <button
          type="button"
          onClick={() => switchMode('mock20')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            examMode === 'mock20'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi'
            ? 'Đề Thi Thử N5 — Đề A (20 câu)'
            : 'N5 Mock Exam — Set A (20 Qs)'}
        </button>
        <button
          type="button"
          onClick={() => switchMode('mock20b')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            examMode === 'mock20b'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi'
            ? 'Đề Thi Thử N5 — Đề B (20 câu mới)'
            : 'N5 Mock Exam — Set B (20 Fresh Qs)'}
        </button>
        <button
          type="button"
          onClick={() => switchMode('n4mock')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            examMode === 'n4mock'
              ? 'border-[#C83E2B] text-[#C83E2B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#C83E2B]'
          }`}
        >
          {locale === 'vi'
            ? 'Đề Thi Thử N4 (Units 11–16 · 20 câu)'
            : 'N4 Mock Exam (Units 11–16 · 20 Qs)'}
        </button>
        <button
          type="button"
          onClick={() => switchMode('n3mock')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            examMode === 'n3mock'
              ? 'border-[#3D6B52] text-[#3D6B52] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#3D6B52]'
          }`}
        >
          {locale === 'vi'
            ? 'Đề Thi Thử N3 (Units 17–19 · 20 câu)'
            : 'N3 Mock Exam (Units 17–19 · 20 Qs)'}
        </button>
      </div>

      {!started ? (
        <div className="bg-white border border-[#1C242B] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
              {examMode === 'n3mock'
                ? locale === 'vi'
                  ? 'Đề Thi Thử JLPT N3 · 20 câu · 4 kỹ năng (おかげで/せいで, うちに, ばかり)'
                  : 'JLPT N3-Style Mock Exam · 20 Questions · 4 Sections'
                : examMode === 'n4mock'
                ? locale === 'vi'
                  ? 'Đề Thi Thử JLPT N4 · 20 câu · 4 kỹ năng (Kính ngữ, Bị động, Sai khiến)'
                  : 'JLPT N4-Style Mock Exam · 20 Questions · 4 Sections'
                : examMode === 'mock20b'
                ? locale === 'vi'
                  ? 'Đề Thi Thử N5 — Đề B · 20 câu mới · 4 kỹ năng JLPT'
                  : 'N5-Style Mock Exam — Set B · 20 Fresh Questions · 4 JLPT Sections'
                : examMode === 'mock20'
                ? locale === 'vi'
                  ? 'Đề Thi Thử N5 — Đề A · 20 câu · 4 kỹ năng JLPT'
                  : 'N5-Style Mock Exam — Set A · 20 Questions · 4 JLPT Sections'
                : locale === 'vi'
                ? 'Checkpoint 1 (Units 1–3) · 4 Kỹ năng JLPT'
                : 'Checkpoint 1 (Units 1–3) · 4 JLPT Sections'}
            </h2>
            {examMode === 'checkpoint1' && authUser && (
              <span className="text-xs font-semibold text-[#3D6B52]">
                {locale === 'vi' ? 'Đồng bộ trực tiếp MySQL' : 'Synced with MySQL'}
              </span>
            )}
          </div>
          <p className="text-sm text-[#5A6570]">
            {isMockMode
              ? locale === 'vi'
                ? 'Tổng hợp kiến thức toàn khóa Units 1–10: 5 câu Từ vựng/Kanji, 5 câu Ngữ pháp (gồm 3 câu dạng sắp xếp dấu sao ★ đặc trưng JLPT), 5 bài Đọc hiểu ngắn và 5 câu Nghe hiểu có audio tiếng Nhật. Câu sai tự động chuyển vào Sổ lỗi sai.'
                : 'Covers all Units 1–10: 5 Vocab/Kanji, 5 Grammar (including 3 JLPT ★ sentence-ordering questions), 5 short Reading passages, and 5 Listening clips. Missed questions automatically enter your Mistake Notebook.'
              : locale === 'vi'
              ? 'Gồm 4 phần: Từ vựng & Kanji, Ngữ pháp, Đọc hiểu và Nghe hiểu. Nộp bài sẽ lưu lịch sử điểm vào MySQL, đẩy câu sai sang Sổ lỗi sai và hiện tức thì giải thích đã duyệt.'
              : 'Covers Vocab & Kanji, Grammar, Reading, and Listening. Submitting saves attempt history to MySQL, sends wrong answers to your Mistake Notebook, and shows pre-approved explanations.'}
          </p>
          <button
            type="button"
            onClick={handleStart}
            className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
          >
            {isMockMode
              ? locale === 'vi'
                ? `Bắt đầu ${examMode === 'n3mock' ? 'Đề N3' : examMode === 'n4mock' ? 'Đề N4' : examMode === 'mock20b' ? 'Đề N5 B' : 'Đề N5 A'} — 20 câu (30:00)`
                : `Start ${examMode === 'n3mock' ? 'N3 Mock' : examMode === 'n4mock' ? 'N4 Mock' : examMode === 'mock20b' ? 'N5 Set B' : 'N5 Set A'} — 20 Questions (30:00)`
              : locale === 'vi'
              ? 'Bắt đầu làm bài (15:00)'
              : 'Start Timed Checkpoint (15:00)'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {result && (
            <section className="bg-white border border-[#1C242B] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2D9] pb-3">
                <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
                  {locale === 'vi' ? 'Kết quả N5-Style Practice: ' : 'N5-Style Practice Result: '}
                  <span className={result.passed ? 'text-[#3D6B52]' : 'text-[#C83E2B]'}>
                    {result.overallPercent}% (
                    {result.passed
                      ? locale === 'vi'
                        ? 'Đạt cổng'
                        : 'Passed'
                      : locale === 'vi'
                      ? 'Chưa đạt cổng'
                      : 'Blocked'}
                    )
                  </span>
                </h2>
                <button
                  type="button"
                  onClick={handleStart}
                  className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
                >
                  {locale === 'vi' ? 'Làm lại đề này' : 'Retake Checkpoint'}
                </button>
              </div>

              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                    <th className="py-2 pr-4 font-medium">{locale === 'vi' ? 'Phần thi' : 'Section'}</th>
                    <th className="py-2 pr-4 font-medium">{locale === 'vi' ? 'Điểm' : 'Score'}</th>
                    <th className="py-2 font-medium">{locale === 'vi' ? 'Sàn 60%' : '60% Floor'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2D9]">
                  {Object.entries(result.sectionScores).map(([secKey, pct]) => (
                    <tr key={secKey}>
                      <td className="py-2.5 pr-4 font-medium">
                        {SECTION_LABELS[secKey]?.[locale] ?? secKey}
                      </td>
                      <td className="py-2.5 pr-4 font-bold">{pct}%</td>
                      <td className="py-2.5 text-xs font-semibold">
                        {pct >= 60 ? (
                          <span className="text-[#3D6B52]">
                            {locale === 'vi' ? 'Đạt (>= 60%)' : 'Passed (>= 60%)'}
                          </span>
                        ) : (
                          <span className="text-[#C83E2B]">
                            {locale === 'vi' ? 'Dưới sàn (< 60%)' : 'Below floor (< 60%)'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {!result.passed && (
                <div className="border-l-2 border-[#C83E2B] bg-[#FDF1EF] px-4 py-3 text-sm text-[#8F281A] flex flex-wrap items-center justify-between gap-3">
                  <span>
                    {locale === 'vi'
                      ? 'Các câu làm sai đã được lưu vào Sổ lỗi sai. Hãy ôn bù trước khi thi lại.'
                      : 'Missed questions were added to your Mistake Notebook. Review them before retaking.'}
                  </span>
                  <Link
                    to="/mistakes"
                    className="font-semibold text-[#1E3A5F] underline underline-offset-4"
                  >
                    {locale === 'vi' ? 'Mở sổ lỗi sai →' : 'Open Mistake Notebook →'}
                  </Link>
                </div>
              )}
            </section>
          )}

          {/* Question Jump Navigator + Progress Bar */}
          {!result && questions.length > 4 && (
            <nav
              aria-label={locale === 'vi' ? 'Chuyển nhanh câu hỏi' : 'Question navigator'}
              className="sticky top-16 z-10 bg-[#F7F6F2]/95 backdrop-blur-sm border border-[#D8D4C9] px-4 py-3 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-[#5A6570]">
                <span className="font-semibold text-[#1C242B]">
                  {locale === 'vi' ? 'Đã chọn:' : 'Answered:'}{' '}
                  {Object.keys(answers).length} / {questions.length}
                </span>
                <span className="font-mono">
                  {secondsLeft <= 120 && (
                    <span className="text-[#C83E2B] font-bold mr-2">
                      {locale === 'vi' ? 'Sắp hết giờ!' : 'Low time!'}
                    </span>
                  )}
                  {formatTimer(secondsLeft)}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {questions.map((q, idx) => {
                  const answered = !!answers[q.id];
                  return (
                    <a
                      key={q.id}
                      href={`#exam-q-${q.id}`}
                      className={`w-7 h-7 flex items-center justify-center border text-xs font-mono font-semibold ${
                        answered
                          ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                          : 'bg-white text-[#5A6570] border-[#CFCAC0] hover:border-[#1E3A5F]'
                      }`}
                    >
                      {idx + 1}
                    </a>
                  );
                })}
              </div>
            </nav>
          )}

          {questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const detail = result?.details.find((d) => d.questionId === q.id);
            const expKey = detail?.chosenOption ?? detail?.correctOption ?? 'A';
            const expObj = detail?.optionExplanations?.[expKey];
            return (
              <div
                id={`exam-q-${q.id}`}
                key={q.id}
                className="scroll-mt-36 bg-white border border-[#D8D4C9] p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6570]">
                  <span className="font-semibold text-[#1E3A5F]">
                    {locale === 'vi' ? `Câu ${qIdx + 1}` : `Q${qIdx + 1}`} ·{' '}
                    {SECTION_LABELS[q.section]?.[locale] ?? q.section}
                    {q.isStarOrder && (
                      <span className="ml-2 text-[#C83E2B] font-bold">★ JLPT</span>
                    )}
                  </span>
                  {q.mediaAudioUrl && (
                    <button
                      type="button"
                      onClick={() => speakJapanese(q.mediaAudioUrl!)}
                      className="px-2.5 py-1 border border-[#1E3A5F] text-[#1E3A5F] font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
                    >
                      {locale === 'vi' ? 'Nghe đoạn audio' : 'Play audio clip'}
                    </button>
                  )}
                </div>

                {q.readingPassage && (
                  <div className="bg-[#F7F6F2] border-l-2 border-[#1E3A5F] px-4 py-3 font-jp text-sm text-[#1C242B] whitespace-pre-line leading-relaxed">
                    {q.readingPassage}
                  </div>
                )}

                <p className="font-jp font-semibold text-base text-[#1C242B] whitespace-pre-line">
                  {q.questionText}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                    let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
                    if (detail) {
                      if (optKey === detail.correctOption) {
                        style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
                      } else if (optKey === chosen) {
                        style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
                      }
                    } else if (optKey === chosen) {
                      style = 'border-[#1E3A5F] bg-[#F7F6F2] text-[#1C242B] font-semibold';
                    }
                    return (
                      <button
                        key={optKey}
                        type="button"
                        disabled={!!result}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optKey }))}
                        className={`px-3.5 py-2.5 border text-left text-sm font-jp cursor-pointer ${style}`}
                      >
                        {optKey}. {q.options[optKey]}
                      </button>
                    );
                  })}
                </div>

                {detail && expObj && (
                  <div
                    className={`px-4 py-2.5 text-xs border-l-2 ${
                      detail.isCorrect
                        ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                        : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
                    }`}
                  >
                    <strong className="block mb-0.5">
                      {locale === 'vi'
                        ? `Giải thích đã duyệt (${detail.chosenOption ? `bạn chọn ${detail.chosenOption}` : 'bỏ trống'}):`
                        : `Pre-approved explanation (${detail.chosenOption ? `you chose ${detail.chosenOption}` : 'unanswered'}):`}
                    </strong>
                    {expObj[locale]}
                  </div>
                )}
              </div>
            );
          })}

          {!result && (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="px-6 py-3 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] disabled:opacity-40 cursor-pointer"
            >
              {locale === 'vi' ? 'Nộp bài & Chấm điểm 4 phần' : 'Submit & Grade 4 Sections'}
            </button>
          )}
        </div>
      )}

      {/* Result History from MySQL (FR-11) */}
      {history.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-[#D8D4C9]">
          <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {locale === 'vi' ? 'Lịch sử làm bài (MySQL)' : 'Attempt History (MySQL)'}
          </h2>
          <table className="w-full text-left text-sm border-collapse border-t border-[#1C242B]">
            <thead>
              <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                <th className="py-2.5 pr-4 font-medium">{locale === 'vi' ? 'Thời điểm' : 'Submitted'}</th>
                <th className="py-2.5 pr-4 font-medium">{locale === 'vi' ? 'Tổng điểm' : 'Overall'}</th>
                <th className="py-2.5 pr-4 font-medium">{locale === 'vi' ? 'Thấp nhất' : 'Min Section'}</th>
                <th className="py-2.5 font-medium">{locale === 'vi' ? 'Kết quả' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E2D9]">
              {history.map((row) => (
                <tr key={row.id}>
                  <td className="py-2.5 pr-4 font-mono text-xs text-[#5A6570]">
                    {row.submittedAt ? row.submittedAt.slice(0, 16).replace('T', ' ') : '—'}
                  </td>
                  <td className="py-2.5 pr-4 font-bold">{row.overallPercent}%</td>
                  <td className="py-2.5 pr-4">{row.minSectionAchievedPercent}%</td>
                  <td className="py-2.5 text-xs font-semibold">
                    {row.passed ? (
                      <span className="text-[#3D6B52]">{locale === 'vi' ? 'Đạt' : 'Passed'}</span>
                    ) : (
                      <span className="text-[#C83E2B]">{locale === 'vi' ? 'Chưa đạt' : 'Blocked'}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
};
