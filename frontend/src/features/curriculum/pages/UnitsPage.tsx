import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FuriganaText } from '@/components/FuriganaText';
import { Locale } from '@/types/domain';
import { speakJapanese } from '@/lib/japaneseAudio';
import { useLearningState } from '@/app/LearningStateContext';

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
  {
    id: 4,
    code: 'Unit 4',
    title: { vi: 'Di chuyển & Phương tiện', en: 'Travel & Transport' },
    jp: 'でんしゃで いきます',
    canDo: {
      vi: 'Nói đi đâu (へ), bằng phương tiện gì (で), đi cùng ai (と) và kể chuyện quá khứ (～ました).',
      en: 'Say where you go (へ), by what transport (で), with whom (と), and past tense (～ました).',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 5,
    code: 'Unit 5',
    title: { vi: 'Tính từ い / な & Sở thích', en: 'い / な Adjectives & Preferences' },
    jp: 'あたらしい・べんりな',
    canDo: {
      vi: 'Miêu tả đồ vật, địa điểm bằng tính từ い/な, chia phủ định và nói thích/không thích (～が好きです).',
      en: 'Describe things with い/な adjectives, negate them, and express likes with ～が好きです.',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 6,
    code: 'Unit 6',
    title: { vi: 'Tồn tại (います/あります) & Vị trí', en: 'Existence (います/あります) & Counters' },
    jp: 'うえ・した・なか',
    canDo: {
      vi: 'Phân biệt います/あります, mô tả vị trí không gian và dùng lượng từ đếm N5 cơ bản.',
      en: 'Distinguish います vs あります, describe locations, and use core N5 counters.',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 7,
    code: 'Unit 7',
    title: { vi: 'Thể て (Yêu cầu, Đang làm & Cho phép)', en: 'て-Form (Requests, Ongoing & Permission)' },
    jp: '～てください・～ています',
    canDo: {
      vi: 'Chia động từ sang thể て để yêu cầu (～てください), nói đang làm (～ています) và xin phép (～てもいいですか).',
      en: 'Conjugate to て-form for requests (～てください), progressive (～ています), and permission (～てもいいですか).',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 8,
    code: 'Unit 8',
    title: { vi: 'Thể ない & Thể Từ điển (Khả năng, Dự định)', en: 'ない-Form & Dictionary Form (Ability & Plans)' },
    jp: '～ないでください・～ことができます',
    canDo: {
      vi: 'Chia thể ない (đừng làm, phải làm) và thể Từ điển (có thể làm ～ことができます, trước khi ～まえに).',
      en: 'Use ない-form (don’t / must) and dictionary form (can do ～ことができます, before ～まえに).',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 9,
    code: 'Unit 9',
    title: { vi: 'Thể た (Trải nghiệm) & So sánh', en: 'た-Form (Experience) & Comparisons' },
    jp: '～たことがあります・～より',
    canDo: {
      vi: 'Kể trải nghiệm (～たことがあります), liệt kê (～たり～たり) và so sánh hơn/nhất (より・いちばん).',
      en: 'Share experiences (～たことがあります), list actions (～たり～たり), and compare with より / いちばん.',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 10,
    code: 'Unit 10',
    title: { vi: 'Thể Thông thường, Ý kiến & Điều kiện', en: 'Plain Form, Opinions & Conditionals' },
    jp: '～とおもいます・～たら',
    canDo: {
      vi: 'Nêu ý kiến (～と思います), mệnh đề thời gian (～とき) và điều kiện (～たら) — hoàn tất lõi ngữ pháp N5.',
      en: 'Express opinions (～と思います), time clauses (～とき), and conditionals (～たら) — completing core N5 grammar.',
    },
    status: { vi: 'Sẵn sàng', en: 'Ready' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 102,
    code: 'Mock A',
    title: { vi: 'Đề Thi Thử N5 Thực Chiến — Đề A (20 câu · 30 phút · có dạng ★)', en: 'Full N5-Style Practice Mock Exam — Set A (20 Qs · 30 min · with ★)' },
    jp: 'N5形式 模擬試験 A（20問）',
    canDo: {
      vi: 'Tổng hợp toàn bộ Units 1–10: 5 Từ vựng/Kanji, 5 Ngữ pháp (gồm dạng sắp xếp ★), 5 Đọc hiểu, 5 Nghe hiểu.',
      en: 'Covers Units 1–10: 5 Vocab/Kanji, 5 Grammar (including ★ star ordering), 5 Reading, 5 Listening.',
    },
    status: { vi: 'Mở khóa', en: 'Unlocked' },
    locked: false,
    type: 'MOCK',
    audioVerified: true,
  },
  {
    id: 103,
    code: 'Mock B',
    title: { vi: 'Đề Thi Thử N5 Thực Chiến — Đề B (20 câu mới · 30 phút · có dạng ★)', en: 'Full N5-Style Practice Mock Exam — Set B (20 Fresh Qs · 30 min · with ★)' },
    jp: 'N5形式 模擬試験 B（20問）',
    canDo: {
      vi: 'Đề số 2 hoàn toàn mới để kiểm tra lại năng lực thật mà không bị học thuộc đáp án Đề A.',
      en: 'Second independent 20-question N5-Style exam to verify real mastery without memorizing Set A.',
    },
    status: { vi: 'Mở khóa', en: 'Unlocked' },
    locked: false,
    type: 'MOCK_B',
    audioVerified: true,
  },
  {
    id: 11,
    code: 'N4 · U11',
    title: { vi: 'Cầu nối N4: Thể Khả Năng (話せる) & ～ながら', en: 'N4 Bridge: Potential Form (話せる) & ～ながら' },
    jp: 'にほんごが はなせます',
    canDo: {
      vi: 'Chia động từ sang Thể Khả năng (Nhóm I/II/III) và diễn đạt hai hành động song song (～ながら).',
      en: 'Form Potential verbs across Groups I/II/III and express simultaneous actions with ～ながら.',
    },
    status: { vi: 'Cầu nối N4', en: 'N4 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 12,
    code: 'N4 · U12',
    title: { vi: 'Cầu nối N4: Cho & Nhận (あげる・もらう・くれる)', en: 'N4 Bridge: Giving & Receiving (あげる・もらう・くれる)' },
    jp: 'プレゼントを くれました',
    canDo: {
      vi: 'Phân biệt chính xác あげる / もらう / くれる và diễn đạt làm giúp nhau (～てくれる・～てもらう).',
      en: 'Master giver/receiver perspective and favors (～てくれる / ～てもらう).',
    },
    status: { vi: 'Cầu nối N4', en: 'N4 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 13,
    code: 'N4 · U13',
    title: { vi: 'Cầu nối N4: Thể Ý Chí (～ようと思う) & Điều Kiện ～ば', en: 'N4 Bridge: Volitional Form & ～ば Conditionals' },
    jp: 'いこうと おもっています',
    canDo: {
      vi: 'Diễn đạt dự định chắc chắn (～ようと思っています), điều kiện ～ば và mức độ quá (～すぎる).',
      en: 'Express intentions (～ようと思っています), ～ば conditionals, and excess (～すぎる).',
    },
    status: { vi: 'Cầu nối N4', en: 'N4 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 14,
    code: 'N4 · U14',
    title: { vi: 'Cầu nối N4: Thể Bị Động & ～ておく (Chuẩn bị sẵn)', en: 'N4 Bridge: Passive Form & ～ておく (Preparation)' },
    jp: 'あめに ふられました',
    canDo: {
      vi: 'Chia Thể Bị động (～られる), hiểu bị động phiền toái và báo cáo làm sẵn trước (～ておく).',
      en: 'Master Passive verbs (～られる), adversative passive, and advance prep (～ておく).',
    },
    status: { vi: 'Cầu nối N4', en: 'N4 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 15,
    code: 'N4 · U15',
    title: { vi: 'Cầu nối N4: Thể Sai Khiến (～させる) & ～てしまう', en: 'N4 Bridge: Causative Form & ～てしまう' },
    jp: 'かえらせて ください',
    canDo: {
      vi: 'Chia Thể Sai khiến để xin phép lịch sự (～させてください) và dùng ～てしまう (lỡ làm / xong hết).',
      en: 'Form Causative verbs for polite requests (～させてください) and ～てしまう.',
    },
    status: { vi: 'Cầu nối N4', en: 'N4 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 16,
    code: 'N4 · U16',
    title: { vi: 'Cầu nối N4: Kính Ngữ Cốt Lõi (敬語) & ～ようになる', en: 'N4 Bridge: Core Keigo (Honorifics) & ～ようになる' },
    jp: 'いらっしゃいますか',
    canDo: {
      vi: 'Phân biệt Tôn kính ngữ vs Khiêm nhường ngữ công sở và nói về thay đổi năng lực (～ようになる).',
      en: 'Distinguish Honorific vs Humble Keigo and describe ability changes (～ようになる).',
    },
    status: { vi: 'Cầu nối N4', en: 'N4 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 104,
    code: 'Mock N4',
    title: { vi: 'Đề Thi Thử JLPT N4 Thực Chiến (20 câu · 30 phút · có dạng ★)', en: 'Full JLPT N4-Style Practice Mock Exam (20 Qs · 30 min · with ★)' },
    jp: 'N4形式 模擬試験（20問）',
    canDo: {
      vi: 'Tổng hợp toàn bộ Cầu nối N4 (Units 11–16): 5 Kanji/Từ vựng N4, 5 Ngữ pháp N4 (gồm 3 câu ★), 5 Đọc hiểu, 5 Nghe hiểu.',
      en: 'Covers Units 11–16: 5 N4 Vocab/Kanji, 5 N4 Grammar (with 3 ★ questions), 5 Reading, 5 Listening.',
    },
    status: { vi: 'Mở khóa', en: 'Unlocked' },
    locked: false,
    type: 'MOCK_N4',
    audioVerified: true,
  },
  {
    id: 17,
    code: 'N3 · U17',
    title: { vi: 'Cầu nối N3: ために vs ように, ことになる & はずだ', en: 'N3 Bridge: ために vs ように, ことになる & はずだ' },
    jp: 'ごうかくする ために・ことに なりました',
    canDo: {
      vi: 'Phân biệt mục đích chủ ý (ために) vs trạng thái (ように), quyết định (ことにする/なる) và suy đoán はずだ.',
      en: 'Distinguish ために vs ように, personal/external decisions (ことにする/なる), and logical expectation はずだ.',
    },
    status: { vi: 'Cầu nối N3', en: 'N3 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 18,
    code: 'N3 · U18',
    title: { vi: 'Cầu nối N3: おかげで vs せいで, うちに & わけではない', en: 'N3 Bridge: おかげで vs せいで, うちに & わけではない' },
    jp: 'せんせいの おかげで・あたたかい うちに',
    canDo: {
      vi: 'Phân biệt nguyên nhân tích cực (おかげで) vs đổ lỗi (せいで), tranh thủ (うちに), mỗi lần (たびに) và phủ định khéo.',
      en: 'Contrast positive cause (おかげで) vs blame (せいで), うちに (while), たびに (every time), and わけではない.',
    },
    status: { vi: 'Cầu nối N3', en: 'N3 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 19,
    code: 'N3 · U19',
    title: { vi: 'Cầu nối N3: ばかり, っぱなし, がち & に対して', en: 'N3 Bridge: ばかり, っぱなし, がち & に対して' },
    jp: 'ゲームして ばかり・つけっぱなし',
    canDo: {
      vi: 'Diễn đạt sắc thái N3 tự nhiên: suốt ngày chỉ (てばかり), để nguyên không tắt (っぱなし), hay bị (がち) và đối với (に対して).',
      en: 'Express nuanced N3 patterns: doing nothing but (てばかり), leaving on (っぱなし), tendency (がち), and に対して.',
    },
    status: { vi: 'Cầu nối N3', en: 'N3 Bridge' },
    locked: false,
    type: 'UNIT',
    audioVerified: true,
  },
  {
    id: 105,
    code: 'Mock N3',
    title: { vi: 'Đề Thi Thử JLPT N3 Thực Chiến (20 câu · 30 phút · có dạng ★)', en: 'Full JLPT N3-Style Practice Mock Exam (20 Qs · 30 min · with ★)' },
    jp: 'N3形式 模擬試験（20問）',
    canDo: {
      vi: 'Tổng hợp Cầu nối N3 (Units 17–19): 5 Kanji/Từ vựng N3, 5 Ngữ pháp N3 (gồm 3 câu ★), 5 Đọc hiểu, 5 Nghe hiểu.',
      en: 'Covers N3 Bridge (Units 17–19): 5 N3 Vocab/Kanji, 5 N3 Grammar (with 3 ★ questions), 5 Reading, 5 Listening.',
    },
    status: { vi: 'Mở khóa', en: 'Unlocked' },
    locked: false,
    type: 'MOCK_N3',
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
  const { kanaCheckPassed, completedUnits, checkpoint1Passed } = useLearningState();

  const [levelTab, setLevelTab] = useState<'all' | 'n5' | 'n4' | 'n3'>('all');
  const [openUnit1Lesson, setOpenUnit1Lesson] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [shadowingDone, setShadowingDone] = useState(false);

  const visibleItems = LINEAR_N5_PATH.filter((item) => {
    if (levelTab === 'all') return true;
    if (levelTab === 'n5') return item.id <= 10 || item.id === 100 || item.id === 101 || item.id === 102 || item.id === 103;
    if (levelTab === 'n4') return (item.id >= 11 && item.id <= 16) || item.id === 104;
    return (item.id >= 17 && item.id <= 19) || item.id === 105;
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D8D4C9] pb-5 flex flex-wrap items-baseline justify-between gap-4">
        <div>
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
        <Link
          to="/reference"
          className="px-4 py-2 border border-[#1E3A5F] bg-white text-xs font-semibold text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white shrink-0"
        >
          {locale === 'vi' ? 'Tra cứu 100 Kanji & Ngữ pháp N5 →' : '100 N5 Kanji & Grammar Lab →'}
        </Link>
      </div>

      {/* Level Filter Tabs (Kana/N5 · N4 · N3) */}
      <div
        role="tablist"
        aria-label={locale === 'vi' ? 'Lọc theo trình độ JLPT' : 'Filter by JLPT level'}
        className="flex flex-wrap items-center gap-6 border-b border-[#D8D4C9] text-sm"
      >
        {(
          [
            { id: 'all', label: { vi: 'Tất cả (Kana → N3)', en: 'All (Kana → N3)' } },
            { id: 'n5', label: { vi: 'Unit 0 Kana & JLPT N5', en: 'Kana & JLPT N5' } },
            { id: 'n4', label: { vi: 'Cầu nối JLPT N4 (U11–U16)', en: 'JLPT N4 Core (U11–U16)' } },
            { id: 'n3', label: { vi: 'Cầu nối JLPT N3 (U17–U19)', en: 'JLPT N3 Bridge (U17–U19)' } },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={levelTab === t.id}
            onClick={() => setLevelTab(t.id)}
            className={`pb-3 -mb-[1px] border-b-2 cursor-pointer ${
              levelTab === t.id
                ? 'border-[#1E3A5F] text-[#1C242B] font-bold'
                : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
            }`}
          >
            {t.label[locale]}
          </button>
        ))}
      </div>

      {/* Mobile Stacked Cards (< md) */}
      <div className="md:hidden space-y-3">
        {visibleItems.map((item) => {
          const href =
            item.id === 0 || item.id === 100
              ? '/kana'
              : item.type === 'MOCK'
              ? '/checkpoint?mode=mock20'
              : item.type === 'MOCK_B'
              ? '/checkpoint?mode=mock20b'
              : item.type === 'MOCK_N4'
              ? '/checkpoint?mode=n4mock'
              : item.type === 'MOCK_N3'
              ? '/checkpoint?mode=n3mock'
              : item.type === 'CHECKPOINT'
              ? '/checkpoint'
              : `/microlearning?unit=${item.id}`;
          return (
            <div key={item.id} className="bg-white border border-[#D8D4C9] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#1E3A5F]">{item.code}</span>
                <span className="text-[#3D6B52] font-medium">
                  {item.type === 'UNIT' && completedUnits.includes(item.id)
                    ? locale === 'vi'
                      ? 'Hoàn thành ✓'
                      : 'Completed ✓'
                    : item.status[locale]}
                </span>
              </div>
              <div className="font-semibold text-sm text-[#1C242B]">
                {item.title[locale]}{' '}
                <span className="font-jp font-normal text-[#5A6570]">{item.jp}</span>
              </div>
              <p className="text-xs text-[#5A6570]">{item.canDo[locale]}</p>
              <div className="pt-1 flex items-center justify-between">
                <Link
                  to={href}
                  className="text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B]"
                >
                  {locale === 'vi' ? 'Mở bài này →' : 'Open →'}
                </Link>
                {item.id === 1 && (
                  <button
                    type="button"
                    onClick={() => setOpenUnit1Lesson((v) => !v)}
                    className="text-xs text-[#5A6570] underline underline-offset-4 cursor-pointer"
                  >
                    {locale === 'vi' ? 'Hội thoại' : 'Dialogue'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Editorial Table (>= md) */}
      <div className="hidden md:block overflow-x-auto">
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
            {visibleItems.map((item) => (
              <tr key={item.id} className={item.type === 'CHECKPOINT' || item.type === 'MOCK' || item.type === 'MOCK_B' || item.type === 'MOCK_N4' || item.type === 'MOCK_N3' ? 'bg-white' : ''}>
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
                    : item.id === 101
                    ? checkpoint1Passed
                      ? locale === 'vi'
                        ? 'Đã đạt'
                        : 'Passed'
                      : item.status[locale]
                    : item.type === 'UNIT' && completedUnits.includes(item.id)
                    ? locale === 'vi'
                      ? 'Hoàn thành ✓'
                      : 'Completed ✓'
                    : item.status[locale]}
                </td>
                <td className="py-4 align-top text-right">
                  {!item.locked ? (
                    <div className="flex flex-col items-end gap-1.5">
                      <Link
                        to={
                          item.id === 0 || item.id === 100
                            ? '/kana'
                            : item.type === 'MOCK'
                            ? '/checkpoint?mode=mock20'
                            : item.type === 'MOCK_B'
                            ? '/checkpoint?mode=mock20b'
                            : item.type === 'MOCK_N4'
                            ? '/checkpoint?mode=n4mock'
                            : item.type === 'MOCK_N3'
                            ? '/checkpoint?mode=n3mock'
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
                          : item.type === 'MOCK'
                          ? locale === 'vi'
                            ? 'Thi thử Đề A (20 câu) →'
                            : 'Take Set A (20-Q) →'
                          : item.type === 'MOCK_B'
                          ? locale === 'vi'
                            ? 'Thi thử Đề B (20 câu) →'
                            : 'Take Set B (20-Q) →'
                          : item.type === 'MOCK_N4'
                          ? locale === 'vi'
                            ? 'Thi thử N4 (20 câu) →'
                            : 'Take N4 Mock (20-Q) →'
                          : item.type === 'MOCK_N3'
                          ? locale === 'vi'
                            ? 'Thi thử N3 (20 câu) →'
                            : 'Take N3 Mock (20-Q) →'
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
