import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../../types/domain';
import { speakJapanese } from '../../utils/japaneseAudio';
import { useLearningState } from '../../context/LearningStateContext';

type Stone = 0 | 1 | 2; // 0 = empty, 1 = Black, 2 = White
type GoMode = 'puzzle' | 'freeplay';

const SIZE = 9;
const KANJI_ROWS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const STAR_POINTS = new Set(['2,2', '2,6', '4,4', '6,2', '6,6']);
const TARGET_CAPTURES = 5;

function createEmptyBoard(): Stone[][] {
  return Array.from({ length: SIZE }, () => Array<Stone>(SIZE).fill(0));
}

function cloneBoard(b: Stone[][]): Stone[][] {
  return b.map((row) => [...row]);
}

function neighbors(r: number, c: number): [number, number][] {
  const res: [number, number][] = [];
  if (r > 0) res.push([r - 1, c]);
  if (r < SIZE - 1) res.push([r + 1, c]);
  if (c > 0) res.push([r, c - 1]);
  if (c < SIZE - 1) res.push([r, c + 1]);
  return res;
}

function getGroupAndLiberties(board: Stone[][], r: number, c: number) {
  const color = board[r][c];
  const visited = new Set<string>();
  const group: [number, number][] = [];
  const liberties = new Set<string>();
  const stack: [number, number][] = [[r, c]];

  while (stack.length > 0) {
    const [cr, cc] = stack.pop()!;
    const key = `${cr},${cc}`;
    if (visited.has(key)) continue;
    visited.add(key);
    group.push([cr, cc]);

    for (const [nr, nc] of neighbors(cr, cc)) {
      if (board[nr][nc] === 0) {
        liberties.add(`${nr},${nc}`);
      } else if (board[nr][nc] === color && !visited.has(`${nr},${nc}`)) {
        stack.push([nr, nc]);
      }
    }
  }
  return { group, libertyCount: liberties.size };
}

function tryPlaceStone(
  board: Stone[][],
  r: number,
  c: number,
  color: Stone
): { valid: boolean; nextBoard: Stone[][]; captured: number } {
  if (board[r][c] !== 0) return { valid: false, nextBoard: board, captured: 0 };
  const opponent: Stone = color === 1 ? 2 : 1;
  const next = cloneBoard(board);
  next[r][c] = color;

  let captured = 0;
  for (const [nr, nc] of neighbors(r, c)) {
    if (next[nr][nc] === opponent) {
      const { group, libertyCount } = getGroupAndLiberties(next, nr, nc);
      if (libertyCount === 0) {
        for (const [gr, gc] of group) {
          next[gr][gc] = 0;
          captured++;
        }
      }
    }
  }

  const selfInfo = getGroupAndLiberties(next, r, c);
  if (selfInfo.libertyCount === 0 && captured === 0) {
    return { valid: false, nextBoard: board, captured: 0 };
  }
  return { valid: true, nextBoard: next, captured };
}

function pickAiMove(board: Stone[][]): [number, number] | null {
  const candidates: { r: number; c: number; score: number }[] = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const res = tryPlaceStone(board, r, c, 2);
      if (!res.valid) continue;
      let score = res.captured * 120;
      score += 8 - (Math.abs(r - 4) + Math.abs(c - 4));
      if (STAR_POINTS.has(`${r},${c}`)) score += 6;
      for (const [nr, nc] of neighbors(r, c)) {
        if (board[nr][nc] === 1) {
          const { libertyCount } = getGroupAndLiberties(res.nextBoard, nr, nc);
          if (libertyCount === 1) score += 25;
          score += 5;
        } else if (board[nr][nc] === 2) {
          score += 4;
        }
      }
      const self = getGroupAndLiberties(res.nextBoard, r, c);
      if (self.libertyCount === 1 && res.captured === 0) score -= 30;
      candidates.push({ r, c, score: score + Math.random() * 2 });
    }
  }
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.score - a.score);
  return [candidates[0].r, candidates[0].c];
}

interface GoPuzzle {
  id: number;
  title: LocalizedText;
  promptJp: string;
  promptTranslation: LocalizedText;
  lessonPoint: LocalizedText;
  blacks: [number, number][];
  whites: [number, number][];
  solution: [number, number];
}

