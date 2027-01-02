import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../types/domain';
import { speakJapanese } from '../utils/japaneseAudio';
import { useLearningState } from '../context/LearningStateContext';
import { TokyoCafeRush } from '../components/games/TokyoCafeRush';
import { MiniGoGame } from '../components/games/MiniGoGame';
import { MiniShogiGame } from '../components/games/MiniShogiGame';
import { VerbConjugationDrill } from '../components/games/VerbConjugationDrill';
import { MinimalPairEarTrainer } from '../components/games/MinimalPairEarTrainer';

type GameTab = 'verbs' | 'ear' | 'cafe' | 'listen' | 'match' | 'go' | 'shogi';

interface AudioSprintWord {
  jp: string;
  kana: string;
  meaning: LocalizedText;
}

const AUDIO_SPRINT_POOL: AudioSprintWord[] = [
  { jp: '学生', kana: 'がくせい', meaning: { vi: 'Sinh viên', en: 'Student' } },
  { jp: '先生', kana: 'せんせい', meaning: { vi: 'Giáo viên', en: 'Teacher' } },
  { jp: '会社員', kana: 'かいしゃいん', meaning: { vi: 'Nhân viên công ty', en: 'Company employee' } },
  { jp: '日本人', kana: 'にほんじん', meaning: { vi: 'Người Nhật', en: 'Japanese person' } },
  { jp: 'コーヒー', kana: 'コーヒー', meaning: { vi: 'Cà phê', en: 'Coffee' } },
  { jp: 'いくら', kana: 'いくら', meaning: { vi: 'Bao nhiêu tiền', en: 'How much' } },
  { jp: 'ください', kana: 'ください', meaning: { vi: 'Cho tôi xin', en: 'Please give me' } },
  { jp: '九時', kana: 'くじ', meaning: { vi: '9 giờ', en: '9 o’clock' } },
  { jp: 'おきます', kana: 'おきます', meaning: { vi: 'Thức dậy', en: 'Wake up' } },
  { jp: 'はたらきます', kana: 'はたらきます', meaning: { vi: 'Làm việc', en: 'Work' } },
];

interface MatchPair {
  id: string;
  kanji: string;
  kana: string;
  cue: LocalizedText;
}

const KANJI_MATCH_PAIRS: MatchPair[] = [
  { id: 'gakusei', kanji: '学生', kana: 'がくせい', cue: { vi: 'HỌC SINH (Sinh viên)', en: 'Study + Life (Student)' } },
  { id: 'sensei', kanji: '先生', kana: 'せんせい', cue: { vi: 'TIÊN SINH (Giáo viên)', en: 'Ahead + Life (Teacher)' } },
  { id: 'daigaku', kanji: '大学', kana: 'だいがく', cue: { vi: 'ĐẠI HỌC', en: 'Big + Study (University)' } },
  { id: 'nihonjin', kanji: '日本人', kana: 'にほんじん', cue: { vi: 'NHẬT BẢN NHÂN', en: 'Sun + Origin + Person' } },
  { id: 'yen', kanji: '円', kana: 'えん', cue: { vi: 'VIÊN (Yên Nhật)', en: 'Round coin (Yen)' } },
  { id: 'ima', kanji: '今', kana: 'いま', cue: { vi: 'KIM (Bây giờ)', en: 'Now (Present)' } },
];

