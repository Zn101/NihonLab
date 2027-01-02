import { KanjiCategory, KanjiItem } from '../../types/domain';

type RawN4Tuple = [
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

const RAW_60_N4_KANJI: RawN4Tuple[] = [
  // === PEOPLE, WORK & SOCIETY (16) ===
  ['仕', 'people_school', 'SĨ', 'Person (亻) + Samurai/Serve (士) = Serve / Work', 'Phục vụ / Công việc', 'Serve / Work', 'シ', 'つか(える)', ['仕事', 'しごと', 'Công việc', 'work / job'], ['仕方', 'しかた', 'Cách làm', 'way / method']],
  ['事', 'people_school', 'SỰ', 'Hand holding writing brush = Matter / Thing', 'Sự việc / Việc', 'Matter / Thing', 'ジ', 'こと', ['仕事', 'しごと', 'Công việc', 'work'], ['大事', 'だいじ', 'Quan trọng', 'important']],
  ['働', 'people_school', 'ĐỘNG', 'Person (亻) + Move (動) = Work', 'Làm việc / Lao động', 'Work / Labor', 'ドウ', 'はたら(く)', ['働きます', 'はたらきます', 'Làm việc', 'work'], ['労働', 'ろうどう', 'Lao động', 'labor']],
  ['医', 'people_school', 'Y', 'Arrow (矢) inside box = Medicine / Doctor', 'Y học / Bác sĩ', 'Medicine / Doctor', 'イ', '—', ['医者', 'いしゃ', 'Bác sĩ', 'doctor'], ['医学', 'いがく', 'Y học', 'medical science']],
  ['者', 'people_school', 'GIẢ', 'Person defined by profession', 'Người (chỉ nghề nghiệp)', 'Someone / Person', 'シャ', 'もの', ['医者', 'いしゃ', 'Bác sĩ', 'doctor'], ['記者', 'きしゃ', 'Nhà báo', 'reporter']],
  ['家', 'people_school', 'GIA', 'Roof (宀) over pig/hearth = Home / Family', 'Nhà / Gia đình', 'House / Family', 'カ・ケ', 'いえ・うち', ['家族', 'かぞく', 'Gia đình', 'family'], ['作家', 'さっか', 'Nhà văn', 'author']],
  ['族', 'people_school', 'TỘC', 'Flag + Arrow = Clan / Family', 'Gia tộc / Nhóm', 'Tribe / Family', 'ゾク', '—', ['家族', 'かぞく', 'Gia đình', 'family'], ['水族館', 'すいぞくかん', 'Thủy cung', 'aquarium']],
  ['親', 'people_school', 'THÂN', 'Stand (立) + Tree (木) + See (見) = Parent / Close', 'Bố mẹ / Thân thiết', 'Parent / Intimate', 'シン', 'おや・した(しい)', ['親切', 'しんせつ', 'Tốt bụng', 'kind'], ['両親', 'りょうしん', 'Bố mẹ', 'both parents']],
  ['兄', 'people_school', 'HUYNH', 'Mouth (口) on legs speaking for siblings = Older brother', 'Anh trai', 'Older brother', 'ケイ', 'あに', ['お兄さん', 'おにいさん', 'Anh trai', 'older brother'], ['兄弟', 'きょうだい', 'Anh chị em', 'siblings']],
  ['弟', 'people_school', 'ĐỆ', 'Bow wrapped in cord = Younger brother', 'Em trai', 'Younger brother', 'テイ・ダイ', 'おとうと', ['弟', 'おとうと', 'Em trai', 'younger brother'], ['兄弟', 'きょうだい', 'Anh chị em', 'siblings']],
  ['姉', 'people_school', 'TỈ', 'Woman (女) + Market (市) = Older sister', 'Chị gái', 'Older sister', 'シ', 'あね', ['お姉さん', 'おねえさん', 'Chị gái', 'older sister'], ['姉妹', 'しまい', 'Chị em gái', 'sisters']],
  ['妹', 'people_school', 'MUỘI', 'Woman (女) + Not yet (未) = Younger sister', 'Em gái', 'Younger sister', 'マイ', 'いもうと', ['妹', 'いもうと', 'Em gái', 'younger sister'], ['姉妹', 'しまい', 'Chị em gái', 'sisters']],
  ['主', 'people_school', 'CHỦ', 'Flame on a lampstand = Master / Main', 'Chủ / Chính', 'Master / Main', 'シュ', 'ぬし・おも', ['主人', 'しゅじん', 'Chồng / Chủ nhà', 'husband / owner'], ['主婦', 'しゅふ', 'Nội trợ', 'homemaker']],
  ['世', 'people_school', 'THẾ', 'Three tens (30 years = 1 generation) = World', 'Thế giới / Đời', 'World / Generation', 'セ・セイ', 'よ', ['世界', 'せかい', 'Thế giới', 'world'], ['お世話', 'おせわ', 'Sự chăm sóc', 'care / help']],
  ['界', 'people_school', 'GIỚI', 'Field (田) + Boundary (介) = World / Realm', 'Giới / Thế giới', 'World / Boundary', 'カイ', '—', ['世界', 'せかい', 'Thế giới', 'world'], ['自然界', 'しぜんかい', 'Thế giới tự nhiên', 'natural world']],
  ['英', 'people_school', 'ANH', 'Grass (艹) + Center (央) = Brilliant / English', 'Tiếng Anh / Xuất sắc', 'English / Brilliant', 'エイ', '—', ['英語', 'えいご', 'Tiếng Anh', 'English'], ['英国', 'えいこく', 'Nước Anh', 'UK']],

  // === TIME, SEASONS & NATURE (14) ===
  ['春', 'nature_place', 'XUÂN', 'Three sprouts + Sun (日) = Spring', 'Mùa xuân', 'Spring', 'シュン', 'はる', ['春', 'はる', 'Mùa xuân', 'spring'], ['春休み', 'はるやすみ', 'Kỳ nghỉ xuân', 'spring break']],
  ['夏', 'nature_place', 'HẠ', 'Walking slowly under summer sun', 'Mùa hè', 'Summer', 'カ', 'なつ', ['夏', 'なつ', 'Mùa hè', 'summer'], ['夏休み', 'なつやすみ', 'Kỳ nghỉ hè', 'summer break']],
  ['秋', 'nature_place', 'THU', 'Grain (禾) + Fire (火) = Autumn harvest', 'Mùa thu', 'Autumn', 'シュウ', 'あき', ['秋', 'あき', 'Mùa thu', 'autumn'], ['秋冬', 'あきふゆ', 'Thu đông', 'autumn & winter']],
  ['冬', 'nature_place', 'ĐÔNG', 'Ice crystals (冫) at year’s end = Winter', 'Mùa đông', 'Winter', 'トウ', 'ふゆ', ['冬', 'ふゆ', 'Mùa đông', 'winter'], ['冬休み', 'ふゆやすみ', 'Kỳ nghỉ đông', 'winter break']],
  ['朝', 'numbers_time', 'TRIỀU', 'Sun rising over grass + Moon fading = Morning', 'Buổi sáng', 'Morning', 'チョウ', 'あさ', ['毎朝', 'まいあさ', 'Mỗi sáng', 'every morning'], ['朝ごはん', 'あさごはん', 'Bữa sáng', 'breakfast']],
  ['昼', 'numbers_time', 'TRÚ', 'Sun (日) at midday peak = Noon / Daytime', 'Buổi trưa', 'Noon / Daytime', 'チュウ', 'ひる', ['昼ごはん', 'ひるごはん', 'Bữa trưa', 'lunch'], ['昼休み', 'ひるやすみ', 'Nghỉ trưa', 'lunch break']],
  ['夜', 'numbers_time', 'DẠ', 'Evening moon (夕) under dark sky = Night', 'Buổi đêm', 'Night', 'ヤ', 'よる・よ', ['今夜', 'こんや', 'Tối nay', 'tonight'], ['夜', 'よる', 'Ban đêm', 'night']],
  ['曜', 'numbers_time', 'DIỆU', 'Sun (日) + Wings + Bird = Day of the week', 'Thứ trong tuần', 'Day of week', 'ヨウ', '—', ['月曜日', 'げつようび', 'Thứ Hai', 'Monday'], ['何曜日', 'なんようび', 'Thứ mấy', 'what day']],
  ['海', 'nature_place', 'HẢI', 'Water (氵) + Every (毎) = Ocean / Sea', 'Biển', 'Sea / Ocean', 'カイ', 'うみ', ['海', 'うみ', 'Biển', 'sea'], ['海外', 'かいがい', 'Nước ngoài', 'overseas']],
  ['池', 'nature_place', 'TRÌ', 'Water (氵) + Also (也) = Pond', 'Cái ao / Hồ nhỏ', 'Pond', 'チ', 'いけ', ['池', 'いけ', 'Cái ao', 'pond'], ['電池', 'でんち', 'Pin', 'battery']],
  ['風', 'nature_place', 'PHONG', 'Wind sweeping through a sail', 'Gió / Phong cách', 'Wind / Style', 'フウ', 'かぜ', ['台風', 'たいふう', 'Cơn bão', 'typhoon'], ['風邪', 'かぜ', 'Cảm cúm', 'a cold']],
  ['光', 'nature_place', 'QUANG', 'Rays of light shining over a person', 'Ánh sáng', 'Light / Ray', 'コウ', 'ひかり・ひか(る)', ['光', 'ひかり', 'Ánh sáng', 'light'], ['観光', 'かんこう', 'Tham quan du lịch', 'sightseeing']],
  ['地', 'nature_place', 'ĐỊA', 'Earth (土) + Also (也) = Ground / Land', 'Đất / Địa phương', 'Ground / Earth', 'チ・ジ', '—', ['地図', 'ちず', 'Bản đồ', 'map'], ['地下鉄', 'ちかてつ', 'Tàu điện ngầm', 'subway']],
  ['図', 'nature_place', 'ĐỒ', 'Map/diagram inside a frame (囗)', 'Bản đồ / Sơ đồ', 'Diagram / Map', 'ズ・ト', 'はか(る)', ['地図', 'ちず', 'Bản đồ', 'map'], ['図書館', 'としょかん', 'Thư viện', 'library']],

  // === TRAVEL, PLACES & DAILY LIFE (14) ===
  ['旅', 'direction_travel', 'LỮ', 'Flag + People marching = Travel / Journey', 'Du lịch', 'Trip / Travel', 'リョ', 'たび', ['旅行', 'りょこう', 'Du lịch', 'travel'], ['旅館', 'りょかん', 'Nhà trọ kiểu Nhật', 'Japanese inn']],
  ['館', 'direction_travel', 'QUÁN', 'Food/shelter (飠) + Official (官) = Public Hall', 'Tòa nhà / Quán', 'Hall / Building', 'カン', 'やかた', ['図書館', 'としょかん', 'Thư viện', 'library'], ['映画館', 'えいがかん', 'Rạp chiếu phim', 'movie theater']],
  ['病', 'direction_travel', 'BỆNH', 'Sickness radical (疒) = Illness', 'Bệnh tật', 'Illness', 'ビョウ', 'や(む)', ['病院', 'びょういん', 'Bệnh viện', 'hospital'], ['病気', 'びょうき', 'Bị ốm', 'sick']],
  ['院', 'direction_travel', 'VIỆN', 'Mound (阝) + Complete (完) = Institution', 'Viện (bệnh viện, cao học)', 'Institution', 'イン', '—', ['病院', 'びょういん', 'Bệnh viện', 'hospital'], ['大学院', 'だいがくいん', 'Cao học', 'graduate school']],
  ['銀', 'direction_travel', 'NGÂN', 'Metal (金) + Good (艮) = Silver / Bank', 'Bạc / Ngân hàng', 'Silver / Bank', 'ギン', '—', ['銀行', 'ぎんこう', 'Ngân hàng', 'bank'], ['銀座', 'ぎんざ', 'Khu Ginza', 'Ginza']],
  ['堂', 'direction_travel', 'ĐƯỜNG', 'Elevated roof over earth = Hall', 'Phòng lớn / Hội trường', 'Hall', 'ドウ', '—', ['食堂', 'しょくどう', 'Nhà ăn', 'cafeteria'], ['講堂', 'こうどう', 'Giảng đường', 'auditorium']],
  ['室', 'direction_travel', 'THẤT', 'Roof (宀) + Arrive (至) = Room', 'Căn phòng', 'Room', 'シツ', 'むろ', ['教室', 'きょうしつ', 'Phòng học', 'classroom'], ['会議室', 'かいぎしつ', 'Phòng họp', 'meeting room']],
  ['都', 'direction_travel', 'ĐÔ', 'Person (者) + City (阝) = Metropolis', 'Đô thị / Thủ đô', 'Metropolis / Capital', 'ト・ツ', 'みやこ', ['都合', 'つごう', 'Sự thuận tiện', 'convenience'], ['東京都', 'とうきょうと', 'Thủ đô Tokyo', 'Tokyo Metropolis']],
  ['運', 'direction_travel', 'VẬN', 'Army (軍) on road (⻌) = Carry / Transport / Luck', 'Vận chuyển / Vận may', 'Carry / Luck', 'ウン', 'はこ(ぶ)', ['運転', 'うんてん', 'Lái xe', 'driving'], ['運動', 'うんどう', 'Tập thể dục', 'exercise']],
  ['転', 'direction_travel', 'CHUYỂN', 'Car (車) + Cloud/Roll (云) = Turn / Roll', 'Chuyển / Lăn', 'Revolve / Turn', 'テン', 'ころ(ぶ)', ['自転車', 'じてんしゃ', 'Xe đạp', 'bicycle'], ['運転', 'うんてん', 'Lái xe', 'driving']],
  ['通', 'direction_travel', 'THÔNG', 'Road (⻌) passing straight through = Pass / Commute', 'Đi qua / Đi làm hằng ngày', 'Pass through / Commute', 'ツウ', 'とお(る)・かよ(う)', ['交通', 'こうつう', 'Giao thông', 'traffic'], ['普通', 'ふつう', 'Bình thường', 'normal / local train']],
  ['進', 'direction_travel', 'TIẾN', 'Bird (隹) moving forward on road (⻌) = Advance', 'Tiến lên', 'Advance / Progress', 'シン', 'すす(む)', ['進みます', 'すすみます', 'Tiến lên', 'advance'], ['進学', 'しんがく', 'Học lên cao', 'advancing to higher school']],
  ['送', 'direction_travel', 'TỐNG', 'Road (⻌) + Hands sending off = Send', 'Gửi đi / Tiễn', 'Send / See off', 'ソウ', 'おく(る)', ['送ります', 'おくります', 'Gửi / tiễn', 'send'], ['送料', 'そうりょう', 'Phí vận chuyển', 'shipping fee']],
  ['急', 'direction_travel', 'CẤP', 'Heart (心) racing fast = Hurry / Urgent', 'Vội vàng / Khẩn cấp', 'Hurry / Urgent', 'キュウ', 'いそ(ぐ)', ['急ぎます', 'いそぎます', 'Vội', 'hurry'], ['急行', 'きゅうこう', 'Tàu tốc hành', 'express train']],

  // === CORE N4 VERBS & ADJECTIVES (16) ===
  ['思', 'actions_adj', 'TƯ', 'Field/Brain (田) + Heart (心) = Think', 'Nghĩ / Cảm thấy', 'Think', 'シ', 'おも(う)', ['思います', 'おもいます', 'Nghĩ là', 'think'], ['思い出', 'おもいで', 'Kỷ niệm', 'memory']],
  ['知', 'actions_adj', 'TRI', 'Arrow (矢) + Mouth (口) = Know quickly', 'Biết', 'Know', 'チ', 'し(る)', ['知っています', 'しっています', 'Biết', 'know'], ['お知らせ', 'おしらせ', 'Thông báo', 'notice']],
  ['考', 'actions_adj', 'KHẢO', 'Elder reflecting deeply = Consider / Think', 'Suy nghĩ / Cân nhắc', 'Consider / Think', 'コウ', 'かんが(える)', ['考えます', 'かんがえます', 'Suy nghĩ', 'think / consider'], ['参考', 'さんこう', 'Tham khảo', 'reference']],
  ['作', 'actions_adj', 'TÁC', 'Person (亻) crafting = Make / Create', 'Làm / Chế tạo', 'Make / Create', 'サク・サ', 'つく(る)', ['作ります', 'つくります', 'Làm / nấu', 'make'], ['作文', 'さくぶん', 'Bài văn', 'essay']],
  ['使', 'actions_adj', 'SỬ', 'Person (亻) + Official = Use', 'Sử dụng', 'Use', 'シ', 'つか(う)', ['使います', 'つかいます', 'Sử dụng', 'use'], ['大使館', 'たいしかん', 'Đại sứ quán', 'embassy']],
  ['始', 'actions_adj', 'THỦY', 'Woman (女) + Platform (台) = Begin', 'Bắt đầu', 'Begin / Start', 'シ', 'はじ(める)・はじ(まる)', ['始まります', 'はじまります', 'Bắt đầu', 'begin'], ['開始', 'かいし', 'Khởi đầu', 'start']],
  ['終', 'actions_adj', 'CHUNG', 'Thread (糸) + Winter (冬) = End', 'Kết thúc', 'End / Finish', 'シュウ', 'お(わる)', ['終わります', 'おわります', 'Kết thúc', 'finish'], ['最終', 'さいしゅう', 'Cuối cùng', 'final']],
  ['開', 'actions_adj', 'KHAI', 'Hands lifting latch on Gate (門) = Open', 'Mở ra', 'Open', 'カイ', 'あ(ける)・ひら(く)', ['開けます', 'あけます', 'Mở', 'open'], ['開始', 'かいし', 'Bắt đầu', 'open / begin']],
  ['閉', 'actions_adj', 'BẾ', 'Bar across Gate (門) = Close', 'Đóng lại', 'Close / Shut', 'ヘイ', 'し(める)・と(じる)', ['閉めます', 'しめます', 'Đóng', 'close'], ['閉店', 'へいてん', 'Đóng cửa hàng', 'closing shop']],
  ['教', 'actions_adj', 'GIÁO', 'Child (子) + Rod/Guide = Teach', 'Dạy học', 'Teach / Educate', 'キョウ', 'おし(える)', ['教えます', 'おしえます', 'Dạy / chỉ cho', 'teach / tell'], ['教室', 'きょうしつ', 'Phòng học', 'classroom']],
  ['習', 'actions_adj', 'TẬP', 'Wings (羽) practicing flying over White (白) = Learn', 'Học tập / Luyện tập', 'Learn / Practice', 'シュウ', 'なら(う)', ['習います', 'ならいます', 'Học (từ ai)', 'learn'], ['練習', 'れんしゅう', 'Luyện tập', 'practice']],
  ['試', 'actions_adj', 'THÍ', 'Words (言) + Ceremony (式) = Test / Try', 'Thử / Thi cử', 'Test / Try', 'シ', 'ため(す)', ['試験', 'しけん', 'Kỳ thi', 'exam'], ['試合', 'しあい', 'Trận đấu', 'match / game']],
  ['験', 'actions_adj', 'NGHIỆM', 'Horse (馬) tested for endurance = Verify / Exam', 'Kiểm nghiệm / Thi', 'Verify / Test', 'ケン', '—', ['試験', 'しけん', 'Kỳ thi', 'exam'], ['経験', 'けいけん', 'Kinh nghiệm', 'experience']],
  ['早', 'actions_adj', 'TẢO', 'Sun (日) just above horizon (十) = Early / Fast', 'Sớm / Nhanh', 'Early / Fast', 'ソウ', 'はや(い)', ['早い', 'はやい', 'Sớm', 'early'], ['早朝', 'そうちょう', 'Sáng sớm', 'early morning']],
  ['強', 'actions_adj', 'CƯỜNG', 'Bow (弓) + Strong insect = Strong / Study', 'Mạnh mẽ / Cố gắng', 'Strong', 'キョウ', 'つよ(い)', ['勉強', 'べんきょう', 'Học bài', 'study'], ['強い', 'つよい', 'Mạnh', 'strong']],
  ['弱', 'actions_adj', 'NHƯỢC', 'Two soft bows = Weak', 'Yếu ớt', 'Weak', 'ジャク', 'よわ(い)', ['弱い', 'よわい', 'Yếu', 'weak'], ['弱点', 'じゃくてん', 'Điểm yếu', 'weak point']],
];

export const N4_KANJI_60: KanjiItem[] = RAW_60_N4_KANJI.map((row) => ({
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
