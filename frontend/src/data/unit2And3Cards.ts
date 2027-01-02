import { LearningCard, LocalizedText } from '../types/domain';
import { DEMO_UNIT_1_CARDS } from './demoUnit1Cards';
import { UNITS_4_TO_10_DECKS } from './n5CurriculumUnits4To10';
import { N4_BRIDGE_UNITS_11_TO_13 } from './n4BridgeUnits11To13';
import { N4_UNITS_14_TO_16 } from './n4Units14To16';
import { N3_BRIDGE_UNITS_17_TO_19 } from './n3BridgeUnits17To19';

export const UNIT_2_CARDS: LearningCard[] = [
  {
    id: 201,
    cardOrder: 1,
    topicTag: 'particle_wo',
    tryTaskType: 'MCQ',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'コーヒーを のみます。',
    japaneseFocus: '[Món ăn / Đồ uống] を たべます・のみます',
    hanVietOrMnemonic: {
      vi: 'Trợ từ を (đọc là "o") đứng ngay sau món ăn hoặc đồ uống',
      en: 'Particle を (pronounced "o") marks the direct object of eat/drink',
    },
    hook: {
      vi: 'Gọi bánh mì ăn sáng: dùng 「パンを たべます」 hay 「パンに たべます」?',
      en: 'Eating bread for breakfast: 「パンを たべます」 or 「パンに たべます」?',
    },
    learn: {
      vi: 'Ví dụ: まいあさ おちゃを のみます。(Sáng nào tôi cũng uống trà). Luôn đặt を ngay sau đồ ăn/thức uống.',
      en: 'Example: まいあさ おちゃを のみます. (I drink tea every morning.) Always put を right after the food or drink.',
    },
    tryPayload: {
      prompt: {
        vi: 'Chọn trợ từ đúng: わたしは まいあさ パン（ ＿＿ ）たべます。',
        en: 'Pick the correct particle: わたしは まいあさ パン（ ＿＿ ）たべます。',
      },
      options: ['に', 'を', 'へ'],
      correctIndex: 1,
      correctFeedback: {
        vi: 'Chính xác! パン là tân ngữ trực tiếp của たべます nên dùng を.',
        en: 'Correct! パン is the direct object of たべます, so use を.',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Đáp án đúng là を — trợ từ đánh dấu món ăn/đồ uống đi với たべます.',
        en: 'Not quite. Use を to mark the direct object (food/drink) with たべます.',
      },
    },
  },
  {
    id: 202,
    cardOrder: 2,
    topicTag: 'cafe_kudasai',
    tryTaskType: 'TYPED_KANA',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'コーヒーを ください。',
    japaneseFocus: '～を ください (Cho tôi ~)',
    hanVietOrMnemonic: {
      vi: 'Mẫu gọi món lịch sự nhất tại quán: [Tên món] を ください',
      en: 'Essential polite ordering phrase: [Item] を ください (Please give me ~)',
    },
    hook: {
      vi: 'Đứng trước quầy cà phê ở Tokyo, từ lịch sự cuối câu nghĩa là "cho tôi..." gõ thế nào?',
      en: 'At a Tokyo coffee counter, how do you type the polite "please give me" ending?',
    },
    learn: {
      vi: 'Khi muốn xin hoặc gọi bất kỳ món gì, nói [Danh từ] を + từ lịch sự "kudasai". Ví dụ: みずを ください。(Cho tôi xin nước).',
      en: 'To order any item politely, say [Noun] を + kudasai. Example: みずを ください (Water, please).',
    },
    tryPayload: {
      prompt: {
        vi: 'Gõ Hiragana cho phần còn thiếu: コーヒーを （ ＿＿＿＿ ）。(Cho tôi 1 ly cà phê)',
        en: 'Type the missing Hiragana: コーヒーを （ ＿＿＿＿ ）. (Coffee, please)',
      },
      acceptedAnswers: ['ください', 'kudasai'],
      placeholder: { vi: 'Nhập Hiragana...', en: 'Type Hiragana...' },
      correctFeedback: {
        vi: 'Chuẩn xác! コーヒーを ください。',
        en: 'Spot on! コーヒーを ください.',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Đáp án đúng là ください (kudasai).',
        en: 'Not quite. The answer is ください (kudasai).',
      },
    },
  },
  {
    id: 203,
    cardOrder: 3,
    topicTag: 'cafe_price',
    tryTaskType: 'SENTENCE_ORDER',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'この コーヒーは いくらですか。',
    japaneseFocus: 'この N は いくらですか (Cái N này bao nhiêu tiền?)',
    hanVietOrMnemonic: {
      vi: 'いくら = Bao nhiêu tiền (giữ nguyên trật tự câu khẳng định, thêm か ở cuối)',
      en: 'いくら = How much (keep statement order, add か at the end)',
    },
    hook: {
      vi: 'Ghép câu hỏi giá tiền: "Cái bánh mì này bao nhiêu tiền?"',
      en: 'Build the price question: "How much is this bread?"',
    },
    learn: {
      vi: 'Ví dụ: この ケーキは いくらですか。(Chiếc bánh ngọt này bao nhiêu tiền?).',
      en: 'Example: この ケーキは いくらですか. (How much is this cake?)',
    },
    tryPayload: {
      prompt: {
        vi: 'Xếp các mảnh thành câu "Cái bánh mì này bao nhiêu tiền?":',
        en: 'Arrange tiles to ask "How much is this bread?":',
      },
      tiles: ['いくらですか', 'パンは', 'この'],
      expectedOrder: ['この', 'パンは', 'いくらですか'],
      correctFeedback: {
        vi: 'Tuyệt vời! この パンは いくらですか。',
        en: 'Great! この パンは いくらですか.',
      },
      wrongFeedback: {
        vi: 'Chưa đúng thứ tự. Câu chuẩn là: この パンは いくらですか。',
        en: 'Wrong order. Correct sentence: この パンは いくらですか.',
      },
    },
  },
  {
    id: 204,
    cardOrder: 4,
    topicTag: 'kanji_yen',
    tryTaskType: 'MCQ',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'よんひゃくえんです。',
    japaneseFocus: '円（えん — Yên Nhật）',
    hanVietOrMnemonic: {
      vi: 'Âm Hán Việt: VIÊN (tròn — đồng tiền xu tròn = Yên Nhật)',
      en: 'Mnemonic: Round coin shape = Yen (えん)',
    },
    hook: {
      vi: 'Thấy biển giá 「400円」 tại quán cà phê — chữ 「円」 đọc là gì?',
      en: 'You see 「400円」 on a café menu — how is 「円」 read?',
    },
    learn: {
      vi: 'Chữ 円 (VIÊN) dùng cho đơn vị tiền tệ Nhật Bản. Ví dụ: 500円 (ごひゃくえん).',
      en: '円 is the Japanese currency counter (Yen). Example: 500円 (gohyaku-en).',
    },
    tryPayload: {
      prompt: {
        vi: 'Cách đọc đúng của chữ 「円」 là:',
        en: 'What is the reading of 「円」?',
      },
      options: ['えん', 'じん', 'さい'],
      correctIndex: 0,
      correctFeedback: {
        vi: 'Chính xác! 円 đọc là えん (Yên).',
        en: 'Correct! 円 is read えん (yen).',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. 円 đọc là えん (じん là người, さい là tuổi).',
        en: 'Not quite. 円 is えん (じん = person, さい = age).',
      },
    },
  },
  {
    id: 205,
    cardOrder: 5,
    topicTag: 'cafe_roleplay',
    tryTaskType: 'GUIDED_ROLEPLAY',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'アイスコーヒーを ひとつ ください。',
    japaneseFocus: 'Nhập vai 2 lượt tại quán cà phê',
    hanVietOrMnemonic: {
      vi: 'ひとつ = 1 cái/ly · おねがいします / ください dùng khi gọi món',
      en: 'ひとつ = 1 item · ください / おねがいします for polite ordering',
    },
    hook: {
      vi: 'Nhập vai 2 lượt với nhân viên quán: gọi 1 ly cà phê đá và hỏi giá tiền!',
      en: '2-Turn Café Role-Play: order 1 iced coffee, then ask the price!',
    },
    learn: {
      vi: 'Nhân viên thường chào 「いらっしゃいませ」(Xin kính chào quý khách). Bạn trả lời bằng [Món] を ください rồi hỏi giá bằng いくらですか.',
      en: 'Staff greet with いらっしゃいませ (Welcome!). Order with [Item] を ください and ask price with いくらですか.',
    },
    tryPayload: {
      prompt: { vi: 'Hoàn thành 2 lượt gọi món:', en: 'Complete both café turns:' },
      roleplayTurns: [
        {
          partnerLineJp: 'てんいん: いらっしゃいませ。ごちゅうもんは？',
          partnerLineTranslation: {
            vi: 'Nhân viên: Kính chào quý khách. Quý khách dùng gì ạ?',
            en: 'Staff: Welcome! What would you like to order?',
          },
          prompt: {
            vi: 'Lượt 1 — Gọi 1 ly cà phê đá (アイスコーヒー):',
            en: 'Turn 1 — Order 1 iced coffee (アイスコーヒー):',
          },
          options: [
            'アイスコーヒーを ひとつ ください。',
            'アイスコーヒーは どなたですか。',
            'アイスコーヒーじゃありません。',
          ],
          correctIndex: 0,
          correctFeedback: {
            vi: 'Tự nhiên tuyệt đối! アイスコーヒーを ひとつ ください。',
            en: 'Completely natural! アイスコーヒーを ひとつ ください.',
          },
          wrongFeedback: {
            vi: 'Chưa đúng. Hãy dùng 「アイスコーヒーを ひとつ ください。」 để gọi 1 ly cà phê đá.',
            en: 'Not quite. Use 「アイスコーヒーを ひとつ ください。」 to order 1 iced coffee.',
          },
        },
        {
          partnerLineJp: 'てんいん: かしこまりました。アイスコーヒーですね。',
          partnerLineTranslation: {
            vi: 'Nhân viên: Vâng, tôi hiểu rồi. Một cà phê đá ạ.',
            en: 'Staff: Certainly, one iced coffee.',
          },
          prompt: {
            vi: 'Lượt 2 — Hỏi xem tổng cộng bao nhiêu tiền:',
            en: 'Turn 2 — Ask how much it is:',
          },
          options: [
            'いくらですか。',
            'なんさいですか。',
            'はじめまして。',
          ],
          correctIndex: 0,
          correctFeedback: {
            vi: 'Xuất sắc! Bạn đã hoàn thành mục tiêu Can-Do gọi đồ uống và hỏi giá tại quán.',
            en: 'Excellent! You completed the Unit 2 Can-Do café goal.',
          },
          wrongFeedback: {
            vi: 'Chưa đúng. Hỏi giá tiền dùng 「いくらですか。」 (なんさい là hỏi tuổi).',
            en: 'Not quite. Ask price with 「いくらですか。」 (なんさい asks age).',
          },
        },
      ],
      correctFeedback: { vi: 'Hoàn thành Unit 2!', en: 'Unit 2 complete!' },
      wrongFeedback: { vi: 'Xem lại mẫu を ください và いくらですか.', en: 'Review を ください and いくらですか.' },
    },
  },
];

