import { LocalizedText } from '../types/domain';

export interface MockExamQuestion {
  id: number;
  section: 'VOCAB_KANJI' | 'GRAMMAR' | 'READING' | 'LISTENING';
  topicTag: string;
  isStarOrder?: boolean;
  readingPassage?: string;
  questionText: LocalizedText;
  mediaAudioUrl?: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanations: Record<'A' | 'B' | 'C' | 'D', LocalizedText>;
}

export const N5_MOCK_EXAM_20: MockExamQuestion[] = [
  // ==================== SECTION 1: VOCAB & KANJI (5) ====================
  {
    id: 101,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_eki',
    questionText: {
      vi: '「駅」まで バスで 10分です。— Cách đọc đúng của chữ 「駅」 là:',
      en: '「駅」まで バスで 10分です. — What is the reading of 「駅」?',
    },
    options: { A: 'えき', B: 'みち', C: 'まち', D: 'いえ' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! 駅 (DỊCH — nhà ga) đọc là えき.', en: 'Correct! 駅 (station) is read えき.' },
      B: { vi: 'みち là 道 (con đường), không phải 駅.', en: 'みち is 道 (road), not 駅.' },
      C: { vi: 'まち là 町 (thị trấn), không phải 駅.', en: 'まち is 町 (town), not 駅.' },
      D: { vi: 'いえ là 家 (ngôi nhà), không phải 駅.', en: 'いえ is 家 (house), not 駅.' },
    },
  },
  {
    id: 102,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_atarashii',
    questionText: {
      vi: 'きのう 「新しい」 くつを かいました。— Cách đọc đúng của 「新しい」 là:',
      en: 'きのう 「新しい」 くつを かいました. — What is the reading of 「新しい」?',
    },
    options: { A: 'ふるい', B: 'あたらしい', C: 'やすい', D: 'たかい' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'ふるい là 古い (cũ), trái nghĩa với 新しい.', en: 'ふるい is 古い (old), the opposite.' },
      B: { vi: 'Chính xác! 新しい (TÂN — mới) đọc là あたらしい.', en: 'Correct! 新しい (new) is あたらしい.' },
      C: { vi: 'やすい là 安い (rẻ).', en: 'やすい is 安い (cheap).' },
      D: { vi: 'たかい là 高い (đắt / cao).', en: 'たかい is 高い (expensive / tall).' },
    },
  },
  {
    id: 103,
    section: 'VOCAB_KANJI',
    topicTag: 'counter_people',
    questionText: {
      vi: 'きょうしつに がくせいが 「三人」 います。— Cách đọc đúng của 「三人」 là:',
      en: 'きょうしつに がくせいが 「三人」 います. — How is 「三人」 read?',
    },
    options: { A: 'みったり', B: 'さんじん', C: 'さんにん', D: 'さんひと' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'Chỉ có 1 người (ひとり) và 2 người (ふたり) dùng đuôi り; từ 3 người trở đi dùng にん.', en: 'Only 1 (ひとり) and 2 (ふたり) use り; 3+ uses にん.' },
      B: { vi: 'さんじん là cách đọc sai cho lượng từ đếm người.', en: 'さんじん is incorrect for counting people.' },
      C: { vi: 'Chính xác! 3 người đọc là さんにん.', en: 'Correct! 3 people is さんにん.' },
      D: { vi: 'さんひと là cách đọc ghép sai.', en: 'さんひと is not a valid counter reading.' },
    },
  },
  {
    id: 104,
    section: 'VOCAB_KANJI',
    topicTag: 'kanji_mainichi',
    questionText: {
      vi: '「毎日」 にほんごを べんきょうします。— Cách đọc đúng của 「毎日」 là:',
      en: '「毎日」 にほんごを べんきょうします. — How is 「毎日」 read?',
    },
    options: { A: 'まいあさ', B: 'まいばん', C: 'まいしゅう', D: 'まいにち' },
    correctOption: 'D',
    explanations: {
      A: { vi: 'まいあさ là 毎朝 (mỗi sáng).', en: 'まいあさ is 毎朝 (every morning).' },
      B: { vi: 'まいばん là 毎晩 (mỗi tối).', en: 'まいばん is 毎晩 (every night).' },
      C: { vi: 'まいしゅう là 毎週 (mỗi tuần).', en: 'まいしゅう is 毎週 (every week).' },
      D: { vi: 'Chính xác! 毎日 (MỖI NHẬT — mỗi ngày) đọc là まいにち.', en: 'Correct! 毎日 (every day) is まいにち.' },
    },
  },
  {
    id: 105,
    section: 'VOCAB_KANJI',
    topicTag: 'vocab_wasureta',
    questionText: {
      vi: 'あ、うちに かさを （ ＿＿＿＿ ）。(Ôi, tôi để quên ô ở nhà mất rồi!)',
      en: 'あ、うちに かさを （ ＿＿＿＿ ）. (Oh, I forgot my umbrella at home!)',
    },
    options: { A: 'わすれました', B: 'おぼえました', C: 'ならいました', D: 'かりました' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! わすれます = quên / để quên.', en: 'Correct! わすれます means to forget / leave behind.' },
      B: { vi: 'おぼえました = đã nhớ/thuộc, sai ngữ cảnh.', en: 'おぼえました means remembered.' },
      C: { vi: 'ならいました = đã học (từ ai đó).', en: 'ならいました means learned.' },
      D: { vi: 'かりました = đã mượn.', en: 'かりました means borrowed.' },
    },
  },

  // ==================== SECTION 2: GRAMMAR & ★ STAR ORDERING (5) ====================
  {
    id: 106,
    section: 'GRAMMAR',
    topicTag: 'particle_de_transport',
    questionText: {
      vi: 'わたしは まいにち でんしゃ（ ＿＿ ）かいしゃへ いきます。',
      en: 'わたしは まいにち でんしゃ（ ＿＿ ）かいしゃへ いきます。',
    },
    options: { A: 'に', B: 'で', C: 'を', D: 'へ' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'に dùng cho thời gian cụ thể hoặc điểm đến, không dùng cho phương tiện đi lại.', en: 'に marks time/destination, not means of transport.' },
      B: { vi: 'Chính xác! Trợ từ で chỉ phương tiện di chuyển (でんしゃで = bằng tàu điện).', en: 'Correct! Particle で marks means of transport.' },
      C: { vi: 'を đánh dấu tân ngữ trực tiếp, sai ngữ cảnh.', en: 'を marks direct objects.' },
      D: { vi: 'へ chỉ hướng đến (đã dùng sau かいしゃ).', en: 'へ marks direction (already after かいしゃ).' },
    },
  },
  {
    id: 107,
    section: 'GRAMMAR',
    topicTag: 'star_order_restaurant',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ JLPT】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nきのう ともだち ＿＿ ＿＿ ★ ＿＿ たべました。',
      en: '【JLPT ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nきのう ともだち ＿＿ ＿＿ ★ ＿＿ たべました。',
    },
    options: { A: 'レストラン', B: 'と', C: 'で', D: 'ばんごはんを' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'Thứ tự đúng: ともだち [と] [レストラン] [★ で] [ばんごはんを] たべました. レストラン ở vị trí 2.', en: 'Order: ともだち [と] [レストラン] [★ で] [ばんごはんを] たべました. レストラン is slot 2.' },
      B: { vi: 'と đứng ở vị trí 1 (ともだちと = cùng bạn).', en: 'と goes in slot 1 (with a friend).' },
      C: { vi: 'Chính xác! Câu hoàn chỉnh: きのう ともだち と レストラン で ばんごはんを たべました。→ ★ là で.', en: 'Correct! Full sentence: きのう ともだち と レストラン で ばんごはんを たべました. ★ = で.' },
      D: { vi: 'ばんごはんを đứng ở vị trí 4 ngay trước động từ たべました.', en: 'ばんごはんを goes in slot 4 right before たべました.' },
    },
  },
  {
    id: 108,
    section: 'GRAMMAR',
    topicTag: 'star_order_existence',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ JLPT】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nつくえの ＿＿ ＿＿ ★ ＿＿ あります。',
      en: '【JLPT ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nつくえの ＿＿ ＿＿ ★ ＿＿ あります。',
    },
    options: { A: 'うえ', B: 'に', C: 'ほん', D: 'が' },
    correctOption: 'C',
    explanations: {
      A: { vi: 'うえ đứng ở vị trí 1 (つくえの うえ = trên bàn).', en: 'うえ is slot 1 (on top of the desk).' },
      B: { vi: 'に đứng ở vị trí 2 (つくえの うえ に).', en: 'に is slot 2 (つくえの うえ に).' },
      C: { vi: 'Chính xác! Câu chuẩn: つくえの [うえ] [に] [★ ほん] [が] あります。(Trên bàn có quyển sách).', en: 'Correct! つくえの [うえ] [に] [★ ほん] [が] あります.' },
      D: { vi: 'が đứng ở vị trí 4 ngay trước あります.', en: 'が is slot 4 right before あります.' },
    },
  },
  {
    id: 109,
    section: 'GRAMMAR',
    topicTag: 'star_order_naide',
    isStarOrder: true,
    questionText: {
      vi: '【Dạng ★ JLPT】Xếp 4 mảnh vào ô trống và chọn mảnh nằm ở vị trí ★:\nこの ＿＿ ＿＿ ★ ＿＿ ください。',
      en: '【JLPT ★ Ordering】Arrange the 4 pieces and pick the one that goes in ★:\nこの ＿＿ ＿＿ ★ ＿＿ ください。',
    },
    options: { A: 'へや', B: 'で', C: 'とらないで', D: 'しゃしんを' },
    correctOption: 'D',
    explanations: {
      A: { vi: 'へや đứng ở vị trí 1 (この へや = căn phòng này).', en: 'へや is slot 1 (this room).' },
      B: { vi: 'で đứng ở vị trí 2 (この へや で = trong phòng này).', en: 'で is slot 2 (in this room).' },
      C: { vi: 'とらないで đứng ở vị trí 4 ngay trước ください (とらないで ください = xin đừng chụp).', en: 'とらないで is slot 4 right before ください.' },
      D: { vi: 'Chính xác! Câu chuẩn: この [へや] [で] [★ しゃしんを] [とらないで] ください。(Xin đừng chụp ảnh trong phòng này).', en: 'Correct! この [へや] [で] [★ しゃしんを] [とらないで] ください.' },
    },
  },
  {
    id: 110,
    section: 'GRAMMAR',
    topicTag: 'permission_temo_ii',
    questionText: {
      vi: 'すみません、ここに （ ＿＿＿＿ ）も いいですか。(Xin lỗi, tôi ngồi ở đây được không?)',
      en: 'すみません、ここに （ ＿＿＿＿ ）も いいですか. (Excuse me, may I sit here?)',
    },
    options: { A: 'すわって', B: 'すわります', C: 'すわらない', D: 'すわる' },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! Mẫu xin phép dùng thể て + も いいですか (すわります → すわって).', en: 'Correct! Permission uses て-form + も いいですか (すわって).' },
      B: { vi: 'Không ghép thể ます với も いいですか.', en: 'Do not use ます-form before も いいですか.' },
      C: { vi: 'Thể ない đi với も いいですか mang nghĩa "không cần làm cũng được", sai ý câu hỏi.', en: 'ない-form means "don’t have to", wrong meaning here.' },
      D: { vi: 'Không dùng thể Từ điển trước も いいですか.', en: 'Do not use dictionary form before も いいですか.' },
    },
  },

  // ==================== SECTION 3: READING (5) ====================
  {
    id: 111,
    section: 'READING',
    topicTag: 'reading_library_notice',
    readingPassage:
      '【としょかんの おしらせ】\nあした（どようび）は やすみです。\nにちようびは ごぜん 10時から ごご 5時まで あいています。',
    questionText: {
      vi: 'Đọc thông báo thư viện trên. Câu nào ĐÚNG?',
      en: 'Read the library notice above. Which statement is TRUE?',
    },
    options: {
      A: 'Thứ Bảy thư viện mở đến 5 giờ chiều',
      B: 'Chủ Nhật thư viện mở từ 10 giờ sáng đến 5 giờ chiều',
      C: 'Chủ Nhật thư viện đóng cửa',
      D: 'Thư viện mở cửa lúc 9 giờ sáng',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: あした（どようび）は やすみです = Thứ Bảy nghỉ.', en: 'False: Saturday is closed (やすみ).' },
      B: { vi: 'Chính xác! にちようびは ごぜん 10時から ごご 5時まで あいています.', en: 'Correct! Open Sunday 10 AM to 5 PM.' },
      C: { vi: 'Sai: Chủ Nhật mở cửa (あいています).', en: 'False: Sunday is open.' },
      D: { vi: 'Sai: Mở từ 10 giờ sáng (ごぜん 10時).', en: 'False: Opens at 10 AM.' },
    },
  },
  {
    id: 112,
    section: 'READING',
    topicTag: 'reading_memo_fridge',
    readingPassage:
      'リンさんへ\nテーブルの うえに りんごが 3つ あります。\nすきな ときに たべて ください。わたしは 7時に かえります。\n— さとう',
    questionText: {
      vi: 'Đọc lời nhắn của Sato. Anh Sato sẽ về nhà lúc mấy giờ và để gì trên bàn?',
      en: 'Read Sato’s memo. When is Sato coming home, and what is on the table?',
    },
    options: {
      A: 'Về lúc 3 giờ; trên bàn có 7 quả táo',
      B: 'Về lúc 7 giờ; trên bàn có 3 quả táo',
      C: 'Về lúc 7 giờ; trong tủ lạnh có cam',
      D: 'Không về nhà hôm nay',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: bị đảo số lượng táo (3つ) và giờ về (7時).', en: 'False: numbers are swapped.' },
      B: { vi: 'Chính xác! りんごが 3つ (3 quả táo) và 7時に かえります (về lúc 7 giờ).', en: 'Correct! 3 apples on the table, returning at 7.' },
      C: { vi: 'Sai: không nhắc tới tủ lạnh hay cam.', en: 'False: no fridge or oranges mentioned.' },
      D: { vi: 'Sai: Sato nói sẽ về lúc 7 giờ.', en: 'False: Sato returns at 7.' },
    },
  },
  {
    id: 113,
    section: 'READING',
    topicTag: 'reading_email_party',
    readingPassage:
      'やまださん\nこんしゅうの どようび、わたしの うちで パーティーを します。\nのみものは わたしが かいますから、やまださんは なにも もって こないで ください。\n— リン',
    questionText: {
      vi: 'Linh nhắn Yamada điều gì về đồ uống/đồ mang theo?',
      en: 'What does Linh tell Yamada about bringing items?',
    },
    options: {
      A: 'Yamada hãy mua đồ uống mang tới',
      B: 'Yamada đừng mang theo gì cả vì Linh sẽ mua đồ uống',
      C: 'Tiệc tổ chức ở nhà Yamada',
      D: 'Tiệc bị hủy vào thứ Bảy',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: のみものは わたしが かいます = Linh là người mua đồ uống.', en: 'False: Linh is buying the drinks.' },
      B: { vi: 'Chính xác! なにも もって こないで ください = Xin đừng mang theo gì cả.', en: 'Correct! なにも もって こないで ください = please don’t bring anything.' },
      C: { vi: 'Sai: わたしの うちで = tại nhà Linh.', en: 'False: It is at Linh’s house.' },
      D: { vi: 'Sai: Tiệc vẫn diễn ra vào thứ Bảy tuần này.', en: 'False: The party is on this Saturday.' },
    },
  },
  {
    id: 114,
    section: 'READING',
    topicTag: 'reading_comparison',
    readingPassage:
      'わたしの まちには スーパーが ふたつ あります。\nAスーパーは えきから ちかいですが、すこし たかいです。\nBスーパーは えきから とおいですが、やさいが やすくて おいしいです。',
    questionText: {
      vi: 'So sánh hai siêu thị A và B, câu nào ĐÚNG?',
      en: 'Comparing Supermarket A and B, which statement is TRUE?',
    },
    options: {
      A: 'Siêu thị A gần ga và rau rất rẻ',
      B: 'Siêu thị B xa ga nhưng rau rẻ và ngon',
      C: 'Cả hai siêu thị đều gần ga',
      D: 'Siêu thị B đắt hơn siêu thị A',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: A gần ga (ちかい) nhưng hơi đắt (すこし たかい).', en: 'False: A is near the station but a bit expensive.' },
      B: { vi: 'Chính xác! Bスーパーは えきから とおいですが、やさいが やすくて おいしいです.', en: 'Correct! B is far from the station, but vegetables are cheap and tasty.' },
      C: { vi: 'Sai: B xa ga (とおい).', en: 'False: B is far from the station.' },
      D: { vi: 'Sai: B rẻ (やすい), A hơi đắt (たかい).', en: 'False: B is cheaper than A.' },
    },
  },
  {
    id: 115,
    section: 'READING',
    topicTag: 'reading_experience',
    readingPassage:
      'わたしは きょねん はじめて ほっかいどうへ いきました。\nふゆでしたから、とても さむかったです。\nでも、ゆきが きれいで、ラーメンも おいしかったです。また いきたいです。',
    questionText: {
      vi: 'Tác giả cảm thấy thế nào về chuyến đi Hokkaido năm ngoái?',
      en: 'How did the writer feel about their trip to Hokkaido last year?',
    },
    options: {
      A: 'Rất nóng và không muốn đi nữa',
      B: 'Rất lạnh, nhưng tuyết đẹp, ramen ngon và muốn đi lại lần nữa',
      C: 'Chưa bao giờ đến Hokkaido',
      D: 'Đi vào mùa hè cùng bạn',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: ふゆでしたから、とても さむかったです (mùa đông nên rất lạnh).', en: 'False: It was winter and very cold.' },
      B: { vi: 'Chính xác! ゆきが きれい (tuyết đẹp), ラーメンも おいしかった (ramen ngon), また いきたいです (muốn đi lại).', en: 'Correct! Pretty snow, tasty ramen, and wants to go again.' },
      C: { vi: 'Sai: きょねん はじめて いきました (năm ngoái đã đi lần đầu).', en: 'False: Went for the first time last year.' },
      D: { vi: 'Sai: đi vào mùa đông (ふゆ).', en: 'False: Went in winter.' },
    },
  },

  // ==================== SECTION 4: LISTENING (5) ====================
  {
    id: 116,
    section: 'LISTENING',
    topicTag: 'listening_time_meeting',
    mediaAudioUrl: 'あしたの かいぎは ごぜん くじはんから じゅういちじまでです。',
    questionText: {
      vi: 'Nghe audio: Cuộc họp ngày mai bắt đầu lúc mấy giờ?',
      en: 'Listen: What time does tomorrow’s meeting start?',
    },
    options: { A: '9:00 sáng', B: '9:30 sáng', C: '10:30 sáng', D: '11:00 trưa' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: audio nói くじはん (9 giờ rưỡi), không phải くじ.', en: 'False: audio says くじはん (9:30).' },
      B: { vi: 'Chính xác! ごぜん くじはんから = từ 9:30 sáng.', en: 'Correct! ごぜん くじはんから = from 9:30 AM.' },
      C: { vi: 'Sai: 10:30 là じゅうじはん.', en: 'False: 10:30 would be じゅうじはん.' },
      D: { vi: 'Sai: 11:00 là giờ kết thúc (じゅういちじまで).', en: 'False: 11:00 is the end time.' },
    },
  },
  {
    id: 117,
    section: 'LISTENING',
    topicTag: 'listening_cafe_order',
    mediaAudioUrl: 'すみません、こうちゃを ふたつと、ケーキを ひとつ ください。',
    questionText: {
      vi: 'Nghe audio: Khách hàng đã gọi những món gì?',
      en: 'Listen: What did the customer order?',
    },
    options: {
      A: '2 trà đen và 1 bánh ngọt',
      B: '1 trà đen và 2 bánh ngọt',
      C: '2 cà phê và 1 bánh mì',
      D: '1 nước lọc và 1 bánh ngọt',
    },
    correctOption: 'A',
    explanations: {
      A: { vi: 'Chính xác! こうちゃを ふたつ (2 trà đen) と ケーキを ひとつ (1 bánh ngọt).', en: 'Correct! 2 black teas and 1 cake.' },
      B: { vi: 'Sai: bị ngược số lượng ふたつ (2) và ひとつ (1).', en: 'False: quantities are reversed.' },
      C: { vi: 'Sai: khách gọi こうちゃ (trà đen) và ケーキ (bánh ngọt).', en: 'False: ordered tea and cake, not coffee/bread.' },
      D: { vi: 'Sai: không gọi nước lọc (みず).', en: 'False: water was not ordered.' },
    },
  },
  {
    id: 118,
    section: 'LISTENING',
    topicTag: 'listening_weather_opinion',
    mediaAudioUrl: 'そらが くらいですね。ごご あめが ふると おもいますよ。かさを もって いった ほうが いいです。',
    questionText: {
      vi: 'Nghe audio: Người nói dự đoán buổi chiều thời tiết thế nào?',
      en: 'Listen: What does the speaker think will happen this afternoon?',
    },
    options: {
      A: 'Trời sẽ nắng nóng',
      B: 'Trời sẽ mưa nên nên mang theo ô',
      C: 'Tuyết sẽ rơi rất dày',
      D: 'Gió đã ngừng thổi',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: そらが くらい = trời tối sầm.', en: 'False: the sky is dark.' },
      B: { vi: 'Chính xác! ごご あめが ふると おもいます (tôi nghĩ chiều sẽ mưa) + かさを もって (mang ô).', en: 'Correct! Thinks it will rain in the afternoon and advises taking an umbrella.' },
      C: { vi: 'Sai: nói あめ (mưa), không phải ゆき (tuyết).', en: 'False: said rain (あめ), not snow.' },
      D: { vi: 'Sai: không nhắc đến gió.', en: 'False: wind is not mentioned.' },
    },
  },
  {
    id: 119,
    section: 'LISTENING',
    topicTag: 'listening_hobby_ability',
    mediaAudioUrl: 'わたしは ピアノを ひく ことが できますが、ギターは できません。',
    questionText: {
      vi: 'Nghe audio: Người nói CÓ THỂ chơi nhạc cụ nào?',
      en: 'Listen: Which instrument CAN the speaker play?',
    },
    options: { A: 'Guitar', B: 'Piano', C: 'Cả hai nhạc cụ', D: 'Không chơi được cái nào' },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: ギターは できません = không chơi được guitar.', en: 'False: cannot play guitar.' },
      B: { vi: 'Chính xác! ピアノを ひく ことが できます = có thể chơi piano.', en: 'Correct! Can play piano.' },
      C: { vi: 'Sai: chỉ chơi được piano.', en: 'False: only piano.' },
      D: { vi: 'Sai: chơi được piano.', en: 'False: can play piano.' },
    },
  },
  {
    id: 120,
    section: 'LISTENING',
    topicTag: 'listening_weekend_plan',
    mediaAudioUrl: 'にちようびは ともだちと えいがを みたり、かいものを したり します。',
    questionText: {
      vi: 'Nghe audio: Chủ Nhật người nói dự định làm gì?',
      en: 'Listen: What does the speaker plan to do on Sunday?',
    },
    options: {
      A: 'Ở nhà ngủ cả ngày',
      B: 'Đi xem phim và mua sắm cùng bạn',
      C: 'Đi làm ở công ty',
      D: 'Học bài ở thư viện',
    },
    correctOption: 'B',
    explanations: {
      A: { vi: 'Sai: có kế hoạch đi ra ngoài với bạn.', en: 'False: going out with a friend.' },
      B: { vi: 'Chính xác! えいがを みたり (xem phim)、かいものを したり (mua sắm) します.', en: 'Correct! Watch a movie and go shopping with a friend.' },
      C: { vi: 'Sai: không đi làm.', en: 'False: not working.' },
      D: { vi: 'Sai: không nhắc tới thư viện.', en: 'False: library not mentioned.' },
    },
  },
];
