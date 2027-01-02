import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLearningState } from '../../context/LearningStateContext';
import { Locale } from '../../types/domain';

interface StampDef {
  id: string;
  kanji: string;
  label: { vi: string; en: string };
  criteria: { vi: string; en: string };
  earned: boolean;
  to: string;
}

export const HankoStampBook: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { kanaCheckPassed, completedUnits, checkpoint1Passed, currentStreak } =
    useLearningState();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);

  const handleExportProgress = () => {
    const payload: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('ng_') || key === 'ui_locale')) {
        const val = localStorage.getItem(key);
        if (val !== null) payload[key] = val;
      }
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nihonlab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg(
      locale === 'vi'
        ? 'Đã tải xuống file sao lưu tiến độ (.json).'
        : 'Downloaded progress backup (.json).'
    );
  };

  const handleImportProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as Record<string, unknown>;
        Object.entries(parsed).forEach(([k, v]) => {
          if ((k.startsWith('ng_') || k === 'ui_locale') && typeof v === 'string') {
            localStorage.setItem(k, v);
          }
        });
        window.location.reload();
      } catch {
        setBackupMsg(
          locale === 'vi' ? 'File sao lưu không hợp lệ.' : 'Invalid backup JSON file.'
        );
      }
    };
    reader.readAsText(file);
  };

  const stamps: StampDef[] = [
    {
      id: 'kana',
      kanji: '仮',
      label: { vi: 'Kana (Unit 0)', en: 'Kana (Unit 0)' },
      criteria: { vi: 'Đạt Kana Check >= 90%', en: 'Pass Kana Check >= 90%' },
      earned: kanaCheckPassed,
      to: '/kana',
    },
    {
      id: 'u1',
      kanji: '初',
      label: { vi: 'Bài 1 · Giới thiệu', en: 'Unit 1 · Intro' },
      criteria: { vi: 'Hoàn thành 5 thẻ Bài 1', en: 'Finish Unit 1 5-card set' },
      earned: completedUnits.includes(1),
      to: '/microlearning?unit=1',
    },
    {
      id: 'u2',
      kanji: '食',
      label: { vi: 'Bài 2 · Quán ăn', en: 'Unit 2 · Café' },
      criteria: { vi: 'Hoàn thành 5 thẻ Bài 2', en: 'Finish Unit 2 5-card set' },
      earned: completedUnits.includes(2),
      to: '/microlearning?unit=2',
    },
    {
      id: 'u3',
      kanji: '時',
      label: { vi: 'Bài 3 · Giờ giấc', en: 'Unit 3 · Time' },
      criteria: { vi: 'Hoàn thành 5 thẻ Bài 3', en: 'Finish Unit 3 5-card set' },
      earned: completedUnits.includes(3),
      to: '/microlearning?unit=3',
    },
    {
      id: 'cp1',
      kanji: '合',
      label: { vi: 'Checkpoint 1', en: 'Checkpoint 1' },
      criteria: { vi: '>= 80% & sàn >= 60%', en: '>= 80% & >= 60% floor' },
      earned: checkpoint1Passed,
      to: '/checkpoint',
    },
    {
      id: 'streak',
      kanji: '続',
      label: { vi: 'Thói quen mỗi ngày', en: 'Daily Habit' },
      criteria: { vi: 'Hoàn thành bài học trong ngày', en: 'Complete a daily session' },
      earned: currentStreak >= 1,
      to: '/games',
    },
  ];

  const earnedCount = stamps.filter((s) => s.earned).length;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
          {locale === 'vi'
            ? 'Sổ đóng dấu Hanko (御朱印帳)'
            : 'Hanko Mastery Stamp Book (御朱印帳)'}
        </h2>
        <span className="text-xs text-[#5A6570]">
          {locale === 'vi'
            ? `Đã đóng ${earnedCount} / ${stamps.length} dấu · Thưởng cho tiến bộ thật, không cày XP ảo`
            : `${earnedCount} / ${stamps.length} stamps collected · Earned from real mastery, never XP grinding`}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-l border-[#1C242B] bg-white">
        {stamps.map((stamp) => (
          <Link
            key={stamp.id}
            to={stamp.to}
            className="border-r border-b border-[#1C242B] p-4 flex flex-col items-center text-center gap-2.5 hover:bg-[#F7F6F2] transition-colors"
          >
            {/* Custom SVG Hanko Seal */}
            <svg width="52" height="52" viewBox="0 0 56 56" aria-hidden="true">
              <rect
                x="3"
                y="3"
                width="50"
                height="50"
                rx="3"
                fill={stamp.earned ? '#FDF1EF' : 'none'}
                stroke={stamp.earned ? '#C83E2B' : '#CFCAC0'}
                strokeWidth={stamp.earned ? '2.5' : '1.5'}
                strokeDasharray={stamp.earned ? undefined : '4 3'}
              />
              <text
                x="28"
                y="38"
                textAnchor="middle"
                fill={stamp.earned ? '#C83E2B' : '#CFCAC0'}
                fontSize="26"
                fontFamily="'Noto Serif JP', serif"
                fontWeight="700"
              >
                {stamp.kanji}
              </text>
            </svg>

            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[#1C242B]">{stamp.label[locale]}</div>
              <div className="text-[11px] text-[#5A6570] leading-snug">{stamp.criteria[locale]}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6570] pt-1">
        <span>
          {backupMsg ??
            (locale === 'vi'
              ? 'Sao lưu toàn bộ chuỗi ngày học, dấu Hanko & Sổ lỗi sai để mang sang thiết bị khác:'
              : 'Back up your streak, Hanko stamps & Mistake Notebook to move across devices:')}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportProgress}
            className="font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B] cursor-pointer"
          >
            {locale === 'vi' ? 'Xuất sao lưu (.json)' : 'Export backup (.json)'}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="font-medium text-[#5A6570] underline underline-offset-4 hover:text-[#1C242B] cursor-pointer"
          >
            {locale === 'vi' ? 'Khôi phục từ file' : 'Restore from file'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportProgress}
            className="hidden"
          />
        </div>
      </div>
    </section>
  );
};