export const UNIT_3_CARDS: LearningCard[] = [
  {
    id: 301,
    cardOrder: 1,
    topicTag: 'time_ji',
    tryTaskType: 'MCQ',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'いま なんじですか。',
    japaneseFocus: '今 何時ですか (Bây giờ mấy giờ?)',
    hanVietOrMnemonic: {
      vi: 'Âm Hán Việt: KIM (今 = bây giờ) · HÀ THỜI (何時 = mấy giờ)',
      en: 'Mnemonic: Now (今 = ima) + What Hour (何時 = nanji)',
    },
    hook: {
      vi: '4 giờ trong tiếng Nhật đọc là 「しじ」 hay 「よじ」?',
      en: 'Is 4 o’clock read 「しじ」 or 「よじ」?',
    },
    learn: {
      vi: 'Lưu ý 3 giờ đọc đặc biệt: 4 giờ = よじ (không phải よんじ), 7 giờ = しちじ, 9 giờ = くじ (không phải きゅうじ).',
      en: 'Watch 3 irregular hours: 4:00 = よじ, 7:00 = しちじ, 9:00 = くじ.',
    },
    tryPayload: {
      prompt: {
        vi: 'Cách đọc đúng của 「9時」 (9 giờ) là:',
        en: 'What is the correct reading of 「9時」 (9 o’clock)?',
      },
      options: ['きゅうじ', 'くじ', 'よじ'],
      correctIndex: 1,
      correctFeedback: {
        vi: 'Chính xác! 9 giờ luôn đọc là くじ.',
        en: 'Correct! 9 o’clock is always read くじ.',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. 9 giờ có cách đọc đặc biệt là くじ (không đọc きゅうじ).',
        en: 'Not quite. 9 o’clock has the special reading くじ.',
      },
    },
  },
  {
    id: 302,
    cardOrder: 2,
    topicTag: 'kara_made',
    tryTaskType: 'SENTENCE_ORDER',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'くじから ごじまでです。',
    japaneseFocus: '～から ～まで (Từ ~ đến ~)',
    hanVietOrMnemonic: {
      vi: 'から = từ (điểm bắt đầu) · まで = đến (điểm kết thúc)',
      en: 'から = from (start) · まで = until/to (end)',
    },
    hook: {
      vi: 'Ghép câu nói giờ làm việc: "Ngân hàng mở từ 9 giờ đến 3 giờ."',
      en: 'Build: "The bank is open from 9 to 3."',
    },
    learn: {
      vi: 'Ví dụ: がっこうは 8時から 4時までです。(Trường học từ 8 giờ đến 4 giờ).',
      en: 'Example: がっこうは 8時から 4時までです. (School is from 8 to 4.)',
    },
    tryPayload: {
      prompt: {
        vi: 'Xếp các mảnh thành câu "Ngân hàng từ 9 giờ đến 3 giờ":',
        en: 'Arrange tiles for "The bank is from 9 to 3":',
      },
      tiles: ['3時までです', 'ぎんこうは', '9時から'],
      expectedOrder: ['ぎんこうは', '9時から', '3時までです'],
      correctFeedback: {
        vi: 'Chuẩn xác! ぎんこうは 9時から 3時までです。',
        en: 'Spot on! ぎんこうは 9時から 3時までです.',
      },
      wrongFeedback: {
        vi: 'Chưa đúng thứ tự. Câu đúng: ぎんこうは 9時から 3時までです。',
        en: 'Wrong order. Correct sentence: ぎんこうは 9時から 3時までです.',
      },
    },
  },
  {
    id: 303,
    cardOrder: 3,
    topicTag: 'particle_ni_time',
    tryTaskType: 'TYPED_KANA',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'まいあさ ろくじに おきます。',
    japaneseFocus: '[Giờ cụ thể] に + Động từ',
    hanVietOrMnemonic: {
      vi: 'Dùng trợ từ に sau mốc thời gian có số cụ thể (6時に, 月曜日に)',
      en: 'Use particle に after specific numbered times (6時に, Monday に)',
    },
    hook: {
      vi: 'Nói "Tôi thức dậy lúc 6 giờ sáng", trợ từ 1 chữ nào đứng sau 「6時」?',
      en: 'To say "I wake up at 6 o’clock", which 1-char particle follows 「6時」?',
    },
    learn: {
      vi: 'Ví dụ: よる 11時に ねます。(Tôi đi ngủ lúc 11 giờ đêm). Không dùng に sau まいあさ (mỗi sáng) hay きょう (hôm nay).',
      en: 'Example: よる 11時に ねます. (I sleep at 11 PM.) Do not use に after まいあさ or きょう.',
    },
    tryPayload: {
      prompt: {
        vi: 'Gõ 1 chữ Hiragana: まいあさ 6時（ ＿＿ ）おきます。',
        en: 'Type 1 Hiragana character: まいあさ 6時（ ＿＿ ）おきます。',
      },
      acceptedAnswers: ['に', 'ni'],
      placeholder: { vi: 'Nhập 1 trợ từ...', en: 'Type 1 particle...' },
      correctFeedback: {
        vi: 'Chính xác! Mốc giờ cụ thể (6時) đi với trợ từ に.',
        en: 'Correct! Specific times (6時) take particle に.',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Đáp án đúng là に (ni).',
        en: 'Not quite. The right particle is に (ni).',
      },
    },
  },
  {
    id: 304,
    cardOrder: 4,
    topicTag: 'verb_masu_neg',
    tryTaskType: 'MCQ',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'にちようびは はたらきません。',
    japaneseFocus: '～ます → ～ません (Phủ định động từ)',
    hanVietOrMnemonic: {
      vi: 'Đổi đuôi ます thành ません để nói "không làm..."',
      en: 'Change ます to ません for polite negative ("do not...")',
    },
    hook: {
      vi: 'Muốn nói "Chủ nhật tôi không làm việc", đổi 「はたらきます」 thành gì?',
      en: 'To say "I don’t work on Sunday", how does 「はたらきます」 change?',
    },
    learn: {
      vi: 'Ví dụ: べんきょうします (học) → べんきょうしません (không học).',
      en: 'Example: べんきょうします (study) → べんきょうしません (do not study).',
    },
    tryPayload: {
      prompt: {
        vi: 'Chọn dạng phủ định đúng: にちようびは （ ＿＿＿＿ ）。',
        en: 'Pick the negative form: にちようびは （ ＿＿＿＿ ）。',
      },
      options: ['はたらきません', 'はたらきますか', 'はたらきじゃありません'],
      correctIndex: 0,
      correctFeedback: {
        vi: 'Chính xác! Động từ dùng ～ません (không dùng じゃありません).',
        en: 'Correct! Verbs negate with ～ません (never じゃありません).',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Động từ lịch sự phủ định bằng ～ません (はたらきません).',
        en: 'Not quite. Polite verbs negate with ～ません (はたらきません).',
      },
    },
  },
  {
    id: 305,
    cardOrder: 5,
    topicTag: 'routine_roleplay',
    tryTaskType: 'GUIDED_ROLEPLAY',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'くじから ごじまで はたらきます。',
    japaneseFocus: 'Nhập vai 2 lượt: Hỏi giờ làm việc & giờ mở cửa',
    hanVietOrMnemonic: {
      vi: 'なんじから なんじまで = Từ mấy giờ đến mấy giờ?',
      en: 'なんじから なんじまで = From what time to what time?',
    },
    hook: {
      vi: 'Nhập vai 2 lượt: Trả lời đồng nghiệp về giờ làm việc và lịch nghỉ cuối tuần!',
      en: '2-Turn Role-Play: Tell a coworker your work hours and weekend schedule!',
    },
    learn: {
      vi: 'Hỏi khung giờ: なんじから なんじまでですか。Trả lời: [Giờ 1]から [Giờ 2]までです。',
      en: 'Ask hours: なんじから なんじまでですか. Reply: [Time 1]から [Time 2]までです.',
    },
    tryPayload: {
      prompt: { vi: 'Hoàn thành 2 lượt hội thoại:', en: 'Complete both turns:' },
      roleplayTurns: [
        {
          partnerLineJp: 'やまだ: リンさん、かいしゃは なんじから なんじまでですか。',
          partnerLineTranslation: {
            vi: 'Yamada: Linh ơi, công ty bạn làm từ mấy giờ đến mấy giờ?',
            en: 'Yamada: Linh, what are your company hours?',
          },
          prompt: {
            vi: 'Lượt 1 — Trả lời "Từ 9 giờ đến 5 giờ":',
            en: 'Turn 1 — Reply "From 9 to 5":',
          },
          options: [
            '9時から 5時までです。',
            '9時に 5時をです。',
            '9時じゃありません。',
          ],
          correctIndex: 0,
          correctFeedback: {
            vi: 'Chuẩn xác! 9時から 5時までです。',
            en: 'Spot on! 9時から 5時までです.',
          },
          wrongFeedback: {
            vi: 'Chưa đúng. Dùng 「9時から 5時までです。」 cho khung giờ từ 9h đến 5h.',
            en: 'Not quite. Use 「9時から 5時までです。」 for "from 9 to 5".',
          },
        },
        {
          partnerLineJp: 'やまだ: どようびも はたらきますか。',
          partnerLineTranslation: {
            vi: 'Yamada: Thứ Bảy bạn cũng làm việc à?',
            en: 'Yamada: Do you work on Saturdays too?',
          },
          prompt: {
            vi: 'Lượt 2 — Trả lời "Không, tôi không làm việc":',
            en: 'Turn 2 — Reply "No, I don’t work":',
          },
          options: [
            'いいえ、はたらきません。',
            'はい、はたらきません。',
            'いいえ、はたらきます。',
          ],
          correctIndex: 0,
          correctFeedback: {
            vi: 'Xuất sắc! Bạn đã hoàn thành trọn vẹn Units 1–3 và sẵn sàng cho Checkpoint 1.',
            en: 'Excellent! You finished Units 1–3 and are ready for Checkpoint 1.',
          },
          wrongFeedback: {
            vi: 'Chưa đúng. Phủ định: 「いいえ、はたらきません。」',
            en: 'Not quite. Negate with 「いいえ、はたらきません。」',
          },
        },
      ],
      correctFeedback: { vi: 'Hoàn thành Unit 3!', en: 'Unit 3 complete!' },
      wrongFeedback: { vi: 'Xem lại から～まで và ～ません.', en: 'Review から～まで and ～ません.' },
    },
  },
];

