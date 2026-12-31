import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FuriganaText } from '../components/FuriganaText';
import { Locale } from '../types/domain';
import { speakJapanese } from '../utils/japaneseAudio';
import { useLearningState } from '../context/LearningStateContext';

const LINEAR_N5_PATH = [
  {
    id: 0,
    code: 'Unit 0',
    title: { vi: 'Bảng chữ cái Kana & Quy tắc đọc', en: 'Kana & Orthographic Rules' },
    jp: 'ひらがな・カタカナ',
    canDo: {
      vi: 'Đọc & gõ thành thạo Hiragana, Katakana, trường âm và âm ngắt っ.',
      en: 'Read & type all Hiragana, Katakana, long vowels, and small っ.',
    },
    status: { vi: 'Hoàn thành', en: 'Completed' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 100,
    code: 'Gate 0',
    title: { vi: 'Kiểm tra Kana (>= 90%) + Vượt cấp', en: 'Kana Check (>= 90%) + Placement Skip' },
    jp: 'かなチェック',
    canDo: {
      vi: 'Bài kiểm tra Kana riêng (>= 90%) trước khi bỏ qua Unit 0.',
      en: 'Separate Kana recognition & typing check (>= 90%) before skipping Unit 0.',
    },
    status: { vi: 'Đã đạt', en: 'Passed' },
    locked: false,
    type: 'CHECKPOINT',
    audioVerified: true,
  },
  {
    id: 1,
    code: 'Unit 1',
    title: { vi: 'Giới thiệu bản thân & Quốc tịch', en: 'Introductions & Identity' },
    jp: 'はじめまして',
    canDo: {
      vi: 'Tự giới thiệu tên, quốc tịch, trường/công ty và đáp lại lời chào lịch sự.',
      en: 'Introduce name, nationality, school/company, and reply politely.',
    },
    status: { vi: 'Đang học', en: 'In Progress' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 2,
    code: 'Unit 2',
    title: { vi: 'Gọi đồ uống & món ăn tại quán', en: 'Ordering Drinks & Food at a Café' },
    jp: 'カフェで ちゅうもん',
    canDo: {
      vi: 'Gọi món, hỏi giá tiền và giao tiếp cơ bản tại quầy.',
      en: 'Order a drink/meal, ask prices, and handle simple counter exchanges.',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 3,
    code: 'Unit 3',
    title: { vi: 'Lịch trình hàng ngày & Giờ giấc', en: 'Daily Routine & Telling Time' },
    jp: 'まいにちの せいかつ',
    canDo: {
      vi: 'Nói giờ mở cửa, lịch sinh hoạt và thời gian di chuyển.',
      en: 'Describe daily schedules, opening hours, and travel times.',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 101,
    code: 'Gate 1',
    title: { vi: 'N5-Style Practice Checkpoint 1 (Units 1–3)', en: 'N5-Style Practice Checkpoint 1 (Units 1–3)' },
    jp: 'N5形式 練習チェックポイント 1',
    canDo: {
      vi: 'Cần >= 80% tổng điểm VÀ >= 60% tối thiểu ở từng phần Từ vựng, Ngữ pháp, Đọc, Nghe.',
      en: 'Requires >= 80% overall AND >= 60% minimum in Vocab, Grammar, Reading, and Listening.',
    },
    status: { vi: 'Mở khóa', en: 'Unlocked' },
    locked: false,
    type: 'CHECKPOINT',
    audioVerified: true,
  },
];

const UNIT_1_DIALOGUE = [
  {
    speaker: 'リン',
    jp: 'はじめまして。私は リンです。ベトナムから 来ました。さくら大学の 学生です。',
    vi: 'Xin chào lần đầu gặp mặt. Tôi là Linh. Tôi đến từ Việt Nam. Tôi là sinh viên Đại học Sakura.',
    en: 'Nice to meet you. I am Linh. I came from Vietnam. I am a student at Sakura University.',
  },
  {
    speaker: 'さとう',
    jp: 'はじめまして。さとう けんです。ABCの しゃいんです。エンジニアです。',
    vi: 'Rất vui được gặp bạn. Tôi là Ken Sato. Tôi là nhân viên công ty ABC, làm kỹ sư.',
    en: 'Nice to meet you. I am Ken Sato. I am an employee of ABC, working as an engineer.',
  },
];

export const UnitsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { kanaCheckPassed } = useLearningState();

  const [openUnit1Lesson, setOpenUnit1Lesson] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [shadowingDone, setShadowingDone] = useState(false);

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D8D4C9] pb-5">
        <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">
          {locale === 'vi' ? 'Lộ trình tuyến tính JLPT N5 — ' : 'JLPT N5 Linear Syllabus — '}
          <FuriganaText kanji="日本語" reading="にほんご" />
        </h1>
        <p className="mt-2 text-sm text-[#5A6570] max-w-2xl">
          {locale === 'vi'
            ? 'Mỗi bài gắn với 1 mục tiêu giao tiếp Can-Do cụ thể, audio đã kiểm duyệt trọng âm cao độ (Pitch Accent) và cổng N5-Style Practice mỗi 3 bài.'
            : 'Linear path with concrete Can-Do goals, human pitch-accent audio QA, and N5-Style Practice checkpoints every 3 units.'}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#1C242B] text-[#5A6570]">
              <th className="py-3 pr-4 font-medium w-24">{locale === 'vi' ? 'Bài' : 'Unit'}</th>
              <th className="py-3 pr-4 font-medium">
                {locale === 'vi' ? 'Chủ đề & Mục tiêu Can-Do' : 'Topic & Can-Do Goal'}
              </th>
              <th className="py-3 pr-4 font-medium w-32">Audio QA</th>
              <th className="py-3 pr-4 font-medium w-28">
                {locale === 'vi' ? 'Trạng thái' : 'Status'}
              </th>
              <th className="py-3 font-medium text-right w-48">
                {locale === 'vi' ? 'Hành động' : 'Action'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2D9]">
            {LINEAR_N5_PATH.map((item) => (
              <tr key={item.id} className={item.type === 'CHECKPOINT' ? 'bg-white' : ''}>
                <td className="py-4 pr-4 align-top font-semibold text-[#1C242B]">{item.code}</td>
                <td className="py-4 pr-4 align-top space-y-1">
                  <div className="font-semibold text-[#1C242B]">
                    {item.title[locale]}{' '}
                    <span className="font-jp font-normal text-[#5A6570] ml-1">{item.jp}</span>
                  </div>
                  <p className="text-xs text-[#5A6570]">{item.canDo[locale]}</p>
                </td>
                <td className="py-4 pr-4 align-top text-xs">
                  <span
                    className={
                      item.audioVerified ? 'text-[#3D6B52] font-semibold' : 'text-[#5A6570]'
                    }
                  >
                    {item.audioVerified
                      ? locale === 'vi'
                        ? 'Đã duyệt'
                        : 'Verified'
                      : locale === 'vi'
                      ? 'Chờ duyệt'
                      : 'Pending QA'}
                  </span>
                </td>
                <td className="py-4 pr-4 align-top text-xs font-medium text-[#34404A]">
                  {item.id === 0 || item.id === 100
                    ? kanaCheckPassed
                      ? locale === 'vi'
                        ? 'Đã đạt'
                        : 'Passed'
                      : locale === 'vi'
                      ? 'Bắt đầu tại đây'
                      : 'Start here'
                    : item.status[locale]}
                </td>
                <td className="py-4 align-top text-right">
                  {!item.locked ? (
                    <div className="flex flex-col items-end gap-1.5">
                      <Link
                        to={
                          item.id === 0 || item.id === 100
                            ? '/kana'
                            : item.type === 'CHECKPOINT'
                            ? '/checkpoint'
                            : `/microlearning?unit=${item.id}`
                        }
                        className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B]"
                      >
                        {item.id === 0
                          ? locale === 'vi'
                            ? 'Học Kana (Unit 0)'
                            : 'Open Kana Speedrun'
                          : item.id === 100
                          ? locale === 'vi'
                            ? 'Làm Kana Check (>= 90%)'
                            : 'Take Kana Check (>= 90%)'
                          : item.type === 'CHECKPOINT'
                          ? locale === 'vi'
                            ? 'Mở Checkpoint'
                            : 'Open Checkpoint'
                          : locale === 'vi'
                          ? 'Vào phiên 5 thẻ'
                          : 'Start 5-Min Lesson'}
                      </Link>
                      {item.id === 1 && (
                        <button
                          type="button"
                          onClick={() => setOpenUnit1Lesson((v) => !v)}
                          className="text-xs text-[#5A6570] underline underline-offset-4 hover:text-[#1C242B] cursor-pointer"
                        >
                          {openUnit1Lesson
                            ? locale === 'vi'
                              ? 'Ẩn hội thoại & Shadowing'
                              : 'Hide Dialogue & Shadowing'
                            : locale === 'vi'
                            ? 'Xem hội thoại & Shadowing'
                            : 'Open Dialogue & Shadowing'}
                        </button>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs text-[#9AA3AB]">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Expandable Unit 1 Dialogue & Self-Practice Shadowing (FR-04, FR-05) */}
      {openUnit1Lesson && (
        <section className="bg-white border border-[#1C242B] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4">
            <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
              {locale === 'vi'
                ? 'Unit 1: Hội thoại tình huống & Tự luyện Shadowing'
                : 'Unit 1: Situational Dialogue & Shadowing Self-Practice'}
            </h2>
            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="text-xs font-medium text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
            >
              {showTranslation
                ? locale === 'vi'
                  ? 'Ẩn bản dịch'
                  : 'Hide translation'
                : locale === 'vi'
                ? 'Hiện bản dịch'
                : 'Show translation'}
            </button>
          </div>

          <div className="divide-y divide-[#E5E2D9]">
            {UNIT_1_DIALOGUE.map((line) => (
              <div key={line.speaker} className="py-3.5 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#1E3A5F]">{line.speaker}</span>
                  <p className="font-jp text-base text-[#1C242B]">{line.jp}</p>
                  {showTranslation && (
                    <p className="text-xs text-[#5A6570]">{line[locale]}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(line.jp)}
                  className="px-3 py-1.5 border border-[#1E3A5F] text-[#1E3A5F] text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white shrink-0 cursor-pointer"
                >
                  {locale === 'vi' ? 'Nghe' : 'Play'}
                </button>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E5E2D9] flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={shadowingDone}
                onChange={(e) => setShadowingDone(e.target.checked)}
                className="accent-[#3D6B52]"
              />
              <span>
                {locale === 'vi'
                  ? 'Đã tự luyện đọc nhại Shadowing xong (không chấm điểm AI)'
                  : 'Completed personal Shadowing self-practice (no AI speech scoring)'}
              </span>
            </label>
            <Link
              to="/microlearning"
              className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49]"
            >
              {locale === 'vi' ? 'Chuyển sang phiên 5 thẻ →' : 'Continue to 5-card practice →'}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};
