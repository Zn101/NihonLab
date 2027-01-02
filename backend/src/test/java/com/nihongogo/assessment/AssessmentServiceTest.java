package com.nihongogo.assessment;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.nihongogo.assessment.AssessmentDtos.AttemptSubmitResponse;
import com.nihongogo.assessment.AssessmentDtos.MistakeReviewResult;
import com.nihongogo.auth.User;
import com.nihongogo.auth.UserRepository;
import com.nihongogo.common.DomainEnums.JlptSectionType;
import com.nihongogo.common.DomainEnums.ReviewStatus;
import com.nihongogo.streak.StreakService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AssessmentServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private QuestionSetRepository questionSetRepository;
    @Mock private QuestionSetItemRepository questionSetItemRepository;
    @Mock private QuestionRepository questionRepository;
    @Mock private TestAttemptRepository testAttemptRepository;
    @Mock private MistakeReviewRepository mistakeReviewRepository;
    @Mock private StreakService streakService;

    private AssessmentService service;

    @BeforeEach
    void setUp() {
        service = new AssessmentService(
                userRepository,
                questionSetRepository,
                questionSetItemRepository,
                questionRepository,
                testAttemptRepository,
                mistakeReviewRepository,
                streakService,
                new ObjectMapper()
        );
    }

    private User demoUser(Long id, String email) {
        User u = new User();
        u.setId(id);
        u.setEmail(email);
        u.setTimezone("Asia/Ho_Chi_Minh");
        return u;
    }

    private QuestionEntity makeQuestion(Long id, JlptSectionType section, String correct) {
        QuestionEntity q = new QuestionEntity();
        q.setId(id);
        q.setJlptSectionType(section);
        q.setTopicTag("topic_" + id);
        q.setQuestionText("Q" + id);
        q.setOptionsJson("{\"A\":\"1\",\"B\":\"2\",\"C\":\"3\",\"D\":\"4\"}");
        q.setCorrectAnswer(correct);
        q.setOptionExplanationsI18n("{\"A\":{\"vi\":\"a\",\"en\":\"a\"},\"B\":{\"vi\":\"b\",\"en\":\"b\"}}");
        q.setReviewStatus(ReviewStatus.PUBLISHED);
        return q;
    }

    private QuestionSetItemEntity makeItem(Long setId, Long qId, int order) {
        QuestionSetItemEntity item = new QuestionSetItemEntity();
        item.setQuestionSetId(setId);
        item.setQuestionId(qId);
        item.setDisplayOrder(order);
        return item;
    }

    @Test
    void blocksCheckpointWhenOverallPassesButSectionFallsBelow60Floor() throws Exception {
        User user = demoUser(1L, "learner@nihonlab.local");
        QuestionSetEntity set = new QuestionSetEntity();
        set.setId(1L);
        set.setPassOverallPercent(80);
        set.setMinSectionPercent(60);

        List<QuestionEntity> qs = List.of(
                makeQuestion(1L, JlptSectionType.VOCAB_KANJI, "A"),
                makeQuestion(2L, JlptSectionType.VOCAB_KANJI, "A"),
                makeQuestion(3L, JlptSectionType.GRAMMAR, "B"),
                makeQuestion(4L, JlptSectionType.GRAMMAR, "B"),
                makeQuestion(5L, JlptSectionType.READING, "A")
        );

        when(userRepository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));
        when(questionSetRepository.findById(1L)).thenReturn(Optional.of(set));
        when(questionSetItemRepository.findByQuestionSetIdOrderByDisplayOrderAsc(1L)).thenReturn(List.of(
                makeItem(1L, 1L, 1), makeItem(1L, 2L, 2), makeItem(1L, 3L, 3), makeItem(1L, 4L, 4), makeItem(1L, 5L, 5)
        ));
        when(questionRepository.findAllById(any())).thenReturn(qs);
        when(mistakeReviewRepository.findByUserIdAndQuestionId(1L, 5L)).thenReturn(Optional.empty());
        when(testAttemptRepository.save(any(TestAttemptEntity.class))).thenAnswer(inv -> {
            TestAttemptEntity a = inv.getArgument(0);
            a.setId(99L);
            return a;
        });

        // 4/5 = 80% overall, but READING = 0% (< 60% floor) -> MUST NOT PASS
        AttemptSubmitResponse res = service.submitAttempt(user.getEmail(), 1L, Map.of(
                1L, "A", 2L, "A", 3L, "B", 4L, "B", 5L, "D"
        ));

        assertEquals(80, res.overallPercent());
        assertEquals(0, res.minSectionAchievedPercent());
        assertFalse(res.passed());
        assertTrue(res.weakTopicTags().contains("topic_5"));
        verify(mistakeReviewRepository).save(any(MistakeReviewEntity.class));
        verify(questionRepository, times(1)).findAllById(any());
        verify(questionRepository, never()).findById(any());
    }

    @Test
    void rejectsInvalidAnswerOptionOutsideABCD() {
        User user = demoUser(1L, "learner@nihonlab.local");
        QuestionSetEntity set = new QuestionSetEntity();
        set.setId(1L);
        when(userRepository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));
        when(questionSetRepository.findById(1L)).thenReturn(Optional.of(set));

        assertThrows(IllegalArgumentException.class, () ->
                service.submitAttempt(user.getEmail(), 1L, Map.of(1L, "Z"))
        );
    }

    @Test
    void advancesLeitnerIntervalLadderAndBlocksCrossUserReview() {
        assertEquals(3, service.computeNextInterval(1, true));
        assertEquals(7, service.computeNextInterval(3, true));
        assertEquals(14, service.computeNextInterval(7, true));
        assertEquals(30, service.computeNextInterval(14, true));
        assertEquals(60, service.computeNextInterval(30, true));
        assertEquals(60, service.computeNextInterval(60, true));
        assertEquals(1, service.computeNextInterval(7, false));
        assertEquals(3, service.computeNextInterval(14, false));

        User owner = demoUser(1L, "owner@nihonlab.local");
        User intruder = demoUser(2L, "other@nihonlab.local");
        MistakeReviewEntity mistake = new MistakeReviewEntity();
        mistake.setId(50L);
        mistake.setUserId(1L);
        mistake.setIntervalDays(3);
        mistake.setNextReviewDate(LocalDate.now());

        when(userRepository.findByEmail(intruder.getEmail())).thenReturn(Optional.of(intruder));
        when(mistakeReviewRepository.findById(50L)).thenReturn(Optional.of(mistake));
        assertThrows(SecurityException.class, () -> service.submitMistakeReview(intruder.getEmail(), 50L, true));

        when(userRepository.findByEmail(owner.getEmail())).thenReturn(Optional.of(owner));
        MistakeReviewResult res = service.submitMistakeReview(owner.getEmail(), 50L, true);
        assertEquals(7, res.intervalDays());
        assertEquals("ACTIVE", res.status());
    }
}
