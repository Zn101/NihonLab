import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../../types/domain';
import { speakJapanese } from '../../utils/japaneseAudio';
import { useLearningState } from '../../context/LearningStateContext';

type Side = 'sente' | 'gote';
type ShogiMode = 'puzzle' | 'freeplay';
type PieceType = 'K' | 'R' | 'B' | 'G' | 'S' | 'N' | 'L' | 'P';

interface ShogiPiece {
  type: PieceType;
  owner: Side;
  promoted?: boolean;
}

interface PieceInfo {
  kanji: string;
  promotedKanji?: string;
  kana: string;
  hanViet: LocalizedText;
  moveDesc: LocalizedText;
}

const KANJI_ROWS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const SHOGI_COLS = [9, 8, 7, 6, 5, 4, 3, 2, 1]; // Authentic right-to-left Shogi numbering

const PIECE_INFO: Record<PieceType, PieceInfo> = {
  K: {
    kanji: '王',
    kana: 'おうしょう',
    hanViet: { vi: 'VƯƠNG TƯỚNG (Vua)', en: 'King (Ōshō)' },
    moveDesc: { vi: 'Đi 1 ô theo cả 8 hướng', en: '1 square in any direction' },
  },
  R: {
    kanji: '飛',
    promotedKanji: '龍',
    kana: 'ひしゃ',
    hanViet: { vi: 'PHI XA (Xe → Phong cấp: 龍 Long)', en: 'Rook (Hisha → Promoted: 龍 Dragon)' },
    moveDesc: { vi: 'Đi thẳng ngang/dọc (phong cấp thêm 1 ô chéo)', en: 'Orthogonal slide (+1 diagonal promoted)' },
  },
  B: {
    kanji: '角',
    promotedKanji: '馬',
    kana: 'かくぎょう',
    hanViet: { vi: 'GIÁC HÀNH (Tượng → Phong cấp: 馬 Mã)', en: 'Bishop (Kakugyō → Promoted: 馬 Horse)' },
    moveDesc: { vi: 'Đi chéo bất kỳ số ô (phong cấp thêm 1 ô thẳng)', en: 'Diagonal slide (+1 ortho promoted)' },
  },
  G: {
    kanji: '金',
    kana: 'きんしょう',
    hanViet: { vi: 'KIM TƯỚNG (Tướng Vàng)', en: 'Gold General (Kinshō)' },
    moveDesc: { vi: '1 ô ngang, dọc và 2 ô chéo tiến', en: '1 square ortho + forward diagonals' },
  },
  S: {
    kanji: '銀',
    promotedKanji: '全',
    kana: 'ぎんしょう',
    hanViet: { vi: 'NGÂN TƯỚNG (Tướng Bạc)', en: 'Silver General (Ginshō)' },
    moveDesc: { vi: '1 ô tiến thẳng và 4 ô chéo', en: '1 square forward + 4 diagonals' },
  },
  N: {
    kanji: '桂',
    promotedKanji: '圭',
    kana: 'けいま',
    hanViet: { vi: 'QUẾ MÃ (Ngựa)', en: 'Knight (Keima)' },
    moveDesc: { vi: 'Nhảy chữ L tiến 2 ô, lệch 1 ô trái/phải', en: 'Jumps 2 forward, 1 left/right' },
  },
  L: {
    kanji: '香',
    promotedKanji: '杏',
    kana: 'きょうしゃ',
    hanViet: { vi: 'HƯƠNG XA (Xe thẳng)', en: 'Lance (Kyōsha)' },
    moveDesc: { vi: 'Đi thẳng tiến về phía trước bất kỳ số ô', en: 'Slides straight forward only' },
  },
  P: {
    kanji: '歩',
    promotedKanji: 'と',
    kana: 'ふひょう',
    hanViet: { vi: 'BỘ BINH (Tốt → Phong cấp: と Kim)', en: 'Pawn (Fuhyō → Promoted: と Tokin)' },
    moveDesc: { vi: 'Tiến thẳng 1 ô (phong cấp đi như Tướng Vàng 金)', en: '1 square forward (moves like Gold when promoted)' },
  },
};

