import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FuriganaText } from '../components/common/FuriganaText';
import { HankoStampBook } from '../components/common/HankoStampBook';
import { Locale } from '../types/domain';
import { useLearningState } from '../context/LearningStateContext';
import { speakJapanese } from '../utils/japaneseAudio';

interface SentenceToken {
  id: string;
  kanji: string;
  reading?: string;
  romaji: string;
  role: { vi: string; en: string };
  cue: { vi: string; en: string };
  note: { vi: string; en: string };
}

const HERO_SENTENCE_TOKENS: SentenceToken[] = [
  {
    id: 'watashi',
    kanji: '私',
    reading: 'わたし',
    romaji: 'watashi',
    role: { vi: 'Đại từ (Tôi)', en: 'Pronoun (I, me)' },
    cue: { vi: 'Hán Việt: TƯ (riêng tư, bản thân)', en: 'Mnemonic: Grain + private self' },
    note: {
      vi: 'Không gắn ～さん sau tên của chính mình khi tự giới thiệu.',
      en: 'Never attach ～さん to your own name when introducing yourself.',
    },
  },
  {
    id: 'wa',
    kanji: 'は',
    romaji: 'wa',
    role: { vi: 'Trợ từ chủ đề (đọc là wa)', en: 'Topic particle (pronounced wa)' },
    cue: { vi: 'Chính tả: luôn viết は, không viết わ', en: 'Spelling rule: always written は, never わ' },
    note: {
      vi: 'Lỗi phổ biến nhất ở Bài 1 là viết わたしわ vì nghe đọc là "wa".',
      en: 'Most common Lesson 1 mistake: writing わたしわ because it sounds like "wa".',
    },
  },
  {
    id: 'daigaku',
    kanji: 'さくら大学',
    reading: 'さくらだいがく',
    romaji: 'sakura-daigaku',
    role: { vi: 'Tổ chức (N1 — đứng trước の)', en: 'Organization (N1 — comes before の)' },
    cue: { vi: 'Hán Việt: ĐẠI HỌC (大 Đại · 学 Học)', en: 'Mnemonic: Big (大) + Study (学) = University' },
    note: {
      vi: 'Trong cụm N1 の N2, tên trường/công ty luôn đặt trước trợ từ の.',
      en: 'In N1 の N2, the school or company always precedes の.',
    },
  },
  {
    id: 'no',
    kanji: 'の',
    romaji: 'no',
    role: { vi: 'Trợ từ liên kết danh từ (của / thuộc)', en: 'Noun-linking particle (of / at)' },
    cue: { vi: 'Thứ tự ngược tiếng Việt: N1 の N2', en: 'Modifier first: [Group N1] の [Role N2]' },
    note: {
      vi: 'Viết ngược thành 学生の 大学 sẽ đổi nghĩa thành "trường đại học của sinh viên".',
      en: 'Reversing to 学生の 大学 changes the meaning to "a student’s university".',
    },
  },
  {
    id: 'gakusei',
    kanji: '学生です',
    reading: 'がくせいです',
    romaji: 'gakusei desu',
    role: { vi: 'Danh từ chính (N2) + です lịch sự', en: 'Main noun (N2) + polite です' },
    cue: { vi: 'Hán Việt: HỌC SINH (学 Học · 生 Sinh)', en: 'Mnemonic: Study (学) + Life (生) = Student' },
    note: {
      vi: 'Chú ý trường âm せい (se-e) kéo dài 2 phách; giữ です khi mới gặp lần đầu.',
      en: 'Hold the long vowel せい for 2 beats; keep です in polite first meetings.',
    },
  },
];

const UNIT_1_VOCAB_PREVIEW = [
  {
    jp: '学生',
    kana: 'がくせい',
    romaji: 'gakusei',
    cue: { vi: 'HỌC SINH', en: 'Study + Life' },
    meaning: { vi: 'Sinh viên, học sinh', en: 'University student' },
  },
  {
    jp: '先生',
    kana: 'せんせい',
    romaji: 'sensei',
    cue: { vi: 'TIÊN SINH', en: 'Ahead + Life' },
    meaning: { vi: 'Giáo viên, giảng viên', en: 'Teacher, professor' },
  },
  {
    jp: '会社員',
    kana: 'かいしゃいん',
    romaji: 'kaishain',
    cue: { vi: 'HỘI XÃ VIÊN', en: 'Company + Member' },
    meaning: { vi: 'Nhân viên công ty (nói chung)', en: 'Company employee (general)' },
  },
  {
    jp: '社員',
    kana: 'しゃいん',
    romaji: 'shain',
    cue: { vi: 'XÃ VIÊN', en: 'Firm + Member' },
    meaning: { vi: 'Nhân viên của [tên công ty]', en: 'Employee of [specific company]' },
  },
  {
    jp: '日本人',
    kana: 'にほんじん',
    romaji: 'nihonjin',
    cue: { vi: 'NHẬT BẢN NHÂN', en: 'Sun + Origin + Person' },
    meaning: { vi: 'Người Nhật Bản', en: 'Japanese national' },
  },
];

