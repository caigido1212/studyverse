import { StudyLessonDoc } from './lessons/types';
import { GRADE_10_LESSONS } from './lessons/grade10Lessons';
import { GRADE_11_LESSONS } from './lessons/grade11Lessons';
import { GRADE_12_LESSONS } from './lessons/grade12Lessons';

export type { WorkedExample, StudyLessonDoc } from './lessons/types';

export const STUDY_LESSONS: StudyLessonDoc[] = [
  ...GRADE_10_LESSONS,
  ...GRADE_11_LESSONS,
  ...GRADE_12_LESSONS,
];
