import { LearningCard } from '../../types/domain';

/**
 * SRS v1.3: Unit 1 Active Production 5-Card Session.
 * - Unspoiled: Learn uses a different example than Try, and placeholders never give away the answer.
 * - Separate correctFeedback vs wrongFeedback.
 * - Real 2-turn GUIDED_ROLEPLAY on Card 5.
 */
export const DEMO_UNIT_1_CARDS: LearningCard[] = [
  {
    id: 1,
    cardOrder: 1,
    topicTag: 'particle_wa',
    tryTaskType: 'MCQ',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'わたしは リンです。',
    japaneseFocus: 'N1 は N2 です',
    hanVietOrMnemonic: {
      vi: "Quy tắc chính tả: Trợ từ chủ đề đọc là 'wa' nhưng luôn viết là は",
      en: "Spelling rule: Topic particle is pronounced 'wa' but always written は",
    },
    hook: {
      vi: "Tại sao viết 「わたしわ リンです」 lại sai dù phát âm là 'wa'?",
      en: "Why is 「わたしわ リンです」 wrong even though it sounds like 'wa'?",
    },
    learn: {
      vi: 'Trong tiếng Nhật, trợ từ đánh dấu chủ đề luôn viết bằng chữ は (ha) nhưng phát âm là "wa". Ví dụ: マイさんは エンジニアです。(Chị Mai là kỹ sư.)',
      en: 'The topic marker is always written with hiragana は (ha) while pronounced "wa". Example: マイさんは エンジニアです. (Ms. Mai is an engineer.)',
    },
    tryPayload: {
      prompt: {
        vi: 'Chọn trợ từ đúng để hoàn thành câu: 私（ ＿＿ ）ベトナム人です。',
        en: 'Pick the correct particle: 私（ ＿＿ ）ベトナム人です。',
      },
      options: ['わ', 'は', 'の'],
      correctIndex: 1,
      correctFeedback: {
        vi: 'Chính xác! Trợ từ chủ đề luôn viết bằng Hiragana は (đọc là wa).',
        en: 'Correct! The topic particle is always spelled は (pronounced wa).',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Đáp án đúng là は — dù phát âm là "wa", trợ từ chủ đề không bao giờ viết là わ hay の.',
        en: 'Not quite. The right answer is は — even though it sounds like "wa", the topic particle is never written わ or の.',
      },
    },
  },
  {
    id: 2,
    cardOrder: 2,
    topicTag: 'kanji_gakusei',
    tryTaskType: 'TYPED_KANA',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'わたしは がくせいです。',
    japaneseFocus: '学 ＋ 生 → 学生',
    hanVietOrMnemonic: {
      vi: 'Âm Hán Việt: HỌC SINH (学 = Học [がく], 生 = Sinh [せい])',
      en: 'Component Mnemonic: Study (学 = gaku) + Life (生 = sei) = Student',
    },
    hook: {
      vi: 'Ghép 2 âm đọc rời がく + せい — bạn có tự gõ được cách đọc của 「学生」 không?',
      en: 'Combine the two readings gaku + sei — can you type the reading of 「学生」 from memory?',
    },
    learn: {
      vi: 'Trong từ ghép Hán–Nhật, âm On của 学 (Học) đi cùng âm On của 生 (Sinh) tạo thành từ chỉ sinh viên / học sinh. Chú ý trường âm せい (2 phách).',
      en: 'In compound nouns, the On-reading of 学 (study) combines with the On-reading of 生 (life) to mean student. Watch the 2-beat long vowel at the end.',
    },
    tryPayload: {
      prompt: {
        vi: 'Gõ cách đọc Hiragana của 「学生」 (có thể gõ romaji):',
        en: 'Type the Hiragana reading of 「学生」 (or romaji):',
      },
      acceptedAnswers: ['がくせい', 'gakusei'],
      placeholder: {
        vi: 'Nhập Hiragana hoặc romaji...',
        en: 'Type Hiragana or romaji...',
      },
      correctFeedback: {
        vi: 'Chuẩn xác! 学生 đọc là がくせい (Học sinh / Sinh viên).',
        en: 'Spot on! 学生 is read がくせい (student).',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Cách đọc đúng của 学生 là がくせい (gakusei — ghép がく + せい).',
        en: 'Not quite. 学生 is read がくせい (gakusei — gaku + sei).',
      },
    },
  },
  {
    id: 3,
    cardOrder: 3,
    topicTag: 'particle_no',
    tryTaskType: 'SENTENCE_ORDER',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'わたしは さくらだいがくの がくせいです。',
    japaneseFocus: 'N1 の N2 (Thuộc tổ chức)',
    hanVietOrMnemonic: {
      vi: 'Thứ tự ngược tiếng Việt: Tổ chức (N1) đứng TRƯỚC の, vai trò (N2) đứng SAU の',
      en: 'Order: Organization (N1) comes BEFORE の, role/person (N2) comes AFTER の',
    },
    hook: {
      vi: "Ghép câu hoàn chỉnh cho ý: 'Tôi là sinh viên Đại học Sakura'.",
      en: "Build the full Japanese sentence for: 'I am a student at Sakura University'.",
    },
    learn: {
      vi: 'Ví dụ mẫu với cấu trúc N1 の N2: みどり病院の いしゃです。(Là bác sĩ của Bệnh viện Midori — tên tổ chức luôn đứng trước の).',
      en: 'Example of N1 の N2: みどり病院の いしゃです. (A doctor at Midori Hospital — the organization always precedes の.)',
    },
    tryPayload: {
      prompt: {
        vi: 'Bấm lần lượt các mảnh từ để ghép câu (bấm vào mảnh đã đặt để gỡ lại):',
        en: 'Tap word tiles in order (click any placed tile to remove it):',
      },
      tiles: ['学生です', 'さくら大学の', '私は'],
      expectedOrder: ['私は', 'さくら大学の', '学生です'],
      correctFeedback: {
        vi: 'Tuyệt vời! Thứ tự chuẩn là: 私は さくら大学の 学生です。',
        en: 'Great! The natural order is: 私は さくら大学の 学生です。',
      },
      wrongFeedback: {
        vi: 'Chưa đúng thứ tự. Câu đúng là: 私は さくら大学の 学生です (Chủ đề → Tổ chức + の → Vai trò + です).',
        en: 'Wrong order. The correct sentence is: 私は さくら大学の 学生です (Topic → Organization + の → Role + です).',
      },
    },
  },
  {
    id: 4,
    cardOrder: 4,
    topicTag: 'particle_mo',
    tryTaskType: 'TYPED_KANA',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'ミンさんも がくせいです。',
    japaneseFocus: 'N1 も N2 です',
    hanVietOrMnemonic: {
      vi: 'Quy tắc: Trợ từ "cũng" thay thế hoàn toàn は — tuyệt đối không viết はも',
      en: 'Rule: The "also" particle completely replaces は — never write はも',
    },
    hook: {
      vi: "Khi chủ thể thứ hai có cùng đặc điểm với người trước, ta thay は bằng 1 chữ Hiragana nào?",
      en: 'When a second person shares the same description, which single Hiragana replaces は?',
    },
    learn: {
      vi: 'Ví dụ: たなかさんは けんきゅうしゃです。わたしも けんきゅうしゃです。(Anh Tanaka là nhà nghiên cứu. Tôi cũng là nhà nghiên cứu.)',
      en: 'Example: たなかさんは けんきゅうしゃです。わたしも けんきゅうしゃです. (Mr. Tanaka is a researcher. I am also a researcher.)',
    },
    tryPayload: {
      prompt: {
        vi: 'Gõ 1 chữ Hiragana vào chỗ trống: リンさんは 学生です。ミンさん（ ＿＿ ）学生です。',
        en: 'Type 1 Hiragana character: リンさんは 学生です。ミンさん（ ＿＿ ）学生です。',
      },
      acceptedAnswers: ['も', 'mo'],
      placeholder: {
        vi: 'Gõ 1 trợ từ (Hiragana hoặc romaji)...',
        en: 'Type 1 particle (Hiragana or romaji)...',
      },
      correctFeedback: {
        vi: 'Chính xác! も thay thế hoàn toàn は để diễn đạt nghĩa "cũng".',
        en: 'Correct! も completely replaces は to mean "also".',
      },
      wrongFeedback: {
        vi: 'Chưa đúng. Đáp án đúng là も (mo) — thay thế hoàn toàn は, không viết はも.',
        en: 'Not quite. The answer is も (mo) — it completely replaces は.',
      },
    },
  },
  {
    id: 5,
    cardOrder: 5,
    topicTag: 'politeness_san',
    tryTaskType: 'GUIDED_ROLEPLAY',
    audioQaStatus: 'VERIFIED',
    audioSampleJp: 'いいえ、かいしゃいんじゃありません。がくせいです。',
    japaneseFocus: 'Nhập vai 2 lượt (Phủ định lịch sự & ～さん)',
    hanVietOrMnemonic: {
      vi: 'Văn hóa Nhật: Không gắn ～さん sau tên mình; dùng じゃありません để phủ định lịch sự',
      en: 'Cultural rule: Never attach ～さん to your own name; use じゃありません for polite negation',
    },
    hook: {
      vi: 'Nhập vai 2 lượt tại buổi giao lưu: trả lời anh Sato và chào hỏi khi gặp chị Yamada!',
      en: '2-Turn Role-Play at a mixer: reply to Mr. Sato, then greet Ms. Yamada naturally!',
    },
    learn: {
      vi: 'Mẫu phủ định lịch sự: いいえ、[Danh từ] じゃありません。(Ví dụ: いいえ、いしゃじゃありません — Không, tôi không phải bác sĩ). Luôn gọi người khác là ～さん, không dùng cho bản thân.',
      en: 'Polite negation: いいえ、[Noun] じゃありません. (Example: いいえ、いしゃじゃありません — No, I am not a doctor.) Use ～さん for others, never yourself.',
    },
    tryPayload: {
      prompt: {
        vi: 'Hoàn thành cả 2 lượt hội thoại bên dưới:',
        en: 'Complete both dialogue turns below:',
      },
      roleplayTurns: [
        {
          partnerLineJp: 'さとう: しつれいですが、リンさんも かいしゃいんですか。',
          partnerLineTranslation: {
            vi: 'Sato: Xin lỗi cho hỏi, Linh cũng là nhân viên công ty à?',
            en: 'Sato: Excuse me, are you also a company employee, Linh?',
          },
          prompt: {
            vi: 'Lượt 1 — Bạn là sinh viên (không phải nhân viên công ty). Chọn câu đáp đúng:',
            en: 'Turn 1 — You are a student (not a company employee). Choose the right reply:',
          },
          options: [
            'いいえ、私は リンさんです。',
            'いいえ、かいしゃいんじゃありません。学生です。',
            'はい、かいしゃいんじゃありません。',
          ],
          correctIndex: 1,
          correctFeedback: {
            vi: 'Chuẩn! Phủ định lịch sự bằng いいえ、かいしゃいんじゃありません rồi nêu nghề của mình.',
            en: 'Spot on! Politely negate with いいえ、かいしゃいんじゃありません and state your role.',
          },
          wrongFeedback: {
            vi: 'Chưa tự nhiên. Câu đúng là 「いいえ、かいしゃいんじゃありません。学生です。」(không gắn さん cho mình và không dùng はい trước câu phủ định).',
            en: 'Not quite. Use 「いいえ、かいしゃいんじゃありません。学生です。」(never attach さん to yourself or pair はい with negation).',
          },
        },
        {
          partnerLineJp: 'さとう: そうですか。リンさん、こちらは やまださんです。',
          partnerLineTranslation: {
            vi: 'Sato: Ra vậy. Linh ơi, đây là chị Yamada.',
            en: 'Sato: I see. Linh, this is Ms. Yamada.',
          },
          prompt: {
            vi: 'Lượt 2 — Lần đầu gặp chị Yamada, bạn chào & giới thiệu tên mình (Linh) thế nào?',
            en: 'Turn 2 — Meeting Ms. Yamada for the first time, how do you greet and introduce yourself (Linh)?',
          },
          options: [
            'はじめまして。私は リンです。どうぞ よろしく おねがいします。',
            'はじめまして。私は リンさんです。どうぞ よろしく。',
            'さようなら。やまださんは どなたですか。',
          ],
          correctIndex: 0,
          correctFeedback: {
            vi: 'Xuất sắc! Bạn đã hoàn thành trọn vẹn 2 lượt hội thoại Can-Do của Unit 1.',
            en: 'Excellent! You completed both turns of the Unit 1 Can-Do role-play naturally.',
          },
          wrongFeedback: {
            vi: 'Chưa đúng. Câu chuẩn khi mới gặp là 「はじめまして。私は リンです。どうぞ よろしく おねがいします。」(không gắn さん vào tên mình).',
            en: 'Not quite. The polite first-meeting intro is 「はじめまして。私は リンです。どうぞ よろしく おねがいします。」(no さん on your own name).',
          },
        },
      ],
      correctFeedback: {
        vi: 'Xuất sắc! Bạn đã đạt mục tiêu Can-Do giới thiệu bản thân tự nhiên bằng tiếng Nhật.',
        en: 'Excellent! You completed the Unit 1 Can-Do goal naturally in Japanese.',
      },
      wrongFeedback: {
        vi: 'Hãy xem lại quy tắc phủ định lịch sự じゃありません và tránh gắn ～さん vào tên mình.',
        en: 'Review polite negation じゃありません and avoid attaching ～さん to your own name.',
      },
    },
  },
];
