import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../../types/domain';
import { speakJapanese } from '../../utils/japaneseAudio';
import { useLearningState } from '../../context/LearningStateContext';

type TargetForm = 'te' | 'nai' | 'dict' | 'ta';
type FormFilter = 'mix' | TargetForm;
type InputMode = 'mcq' | 'type';

interface VerbEntry {
  id: string;
  kanji: string;
  masu: string;
  group: 'I' | 'II' | 'III';
  meaning: LocalizedText;
  forms: Record<TargetForm, { kana: string; romaji: string; distractors: string[]; rule: LocalizedText }>;
}

const N5_VERBS: VerbEntry[] = [
  {
    id: 'kaku',
    kanji: '書きます',
    masu: 'かきます',
    group: 'I',
    meaning: { vi: 'Viết', en: 'Write' },
    forms: {
      te: {
        kana: 'かいて',
        romaji: 'kaite',
        distractors: ['かって', 'かんで', 'かきて'],
        rule: { vi: 'Nhóm I đuôi き → いて (かきます → かいて)', en: 'Group I き → いて (かきます → かいて)' },
      },
      nai: {
        kana: 'かかない',
        romaji: 'kakanai',
        distractors: ['かきない', 'かけない', 'かこない'],
        rule: { vi: 'Nhóm I đổi cột i (き) → cột a (か) + ない', en: 'Group I i-row (き) → a-row (か) + ない' },
      },
      dict: {
        kana: 'かく',
        romaji: 'kaku',
        distractors: ['かきる', 'かけ', 'かこ'],
        rule: { vi: 'Nhóm I đổi cột i (き) → cột u (く)', en: 'Group I i-row (き) → u-row (く)' },
      },
      ta: {
        kana: 'かいた',
        romaji: 'kaita',
        distractors: ['かった', 'かんだ', 'かきた'],
        rule: { vi: 'Chia giống thể て rồi đổi て → た (かいて → かいた)', en: 'Same as て-form, swap て → た (かいて → かいた)' },
      },
    },
  },
  {
    id: 'iku',
    kanji: '行きます',
    masu: 'いきます',
    group: 'I',
    meaning: { vi: 'Đi (ngoại lệ thể て/た!)', en: 'Go (て/た exception!)' },
    forms: {
      te: {
        kana: 'いって',
        romaji: 'itte',
        distractors: ['いいて', 'いんで', 'いきて'],
        rule: { vi: 'Ngoại lệ duy nhất của đuôi き: いきます → いって (không phải いいて)', en: 'Famous exception: いきます → いって (never いいて)' },
      },
      nai: {
        kana: 'いかない',
        romaji: 'ikanai',
        distractors: ['いきない', 'いっない', 'いこない'],
        rule: { vi: 'Thể ない vẫn theo quy tắc: き → か + ない (いかない)', en: 'Regular in ない-form: き → か + ない (いかない)' },
      },
      dict: {
        kana: 'いく',
        romaji: 'iku',
        distractors: ['いきる', 'いっく', 'いけ'],
        rule: { vi: 'Nhóm I: き → く (いく)', en: 'Group I: き → く (いく)' },
      },
      ta: {
        kana: 'いった',
        romaji: 'itta',
        distractors: ['いいた', 'いんだ', 'いきた'],
        rule: { vi: 'Ngoại lệ giống thể て: いきます → いった', en: 'Same exception as て-form: いきます → いった' },
      },
    },
  },
  {
    id: 'nomu',
    kanji: '飲みます',
    masu: 'のみます',
    group: 'I',
    meaning: { vi: 'Uống', en: 'Drink' },
    forms: {
      te: {
        kana: 'のんで',
        romaji: 'nonde',
        distractors: ['のって', 'のいて', 'のみて'],
        rule: { vi: 'Nhóm I đuôi み・び・に → んで (のみます → のんで)', en: 'Group I み/び/に → んで (のみます → のんで)' },
      },
      nai: {
        kana: 'のまない',
        romaji: 'nomanai',
        distractors: ['のみない', 'のめない', 'のむない'],
        rule: { vi: 'Nhóm I: み → ま + ない (のまない)', en: 'Group I: み → ま + ない (のまない)' },
      },
      dict: {
        kana: 'のむ',
        romaji: 'nomu',
        distractors: ['のみる', 'のめ', 'のま'],
        rule: { vi: 'Nhóm I: み → む (のむ)', en: 'Group I: み → む (のむ)' },
      },
      ta: {
        kana: 'のんだ',
        romaji: 'nonda',
        distractors: ['のった', 'のいた', 'のみた'],
        rule: { vi: 'Giống thể て rồi đổi で → だ (のんで → のんだ)', en: 'Swap で → だ (のんで → のんだ)' },
      },
    },
  },
  {
    id: 'yomu',
    kanji: '読みます',
    masu: 'よみます',
    group: 'I',
    meaning: { vi: 'Đọc', en: 'Read' },
    forms: {
      te: {
        kana: 'よんで',
        romaji: 'yonde',
        distractors: ['よって', 'よいて', 'よみて'],
        rule: { vi: 'Nhóm I đuôi み → んで (よみます → よんで)', en: 'Group I み → んで (よみます → よんで)' },
      },
      nai: {
        kana: 'よまない',
        romaji: 'yomanai',
        distractors: ['よみない', 'よめない', 'よむない'],
        rule: { vi: 'Nhóm I: み → ま + ない (よまない)', en: 'Group I: み → ま + ない (よまない)' },
      },
      dict: {
        kana: 'よむ',
        romaji: 'yomu',
        distractors: ['よみる', 'よめ', 'よも'],
        rule: { vi: 'Nhóm I: み → む (よむ)', en: 'Group I: み → む (よむ)' },
      },
      ta: {
        kana: 'よんだ',
        romaji: 'yonda',
        distractors: ['よった', 'よいた', 'よみた'],
        rule: { vi: 'Đổi で → だ (よんで → よんだ)', en: 'Swap で → だ (よんで → よんだ)' },
      },
    },
  },
  {
    id: 'matsu',
    kanji: '待ちます',
    masu: 'まちます',
    group: 'I',
    meaning: { vi: 'Chờ đợi', en: 'Wait' },
    forms: {
      te: {
        kana: 'まって',
        romaji: 'matte',
        distractors: ['まちて', 'まいて', 'まんで'],
        rule: { vi: 'Nhóm I đuôi い・ち・り → って (まちます → まって)', en: 'Group I い/ち/り → って (まちます → まって)' },
      },
      nai: {
        kana: 'またない',
        romaji: 'matanai',
        distractors: ['まちない', 'まつない', 'まてない'],
        rule: { vi: 'Nhóm I: ち → た + ない (またない)', en: 'Group I: ち → た + ない (またない)' },
      },
      dict: {
        kana: 'まつ',
        romaji: 'matsu',
        distractors: ['まちる', 'また', 'まて'],
        rule: { vi: 'Nhóm I: ち → つ (まつ)', en: 'Group I: ち → つ (まつ)' },
      },
      ta: {
        kana: 'まった',
        romaji: 'matta',
        distractors: ['まちた', 'まいた', 'まんだ'],
        rule: { vi: 'Đổi て → た (まって → まった)', en: 'Swap て → た (まって → まった)' },
      },
    },
  },
  {
    id: 'kau',
    kanji: '買います',
    masu: 'かいます',
    group: 'I',
    meaning: { vi: 'Mua', en: 'Buy' },
    forms: {
      te: {
        kana: 'かって',
        romaji: 'katte',
        distractors: ['かいて', 'かんで', 'かいって'],
        rule: { vi: 'Nhóm I đuôi い・ち・り → って (かいます → かって)', en: 'Group I い/ち/り → って (かいます → かって)' },
      },
      nai: {
        kana: 'かわない',
        romaji: 'kawanai',
        distractors: ['かあない', 'かいない', 'かうない'],
        rule: { vi: 'Lưu ý quan trọng: đuôi い đổi thành わ + ない (không phải あ!)', en: 'Key rule: trailing い becomes わ + ない (not あ!)' },
      },
      dict: {
        kana: 'かう',
        romaji: 'kau',
        distractors: ['かいる', 'かわ', 'かえ'],
        rule: { vi: 'Nhóm I: い → う (かう)', en: 'Group I: い → う (かう)' },
      },
      ta: {
        kana: 'かった',
        romaji: 'katta',
        distractors: ['かいた', 'かんだ', 'かいった'],
        rule: { vi: 'Đổi て → た (かって → かった)', en: 'Swap て → た (かって → かった)' },
      },
    },
  },
  {
    id: 'hanasu',
    kanji: '話します',
    masu: 'はなします',
    group: 'I',
    meaning: { vi: 'Nói chuyện', en: 'Speak / Talk' },
    forms: {
      te: {
        kana: 'はなして',
        romaji: 'hanashite',
        distractors: ['はなって', 'はないて', 'はなんで'],
        rule: { vi: 'Nhóm I đuôi し → して (はなします → はなして)', en: 'Group I し → して (はなします → はなして)' },
      },
      nai: {
        kana: 'はなさない',
        romaji: 'hanasanai',
        distractors: ['はなしない', 'はなせない', 'はなすない'],
        rule: { vi: 'Nhóm I: し → さ + ない (はなさない)', en: 'Group I: し → さ + ない (はなさない)' },
      },
      dict: {
        kana: 'はなす',
        romaji: 'hanasu',
        distractors: ['はなしる', 'はなさ', 'はなせ'],
        rule: { vi: 'Nhóm I: し → す (はなす)', en: 'Group I: し → す (はなす)' },
      },
      ta: {
        kana: 'はなした',
        romaji: 'hanashita',
        distractors: ['はなった', 'はないた', 'はなんだ'],
        rule: { vi: 'Đổi て → た (はなして → はなした)', en: 'Swap て → た (はなして → はなした)' },
      },
    },
  },
  {
    id: 'oyogu',
    kanji: '泳ぎます',
    masu: 'およぎます',
    group: 'I',
    meaning: { vi: 'Bơi', en: 'Swim' },
    forms: {
      te: {
        kana: 'およいで',
        romaji: 'oyoide',
        distractors: ['およいて', 'およって', 'およんで'],
        rule: { vi: 'Nhóm I đuôi ぎ → いで (có dấu ten-ten で!)', en: 'Group I ぎ → いで (voiced で!)' },
      },
      nai: {
        kana: 'およがない',
        romaji: 'oyoganai',
        distractors: ['およぎない', 'およげない', 'およぐない'],
        rule: { vi: 'Nhóm I: ぎ → が + ない (およがない)', en: 'Group I: ぎ → が + ない (およがない)' },
      },
      dict: {
        kana: 'およぐ',
        romaji: 'oyogu',
        distractors: ['およぎる', 'およが', 'およげ'],
        rule: { vi: 'Nhóm I: ぎ → ぐ (およぐ)', en: 'Group I: ぎ → ぐ (およぐ)' },
      },
      ta: {
        kana: 'およいだ',
        romaji: 'oyoida',
        distractors: ['およいた', 'およった', 'およんだ'],
        rule: { vi: 'Đổi で → だ (およいで → およいだ)', en: 'Swap で → だ (およいで → およいだ)' },
      },
    },
  },
  {
    id: 'taberu',
    kanji: '食べます',
    masu: 'たべます',
    group: 'II',
    meaning: { vi: 'Ăn', en: 'Eat' },
    forms: {
      te: {
        kana: 'たべて',
        romaji: 'tabete',
        distractors: ['たべって', 'たべんで', 'たべいて'],
        rule: { vi: 'Nhóm II cực dễ: bỏ ます + て (たべます → たべて)', en: 'Group II: drop ます + て (たべます → たべて)' },
      },
      nai: {
        kana: 'たべない',
        romaji: 'tabenai',
        distractors: ['たばない', 'たべらない', 'たべるない'],
        rule: { vi: 'Nhóm II: bỏ ます + ない (たべない)', en: 'Group II: drop ます + ない (たべない)' },
      },
      dict: {
        kana: 'たべる',
        romaji: 'taberu',
        distractors: ['たぶ', 'たべう', 'たべす'],
        rule: { vi: 'Nhóm II: bỏ ます + る (たべる)', en: 'Group II: drop ます + る (たべる)' },
      },
      ta: {
        kana: 'たべた',
        romaji: 'tabeta',
        distractors: ['たべった', 'たべんだ', 'たべいた'],
        rule: { vi: 'Nhóm II: bỏ ます + た (たべた)', en: 'Group II: drop ます + た (たべた)' },
      },
    },
  },
  {
    id: 'miru',
    kanji: '見ます',
    masu: 'みます',
    group: 'II',
    meaning: { vi: 'Xem / Nhìn', en: 'See / Watch' },
    forms: {
      te: {
        kana: 'みて',
        romaji: 'mite',
        distractors: ['みって', 'みんで', 'みいて'],
        rule: { vi: '見ます là Nhóm II đặc biệt (1 âm trước ます): bỏ ます + て → みて', en: '見ます is Group II: drop ます + て → みて' },
      },
      nai: {
        kana: 'みない',
        romaji: 'minai',
        distractors: ['まない', 'みらない', 'みるない'],
        rule: { vi: 'Nhóm II: bỏ ます + ない → みない', en: 'Group II: drop ます + ない → みない' },
      },
      dict: {
        kana: 'みる',
        romaji: 'miru',
        distractors: ['む', 'みう', 'みす'],
        rule: { vi: 'Nhóm II: bỏ ます + る → みる', en: 'Group II: drop ます + る → みる' },
      },
      ta: {
        kana: 'みた',
        romaji: 'mita',
        distractors: ['みった', 'みんだ', 'みいた'],
        rule: { vi: 'Nhóm II: bỏ ます + た → みた', en: 'Group II: drop ます + た → みた' },
      },
    },
  },
  {
    id: 'okiru',
    kanji: '起きます',
    masu: 'おきます',
    group: 'II',
    meaning: { vi: 'Thức dậy', en: 'Wake up' },
    forms: {
      te: {
        kana: 'おきて',
        romaji: 'okite',
        distractors: ['おいて', 'おって', 'おんで'],
        rule: { vi: '起きます (thức dậy) thuộc Nhóm II: bỏ ます + て → おきて', en: '起きます (wake up) is Group II: drop ます + て → おきて' },
      },
      nai: {
        kana: 'おきない',
        romaji: 'okinai',
        distractors: ['おかない', 'おきらない', 'おけるない'],
        rule: { vi: 'Nhóm II: bỏ ます + ない → おきない', en: 'Group II: drop ます + ない → おきない' },
      },
      dict: {
        kana: 'おきる',
        romaji: 'okiru',
        distractors: ['おく', 'おけ', 'おきう'],
        rule: { vi: 'Nhóm II: bỏ ます + る → おきる', en: 'Group II: drop ます + る → おきる' },
      },
      ta: {
        kana: 'おきた',
        romaji: 'okita',
        distractors: ['おいた', 'おった', 'おんだ'],
        rule: { vi: 'Nhóm II: bỏ ます + た → おきた', en: 'Group II: drop ます + た → おきた' },
      },
    },
  },
  {
    id: 'suru',
    kanji: '勉強します',
    masu: 'べんきょうします',
    group: 'III',
    meaning: { vi: 'Học bài (Nhóm III)', en: 'Study (Group III)' },
    forms: {
      te: {
        kana: 'べんきょうして',
        romaji: 'benkyoushite',
        distractors: ['べんきょうすて', 'べんきょうって', 'べんきょうしいて'],
        rule: { vi: 'Nhóm III: します → して', en: 'Group III: します → して' },
      },
      nai: {
        kana: 'べんきょうしない',
        romaji: 'benkyoushinai',
        distractors: ['べんきょうさない', 'べんきょうすない', 'べんきょうせない'],
        rule: { vi: 'Nhóm III: します → しない', en: 'Group III: します → しない' },
      },
      dict: {
        kana: 'べんきょうする',
        romaji: 'benkyousuru',
        distractors: ['べんきょうしる', 'べんきょうす', 'べんきょうさる'],
        rule: { vi: 'Nhóm III: します → する', en: 'Group III: します → する' },
      },
      ta: {
        kana: 'べんきょうした',
        romaji: 'benkyoushita',
        distractors: ['べんきょうすた', 'べんきょうった', 'べんきょうしいた'],
        rule: { vi: 'Nhóm III: します → した', en: 'Group III: します → した' },
      },
    },
  },
  {
    id: 'kuru',
    kanji: '来ます',
    masu: 'きます',
    group: 'III',
    meaning: { vi: 'Đến (Nhóm III — chú ý cách đọc!)', en: 'Come (Group III — watch reading!)' },
    forms: {
      te: {
        kana: 'きて',
        romaji: 'kite',
        distractors: ['こて', 'くって', 'きいて'],
        rule: { vi: 'Nhóm III: 来ます (きます) → 来て (きて)', en: 'Group III: 来ます (きます) → 来て (きて)' },
      },
      nai: {
        kana: 'こない',
        romaji: 'konai',
        distractors: ['きない', 'くない', 'かない'],
        rule: { vi: 'Bẫy kinh điển JLPT N5! 来ます → 来ない đọc là こない (KHÔNG phải きない)', en: 'Classic JLPT N5 trap! 来ます → 来ない is こない (NOT きない)' },
      },
      dict: {
        kana: 'くる',
        romaji: 'kuru',
        distractors: ['きる', 'こる', 'く'],
        rule: { vi: 'Nhóm III: 来ます (きます) → 来る (くる)', en: 'Group III: 来ます (きます) → 来る (くる)' },
      },
      ta: {
        kana: 'きた',
        romaji: 'kita',
        distractors: ['こた', 'くった', 'きいた'],
        rule: { vi: 'Nhóm III: 来ます → 来た (きた)', en: 'Group III: 来ます → 来た (きた)' },
      },
    },
  },
];