const GO_PUZZLES: GoPuzzle[] = [
  {
    id: 1,
    title: { vi: 'Thế cờ 1 · Bắt 1 quân (アタリ)', en: 'Puzzle 1 · Single Atari Capture' },
    promptJp: 'くろばん：しろの いしを とってください。',
    promptTranslation: {
      vi: 'Lượt Đen (黒番): Hãy bắt quân Trắng (白の石) đang chỉ còn 1 khí!',
      en: 'Black to play (黒番): Capture the White stone (白の石) with 1 liberty left!',
    },
    lessonPoint: {
      vi: 'Học tiếng Nhật: 黒 (くろ Đen) · 白 (しろ Trắng) · 石 (いし Quân cờ) · 取ってください (Hãy lấy/bắt).',
      en: 'Japanese lesson: 黒 (kuro, Black) · 白 (shiro, White) · 石 (ishi, Stone) · 取ってください (Please capture).',
    },
    blacks: [
      [3, 4],
      [4, 3],
      [4, 5],
    ],
    whites: [[4, 4]],
    solution: [5, 4],
  },
  {
    id: 2,
    title: { vi: 'Thế cờ 2 · Bắt quân ở góc (隅の石)', en: 'Puzzle 2 · Corner Capture' },
    promptJp: 'すみの しろい いしを とってください。',
    promptTranslation: {
      vi: 'Quân Trắng ở góc (隅 · すみ) chỉ có 2 khí — bịt nốt khí cuối cùng để bắt!',
      en: 'The corner White stone (隅 · sumi) has only 2 liberties—seal the last one!',
    },
    lessonPoint: {
      vi: 'Học tiếng Nhật: 隅 (すみ Góc bàn cờ) · 一 (いち 1) · 二 (に 2) — quan sát tọa độ 一〜九 bên cạnh!',
      en: 'Japanese lesson: 隅 (sumi, Corner) · 一 (ichi, 1) · 二 (ni, 2)—read the Kanji coordinates 一–九!',
    },
    blacks: [[0, 1]],
    whites: [[0, 0]],
    solution: [1, 0],
  },
  {
    id: 3,
    title: { vi: 'Thế cờ 3 · Bắt 2 quân liền nhau (二子)', en: 'Puzzle 3 · Two-Stone Group Capture' },
    promptJp: 'ふたつの しろい いしを とってください。',
    promptTranslation: {
      vi: 'Hai quân Trắng (ふたつ = 2) đang nối liền nhau và chỉ còn đúng 1 khí — hãy vây bắt cả hai!',
      en: 'Two connected White stones (ふたつ = 2) share 1 last liberty—capture both!',
    },
    lessonPoint: {
      vi: 'Học tiếng Nhật: ふたつ (2 cái) · いっしょに (cùng nhau) · 勝ち (かち Chiến thắng).',
      en: 'Japanese lesson: ふたつ (two) · いっしょに (together) · 勝ち (kachi, Victory).',
    },
    blacks: [
      [3, 3],
      [3, 4],
      [4, 2],
      [5, 3],
      [5, 4],
    ],
    whites: [
      [4, 3],
      [4, 4],
    ],
    solution: [4, 5],
  },
];

function buildPuzzleBoard(p: GoPuzzle): Stone[][] {
  const b = createEmptyBoard();
  for (const [r, c] of p.blacks) b[r][c] = 1;
  for (const [r, c] of p.whites) b[r][c] = 2;
  return b;
}

