import { MockExamQuestion } from '../../types/domain';

export const N3_MOCK_EXAM_20: MockExamQuestion[] = [
  // ==================== SECTION 1: N3 VOCAB & KANJI (5) ====================
  {
    id: 401,
    section: 'VOCAB_KANJI',
    topicTag: 'n3_kanji_kankei',
    questionText: {
      vi: '【N3】この もんだいは わたしたちの せいかつと ふかい 「関係」が あります。— Cách đọc của 「関係」:',
      en: '【N3】この もんだいは わたしたちの せいかつと ふかい 「関係」が あります. — Reading of 「関係」:',
    },
    options: { A: 'かんしん', B: 'かんけい', C: 'かんきょう', D: 'かんしゃ' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'かんしん là 関心 (sự quan tâm).', en: 'かんしん is 関心 (interest).' },
      B: { vi: 'Chính xác! 関係 (QUAN HỆ — mối liên hệ) đọc là かんけい.', en: 'Correct! 関係 (relationship) is かんけい.' },
      C: { vi: 'かんきょう là 環境 (môi trường).', en: 'かんきょう is 環境 (environment).' },
      D: { vi: 'かんしゃ là 感謝 (lòng biết ơn).', en: 'かんしゃ is 感謝 (gratitude).' },
    },
  },
  {
    id: 402,
    section: 'VOCAB_KANJI',
    topicTag: 'n3_kanji_jitsugen',
    questionText: {
      vi: '【N3】ながねんの ゆめを 「実現」しました。— Cách đọc của 「実現」:',
      en: '【N3】ながねんの ゆめを 「実現」しました. — Reading of 「実現」:',
    },
    options: { A: 'じっさい', B: 'じつげん', C: 'じっけん', D: 'じっし' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'じっさい là 実際 (thực tế).', en: 'じっさい is 実際 (in reality).' },
      B: { vi: 'Chính xác! 実現 (THỰC HIỆN — biến thành hiện thực) đọc là じつげん.', en: 'Correct! 実現 (realization) is じつげん.' },
      C: { vi: 'じっけん là 実験 (thí nghiệm).', en: 'じっけん is 実験 (experiment).' },
      D: { vi: 'じっし là 実施 (triển khai/thực thi).', en: 'じっし is 実施 (implementation).' },
    },
  },
  {
    id: 403,
    section: 'VOCAB_KANJI',
    topicTag: 'n3_kanji_kyouryoku',
    questionText: {
      vi: '【N3】みなさんの ご「協力」を おねがい いたします。— Cách đọc của 「協力」:',
      en: '【N3】みなさんの ご「協力」を おねがい いたします. — Reading of 「協力」:',
    },
    options: { A: 'きょうりょく', B: 'どりょく', C: 'のうりょく', D: 'きょういく' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! 協力 (HIỆP LỰC — sự hợp tác) đọc là きょうりょく.', en: 'Correct! 協力 (cooperation) is きょうりょく.' },
      B: { vi: 'どりょく là 努力 (nỗ lực).', en: 'どりょく is 努力 (effort).' },
      C: { vi: 'のうりょく là 能力 (năng lực).', en: 'のうりょく is 能力 (ability).' },
      D: { vi: 'きょういく là 教育 (giáo dục).', en: 'きょういく is 教育 (education).' },
    },
  },
  {
    id: 404,
    section: 'VOCAB_KANJI',
    topicTag: 'n3_vocab_henkou',
    questionText: {
      vi: '【N3】よていが （ ＿＿＿＿ ）されたら、すぐ れんらく します。(Nếu lịch trình bị thay đổi tôi sẽ báo ngay)',
      en: '【N3】よていが （ ＿＿＿＿ ）されたら、すぐ れんらく します. (If the schedule is changed, I will let you know)',
    },
    options: { A: 'へんこう', B: 'さんせい', C: 'しょうかい', D: 'きゅうけい' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! 変更 (BIẾN CANH — thay đổi lịch/kế hoạch) = へんこう.', en: 'Correct! 変更 (へんこう) = change / modification.' },
      B: { vi: 'さんせい là 賛成 (tán thành).', en: 'さんせい is 賛成 (agreement).' },
      C: { vi: 'しょうかい là 紹介 (giới thiệu).', en: 'しょうかい is 紹介 (introduction).' },
      D: { vi: 'きゅうけい là 休憩 (nghỉ giải lao).', en: 'きゅうけい is 休憩 (break).' },
    },
  },
  {
    id: 405,
    section: 'VOCAB_KANJI',
    topicTag: 'n3_vocab_tashikani',
    questionText: {
      vi: '【N3】かれの いけんは （ ＿＿＿＿ ）ただしいと おもいます。(Tôi nghĩ ý kiến của anh ấy quả thực là đúng)',
      en: '【N3】かれの いけんは （ ＿＿＿＿ ）ただしいと おもいます. (I think his opinion is indeed right)',
    },
    options: { A: 'たしかに', B: 'めったに', C: 'おもわず', D: 'わざと' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! たしかに = quả thực là / chắc chắn là.', en: 'Correct! たしかに = surely / indeed.' },
      B: { vi: 'めったに đi với phủ định = hiếm khi.', en: 'めったに + neg = rarely.' },
      C: { vi: 'おもわず = bất giác / không kìm được.', en: 'おもわず = unintentionally.' },
      D: { vi: 'わざと = cố tình.', en: 'わざと = on purpose.' },
    },
  },

  // ==================== SECTION 2: N3 GRAMMAR & ★ STAR ORDERING (5) ====================
  {
    id: 406,
    section: 'GRAMMAR',
    topicTag: 'n3_okagede_seide',
    questionText: {
      vi: '【N3】まいにち れんしゅうした （ ＿＿＿＿ ）、N4に ごうかく できました。',
      en: '【N3】まいにち れんしゅうした （ ＿＿＿＿ ）、N4に ごうかく できました。',
    },
    options: { A: 'せいで', B: 'おかげで', C: 'わけでは', D: 'っぱなしで' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'せいで dùng cho kết quả xấu/tiêu cực.', en: 'せいで is for negative outcomes.' },
      B: { vi: 'Chính xác! Thi đỗ N4 là kết quả tích cực → おかげで (nhờ vào).', en: 'Correct! Passing N4 is positive → おかげで.' },
      C: { vi: 'わけでは phải đi với ない.', en: 'わけでは requires ない.' },
      D: { vi: 'っぱなしで = để nguyên trạng thái.', en: 'っぱなしで means left as-is.' },
    },
  },
  {
    id: 407,
    section: 'GRAMMAR',
    topicTag: 'n3_star_uchini',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ N3】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nあめが ＿＿ ＿＿ ★ ＿＿ ましょう。',
      en: '【N3 ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nあめが ＿＿ ＿＿ ★ ＿＿ ましょう。',
    },
    options: { A: 'うちに', B: 'ふらない', C: 'うちへ', D: 'かえり' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'うちに đứng ở vị trí 2 (ふらない うちに = nhân lúc trời chưa mưa).', en: 'うちに is slot 2 (before it rains).' },
      B: { vi: 'ふらない đứng ở vị trí 1 (あめが ふらない).', en: 'ふらない is slot 1.' },
      C: { vi: 'Chính xác! Câu chuẩn: あめが [ふらない] [うちに] [★ うちへ] [かえり] ましょう。(Tranh thủ lúc trời chưa mưa mình về nhà thôi).', en: 'Correct! あめが [ふらない] [うちに] [★ うちへ] [かえり] ましょう.' },
      D: { vi: 'かえり đứng ở vị trí 4 ngay trước ましょう.', en: 'かえり is slot 4 right before ましょう.' },
    },
  },
  {
    id: 408,
    section: 'GRAMMAR',
    topicTag: 'n3_star_kotoni_natta',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ N3】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nらいねん ＿＿ ＿＿ ★ ＿＿ なりました。',
      en: '【N3 ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nらいねん ＿＿ ＿＿ ★ ＿＿ なりました。',
    },
    options: { A: 'にほんへ', B: 'ことに', C: 'りゅうがく', D: 'する' },
    correctOption: 'D',
    explanations: {
      A: { vi: 'にほんへ đứng ở vị trí 1.', en: 'にほんへ is slot 1.' },
      B: { vi: 'ことに đứng ở vị trí 4 ngay trước なりました.', en: 'ことに is slot 4 right before なりました.' },
      C: { vi: 'りゅうがく đứng ở vị trí 2.', en: 'りゅうがく is slot 2.' },
      D: { vi: 'Chính xác! Câu chuẩn: らいねん [にほんへ] [りゅうがく] [★ する] [ことに] なりました。(Năm sau đã quyết định tôi sẽ du học Nhật Bản).', en: 'Correct! らいねん [にほんへ] [りゅうがく] [★ する] [ことに] なりました.' },
    },
  },
  {
    id: 409,
    section: 'GRAMMAR',
    topicTag: 'n3_star_wakedewanai',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ N3】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nやすければ ＿＿ ＿＿ ★ ＿＿ ない。',
      en: '【N3 ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nやすければ ＿＿ ＿＿ ★ ＿＿ ない。',
    },
    options: { A: 'いい', B: 'わけでは', C: 'という', D: 'なんでも' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'いい đứng ở vị trí 2 (なんでも いい = cái gì cũng tốt).', en: 'いい is slot 2.' },
      B: { vi: 'わけでは đứng ở vị trí 4 ngay trước ない.', en: 'わけでは is slot 4 right before ない.' },
      C: { vi: 'Chính xác! Câu chuẩn: やすければ [なんでも] [いい] [★ という] [わけでは] ない。(Không phải cứ rẻ thì cái gì cũng tốt).', en: 'Correct! やすければ [なんでも] [いい] [★ という] [わけでは] ない.' },
      D: { vi: 'なんでも đứng ở vị trí 1.', en: 'なんでも is slot 1.' },
    },
  },
  {
    id: 410,
    section: 'GRAMMAR',
    topicTag: 'n3_gachi',
    questionText: {
      vi: '【N3】さいきん いそがしくて、あさごはんを （ ＿＿＿＿ ）です。(Gần đây bận quá nên tôi hay bỏ bữa sáng)',
      en: '【N3】さいきん いそがしくて、あさごはんを （ ＿＿＿＿ ）です. (Busy lately, so I tend to skip breakfast)',
    },
    options: { A: 'ぬきがち', B: 'ぬくがち', C: 'ぬいてがち', D: 'ぬいたがち' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! がち gắn sau gốc động từ bỏ ます: ぬきます → ぬきがち (hay bỏ qua).', en: 'Correct! ます-stem + がち → ぬきがち (tend to skip).' },
      B: { vi: 'Không gắn がち sau thể Từ điển.', en: 'Do not attach がち to dictionary form.' },
      C: { vi: 'Không gắn がち sau thể て.', en: 'Do not attach がち to て-form.' },
      D: { vi: 'Không gắn がち sau thể た.', en: 'Do not attach がち to た-form.' },
    },
  },

  // ==================== SECTION 3: N3 READING (5) ====================
  {
    id: 411,
    section: 'READING',
    topicTag: 'n3_read_work_policy',
    readingPassage:
      '【テレワークの ルール へんこう】\nらいげつから、しゅうに 2かい まで いえで しごとを しても いい ことに なりました。\nただし、テレワークを する ひは、まえの ひの 17時までに じょうしに メールで れんらく して ください。',
    questionText: {
      vi: 'Nhân viên muốn làm việc từ xa (Telework) vào thứ Năm thì phải làm gì?',
      en: 'If an employee wants to telework on Thursday, what must they do?',
    },
    options: {
      A: 'Gửi email báo cấp trên trước 17:00 ngày thứ Tư',
      B: 'Báo trực tiếp vào sáng thứ Năm',
      C: 'Làm từ xa cả 5 ngày trong tuần không cần báo',
      D: 'Chính sách làm từ xa bị hủy bỏ từ tháng sau',
    },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! まえの ひの 17時までに じょうしに メールで れんらく = email cấp trên trước 17h ngày hôm trước.', en: 'Correct! Email manager by 5 PM the day before.' },
      B: { vi: 'Sai: phải báo trước 17h ngày hôm trước.', en: 'False: must notify the previous day by 5 PM.' },
      C: { vi: 'Sai: tối đa 2 lần/tuần (しゅうに 2かい まで).', en: 'False: up to twice a week.' },
      D: { vi: 'Sai: bắt đầu áp dụng từ tháng sau.', en: 'False: starts next month.' },
    },
  },
  {
    id: 412,
    section: 'READING',
    topicTag: 'n3_read_sleep_column',
    readingPassage:
      'ねる まえに スマホを みる ひとが おおいですが、あかるい がめんを みると めが さめて しまいます。\nぐっすり ねる ためには、ねる 1じかん まえから スマホを みない ように する ことが たいせつです。',
    questionText: {
      vi: 'Theo đoạn văn, để ngủ ngon giấc (ぐっすり ねる), tác giả khuyên làm gì?',
      en: 'According to the column, what is recommended to sleep soundly?',
    },
    options: {
      A: 'Xem điện thoại ngay sát giờ đi ngủ cho dễ buồn ngủ',
      B: 'Cố gắng không xem điện thoại từ 1 tiếng trước khi đi ngủ',
      C: 'Tăng độ sáng màn hình vào ban đêm',
      D: 'Chỉ ngủ 1 tiếng mỗi đêm',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: xem màn hình sáng làm tỉnh ngủ (めが さめて しまいます).', en: 'False: bright screens wake you up.' },
      B: { vi: 'Chính xác! ねる 1じかん まえから スマホを みない ように する ことが たいせつです.', en: 'Correct! Try not to look at your phone from 1 hour before bed.' },
      C: { vi: 'Trái ngược với ý bài đọc.', en: 'Opposite of the passage.' },
      D: { vi: 'Hiểu nhầm mốc "1 tiếng trước khi ngủ".', en: 'Misread "1 hour before bed".' },
    },
  },
  {
    id: 413,
    section: 'READING',
    topicTag: 'n3_read_city_survey',
    readingPassage:
      'この まちは こうつうが べんりだし、みせも おおいので わかい ひとに にんきが あります。\nしかし、やちんが たかい せいで、かぞくで すむ ひとが すこしずつ へって いる そうです。',
    questionText: {
      vi: 'Tại sao số gia đình sống ở thị trấn này đang giảm dần?',
      en: 'Why is the number of families living in this town gradually decreasing?',
    },
    options: {
      A: 'Vì giao thông rất bất tiện và không có cửa hàng',
      B: 'Vì tiền thuê nhà (やちん) đắt',
      C: 'Vì người trẻ không thích thị trấn này',
      D: 'Vì thời tiết quá lạnh',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: giao thông tiện lợi và nhiều cửa hàng.', en: 'False: transit is convenient and shops are plentiful.' },
      B: { vi: 'Chính xác! やちんが たかい せいで、かぞくで すむ ひとが すこしずつ へって いる.', en: 'Correct! Because rent (やちん) is high.' },
      C: { vi: 'Sai: rất được người trẻ ưa chuộng (わかい ひとに にんき).', en: 'False: popular with young people.' },
      D: { vi: 'Không nhắc đến thời tiết.', en: 'Weather not mentioned.' },
    },
  },
  {
    id: 414,
    section: 'READING',
    topicTag: 'n3_read_language_tip',
    readingPassage:
      'がいこくごを べんきょうする とき、まちがえる ことを こわがって はなさない ひとが います。\nでも、だれでも はじめは まちがえる ものです。たくさん まちがえる たびに、すこしずつ じょうずに なる はずです。',
    questionText: {
      vi: 'Thông điệp chính tác giả muốn gửi tới người học ngoại ngữ là gì?',
      en: 'What is the writer’s main message to language learners?',
    },
    options: {
      A: 'Tuyệt đối không được nói cho đến khi không còn mắc lỗi nào',
      B: 'Đừng sợ sai — mỗi lần mắc lỗi là một lần bạn dần tiến bộ hơn',
      C: 'Chỉ người có năng khiếu mới học được ngoại ngữ',
      D: 'Học ngữ pháp không cần luyện nói',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Trái ngược với thông điệp bài viết.', en: 'Opposite of the writer’s view.' },
      B: { vi: 'Chính xác! たくさん まちがえる たびに、すこしずつ じょうずに なる はずです.', en: 'Correct! Every time you make mistakes, you gradually improve.' },
      C: { vi: 'Không nhắc tới năng khiếu.', en: 'Talent not mentioned.' },
      D: { vi: 'Không nói bỏ qua luyện nói.', en: 'Speaking is encouraged.' },
    },
  },
  {
    id: 415,
    section: 'READING',
    topicTag: 'n3_read_shop_apology',
    readingPassage:
      '【おわび】\nほんじつ、きかいの こしょうの ため、コーヒーの はんばいを ちゅうし して おります。\nなお、こうちゃや ジュースは ふつうどおり ごちゅうもん いただけます。ごめいわくを おかけして もうしわけ ございません。',
    questionText: {
      vi: 'Đọc thông báo xin lỗi tại quán. Hôm nay khách vẫn có thể gọi đồ uống nào?',
      en: 'Read the café apology notice. What can customers still order today?',
    },
    options: {
      A: 'Cà phê nóng và cà phê đá',
      B: 'Trà đen và nước ép trái cây (chỉ tạm ngưng cà phê do hỏng máy)',
      C: 'Quán đóng cửa hoàn toàn hôm nay',
      D: 'Chỉ bán bánh mì',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: コーヒーの はんばいを ちゅうし = tạm ngưng bán cà phê.', en: 'False: coffee sales are suspended.' },
      B: { vi: 'Chính xác! こうちゃや ジュースは ふつうどおり ごちゅうもん いただけます.', en: 'Correct! Black tea and juice can be ordered as usual.' },
      C: { vi: 'Sai: quán vẫn mở bán trà và nước ép.', en: 'False: café is still open for tea/juice.' },
      D: { vi: 'Không nhắc tới bánh mì.', en: 'Bread not mentioned.' },
    },
  },

  // ==================== SECTION 4: N3 LISTENING (5) ====================
  {
    id: 416,
    section: 'LISTENING',
    topicTag: 'n3_listen_habit',
    mediaAudioUrl: 'けんこうの ために、まいあさ 30ぷん ジョギングを する ことに しています。あめの ひ だけは いえで ストレッチを します。',
    questionText: {
      vi: 'Nghe audio N3: Vào ngày trời mưa, người nói tập gì?',
      en: 'Listen (N3): On rainy days, what does the speaker do?',
    },
    options: {
      A: 'Vẫn chạy bộ 30 phút ngoài trời',
      B: 'Tập giãn cơ (stretch) ở nhà thay vì chạy bộ',
      C: 'Nghỉ hẳn không tập gì cả',
      D: 'Đi bơi ở phòng gym',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: あめの ひ だけは (riêng ngày mưa thì...).', en: 'False: rainy days are an exception.' },
      B: { vi: 'Chính xác! あめの ひ だけは いえで ストレッチを します.', en: 'Correct! Does stretching at home on rainy days.' },
      C: { vi: 'Sai: vẫn tập stretch ở nhà.', en: 'False: still stretches at home.' },
      D: { vi: 'Không nhắc tới bơi hay gym.', en: 'Gym/swimming not mentioned.' },
    },
  },
  {
    id: 417,
    section: 'LISTENING',
    topicTag: 'n3_listen_clarification',
    mediaAudioUrl: 'この しごとが きらいな わけでは ないんですが、じぶんの じかんが ぜんぜん とれなくて こまって いるんです。',
    questionText: {
      vi: 'Nghe audio N3: Vấn đề thực sự khiến người nói băn khoăn là gì?',
      en: 'Listen (N3): What is actually troubling the speaker?',
    },
    options: {
      A: 'Rất ghét công việc hiện tại',
      B: 'Không hẳn là ghét công việc, nhưng không có chút thời gian riêng tư nào',
      C: 'Lương quá thấp',
      D: 'Không hòa hợp với đồng nghiệp',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: きらいな わけでは ない = không hẳn là ghét.', en: 'False: explicitly says not that they hate it.' },
      B: { vi: 'Chính xác! じぶんの じかんが ぜんぜん とれなくて こまって いる (khó xử vì hoàn toàn không có thời gian cho bản thân).', en: 'Correct! Has no personal time at all.' },
      C: { vi: 'Không nhắc tới lương.', en: 'Salary not mentioned.' },
      D: { vi: 'Không nhắc tới đồng nghiệp.', en: 'Coworkers not mentioned.' },
    },
  },
  {
    id: 418,
    section: 'LISTENING',
    topicTag: 'n3_listen_hazu',
    mediaAudioUrl: 'たなかさんは 20ぷん まえに かいしゃを でたから、そろそろ えきに つく はずですよ。',
    questionText: {
      vi: 'Nghe audio N3: Người nói suy đoán anh Tanaka hiện đang như thế nào?',
      en: 'Listen (N3): What does the speaker deduce about Tanaka?',
    },
    options: {
      A: 'Anh Tanaka vẫn chưa rời khỏi công ty',
      B: 'Vì đã rời công ty 20 phút trước nên chắc chắn sắp đến ga rồi',
      C: 'Anh Tanaka đã hủy cuộc hẹn hôm nay',
      D: 'Anh Tanaka đi nhầm tàu',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: đã rời công ty 20 phút trước (20ぷん まえに でた).', en: 'False: left 20 minutes ago.' },
      B: { vi: 'Chính xác! そろそろ えきに つく はずですよ = chắc chắn sắp tới ga rồi.', en: 'Correct! Must be arriving at the station any minute now.' },
      C: { vi: 'Không nhắc tới hủy hẹn.', en: 'Cancellation not mentioned.' },
      D: { vi: 'Không nói đi nhầm tàu.', en: 'Wrong train not mentioned.' },
    },
  },
  {
    id: 419,
    section: 'LISTENING',
    topicTag: 'n3_listen_ppanashi',
    mediaAudioUrl: 'あ、エアコンを つけっぱなしに して うちを でて しまったかも しれません。ちょっと もどって 確認して きます。',
    questionText: {
      vi: 'Nghe audio N3: Tại sao người nói định quay lại nhà một lát?',
      en: 'Listen (N3): Why is the speaker going back home briefly?',
    },
    options: {
      A: 'Vì quên mang ví tiền',
      B: 'Vì sợ có lẽ đã để nguyên điều hòa bật mà không tắt trước khi ra khỏi nhà',
      C: 'Vì trời đột nhiên đổ mưa',
      D: 'Vì có bưu phẩm giao tới',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Không nhắc đến ví tiền.', en: 'Wallet not mentioned.' },
      B: { vi: 'Chính xác! エアコンを つけっぱなしに して でて しまったかも しれません (có lẽ đã để nguyên điều hòa bật).', en: 'Correct! Might have left the AC running.' },
      C: { vi: 'Không nhắc đến mưa.', en: 'Rain not mentioned.' },
      D: { vi: 'Không nhắc đến bưu phẩm.', en: 'Delivery not mentioned.' },
    },
  },
  {
    id: 420,
    section: 'LISTENING',
    topicTag: 'n3_listen_thanks',
    mediaAudioUrl: 'さとうさんが まいしゅう しりょうを チェックして くれた おかげで、プレゼンが ぶじに おわりました。ほんとうに ありがとうございました。',
    questionText: {
      vi: 'Nghe audio N3: Nhờ anh Sato giúp việc gì mà bài thuyết trình kết thúc tốt đẹp?',
      en: 'Listen (N3): Thanks to what help from Sato did the presentation go smoothly?',
    },
    options: {
      A: 'Anh Sato đã thuyết trình thay toàn bộ',
      B: 'Anh Sato đã kiểm tra tài liệu giúp mỗi tuần',
      C: 'Anh Sato đã đặt phòng hội nghị',
      D: 'Anh Sato đã mua máy chiếu mới',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: Sato kiểm tra tài liệu giúp (しりょうを チェックして くれた).', en: 'False: Sato checked the materials.' },
      B: { vi: 'Chính xác! まいしゅう しりょうを チェックして くれた おかげで = nhờ kiểm tra tài liệu hàng tuần.', en: 'Correct! Checked the presentation materials every week.' },
      C: { vi: 'Không nhắc đến đặt phòng.', en: 'Room booking not mentioned.' },
      D: { vi: 'Không nhắc đến máy chiếu.', en: 'Projector not mentioned.' },
    },
  },
];