const FORM_LABELS: Record<TargetForm, LocalizedText> = {
  te: { vi: 'Thể て (～てください / ～ています)', en: 'て-Form (Requests / Ongoing)' },
  nai: { vi: 'Thể ない (～ないで / Phủ định ngắn)', en: 'ない-Form (Negative Plain)' },
  dict: { vi: 'Thể Từ điển (～ことができます / ～まえに)', en: 'Dictionary Form (Plain Present)' },
  ta: { vi: 'Thể た (～たことがあります / Quá khứ ngắn)', en: 'た-Form (Past Plain / Experience)' },
};

const ALL_FORMS: TargetForm[] = ['te', 'nai', 'dict', 'ta'];

export const VerbConjugationDrill: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity, recordMistake } = useLearningState();

  const [filter, setFilter] = useState<FormFilter>('mix');
  const [inputMode, setInputMode] = useState<InputMode>('mcq');
  const [qIndex, setQIndex] = useState(0);
  const [showRule, setShowRule] = useState(false);

  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);

  const [streak, setStreak] = useState(0);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [answeredTotal, setAnsweredTotal] = useState(0);

  const activeVerb = N5_VERBS[qIndex % N5_VERBS.length];
  const activeForm: TargetForm =
    filter === 'mix' ? ALL_FORMS[Math.floor(qIndex / 2) % ALL_FORMS.length] : filter;
  const spec = activeVerb.forms[activeForm];

  const options = useMemo(() => {
    const raw = [spec.kana, ...spec.distractors];
    const shift = (qIndex + activeForm.length) % raw.length;
    return [...raw.slice(shift), ...raw.slice(0, shift)];
  }, [spec, qIndex, activeForm]);

  const handleGrade = (isOk: boolean, chosenText: string) => {
    setResult(isOk ? 'correct' : 'wrong');
    setAnsweredTotal((n) => n + 1);
    if (isOk) {
      const nextCorrect = correctTotal + 1;
      setCorrectTotal(nextCorrect);
      setStreak((s) => s + 1);
      speakJapanese(spec.kana);
      if (nextCorrect % 5 === 0) {
        completeStudyActivity();
      }
    } else {
      setStreak(0);
      recordMistake({
        id: `verb-${activeVerb.id}-${activeForm}`,
        questionJp: `${activeVerb.kanji} (${activeVerb.masu}) → ${FORM_LABELS[activeForm].vi}`,
        wrongChosen: chosenText,
        correctAnswer: spec.kana,
        options: [spec.kana, ...spec.distractors.slice(0, 2)],
        explanation: spec.rule,
        topicTag: `verb_${activeForm}`,
      });
    }
  };

  const handleMcqPick = (opt: string) => {
    if (result) return;
    setSelected(opt);
    handleGrade(opt === spec.kana, opt);
  };

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (result || !typed.trim()) return;
    const norm = typed.trim().toLowerCase();
    const ok = norm === spec.kana || norm === spec.romaji;
    handleGrade(ok, typed.trim());
  };

  const handleNext = () => {
    setQIndex((i) => i + 1);
    setSelected(null);
    setTyped('');
    setResult(null);
    setShowRule(false);
  };

  return (
    <div className="bg-white border border-[#1C242B] p-6 space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4">
        <div>
          <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Luyện chia động từ JLPT N5 (Nhóm I · II · III)'
              : 'JLPT N5 Verb Conjugation Drill (Groups I · II · III)'}
          </h2>
          <p className="text-xs text-[#5A6570] mt-1">
            {locale === 'vi'
              ? 'Mỗi 5 câu đúng sẽ ghi nhận vào chuỗi ngày học. Câu sai tự động lưu vào Sổ lỗi sai.'
              : 'Every 5 correct answers log your Daily Streak. Missed verbs are saved to your Mistake Notebook.'}
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span>
            {locale === 'vi' ? 'Chuỗi:' : 'Streak:'}{' '}
            <strong className="text-[#3D6B52]">{streak}</strong>
          </span>
          <span>
            {locale === 'vi' ? 'Đúng:' : 'Score:'}{' '}
            <strong className="text-[#1E3A5F]">
              {correctTotal}/{answeredTotal}
            </strong>
          </span>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'mix', label: { vi: 'Trộn 4 thể', en: 'Mix All 4' } },
              { id: 'te', label: { vi: 'Thể て', en: 'て-form' } },
              { id: 'nai', label: { vi: 'Thể ない', en: 'ない-form' } },
              { id: 'dict', label: { vi: 'Thể Từ điển', en: 'Dict-form' } },
              { id: 'ta', label: { vi: 'Thể た', en: 'た-form' } },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setSelected(null);
                setTyped('');
                setResult(null);
              }}
              className={`px-2.5 py-1 border font-semibold cursor-pointer ${
                filter === f.id
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-[#F7F6F2] text-[#5A6570] border-[#D8D4C9] hover:text-[#1C242B]'
              }`}
            >
              {f.label[locale]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setInputMode('mcq');
              setSelected(null);
              setResult(null);
            }}
            className={`px-2.5 py-1 border font-semibold cursor-pointer ${
              inputMode === 'mcq'
                ? 'bg-[#1C242B] text-white border-[#1C242B]'
                : 'bg-white text-[#5A6570] border-[#D8D4C9]'
            }`}
          >
            {locale === 'vi' ? 'Trắc nghiệm' : '4-Choice'}
          </button>
          <button
            type="button"
            onClick={() => {
              setInputMode('type');
              setTyped('');
              setResult(null);
            }}
            className={`px-2.5 py-1 border font-semibold cursor-pointer ${
              inputMode === 'type'
                ? 'bg-[#1C242B] text-white border-[#1C242B]'
                : 'bg-white text-[#5A6570] border-[#D8D4C9]'
            }`}
          >
            {locale === 'vi' ? 'Tự gõ Kana' : 'Type Kana'}
          </button>
        </div>
      </div>

      {/* Prompt Card */}
      <div className="bg-[#F7F6F2] border border-[#D8D4C9] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#1E3A5F]">
            {locale === 'vi' ? `Nhóm ${activeVerb.group}` : `Group ${activeVerb.group}`} ·{' '}
            {activeVerb.meaning[locale]}
          </span>
          <button
            type="button"
            onClick={() => speakJapanese(activeVerb.masu)}
            className="px-2.5 py-1 border border-[#1E3A5F] bg-white text-[#1E3A5F] font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
          >
            {locale === 'vi' ? 'Nghe động từ gốc' : 'Play ます form'}
          </button>
        </div>

        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-serif-jp text-3xl font-bold text-[#1C242B]">
            {activeVerb.kanji}
          </span>
          <span className="font-jp text-base text-[#5A6570]">({activeVerb.masu})</span>
        </div>

        <p className="text-sm font-semibold text-[#C83E2B]">
          {locale === 'vi' ? 'Chuyển sang → ' : 'Convert to → '}
          {FORM_LABELS[activeForm][locale]}
        </p>
      </div>

      {/* Answer Area */}
      {inputMode === 'mcq' ? (
        <div className="grid grid-cols-2 gap-2.5">
          {options.map((opt) => {
            let style = 'border-[#CFCAC0] bg-white text-[#1C242B] hover:border-[#1E3A5F]';
            if (result) {
              if (opt === spec.kana) {
                style = 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332] font-bold';
              } else if (opt === selected) {
                style = 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]';
              } else {
                style = 'border-[#E5E2D9] bg-[#F7F6F2] text-[#8C969E]';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={!!result}
                onClick={() => handleMcqPick(opt)}
                className={`px-4 py-3 border font-jp text-base text-center cursor-pointer ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <form onSubmit={handleTypedSubmit} className="flex gap-2">
          <input
            type="text"
            disabled={!!result}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={
              locale === 'vi'
                ? 'Nhập Hiragana hoặc Romaji...'
                : 'Type Hiragana or Romaji...'
            }
            className="flex-1 px-3.5 py-2.5 border border-[#1C242B] bg-white font-jp text-base focus:outline-none focus:border-[#1E3A5F] disabled:bg-[#F7F6F2]"
          />
          <button
            type="submit"
            disabled={!!result || !typed.trim()}
            className="px-4 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] disabled:opacity-40 cursor-pointer"
          >
            {locale === 'vi' ? 'Kiểm tra' : 'Check'}
          </button>
        </form>
      )}

      {/* Feedback & Rule Hint */}
      {result && (
        <div
          className={`px-4 py-3 text-sm border-l-2 space-y-1 ${
            result === 'correct'
              ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
              : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
          }`}
        >
          <div className="font-semibold">
            {result === 'correct'
              ? locale === 'vi'
                ? `Chính xác! ${activeVerb.masu} → ${spec.kana}`
                : `Correct! ${activeVerb.masu} → ${spec.kana}`
              : locale === 'vi'
              ? `Chưa đúng. Đáp án đúng là: ${spec.kana} (${spec.romaji})`
              : `Not quite. Correct answer: ${spec.kana} (${spec.romaji})`}
          </div>
          <p className="text-xs">{spec.rule[locale]}</p>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E2D9]">
        <button
          type="button"
          onClick={() => setShowRule((v) => !v)}
          className="text-xs font-medium text-[#5A6570] underline underline-offset-4 hover:text-[#1C242B] cursor-pointer"
        >
          {showRule
            ? locale === 'vi'
              ? 'Ẩn quy tắc chia'
              : 'Hide conjugation rule'
            : locale === 'vi'
            ? 'Xem mẹo quy tắc chia'
            : 'Show conjugation tip'}
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49] cursor-pointer"
        >
          {locale === 'vi' ? 'Động từ tiếp theo →' : 'Next verb →'}
        </button>
      </div>

      {showRule && (
        <div className="bg-[#F7F6F2] border border-[#D8D4C9] p-4 text-xs text-[#34404A] space-y-1.5">
          <div className="font-semibold text-[#1C242B]">
            {locale === 'vi' ? 'Tóm tắt nhanh quy tắc chia thể て (Nhóm I):' : 'Quick Group I て-form cheat sheet:'}
          </div>
          <p className="font-jp">
            い・ち・り → <strong>って</strong> ｜ み・び・に → <strong>んで</strong> ｜ き →{' '}
            <strong>いて</strong> (ngoại lệ 行きます → いって) ｜ ぎ → <strong>いで</strong> ｜ し →{' '}
            <strong>して</strong>
          </p>
          <p>
            {locale === 'vi'
              ? 'Nhóm II: chỉ cần bỏ ます rồi thêm て / ない / る / た. Nhóm III: します (して・しない・する・した), 来ます (きて・こない・くる・きた).'
              : 'Group II: drop ます + て/ない/る/た. Group III: します (して/しない/する/した), 来ます (きて/こない/くる/きた).'}
          </p>
        </div>
      )}
    </div>
  );
};