export const MiniGamesPage: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity } = useLearningState();

  const [tab, setTab] = useState<GameTab>('verbs');

  // --- Game 1: 60s Listen & Tap ---
  const [sprintRunning, setSprintRunning] = useState(false);
  const [sprintFinished, setSprintFinished] = useState(false);
  const [sprintSeconds, setSprintSeconds] = useState(60);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintBest, setSprintBest] = useState<number>(() =>
    parseInt(localStorage.getItem('ng_listen_best') || '0', 10)
  );
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintNote, setSprintNote] = useState<string | null>(null);

  useEffect(() => {
    if (!sprintRunning) return;
    const id = window.setInterval(() => {
      setSprintSeconds((s) => {
        if (s <= 1) {
          setSprintRunning(false);
          setSprintFinished(true);
          completeStudyActivity();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [sprintRunning]);

  const currentWord = AUDIO_SPRINT_POOL[sprintIdx % AUDIO_SPRINT_POOL.length];
  const sprintChoices = useMemo(() => {
    const others = AUDIO_SPRINT_POOL.filter((w) => w.jp !== currentWord.jp).slice(0, 3);
    const list = [currentWord, ...others];
    // Deterministic rotation based on sprintIdx so correct choice moves cleanly
    const shift = sprintIdx % list.length;
    return [...list.slice(shift), ...list.slice(0, shift)];
  }, [currentWord, sprintIdx]);

  const startSprint = () => {
    setSprintScore(0);
    setSprintSeconds(60);
    setSprintIdx(0);
    setSprintFinished(false);
    setSprintNote(null);
    setSprintRunning(true);
    speakJapanese(AUDIO_SPRINT_POOL[0].kana);
  };

  const handleSprintPick = (picked: AudioSprintWord) => {
    if (!sprintRunning) return;
    if (picked.jp === currentWord.jp) {
      const nextScore = sprintScore + 1;
      setSprintScore(nextScore);
      if (nextScore > sprintBest) {
        setSprintBest(nextScore);
        localStorage.setItem('ng_listen_best', String(nextScore));
      }
      setSprintNote(
        locale === 'vi'
          ? `Đúng! ${picked.jp} (${picked.kana}) = ${picked.meaning.vi}`
          : `Right! ${picked.jp} (${picked.kana}) = ${picked.meaning.en}`
      );
      const nextIdx = sprintIdx + 1;
      setSprintIdx(nextIdx);
      speakJapanese(AUDIO_SPRINT_POOL[nextIdx % AUDIO_SPRINT_POOL.length].kana);
    } else {
      setSprintNote(
        locale === 'vi'
          ? `Chưa đúng — hãy nghe lại từ mục tiêu!`
          : `Not that one — replay the target audio!`
      );
      speakJapanese(currentWord.kana);
    }
  };

  // --- Game 2: Kanji <-> Hán Việt / Mnemonic Pair Match ---
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMistakes, setMatchMistakes] = useState(0);
  const [matchElapsed, setMatchElapsed] = useState(0);
  const [matchStarted, setMatchStarted] = useState(false);

  const rightColumnOrder = useMemo(
    () => [
      KANJI_MATCH_PAIRS[2],
      KANJI_MATCH_PAIRS[0],
      KANJI_MATCH_PAIRS[5],
      KANJI_MATCH_PAIRS[1],
      KANJI_MATCH_PAIRS[4],
      KANJI_MATCH_PAIRS[3],
    ],
    []
  );

  const allMatched = matchedIds.length === KANJI_MATCH_PAIRS.length;

  useEffect(() => {
    if (!matchStarted || allMatched) return;
    const id = window.setInterval(() => setMatchElapsed((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [matchStarted, allMatched]);

  const handleSelectLeft = (pair: MatchPair) => {
    if (matchedIds.includes(pair.id)) return;
    if (!matchStarted) setMatchStarted(true);
    setSelectedLeftId(pair.id);
    speakJapanese(pair.kana);
  };

  const handleSelectRight = (pair: MatchPair) => {
    if (!selectedLeftId || matchedIds.includes(pair.id)) return;
    if (selectedLeftId === pair.id) {
      const next = [...matchedIds, pair.id];
      setMatchedIds(next);
      setSelectedLeftId(null);
      if (next.length === KANJI_MATCH_PAIRS.length) {
        completeStudyActivity();
      }
    } else {
      setMatchMistakes((m) => m + 1);
      setSelectedLeftId(null);
    }
  };

  const resetMatch = () => {
    setSelectedLeftId(null);
    setMatchedIds([]);
    setMatchMistakes(0);
    setMatchElapsed(0);
    setMatchStarted(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Shared Practice Hub Switcher */}
      <div className="flex items-center gap-6 border-b border-[#D8D4C9] text-sm">
        <Link
          to="/mistakes"
          className="pb-3 -mb-[1px] border-b-2 border-transparent text-[#5A6570] hover:text-[#1C242B]"
        >
          {locale === 'vi' ? 'Sổ lỗi sai (SRS 60 ngày)' : 'Mistake Notebook (60d SRS)'}
        </Link>
        <span className="pb-3 -mb-[1px] border-b-2 border-[#1E3A5F] font-bold text-[#1C242B]">
          {locale === 'vi' ? 'Luyện phản xạ 60 giây' : '60-Second Mini-Games'}
        </span>
      </div>

      <div className="border-b border-[#D8D4C9] pb-5">
        <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">
          {locale === 'vi'
            ? 'Luyện phản xạ nhanh (60 giây)'
            : '60-Second Active Recall Mini-Games'}
        </h1>
        <p className="mt-2 text-sm text-[#5A6570] max-w-2xl">
          {locale === 'vi'
            ? 'Hai trò chơi ôn tập ngắn rèn phản xạ nghe và liên tưởng Kanji — hoàn thành 1 lượt sẽ ghi nhận vào chuỗi ngày học và đóng dấu Hanko 続.'
            : 'Two short replayable drills for listening reflex and Kanji recall—finishing a round counts toward your Daily Streak and stamps the 続 Hanko seal.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[#D8D4C9] text-sm">
        <button
          type="button"
          onClick={() => setTab('verbs')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'verbs'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Chia động từ N5 (て/ない/た)' : 'N5 Verb Drill (て/ない/た)'}
        </button>
        <button
          type="button"
          onClick={() => setTab('ear')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'ear'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Luyện tai Trường âm & っ' : 'Long-Vowel & っ Ear'}
        </button>
        <button
          type="button"
          onClick={() => setTab('cafe')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'cafe'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Quán Cà Phê Tokyo (60s)' : 'Tokyo Café Rush (60s)'}
        </button>
        <button
          type="button"
          onClick={() => setTab('listen')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'listen'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Nghe & Chọn nhanh (60 giây)' : 'Listen & Tap Sprint (60s)'}
        </button>
        <button
          type="button"
          onClick={() => setTab('match')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'match'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi'
            ? 'Ghép cặp Kanji ↔ Âm Hán Việt'
            : 'Kanji ↔ Component Mnemonic Match'}
        </button>
        <button
          type="button"
          onClick={() => setTab('go')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'go'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Cờ Vây 9×9 (囲碁)' : '9×9 Go (囲碁)'}
        </button>
        <button
          type="button"
          onClick={() => setTab('shogi')}
          className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
            tab === 'shogi'
              ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
              : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
          }`}
        >
          {locale === 'vi' ? 'Cờ Shogi 9×9 (将棋)' : '9×9 Shogi (将棋)'}
        </button>
      </div>

      {/* GAME 0: Verb Drill, Ear Trainer & Tokyo Café Rush */}
      {tab === 'verbs' && <VerbConjugationDrill />}
      {tab === 'ear' && <MinimalPairEarTrainer />}
      {tab === 'cafe' && <TokyoCafeRush />}
      {tab === 'go' && <MiniGoGame />}
      {tab === 'shogi' && <MiniShogiGame />}

      {/* GAME 1: 60s Listen & Tap */}
      {tab === 'listen' && (
        <div className="max-w-xl mx-auto bg-white border border-[#1C242B] p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3 text-sm">
            <span className="font-mono font-bold text-[#1C242B]">{sprintSeconds}s</span>
            <div className="flex items-center gap-4 text-xs">
              <span>
                {locale === 'vi' ? 'Điểm:' : 'Score:'}{' '}
                <strong className="text-[#1E3A5F]">{sprintScore}</strong>
              </span>
              <span>
                {locale === 'vi' ? 'Kỷ lục:' : 'Best:'}{' '}
                <strong className="text-[#3D6B52]">{sprintBest}</strong>
              </span>
            </div>
          </div>

          {!sprintRunning && !sprintFinished ? (
            <div className="space-y-4 text-center py-4">
              <p className="text-sm text-[#5A6570]">
                {locale === 'vi'
                  ? 'Hệ thống sẽ đọc 1 từ tiếng Nhật (Units 1–3). Bấm thật nhanh vào từ đúng trong 60 giây!'
                  : 'Listen to a spoken Japanese word (Units 1–3) and tap the matching word as fast as you can in 60 seconds.'}
              </p>
              <button
                type="button"
                onClick={startSprint}
                className="px-6 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi' ? 'Bắt đầu 60 giây' : 'Start 60-Second Sprint'}
              </button>
            </div>
          ) : sprintFinished ? (
            <div className="space-y-4 text-center py-4">
              <div className="font-serif-jp text-3xl font-bold text-[#3D6B52]">
                {sprintScore} {locale === 'vi' ? 'từ đúng / 60s' : 'correct / 60s'}
              </div>
              <p className="text-xs text-[#5A6570]">
                {locale === 'vi'
                  ? 'Đã ghi nhận hoạt động hôm nay vào chuỗi ngày học & sổ dấu Hanko.'
                  : 'Logged toward your Daily Streak and Hanko Stamp Book.'}
              </p>
              <button
                type="button"
                onClick={startSprint}
                className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi' ? 'Chơi lại để phá kỷ lục' : 'Play Again'}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => speakJapanese(currentWord.kana)}
                  className="px-5 py-3 border-2 border-[#1E3A5F] text-[#1E3A5F] text-sm font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
                >
                  {locale === 'vi' ? 'Nghe lại từ tiếng Nhật' : 'Replay Spoken Word'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {sprintChoices.map((choice) => (
                  <button
                    key={choice.jp}
                    type="button"
                    onClick={() => handleSprintPick(choice)}
                    className="p-4 border border-[#1C242B] bg-white hover:bg-[#F7F6F2] text-center cursor-pointer"
                  >
                    <div className="font-serif-jp text-xl font-bold text-[#1C242B]">
                      {choice.jp}
                    </div>
                    <div className="text-xs text-[#5A6570] mt-1">{choice.meaning[locale]}</div>
                  </button>
                ))}
              </div>

              {sprintNote && (
                <p className="text-xs text-[#34404A] border-l-2 border-[#1E3A5F] pl-3">
                  {sprintNote}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* GAME 2: Kanji <-> Hán Việt / Mnemonic Pair Match */}
      {tab === 'match' && (
        <div className="bg-white border border-[#1C242B] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2D9] pb-3 text-xs">
            <span className="text-[#5A6570]">
              {locale === 'vi'
                ? 'Bấm 1 chữ Kanji bên trái (tự phát âm), sau đó bấm âm Hán Việt tương ứng bên phải.'
                : 'Click a Kanji on the left (plays audio), then click its matching mnemonic on the right.'}
            </span>
            <div className="flex items-center gap-4 font-mono">
              <span>{matchElapsed}s</span>
              <span>
                {matchedIds.length}/{KANJI_MATCH_PAIRS.length}
              </span>
              {matchMistakes > 0 && (
                <span className="text-[#C83E2B]">
                  {matchMistakes} {locale === 'vi' ? 'lỗi' : 'miss'}
                </span>
              )}
            </div>
          </div>

          {allMatched ? (
            <div className="py-6 text-center space-y-3">
              <div className="font-serif-jp text-2xl font-bold text-[#3D6B52]">
                {locale === 'vi'
                  ? `Hoàn thành 6/6 cặp trong ${matchElapsed} giây!`
                  : `Cleared all 6 pairs in ${matchElapsed}s!`}
              </div>
              <button
                type="button"
                onClick={resetMatch}
                className="px-5 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
              >
                {locale === 'vi' ? 'Chơi lại' : 'Play Again'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                {KANJI_MATCH_PAIRS.map((p) => {
                  const done = matchedIds.includes(p.id);
                  const active = selectedLeftId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={done}
                      onClick={() => handleSelectLeft(p)}
                      className={`w-full px-4 py-3 border text-left flex items-baseline justify-between cursor-pointer ${
                        done
                          ? 'border-[#E5E2D9] bg-[#EFF5F1] text-[#3D6B52] opacity-60'
                          : active
                          ? 'border-[#C83E2B] bg-[#F7F6F2] text-[#1C242B]'
                          : 'border-[#1C242B] bg-white hover:bg-[#F7F6F2]'
                      }`}
                    >
                      <span className="font-serif-jp text-xl font-bold">{p.kanji}</span>
                      <span className="text-xs font-jp text-[#5A6570]">{p.kana}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                {rightColumnOrder.map((p) => {
                  const done = matchedIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={done || !selectedLeftId}
                      onClick={() => handleSelectRight(p)}
                      className={`w-full px-4 py-3.5 border text-left text-sm font-medium cursor-pointer ${
                        done
                          ? 'border-[#E5E2D9] bg-[#EFF5F1] text-[#3D6B52] opacity-60'
                          : 'border-[#CFCAC0] bg-white text-[#1E3A5F] hover:border-[#1E3A5F] disabled:opacity-70'
                      }`}
                    >
                      {p.cue[locale]}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
