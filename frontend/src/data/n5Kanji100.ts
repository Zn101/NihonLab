import { LocalizedText } from '../types/domain';

export type KanjiCategory =
  | 'numbers_time'
  | 'people_school'
  | 'nature_place'
  | 'direction_travel'
  | 'actions_adj';

export interface KanjiExample {
  word: string;
  reading: string;
  meaning: LocalizedText;
}

export interface KanjiItem {
  char: string;
  category: KanjiCategory;
  hanViet: string;
  mnemonicEn: string;
  meaning: LocalizedText;
  onyomi: string;
  kunyomi: string;
  examples: [KanjiExample, KanjiExample];
}

export const KANJI_CATEGORIES: { id: 'all' | KanjiCategory; label: LocalizedText }[] = [
  { id: 'all', label: { vi: 'Tất cả (100 chữ)', en: 'All (100 Kanji)' } },
  { id: 'numbers_time', label: { vi: 'Số đếm & Thời gian (24)', en: 'Numbers & Time (24)' } },
  { id: 'people_school', label: { vi: 'Con người & Trường học (18)', en: 'People & School (18)' } },
  { id: 'nature_place', label: { vi: 'Tự nhiên & Không gian (20)', en: 'Nature & Space (20)' } },
  { id: 'direction_travel', label: { vi: 'Phương hướng & Di chuyển (16)', en: 'Direction & Travel (16)' } },
  { id: 'actions_adj', label: { vi: 'Động từ & Tính từ (22)', en: 'Verbs & Adjectives (22)' } },
];

type RawKanjiTuple = [
  string, // char
  KanjiCategory,
  string, // hanViet
  string, // mnemonicEn
  string, // meaningVi
  string, // meaningEn
  string, // onyomi
  string, // kunyomi
  [string, string, string, string], // ex1: word, reading, vi, en
  [string, string, string, string]  // ex2: word, reading, vi, en
];