export const UNIT_DECKS: Record<
  number,
  {
    unitNumber: number;
    title: LocalizedText;
    canDo: LocalizedText;
    allowRomajiBridge: boolean;
    cards: LearningCard[];
  }
> = {
  1: {
    unitNumber: 1,
    title: { vi: 'Unit 1 · Giới thiệu bản thân', en: 'Unit 1 · Introductions' },
    canDo: {
      vi: 'Tôi có thể tự giới thiệu tên, quốc tịch, trường học/công ty và đáp lại lời chào lịch sự.',
      en: 'I can introduce my name, nationality, and school/company and reply politely.',
    },
    allowRomajiBridge: true,
    cards: DEMO_UNIT_1_CARDS,
  },
  2: {
    unitNumber: 2,
    title: { vi: 'Unit 2 · Gọi đồ uống & món ăn', en: 'Unit 2 · Ordering at a Café' },
    canDo: {
      vi: 'Tôi có thể gọi đồ uống, hỏi giá bằng いくら và dùng trợ từ を khi ăn/uống.',
      en: 'I can order a drink/meal, ask prices with いくら, and use を for eating/drinking.',
    },
    allowRomajiBridge: false,
    cards: UNIT_2_CARDS,
  },
  3: {
    unitNumber: 3,
    title: { vi: 'Unit 3 · Lịch trình & Giờ giấc', en: 'Unit 3 · Daily Routine & Time' },
    canDo: {
      vi: 'Tôi có thể nói giờ giấc, khung giờ mở cửa (～から～まで) và thói quen hàng ngày.',
      en: 'I can tell time, express opening hours (～から～まで), and describe daily routines.',
    },
    allowRomajiBridge: false,
    cards: UNIT_3_CARDS,
  },
  ...UNITS_4_TO_10_DECKS,
  ...N4_BRIDGE_UNITS_11_TO_13,
  ...N4_UNITS_14_TO_16,
  ...N3_BRIDGE_UNITS_17_TO_19,
};
