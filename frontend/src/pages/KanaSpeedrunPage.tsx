import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  KANA_CHART,
  KANA_ROWS,
  ORTHOGRAPHIC_RULES,
  KANA_CHECK_QUESTIONS,
  KanaChar,
} from '../data/curriculum/kanaData';
import { Locale } from '../types/domain';
import { speakJapanese } from '../utils/japaneseAudio';
import { useLearningState } from '../context/LearningStateContext';

type TabKey = 'chart' | 'drill' | 'check';
type ScriptMode = 'hiragana' | 'katakana';

export const KanaSpeedrunPage: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { kanaCheckPassed, passKanaCheck } = useLearningState();

  const [activeTab, setActiveTab] = useState<TabKey>('chart');
  const [scriptMode, setScriptMode] = useState<ScriptMode>('hiragana');
  const [selectedRow, setSelectedRow] = useState<string>('all');
  const [selectedChar, setSelectedChar] = useState<KanaChar>(KANA_CHART[0]);

  // Speedrun Drill state
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillInput, setDrillInput] = useState('');
  const [drillStreak, setDrillStreak] = useState(0);
  const [drillFeedback, setDrillFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Kana Check (>= 90%) state
  const [checkIndex, setCheckIndex] = useState(0);
  const [checkScore, setCheckScore] = useState(0);
  const [checkSelected, setCheckSelected] = useState<string | null>(null);
  const [checkFinished, setCheckFinished] = useState(false);

  const filteredKana = useMemo(() => {
    if (selectedRow === 'all') return KANA_CHART;
    return KANA_CHART.filter((k) => k.row === selectedRow);
  }, [selectedRow]);

  const activeDrillChar = filteredKana[drillIndex % filteredKana.length];
  const drillDisplayChar =
    scriptMode === 'hiragana' ? activeDrillChar.hiragana : activeDrillChar.katakana;

  const handleCharClick = (item: KanaChar) => {
    setSelectedChar(item);
    speakJapanese(scriptMode === 'hiragana' ? item.hiragana : item.katakana);
  };

  const handleDrillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drillInput.trim()) return;
    const normalized = drillInput.trim().toLowerCase();
    const expected = activeDrillChar.romaji;
    const aliases: Record<string, string[]> = {
      shi: ['shi', 'si'],
      chi: ['chi', 'ti'],
      tsu: ['tsu', 'tu'],
      fu: ['fu', 'hu'],
      o: ['o', 'wo'],
    };
    const accepted = aliases[expected] ?? [expected];
    const ok = accepted.includes(normalized);

    if (ok) {
      setDrillStreak((s) => s + 1);
      setDrillFeedback({
        ok: true,
        text:
          locale === 'vi'
            ? `Đúng! ${drillDisplayChar} = "${expected}"`
            : `Correct! ${drillDisplayChar} = "${expected}"`,
      });
      speakJapanese(drillDisplayChar);
      setDrillInput('');
      setDrillIndex((i) => (i + 1) % filteredKana.length);
    } else {
      setDrillStreak(0);
      setDrillFeedback({
        ok: false,
        text:
          locale === 'vi'
            ? `Chưa đúng. ${drillDisplayChar} đọc là "${expected}". Thử gõ lại!`
            : `Not quite. ${drillDisplayChar} is "${expected}". Try typing it again!`,
      });
    }
  };

  const currentCheckQ = KANA_CHECK_QUESTIONS[checkIndex];

  const handleCheckOption = (opt: string) => {
    if (checkSelected) return;
    setCheckSelected(opt);
    const ok = opt === currentCheckQ.correctRomaji;
    if (ok) {
      setCheckScore((s) => s + 1);
    }
    speakJapanese(currentCheckQ.promptChar);
  };

  const handleNextCheckQuestion = () => {
    const isLast = checkIndex + 1 >= KANA_CHECK_QUESTIONS.length;
    if (isLast) {
      const finalPercent = Math.round((checkScore / KANA_CHECK_QUESTIONS.length) * 100);
      setCheckFinished(true);
      if (finalPercent >= 90) {
        passKanaCheck();
      }
    } else {
      setCheckIndex((i) => i + 1);
      setCheckSelected(null);
    }
  };

  const restartCheck = () => {
    setCheckIndex(0);
    setCheckScore(0);
    setCheckSelected(null);
    setCheckFinished(false);
  };

  const finalCheckPercent = Math.round((checkScore / KANA_CHECK_QUESTIONS.length) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-[#D8D4C9] pb-5 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Unit 0 · Bảng chữ cái Kana từ con số 0'
              : 'Unit 0 · Zero-to-Kana Speedrun'}
          </h1>
          <p className="mt-2 text-sm text-[#5A6570] max-w-2xl">
            {locale === 'vi'
              ? 'Bấm từng chữ để nghe phát âm, luyện gõ siêu tốc theo từng hàng (あ・か・さ...), sau đó vượt qua Kana Check (>= 90%) để mở khóa Unit 1.'
              : 'Click any character to hear pronunciation, drill row by row, then pass the Kana Check (>= 90%) to unlock Unit 1.'}
          </p>
        </div>
        <div className="text-xs font-semibold">
          {kanaCheckPassed ? (
            <span className="border border-[#3D6B52] bg-[#EFF5F1] text-[#3D6B52] px-3 py-1.5">
              {locale === 'vi' ? 'Kana Check: Đã đạt (>= 90%)' : 'Kana Check: Passed (>= 90%)'}
            </span>
          ) : (
            <span className="border border-[#C83E2B] bg-[#FDF1EF] text-[#C83E2B] px-3 py-1.5">
              {locale === 'vi' ? 'Kana Check: Chưa vượt qua' : 'Kana Check: Not passed yet'}
            </span>
          )}
        </div>
      </div>

      {/* Editorial Underline Tabs */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[#D8D4C9] text-sm">
        {(
          [
            { key: 'chart', vi: 'Bảng chữ cái & 4 Quy tắc đọc', en: 'Kana Chart & 4 Sound Rules' },
            { key: 'drill', vi: 'Luyện gõ siêu tốc (Drill)', en: 'Speedrun Typing Drill' },
            { key: 'check', vi: 'Bài kiểm tra Kana Check (>= 90%)', en: 'Kana Check Gate (>= 90%)' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 -mb-[1px] border-b-2 transition-colors cursor-pointer ${
              activeTab === tab.key
                ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
                : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
            }`}
          >
            {tab[locale]}
          </button>
        ))}
      </div>

      {/* TAB 1: Interactive Kana Chart + 4 Orthographic Rules */}
      {activeTab === 'chart' && (
        <div className="space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setScriptMode('hiragana')}
                className={`px-3.5 py-2 border font-semibold cursor-pointer ${
                  scriptMode === 'hiragana'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-[#1C242B] border-[#CFCAC0]'
                }`}
              >
                Hiragana (46)
              </button>
              <button
                type="button"
                onClick={() => setScriptMode('katakana')}
                className={`px-3.5 py-2 border font-semibold cursor-pointer ${
                  scriptMode === 'katakana'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-[#1C242B] border-[#CFCAC0]'
                }`}
              >
                Katakana (46)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setSelectedRow('all')}
                className={`px-2.5 py-1 border cursor-pointer ${
                  selectedRow === 'all'
                    ? 'border-[#1C242B] bg-[#1C242B] text-white font-semibold'
                    : 'border-[#D8D4C9] bg-white text-[#5A6570]'
                }`}
              >
                {locale === 'vi' ? 'Tất cả (46)' : 'All (46)'}
              </button>
              {KANA_ROWS.map((row) => (
                <button
                  key={row}
                  type="button"
                  onClick={() => setSelectedRow(row)}
                  className={`px-2.5 py-1 border cursor-pointer ${
                    selectedRow === row
                      ? 'border-[#1C242B] bg-[#1C242B] text-white font-semibold'
                      : 'border-[#D8D4C9] bg-white text-[#5A6570]'
                  }`}
                >
                  {row}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Character Grid */}
            <div className="lg:col-span-8 grid grid-cols-5 gap-2">
              {filteredKana.map((item) => {
                const glyph = scriptMode === 'hiragana' ? item.hiragana : item.katakana;
                const active = selectedChar.romaji === item.romaji && selectedChar.row === item.row;
                return (
                  <button
                    key={`${item.row}-${item.romaji}`}
                    type="button"
                    onClick={() => handleCharClick(item)}
                    className={`p-3 border text-center cursor-pointer transition-colors ${
                      active
                        ? 'border-[#C83E2B] bg-white'
                        : 'border-[#D8D4C9] bg-white hover:border-[#1E3A5F]'
                    }`}
                  >
                    <div className="font-serif-jp text-2xl font-bold text-[#1C242B]">{glyph}</div>
                    <div className="text-xs text-[#5A6570] mt-1 font-mono">{item.romaji}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Character Inspector */}
            <aside className="lg:col-span-4 bg-white border border-[#1C242B] p-6 space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#E5E2D9] pb-3">
                <span className="text-xs text-[#5A6570]">
                  {locale === 'vi' ? 'Đang chọn' : 'Selected character'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakJapanese(
                      scriptMode === 'hiragana' ? selectedChar.hiragana : selectedChar.katakana
                    )
                  }
                  className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
                >
                  {locale === 'vi' ? 'Nghe phát âm' : 'Play audio'}
                </button>
              </div>
              <div className="flex items-baseline gap-5">
                <span className="font-serif-jp text-5xl font-bold text-[#1C242B]">
                  {scriptMode === 'hiragana' ? selectedChar.hiragana : selectedChar.katakana}
                </span>
                <div className="space-y-1">
                  <div className="text-xl font-mono font-bold text-[#1E3A5F]">
                    {selectedChar.romaji}
                  </div>
                  <div className="text-xs text-[#5A6570]">
                    {scriptMode === 'hiragana'
                      ? `Katakana: ${selectedChar.katakana}`
                      : `Hiragana: ${selectedChar.hiragana}`}
                  </div>
                </div>
              </div>
              {selectedChar.tip && (
                <p className="text-sm text-[#34404A] border-l-2 border-[#C83E2B] pl-3">
                  {selectedChar.tip[locale]}
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setDrillIndex(0);
                  setDrillFeedback(null);
                  setActiveTab('drill');
                }}
                className="w-full py-2.5 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi'
                  ? `Luyện gõ nhanh nhóm này (${filteredKana.length} chữ) →`
                  : `Speedrun drill this set (${filteredKana.length} chars) →`}
              </button>
            </aside>
          </div>

          {/* 4 Essential Orthographic Rules */}
          <section className="space-y-3">
            <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
              {locale === 'vi'
                ? '4 quy tắc chính tả bắt buộc trước khi vào Bài 1'
                : '4 Essential Reading Rules Before Unit 1'}
            </h2>
            <div className="overflow-x-auto border-t border-[#1C242B]">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Quy tắc' : 'Rule'}
                    </th>
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Ví dụ' : 'Example'}
                    </th>
                    <th className="py-3 pr-4 font-medium">
                      {locale === 'vi' ? 'Giải thích' : 'Detail'}
                    </th>
                    <th className="py-3 font-medium text-right">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E2D9]">
                  {ORTHOGRAPHIC_RULES.map((r) => (
                    <tr key={r.exampleRomaji}>
                      <td className="py-3.5 pr-4 font-semibold text-[#1C242B]">{r.rule[locale]}</td>
                      <td className="py-3.5 pr-4">
                        <div className="font-jp font-semibold text-[#1C242B]">{r.exampleJp}</div>
                        <div className="text-xs font-mono text-[#5A6570]">{r.exampleRomaji}</div>
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#34404A]">{r.detail[locale]}</td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => speakJapanese(r.exampleJp)}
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
        </div>
      )}

      {/* TAB 2: Speedrun Typing Drill */}
      {activeTab === 'drill' && (
        <div className="max-w-lg mx-auto bg-white border border-[#1C242B] p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setScriptMode('hiragana')}
                className={`px-2.5 py-1 border cursor-pointer ${
                  scriptMode === 'hiragana'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-[#5A6570] border-[#D8D4C9]'
                }`}
              >
                Hiragana
              </button>
              <button
                type="button"
                onClick={() => setScriptMode('katakana')}
                className={`px-2.5 py-1 border cursor-pointer ${
                  scriptMode === 'katakana'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-[#5A6570] border-[#D8D4C9]'
                }`}
              >
                Katakana
              </button>
            </div>
            <span className="font-semibold text-[#3D6B52]">
              {locale === 'vi' ? 'Chuỗi đúng:' : 'Streak:'} {drillStreak}
            </span>
          </div>

          <div className="text-center py-4 space-y-3">
            <div className="font-serif-jp text-7xl font-bold text-[#1C242B]">
              {drillDisplayChar}
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(drillDisplayChar)}
              className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
            >
              {locale === 'vi' ? 'Nghe gợi ý phát âm' : 'Hear pronunciation hint'}
            </button>
          </div>

          <form onSubmit={handleDrillSubmit} className="flex gap-2">
            <input
              type="text"
              autoFocus
              value={drillInput}
              onChange={(e) => setDrillInput(e.target.value)}
              placeholder={
                locale === 'vi' ? 'Gõ romaji (vd: a, ka, shi)...' : 'Type romaji (e.g. a, ka, shi)...'
              }
              className="flex-1 px-3.5 py-2.5 border border-[#1C242B] text-base font-mono focus:outline-none focus:border-[#1E3A5F]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
            >
              {locale === 'vi' ? 'Kiểm tra' : 'Check'}
            </button>
          </form>

          {drillFeedback && (
            <div
              className={`px-4 py-2.5 text-sm border-l-2 ${
                drillFeedback.ok
                  ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                  : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
              }`}
            >
              {drillFeedback.text}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Official Kana Check (>= 90% Gate — FR-10) */}
      {activeTab === 'check' && (
        <div className="max-w-xl mx-auto bg-white border border-[#1C242B] p-6 md:p-8 space-y-6">
          {checkFinished ? (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-[#E5E2D9] pb-4">
                <div>
                  <h2 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
                    {locale === 'vi' ? 'Kết quả Kana Check: ' : 'Kana Check Result: '}
                    <span
                      className={finalCheckPercent >= 90 ? 'text-[#3D6B52]' : 'text-[#C83E2B]'}
                    >
                      {finalCheckPercent}% ({checkScore}/{KANA_CHECK_QUESTIONS.length})
                    </span>
                  </h2>
                  <p className="text-sm text-[#5A6570] mt-1">
                    {finalCheckPercent >= 90
                      ? locale === 'vi'
                        ? 'Chúc mừng! Bạn đã đạt ngưỡng >= 90% và mở khóa Unit 1.'
                        : 'Passed! You reached >= 90% and unlocked Unit 1.'
                      : locale === 'vi'
                      ? 'Cần đạt tối thiểu 90% (9/10) để qua cổng Kana Check. Hãy ôn thêm ở Bảng chữ cái hoặc Drill.'
                      : 'Requires >= 90% (9/10) to pass the Kana Check gate. Review the Chart or Drill and retry.'}
                  </p>
                </div>
                {finalCheckPercent >= 90 && (
                  <div className="border-2 border-[#C83E2B] text-[#C83E2B] px-2.5 py-1 font-serif-jp font-bold text-sm shrink-0">
                    合格
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {finalCheckPercent >= 90 ? (
                  <Link
                    to="/microlearning"
                    className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49]"
                  >
                    {locale === 'vi' ? 'Vào học Unit 1 ngay →' : 'Start Unit 1 Now →'}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={restartCheck}
                    className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
                  >
                    {locale === 'vi' ? 'Thi lại Kana Check' : 'Retake Kana Check'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTab('chart')}
                  className="text-sm font-medium text-[#1C242B] underline underline-offset-4 cursor-pointer"
                >
                  {locale === 'vi' ? 'Quay lại bảng chữ cái' : 'Back to Kana Chart'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3 text-xs text-[#5A6570]">
                <span>
                  {currentCheckQ.script} ·{' '}
                  {locale === 'vi' ? 'Yêu cầu >= 90% (9/10)' : 'Pass threshold >= 90% (9/10)'}
                </span>
                <span className="font-semibold text-[#1C242B]">
                  {checkIndex + 1} / {KANA_CHECK_QUESTIONS.length}
                </span>
              </div>

              <div className="text-center py-4 space-y-2">
                <div className="font-serif-jp text-7xl font-bold text-[#1C242B]">
                  {currentCheckQ.promptChar}
                </div>
                <p className="text-xs text-[#5A6570]">
                  {locale === 'vi' ? 'Chọn cách đọc Romaji đúng:' : 'Pick the matching Romaji:'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {currentCheckQ.options.map((opt) => {
                  let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
                  if (checkSelected) {
                    if (opt === currentCheckQ.correctRomaji) {
                      style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
                    } else if (opt === checkSelected) {
                      style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={!!checkSelected}
                      onClick={() => handleCheckOption(opt)}
                      className={`py-3 border font-mono text-base cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {checkSelected && (
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleNextCheckQuestion}
                    className="px-5 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
                  >
                    {checkIndex + 1 >= KANA_CHECK_QUESTIONS.length
                      ? locale === 'vi'
                        ? 'Xem kết quả Kana Check'
                        : 'Finish Kana Check'
                      : locale === 'vi'
                      ? 'Câu tiếp theo →'
                      : 'Next question →'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