function createEmptyShogiBoard(): (ShogiPiece | null)[][] {
  return Array.from({ length: 9 }, () => Array<ShogiPiece | null>(9).fill(null));
}

function createFull9x9ShogiBoard(): (ShogiPiece | null)[][] {
  const b = createEmptyShogiBoard();
  const backRank: PieceType[] = ['L', 'N', 'S', 'G', 'K', 'G', 'S', 'N', 'L'];
  for (let c = 0; c < 9; c++) {
    b[0][c] = { type: backRank[c], owner: 'gote' };
    b[2][c] = { type: 'P', owner: 'gote' };
    b[6][c] = { type: 'P', owner: 'sente' };
    b[8][c] = { type: backRank[c], owner: 'sente' };
  }
  b[1][1] = { type: 'R', owner: 'gote' };
  b[1][7] = { type: 'B', owner: 'gote' };
  b[7][1] = { type: 'B', owner: 'sente' };
  b[7][7] = { type: 'R', owner: 'sente' };
  return b;
}

function getLegalMoves(
  board: (ShogiPiece | null)[][],
  r: number,
  c: number
): [number, number][] {
  const piece = board[r][c];
  if (!piece) return [];
  const dir = piece.owner === 'sente' ? -1 : 1;
  const moves: [number, number][] = [];

  const inBounds = (nr: number, nc: number) => nr >= 0 && nr < 9 && nc >= 0 && nc < 9;
  const canLand = (nr: number, nc: number) =>
    inBounds(nr, nc) && board[nr][nc]?.owner !== piece.owner;

  const addStep = (dr: number, dc: number) => {
    if (canLand(r + dr, c + dc)) moves.push([r + dr, c + dc]);
  };

  const addSlide = (dr: number, dc: number) => {
    let nr = r + dr;
    let nc = c + dc;
    while (inBounds(nr, nc)) {
      if (board[nr][nc] === null) {
        moves.push([nr, nc]);
      } else {
        if (board[nr][nc]!.owner !== piece.owner) moves.push([nr, nc]);
        break;
      }
      nr += dr;
      nc += dc;
    }
  };

  // Promoted S, N, L, P move like Gold General (金)
  const effectiveType: PieceType =
    piece.promoted && ['S', 'N', 'L', 'P'].includes(piece.type) ? 'G' : piece.type;

  switch (effectiveType) {
    case 'K':
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) addStep(dr, dc);
        }
      }
      break;
    case 'G':
      addStep(dir, 0);
      addStep(dir, -1);
      addStep(dir, 1);
      addStep(0, -1);
      addStep(0, 1);
      addStep(-dir, 0);
      break;
    case 'S':
      addStep(dir, 0);
      addStep(dir, -1);
      addStep(dir, 1);
      addStep(-dir, -1);
      addStep(-dir, 1);
      break;
    case 'N':
      addStep(dir * 2, -1);
      addStep(dir * 2, 1);
      break;
    case 'L':
      addSlide(dir, 0);
      break;
    case 'P':
      addStep(dir, 0);
      break;
    case 'R':
      addSlide(-1, 0);
      addSlide(1, 0);
      addSlide(0, -1);
      addSlide(0, 1);
      if (piece.promoted) {
        addStep(-1, -1);
        addStep(-1, 1);
        addStep(1, -1);
        addStep(1, 1);
      }
      break;
    case 'B':
      addSlide(-1, -1);
      addSlide(-1, 1);
      addSlide(1, -1);
      addSlide(1, 1);
      if (piece.promoted) {
        addStep(-1, 0);
        addStep(1, 0);
        addStep(0, -1);
        addStep(0, 1);
      }
      break;
  }
  return moves;
}

interface ShogiPuzzle {
  id: number;
  title: LocalizedText;
  promptJp: string;
  promptTranslation: LocalizedText;
  lessonPoint: LocalizedText;
  setup: { r: number; c: number; piece: ShogiPiece }[];
  senteHand: PieceType[];
  solution:
    | { kind: 'drop'; piece: PieceType; tr: number; tc: number }
    | { kind: 'move'; fr: number; fc: number; tr: number; tc: number };
}

