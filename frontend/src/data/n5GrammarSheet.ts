import { LocalizedText } from '../types/domain';

export interface ParticleRow {
  particle: string;
  reading: string;
  role: LocalizedText;
  exampleJp: string;
  exampleMeaning: LocalizedText;
  pitfall: LocalizedText;
}

export interface GrammarPatternRow {
  unit: number;
  pattern: string;
  meaning: LocalizedText;
  exampleJp: string;
  exampleMeaning: LocalizedText;
}

export const N5_PARTICLES: ParticleRow[] = [
  {
    particle: 'は',
    reading: 'wa',
    role: { vi: 'Đánh dấu chủ đề câu', en: 'Marks the sentence topic' },
    exampleJp: 'わたしは がくせいです。',
    exampleMeaning: { vi: 'Tôi là sinh viên.', en: 'I am a student.' },
    pitfall: { vi: 'Viết は nhưng luôn đọc là "wa".', en: 'Written は, always pronounced "wa".' },
  },
  {
    particle: 'が',
    reading: 'ga',
    role: { vi: 'Chủ ngữ (tồn tại / sở thích / khả năng)', en: 'Subject (existence / likes / ability)' },
    exampleJp: 'ねこが います。すしが すきです。',
    exampleMeaning: { vi: 'Có con mèo. Tôi thích sushi.', en: 'There is a cat. I like sushi.' },
    pitfall: { vi: 'Đi với あります・います・すき・じょうず・わかります.', en: 'Used with あります, います, すき, じょうず, わかります.' },
  },
  {
    particle: 'を',
    reading: 'o',
    role: { vi: 'Tân ngữ trực tiếp của hành động', en: 'Direct object of an action verb' },
    exampleJp: 'コーヒーを のみます。',
    exampleMeaning: { vi: 'Tôi uống cà phê.', en: 'I drink coffee.' },
    pitfall: { vi: 'Không dùng を cho tính từ (すき dùng が).', en: 'Never use を with すき (use が).' },
  },
  {
    particle: 'に',
    reading: 'ni',
    role: { vi: 'Mốc giờ cụ thể / vị trí tồn tại / đích đến', en: 'Specific time / static location / target' },
    exampleJp: '6時に おきます。つくえの うえに ほんが あります。',
    exampleMeaning: { vi: 'Thức dậy lúc 6h. Trên bàn có sách.', en: 'Wake at 6. A book is on the desk.' },
    pitfall: { vi: 'Không dùng に sau きょう・あした・まいにち.', en: 'Never use に after きょう, あした, まいにち.' },
  },
  {
    particle: 'で',
    reading: 'de',
    role: { vi: 'Nơi diễn ra hành động / phương tiện / công cụ', en: 'Action location / transport / tool' },
    exampleJp: 'でんしゃで いきます。としょかんで べんきょうします。',
    exampleMeaning: { vi: 'Đi bằng tàu điện. Học bài ở thư viện.', en: 'Go by train. Study at the library.' },
    pitfall: { vi: 'Phân biệt với に: có hành động (ăn, học, mua) dùng で!', en: 'Action at a place = で; mere existence = に.' },
  },
  {
    particle: 'へ',
    reading: 'e',
    role: { vi: 'Hướng di chuyển (đi / đến / về)', en: 'Direction of movement (go / come / return)' },
    exampleJp: 'あした きょうとへ いきます。',
    exampleMeaning: { vi: 'Ngày mai tôi đi Kyoto.', en: 'Tomorrow I am going to Kyoto.' },
    pitfall: { vi: 'Viết へ nhưng luôn đọc là "e".', en: 'Written へ, always pronounced "e".' },
  },
  {
    particle: 'の',
    reading: 'no',
    role: { vi: 'Nối 2 danh từ (sở hữu / thuộc về)', en: 'Connects two nouns (possession / belonging)' },
    exampleJp: 'さくらだいがくの がくせいです。',
    exampleMeaning: { vi: 'Sinh viên của Đại học Sakura.', en: 'Student of Sakura University.' },
    pitfall: { vi: 'Thứ tự ngược tiếng Việt: [Sở hữu] の [Vật/Người].', en: 'Modifier always comes before の.' },
  },
  {
    particle: 'と',
    reading: 'to',
    role: { vi: 'Liệt kê đầy đủ ("và") / làm cùng ai', en: 'Exhaustive "and" / "together with"' },
    exampleJp: 'ともだちと えいがを みます。',
    exampleMeaning: { vi: 'Xem phim cùng bạn.', en: 'Watch a movie with a friend.' },
    pitfall: { vi: 'Một mình là ひとりで (không dùng と).', en: 'Alone is ひとりで (no と).' },
  },
  {
    particle: 'から・まで',
    reading: 'kara / made',
    role: { vi: 'Từ ~ đến ~ (thời gian / địa điểm) · から còn nghĩa "vì"', en: 'From ~ to ~ (time/place) · から also means "because"' },
    exampleJp: '9時から 5時まで はたらきます。',
    exampleMeaning: { vi: 'Làm việc từ 9 giờ đến 5 giờ.', en: 'Work from 9 to 5.' },
    pitfall: { vi: 'Khi chỉ lý do: [Nguyên nhân] から、[Kết quả].', en: 'For reason: [Reason] から, [Result].' },
  },
  {
    particle: 'も',
    reading: 'mo',
    role: { vi: 'Cũng (thay thế trực tiếp cho は / が / を)', en: 'Also / too (replaces は / が / を)' },
    exampleJp: 'わたしも ベトナムじんです。',
    exampleMeaning: { vi: 'Tôi cũng là người Việt Nam.', en: 'I am also Vietnamese.' },
    pitfall: { vi: 'Không viết はも hay をも — も thay thế hẳn chúng.', en: 'Never write はも or をも; も replaces them.' },
  },
];

