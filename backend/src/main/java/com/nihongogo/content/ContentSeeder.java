package com.nihongogo.content;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nihongogo.assessment.*;
import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.DomainEnums.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.util.List;

/**
 * Idempotent Git-tracked Content Seeder (Phase 1 + Phase 2).
 * Seeds demo accounts, N5 course, Units 0–3, Unit 1 cards, and N5-Style Practice Checkpoint 1.
 */
@Component
public class ContentSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ContentSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CourseRepository courseRepository;
    private final UnitRepository unitRepository;
    private final LearningCardRepository learningCardRepository;
    private final QuestionSetRepository questionSetRepository;
    private final QuestionRepository questionRepository;
    private final QuestionSetItemRepository questionSetItemRepository;
    private final ObjectMapper objectMapper;

    public ContentSeeder(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            CourseRepository courseRepository,
            UnitRepository unitRepository,
            LearningCardRepository learningCardRepository,
            QuestionSetRepository questionSetRepository,
            QuestionRepository questionRepository,
            QuestionSetItemRepository questionSetItemRepository,
            ObjectMapper objectMapper
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.courseRepository = courseRepository;
        this.unitRepository = unitRepository;
        this.learningCardRepository = learningCardRepository;
        this.questionSetRepository = questionSetRepository;
        this.questionRepository = questionRepository;
        this.questionSetItemRepository = questionSetItemRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        seedDemoUsers();
        Course n5 = ensureN5Course();
        UnitEntity unit1 = ensureUnits0To3(n5);
        ensureUnit1Cards(unit1);
        ensureCheckpoint1(n5, unit1);
    }

    private void seedDemoUsers() {
        if (!userRepository.existsByEmail("learner@nihongogo.local")) {
            User learner = new User();
            learner.setEmail("learner@nihongogo.local");
            learner.setPasswordHash(passwordEncoder.encode("password123"));
            learner.setFullName("Demo Learner");
            learner.setRole(UserRole.LEARNER);
            learner.setUiLocale("vi");
            learner.setTimezone("Asia/Ho_Chi_Minh");
            userRepository.save(learner);
            log.info("Seeded demo learner: learner@nihongogo.local / password123");
        }
        if (!userRepository.existsByEmail("admin@nihongogo.local")) {
            User admin = new User();
            admin.setEmail("admin@nihongogo.local");
            admin.setPasswordHash(passwordEncoder.encode("admin1234"));
            admin.setFullName("Admin Teacher");
            admin.setRole(UserRole.ADMIN_TEACHER);
            admin.setUiLocale("vi");
            admin.setTimezone("Asia/Ho_Chi_Minh");
            userRepository.save(admin);
            log.info("Seeded demo admin: admin@nihongogo.local / admin1234");
        }
    }

    private Course ensureN5Course() {
        List<Course> existing = courseRepository.findAll();
        if (!existing.isEmpty()) {
            return existing.get(0);
        }
        Course n5 = new Course();
        n5.setJlptLevel("N5");
        n5.setTitleI18n("{\"vi\":\"JLPT N5 — Tiếng Nhật Giao tiếp từ Con số 0\",\"en\":\"JLPT N5 — Usable Japanese from Zero\"}");
        n5.setDescriptionI18n("{\"vi\":\"10 bài học tình huống kèm mục tiêu Can-Do và N5-Style Practice Checkpoints\",\"en\":\"10 situational units with Can-Do goals and N5-Style Practice Checkpoints\"}");
        n5.setEstimatedTotalHours(30);
        n5.setIsPublished(true);
        return courseRepository.save(n5);
    }

    private UnitEntity ensureUnits0To3(Course course) {
        ensureUnit(course.getId(), 0,
                "{\"vi\":\"Unit 0: Bảng chữ cái Kana & Quy tắc đọc\",\"en\":\"Unit 0: Kana & Orthographic Rules\"}",
                "{\"vi\":\"Đọc & gõ thành thạo 46 Hiragana, 46 Katakana và 4 quy tắc đọc\",\"en\":\"Read & type 46 Hiragana, 46 Katakana, and 4 reading rules\"}",
                AudioQaStatus.VERIFIED);

        UnitEntity unit1 = ensureUnit(course.getId(), 1,
                "{\"vi\":\"Unit 1: Giới thiệu bản thân & Quốc tịch\",\"en\":\"Unit 1: Introductions & Identity\"}",
                "{\"vi\":\"Tôi có thể tự giới thiệu tên, quốc tịch, trường/công ty và đáp lại lịch sự\",\"en\":\"I can introduce my name, nationality, school/company, and reply politely\"}",
                AudioQaStatus.VERIFIED);

        ensureUnit(course.getId(), 2,
                "{\"vi\":\"Unit 2: Gọi đồ uống & món ăn tại quán\",\"en\":\"Unit 2: Ordering Drinks & Food at a Café\"}",
                "{\"vi\":\"Tôi có thể gọi đồ uống, hỏi giá bằng いくら và dùng trợ từ を khi ăn/uống\",\"en\":\"I can order a drink/meal, ask prices with いくら, and use を for eating/drinking\"}",
                AudioQaStatus.VERIFIED);

        ensureUnit(course.getId(), 3,
                "{\"vi\":\"Unit 3: Lịch trình hàng ngày & Giờ giấc\",\"en\":\"Unit 3: Daily Routine & Telling Time\"}",
                "{\"vi\":\"Tôi có thể nói giờ giấc, khung giờ mở cửa (～から～まで) và thói quen hàng ngày\",\"en\":\"I can tell time, express opening hours (～から～まで), and describe daily routines\"}",
                AudioQaStatus.VERIFIED);

        return unit1;
    }

    private UnitEntity ensureUnit(Long courseId, int unitNumber, String titleI18n, String canDoI18n, AudioQaStatus qa) {
        return unitRepository.findByCourseIdAndUnitNumber(courseId, unitNumber).orElseGet(() -> {
            UnitEntity u = new UnitEntity();
            u.setCourseId(courseId);
            u.setUnitNumber(unitNumber);
            u.setTitleI18n(titleI18n);
            u.setCanDoGoalI18n(canDoI18n);
            u.setAudioQaStatus(qa);
            u.setStatus("PUBLISHED");
            return unitRepository.save(u);
        });
    }

    private void ensureUnit1Cards(UnitEntity unit1) throws Exception {
        if (!learningCardRepository.findByUnitIdOrderByCardOrderAsc(unit1.getId()).isEmpty()) {
            return;
        }
        try (InputStream is = new ClassPathResource("seed/unit-01-intro.json").getInputStream()) {
            JsonNode root = objectMapper.readTree(is);
            for (JsonNode cardNode : root.path("cards")) {
                LearningCardEntity card = new LearningCardEntity();
                card.setUnitId(unit1.getId());
                card.setCardOrder(cardNode.path("cardOrder").asInt(1));
                card.setTopicTag(cardNode.path("topicTag").asText("general"));
                card.setTryTaskType(TryTaskType.MCQ);
                card.setDifficultyTier(1);
                card.setJapaneseFocus(cardNode.path("japaneseFocus").asText(""));
                card.setHanVietOrMnemonicI18n(objectMapper.writeValueAsString(cardNode.path("hanVietOrMnemonic")));
                card.setHookI18n(objectMapper.writeValueAsString(cardNode.path("hook")));
                card.setLearnContentI18n(objectMapper.writeValueAsString(cardNode.path("learn")));
                card.setTryPayloadI18n(objectMapper.writeValueAsString(cardNode.path("quickQuiz")));
                card.setAudioQaStatus(AudioQaStatus.VERIFIED);
                learningCardRepository.save(card);
            }
        }
    }

    private void ensureCheckpoint1(Course course, UnitEntity unit1) {
        if (questionSetRepository.count() > 0) {
            return;
        }
        QuestionSetEntity cp1 = new QuestionSetEntity();
        cp1.setCourseId(course.getId());
        cp1.setSetType(QuestionSetType.N5_STYLE_CHECKPOINT);
        cp1.setTitleI18n("{\"vi\":\"N5-Style Practice Checkpoint 1 (Units 1–3)\",\"en\":\"N5-Style Practice Checkpoint 1 (Units 1–3)\"}");
        cp1.setTimeLimitMinutes(15);
        cp1.setPassOverallPercent(80);
        cp1.setMinSectionPercent(60);
        cp1.setIsPublished(true);
        QuestionSetEntity savedSet = questionSetRepository.save(cp1);

        List<QuestionEntity> qs = List.of(
                buildQuestion(unit1.getId(), JlptSectionType.VOCAB_KANJI, "kanji_gakusei",
                        "私は さくら大学の「学生」です。 Cách đọc đúng của 学生 là:", null,
                        "{\"A\":\"せんせい\",\"B\":\"がくせい\",\"C\":\"きょうし\",\"D\":\"しゃいん\"}", "B",
                        "{\"vi\":\"学生 (HỌC SINH) đọc là がくせい.\",\"en\":\"学生 (student) is read がくせい.\"}",
                        "{\"A\":{\"vi\":\"Sai: せんせい là 先生 (giáo viên).\",\"en\":\"Wrong: せんせい is 先生 (teacher).\"},\"B\":{\"vi\":\"Đúng: 学生 đọc là がくせい.\",\"en\":\"Correct: 学生 is read がくせい.\"},\"C\":{\"vi\":\"Sai: きょうし là 教師 (giảng viên).\",\"en\":\"Wrong: きょうし is instructor.\"},\"D\":{\"vi\":\"Sai: しゃいん là 社員 (nhân viên).\",\"en\":\"Wrong: しゃいん is company staff.\"}}"),
                buildQuestion(unit1.getId(), JlptSectionType.GRAMMAR, "particle_wo",
                        "わたしは まいあさ パン（ ＿＿ ）たべます。", null,
                        "{\"A\":\"を\",\"B\":\"に\",\"C\":\"で\",\"D\":\"へ\"}", "A",
                        "{\"vi\":\"Động từ たべます cần trợ từ を ngay sau tân ngữ パン.\",\"en\":\"たべます takes direct object particle を after パン.\"}",
                        "{\"A\":{\"vi\":\"Đúng: を đánh dấu tân ngữ trực tiếp của たべます.\",\"en\":\"Correct: を marks the direct object of たべます.\"},\"B\":{\"vi\":\"Sai: に chỉ thời điểm/điểm đến, không đặt sau món ăn.\",\"en\":\"Wrong: に marks time or destination, not food.\"},\"C\":{\"vi\":\"Sai: で chỉ nơi chốn hoặc phương tiện.\",\"en\":\"Wrong: で marks location or tool.\"},\"D\":{\"vi\":\"Sai: へ chỉ phương hướng di chuyển.\",\"en\":\"Wrong: へ marks movement direction.\"}}"),
                buildQuestion(unit1.getId(), JlptSectionType.READING, "reading_hours",
                        "「カフェは 9時から 5時までです。コーヒーは 400円です。」— Câu nào ĐÚNG?", null,
                        "{\"A\":\"Quán mở cửa từ 9h đến 5h, cà phê 400 yên\",\"B\":\"Quán mở cửa từ 5h đến 9h\",\"C\":\"Cà phê giá 500 yên\",\"D\":\"Quán đóng cửa cả ngày\"}", "A",
                        "{\"vi\":\"9時から 5時まで nghĩa là từ 9 giờ đến 5 giờ; 400円 là 400 yên.\",\"en\":\"9時から 5時まで means 9 to 5; 400円 is 400 yen.\"}",
                        "{\"A\":{\"vi\":\"Đúng: 9時から 5時まで (9h–5h) và 400円 (400 yên).\",\"en\":\"Correct: 9 to 5 and 400 yen.\"},\"B\":{\"vi\":\"Sai: Ngược thứ tự から (từ) và まで (đến).\",\"en\":\"Wrong: Reversed から and まで.\"},\"C\":{\"vi\":\"Sai: Giá ghi là 400円, không phải 500円.\",\"en\":\"Wrong: Price is 400 yen, not 500.\"},\"D\":{\"vi\":\"Sai: Quán mở cửa từ 9h đến 5h.\",\"en\":\"Wrong: The café is open 9 to 5.\"}}"),
                buildQuestion(unit1.getId(), JlptSectionType.LISTENING, "listening_occupation",
                        "Nghe câu mẫu và chọn nghề nghiệp của anh Sato:",
                        "さとうさんは ABCの しゃいんです。エンジニアです。",
                        "{\"A\":\"Giáo viên\",\"B\":\"Bác sĩ\",\"C\":\"Kỹ sư (Engineer)\",\"D\":\"Sinh viên\"}", "C",
                        "{\"vi\":\"Audio nói 「エンジニアです」 nghĩa là kỹ sư.\",\"en\":\"Audio says エンジニアです (engineer).\"}",
                        "{\"A\":{\"vi\":\"Sai: Audio không nói せんせい.\",\"en\":\"Wrong: Audio does not say teacher.\"},\"B\":{\"vi\":\"Sai: Audio không nói いしゃ.\",\"en\":\"Wrong: Audio does not say doctor.\"},\"C\":{\"vi\":\"Đúng: エンジニア là kỹ sư.\",\"en\":\"Correct: エンジニア means engineer.\"},\"D\":{\"vi\":\"Sai: Audio nói ABCの しゃいん (nhân viên công ty ABC).\",\"en\":\"Wrong: Audio says ABC employee, not student.\"}}")
        );

        int order = 1;
        for (QuestionEntity q : qs) {
            QuestionEntity savedQ = questionRepository.save(q);
            QuestionSetItemEntity link = new QuestionSetItemEntity();
            link.setQuestionSetId(savedSet.getId());
            link.setQuestionId(savedQ.getId());
            link.setDisplayOrder(order++);
            questionSetItemRepository.save(link);
        }
        log.info("Seeded Units 2–3 and N5-Style Practice Checkpoint 1 (4 JLPT sections).");
    }

    private QuestionEntity buildQuestion(
            Long unitId, JlptSectionType section, String topicTag, String text, String audioScript,
            String optionsJson, String correct, String explanationI18n, String optExplanationsI18n
    ) {
        QuestionEntity q = new QuestionEntity();
        q.setSourceUnitId(unitId);
        q.setQuestionFormat(TryTaskType.MCQ);
        q.setJlptSectionType(section);
        q.setTopicTag(topicTag);
        q.setQuestionText(text);
        q.setMediaAudioUrl(audioScript);
        q.setAudioQaStatus(audioScript != null ? AudioQaStatus.VERIFIED : AudioQaStatus.NONE);
        q.setOptionsJson(optionsJson);
        q.setCorrectAnswer(correct);
        q.setExplanationI18n(explanationI18n);
        q.setOptionExplanationsI18n(optExplanationsI18n);
        q.setIsAiGenerated(false);
        q.setReviewStatus(ReviewStatus.PUBLISHED);
        return q;
    }
}