const SHOGI_PUZZLES: ShogiPuzzle[] = [
  {
    id: 1,
    title: { vi: '詰将棋 #1 · Chiếu hết bằng Kim Tướng (頭金)', en: 'Tsume-Shogi #1 · Head Gold Drop (頭金)' },
    promptJp: 'きんを 5二 (ご・に) に うって、おうを つませてください！',
    promptTranslation: {
      vi: 'Chọn quân Kim Tướng (金) trong tay (持ち駒) và thả vào ô 5二 (hàng 二, cột 5) ngay trước mặt Vương (王) để chiếu hết!',
      en: 'Select Gold (金) in your hand (持ち駒) and drop it on 5二 (row 二, col 5) directly in front of the King (王) for checkmate!',
    },
    lessonPoint: {
      vi: 'Học tiếng Nhật: 金 (きん Kim/Vàng) · 5二 (cột 5 hàng 二) · 打って (thả quân) · 詰み (つみ Chiếu hết).',
      en: 'Japanese lesson: 金 (kin, Gold) · 5二 (col 5, row 二) · 打つ (utsu, drop) · 詰み (tsumi, checkmate).',
    },
    setup: [
      { r: 0, c: 4, piece: { type: 'K', owner: 'gote' } },
      { r: 2, c: 4, piece: { type: 'P', owner: 'sente' } },
    ],
    senteHand: ['G'],
    solution: { kind: 'drop', piece: 'G', tr: 1, tc: 4 },
  },
  {
    id: 2,
    title: { vi: '詰将棋 #2 · Đòn Phi Xa chiếu hết (飛車詰)', en: 'Tsume-Shogi #2 · Rook Slide Mate (飛車)' },
    promptJp: 'ひしゃを 5二 (ご・に) に うごかして ください！',
    promptTranslation: {
      vi: 'Di chuyển Phi Xa (飛 · Xe) lên ô 5二 (hàng 二, cột 5) để phong cấp thành Long (龍) và chiếu hết Vương!',
      en: 'Slide your Rook (飛) to 5二 (row 二, col 5) to promote to Dragon (龍) and checkmate!',
    },
    lessonPoint: {
      vi: 'Học tiếng Nhật: 飛 (ひしゃ Phi Xa/Xe) · 龍 (りゅう Rồng) · 動かしてください (Hãy di chuyển).',
      en: 'Japanese lesson: 飛 (hisha, Rook) · 龍 (ryū, Dragon) · 動かしてください (Please move).',
    },
    setup: [
      { r: 0, c: 4, piece: { type: 'K', owner: 'gote' } },
      { r: 0, c: 3, piece: { type: 'L', owner: 'gote' } },
      { r: 0, c: 5, piece: { type: 'L', owner: 'gote' } },
      { r: 2, c: 3, piece: { type: 'G', owner: 'sente' } },
      { r: 4, c: 4, piece: { type: 'R', owner: 'sente' } },
    ],
    senteHand: [],
    solution: { kind: 'move', fr: 4, fc: 4, tr: 1, tc: 4 },
  },
  {
    id: 3,
    title: { vi: '詰将棋 #3 · Ngân Tướng khóa góc (銀将)', en: 'Tsume-Shogi #3 · Silver General Mate (銀将)' },
    promptJp: 'ぎんを 1二 (いち・に) に うってください！',
    promptTranslation: {
      vi: 'Thả Ngân Tướng (銀) vào ô góc 1二 (hàng 二, cột 1) có sự yểm trợ của Tốt (歩) để chiếu hết!',
      en: 'Drop Silver (銀) on 1二 (row 二, col 1) supported by your Pawn (歩) for checkmate!',
    },
    lessonPoint: {
      vi: 'Học tiếng Nhật: 銀 (ぎん Ngân/Bạc) · 1二 (cột 1 hàng 二) · 歩 (ふ Bộ binh/Tốt).',
      en: 'Japanese lesson: 銀 (gin, Silver) · 1二 (col 1, row 二) · 歩 (fu, Pawn).',
    },
    setup: [
      { r: 0, c: 8, piece: { type: 'K', owner: 'gote' } },
      { r: 0, c: 7, piece: { type: 'L', owner: 'gote' } },
      { r: 2, c: 8, piece: { type: 'P', owner: 'sente' } },
    ],
    senteHand: ['S'],
    solution: { kind: 'drop', piece: 'S', tr: 1, tc: 8 },
  },
];

