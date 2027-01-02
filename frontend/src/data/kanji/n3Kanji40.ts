import { KanjiCategory, KanjiItem } from '../../types/domain';

type RawN3Tuple = [
  string,
  KanjiCategory,
  string,
  string,
  string,
  string,
  string,
  string,
  [string, string, string, string],
  [string, string, string, string]
];

const RAW_40_N3_KANJI: RawN3Tuple[] = [
  // === SOCIETY, WORK & COMMUNICATION (14) ===
  ['関', 'people_school', 'QUAN', 'Gate (門) connecting two sides = Connection / Relation', 'Liên quan / Quan hệ', 'Connection / Barrier', 'カン', 'かか(わる)', ['関係', 'かんけい', 'Mối quan hệ', 'relationship'], ['関心', 'かんしん', 'Sự quan tâm', 'interest']],
  ['係', 'people_school', 'HỆ', 'Person (亻) + Thread (系) = Person in charge / Tie', 'Liên hệ / Phụ trách', 'Person in charge / Link', 'ケイ', 'かかり', ['関係', 'かんけい', 'Quan hệ', 'relationship'], ['係員', 'かかりいん', 'Nhân viên phụ trách', 'attendant']],
  ['実', 'people_school', 'THỰC', 'Roof (宀) over rich fruit = Reality / Truth', 'Thực tế / Quả', 'Reality / Fruit', 'ジツ', 'み・みの(る)', ['実現', 'じつげん', 'Thực hiện', 'realization'], ['実際', 'じっさい', 'Thực tế', 'in reality']],
  ['現', 'people_school', 'HIỆN', 'Jewel (王) + See (見) = Appear / Present', 'Hiện tại / Xuất hiện', 'Present / Appear', 'ゲン', 'あらわ(れる)', ['現在', 'げんざい', 'Hiện tại', 'present time'], ['表現', 'ひょうげん', 'Biểu hiện', 'expression']],
  ['協', 'people_school', 'HIỆP', 'Ten (十) + Three Powers (力) = Cooperate', 'Hợp tác', 'Cooperate', 'キョウ', '—', ['協力', 'きょうりょく', 'Hợp tác', 'cooperation'], ['協会', 'きょうかい', 'Hiệp hội', 'association']],
  ['力', 'people_school', 'LỰC', 'Flexed muscle = Power / Ability', 'Sức mạnh / Năng lực', 'Power / Strength', 'リョク・リキ', 'ちから', ['努力', 'どりょく', 'Nỗ lực', 'effort'], ['能力', 'のうりょく', 'Năng lực', 'ability']],
  ['相', 'people_school', 'TƯƠNG', 'Tree (木) + Eye (目) = Mutual / Partner', 'Lẫn nhau / Đối phương', 'Mutual / Partner', 'ソウ・ショウ', 'あい', ['相談', 'そうだん', 'Bàn bạc / Trao đổi', 'consultation'], ['相手', 'あいて', 'Đối phương', 'partner']],
  ['談', 'people_school', 'ĐÀM', 'Words (言) + Double Fire (炎) = Warm discussion', 'Nói chuyện / Thảo luận', 'Discuss / Talk', 'ダン', '—', ['相談', 'そうだん', 'Trao đổi / Tư vấn', 'consultation'], ['冗談', 'じょうだん', 'Chuyện đùa', 'joke']],
  ['連', 'direction_travel', 'LIÊN', 'Car (車) + Road (⻌) = Link / Take along', 'Liên lạc / Dẫn theo', 'Connect / Take along', 'レン', 'つ(れる)', ['連絡', 'れんらく', 'Liên lạc', 'contact'], ['連休', 'れんきゅう', 'Kỳ nghỉ dài ngày', 'consecutive holidays']],
  ['絡', 'direction_travel', 'LẠC', 'Thread (糸) + Each (各) = Entwine / Contact', 'Liên lạc / Quấn lấy', 'Entwine / Contact', 'ラク', 'から(む)', ['連絡', 'れんらく', 'Liên lạc', 'contact'], ['連絡先', 'れんらくさき', 'Thông tin liên hệ', 'contact info']],
  ['確', 'actions_adj', 'XÁC', 'Stone (石) + Solid bird = Certain / Confirm', 'Chắc chắn / Xác nhận', 'Certain / Confirm', 'カク', 'たし(か)', ['確認', 'かくにん', 'Xác nhận', 'confirmation'], ['確か', 'たしか', 'Chắc chắn / Hình như', 'certain']],
  ['認', 'actions_adj', 'NHẬN', 'Words (言) + Endure (忍) = Recognize / Approve', 'Công nhận / Xác nhận', 'Recognize / Admit', 'ニン', 'みと(める)', ['確認', 'かくにん', 'Xác nhận', 'confirmation'], ['認めます', 'みとめます', 'Công nhận', 'recognize']],
  ['感', 'actions_adj', 'CẢM', 'Heart (心) struck by feeling = Emotion', 'Cảm giác / Cảm động', 'Feeling / Emotion', 'カン', '—', ['感謝', 'かんしゃ', 'Biết ơn', 'gratitude'], ['感想', 'かんそう', 'Cảm tưởng', 'impression']],
  ['謝', 'actions_adj', 'TẠ', 'Words (言) + Shoot/Release (射) = Apologize / Thank', 'Xin lỗi / Cảm tạ', 'Apologize / Thank', 'シャ', 'あやま(る)', ['感謝', 'かんしゃ', 'Biết ơn', 'gratitude'], ['謝ります', 'あやまります', 'Xin lỗi', 'apologize']],

  // === CHANGE, DECISIONS & LOGIC (14) ===
  ['変', 'actions_adj', 'BIẾN', 'Changing form = Change / Strange', 'Thay đổi / Kỳ lạ', 'Change / Strange', 'ヘン', 'か(わる)・か(える)', ['変更', 'へんこう', 'Thay đổi lịch/kế hoạch', 'change'], ['大変', 'たいへん', 'Vất vả / Rất', 'tough / very']],
  ['決', 'actions_adj', 'QUYẾT', 'Water (氵) cutting cleanly = Decide', 'Quyết định', 'Decide', 'ケツ', 'き(める)・き(まる)', ['決定', 'けってい', 'Quyết định', 'decision'], ['決めます', 'きめます', 'Quyết định', 'decide']],
  ['定', 'actions_adj', 'ĐỊNH', 'Roof (宀) + Foot fixed = Settle / Schedule', 'Cố định / Dự định', 'Determine / Fix', 'テイ・ジョウ', 'さだ(める)', ['予定', 'よてい', 'Dự định / Lịch trình', 'schedule'], ['安定', 'あんてい', 'Ổn định', 'stability']],
  ['予', 'numbers_time', 'DỰ', 'Beforehand / Advance', 'Trước / Dự định', 'Beforehand', 'ヨ', '—', ['予定', 'よてい', 'Lịch trình', 'schedule'], ['予約', 'よやく', 'Đặt trước', 'reservation']],
  ['約', 'people_school', 'ƯỚC', 'Thread (糸) binding = Promise / Approx', 'Lời hẹn / Khoảng chừng', 'Promise / Approx', 'ヤク', '—', ['約束', 'やくそく', 'Lời hứa / Cuộc hẹn', 'promise'], ['予約', 'よやく', 'Đặt trước', 'reservation']],
  ['対', 'direction_travel', 'ĐỐI', 'Facing opposite = Toward / Opposite', 'Đối với / Đối lập', 'Opposite / Versus', 'タイ・ツイ', '—', ['反対', 'はんたい', 'Phản đối / Ngược lại', 'opposite'], ['対象', 'たいしょう', 'Đối tượng', 'target']],
  ['反', 'direction_travel', 'PHẢN', 'Hand flipping back = Oppose / Reflect', 'Phản đối / Đảo ngược', 'Anti / Oppose', 'ハン', 'そ(る)', ['反対', 'はんたい', 'Phản đối', 'opposition'], ['反省', 'はんせい', 'Tự kiểm điểm', 'reflection']],
  ['必', 'actions_adj', 'TẤT', 'Heart (心) pierced with certainty = Inevitable', 'Nhất định / Cần thiết', 'Inevitably / Necessary', 'ヒツ', 'かなら(ず)', ['必要', 'ひつよう', 'Cần thiết', 'necessary'], ['必ず', 'かならず', 'Nhất định', 'certainly']],
  ['要', 'actions_adj', 'YẾU', 'Vital center = Need / Main point', 'Cần thiết / Trọng yếu', 'Need / Essential', 'ヨウ', 'い(る)', ['必要', 'ひつよう', 'Cần thiết', 'necessary'], ['重要', 'じゅうよう', 'Quan trọng', 'important']],
  ['重', 'actions_adj', 'TRỌNG', 'Layers stacked = Heavy / Important', 'Nặng / Quan trọng', 'Heavy / Important', 'ジュウ・チョウ', 'おも(い)・かさ(ねる)', ['重要', 'じゅうよう', 'Quan trọng', 'important'], ['重い', 'おもい', 'Nặng', 'heavy']],
  ['増', 'numbers_time', 'TĂNG', 'Earth (土) piling higher = Increase', 'Tăng lên', 'Increase', 'ゾウ', 'ふ(える)・ふ(やす)', ['増えます', 'ふえます', 'Tăng lên', 'increase'], ['増加', 'ぞうか', 'Sự gia tăng', 'increase (noun)']],
  ['減', 'numbers_time', 'GIẢM', 'Water (氵) receding = Decrease', 'Giảm xuống', 'Decrease', 'ゲン', 'へ(る)・へ(らす)', ['減ります', 'へります', 'Giảm xuống', 'decrease'], ['減少', 'げんしょう', 'Sự sụt giảm', 'decrease (noun)']],
  ['続', 'numbers_time', 'TỤC', 'Thread (糸) continuing without break = Continue', 'Tiếp tục', 'Continue', 'ゾク', 'つづ(く)・つづ(ける)', ['続けます', 'つづけます', 'Tiếp tục', 'continue'], ['連続', 'れんぞく', 'Liên tục', 'consecutive']],
  ['残', 'numbers_time', 'TÀN', 'Remaining behind = Remain / Leftover', 'Còn lại / Đáng tiếc', 'Remain / Leftover', 'ザン', 'のこ(る)・のこ(す)', ['残念', 'ざんねん', 'Đáng tiếc', 'regrettable'], ['残業', 'ざんぎょう', 'Làm thêm giờ (OT)', 'overtime work']],

  // === DAILY ENVIRONMENT, HEALTH & LIFE (12) ===
  ['環', 'nature_place', 'HOÀN', 'Jewel ring encircling = Environment / Ring', 'Môi trường / Vòng tròn', 'Ring / Environment', 'カン', '—', ['環境', 'かんきょう', 'Môi trường', 'environment'], ['循環', 'じゅんかん', 'Tuần hoàn', 'circulation']],
  ['境', 'nature_place', 'CẢNH', 'Earth (土) + Sound limit = Boundary / Environment', 'Biên giới / Hoàn cảnh', 'Boundary / Situation', 'キョウ・ケイ', 'さかい', ['環境', 'かんきょう', 'Môi trường', 'environment'], ['国境', 'こっきょう', 'Biên giới quốc gia', 'national border']],
  ['健', 'nature_place', 'KIỆN', 'Person (亻) + Build (建) = Healthy', 'Khỏe mạnh', 'Healthy', 'ケン', 'すこ(やか)', ['健康', 'けんこう', 'Sức khỏe', 'health'], ['保健', 'ほけん', 'Y tế học đường / Bảo vệ sức khỏe', 'health care']],
  ['康', 'nature_place', 'KHANG', 'Peaceful & well-kept = Ease / Health', 'Bình an / Khỏe mạnh', 'Ease / Health', 'コウ', '—', ['健康', 'けんこう', 'Sức khỏe', 'health'], ['健康診断', 'けんこうしんだん', 'Khám sức khỏe', 'health checkup']],
  ['危', 'direction_travel', 'NGUY', 'Person leaning over cliff = Danger', 'Nguy hiểm', 'Dangerous', 'キ', 'あぶ(ない)', ['危険', 'きけん', 'Nguy hiểm', 'danger'], ['危ない', 'あぶない', 'Nguy hiểm!', 'watch out / dangerous']],
  ['険', 'direction_travel', 'HIỂM', 'Steep cliff = Steep / Risky', 'Hiểm trở / Nguy hiểm', 'Steep / Risky', 'ケン', 'けわ(しい)', ['危険', 'きけん', 'Nguy hiểm', 'danger'], ['保険', 'ほけん', 'Bảo hiểm', 'insurance']],
  ['注', 'actions_adj', 'CHÚ', 'Water (氵) pouring onto one point = Focus / Pour', 'Chú ý / Rót / Đặt món', 'Pour / Concentrate', 'チュウ', 'そそ(ぐ)', ['注意', 'ちゅうい', 'Chú ý / Cẩn thận', 'caution'], ['注文', 'ちゅうもん', 'Gọi món / Đặt hàng', 'order']],
  ['意', 'actions_adj', 'Ý', 'Sound (音) in Heart (心) = Meaning / Mind', 'Ý nghĩa / Ý kiến', 'Idea / Meaning', 'イ', '—', ['意味', 'いみ', 'Ý nghĩa', 'meaning'], ['意見', 'いけん', 'Ý kiến', 'opinion']],
  ['味', 'nature_place', 'VỊ', 'Mouth (口) tasting = Flavor / Meaning', 'Hương vị / Ý vị', 'Flavor / Taste', 'ミ', 'あじ', ['意味', 'いみ', 'Ý nghĩa', 'meaning'], ['趣味', 'しゅみ', 'Sở thích', 'hobby']],
  ['難', 'actions_adj', 'NAN', 'Difficult challenge = Hard / Trouble', 'Khó khăn', 'Difficult', 'ナン', 'むずか(しい)', ['難しい', 'むずかしい', 'Khó', 'difficult'], ['困難', 'こんなん', 'Gian nan / Khó khăn', 'difficulty']],
  ['易', 'actions_adj', 'DỊ / DỊCH', 'Sun shifting smoothly = Easy / Exchange', 'Dễ dàng / Giao dịch', 'Easy / Exchange', 'イ・エキ', 'やさ(しい)', ['貿易', 'ぼうえき', 'Thương mại quốc tế', 'foreign trade'], ['容易', 'ようい', 'Dễ dàng', 'easy / simple']],
  ['済', 'actions_adj', 'TẾ', 'Water (氵) settling = Finish / Economy', 'Xong / Kinh tế', 'Finish / Economy', 'サイ・ザイ', 'す(む)', ['経済', 'けいざい', 'Kinh tế', 'economy'], ['済みません', 'すみません', 'Xin lỗi', 'excuse me']],
];

export const N3_KANJI_40: KanjiItem[] = RAW_40_N3_KANJI.map((row) => ({
  char: row[0],
  category: row[1],
  hanViet: row[2],
  mnemonicEn: row[3],
  meaning: { vi: row[4], en: row[5] },
  onyomi: row[6],
  kunyomi: row[7],
  examples: [
    { word: row[8][0], reading: row[8][1], meaning: { vi: row[8][2], en: row[8][3] } },
    { word: row[9][0], reading: row[9][1], meaning: { vi: row[9][2], en: row[9][3] } },
  ],
}));
