import { MockExamQuestion } from '../../types/domain';
import { N5_MOCK_EXAM_20 } from './n5MockSetA';
import { N5_MOCK_EXAM_SET_B } from './n5MockSetB';
import { N4_MOCK_EXAM_20 } from './n4Mock';
import { N3_MOCK_EXAM_20 } from './n3Mock';

export type MockExamId = 'mock20' | 'mock20b' | 'n4mock' | 'n3mock';

export const MOCK_EXAM_BANKS: Record<MockExamId, MockExamQuestion[]> = {
  mock20: N5_MOCK_EXAM_20,
  mock20b: N5_MOCK_EXAM_SET_B,
  n4mock: N4_MOCK_EXAM_20,
  n3mock: N3_MOCK_EXAM_20,
};

export { N5_MOCK_EXAM_20, N5_MOCK_EXAM_SET_B, N4_MOCK_EXAM_20, N3_MOCK_EXAM_20 };