const RAW_100_KANJI: RawKanjiTuple[] = [
  // === 1. NUMBERS & TIME (24) ===
  ['一', 'numbers_time', 'NHẤT', 'One single horizontal stroke', 'Số 1', 'One', 'イチ', 'ひと(つ)', ['一つ', 'ひとつ', '1 cái', 'one item'], ['一月', 'いちがつ', 'Tháng 1', 'January']],
  ['二', 'numbers_time', 'NHỊ', 'Two horizontal strokes', 'Số 2', 'Two', 'ニ', 'ふた(つ)', ['二つ', 'ふたつ', '2 cái', 'two items'], ['二人', 'ふたり', '2 người', 'two people']],
  ['三', 'numbers_time', 'TAM', 'Three horizontal strokes', 'Số 3', 'Three', 'サン', 'みっ(つ)', ['三つ', 'みっつ', '3 cái', 'three items'], ['三人', 'さんにん', '3 người', 'three people']],
  ['四', 'numbers_time', 'TỨ', 'Box with legs inside (4 corners)', 'Số 4', 'Four', 'シ', 'よん・よっ(つ)', ['四時', 'よじ', '4 giờ', '4 o’clock'], ['四月', 'しがつ', 'Tháng 4', 'April']],
  ['五', 'numbers_time', 'NGŨ', 'Five strokes forming a balanced grid', 'Số 5', 'Five', 'ゴ', 'いつ(つ)', ['五つ', 'いつつ', '5 cái', 'five items'], ['五分', 'ごふん', '5 phút', '5 minutes']],
  ['六', 'numbers_time', 'LỤC', 'Lid with two legs standing', 'Số 6', 'Six', 'ロク', 'むっ(つ)', ['六時', 'ろくじ', '6 giờ', '6 o’clock'], ['六月', 'ろくがつ', 'Tháng 6', 'June']],
  ['七', 'numbers_time', 'THẤT', 'Upside-down 7 with a cross stroke', 'Số 7', 'Seven', 'シチ', 'なな(つ)', ['七時', 'しちじ', '7 giờ', '7 o’clock'], ['七つ', 'ななつ', '7 cái', 'seven items']],
  ['八', 'numbers_time', 'BÁT', 'Two strokes splitting outward', 'Số 8', 'Eight', 'ハチ', 'やっ(つ)', ['八時', 'はちじ', '8 giờ', '8 o’clock'], ['八百円', 'はっぴゃくえん', '800 yên', '800 yen']],
  ['九', 'numbers_time', 'CỬU', 'Curved hook reaching 9', 'Số 9', 'Nine', 'キュウ・ク', 'ここの(つ)', ['九時', 'くじ', '9 giờ', '9 o’clock'], ['九月', 'くがつ', 'Tháng 9', 'September']],
  ['十', 'numbers_time', 'THẬP', 'Cross of ten fingers', 'Số 10', 'Ten', 'ジュウ', 'とお', ['十分', 'じゅっぷん', '10 phút', '10 minutes'], ['十日', 'とおか', 'Ngày 10', '10th day']],
  ['百', 'numbers_time', 'BÁCH', 'One (一) over white (白) = 100', 'Một trăm', 'Hundred', 'ヒャク', '—', ['三百', 'さんびゃく', '300', '300'], ['六百', 'ろっぴゃく', '600', '600']],
  ['千', 'numbers_time', 'THIÊN', 'Ten (十) with a slash on top = 1,000', 'Một nghìn', 'Thousand', 'セン', 'ち', ['千円', 'せんえん', '1.000 yên', '1,000 yen'], ['三千', 'さんぜん', '3.000', '3,000']],
  ['万', 'numbers_time', 'VẠN', 'Ten thousand (10,000)', 'Mười nghìn (vạn)', 'Ten thousand', 'マン', '—', ['一万円', 'いちまんえん', '10.000 yên', '10,000 yen'], ['万年筆', 'まんねんひつ', 'Bút máy', 'fountain pen']],
  ['円', 'numbers_time', 'VIÊN', 'Round coin shape = Yen', 'Yên Nhật / Tròn', 'Yen / Circle', 'エン', 'まる(い)', ['百円', 'ひゃくえん', '100 yên', '100 yen'], ['四百円', 'よんひゃくえん', '400 yên', '400 yen']],
  ['日', 'numbers_time', 'NHẬT', 'Window framing the sun', 'Ngày / Mặt trời', 'Day / Sun', 'ニチ・ジツ', 'ひ・か', ['日本', 'にほん', 'Nhật Bản', 'Japan'], ['日曜日', 'にちようび', 'Chủ Nhật', 'Sunday']],
  ['時', 'numbers_time', 'THỜI', 'Sun (日) + Temple (寺) bell = Hour', 'Giờ / Thời gian', 'Time / Hour', 'ジ', 'とき', ['時間', 'じかん', 'Thời gian', 'time / duration'], ['何時', 'なんじ', 'Mấy giờ', 'what time']],
  ['分', 'numbers_time', 'PHÂN', 'Eight (八) + Knife (刀) = Divide / Minute', 'Phút / Hiểu / Chia', 'Minute / Understand', 'フン・ブン', 'わ(かる)', ['五分', 'ごふん', '5 phút', '5 minutes'], ['分かります', 'わかります', 'Hiểu', 'understand']],
  ['年', 'numbers_time', 'NIÊN', 'Harvest grain cycle = 1 Year', 'Năm', 'Year', 'ネン', 'とし', ['今年', 'ことし', 'Năm nay', 'this year'], ['去年', 'きょねん', 'Năm ngoái', 'last year']],
  ['半', 'numbers_time', 'BÁN', 'Splitting right down the middle = Half', 'Một nửa / Rưỡi', 'Half', 'ハン', 'なか(ば)', ['九時半', 'くじはん', '9 giờ rưỡi', '9:30'], ['半分', 'はんぶん', 'Một nửa', 'half']],
  ['今', 'numbers_time', 'KIM', 'Roof over the present moment', 'Bây giờ', 'Now', 'コン', 'いま', ['今日', 'きょう', 'Hôm nay', 'today'], ['今月', 'こんげつ', 'Tháng này', 'this month']],
  ['先', 'numbers_time', 'TIÊN', 'Feet walking ahead = Previous / Ahead', 'Trước', 'Before / Ahead', 'セン', 'さき', ['先生', 'せんせい', 'Giáo viên', 'teacher'], ['先週', 'せんしゅう', 'Tuần trước', 'last week']],
  ['来', 'numbers_time', 'LAI', 'Wheat growing toward you = Come / Next', 'Đến / Tới', 'Come / Next', 'ライ', 'く(る)', ['来週', 'らいしゅう', 'Tuần sau', 'next week'], ['来ます', 'きます', 'Đến', 'come']],
  ['毎', 'numbers_time', 'MỖI', 'Every day like a mother’s routine', 'Mỗi', 'Every', 'マイ', '—', ['毎日', 'まいにち', 'Mỗi ngày', 'every day'], ['毎朝', 'まいあさ', 'Mỗi sáng', 'every morning']],
  ['週', 'numbers_time', 'CHU', 'Road (⻌) going around a full cycle = Week', 'Tuần', 'Week', 'シュウ', '—', ['今週', 'こんしゅう', 'Tuần này', 'this week'], ['週末', 'しゅうまつ', 'Cuối tuần', 'weekend']],

  // === 2. PEOPLE & SCHOOL (18) ===
  ['人', 'people_school', 'NHÂN', 'Two legs walking = Person', 'Người', 'Person', 'ジン・ニン', 'ひと', ['日本人', 'にほんじん', 'Người Nhật', 'Japanese person'], ['一人', 'ひとり', '1 người', 'one person']],
  ['男', 'people_school', 'NAM', 'Rice field (田) + Power (力) = Man', 'Đàn ông / Nam', 'Man / Male', 'ダン', 'おとこ', ['男の人', 'おとこのひと', 'Người đàn ông', 'man'], ['男の子', 'おとこのこ', 'Bé trai', 'boy']],
  ['女', 'people_school', 'NỮ', 'Graceful seated figure = Woman', 'Phụ nữ / Nữ', 'Woman / Female', 'ジョ', 'おんな', ['女の人', 'おんなのひと', 'Người phụ nữ', 'woman'], ['女の子', 'おんなのこ', 'Bé gái', 'girl']],
  ['子', 'people_school', 'TỬ', 'Baby with outstretched arms = Child', 'Trẻ con / Con', 'Child', 'シ', 'こ', ['子ども', 'こども', 'Trẻ em', 'child'], ['電子', 'でんし', 'Điện tử', 'electronic']],
  ['父', 'people_school', 'PHỤ', 'Two crossed axes = Father', 'Bố / Cha', 'Father', 'フ', 'ちち', ['お父さん', 'おとうさん', 'Bố (người khác)', 'father'], ['父', 'ちち', 'Bố tôi', 'my father']],
  ['母', 'people_school', 'MẪU', 'Mother cradling life', 'Mẹ', 'Mother', 'ボ', 'はは', ['お母さん', 'おかあさん', 'Mẹ (người khác)', 'mother'], ['母', 'はは', 'Mẹ tôi', 'my mother']],
  ['友', 'people_school', 'HỮU', 'Two hands helping each other = Friend', 'Bạn bè', 'Friend', 'ユウ', 'とも', ['友達', 'ともだち', 'Bạn bè', 'friend'], ['友人', 'ゆうじん', 'Bạn hữu', 'friend (formal)']],
  ['生', 'people_school', 'SINH', 'Sprout rising from earth = Life', 'Sống / Sinh ra', 'Life / Birth', 'セイ', 'い(きる)・う(まれる)', ['学生', 'がくせい', 'Sinh viên', 'student'], ['誕生日', 'たんじょうび', 'Sinh nhật', 'birthday']],
  ['学', 'people_school', 'HỌC', 'Child (子) under a school roof = Study', 'Học tập', 'Study / Learning', 'ガク', 'まな(ぶ)', ['大学', 'だいがく', 'Đại học', 'university'], ['学校', 'がっこう', 'Trường học', 'school']],
  ['名', 'people_school', 'DANH', 'Evening (夕) + Mouth (口) calling a name', 'Tên / Danh', 'Name', 'メイ', 'な', ['名前', 'なまえ', 'Tên', 'name'], ['有名', 'ゆうめい', 'Nổi tiếng', 'famous']],
  ['校', 'people_school', 'HIỆU', 'Tree (木) + Crossed beams = School building', 'Trường học', 'School', 'コウ', '—', ['学校', 'がっこう', 'Trường học', 'school'], ['高校', 'こうこう', 'Trường cấp 3', 'high school']],
  ['会', 'people_school', 'HỘI', 'People gathering under one roof = Meet', 'Gặp gỡ / Hội', 'Meet / Society', 'カイ', 'あ(う)', ['会社', 'かいしゃ', 'Công ty', 'company'], ['会います', 'あいます', 'Gặp', 'meet']],
  ['社', 'people_school', 'XÃ', 'Altar (礻) + Earth (土) = Shrine / Firm', 'Công ty / Xã hội', 'Company / Shrine', 'シャ', 'やしろ', ['社員', 'しゃいん', 'Nhân viên công ty', 'company staff'], ['会社員', 'かいしゃいん', 'Nhân viên văn phòng', 'office worker']],
  ['員', 'people_school', 'VIÊN', 'Mouth (口) + Shell/Pay (貝) = Member', 'Thành viên / Nhân viên', 'Member / Staff', 'イン', '—', ['店員', 'てんいん', 'Nhân viên quán', 'shop clerk'], ['駅員', 'えきいん', 'Nhân viên nhà ga', 'station staff']],
  ['語', 'people_school', 'NGỮ', 'Words (言) + Five (五) + Mouth (口) = Language', 'Ngôn ngữ / Tiếng', 'Language', 'ゴ', 'かた(る)', ['日本語', 'にほんご', 'Tiếng Nhật', 'Japanese'], ['英語', 'えいご', 'Tiếng Anh', 'English']],
  ['本', 'people_school', 'BẢN', 'Tree (木) with root marked = Book / Origin', 'Sách / Gốc', 'Book / Origin', 'ホン', 'もと', ['本', 'ほん', 'Quyển sách', 'book'], ['本屋', 'ほんや', 'Hiệu sách', 'bookstore']],
  ['国', 'people_school', 'QUỐC', 'Jewel (玉) inside borders (囗) = Country', 'Đất nước', 'Country', 'コク', 'くに', ['外国', 'がいこく', 'Nước ngoài', 'foreign country'], ['中国', 'ちゅうごく', 'Trung Quốc', 'China']],
  ['何', 'people_school', 'HÀ', 'Person (亻) asking what to carry', 'Cái gì / Mấy', 'What', 'カ', 'なに・なん', ['何時', 'なんじ', 'Mấy giờ', 'what time'], ['何人', 'なんにん', 'Mấy người', 'how many people']],

  // === 3. NATURE & SPACE (20) ===
  ['山', 'nature_place', 'SƠN', 'Three mountain peaks', 'Núi', 'Mountain', 'サン', 'やま', ['富士山', 'ふじさん', 'Núi Phú Sĩ', 'Mt. Fuji'], ['山', 'やま', 'Ngọn núi', 'mountain']],
  ['川', 'nature_place', 'XUYÊN', 'Three flowing river streams', 'Sông', 'River', 'セン', 'かわ', ['川', 'かわ', 'Con sông', 'river'], ['山川', 'やまかわ', 'Núi sông', 'mountains & rivers']],
  ['田', 'nature_place', 'ĐIỀN', 'Four plots of a rice paddy', 'Ruộng lúa', 'Rice field', 'デン', 'た', ['山田', 'やまだ', 'Họ Yamada', 'Yamada (name)'], ['田んぼ', 'たんぼ', 'Cánh đồng lúa', 'paddy field']],
  ['木', 'nature_place', 'MỘC', 'Trunk, branches, and roots of a tree', 'Cây / Gỗ', 'Tree / Wood', 'モク', 'き', ['木曜日', 'もくようび', 'Thứ Năm', 'Thursday'], ['木', 'き', 'Cái cây', 'tree']],
  ['林', 'nature_place', 'LÂM', 'Two trees side by side = Woods', 'Rừng thưa', 'Woods', 'リン', 'はやし', ['林', 'はやし', 'Rừng nhỏ', 'woods'], ['小林', 'こばやし', 'Họ Kobayashi', 'Kobayashi (name)']],
  ['森', 'nature_place', 'SÂM', 'Three trees together = Deep forest', 'Rừng rậm', 'Forest', 'シン', 'もり', ['森', 'もり', 'Khu rừng rậm', 'forest'], ['森林', 'しんりん', 'Rừng núi', 'woods & forests']],
  ['花', 'nature_place', 'HOA', 'Grass (艹) + Change (化) = Flower', 'Hoa', 'Flower', 'カ', 'はな', ['花見', 'はなみ', 'Ngắm hoa anh đào', 'cherry blossom viewing'], ['花屋', 'はなや', 'Tiệm hoa', 'flower shop']],
  ['天', 'nature_place', 'THIÊN', 'One (一) above Big (大) = Heaven / Sky', 'Trời', 'Heaven / Sky', 'テン', 'あま', ['天気', 'てんき', 'Thời tiết', 'weather'], ['天ぷら', 'てんぷら', 'Món Tempura', 'tempura']],
  ['気', 'nature_place', 'KHÍ', 'Rising steam = Spirit / Air', 'Khí / Tinh thần', 'Spirit / Air', 'キ', '—', ['元気', 'げんき', 'Khỏe mạnh', 'healthy / energetic'], ['天気', 'てんき', 'Thời tiết', 'weather']],
  ['雨', 'nature_place', 'VŨ', 'Cloud with four falling raindrops', 'Mưa', 'Rain', 'ウ', 'あめ', ['雨', 'あめ', 'Cơn mưa', 'rain'], ['大雨', 'おおあめ', 'Mưa lớn', 'heavy rain']],
  ['雪', 'nature_place', 'TUYẾT', 'Rain (雨) you can sweep = Snow', 'Tuyết', 'Snow', 'セツ', 'ゆき', ['雪', 'ゆき', 'Tuyết', 'snow'], ['大雪', 'おおゆき', 'Tuyết rơi dày', 'heavy snow']],
  ['空', 'nature_place', 'KHÔNG', 'Cave (穴) + Work (工) = Open sky / Empty', 'Bầu trời / Trống', 'Sky / Empty', 'クウ', 'そら・あ(く)', ['空', 'そら', 'Bầu trời', 'sky'], ['空港', 'くうこう', 'Sân bay', 'airport']],
  ['水', 'nature_place', 'THỦY', 'Splashing stream of water', 'Nước', 'Water', 'スイ', 'みず', ['水', 'みず', 'Nước lạnh', 'water'], ['水曜日', 'すいようび', 'Thứ Tư', 'Wednesday']],
  ['火', 'nature_place', 'HỎA', 'Dancing flames of fire', 'Lửa', 'Fire', 'カ', 'ひ', ['火曜日', 'かようび', 'Thứ Ba', 'Tuesday'], ['花火', 'はなび', 'Pháo hoa', 'fireworks']],
  ['土', 'nature_place', 'THỔ', 'Sprout emerging from soil', 'Đất', 'Earth / Soil', 'ド・ト', 'つち', ['土曜日', 'どようび', 'Thứ Bảy', 'Saturday'], ['お土産', 'おみやげ', 'Quà lưu niệm', 'souvenir']],
  ['金', 'nature_place', 'KIM', 'Gold nuggets buried under a mountain', 'Vàng / Tiền', 'Gold / Money', 'キン', 'かね', ['お金', 'おかね', 'Tiền', 'money'], ['金曜日', 'きんようび', 'Thứ Sáu', 'Friday']],
  ['上', 'nature_place', 'THƯỢNG', 'Indicator pointing above the line', 'Trên / Lên', 'Up / Above', 'ジョウ', 'うえ・あ(がる)', ['上', 'うえ', 'Bên trên', 'above / on top'], ['上手', 'じょうず', 'Giỏi, khéo', 'skillful']],
  ['下', 'nature_place', 'HẠ', 'Indicator pointing below the line', 'Dưới / Xuống', 'Down / Below', 'カ・ゲ', 'した・さが(る)', ['下', 'した', 'Bên dưới', 'under / below'], ['地下鉄', 'ちかてつ', 'Tàu điện ngầm', 'subway']],
  ['左', 'nature_place', 'TẢ', 'Hand holding craft tool (工) = Left', 'Bên trái', 'Left', 'サ', 'ひだり', ['左', 'ひだり', 'Bên trái', 'left'], ['左手', 'ひだりて', 'Tay trái', 'left hand']],
  ['右', 'nature_place', 'HỮU', 'Hand bringing food to mouth (口) = Right', 'Bên phải', 'Right', 'ウ・ユウ', 'みぎ', ['右', 'みぎ', 'Bên phải', 'right'], ['右手', 'みぎて', 'Tay phải', 'right hand']],

  // === 4. DIRECTION & TRAVEL (16) ===
  ['中', 'direction_travel', 'TRUNG', 'Line piercing the exact center', 'Bên trong / Giữa', 'Inside / Middle', 'チュウ', 'なか', ['中', 'なか', 'Bên trong', 'inside'], ['一日中', 'いちにちじゅう', 'Cả ngày', 'all day']],
  ['外', 'direction_travel', 'NGOẠI', 'Evening (夕) + Divination (卜) = Outside', 'Bên ngoài', 'Outside', 'ガイ', 'そと', ['外', 'そと', 'Bên ngoài', 'outside'], ['外国人', 'がいこくじん', 'Người nước ngoài', 'foreigner']],
  ['前', 'direction_travel', 'TIỀN', 'Moving forward = Front / Before', 'Phía trước / Trước', 'Front / Before', 'ゼン', 'まえ', ['前', 'まえ', 'Phía trước', 'in front'], ['午前', 'ごぜん', 'Buổi sáng (AM)', 'AM / morning']],
  ['後', 'direction_travel', 'HẬU', 'Steps lagging behind = Back / After', 'Phía sau / Sau', 'Back / After', 'ゴ・コウ', 'うし(ろ)・あと', ['後ろ', 'うしろ', 'Phía sau', 'behind'], ['午後', 'ごご', 'Buổi chiều (PM)', 'PM / afternoon']],
  ['北', 'direction_travel', 'BẮC', 'Two people sitting back to back from cold North', 'Hướng Bắc', 'North', 'ホク', 'きた', ['北口', 'きたぐち', 'Cửa Bắc', 'North exit'], ['北海道', 'ほっかいどう', 'Hokkaido', 'Hokkaido']],
  ['南', 'direction_travel', 'NAM', 'Warm sunny shelter = South', 'Hướng Nam', 'South', 'ナン', 'みなみ', ['南口', 'みなみぐち', 'Cửa Nam', 'South exit'], ['南', 'みなみ', 'Phía Nam', 'south']],
  ['東', 'direction_travel', 'ĐÔNG', 'Sun (日) rising behind a tree (木) = East', 'Hướng Đông', 'East', 'トウ', 'ひがし', ['東京', 'とうきょう', 'Tokyo', 'Tokyo'], ['東口', 'ひがしぐち', 'Cửa Đông', 'East exit']],
  ['西', 'direction_travel', 'TÂY', 'Bird nesting at sunset = West', 'Hướng Tây', 'West', 'セイ・サイ', 'にし', ['西口', 'にしぐち', 'Cửa Tây', 'West exit'], ['関西', 'かんさい', 'Vùng Kansai', 'Kansai region']],
  ['出', 'direction_travel', 'XUẤT', 'Two mountains stacked = Exit / Go out', 'Ra ngoài / Xuất', 'Exit / Go out', 'シュツ', 'で(る)・だ(す)', ['出口', 'でぐち', 'Lối ra', 'exit'], ['出ます', 'でます', 'Đi ra', 'leave / exit']],
  ['入', 'direction_travel', 'NHẬP', 'Arrow entering a tent = Enter', 'Đi vào / Nhập', 'Enter', 'ニュウ', 'はい(る)・い(れる)', ['入口', 'いりぐち', 'Lối vào', 'entrance'], ['入ります', 'はいります', 'Đi vào', 'enter']],
  ['口', 'direction_travel', 'KHẨU', 'Square open mouth / doorway', 'Miệng / Cửa ra vào', 'Mouth / Gate', 'コウ', 'くち', ['入口', 'いりぐち', 'Lối vào', 'entrance'], ['出口', 'でぐち', 'Lối ra', 'exit']],
  ['駅', 'direction_travel', 'DỊCH', 'Horse (馬) relay stop = Train station', 'Nhà ga', 'Station', 'エキ', '—', ['駅', 'えき', 'Nhà ga', 'station'], ['駅前', 'えきまえ', 'Trước nhà ga', 'in front of station']],
  ['道', 'direction_travel', 'ĐẠO', 'Neck/Head (首) walking on road (⻌)', 'Con đường', 'Road / Way', 'ドウ', 'みち', ['道', 'みち', 'Con đường', 'road / street'], ['北海道', 'ほっかいどう', 'Hokkaido', 'Hokkaido']],
  ['車', 'direction_travel', 'XA', 'Top-down view of a wheeled cart', 'Xe cộ', 'Car / Vehicle', 'シャ', 'くるま', ['車', 'くるま', 'Ô tô', 'car'], ['自転車', 'じてんしゃ', 'Xe đạp', 'bicycle']],
  ['電', 'direction_travel', 'ĐIỆN', 'Rain (雨) + Lightning bolt = Electricity', 'Điện', 'Electricity', 'デン', '—', ['電車', 'でんしゃ', 'Tàu điện', 'train'], ['電話', 'でんわ', 'Điện thoại', 'telephone']],
  ['店', 'direction_travel', 'ĐIẾM', 'Roof (广) + Counter (占) = Shop', 'Cửa hàng / Quán', 'Shop / Store', 'テン', 'みせ', ['店', 'みせ', 'Cửa hàng', 'shop'], ['喫茶店', 'きっさてん', 'Quán cà phê', 'coffee shop']],

  // === 5. VERBS & ADJECTIVES (22) ===
  ['行', 'actions_adj', 'HÀNH', 'Crossroads = Go', 'Đi', 'Go', 'コウ', 'い(く)', ['行きます', 'いきます', 'Đi', 'go'], ['銀行', 'ぎんこう', 'Ngân hàng', 'bank']],
  ['帰', 'actions_adj', 'QUY', 'Broom sweeping home = Return home', 'Về nhà', 'Return home', 'キ', 'かえ(る)', ['帰ります', 'かえります', 'Trở về', 'return home'], ['帰国', 'きこく', 'Về nước', 'return to home country']],
  ['見', 'actions_adj', 'KIẾN', 'Big eye (目) on legs = See / Watch', 'Xem / Nhìn', 'See / Look', 'ケン', 'み(る)', ['見ます', 'みます', 'Xem / nhìn', 'watch / see'], ['花見', 'はなみ', 'Ngắm hoa', 'flower viewing']],
  ['聞', 'actions_adj', 'VĂN', 'Ear (耳) listening at a gate (門)', 'Nghe / Hỏi', 'Hear / Ask', 'ブン', 'き(く)', ['聞きます', 'ききます', 'Nghe / hỏi', 'listen / ask'], ['新聞', 'しんぶん', 'Báo giấy', 'newspaper']],
  ['食', 'actions_adj', 'THỰC', 'Roof over good food = Eat', 'Ăn', 'Eat / Food', 'ショク', 'た(べる)', ['食べます', 'たべます', 'Ăn', 'eat'], ['食堂', 'しょくどう', 'Nhà ăn', 'cafeteria']],
  ['飲', 'actions_adj', 'ẨM', 'Food radical (飠) + Open mouth (欠) = Drink', 'Uống', 'Drink', 'イン', 'の(む)', ['飲みます', 'のみます', 'Uống', 'drink'], ['飲み物', 'のみもの', 'Đồ uống', 'beverage']],
  ['書', 'actions_adj', 'THƯ', 'Brush writing words on paper', 'Viết', 'Write', 'ショ', 'か(く)', ['書きます', 'かきます', 'Viết', 'write'], ['辞書', 'じしょ', 'Từ điển', 'dictionary']],
  ['読', 'actions_adj', 'ĐỘC', 'Words (言) + Sell (売) = Read aloud', 'Đọc', 'Read', 'ドク', 'よ(む)', ['読みます', 'よみます', 'Đọc', 'read'], ['読書', 'どくしょ', 'Đọc sách', 'reading']],
  ['話', 'actions_adj', 'THOẠI', 'Words (言) + Tongue (舌) = Speak', 'Nói chuyện', 'Speak / Story', 'ワ', 'はな(す)・はなし', ['話します', 'はなします', 'Nói chuyện', 'speak'], ['電話', 'でんわ', 'Điện thoại', 'phone']],
  ['買', 'actions_adj', 'MÃI', 'Net (罒) + Shell/Money (貝) = Buy', 'Mua', 'Buy', 'バイ', 'か(う)', ['買います', 'かいます', 'Mua', 'buy'], ['買い物', 'かいもの', 'Mua sắm', 'shopping']],
  ['休', 'actions_adj', 'HƯU', 'Person (亻) leaning against a tree (木) = Rest', 'Nghỉ ngơi', 'Rest / Holiday', 'キュウ', 'やす(む)', ['休みます', 'やすみます', 'Nghỉ', 'rest / take off'], ['休み', 'やすみ', 'Ngày nghỉ', 'holiday / day off']],
  ['立', 'actions_adj', 'LẬP', 'Person standing firmly on the ground', 'Đứng lên', 'Stand', 'リツ', 'た(つ)', ['立ちます', 'たちます', 'Đứng', 'stand'], ['国立', 'こくりつ', 'Quốc lập', 'national']],
  ['大', 'actions_adj', 'ĐẠI', 'Person stretching arms wide = Big', 'To / Lớn', 'Big / Large', 'ダイ・タイ', 'おお(きい)', ['大きい', 'おおきい', 'To lớn', 'big'], ['大学', 'だいがく', 'Đại học', 'university']],
  ['小', 'actions_adj', 'TIỂU', 'Small line divided into tiny pieces', 'Nhỏ / Bé', 'Small', 'ショウ', 'ちい(さい)', ['小さい', 'ちいさい', 'Nhỏ bé', 'small'], ['小学校', 'しょうがっこう', 'Trường tiểu học', 'elementary school']],
  ['高', 'actions_adj', 'CAO', 'Tall pagoda tower = High / Expensive', 'Cao / Đắt', 'High / Expensive', 'コウ', 'たか(い)', ['高い', 'たかい', 'Cao / đắt', 'tall / expensive'], ['高校', 'こうこう', 'Trường cấp 3', 'high school']],
  ['安', 'actions_adj', 'AN', 'Woman (女) safe under a roof (宀) = Cheap / Safe', 'Rẻ / An toàn', 'Cheap / Peaceful', 'アン', 'やす(い)', ['安い', 'やすい', 'Rẻ', 'cheap'], ['安心', 'あんしん', 'Yên tâm', 'relief']],
  ['新', 'actions_adj', 'TÂN', 'Cutting fresh wood (木) with axe (斤) = New', 'Mới', 'New', 'シン', 'あたら(しい)', ['新しい', 'あたらしい', 'Mới', 'new'], ['新聞', 'しんぶん', 'Báo mới', 'newspaper']],
  ['古', 'actions_adj', 'CỔ', 'Ten (十) generations of mouth (口) = Old', 'Cũ', 'Old', 'コ', 'ふる(い)', ['古い', 'ふるい', 'Cũ kỹ', 'old (things)'], ['中古', 'ちゅうこ', 'Đồ cũ', 'secondhand']],
  ['長', 'actions_adj', 'TRƯỜNG', 'Flowing long hair = Long / Chief', 'Dài / Trưởng', 'Long / Leader', 'チョウ', 'なが(い)', ['長い', 'ながい', 'Dài', 'long'], ['社長', 'しゃちょう', 'Giám đốc', 'company president']],
  ['多', 'actions_adj', 'ĐA', 'Two evenings (夕) stacked = Many', 'Nhiều', 'Many / Much', 'タ', 'おお(い)', ['多い', 'おおい', 'Nhiều', 'many'], ['多分', 'たぶん', 'Có lẽ', 'probably']],
  ['白', 'actions_adj', 'BẠCH', 'Ray of light on the sun = White', 'Màu trắng', 'White', 'ハク', 'しろ(い)', ['白い', 'しろい', 'Màu trắng', 'white'], ['面白い', 'おもしろい', 'Thú vị', 'interesting']],
  ['黒', 'actions_adj', 'HẮC', 'Soot from fire (灬) on a chimney = Black', 'Màu đen', 'Black', 'コク', 'くろ(い)', ['黒い', 'くろい', 'Màu đen', 'black'], ['黒板', 'こくばん', 'Bảng đen', 'blackboard']],
];

export const N5_KANJI_100: KanjiItem[] = RAW_100_KANJI.map((row) => ({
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