export const N5_GRAMMAR_PATTERNS: GrammarPatternRow[] = [
  { unit: 1, pattern: 'N1 は N2 です / じゃありません', meaning: { vi: 'N1 là / không phải là N2', en: 'N1 is / is not N2' }, exampleJp: 'わたしは がくせいです。', exampleMeaning: { vi: 'Tôi là sinh viên.', en: 'I am a student.' } },
  { unit: 2, pattern: 'N を ください', meaning: { vi: 'Cho tôi xin N (gọi món / mua hàng)', en: 'Please give me N' }, exampleJp: 'コーヒーを ひとつ ください。', exampleMeaning: { vi: 'Cho tôi 1 ly cà phê.', en: 'One coffee, please.' } },
  { unit: 3, pattern: 'Vます / Vません / Vました', meaning: { vi: 'Động từ lịch sự: Hiện tại / Phủ định / Quá khứ', en: 'Polite verb: Present / Neg / Past' }, exampleJp: 'にちようびは はたらきません。', exampleMeaning: { vi: 'Chủ Nhật tôi không làm việc.', en: 'I do not work on Sundays.' } },
  { unit: 4, pattern: '[Phương tiện] で [Địa điểm] へ 行きます', meaning: { vi: 'Đi đến đâu bằng phương tiện gì', en: 'Go somewhere by transport' }, exampleJp: 'バスで えきへ いきます。', exampleMeaning: { vi: 'Đi ra ga bằng xe buýt.', en: 'Go to the station by bus.' } },
  { unit: 5, pattern: 'い-adj (～くない) / な-adj (～じゃない)', meaning: { vi: 'Phủ định tính từ đuôi い và đuôi な', en: 'Negative い & な adjectives' }, exampleJp: 'この へやは ひろくないです。', exampleMeaning: { vi: 'Căn phòng này không rộng.', en: 'This room is not spacious.' } },
  { unit: 6, pattern: '[Vị trí] に [Người/Vật] が います・あります', meaning: { vi: 'Có ai (います) / có cái gì (あります) ở đâu', en: 'Someone (います) / something (あります) exists at...' }, exampleJp: 'つくえの うえに ほんが あります。', exampleMeaning: { vi: 'Trên bàn có quyển sách.', en: 'There is a book on the desk.' } },
  { unit: 7, pattern: 'Vて ください', meaning: { vi: 'Xin hãy làm ~', en: 'Please do ~' }, exampleJp: 'ここに なまえを かいて ください。', exampleMeaning: { vi: 'Xin hãy viết tên vào đây.', en: 'Please write your name here.' } },
  { unit: 7, pattern: 'Vて います', meaning: { vi: 'Đang làm ~ / Trạng thái kéo dài', en: 'Is doing ~ / Ongoing state' }, exampleJp: 'いま ほんを よんで います。', exampleMeaning: { vi: 'Bây giờ tôi đang đọc sách.', en: 'I am reading a book now.' } },
  { unit: 7, pattern: 'Vて も いいですか', meaning: { vi: 'Tôi làm ~ có được không? (Xin phép)', en: 'May I do ~? (Permission)' }, exampleJp: 'ここに すわっても いいですか。', exampleMeaning: { vi: 'Tôi ngồi ở đây được không?', en: 'May I sit here?' } },
  { unit: 8, pattern: 'Vないで ください', meaning: { vi: 'Xin đừng làm ~', en: 'Please do not ~' }, exampleJp: 'ここで しゃしんを とらないで ください。', exampleMeaning: { vi: 'Xin đừng chụp ảnh ở đây.', en: 'Please do not take photos here.' } },
  { unit: 8, pattern: 'Vなければ なりません', meaning: { vi: 'Phải làm ~ (bắt buộc)', en: 'Must do ~ (obligation)' }, exampleJp: 'くすりを のまなければ なりません。', exampleMeaning: { vi: 'Phải uống thuốc.', en: 'I must take medicine.' } },
  { unit: 8, pattern: 'V(Từ điển) ことが できます', meaning: { vi: 'Có thể làm ~ (khả năng)', en: 'Can do ~ (ability)' }, exampleJp: 'かんじを よむ ことが できます。', exampleMeaning: { vi: 'Tôi có thể đọc chữ Hán.', en: 'I can read Kanji.' } },
  { unit: 8, pattern: 'V(Từ điển) まえに', meaning: { vi: 'Trước khi làm ~', en: 'Before doing ~' }, exampleJp: 'ねる まえに ほんを よみます。', exampleMeaning: { vi: 'Trước khi ngủ tôi đọc sách.', en: 'I read before sleeping.' } },
  { unit: 9, pattern: 'Vた ことが あります', meaning: { vi: 'Đã từng làm ~ (trải nghiệm)', en: 'Have done ~ before (experience)' }, exampleJp: 'にほんへ いった ことが あります。', exampleMeaning: { vi: 'Tôi đã từng đi Nhật Bản.', en: 'I have been to Japan.' } },
  { unit: 9, pattern: 'Vたり Vたり します', meaning: { vi: 'Lúc thì làm A, lúc thì làm B (liệt kê)', en: 'Do things like A and B' }, exampleJp: 'えいがを みたり、かいものを したり します。', exampleMeaning: { vi: 'Xem phim, mua sắm, v.v.', en: 'Watch movies, shop, etc.' } },
  { unit: 9, pattern: 'A は B より [Adj] / [N] が いちばん', meaning: { vi: 'So sánh hơn (より) & So sánh nhất (いちばん)', en: 'Comparative (より) & Superlative (いちばん)' }, exampleJp: 'でんしゃは バスより はやいです。', exampleMeaning: { vi: 'Tàu điện nhanh hơn xe buýt.', en: 'Trains are faster than buses.' } },
  { unit: 10, pattern: '[Thể thông thường] と おもいます', meaning: { vi: 'Tôi nghĩ rằng ~ (ý kiến)', en: 'I think that ~ (opinion)' }, exampleJp: 'あした あめが ふると おもいます。', exampleMeaning: { vi: 'Tôi nghĩ ngày mai trời sẽ mưa.', en: 'I think it will rain tomorrow.' } },
  { unit: 10, pattern: 'Vたら、～', meaning: { vi: 'Nếu / Sau khi ~ thì...', en: 'If / When ~' }, exampleJp: 'じかんが あったら、あそびましょう。', exampleMeaning: { vi: 'Nếu có thời gian thì đi chơi nhé.', en: 'If we have time, let’s hang out.' } },
];
