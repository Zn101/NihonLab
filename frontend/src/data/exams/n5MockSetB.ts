import { MockExamQuestion } from '../../types/domain';

export const N5_MOCK_EXAM_SET_B: MockExamQuestion[] = [
  // ==================== SECTION 1: VOCAB & KANJI (5) ====================
  {
    id: 201,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_tenki',
    questionText: {
      vi: 'きょうは 「天気」が いいですね。— Cách đọc đúng của 「天気」 là:',
      en: 'きょうは 「天気」が いいですね. — What is the reading of 「天気」?',
    },
    options: { A: 'でんき', B: 'げんき', C: 'てんき', D: 'びょうき' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'でんき là 電気 (điện / đèn điện).', en: 'でんき is 電気 (electricity / light).' },
      B: { vi: 'げんき là 元気 (khỏe mạnh).', en: 'げんき is 元気 (healthy / energetic).' },
      C: { vi: 'Chính xác! 天気 (THIÊN KHÍ — thời tiết) đọc là てんき.', en: 'Correct! 天気 (weather) is てんき.' },
      D: { vi: 'びょうき là 病気 (bệnh tật).', en: 'びょうき is 病気 (illness).' },
    },
  },
  {
    id: 202,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_yasumi',
    questionText: {
      vi: 'あしたは がっこうが 「休み」です。— Cách đọc đúng của 「休み」 là:',
      en: 'あしたは がっこうが 「休み」です. — What is the reading of 「休み」?',
    },
    options: { A: 'やすみ', B: 'のみ', C: 'よみ', D: 'あそび' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! 休み (HƯU — ngày nghỉ) đọc là やすみ.', en: 'Correct! 休み (holiday / rest) is やすみ.' },
      B: { vi: 'のみ là gốc của 飲みます (uống).', en: 'のみ is from 飲みます (drink).' },
      C: { vi: 'よみ là gốc của 読みます (đọc).', en: 'よみ is from 読みます (read).' },
      D: { vi: 'あそび là 遊び (chơi).', en: 'あそび is 遊び (play).' },
    },
  },
  {
    id: 203,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_higashi',
    questionText: {
      vi: 'えきの 「東口」で あいましょう。— Cách đọc đúng của 「東口」 là:',
      en: 'えきの 「東口」で あいましょう. — How is 「東口」 read?',
    },
    options: { A: 'にしぐち', B: 'きたぐち', C: 'みなみぐち', D: 'ひがしぐち' },
    correctOption: 'D',
    explanations: {
      A: { vi: 'にしぐち là 西口 (Cửa Tây).', en: 'にしぐち is 西口 (West exit).' },
      B: { vi: 'きたぐち là 北口 (Cửa Bắc).', en: 'きたぐち is 北口 (North exit).' },
      C: { vi: 'みなみぐち là 南口 (Cửa Nam).', en: 'みなみぐち is 南口 (South exit).' },
      D: { vi: 'Chính xác! 東口 (ĐÔNG KHẨU — Cửa Đông) đọc là ひがしぐち.', en: 'Correct! 東口 (East exit) is ひがしぐち.' },
    },
  },
  {
    id: 204,
    section: 'VOCAB_KANJI',
    topicTag: 'vocab_tai',
    questionText: {
      vi: 'のどが かわきましたから、つめたい みずが （ ＿＿＿＿ ）。(Vì khát nên tôi muốn uống nước lạnh)',
      en: 'のどが かわきましたから、つめたい みずが （ ＿＿＿＿ ）. (I am thirsty, so I want to drink cold water)',
    },
    options: { A: 'のみたいです', B: 'たべたいです', C: 'きたいです', D: 'ねたいです' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! のみたい = muốn uống (đi với みず = nước).', en: 'Correct! のみたい = want to drink.' },
      B: { vi: 'たべたい = muốn ăn, không dùng cho nước.', en: 'たべたい = want to eat.' },
      C: { vi: 'きたい = muốn mặc / muốn đến.', en: 'きたい = want to wear / come.' },
      D: { vi: 'ねたい = muốn ngủ.', en: 'ねたい = want to sleep.' },
    },
  },
  {
    id: 205,
    section: 'VOCAB_KANJI',
    topicTag: 'vocab_shizuka',
    questionText: {
      vi: 'としょかんの なかは とても （ ＿＿＿＿ ）。(Bên trong thư viện rất yên tĩnh)',
      en: 'としょかんの なかは とても （ ＿＿＿＿ ）. (Inside the library is very quiet)',
    },
    options: { A: 'にぎやかです', B: 'しずかです', C: 'あついです', D: 'おもいです' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'にぎやか = náo nhiệt, đông vui — trái nghĩa với thư viện.', en: 'にぎやか = lively / bustling (opposite).' },
      B: { vi: 'Chính xác! しずか (tính từ な) = yên tĩnh.', en: 'Correct! しずか = quiet.' },
      C: { vi: 'あつい = nóng / dày.', en: 'あつい = hot / thick.' },
      D: { vi: 'おもい = nặng.', en: 'おもい = heavy.' },
    },
  },

  // ==================== SECTION 2: GRAMMAR & ★ STAR ORDERING (5) ====================
  {
    id: 206,
    section: 'GRAMMAR',
    topicTag: 'adj_i_past',
    questionText: {
      vi: 'きのうの テストは あまり （ ＿＿＿＿ ）。(Bài kiểm tra hôm qua không khó lắm)',
      en: 'きのうの テストは あまり （ ＿＿＿＿ ）. (Yesterday’s test was not very difficult)',
    },
    options: {
      A: 'むずかしいです',
      B: 'むずかしくなかったです',
      C: 'むずかしいじゃありませんでした',
      D: 'むずかしかったです',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'あまり phải đi với dạng PHỦ ĐỊNH và きのう là quá khứ.', en: 'あまり requires negative, and きのう requires past.' },
      B: { vi: 'Chính xác! Tính từ い quá khứ phủ định: bỏ い + くなかったです.', en: 'Correct! Past negative い-adj: drop い + くなかったです.' },
      C: { vi: 'Tính từ đuôi い KHÔNG dùng じゃありませんでした.', en: 'い-adjectives never take じゃありませんでした.' },
      D: { vi: 'むずかしかったです là khẳng định, không đi với あまり.', en: 'Affirmative cannot pair with あまり.' },
    },
  },
  {
    id: 207,
    section: 'GRAMMAR',
    topicTag: 'star_order_mae_ni',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ JLPT】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nわたしは ＿＿ ＿＿ ★ ＿＿ よみます。',
      en: '【JLPT ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nわたしは ＿＿ ＿＿ ★ ＿＿ よみます。',
    },
    options: { A: 'まえに', B: 'ねる', C: 'ほんを', D: 'まいばん' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! Câu chuẩn: わたしは [まいばん] [ねる] [★ まえに] [ほんを] よみます。(Mỗi tối trước khi ngủ tôi đọc sách).', en: 'Correct! わたしは [まいばん] [ねる] [★ まえに] [ほんを] よみます.' },
      B: { vi: 'ねる đứng ở vị trí 2 ngay trước まえに.', en: 'ねる goes in slot 2 right before まえに.' },
      C: { vi: 'ほんを đứng ở vị trí 4 ngay trước よみます.', en: 'ほんを goes in slot 4 right before よみます.' },
      D: { vi: 'まいばん đứng ở vị trí 1 (mốc thời gian chung).', en: 'まいばん goes in slot 1.' },
    },
  },
  {
    id: 208,
    section: 'GRAMMAR',
    topicTag: 'star_order_kara',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ JLPT】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nきょうは ＿＿ ＿＿ ★ ＿＿ かえります。',
      en: '【JLPT ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nきょうは ＿＿ ＿＿ ★ ＿＿ かえります。',
    },
    options: { A: 'あたまが', B: 'から', C: 'いたい', D: 'はやく' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'あたまが đứng ở vị trí 1 (あたまが いたい = đau đầu).', en: 'あたまが is slot 1.' },
      B: { vi: 'Chính xác! Câu chuẩn: きょうは [あたまが] [いたい] [★ から] [はやく] かえります。(Hôm nay vì đau đầu nên tôi về sớm).', en: 'Correct! きょうは [あたまが] [いたい] [★ から] [はやく] かえります.' },
      C: { vi: 'いたい đứng ở vị trí 2.', en: 'いたい is slot 2.' },
      D: { vi: 'はやく đứng ở vị trí 4 ngay trước かえります.', en: 'はやく is slot 4 right before かえります.' },
    },
  },
  {
    id: 209,
    section: 'GRAMMAR',
    topicTag: 'star_order_yori',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ JLPT】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nひこうきは ＿＿ ＿＿ ★ ＿＿ です。',
      en: '【JLPT ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nひこうきは ＿＿ ＿＿ ★ ＿＿ です。',
    },
    options: { A: 'より', B: 'しんかんせん', C: 'ずっと', D: 'はやい' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'より đứng ở vị trí 2 (しんかんせん より = hơn tàu Shinkansen).', en: 'より is slot 2 (than Shinkansen).' },
      B: { vi: 'しんかんせん đứng ở vị trí 1.', en: 'しんかんせん is slot 1.' },
      C: { vi: 'Chính xác! Câu chuẩn: ひこうきは [しんかんせん] [より] [★ ずっと] [はやい] です。(Máy bay nhanh hơn Shinkansen nhiều).', en: 'Correct! ひこうきは [しんかんせん] [より] [★ ずっと] [はやい] です.' },
      D: { vi: 'はやい đứng ở vị trí 4 ngay trước です.', en: 'はやい is slot 4 right before です.' },
    },
  },
  {
    id: 210,
    section: 'GRAMMAR',
    topicTag: 'tara_conditional',
    questionText: {
      vi: 'えきに （ ＿＿＿＿ ）、でんわを ください。(Khi nào đến nhà ga thì gọi điện cho tôi nhé)',
      en: 'えきに （ ＿＿＿＿ ）、でんわを ください. (When you arrive at the station, please call me)',
    },
    options: { A: 'ついたら', B: 'つきますら', C: 'つくたら', D: 'ついてら' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! Mẫu ～たら = Thể た + ら (つきます → ついた → ついたら).', en: 'Correct! ～たら = た-form + ら (ついたら).' },
      B: { vi: 'Không gắn ら sau thể ます.', en: 'Never attach ら to ます-form.' },
      C: { vi: 'Không gắn たら sau thể Từ điển.', en: 'Never attach たら to dictionary form.' },
      D: { vi: 'Phải dùng thể た (ついた) chứ không phải thể て.', en: 'Use た-form (ついた), not て-form.' },
    },
  },

  // ==================== SECTION 3: READING (5) ====================
  {
    id: 211,
    section: 'READING',
    topicTag: 'reading_bus_schedule',
    readingPassage:
      '【くうこう バス】\n1ばん： 7:00 → 7:45（くうこう）\n2ばん： 8:30 → 9:15（くうこう）\nりょうきん： おとな 1,000円 ／ こども 500円',
    questionText: {
      vi: 'Hai người lớn đi chuyến xe buýt số 2 ra sân bay hết bao nhiêu tiền và đến lúc mấy giờ?',
      en: 'Two adults take Bus #2 to the airport. What is the total fare and arrival time?',
    },
    options: {
      A: '1.000 yên, đến lúc 7:45',
      B: '2.000 yên, đến lúc 9:15',
      C: '1.500 yên, đến lúc 8:30',
      D: '2.000 yên, đến lúc 8:30',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: 1.000 yên là giá cho 1 người lớn, và 7:45 là chuyến số 1.', en: 'False: 1,000 yen is for 1 adult, and 7:45 is Bus #1.' },
      B: { vi: 'Chính xác! 2 người lớn = 2 × 1.000 = 2.000 yên; chuyến 2 đến sân bay lúc 9:15.', en: 'Correct! 2 adults = 2,000 yen; Bus #2 arrives at 9:15.' },
      C: { vi: 'Sai giá và giờ đến.', en: 'Wrong fare and arrival time.' },
      D: { vi: '8:30 là giờ khởi hành, không phải giờ đến.', en: '8:30 is departure time, not arrival.' },
    },
  },
  {
    id: 212,
    section: 'READING',
    topicTag: 'reading_coupon',
    readingPassage:
      '【さくら ラーメン】\nこの チケットを みせたら、ぎょうざが 1さら むりょう（0円）に なります。\n※ ラーメンを 1ぱい いじょう ちゅうもんした ひと だけ つかえます。',
    questionText: {
      vi: 'Đọc phiếu ưu đãi trên. Điều kiện để được tặng 1 đĩa Gyoza miễn phí là gì?',
      en: 'Read the coupon above. What is required to get 1 free plate of Gyoza?',
    },
    options: {
      A: 'Chỉ cần đưa phiếu mà không cần gọi món gì',
      B: 'Đưa phiếu và gọi ít nhất 1 bát Ramen',
      C: 'Đi theo nhóm từ 3 người trở lên',
      D: 'Chỉ dùng được vào buổi sáng',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: có ghi chú ※ phải gọi từ 1 bát Ramen trở lên.', en: 'False: requires ordering at least 1 bowl of Ramen.' },
      B: { vi: 'Chính xác! ラーメンを 1ぱい いじょう ちゅうもんした ひと だけ = chỉ người gọi >= 1 bát Ramen.', en: 'Correct! Show coupon + order at least 1 bowl of Ramen.' },
      C: { vi: 'Không nhắc tới số lượng người.', en: 'Group size is not mentioned.' },
      D: { vi: 'Không giới hạn khung giờ sáng.', en: 'No morning restriction mentioned.' },
    },
  },
  {
    id: 213,
    section: 'READING',
    topicTag: 'reading_apartment_notice',
    readingPassage:
      '【アパートの おしらせ】\nらいしゅうの すいようび、ごぜん 9時から 11時まで みずが でません。\nその まえに、みずを バケツに いれて おいて ください。',
    questionText: {
      vi: 'Thông báo chung cư nhắc cư dân điều gì?',
      en: 'What does the apartment notice tell residents?',
    },
    options: {
      A: 'Thứ Tư tuần sau mất điện cả ngày',
      B: 'Thứ Tư tuần sau từ 9h đến 11h sáng sẽ bị cắt nước',
      C: 'Thứ Tư tuần sau từ 9h đến 11h tối sẽ sửa thang máy',
      D: 'Không được sử dụng nhà bếp vào thứ Ba',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: みずが でません = không có nước (cắt nước), không phải mất điện.', en: 'False: water (みず) is shut off, not electricity.' },
      B: { vi: 'Chính xác! らいしゅうの すいようび、ごぜん 9時から 11時まで みずが でません.', en: 'Correct! Water will be shut off next Wednesday 9–11 AM.' },
      C: { vi: 'Sai: ごぜん là buổi sáng (AM) và nói về nước.', en: 'False: ごぜん is AM and about water.' },
      D: { vi: 'Không nhắc đến thứ Ba hay nhà bếp.', en: 'Tuesday/kitchen not mentioned.' },
    },
  },
  {
    id: 214,
    section: 'READING',
    topicTag: 'reading_diary_park',
    readingPassage:
      'きのうは てんきが よかったので、いぬと こうえんを さんぽしました。\nこうえんには こどもが おおぜい いて、とても にぎやかでした。\nベンチで コーヒーを のんでから、5時に うちへ かえりました。',
    questionText: {
      vi: 'Tác giả đã làm gì TRƯỚC KHI về nhà lúc 5 giờ?',
      en: 'What did the writer do RIGHT BEFORE going home at 5:00?',
    },
    options: {
      A: 'Mua một chú chó mới',
      B: 'Uống cà phê trên ghế băng ở công viên',
      C: 'Đi bơi ở hồ bơi',
      D: 'Nấu bữa tối cho trẻ em',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: đi dạo cùng chó (いぬと さんぽしました).', en: 'False: walked with their dog.' },
      B: { vi: 'Chính xác! ベンチで コーヒーを のんでから、5時に うちへ かえりました (Uống cà phê ở ghế băng xong rồi mới về lúc 5h).', en: 'Correct! Drank coffee on a bench before heading home at 5.' },
      C: { vi: 'Không nhắc tới bơi lội.', en: 'Swimming not mentioned.' },
      D: { vi: 'Không nhắc tới nấu ăn.', en: 'Cooking not mentioned.' },
    },
  },
  {
    id: 215,
    section: 'READING',
    topicTag: 'reading_study_habit',
    readingPassage:
      'わたしは まいにち でんしゃの なかで かんじを 10こ おぼえます。\nはじめは むずかしかったですが、いまは とても たのしいです。\nらいげつの テストで いい てんを とりたいです。',
    questionText: {
      vi: 'Người viết học Kanji ở đâu và cảm thấy thế nào hiện tại?',
      en: 'Where does the writer study Kanji, and how do they feel now?',
    },
    options: {
      A: 'Học ở quán cà phê; hiện tại thấy rất chán',
      B: 'Học trên tàu điện (10 chữ/ngày); hiện tại thấy rất vui',
      C: 'Học ở công ty; đã thi xong tháng trước',
      D: 'Không thích học Kanji nữa',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai địa điểm và cảm xúc.', en: 'Wrong place and feeling.' },
      B: { vi: 'Chính xác! でんしゃの なかで かんじを 10こ おぼえます + いまは とても たのしいです.', en: 'Correct! Memorizes 10 Kanji/day on the train and now enjoys it.' },
      C: { vi: 'Sai: らいげつの テスト = kỳ thi tháng sau.', en: 'False: test is next month (らいげつ).' },
      D: { vi: 'Sai: hiện tại rất vui (とても たのしい).', en: 'False: finds it very fun now.' },
    },
  },

  // ==================== SECTION 4: LISTENING (5) ====================
  {
    id: 216,
    section: 'LISTENING',
    topicTag: 'listening_directions',
    mediaAudioUrl: 'すみません、ゆうびんきょくは どこですか。この みちを まっすぐ いって、ふたつめの かどを みぎへ まがって ください。',
    questionText: {
      vi: 'Nghe audio: Để đến bưu điện (ゆうびんきょく), cần rẽ ở đâu?',
      en: 'Listen: To reach the post office, where should you turn?',
    },
    options: {
      A: 'Rẽ trái ở góc thứ nhất',
      B: 'Đi thẳng rồi rẽ phải ở góc thứ hai',
      C: 'Đi thẳng rồi rẽ trái ở góc thứ hai',
      D: 'Quay ngược lại nhà ga',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: ふたつめの かど = góc thứ 2, みぎ = bên phải.', en: 'False: 2nd corner, right.' },
      B: { vi: 'Chính xác! まっすぐ いって (đi thẳng)、ふたつめの かどを みぎへ まがって (rẽ phải ở góc thứ 2).', en: 'Correct! Go straight and turn right at the 2nd corner.' },
      C: { vi: 'Sai hướng: みぎ là phải (ひだり mới là trái).', en: 'Wrong direction: みぎ is right.' },
      D: { vi: 'Không nói quay lại ga.', en: 'Station not mentioned.' },
    },
  },
  {
    id: 217,
    section: 'LISTENING',
    topicTag: 'listening_phone_number',
    mediaAudioUrl: 'わたしの へやは 3がいの 305ごうしつです。エレベーターを でて、ひだりに あります。',
    questionText: {
      vi: 'Nghe audio: Phòng của người nói ở tầng mấy và số phòng bao nhiêu?',
      en: 'Listen: What floor and room number is the speaker’s room?',
    },
    options: {
      A: 'Tầng 3, phòng 305 (ra khỏi thang máy rẽ trái)',
      B: 'Tầng 5, phòng 503 (ra khỏi thang máy rẽ phải)',
      C: 'Tầng 3, phòng 308 (bên phải thang máy)',
      D: 'Tầng 2, phòng 205',
    },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! 3がいの 305ごうしつ + ひだり (bên trái).', en: 'Correct! 3rd floor, Room 305, to the left of the elevator.' },
      B: { vi: 'Sai số tầng và số phòng.', en: 'Wrong floor and room.' },
      C: { vi: 'Sai số phòng và hướng.', en: 'Wrong room and direction.' },
      D: { vi: 'Sai tầng.', en: 'Wrong floor.' },
    },
  },
  {
    id: 218,
    section: 'LISTENING',
    topicTag: 'listening_doctor_advice',
    mediaAudioUrl: 'かぜですね。きょうは おふろに はいらないで、はやく ねて ください。くすりは ごはんの あとで のんで ください。',
    questionText: {
      vi: 'Nghe audio: Bác sĩ dặn bệnh nhân ĐỪNG làm gì hôm nay?',
      en: 'Listen: What does the doctor tell the patient NOT to do today?',
    },
    options: {
      A: 'Đừng uống thuốc sau bữa ăn',
      B: 'Đừng tắm bồn hôm nay và hãy đi ngủ sớm',
      C: 'Đừng đi ngủ sớm',
      D: 'Đừng ăn cơm tối',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: bác sĩ dặn uống thuốc sau bữa ăn (ごはんの あとで のんで).', en: 'False: doctor says to take medicine after meals.' },
      B: { vi: 'Chính xác! おふろに はいらないで (đừng tắm bồn)、はやく ねて ください (hãy ngủ sớm).', en: 'Correct! Do not take a bath today and go to sleep early.' },
      C: { vi: 'Sai: bác sĩ khuyên ngủ sớm.', en: 'False: advised to sleep early.' },
      D: { vi: 'Không cấm ăn cơm.', en: 'Eating is not forbidden.' },
    },
  },
  {
    id: 219,
    section: 'LISTENING',
    topicTag: 'listening_shopping_price',
    mediaAudioUrl: 'この りんごは ひとつ 150えんです。みっつ かうと、400えんに なりますよ。じゃ、みっつ ください。',
    questionText: {
      vi: 'Nghe audio: Người mua phải trả tổng cộng bao nhiêu tiền?',
      en: 'Listen: How much will the shopper pay in total?',
    },
    options: { A: '150 yên', B: '300 yên', C: '400 yên', D: '450 yên' },
    correctOption: 'C',
    explanations: {
      A: { vi: '150 yên là giá 1 quả lẻ.', en: '150 yen is for 1 apple.' },
      B: { vi: 'Sai: người mua lấy 3 quả (みっつ).', en: 'False: bought 3 apples.' },
      C: { vi: 'Chính xác! みっつ かうと、400えんに なります (Mua 3 quả được giảm còn 400 yên).', en: 'Correct! Bundle deal for 3 apples is 400 yen.' },
      D: { vi: 'Bẫy tính nhẩm 150×3! Audio nói mua 3 quả giảm còn 400 yên.', en: 'Math trap! Bundle price is 400 yen.' },
    },
  },
  {
    id: 220,
    section: 'LISTENING',
    topicTag: 'listening_invitation',
    mediaAudioUrl: 'こんしゅうの どようび、いっしょに テニスを しませんか。すみません、どようびは しごとが ありますから、にちようびなら だいじょうぶです。',
    questionText: {
      vi: 'Nghe audio: Hai người sẽ có thể chơi tennis vào ngày nào?',
      en: 'Listen: Which day can the two play tennis?',
    },
    options: {
      A: 'Thứ Sáu tuần này',
      B: 'Thứ Bảy tuần này',
      C: 'Chủ Nhật tuần này',
      D: 'Không chơi được ngày nào',
    },
    correctOption: 'C',
    explanations: {
      A: { vi: 'Không nhắc đến thứ Sáu.', en: 'Friday not mentioned.' },
      B: { vi: 'Sai: Thứ Bảy có việc (どようびは しごとが あります).', en: 'False: has work on Saturday.' },
      C: { vi: 'Chính xác! にちようびなら だいじょうぶです = Nếu là Chủ Nhật thì được.', en: 'Correct! Sunday works (にちようびなら だいじょうぶです).' },
      D: { vi: 'Sai: Chủ Nhật rảnh.', en: 'False: Sunday is fine.' },
    },
  },
];
