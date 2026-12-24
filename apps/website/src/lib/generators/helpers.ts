import { QuestionType } from '@studyverse/shared';
import { DemoBattleQuestion } from '@/lib/sampleWorld';

export type MathBranch = 'ALGEBRA' | 'GEOMETRY' | 'PROB_STATS';

export type ExamTemplatePreset = 'STANDARD' | 'FOUNDATION' | 'ADVANCED' | 'MIXED';

export interface ProceduralQuestion extends DemoBattleQuestion {
  lessonId: string;
  branch: MathBranch;
  isProcedural?: boolean;
}

export type ProceduralTemplateFn = (seedIndex: number) => ProceduralQuestion;

export const LESSON_BRANCH_MAP: Record<string, MathBranch> = {
  // Toán 10
  math10_l1: 'ALGEBRA',
  math10_l2: 'ALGEBRA',
  math10_l3: 'ALGEBRA',
  math10_l4: 'ALGEBRA',
  math10_l5: 'GEOMETRY',
  math10_l6: 'ALGEBRA',
  math10_l7: 'PROB_STATS',
  math10_l8: 'GEOMETRY',
  math10_l9: 'GEOMETRY',
  math10_l10: 'PROB_STATS',
  // Toán 11
  math11_l1: 'ALGEBRA',
  math11_l2: 'ALGEBRA',
  math11_l3: 'ALGEBRA',
  math11_l4: 'ALGEBRA',
  math11_l5: 'GEOMETRY',
  math11_l6: 'ALGEBRA',
  math11_l7: 'ALGEBRA',
  math11_l8: 'GEOMETRY',
  math11_l9: 'ALGEBRA',
  math11_l10: 'PROB_STATS',
  // Toán 12
  math12_l1: 'ALGEBRA',
  math12_l2: 'ALGEBRA',
  math12_l3: 'ALGEBRA',
  math12_l4: 'GEOMETRY',
  math12_l5: 'GEOMETRY',
  math12_l6: 'ALGEBRA',
  math12_l7: 'ALGEBRA',
  math12_l8: 'PROB_STATS',
  math12_l9: 'GEOMETRY',
  math12_l10: 'GEOMETRY',
};

export function getLessonBranch(lessonId: string): MathBranch {
  return LESSON_BRANCH_MAP[lessonId] ?? 'ALGEBRA';
}

export function getBranchLabel(branch: MathBranch): string {
  if (branch === 'GEOMETRY') return 'Hình học';
  if (branch === 'PROB_STATS') return 'Xác suất – TK';
  return 'Đại số / Giải tích';
}

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randNonZero(min: number, max: number): number {
  let v = 0;
  for (let i = 0; i < 20 && v === 0; i += 1) {
    v = randInt(min, max);
  }
  return v === 0 ? 1 : v;
}

export function pickOne<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function formatFractionLatex(num: number, den: number): string {
  if (den === 0) return '0';
  const sign = num * den < 0 ? '-' : '';
  const a = Math.abs(num);
  const b = Math.abs(den);
  const g = gcd(a, b);
  const sn = a / g;
  const sd = b / g;
  if (sd === 1) return `${sign}${sn}`;
  return `${sign}\\frac{${sn}}{${sd}}`;
}

export function formatSignedTerm(coef: number, variable = '', isFirst = false): string {
  if (coef === 0) return '';
  const abs = Math.abs(coef);
  const coefStr = variable ? (abs === 1 ? '' : String(abs)) : String(abs);
  if (isFirst) {
    return `${coef < 0 ? '-' : ''}${coefStr}${variable}`;
  }
  return `${coef < 0 ? ' - ' : ' + '}${coefStr}${variable}`;
}

export function buildChoiceOptions(
  correctValue: string,
  distractors: string[],
  asFormula = false,
): { options: DemoBattleQuestion['options']; correctOptionId: string } {
  const cleanCorrect = correctValue.trim();
  const uniqueDistractors: string[] = [];
  for (const raw of distractors) {
    const d = raw.trim();
    if (d && d !== cleanCorrect && !uniqueDistractors.includes(d)) {
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }

  let pad = 1;
  while (uniqueDistractors.length < 3) {
    const fallback = asFormula ? `${cleanCorrect} + ${pad}` : `${cleanCorrect} (PA ${pad})`;
    if (!uniqueDistractors.includes(fallback) && fallback !== cleanCorrect) {
      uniqueDistractors.push(fallback);
    }
    pad += 1;
  }

  const labels = ['A', 'B', 'C', 'D'] as const;
  const ids = ['a', 'b', 'c', 'd'] as const;
  const combined = shuffle([
    { val: cleanCorrect, ok: true },
    ...uniqueDistractors.map((d) => ({ val: d, ok: false })),
  ]);

  let correctOptionId = 'a';
  const options = combined.map((entry, idx) => {
    if (entry.ok) correctOptionId = ids[idx];
    return {
      id: ids[idx],
      label: labels[idx],
      text: asFormula ? '' : entry.val,
      formula: asFormula ? entry.val : undefined,
    };
  });

  return { options, correctOptionId };
}

export function makeQuestion(
  base: Omit<ProceduralQuestion, 'id' | 'type' | 'isProcedural'>,
  uidPrefix: string,
): ProceduralQuestion {
  return {
    ...base,
    id: `${uidPrefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type: QuestionType.SINGLE_CHOICE,
    isProcedural: true,
  };
}

export function questionSignature(q: Pick<DemoBattleQuestion, 'prompt' | 'formula'>): string {
  return `${q.prompt.trim().toLowerCase()}|${(q.formula ?? '').replace(/\s+/g, '')}`;
}