function buildShogiPuzzleBoard(p: ShogiPuzzle): (ShogiPiece | null)[][] {
  const b = createEmptyShogiBoard();
  for (const s of p.setup) {
    b[s.r][s.c] = { ...s.piece };
  }
  return b;
}

const PIECE_VALUE: Record<PieceType, number> = {
  K: 1000,
  R: 90,
  B: 80,
  G: 50,
  S: 45,
  N: 30,
  L: 25,
  P: 10,
};

export const MiniShogiGame: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity } = useLearningState();

  const [mode, setMode] = useState<ShogiMode>('puzzle');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  const [board, setBoard] = useState<(ShogiPiece | null)[][]>(() =>
    buildShogiPuzzleBoard(SHOGI_PUZZLES[0])
  );
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [dropPiece, setDropPiece] = useState<PieceType | null>(null);
  const [senteHand, setSenteHand] = useState<PieceType[]>(SHOGI_PUZZLES[0].senteHand);
  const [goteHand, setGoteHand] = useState<PieceType[]>([]);
  const [inspectedType, setInspectedType] = useState<PieceType>('G');
  const [winner, setWinner] = useState<Side | null>(null);
  const [note, setNote] = useState<string>(SHOGI_PUZZLES[0].promptTranslation[locale]);

  const activePuzzle = SHOGI_PUZZLES[puzzleIdx];
  const legalTargets = selected ? getLegalMoves(board, selected[0], selected[1]) : [];

  const switchToPuzzle = (idx: number) => {
    const p = SHOGI_PUZZLES[idx];
    setMode('puzzle');
    setPuzzleIdx(idx);
    setPuzzleSolved(false);
    setWinner(null);
    setSelected(null);
    setDropPiece(null);
    setBoard(buildShogiPuzzleBoard(p));
    setSenteHand([...p.senteHand]);
    setGoteHand([]);
    setNote(p.promptTranslation[locale]);
    speakJapanese(p.promptJp);
  };

  const switchToFreeplay = () => {
    setMode('freeplay');
    setBoard(createFull9x9ShogiBoard());
    setSelected(null);
    setDropPiece(null);
    setSenteHand([]);
    setGoteHand([]);
    setWinner(null);
    setNote(
      locale === 'vi'
        ? 'Bàn 本将棋 9×9 đủ 40 quân! Bấm quân của bạn (hàng dưới) để xem nước đi & chữ Kanji.'
        : 'Full 9×9 Hon-Shogi (40 pieces)! Click your pieces at the bottom to see moves & Kanji.'
    );
  };

  const runAiTurn = (nextBoard: (ShogiPiece | null)[][], nextGoteHand: PieceType[]) => {
    const allMoves: { fr: number; fc: number; tr: number; tc: number; score: number }[] = [];
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (nextBoard[r][c]?.owner === 'gote') {
          for (const [tr, tc] of getLegalMoves(nextBoard, r, c)) {
            const target = nextBoard[tr][tc];
            const score = (target ? PIECE_VALUE[target.type] : 0) + tr + Math.random() * 4;
            allMoves.push({ fr: r, fc: c, tr, tc, score });
          }
        }
      }
    }
    if (allMoves.length === 0) {
      setWinner('sente');
      completeStudyActivity();
      return;
    }
    allMoves.sort((a, b) => b.score - a.score);
    const pick = allMoves[0];
    const aiBoard = nextBoard.map((row) => [...row]);
    const moving = { ...aiBoard[pick.fr][pick.fc]! };
    if (pick.tr >= 6 && !moving.promoted && moving.type !== 'K' && moving.type !== 'G') {
      moving.promoted = true;
    }
    const captured = aiBoard[pick.tr][pick.tc];
    aiBoard[pick.tr][pick.tc] = moving;
    aiBoard[pick.fr][pick.fc] = null;

    setBoard(aiBoard);
    if (captured) {
      if (captured.type === 'K') {
        setWinner('gote');
        speakJapanese('まけました');
        setNote(locale === 'vi' ? 'Vương của bạn bị bắt!' : 'Your King was captured!');
        return;
      }
      setGoteHand([...nextGoteHand, captured.type]);
    }
    setNote(
      locale === 'vi'
        ? `AI vừa đi tới ${SHOGI_COLS[pick.tc]}${KANJI_ROWS[pick.tr]}. Lượt bạn (先手).`
        : `AI moved to ${SHOGI_COLS[pick.tc]}${KANJI_ROWS[pick.tr]}. Your turn (先手).`
    );
  };

  const handleSquareClick = (r: number, c: number) => {
    if (winner || (mode === 'puzzle' && puzzleSolved)) return;
    const clicked = board[r][c];

    // Drop piece from hand
    if (dropPiece) {
      if (clicked === null) {
        if (mode === 'puzzle') {
          const sol = activePuzzle.solution;
          if (sol.kind === 'drop' && sol.piece === dropPiece && sol.tr === r && sol.tc === c) {
            const nextBoard = board.map((row) => [...row]);
            nextBoard[r][c] = { type: dropPiece, owner: 'sente' };
            setBoard(nextBoard);
            setSenteHand([]);
            setDropPiece(null);
            setPuzzleSolved(true);
            completeStudyActivity();
            speakJapanese('つみです。せいかいです');
            setNote(
              locale === 'vi'
                ? `詰みです！(Chiếu hết chính xác tại ${SHOGI_COLS[c]}${KANJI_ROWS[r]}!)`
                : `詰みです！(Checkmate at ${SHOGI_COLS[c]}${KANJI_ROWS[r]}!)`
            );
          } else {
            setNote(
              locale === 'vi'
                ? 'Chưa đúng ô chiếu hết! Đọc kỹ tọa độ cột (9→1) và hàng (一〜九) trong đề.'
                : 'Not the mating square! Check the column (9→1) and Kanji row (一–九) in the prompt.'
            );
          }
          return;
        }

        const nextBoard = board.map((row) => [...row]);
        nextBoard[r][c] = { type: dropPiece, owner: 'sente' };
        const handCopy = [...senteHand];
        const idx = handCopy.indexOf(dropPiece);
        if (idx >= 0) handCopy.splice(idx, 1);
        setSenteHand(handCopy);
        setDropPiece(null);
        setBoard(nextBoard);
        speakJapanese(PIECE_INFO[dropPiece].kana);
        runAiTurn(nextBoard, goteHand);
      } else {
        setDropPiece(null);
      }
      return;
    }

    // Move selected piece
    if (selected) {
      const isLegal = legalTargets.some(([lr, lc]) => lr === r && lc === c);
      if (isLegal) {
        if (mode === 'puzzle') {
          const sol = activePuzzle.solution;
          if (
            sol.kind === 'move' &&
            sol.fr === selected[0] &&
            sol.fc === selected[1] &&
            sol.tr === r &&
            sol.tc === c
          ) {
            const nextBoard = board.map((row) => [...row]);
            const moving = { ...nextBoard[selected[0]][selected[1]]! };
            if (r <= 2 && moving.type !== 'K' && moving.type !== 'G') moving.promoted = true;
            nextBoard[r][c] = moving;
            nextBoard[selected[0]][selected[1]] = null;
            setBoard(nextBoard);
            setSelected(null);
            setPuzzleSolved(true);
            completeStudyActivity();
            speakJapanese('つみです。せいかいです');
            setNote(
              locale === 'vi'
                ? `詰みです！(Chiếu hết & phong cấp thành công tại ${SHOGI_COLS[c]}${KANJI_ROWS[r]}!)`
                : `詰みです！(Checkmate & promotion at ${SHOGI_COLS[c]}${KANJI_ROWS[r]}!)`
            );
          } else {
            setSelected(null);
            setNote(
              locale === 'vi'
                ? 'Chưa phải nước chiếu hết! Đọc kỹ tọa độ trong đề tiếng Nhật.'
                : 'Not the checkmating move! Check the coordinate in the Japanese prompt.'
            );
          }
          return;
        }

        const nextBoard = board.map((row) => [...row]);
        const moving = { ...nextBoard[selected[0]][selected[1]]! };
        // Auto-promote when entering opponent's 3-rank camp (rows 0..2)
        if (r <= 2 && !moving.promoted && moving.type !== 'K' && moving.type !== 'G') {
          moving.promoted = true;
        }
        const captured = nextBoard[r][c];
        nextBoard[r][c] = moving;
        nextBoard[selected[0]][selected[1]] = null;
        setSelected(null);

        if (captured) {
          if (captured.type === 'K') {
            setBoard(nextBoard);
            setWinner('sente');
            completeStudyActivity();
            speakJapanese('しょうりです');
            setNote(
              locale === 'vi'
                ? '勝利です！(Chiến thắng!) Bạn đã bắt Vương (王) đối thủ!'
                : '勝利です！(Victory!) You captured the opponent’s King (王)!'
            );
            return;
          }
          setSenteHand((prev) => [...prev, captured.type]);
        }

        setBoard(nextBoard);
        runAiTurn(nextBoard, goteHand);
        return;
      }
    }

    if (clicked) {
      setInspectedType(clicked.type);
      speakJapanese(PIECE_INFO[clicked.type].kana);
      if (clicked.owner === 'sente') setSelected([r, c]);
      else setSelected(null);
    } else {
      setSelected(null);
    }
  };

  const info = PIECE_INFO[inspectedType];

  return (
    <div className="bg-white border border-[#1C242B] p-5 md:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4">
        <div>
          <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Cờ Tướng Nhật 9×9 (本将棋 · Full Shogi)'
              : 'Full 9×9 Shogi (本将棋)'}
          </h2>
          <p className="text-xs text-[#5A6570] mt-0.5">
            {locale === 'vi'
              ? 'Bàn 9×9 đủ 8 loại quân (王・飛・角・金・銀・桂・香・歩) + phong cấp & giải thế cờ 詰将棋 học tiếng Nhật.'
              : 'Full 9×9 board with all 8 piece types, promotion, drops (持ち駒), and Japanese Tsume-Shogi puzzles.'}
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
            {locale === 'vi' ? 'Giải thế cờ (詰将棋)' : 'Puzzles (詰将棋)'}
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
            {locale === 'vi' ? 'Đấu 9×9 đủ 40 quân' : 'Full 9×9 vs AI'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Full 9x9 Shogi Board with Authentic 9->1 & 一->九 Coordinates */}
        <div className="lg:col-span-7 flex flex-col items-center gap-3 overflow-x-auto">
          {/* AI Hand */}
          {mode === 'freeplay' && (
            <div className="w-full max-w-[380px] flex items-center justify-between text-xs text-[#5A6570]">
              <span>AI (後手 · ごて):</span>
              <div className="flex flex-wrap gap-1">
                {goteHand.length === 0
                  ? '—'
                  : goteHand.map((pt, i) => (
                      <span
                        key={`${pt}-${i}`}
                        className="px-1.5 py-0.5 border border-[#D8D4C9] bg-[#F7F6F2] font-serif-jp font-bold text-[#1C242B]"
                      >
                        {PIECE_INFO[pt].kanji}
                      </span>
                    ))}
              </div>
            </div>
          )}

          <div className="inline-block">
            {/* Shogi Columns 9 down to 1 */}
            <div className="grid grid-cols-9 pr-5 mb-1 text-[10px] font-mono text-[#5C4A32] text-center">
              {SHOGI_COLS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            <div className="flex">
              <div className="grid grid-cols-9 border-2 border-[#1C242B] bg-[#EFE0BE]">
                {board.map((row, r) =>
                  row.map((piece, c) => {
                    const isSelected = selected?.[0] === r && selected?.[1] === c;
                    const isLegal = legalTargets.some(([lr, lc]) => lr === r && lc === c);
                    const isDropTarget = dropPiece !== null && piece === null;
                    const glyph = piece
                      ? piece.promoted && PIECE_INFO[piece.type].promotedKanji
                        ? PIECE_INFO[piece.type].promotedKanji
                        : PIECE_INFO[piece.type].kanji
                      : null;

                    return (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        aria-label={`Shogi ${SHOGI_COLS[c]}${KANJI_ROWS[r]}`}
                        onClick={() => handleSquareClick(r, c)}
                        className={`w-9 h-9 sm:w-10 sm:h-10 border border-[#7A6242] flex items-center justify-center cursor-pointer relative ${
                          isSelected
                            ? 'bg-[#D6E4F0]'
                            : isLegal || isDropTarget
                            ? 'bg-[#DCECE1]'
                            : 'hover:bg-[#E7D3A7]'
                        }`}
                      >
                        {glyph && piece && (
                          <span
                            className={`font-serif-jp text-base sm:text-lg font-bold select-none ${
                              piece.owner === 'gote' ? 'rotate-180' : ''
                            } ${
                              piece.promoted
                                ? 'text-[#C83E2B]'
                                : piece.owner === 'gote'
                                ? 'text-[#5C4A32]'
                                : 'text-[#1C242B]'
                            }`}
                          >
                            {glyph}
                          </span>
                        )}
                        {isLegal && !piece && (
                          <span className="w-2 h-2 rounded-full bg-[#3D6B52]" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
              {/* Authentic Shogi Kanji Rows 一..九 on the right edge */}
              <div className="grid grid-rows-9 pl-1.5 text-[11px] font-serif-jp text-[#5C4A32] items-center">
                {KANJI_ROWS.map((k) => (
                  <span key={k}>{k}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Player Captured Pieces Hand (持ち駒) */}
          <div className="w-full max-w-[380px] flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#1C242B]">
              {locale === 'vi' ? 'Quân trên tay (持ち駒):' : 'Pieces in hand (持ち駒):'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {senteHand.length === 0 ? (
                <span className="text-[#8C969E]">—</span>
              ) : (
                senteHand.map((pt, i) => (
                  <button
                    key={`${pt}-${i}`}
                    type="button"
                    onClick={() => {
                      setDropPiece(dropPiece === pt ? null : pt);
                      setSelected(null);
                      setInspectedType(pt);
                      speakJapanese(PIECE_INFO[pt].kana);
                    }}
                    className={`px-2.5 py-1 border font-serif-jp text-sm font-bold cursor-pointer ${
                      dropPiece === pt
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                        : 'bg-[#F7F6F2] text-[#1C242B] border-[#1C242B]'
                    }`}
                  >
                    {PIECE_INFO[pt].kanji}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Panel: Tsume-Shogi Puzzle Prompt + Piece Kanji Inspector */}
        <div className="lg:col-span-5 space-y-4 text-sm">
          {mode === 'puzzle' && (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs">
                {SHOGI_PUZZLES.map((p, i) => (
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

              <div className="border border-[#1C242B] bg-[#F7F6F2] p-4 space-y-2">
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
                  onClick={() => switchToPuzzle((puzzleIdx + 1) % SHOGI_PUZZLES.length)}
                  className="px-4 py-2 bg-[#3D6B52] text-white text-xs font-semibold hover:bg-[#2F5440] cursor-pointer"
                >
                  {locale === 'vi' ? 'Thế cờ tiếp theo →' : 'Next Puzzle →'}
                </button>
              )}
            </div>
          )}

          {/* Piece Kanji Inspector */}
          <div className="border border-[#D8D4C9] bg-[#F7F6F2] p-4 space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="font-serif-jp text-3xl font-bold text-[#1C242B]">{info.kanji}</span>
              <button
                type="button"
                onClick={() => speakJapanese(info.kana)}
                className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
              >
                {locale === 'vi' ? 'Nghe tên quân' : 'Play name'}
              </button>
            </div>
            <div className="font-jp text-xs text-[#1E3A5F] font-semibold">{info.kana}</div>
            <div className="text-xs font-bold text-[#1C242B]">{info.hanViet[locale]}</div>
            <p className="text-xs text-[#5A6570]">{info.moveDesc[locale]}</p>
          </div>

          <p
            className={`px-3.5 py-2.5 text-xs border-l-2 ${
              puzzleSolved || winner === 'sente'
                ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                : winner === 'gote'
                ? 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
                : 'border-[#1E3A5F] bg-[#F7F6F2] text-[#34404A]'
            }`}
          >
            {note}
          </p>
        </div>
      </div>
    </div>
  );
};
