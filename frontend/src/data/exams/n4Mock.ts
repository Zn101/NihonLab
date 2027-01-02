import { MockExamQuestion } from '../../types/domain';

export const N4_MOCK_EXAM_20: MockExamQuestion[] = [
  // ==================== SECTION 1: N4 VOCAB & KANJI (5) ====================
  {
    id: 301,
    section: 'VOCAB_KANJI',
    topicTag: 'n4_kanji_unten',
    questionText: {
      vi: '【N4】ちちは くるまの 「運転」が じょうずです。— Cách đọc đúng của 「運転」 là:',
      en: '【N4】ちちは くるまの 「運転」が じょうずです. — What is the reading of 「運転」?',
    },
    options: { A: 'うんどう', B: 'うんてん', C: 'あんない', D: 'じゅんび' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'うんどう là 運動 (vận động / tập thể dục).', en: 'うんどう is 運動 (exercise).' },
      B: { vi: 'Chính xác! 運転 (VẬN CHUYỂN — lái xe) đọc là うんてん.', en: 'Correct! 運転 (driving) is うんてん.' },
      C: { vi: 'あんない là 案内 (hướng dẫn).', en: 'あんない is 案内 (guidance).' },
      D: { vi: 'じゅんび là 準備 (chuẩn bị).', en: 'じゅんび is 準備 (preparation).' },
    },
  },
  {
    id: 302,
    section: 'VOCAB_KANJI',
    topicTag: 'n4_kanji_keiken',
    questionText: {
      vi: '【N4】にほん で はたらいた 「経験」が あります。— Cách đọc đúng của 「経験」 là:',
      en: '【N4】にほん で はたらいた 「経験」が あります. — What is the reading of 「経験」?',
    },
    options: { A: 'けいかく', B: 'けいさつ', C: 'けいけん', D: 'けんきゅう' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'けいかく là 計画 (kế hoạch).', en: 'けいかく is 計画 (plan).' },
      B: { vi: 'けいさつ là 警察 (cảnh sát).', en: 'けいさつ is 警察 (police).' },
      C: { vi: 'Chính xác! 経験 (KINH NGHIỆM) đọc là けいけん.', en: 'Correct! 経験 (experience) is けいけん.' },
      D: { vi: 'けんきゅう là 研究 (nghiên cứu).', en: 'けんきゅう is 研究 (research).' },
    },
  },
  {
    id: 303,
    section: 'VOCAB_KANJI',
    topicTag: 'n4_kanji_tsugou',
    questionText: {
      vi: '【N4】あしたは ちょっと 「都合」が わるいです。— Cách đọc đúng của 「都合」 là:',
      en: '【N4】あしたは ちょっと 「都合」が わるいです. — How is 「都合」 read?',
    },
    options: { A: 'つごう', B: 'とごう', C: 'ばあい', D: 'りゆう' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! 都合 (ĐÔ HỢP — sự thuận tiện/lịch trình) đọc là つごう.', en: 'Correct! 都合 (convenience / schedule) is つごう.' },
      B: { vi: 'とごう là cách đọc sai.', en: 'とごう is incorrect.' },
      C: { vi: 'ばあい là 場合 (trường hợp).', en: 'ばあい is 場合 (case).' },
      D: { vi: 'りゆう là 理由 (lý do).', en: 'りゆう is 理由 (reason).' },
    },
  },
  {
    id: 304,
    section: 'VOCAB_KANJI',
    topicTag: 'n4_vocab_mitsukaru',
    questionText: {
      vi: '【N4】なくした かぎが やっと （ ＿＿＿＿ ）。(Chiếc chìa khóa bị mất cuối cùng cũng đã được tìm thấy)',
      en: '【N4】なくした かぎが やっと （ ＿＿＿＿ ）. (The lost key was finally found)',
    },
    options: { A: 'みつけました', B: 'みつかりました', C: 'なおしました', D: 'きめました' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'みつけました là tha động từ (dùng を: かぎを みつけました), ở đây chủ ngữ là かぎが.', en: 'みつけました is transitive (takes を), whereas かぎが needs an intransitive verb.' },
      B: { vi: 'Chính xác! みつかります (tự động từ — được tìm thấy) đi với trợ từ が.', en: 'Correct! みつかります (intransitive: be found) pairs with が.' },
      C: { vi: 'なおしました = đã sửa chữa.', en: 'なおしました = repaired.' },
      D: { vi: 'きめました = đã quyết định.', en: 'きめました = decided.' },
    },
  },
  {
    id: 305,
    section: 'VOCAB_KANJI',
    topicTag: 'n4_vocab_sorosoro',
    questionText: {
      vi: '【N4】もう 10時ですね。（ ＿＿＿＿ ）しつれい します。(Đã 10 giờ rồi nhỉ. Đã đến lúc tôi xin phép về ạ)',
      en: '【N4】もう 10時ですね。（ ＿＿＿＿ ）しつれい します. (It is already 10. It is about time I take my leave)',
    },
    options: { A: 'そろそろ', B: 'なかなか', C: 'ぜんぜん', D: 'かならず' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! そろそろ = sắp sửa / đã đến lúc (câu cửa miệng lịch sự khi xin phép về).', en: 'Correct! そろそろ = soon / about time.' },
      B: { vi: 'なかなか đi với phủ định mang nghĩa "mãi mà không".', en: 'なかなか + neg = not easily.' },
      C: { vi: 'ぜんぜん đi với phủ định = hoàn toàn không.', en: 'ぜんぜん + neg = not at all.' },
      D: { vi: 'かならず = nhất định.', en: 'かならず = definitely.' },
    },
  },

  // ==================== SECTION 2: N4 GRAMMAR & ★ STAR ORDERING (5) ====================
  {
    id: 306,
    section: 'GRAMMAR',
    topicTag: 'n4_keigo_usage',
    questionText: {
      vi: '【N4】しゃちょうは さきほど かいぎしつへ （ ＿＿＿＿ ）。(Giám đốc vừa mới đi sang phòng họp rồi ạ)',
      en: '【N4】しゃちょうは さきほど かいぎしつへ （ ＿＿＿＿ ）. (The president just went to the meeting room)',
    },
    options: { A: 'まいりました', B: 'いらっしゃいました', C: 'いたしました', D: 'いただきました' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'まいりました là Khiêm nhường ngữ (chỉ dùng cho bản thân).', en: 'まいりました is Humble (self only).' },
      B: { vi: 'Chính xác! いらっしゃいました là Tôn kính ngữ của 行きました dành cho giám đốc.', en: 'Correct! いらっしゃいました is the Honorific past of 行きました.' },
      C: { vi: 'いたしました là Khiêm nhường ngữ của しました.', en: 'いたしました is Humble for しました.' },
      D: { vi: 'いただきました là Khiêm nhường ngữ của もらいました / たべました.', en: 'いただきました is Humble for receive/eat.' },
    },
  },
  {
    id: 307,
    section: 'GRAMMAR',
    topicTag: 'n4_star_nagara',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ N4】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nちちは ＿＿ ＿＿ ★ ＿＿ よみます。',
      en: '【N4 ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nちちは ＿＿ ＿＿ ★ ＿＿ よみます。',
    },
    options: { A: 'のみながら', B: 'コーヒーを', C: 'まいあさ', D: 'しんぶんを' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! Câu chuẩn: ちちは [まいあさ] [コーヒーを] [★ のみながら] [しんぶんを] よみます。(Sáng nào bố tôi cũng vừa uống cà phê vừa đọc báo).', en: 'Correct! ちちは [まいあさ] [コーヒーを] [★ のみながら] [しんぶんを] よみます.' },
      B: { vi: 'コーヒーを đứng ở vị trí 2 ngay trước のみながら.', en: 'コーヒーを goes in slot 2 right before のみながら.' },
      C: { vi: 'まいあさ đứng ở vị trí 1.', en: 'まいあさ goes in slot 1.' },
      D: { vi: 'しんぶんを đứng ở vị trí 4 ngay trước よみます.', en: 'しんぶんを goes in slot 4 right before よみます.' },
    },
  },
  {
    id: 308,
    section: 'GRAMMAR',
    topicTag: 'n4_star_passive',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ N4】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nきのう ＿＿ ＿＿ ★ ＿＿ ふまれました。',
      en: '【N4 ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nきのう ＿＿ ＿＿ ★ ＿＿ ふまれました。',
    },
    options: { A: 'でんしゃで', B: 'ひとに', C: 'しらない', D: 'あしを' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'でんしゃで đứng ở vị trí 1 (địa điểm xảy ra hành động).', en: 'でんしゃで is slot 1.' },
      B: { vi: 'Chính xác! Câu chuẩn: きのう [でんしゃで] [しらない] [★ ひとに] [あしを] ふまれました。(Hôm qua trên tàu điện tôi bị người lạ giẫm lên chân).', en: 'Correct! きのう [でんしゃで] [しらない] [★ ひとに] [あしを] ふまれました.' },
      C: { vi: 'しらない bổ nghĩa ngay trước ひとに → vị trí 2.', en: 'しらない modifies ひとに → slot 2.' },
      D: { vi: 'あしを đứng ở vị trí 4 ngay trước ふまれました.', en: 'あしを goes in slot 4 right before ふまれました.' },
    },
  },
  {
    id: 309,
    section: 'GRAMMAR',
    topicTag: 'n4_star_youni_naru',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ N4】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nさいきん ＿＿ ＿＿ ★ ＿＿ ように なりました。',
      en: '【N4 ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nさいきん ＿＿ ＿＿ ★ ＿＿ ように なりました。',
    },
    options: { A: 'じしょを', B: 'かんじが', C: 'よめる', D: 'つかわないで' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'じしょを đứng ở vị trí 1 ngay trước つかわないで.', en: 'じしょを is slot 1 right before つかわないで.' },
      B: { vi: 'Chính xác! Câu chuẩn: さいきん [じしょを] [つかわないで] [★ かんじが] [よめる] ように なりました。(Gần đây tôi đã có thể đọc Kanji mà không cần tra từ điển).', en: 'Correct! さいきん [じしょを] [つかわないで] [★ かんじが] [よめる] ように なりました.' },
      C: { vi: 'よめる đứng ở vị trí 4 ngay trước ように なりました.', en: 'よめる is slot 4 right before ように なりました.' },
      D: { vi: 'つかわないで đứng ở vị trí 2.', en: 'つかわないで is slot 2.' },
    },
  },
  {
    id: 310,
    section: 'GRAMMAR',
    topicTag: 'n4_noni_contrast',
    questionText: {
      vi: '【N4】やくそく した（ ＿＿＿ ）、かれは きませんでした。(Dù đã hẹn rồi mà anh ấy lại không đến)',
      en: '【N4】やくそく した（ ＿＿＿ ）、かれは きませんでした. (Even though we promised, he didn’t come)',
    },
    options: { A: 'ので', B: 'のに', C: 'なら', D: 'ため' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'ので = vì (chỉ nguyên nhân), sai nghĩa trái ngược.', en: 'ので = because, wrong contrast.' },
      B: { vi: 'Chính xác! のに = mặc dù ~ thế mà lại... (mang sắc thái bất ngờ / thất vọng).', en: 'Correct! のに = even though (with surprise/disappointment).' },
      C: { vi: 'なら = nếu là...', en: 'なら = if.' },
      D: { vi: 'ため = để / vì.', en: 'ため = for / because of.' },
    },
  },

  // ==================== SECTION 3: N4 READING (5) ====================
  {
    id: 311,
    section: 'READING',
    topicTag: 'n4_read_train_delay',
    readingPassage:
      '【でんしゃの おしらせ】\nたいふうの ため、さくら線（せん）は いま うんてんを とめて います。\nごご 2時ごろ うんてんを はじめる よていですが、てんきに よって おそく なる ことも あります。',
    questionText: {
      vi: 'Đọc thông báo tuyến tàu Sakura. Câu nào ĐÚNG?',
      en: 'Read the Sakura Line notice. Which statement is TRUE?',
    },
    options: {
      A: 'Tàu Sakura đang chạy bình thường',
      B: 'Tàu đang tạm dừng do bão, dự kiến chạy lại khoảng 2h chiều nhưng có thể muộn hơn tùy thời tiết',
      C: 'Tàu chắc chắn chạy lại đúng 2h chiều không thay đổi',
      D: 'Tàu bị hủy toàn bộ ngày mai',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: いま うんてんを とめて います = hiện đang tạm dừng chạy.', en: 'False: service is currently suspended.' },
      B: { vi: 'Chính xác! たいふうの ため (vì bão) + ごご 2時ごろ よてい (dự kiến 2h chiều) + おそく なる ことも あります (có thể muộn hơn).', en: 'Correct! Stopped due to typhoon, planned 2 PM restart, may be later depending on weather.' },
      C: { vi: 'Sai: có thể muộn hơn tùy thời tiết (てんきに よって).', en: 'False: may be delayed depending on weather.' },
      D: { vi: 'Không nhắc đến ngày mai.', en: 'Tomorrow is not mentioned.' },
    },
  },
  {
    id: 312,
    section: 'READING',
    topicTag: 'n4_read_email_reschedule',
    readingPassage:
      'さとう様\nいつも おせわに なって おります。ABC社の リンです。\nあしたの うちあわせですが、きゅうな しゅっちょうが はいって しまいました。\nらいしゅうの かようびに へんこう させて いただけませんか。\nよろしく おねがい いたします。',
    questionText: {
      vi: 'Linh viết email cho Sato nhằm mục đích gì?',
      en: 'Why did Linh send this email to Sato?',
    },
    options: {
      A: 'Hủy bỏ vĩnh viễn hợp đồng với công ty Sato',
      B: 'Xin dời buổi họp ngày mai sang thứ Ba tuần sau vì có chuyến công tác đột xuất',
      C: 'Mời Sato đi ăn tối vào thứ Ba tuần sau',
      D: 'Xác nhận cuộc họp ngày mai diễn ra đúng giờ',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: chỉ xin đổi lịch họp (うちあわせ).', en: 'False: only rescheduling a meeting.' },
      B: { vi: 'Chính xác! きゅうな しゅっちょうが はいって しまいました (có công tác đột xuất) + らいしゅうの かようびに へんこう させて いただけませんか (xin phép đổi sang thứ Ba tuần sau).', en: 'Correct! Sudden business trip; asks to reschedule tomorrow’s meeting to next Tuesday.' },
      C: { vi: 'Không nhắc đến ăn tối.', en: 'Dinner is not mentioned.' },
      D: { vi: 'Sai: xin đổi lịch.', en: 'False: requesting a change.' },
    },
  },
  {
    id: 313,
    section: 'READING',
    topicTag: 'n4_read_habit_essay',
    readingPassage:
      'わたしは 3か月 まえから、エレベーターを つかわないで かいだんで あがる ように しています。\nさいしょは つかれましたが、さいきんは 3がいまで やすまないで あがれる ように なりました。\nこれからも つづけようと おもっています。',
    questionText: {
      vi: 'Sự thay đổi nào đã xảy ra với người viết sau 3 tháng?',
      en: 'What change has happened to the writer after 3 months?',
    },
    options: {
      A: 'Người viết thấy mệt hơn và quay lại dùng thang máy',
      B: 'Người viết đã có thể leo lên tầng 3 mà không cần nghỉ và định tiếp tục duy trì',
      C: 'Thang máy tòa nhà bị hỏng suốt 3 tháng',
      D: 'Người viết chuyển nhà xuống tầng 1',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: これからも つづけようと おもっています (dự định sẽ tiếp tục).', en: 'False: plans to continue.' },
      B: { vi: 'Chính xác! 3がいまで やすまないで あがれる ように なりました + つづけようと おもっています.', en: 'Correct! Became able to climb to the 3rd floor without resting and intends to keep going.' },
      C: { vi: 'Sai: tự chủ động tập thói quen (ように しています).', en: 'False: intentional personal habit.' },
      D: { vi: 'Không nhắc tới chuyển nhà.', en: 'Moving is not mentioned.' },
    },
  },
  {
    id: 314,
    section: 'READING',
    topicTag: 'n4_read_library_rule',
    readingPassage:
      '【ほんを かえす ときの ちゅうい】\nとしょかんが しまっている ときは、いりぐちの よこに ある「へんきゃく ボックス」に いれて ください。\nただし、CDや DVDは こわれやすいので、かならず カウンターで かえして ください。',
    questionText: {
      vi: 'Khi thư viện đã đóng cửa, món đồ nào KHÔNG ĐƯỢC bỏ vào hộp trả sách (返却ボックス)?',
      en: 'When the library is closed, what must NOT be placed in the return box?',
    },
    options: {
      A: 'Sách giấy thông thường',
      B: 'Đĩa CD và DVD (vì dễ vỡ, phải trả trực tiếp ở quầy)',
      C: 'Tạp chí cũ',
      D: 'Không được bỏ bất kỳ thứ gì vào hộp',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sách giấy bỏ vào hộp được.', en: 'Regular books can go in the box.' },
      B: { vi: 'Chính xác! CDや DVDは こわれやすいので、かならず カウンターで かえして ください.', en: 'Correct! CDs & DVDs are fragile and must be returned at the counter.' },
      C: { vi: 'Không cấm tạp chí.', en: 'Magazines not restricted.' },
      D: { vi: 'Sai: hộp dùng để trả sách khi thư viện đóng cửa.', en: 'False: the box is for returning books after hours.' },
    },
  },
  {
    id: 315,
    section: 'READING',
    topicTag: 'n4_read_gift_story',
    readingPassage:
      'きのう、ともだちの たんじょうびに わたしが やいた ケーキを あげました。\n「すごく おいしい！」と よろこんで くれたので、つくって よかったと おもいました。\nつぎは クッキーも つくって みたいです。',
    questionText: {
      vi: 'Đọc đoạn văn trên. Câu nào ĐÚNG?',
      en: 'Read the passage above. Which statement is TRUE?',
    },
    options: {
      A: 'Người viết mua bánh ở tiệm tặng bạn',
      B: 'Người viết tự nướng bánh tặng bạn, bạn rất vui, và lần tới muốn thử làm bánh quy',
      C: 'Bạn của người viết tự nướng bánh tặng người viết',
      D: 'Chiếc bánh bị nướng hỏng nên không tặng được',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: わたしが やいた ケーキ = bánh do tôi tự nướng.', en: 'False: baked the cake themselves.' },
      B: { vi: 'Chính xác! わたしが やいた ケーキを あげました + よろこんで くれた + クッキーも つくって みたいです.', en: 'Correct! Baked cake for friend, friend loved it, wants to try cookies next.' },
      C: { vi: 'Sai chiều cho-nhận: あげました = tôi tặng bạn.', en: 'False: writer gave to friend (あげました).' },
      D: { vi: 'Sai: bạn khen rất ngon (すごく おいしい!).', en: 'False: friend said it was delicious.' },
    },
  },

  // ==================== SECTION 4: N4 LISTENING (5) ====================
  {
    id: 316,
    section: 'LISTENING',
    topicTag: 'n4_listen_prep',
    mediaAudioUrl: 'あした 10時から かいぎが あるので、きょうの うちに しりょうを 20ぶ コピーして おいて ください。',
    questionText: {
      vi: 'Nghe audio N4: Cấp trên nhờ làm sẵn việc gì trong ngày hôm nay?',
      en: 'Listen (N4): What does the manager ask to prepare today?',
    },
    options: {
      A: 'Gửi email hủy cuộc họp 10h ngày mai',
      B: 'Photo sẵn 20 bản tài liệu ngay trong hôm nay',
      C: 'Đặt 20 suất cơm trưa cho ngày mai',
      D: 'Dọn dẹp phòng họp vào ngày mai',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: cuộc họp vẫn diễn ra lúc 10h ngày mai.', en: 'False: meeting is still on.' },
      B: { vi: 'Chính xác! きょうの うちに しりょうを 20ぶ コピーして おいて ください.', en: 'Correct! Make 20 copies of the handout before today ends.' },
      C: { vi: 'Không nhắc đến cơm trưa.', en: 'Lunch not mentioned.' },
      D: { vi: 'Không nhắc đến dọn phòng.', en: 'Cleaning not mentioned.' },
    },
  },
  {
    id: 317,
    section: 'LISTENING',
    topicTag: 'n4_listen_regret',
    mediaAudioUrl: 'せっかく りょこうに いったのに、3にちかん ずっと あめが ふって しまいました。',
    questionText: {
      vi: 'Nghe audio N4: Chuyện gì đã xảy ra trong chuyến du lịch?',
      en: 'Listen (N4): What happened during the trip?',
    },
    options: {
      A: 'Trời nắng đẹp suốt 3 ngày',
      B: 'Dù cất công đi du lịch nhưng trời lại mưa suốt 3 ngày liền',
      C: 'Chuyến du lịch kéo dài 3 tuần',
      D: 'Người nói bị lỡ chuyến tàu',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: あめが ふって しまいました (lỡ mưa mất).', en: 'False: it rained.' },
      B: { vi: 'Chính xác! せっかく...のに (dù cất công mà lại) + 3にちかん ずっと あめが ふって しまいました.', en: 'Correct! Despite going to the trouble of traveling, it rained all 3 days.' },
      C: { vi: 'Sai: 3にちかん là 3 ngày, không phải 3 tuần.', en: 'False: 3 days, not 3 weeks.' },
      D: { vi: 'Không nhắc đến tàu.', en: 'Train not mentioned.' },
    },
  },
  {
    id: 318,
    section: 'LISTENING',
    topicTag: 'n4_listen_permission',
    mediaAudioUrl: 'すみません、あたまが いたいので、きょうは 3時に かえらせて いただけませんか。はい、おだいじに。',
    questionText: {
      vi: 'Nghe audio N4: Người nhân viên xin phép điều gì và kết quả ra sao?',
      en: 'Listen (N4): What did the employee ask for, and what was the response?',
    },
    options: {
      A: 'Xin đi muộn lúc 3 giờ và bị từ chối',
      B: 'Xin phép về sớm lúc 3 giờ vì đau đầu và được đồng ý',
      C: 'Xin nghỉ cả tuần sau',
      D: 'Xin đổi ca làm sang buổi tối',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: かえらせて = xin cho về, và được đồng ý (はい、おだいじに).', en: 'False: asked to leave early and was approved.' },
      B: { vi: 'Chính xác! あたまが いたいので (vì đau đầu)、3時に かえらせて いただけませんか (xin cho về lúc 3h) → はい、おだいじに (Vâng, giữ gìn sức khỏe nhé).', en: 'Correct! Asked to leave at 3 due to headache; manager agreed ("Take care").' },
      C: { vi: 'Không nhắc tới tuần sau.', en: 'Next week not mentioned.' },
      D: { vi: 'Không nhắc tới ca tối.', en: 'Night shift not mentioned.' },
    },
  },
  {
    id: 319,
    section: 'LISTENING',
    topicTag: 'n4_listen_conditional',
    mediaAudioUrl: 'この ボタンを おせば、にほんごから えいごに かわりますよ。やって みて ください。',
    questionText: {
      vi: 'Nghe audio N4: Nếu bấm nút này thì điều gì sẽ xảy ra?',
      en: 'Listen (N4): What happens if you press this button?',
    },
    options: {
      A: 'Máy sẽ tắt nguồn ngay lập tức',
      B: 'Ngôn ngữ sẽ chuyển từ tiếng Nhật sang tiếng Anh',
      C: 'Âm lượng sẽ tăng lên tối đa',
      D: 'Màn hình sẽ in ra giấy',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Không nói về tắt nguồn.', en: 'Power off not mentioned.' },
      B: { vi: 'Chính xác! この ボタンを おせば (nếu bấm nút này)、にほんごから えいごに かわります (chuyển từ tiếng Nhật sang tiếng Anh).', en: 'Correct! Pressing this button switches Japanese to English.' },
      C: { vi: 'Không nói về âm lượng.', en: 'Volume not mentioned.' },
      D: { vi: 'Không nói về in ấn.', en: 'Printing not mentioned.' },
    },
  },
  {
    id: 320,
    section: 'LISTENING',
    topicTag: 'n4_listen_plan',
    mediaAudioUrl: 'ことしの なつやすみは、アルバイトで おかねを ためて、ほっかいどうへ いこうと おもっています。',
    questionText: {
      vi: 'Nghe audio N4: Người nói dự định làm gì vào kỳ nghỉ hè năm nay?',
      en: 'Listen (N4): What does the speaker plan to do this summer vacation?',
    },
    options: {
      A: 'Nghỉ làm thêm để ở nhà học bài',
      B: 'Đi làm thêm tiết kiệm tiền để đi du lịch Hokkaido',
      C: 'Về quê thăm ông bà ở Osaka',
      D: 'Mua một chiếc xe đạp mới',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: đi làm thêm (アルバイトで おかねを ためて).', en: 'False: working part-time to save money.' },
      B: { vi: 'Chính xác! アルバイトで おかねを ためて (làm thêm tích tiền)、ほっかいどうへ いこうと おもっています (dự định đi Hokkaido).', en: 'Correct! Save money from a part-time job and go to Hokkaido.' },
      C: { vi: 'Sai địa điểm (Hokkaido, không phải Osaka).', en: 'Wrong place (Hokkaido).' },
      D: { vi: 'Không nhắc đến xe đạp.', en: 'Bicycle not mentioned.' },
    },
  },
];
