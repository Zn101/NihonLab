import { describe, expect, it } from 'vitest';
import { MOCK_EXAM_BANKS } from '../data';
import { ALL_KANJI, KANJI_BY_LEVEL } from '@/features/reference/data/kanji';

describe('JLPT Mock Exams Integrity (4 Exams · 80 Questions)', () => {
  it('validates every exam has 20 questions, 5 per JLPT section, >= 3 ★ items, and valid A/B/C/D options', () => {
    const seenIds = new Set<number>();

    for (const [examKey, questions] of Object.entries(MOCK_EXAM_BANKS)) {
      expect(questions.length, `${examKey} should have 20 questions`).toBe(20);

      const sectionCounts: Record<string, number> = {};
      let starCount = 0;

      for (const q of questions) {
        expect(seenIds.has(q.id), `Duplicate question id ${q.id} in ${examKey}`).toBe(false);
        seenIds.add(q.id);

        sectionCounts[q.section] = (sectionCounts[q.section] ?? 0) + 1;
        if (q.isStarOrder) starCount++;

        const optionValues = [q.options.A, q.options.B, q.options.C, q.options.D];
        expect(new Set(optionValues).size, `Duplicate options in ${examKey} Q${q.id}`).toBe(4);
        expect(['A', 'B', 'C', 'D']).toContain(q.correctOption);

        for (const optKey of ['A', 'B', 'C', 'D'] as const) {
          expect(q.explanations[optKey].vi.trim().length, `Missing vi explanation ${examKey} Q${q.id}.${optKey}`).toBeGreaterThan(0);
          expect(q.explanations[optKey].en.trim().length, `Missing en explanation ${examKey} Q${q.id}.${optKey}`).toBeGreaterThan(0);
        }

        if (q.section === 'READING') {
          expect(q.readingPassage?.trim().length, `Missing readingPassage on ${examKey} Q${q.id}`).toBeGreaterThan(0);
        }
        if (q.section === 'LISTENING') {
          expect(q.mediaAudioUrl?.trim().length, `Missing mediaAudioUrl on ${examKey} Q${q.id}`).toBeGreaterThan(0);
        }
      }

      expect(sectionCounts.VOCAB_KANJI, `${examKey} VOCAB_KANJI`).toBe(5);
      expect(sectionCounts.GRAMMAR, `${examKey} GRAMMAR`).toBe(5);
      expect(sectionCounts.READING, `${examKey} READING`).toBe(5);
      expect(sectionCounts.LISTENING, `${examKey} LISTENING`).toBe(5);
      expect(starCount, `${examKey} should include >= 3 JLPT ★ items`).toBeGreaterThanOrEqual(3);
    }

    expect(seenIds.size).toBe(80);
  });
});

describe('200-Kanji Reference Integrity (N5 100 + N4 60 + N3 40)', () => {
  it('contains exact counts per level with zero duplicate characters and valid compounds', () => {
    expect(KANJI_BY_LEVEL.n5.length).toBe(100);
    expect(KANJI_BY_LEVEL.n4.length).toBe(60);
    expect(KANJI_BY_LEVEL.n3.length).toBe(40);
    expect(ALL_KANJI.length).toBe(200);

    const seenChars = new Set<string>();
    for (const k of ALL_KANJI) {
      expect(seenChars.has(k.char), `Duplicate Kanji ${k.char}`).toBe(false);
      seenChars.add(k.char);
      expect(k.hanViet.trim().length).toBeGreaterThan(0);
      expect(k.mnemonicEn.trim().length).toBeGreaterThan(0);
      expect(k.examples.length).toBe(2);
    }
  });
});