export const DashboardPage: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { mistakes, kanaCheckPassed, completedUnits, checkpoint1Passed } = useLearningState();
  const dueMistakesCount = mistakes.filter((m) => m.dueToday).length;

  const [selectedTokenId, setSelectedTokenId] = useState<string>('wa');
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [showRomaji, setShowRomaji] = useState<boolean>(true);
  const [showVocabTable, setShowVocabTable] = useState<boolean>(false);
  const [hoursPerDay, setHoursPerDay] = useState<number>(1.0);

  // Dynamic "Next Best Action" across all 10 N5 units
  const nextIncompleteUnit = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find(
    (u) => !completedUnits.includes(u)
  );
  const completedCount = completedUnits.filter((u) => u >= 1 && u <= 10).length;
  const completionPct = Math.round((completedCount / 10) * 100);

  const nextStep = !kanaCheckPassed
    ? {
        title: {
          vi: 'Bước tiếp theo: Unit 0 — Học bảng Kana & vượt qua Kana Check (>= 90%)',
          en: 'Your next step: Unit 0 — Learn Kana & pass the Kana Check (>= 90%)',
        },
        cta: { vi: 'Bắt đầu Unit 0 →', en: 'Start Unit 0 →' },
        to: '/kana',
      }
    : nextIncompleteUnit && nextIncompleteUnit <= 3
    ? {
        title: {
          vi: `Bước tiếp theo: Unit ${nextIncompleteUnit} — Phiên 5 thẻ (~5 phút)`,
          en: `Your next step: Unit ${nextIncompleteUnit} — 5-Card Session (~5 min)`,
        },
        cta: { vi: `Học Unit ${nextIncompleteUnit} (5 phút) →`, en: `Start Unit ${nextIncompleteUnit} (5 min) →` },
        to: `/microlearning?unit=${nextIncompleteUnit}`,
      }
    : !checkpoint1Passed
    ? {
        title: {
          vi: 'Bước tiếp theo: Thi N5-Style Practice Checkpoint 1 (Units 1–3)',
          en: 'Your next step: Take N5-Style Practice Checkpoint 1 (Units 1–3)',
        },
        cta: { vi: 'Mở Checkpoint 1 →', en: 'Open Checkpoint 1 →' },
        to: '/checkpoint',
      }
    : nextIncompleteUnit
    ? {
        title: {
          vi: `Bước tiếp theo: Unit ${nextIncompleteUnit} — Hoàn tất lõi ngữ pháp N5 (Units 4–10)`,
          en: `Your next step: Unit ${nextIncompleteUnit} — Complete Core N5 Grammar (Units 4–10)`,
        },
        cta: { vi: `Học Unit ${nextIncompleteUnit} (5 phút) →`, en: `Start Unit ${nextIncompleteUnit} (5 min) →` },
        to: `/microlearning?unit=${nextIncompleteUnit}`,
      }
    : {
        title: {
          vi: 'Bạn đã học xong cả 10 bài N5! Hãy làm Đề Thi Thử N5 Thực Chiến (20 câu · 30 phút).',
          en: 'You completed all 10 N5 units! Take the Full 20-Question N5-Style Mock Exam.',
        },
        cta: { vi: 'Thi thử N5 (20 câu) →', en: 'Take 20-Q N5 Mock →' },
        to: '/checkpoint?mode=mock20',
      };

  const selectedToken =
    HERO_SENTENCE_TOKENS.find((t) => t.id === selectedTokenId) ?? HERO_SENTENCE_TOKENS[0];

  const totalN5Hours = 30;
  const daysRemaining = Math.ceil(totalN5Hours / Math.max(hoursPerDay, 0.25));
  const finishDate = new Date();
  finishDate.setDate(finishDate.getDate() + daysRemaining);

  return (
    <div className="space-y-10">
      {/* Next-Step-First Learner Focus Bar */}
      <section className="bg-white border border-[#1C242B] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#1C242B]">{nextStep.title[locale]}</p>
          {dueMistakesCount > 0 && (
            <p className="text-xs text-[#5A6570]">
              {locale === 'vi'
                ? `Bạn cũng có ${dueMistakesCount} câu sai đến hạn ôn hôm nay — `
                : `You also have ${dueMistakesCount} due mistake${dueMistakesCount === 1 ? '' : 's'} today — `}
              <Link to="/mistakes" className="text-[#C83E2B] font-semibold underline underline-offset-4">
                {locale === 'vi' ? 'Ôn ngay' : 'Review now'}
              </Link>
            </p>
          )}
        </div>
        <Link
          to={nextStep.to}
          className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] shrink-0 text-center"
        >
          {nextStep.cta[locale]}
        </Link>
      </section>

      {/* Asymmetric Editorial Hero + Live Sentence Anatomy */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-[#D8D4C9] pb-10">
        {/* Dominant Left Column: Headline + Interactive Sentence Anatomy */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold leading-tight text-[#1C242B]">
              {locale === 'vi'
                ? 'Học tiếng Nhật N5 dùng được trong đời sống, kiểm chứng bằng N5-Style Checkpoint.'
                : 'Learn usable daily N5 Japanese, verified by honest N5-Style Checkpoints.'}
            </h1>
            <p className="text-base text-[#5A6570] max-w-2xl leading-relaxed">
              {locale === 'vi'
                ? 'Mỗi phiên học gói gọn 5 thẻ tạo sinh chủ động (gõ Kana, ghép câu, nhập vai ngắn), lịch ôn 1–60 ngày có trần 25 thẻ/ngày và âm Hán Việt cho từng chữ Kanji.'
                : 'Bounded 5-card active sessions (typed Kana, sentence building, short role-play), a 1–60 day review schedule capped at 25/day, and component mnemonics for every Kanji.'}
            </p>
          </div>

          {/* ONE MEMORABLE THING: Live Interactive Unit 1 Sentence & Kanji Anatomy Strip */}
          <div className="bg-white border border-[#1C242B] p-5 md:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-3">
              <span className="text-sm font-semibold text-[#1C242B]">
                {locale === 'vi'
                  ? 'Bấm vào từng phần câu mẫu Bài 1 để xem cấu trúc & âm Hán Việt:'
                  : 'Click any part of this Unit 1 sentence to inspect grammar & mnemonics:'}
              </span>
              <div className="flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => speakJapanese('わたしは さくらだいがくの がくせいです。')}
                  className="font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
                >
                  {locale === 'vi' ? 'Nghe cả câu' : 'Play sentence'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFurigana((v) => !v)}
                  className="font-medium text-[#5A6570] underline underline-offset-4 cursor-pointer"
                >
                  {showFurigana
                    ? locale === 'vi'
                      ? 'Ẩn Furigana'
                      : 'Hide Furigana'
                    : locale === 'vi'
                    ? 'Hiện Furigana'
                    : 'Show Furigana'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowRomaji((v) => !v)}
                  className="font-medium text-[#5A6570] underline underline-offset-4 cursor-pointer"
                >
                  {showRomaji
                    ? locale === 'vi'
                      ? 'Ẩn Romaji (Bài 1)'
                      : 'Hide Romaji (Unit 1)'
                    : locale === 'vi'
                    ? 'Hiện Romaji (Bài 1)'
                    : 'Show Romaji (Unit 1)'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-3 font-serif-jp text-2xl md:text-3xl leading-relaxed">
              {HERO_SENTENCE_TOKENS.map((token) => {
                const active = token.id === selectedToken.id;
                return (
                  <button
                    key={token.id}
                    type="button"
                    onClick={() => {
                      setSelectedTokenId(token.id);
                      speakJapanese(token.reading ?? token.kanji);
                    }}
                    className={`px-2 py-1 border-b-2 transition-colors cursor-pointer text-center ${
                      active
                        ? 'border-[#C83E2B] bg-[#F7F6F2] text-[#1C242B]'
                        : 'border-transparent text-[#34404A] hover:border-[#CFCAC0]'
                    }`}
                  >
                    <div>
                      {token.reading ? (
                        <FuriganaText
                          kanji={token.kanji}
                          reading={token.reading}
                          showFurigana={showFurigana}
                        />
                      ) : (
                        <span>{token.kanji}</span>
                      )}
                    </div>
                    {showRomaji && (
                      <div className="font-mono text-xs text-[#5A6570] mt-0.5 font-normal">
                        {token.romaji}
                      </div>
                    )}
                  </button>
                );
              })}
              <span className="text-[#5A6570]">。</span>
            </div>

            {/* Live plain-text inspection output */}
            <div className="border-t border-[#E5E2D9] pt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-[#5A6570] text-xs mb-1">
                  {locale === 'vi' ? 'Chức năng' : 'Grammar role'}
                </div>
                <div className="font-semibold text-[#1C242B]">{selectedToken.role[locale]}</div>
              </div>
              <div>
                <div className="text-[#5A6570] text-xs mb-1">
                  {locale === 'vi' ? 'Gợi nhớ / Âm Hán Việt' : 'Mnemonic / Rule'}
                </div>
                <div className="font-semibold text-[#1E3A5F]">{selectedToken.cue[locale]}</div>
              </div>
              <div>
                <div className="text-[#5A6570] text-xs mb-1">
                  {locale === 'vi' ? 'Lưu ý thực tế' : 'Usage note'}
                </div>
                <div className="text-[#34404A]">{selectedToken.note[locale]}</div>
              </div>
            </div>
          </div>

          {/* Direct Actions */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            {!kanaCheckPassed ? (
              <Link
                to="/kana"
                className="inline-block bg-[#1E3A5F] text-white text-sm font-semibold px-5 py-3 hover:bg-[#162C49] transition-colors"
              >
                {locale === 'vi'
                  ? 'Bắt đầu từ số 0: Học Kana (Unit 0)'
                  : 'Start from Zero: Kana Speedrun (Unit 0)'}
              </Link>
            ) : (
              <Link
                to="/microlearning"
                className="inline-block bg-[#1E3A5F] text-white text-sm font-semibold px-5 py-3 hover:bg-[#162C49] transition-colors"
              >
                {locale === 'vi' ? 'Bắt đầu phiên 5 thẻ (5 phút)' : 'Start 5-card session (5 min)'}
              </Link>
            )}
            <Link
              to="/microlearning"
              className="text-sm font-medium text-[#1C242B] underline underline-offset-4 hover:text-[#1E3A5F]"
            >
              {locale === 'vi' ? 'Học thử Unit 1 (5 thẻ)' : 'Try Unit 1 (5 cards)'}
            </Link>
            <Link
              to="/units"
              className="text-sm font-medium text-[#5A6570] underline underline-offset-4 hover:text-[#1C242B]"
            >
              {locale === 'vi' ? 'Xem lộ trình N5' : 'Browse N5 syllabus'}
            </Link>
            <Link
              to="/reference"
              className="text-sm font-medium text-[#5A6570] underline underline-offset-4 hover:text-[#1C242B]"
            >
              {locale === 'vi' ? '100 Kanji & Tập viết' : '100 Kanji & Writing Pad'}
            </Link>
          </div>
        </div>

        {/* Quiet Right Rail: Plain-text Study Ledger & Study Plan (no card grid!) */}
        <aside className="lg:col-span-4 lg:border-l lg:border-[#D8D4C9] lg:pl-8 space-y-6">
          <div>
            <h2 className="font-serif-jp text-lg font-bold text-[#1C242B] mb-3">
              {locale === 'vi' ? 'Sổ theo dõi hôm nay' : "Today's study ledger"}
            </h2>
            <dl className="divide-y divide-[#E5E2D9] text-sm">
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#5A6570]">
                  {locale === 'vi' ? 'Bài đang học' : 'Active unit'}
                </dt>
                <dd className="font-semibold text-right">
                  {nextIncompleteUnit ? `Unit ${nextIncompleteUnit}` : 'Mock N5 (20Q)'}
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#5A6570]">
                  {locale === 'vi' ? 'Tiến độ khóa N5' : 'N5 completion'}
                </dt>
                <dd className="font-semibold">
                  {completionPct}% ({completedCount} / 10 {locale === 'vi' ? 'bài' : 'units'})
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#5A6570]">
                  {locale === 'vi' ? 'Thẻ đến hạn (trần 25/ngày)' : 'Due cards (25/day cap)'}
                </dt>
                <dd className="font-semibold">5 / 25</dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#5A6570]">
                  {locale === 'vi' ? 'Sổ lỗi sai cần ôn' : 'Mistakes due'}
                </dt>
                <dd>
                  <Link
                    to="/mistakes"
                    className="font-semibold text-[#C83E2B] underline underline-offset-4"
                  >
                    {dueMistakesCount} {locale === 'vi' ? 'câu' : dueMistakesCount === 1 ? 'item' : 'items'}
                  </Link>
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#5A6570]">
                  {locale === 'vi' ? 'Độ chính xác sau >= 7 ngày' : '>= 7-day delayed recall'}
                </dt>
                <dd className="font-semibold text-[#3D6B52]">85%</dd>
              </div>
            </dl>
          </div>

          <div className="pt-4 border-t border-[#D8D4C9] space-y-3">
            <div className="flex items-baseline justify-between">
              <label htmlFor="hours-slider" className="text-sm font-semibold text-[#1C242B]">
                {locale === 'vi' ? 'Quỹ giờ học mỗi ngày' : 'Daily study target'}
              </label>
              <span className="text-sm font-semibold text-[#1E3A5F]">
                {hoursPerDay.toFixed(2)} {locale === 'vi' ? 'giờ/ngày' : 'h/day'}
              </span>
            </div>
            <input
              id="hours-slider"
              type="range"
              min={0.25}
              max={4}
              step={0.25}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(parseFloat(e.target.value))}
              className="w-full accent-[#1E3A5F] cursor-pointer"
            />
            <p className="text-sm text-[#5A6570]">
              {locale === 'vi'
                ? 'Dự kiến xong khóa nền tảng 10 bài (~30 giờ): '
                : 'Projected 10-Unit Starter Course (~30h): '}
              <strong className="text-[#1C242B]">{finishDate.toISOString().slice(0, 10)}</strong>{' '}
              ({daysRemaining} {locale === 'vi' ? 'ngày' : 'days'})
            </p>
            <p className="text-xs text-[#5A6570]">
              {locale === 'vi'
                ? 'Lưu ý: 30 giờ giúp bạn nắm nền tảng giao tiếp sinh tồn (Kana + 10 bài cốt lõi). Để thi đỗ JLPT N5 thực tế cần khoảng 150–200 giờ luyện thêm.'
                : 'Note: ~30h covers the 10-unit survival foundation. Full JLPT N5 exam readiness typically takes ~150–220h of cumulative study.'}
            </p>
          </div>
        </aside>
      </section>

      {/* Hanko Mastery Stamp Book (Phase 4 v1.5 Reward) */}
      <HankoStampBook />

      {/* Collapsible Unit 1 Vocabulary & Kanji Reference (keeps Dashboard calm) */}
      <section className="border-t border-[#D8D4C9] pt-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif-jp text-lg font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Từ vựng & Kanji trọng tâm — Unit 1: Tự giới thiệu'
              : 'Core Vocabulary & Kanji — Unit 1: Self-Introduction'}
          </h2>
          <button
            type="button"
            onClick={() => setShowVocabTable((v) => !v)}
            className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
          >
            {showVocabTable
              ? locale === 'vi'
                ? 'Thu gọn bảng từ vựng'
                : 'Hide vocabulary table'
              : locale === 'vi'
              ? 'Mở bảng từ vựng (5 từ)'
              : 'Show vocabulary table (5 words)'}
          </button>
        </div>

        {showVocabTable && (
          <div className="overflow-x-auto border-t border-[#1C242B]">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                  <th className="py-3 pr-4 font-medium">Kanji</th>
                  <th className="py-3 pr-4 font-medium">Kana {showRomaji && '/ Romaji'}</th>
                  <th className="py-3 pr-4 font-medium">
                    {locale === 'vi' ? 'Âm Hán Việt' : 'Component Mnemonic'}
                  </th>
                  <th className="py-3 pr-4 font-medium">{locale === 'vi' ? 'Nghĩa' : 'Meaning'}</th>
                  <th className="py-3 font-medium text-right">Audio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2D9]">
                {UNIT_1_VOCAB_PREVIEW.map((row) => (
                  <tr key={row.jp} className="hover:bg-white/70">
                    <td className="py-3 pr-4 font-serif-jp text-lg font-bold text-[#1C242B]">
                      {row.jp}
                    </td>
                    <td className="py-3 pr-4 font-jp text-[#34404A]">
                      {row.kana}
                      {showRomaji && (
                        <span className="ml-2 font-mono text-xs text-[#5A6570]">({row.romaji})</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-medium text-[#1E3A5F]">{row.cue[locale]}</td>
                    <td className="py-3 pr-4 text-[#34404A]">{row.meaning[locale]}</td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => speakJapanese(row.kana)}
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
        )}
      </section>
    </div>
  );
};