export const MiniGoGame: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity } = useLearningState();

  const [mode, setMode] = useState<GoMode>('puzzle');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  const [board, setBoard] = useState<Stone[][]>(() => buildPuzzleBoard(GO_PUZZLES[0]));
  const [blackCaptures, setBlackCaptures] = useState(0);
  const [whiteCaptures, setWhiteCaptures] = useState(0);
  const [winner, setWinner] = useState<Stone>(0);
  const [statusNote, setStatusNote] = useState<string>(GO_PUZZLES[0].promptTranslation[locale]);

  const activePuzzle = GO_PUZZLES[puzzleIdx];

  const switchToPuzzle = (idx: number) => {
    const p = GO_PUZZLES[idx];
    setMode('puzzle');
    setPuzzleIdx(idx);
    setPuzzleSolved(false);
    setWinner(0);
    setBoard(buildPuzzleBoard(p));
    setStatusNote(p.promptTranslation[locale]);
    speakJapanese(p.promptJp);
  };

  const switchToFreeplay = () => {
    setMode('freeplay');
    setBoard(createEmptyBoard());
    setBlackCaptures(0);
    setWhiteCaptures(0);
    setWinner(0);
    setStatusNote(
      locale === 'vi'
        ? 'Bàn 9×9 chuẩn (九路盤). Bạn cầm quân Đen (黒), bắt đủ 5 quân Trắng để thắng!'
        : 'Standard 9×9 board (九路盤). You play Black (黒)—capture 5 White stones to win!'
    );
  };

  const handleIntersectionClick = (r: number, c: number) => {
    if (mode === 'puzzle') {
      if (puzzleSolved) return;
      const res = tryPlaceStone(board, r, c, 1);
      if (!res.valid) return;
      if (r === activePuzzle.solution[0] && c === activePuzzle.solution[1]) {
        setBoard(res.nextBoard);
        setPuzzleSolved(true);
        completeStudyActivity();
        speakJapanese('せいかいです。とりました');
        setStatusNote(
          locale === 'vi'
            ? `正解です！(Chính xác!) Bạn đã bắt quân ở tọa độ ${c + 1}${KANJI_ROWS[r]}.`
            : `正解です！(Correct!) Captured at coordinate ${c + 1}${KANJI_ROWS[r]}.`
        );
      } else {
        setStatusNote(
          locale === 'vi'
            ? 'Chưa phải nước bắt quân! Hãy tìm giao điểm cuối cùng (khí) cạnh quân Trắng.'
            : 'Not the capturing point! Look for the last empty liberty touching the White stone(s).'
        );
      }
      return;
    }

    // Free Play 9x9 vs AI
    if (winner !== 0) return;
    const playerMove = tryPlaceStone(board, r, c, 1);
    if (!playerMove.valid) {
      setStatusNote(
        locale === 'vi'
          ? 'Nước đi không hợp lệ (ô đã có quân hoặc tự sát hết khí).'
          : 'Illegal move (occupied or suicide).'
      );
      return;
    }

    const nextBlackCap = blackCaptures + playerMove.captured;
    setBlackCaptures(nextBlackCap);
    if (playerMove.captured > 0) speakJapanese('とった');

    if (nextBlackCap >= TARGET_CAPTURES) {
      setBoard(playerMove.nextBoard);
      setWinner(1);
      completeStudyActivity();
      speakJapanese('くろの かちです');
      setStatusNote(
        locale === 'vi'
          ? '黒の 勝ちです！(Quân Đen thắng!) Bạn đã bắt đủ 5 quân Trắng trên bàn 9×9.'
          : '黒の 勝ちです！(Black wins!) You captured 5 White stones on the 9×9 board.'
      );
      return;
    }

    const aiMove = pickAiMove(playerMove.nextBoard);
    if (!aiMove) {
      setBoard(playerMove.nextBoard);
      setWinner(1);
      completeStudyActivity();
      return;
    }

    const aiRes = tryPlaceStone(playerMove.nextBoard, aiMove[0], aiMove[1], 2);
    const nextWhiteCap = whiteCaptures + aiRes.captured;
    setBoard(aiRes.nextBoard);
    setWhiteCaptures(nextWhiteCap);

    if (nextWhiteCap >= TARGET_CAPTURES) {
      setWinner(2);
      speakJapanese('しろの かちです');
      setStatusNote(
        locale === 'vi' ? '白の 勝ちです！(Quân Trắng thắng).' : '白の 勝ちです！(White wins).'
      );
      return;
    }

    setStatusNote(
      locale === 'vi'
        ? `Trắng vừa đi tại ${aiMove[1] + 1}${KANJI_ROWS[aiMove[0]]}. Lượt bạn (黒).`
        : `White played ${aiMove[1] + 1}${KANJI_ROWS[aiMove[0]]}. Your turn (黒).`
    );
  };

  return (
    <div className="bg-white border border-[#1C242B] p-5 md:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4">
        <div>
          <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {locale === 'vi' ? 'Cờ Vây 9×9 (囲碁 · 九路盤)' : '9×9 Go (囲碁 · Kyūroban)'}
          </h2>
          <p className="text-xs text-[#5A6570] mt-0.5">
            {locale === 'vi'
              ? 'Giải thế cờ 詰碁 để học từ vựng & tọa độ số Hán 一〜九, hoặc đấu tự do 9×9 với AI.'
              : 'Solve Japanese Tsumego (詰碁) puzzles to learn Kanji numbers 一–九 & vocab, or play full 9×9 vs AI.'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => switchToPuzzle(puzzleIdx)}
            className={`px-3 py-1.5 border font-semibold cursor-pointer ${
              mode === 'puzzle'
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                : 'bg-white text-[#1C242B] border-[#CFCAC0]'
            }`}
          >
            {locale === 'vi' ? 'Giải thế cờ (詰碁)' : 'Puzzles (詰碁)'}
          </button>
          <button
            type="button"
            onClick={switchToFreeplay}
            className={`px-3 py-1.5 border font-semibold cursor-pointer ${
              mode === 'freeplay'
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                : 'bg-white text-[#1C242B] border-[#CFCAC0]'
            }`}
          >
            {locale === 'vi' ? 'Đấu 9×9 với AI' : 'Free Play 9×9'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Authentic 9x9 Goban with Japanese Coordinates */}
        <div className="lg:col-span-7 flex justify-center overflow-x-auto">
          <div className="bg-[#E8D5B5] border-2 border-[#1C242B] p-3 sm:p-4 inline-block">
            {/* Column numbers 1..9 */}
            <div className="grid grid-cols-9 pl-5 mb-1 text-[10px] font-mono text-[#5C4A32] text-center">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            <div className="flex">
              {/* Row Kanji numerals 一..九 */}
              <div className="grid grid-rows-9 pr-1.5 text-[11px] font-serif-jp text-[#5C4A32] items-center">
                {KANJI_ROWS.map((k) => (
                  <span key={k}>{k}</span>
                ))}
              </div>
              <div className="grid grid-cols-9">
                {board.map((row, r) =>
                  row.map((cell, c) => (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      aria-label={`Go ${c + 1}${KANJI_ROWS[r]}`}
                      onClick={() => handleIntersectionClick(r, c)}
                      className="w-8 h-8 sm:w-10 sm:h-10 relative flex items-center justify-center cursor-pointer"
                    >
                      <span
                        className="absolute bg-[#5C4A32] h-[1px]"
                        style={{
                          left: c === 0 ? '50%' : '0%',
                          right: c === SIZE - 1 ? '50%' : '0%',
                          top: '50%',
                        }}
                      />
                      <span
                        className="absolute bg-[#5C4A32] w-[1px]"
                        style={{
                          top: r === 0 ? '50%' : '0%',
                          bottom: r === SIZE - 1 ? '50%' : '0%',
                          left: '50%',
                        }}
                      />
                      {STAR_POINTS.has(`${r},${c}`) && cell === 0 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5C4A32] z-10" />
                      )}
                      {cell !== 0 && (
                        <span
                          className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full z-10 border ${
                            cell === 1
                              ? 'bg-[#1C242B] border-[#0E1317]'
                              : 'bg-[#F7F6F2] border-[#8C969E]'
                          }`}
                        />
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Puzzle Lesson or Freeplay Score */}
        <div className="lg:col-span-5 space-y-4 text-sm">
          {mode === 'puzzle' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-1.5 text-xs">
                {GO_PUZZLES.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => switchToPuzzle(i)}
                    className={`px-2.5 py-1 border font-semibold cursor-pointer ${
                      puzzleIdx === i
                        ? 'bg-[#1C242B] text-white border-[#1C242B]'
                        : 'bg-white text-[#5A6570] border-[#D8D4C9]'
                    }`}
                  >
                    #{p.id}
                  </button>
                ))}
              </div>

              <div className="border border-[#1C242B] bg-[#F7F6F2] p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-xs text-[#1E3A5F]">
                    {activePuzzle.title[locale]}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakJapanese(activePuzzle.promptJp)}
                    className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
                  >
                    {locale === 'vi' ? 'Nghe đề' : 'Play prompt'}
                  </button>
                </div>
                <p className="font-serif-jp text-base font-bold text-[#1C242B]">
                  {activePuzzle.promptJp}
                </p>
                <p className="text-xs text-[#34404A]">{activePuzzle.promptTranslation[locale]}</p>
                <p className="text-xs text-[#1E3A5F] border-t border-[#D8D4C9] pt-2">
                  {activePuzzle.lessonPoint[locale]}
                </p>
              </div>

              {puzzleSolved && (
                <button
                  type="button"
                  onClick={() => switchToPuzzle((puzzleIdx + 1) % GO_PUZZLES.length)}
                  className="px-4 py-2 bg-[#3D6B52] text-white text-xs font-semibold hover:bg-[#2F5440] cursor-pointer"
                >
                  {locale === 'vi' ? 'Thế cờ tiếp theo →' : 'Next Puzzle →'}
                </button>
              )}
            </div>
          ) : (
            <div className="border border-[#D8D4C9] bg-[#F7F6F2] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-jp font-semibold text-[#1C242B]">
                  黒 (くろ · {locale === 'vi' ? 'Bạn' : 'You'})
                </span>
                <span className="font-mono font-bold text-[#1E3A5F]">
                  {blackCaptures} / {TARGET_CAPTURES}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-jp font-semibold text-[#5A6570]">白 (しろ · AI)</span>
                <span className="font-mono font-bold text-[#C83E2B]">
                  {whiteCaptures} / {TARGET_CAPTURES}
                </span>
              </div>
            </div>
          )}

          <p
            className={`px-3.5 py-2.5 text-xs border-l-2 ${
              puzzleSolved || winner === 1
                ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                : winner === 2
                ? 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
                : 'border-[#1E3A5F] bg-[#F7F6F2] text-[#34404A]'
            }`}
          >
            {statusNote}
          </p>
        </div>
      </div>
    </div>
  );
};
