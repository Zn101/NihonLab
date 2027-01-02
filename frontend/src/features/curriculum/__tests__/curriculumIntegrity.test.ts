import { describe, expect, it } from 'vitest';
import { UNIT_DECKS, UNIT_NUMBERS } from '../data';

describe('Curriculum Content Integrity (Units 1–19 · 95 Cards)', () => {
  it('contains all 19 contiguous units (1..19) with 5 cards each', () => {
    expect(UNIT_NUMBERS).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    for (const unitNum of UNIT_NUMBERS) {
      const deck = UNIT_DECKS[unitNum];
      expect(deck.cards.length, `Unit ${unitNum} should have 5 cards`).toBe(5);
    }
  });

  it('enforces SRS v1.3 Romaji rule: only Unit 1 allows Romaji bridge', () => {
    expect(UNIT_DECKS[1].allowRomajiBridge).toBe(true);
    for (const unitNum of UNIT_NUMBERS.filter((u) => u >= 2)) {
      expect(UNIT_DECKS[unitNum].allowRomajiBridge, `Unit ${unitNum} must be Pure Kana`).toBe(false);
    }
  });

  it('has unique card IDs, bilingual fields, audio samples, and zero duplicate MCQ options', () => {
    const seenIds = new Set<number>();

    for (const unitNum of UNIT_NUMBERS) {
      for (const card of UNIT_DECKS[unitNum].cards) {
        expect(seenIds.has(card.id), `Duplicate card id ${card.id}`).toBe(false);
        seenIds.add(card.id);

        expect(card.audioSampleJp.trim().length, `Card ${card.id} missing audio`).toBeGreaterThan(0);
        expect(card.hook.vi.trim().length, `Card ${card.id} missing vi hook`).toBeGreaterThan(0);
        expect(card.hook.en.trim().length, `Card ${card.id} missing en hook`).toBeGreaterThan(0);
        expect(card.learn.vi.trim().length, `Card ${card.id} missing vi learn`).toBeGreaterThan(0);
        expect(card.learn.en.trim().length, `Card ${card.id} missing en learn`).toBeGreaterThan(0);

        if (card.tryTaskType === 'MCQ') {
          const opts = card.tryPayload.options ?? [];
          expect(opts.length, `Card ${card.id} MCQ needs >= 2 options`).toBeGreaterThanOrEqual(2);
          expect(new Set(opts).size, `Card ${card.id} has duplicate MCQ options: ${opts.join(', ')}`).toBe(opts.length);
          expect(card.tryPayload.correctIndex).toBeDefined();
          expect(card.tryPayload.correctIndex!).toBeGreaterThanOrEqual(0);
          expect(card.tryPayload.correctIndex!).toBeLessThan(opts.length);
        }

        if (card.tryTaskType === 'TYPED_KANA') {
          expect((card.tryPayload.acceptedAnswers ?? []).length, `Card ${card.id} missing acceptedAnswers`).toBeGreaterThan(0);
        }

        if (card.tryTaskType === 'SENTENCE_ORDER') {
          const tiles = card.tryPayload.tiles ?? [];
          const expected = card.tryPayload.expectedOrder ?? [];
          expect(tiles.length, `Card ${card.id} tiles/expectedOrder length mismatch`).toBe(expected.length);
          expect([...tiles].sort()).toEqual([...expected].sort());
        }

        if (card.tryTaskType === 'GUIDED_ROLEPLAY') {
          const turns = card.tryPayload.roleplayTurns ?? [];
          expect(turns.length, `Card ${card.id} roleplay needs >= 2 turns`).toBeGreaterThanOrEqual(2);
          for (const turn of turns) {
            expect(new Set(turn.options).size, `Card ${card.id} roleplay has duplicate options`).toBe(turn.options.length);
            expect(turn.correctIndex).toBeGreaterThanOrEqual(0);
            expect(turn.correctIndex).toBeLessThan(turn.options.length);
          }
        }
      }
    }

    expect(seenIds.size).toBe(95);
  });
});
